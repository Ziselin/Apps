"""Derive Sweden's and Denmark's regional and municipal lines from a shared mesh."""
import argparse
from collections import Counter
import json
from pathlib import Path

from shapely import STRtree, line_merge, make_valid, set_precision, union_all
from shapely.geometry import MultiLineString, mapping, shape

detail = __import__("build-europe-map-detail")
overview = __import__("build-europe-a1-overview")
GRID = 0.00001
COUNTRIES = {"SWE": (290, 21), "DNK": (98, 5)}
PREFIX = "../assets/geojson/nordic-boundaries/"


def country_network(stage, iso):
    municipal_count, region_count = COUNTRIES[iso]
    municipal = detail.read(stage / "audit-full" / f"{iso}.geojson")["features"]
    regions = detail.read(stage / "state-sources" / f"{iso}.geojson")["features"]
    assert len(municipal) == municipal_count and len(regions) == region_count
    region_polygons = [make_valid(shape(f["geometry"])) for f in regions]
    region_tree = STRtree(region_polygons)
    parts = []
    owners = []
    parents = []
    for i, feature in enumerate(municipal):
        geometry = make_valid(shape(feature["geometry"]))
        candidates = region_tree.query(geometry, predicate="intersects")
        scores = sorted(((geometry.intersection(region_polygons[j]).area / geometry.area, int(j))
                         for j in candidates), reverse=True)
        share, parent = scores[0]
        if iso == "DNK" and feature["properties"]["shapeName"] == "Fanø":
            assert regions[parent]["properties"]["shapeISO"] == "DK-83"
        else:
            assert share > 0.55 and (len(scores) == 1 or share - scores[1][0] > 0.30), feature["properties"]
        parents.append(parent)
        for polygon in detail.components(geometry, "Polygon"):
            for part in detail.components(set_precision(polygon, GRID), "Polygon"):
                parts.append(part)
                owners.append(i)
    assert len(set(parents)) == region_count
    boundaries = [part.boundary for part in parts]
    network = [[], []]
    left, right = STRtree(parts).query(parts, predicate="intersects")
    for a, b in zip(left, right):
        if a >= b or owners[a] == owners[b]:
            continue
        is_regional = parents[owners[a]] != parents[owners[b]]
        shared = boundaries[a].intersection(boundaries[b], grid_size=GRID)
        network[is_regional].extend(detail.components(shared, "LineString"))
    municipal, regional = [union_all(lines, grid_size=GRID) for lines in network]
    reference = union_all(detail.shared_mesh(detail.read(stage / "audit-full" / f"{iso}.geojson")["features"]),
                          grid_size=GRID)
    assert municipal.length and regional.length
    assert municipal.intersection(regional).length < 1e-8
    assert reference.symmetric_difference(union_all([municipal, regional], grid_size=GRID)).length < 1e-8
    print(iso, "municipalities per region",
          dict(sorted(Counter(regions[j]["properties"]["shapeISO"] for j in parents).items())), flush=True)
    return line_merge(regional), line_merge(municipal)


def build(stage, repo):
    config = repo / "globus/config/europe-map-detail-index.js"
    declaration, index = overview.script_data(config)
    output = repo / "assets/geojson/nordic-boundaries"
    output.mkdir(exist_ok=True)
    previous = index["a1Overview"]["filename"]
    original = repo / previous[3:] if previous.startswith("../assets/") else stage / "public/v5" / previous
    a1 = detail.read(original)
    credits = detail.read(stage / "public/v2/manifest.json")["datasets"]
    for iso in COUNTRIES:
        upper, lower = country_network(stage, iso)
        props = {"source": credits[iso]["source"], "license": credits[iso]["license"],
                 "snapshotYear": credits[iso]["snapshotYear"]}
        regional = list(detail.components(upper, "LineString"))
        file, bounds = detail.write_part(output, f"{iso.lower()}-provinces.geojson",
            [{"type": "Feature", "properties": props, "geometry": mapping(MultiLineString(regional))}], regional)
        tiles = detail.political_tiles(output, f"{iso.lower()}-districts", list(detail.components(lower, "LineString")))
        index["countries"][iso] = {"provinces": [PREFIX + file, bounds],
                                   "districts": [[PREFIX + filename, bbox] for filename, bbox in tiles]}
        simplified = upper.simplify(0.005, preserve_topology=True)
        def ends(geometry):
            return sorted((line.coords[0], line.coords[-1]) for line in detail.components(geometry, "LineString"))
        assert ends(upper) == ends(simplified)
        next(f for f in a1["features"] if f["properties"]["iso3"] == iso)["geometry"] = mapping(simplified)
    name = "europe-a1-overview-nordic.geojson"
    (output / name).write_bytes(detail.compact(a1))
    index["a1Overview"]["filename"] = PREFIX + name
    config.write_bytes(declaration.encode() + b"=\n" + detail.compact(index) + b";\n")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("stage", type=Path)
    parser.add_argument("repo", type=Path)
    args = parser.parse_args()
    build(args.stage, args.repo)
