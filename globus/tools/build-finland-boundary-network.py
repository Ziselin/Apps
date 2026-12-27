import json
import argparse
from pathlib import Path
from collections import defaultdict
from shapely import STRtree, union_all, set_precision
from shapely.geometry import MultiLineString, mapping, shape
b=__import__("build-shared-boundary-hierarchy")
VERSION = "v13"
YEAR = 2026
LAYERS = ("kunta", "maakunta", "seutukunta")


def group_municipalities(municipalities, parent_areas):
    tree = STRtree(parent_areas)
    groups = defaultdict(list)
    memberships = []
    for municipality in municipalities:
        candidates = tree.query(municipality, predicate="intersects")
        share, parent = max(
            (municipality.intersection(parent_areas[i]).area / municipality.area, int(i))
            for i in candidates
        )
        assert share > 0.98, (len(memberships), share)
        groups[parent].append(municipality)
        memberships.append(parent)
    assert len(groups) == len(parent_areas)
    return groups, memberships


def build(sources, public, repo):
    helper = b.audit.load_helper(repo)
    features = {
        layer: helper.read(sources / f"{layer}1000k_{YEAR}.geojson")["features"]
        for layer in LAYERS
    }
    assert all(f["properties"]["vuosi"] == YEAR for rows in features.values() for f in rows)
    polygons = {
        layer: [set_precision(shape(f["geometry"]), 0.00001) for f in rows]
        for layer, rows in features.items()
    }
    regions, region_ids = group_municipalities(polygons["kunta"], polygons["maakunta"])
    districts, district_ids = group_municipalities(polygons["kunta"], polygons["seutukunta"])
    parents = defaultdict(set)
    for district, region in zip(district_ids, region_ids):
        parents[district].add(region)
    assert all(len(region_ids) == 1 for region_ids in parents.values())

    def shared_edges(groups):
        dissolved = [{"geometry": mapping(union_all(parts))} for parts in groups.values()]
        return union_all(helper.shared_mesh(dissolved))

    upper = shared_edges(regions)
    network = shared_edges(districts)
    assert upper.difference(network).length < 1e-8
    lower = network.difference(upper)
    assert lower.intersection(upper).length < 1e-8
    assert network.symmetric_difference(union_all([upper, lower])).length < 1e-8

    for layer, actual in (("maakunta", upper), ("seutukunta", network)):
        official = union_all(helper.shared_mesh(features[layer]))
        assert official.symmetric_difference(actual).length < 1e-8, layer

    output = public / VERSION
    output.mkdir(exist_ok=True)
    regional_lines = list(helper.components(upper, "LineString"))
    geometry = mapping(MultiLineString(regional_lines))
    province_file, extent = helper.write_part(
        output, "fin-provinces.geojson",
        [{"type": "Feature", "properties": {}, "geometry": geometry}], regional_lines,
    )
    tiles = helper.political_tiles(output, "fin-districts", list(helper.components(lower, "LineString")))

    path = repo / "globus/config/europe-map-detail-index.js"
    declaration, asset = path.read_text(encoding="utf-8").split("=", 1)
    index = json.loads(asset.strip().rstrip(";"))
    index["countries"]["FIN"] = {
        "districts": [[f"../{VERSION}/{filename}", bounds] for filename, bounds in tiles],
        "provinces": [f"../{VERSION}/{province_file}", extent],
    }
    credits = helper.read(public / "v12/quellen.json")
    hierarchy = credits["sharedHierarchy"]
    hierarchy["countries"] = sorted(set(hierarchy["countries"]) | {"FIN"})
    hierarchy["finland"] = {
        "source": "Statistics Finland (Tilastokeskus)",
        "sourceUrl": "https://geo.stat.fi/geoserver/tilastointialueet/wfs",
        "layers": [f"tilastointialueet:{layer}1000k_{YEAR}" for layer in LAYERS],
        "year": YEAR,
        "license": "CC BY 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/",
        "method": "Globus dissolves Statistics Finland municipality geometries to derive a shared regional and subregional line network.",
    }
    (output / "quellen.json").write_bytes(helper.compact(credits))
    path.write_bytes(declaration.encode() + b"=\n" + helper.compact(index) + b";\n")
    print(f"Finland {YEAR}: {len(regions)} regions, {len(districts)} subregions, {len(tiles)} district files")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description="Build Finland's official common boundary network.")
    parser.add_argument("sources", type=Path, help="Local WFS GeoJSON exports in EPSG:4326")
    parser.add_argument("public", type=Path, help="Cloudflare Pages asset directory")
    parser.add_argument("repo", type=Path)
    args = parser.parse_args()
    build(args.sources, args.public, args.repo)

