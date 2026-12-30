"""Align larger coastal offsets where official land and shoreline agree."""
import argparse
from pathlib import Path
import sqlite3

import numpy as np
from pyproj import Transformer
from shapely import STRtree, points, segmentize, union_all
from shapely.geometry import LineString, MultiLineString, box, shape
from shapely.ops import transform

base = __import__("build-europe-district-shore-alignment")
detail = __import__("build-europe-map-detail")
portugal = __import__("build-portugal-coastal-alignment")


def portuguese_sources(archive):
    with sqlite3.connect(archive) as db:
        land = union_all([portugal.decode(blob) for blob, in db.execute("SELECT geom FROM cont_distritos")])
        shore = union_all([portugal.decode(blob) for blob, in db.execute(
            "SELECT geom FROM cont_trocos WHERE significado_linha='Limite e Linha de Costa'")])
        water_boundaries = union_all([portugal.decode(blob) for blob, in db.execute(
            "SELECT geom FROM cont_trocos WHERE significado_linha='Limite na Água'")])
    assert abs(shore.length - shore.intersection(land.boundary).length) < 0.1
    return (3763, land, shore.difference(water_boundaries.buffer(350)),
            box(-9.65, 36.88, -7, 42.2), portugal.CREDIT)


def french_sources(survey, stage):
    profile = detail.read(stage / "public/v2/manifest.json")["datasets"]["FRA"]
    to_metric = Transformer.from_crs(4326, 2154, always_xy=True).transform
    zone = box(-5.15, 48.15, -3.95, 48.73)
    vicinity = zone.buffer(0.10)
    districts = []
    for name in profile["files"]:
        for f in detail.read(stage / "public/v2" / name)["features"]:
            geometry = shape(f["geometry"])
            if geometry.intersects(vicinity):
                districts.append(base.make_valid(geometry).intersection(vicinity))
    land = transform(to_metric, union_all(districts, grid_size=0.000001))
    survey_lines = [transform(to_metric, shape(f["geometry"])).simplify(1)
                    for f in detail.read(survey)["features"]
                    if f.get("geometry") and f["properties"].get("limarc") is None]
    assert survey_lines
    survey_index = STRtree(survey_lines)
    # Check endpoints and midpoint of short route segments against the
    # official survey. No global buffered union of this metre-scale source.
    projected_zone = transform(to_metric, zone)
    lines = detail.components(segmentize(land.boundary.intersection(projected_zone), 20), "LineString")
    segments = np.array([(a, b) for line in lines for a, b in zip(line.coords, list(line.coords)[1:])])
    assert len(segments)
    samples = np.stack((segments[:, 0], segments.mean(axis=1), segments[:, 1]), axis=1)
    near = survey_index.query_nearest(points(samples.reshape((-1, 2))), max_distance=15, all_matches=False)[0]
    accepted = np.zeros(len(segments) * 3, dtype=bool)
    accepted[near] = True
    shore = MultiLineString(segments[accepted.reshape((-1, 3)).all(axis=1)].tolist())
    return (2154, land, shore, zone, {"source": "Shom-IGN, 2021",
            "sourceUrl": "https://doi.org/10.17183/LIMTM", "license": "Licence Ouverte Etalab 2.0",
            "processing": f"IGN administrative edge ({profile['snapshotYear']}) checked against the land-sea limit"})


def british_sources(districts):
    features = detail.read(districts)["features"]
    assert features and all("LAD25CD" in f["properties"] for f in features)
    land_wgs = union_all([base.make_valid(shape(f["geometry"])) for f in features], grid_size=0.000001)
    to_metric = Transformer.from_crs(4326, 27700, always_xy=True).transform
    land = transform(to_metric, land_wgs)
    return (27700, land, land.boundary, box(*land_wgs.bounds),
            {"source": "Office for National Statistics, Local Authority Districts (December 2025) BGC",
             "sourceUrl": "https://services1.arcgis.com/ESMARspQHYMw9BZ9/arcgis/rest/services/Local_Authority_Districts_DEC_2025_Boundaries_UK_BGC/FeatureServer",
             "license": "Open Government Licence", "credit": "Contains OS data © Crown copyright and database right 2025",
             "processing": "Outer edges of selected districts clipped by ONS to mean high water"})


def apply(directory, settings, write):
    crs, land, shore, zone, credit = settings
    project = Transformer.from_crs(4326, crs, always_xy=True).transform
    unproject = Transformer.from_crs(crs, 4326, always_xy=True).transform
    edges = [LineString(coords[i:i + 25])
             for line in detail.components(shore, "LineString")
             for coords in [list(line.coords)] for i in range(0, len(coords) - 1, 24)]
    tree = STRtree(edges)
    index = detail.read(directory / "index.json")
    tiles = vertices = 0
    for filename, bounds in index["tiles"]:
        if not box(*bounds).intersects(zone):
            continue
        path = directory / filename
        try:
            revised, matches = base.align(path, [land], tree, np.zeros(len(edges), dtype=int),
                                           project, unproject, min_shift=20, max_shift=90,
                                           side_probe=130, allow_official=True)
        except base.GEOSException:
            print(filename, "kept current geometry after a topology error")
            continue
        if revised:
            tiles += 1
            vertices += sum(matches.values())
            sources = revised.setdefault("officialShoreSources", [])
            if credit not in sources:
                sources.append(credit)
            if write:
                path.write_bytes(detail.compact(revised))
    print(credit["source"], f"{tiles} tiles, {vertices} adjusted vertices")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("stage", type=Path)
    parser.add_argument("directory", type=Path)
    parser.add_argument("--caop", type=Path)
    parser.add_argument("--shom", type=Path)
    parser.add_argument("--ons", type=Path)
    parser.add_argument("--write", action="store_true")
    args = parser.parse_args()
    if args.caop:
        apply(args.directory, portuguese_sources(args.caop), args.write)
    if args.shom:
        apply(args.directory, french_sources(args.shom, args.stage), args.write)
    if args.ons:
        apply(args.directory, british_sources(args.ons), args.write)
