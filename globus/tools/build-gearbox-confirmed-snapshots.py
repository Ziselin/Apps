"""Check existing GearBox geometry against dated official reference polygons."""
import argparse
import json
from collections import Counter, defaultdict
from datetime import date
from importlib import import_module
from pathlib import Path
from zipfile import ZipFile

from shapely import make_valid, union_all
from shapely.geometry import shape
from shapely.ops import transform

catalog_builder = import_module("build-gearbox-eu-statistical-keys")
national = import_module("gearbox-national-statistical-sources")
LAU_METADATA = "https://gisco-services.ec.europa.eu/distribution/v2/lau/download/"
FIN_CLASSIFICATION = "https://stat.fi/en/luokitukset/seutukunta/seutukunta_1_20160101"
LAU_COUNTRIES = {"DNK": 2018, "LTU": 2017, "SVN": 2017, "SWE": 2017, "MLT": 2022, "LVA": 2022}


def reference_polygons(stage):
    references = {}
    years = sorted(set(LAU_COUNTRIES.values()))
    for year in years:
        countries = {catalog_builder.EU[iso]: iso for iso, edition in LAU_COUNTRIES.items() if edition == year}
        austria = defaultdict(list)
        for feature in national.read_features(stage / f"lau{year}.geojson"):
            props = feature["properties"]
            if not feature["geometry"]:
                continue
            country, code = props["CNTR_CODE"], props["LAU_ID"]
            if iso := countries.get(country):
                references[iso, code] = (make_valid(shape(feature["geometry"])), f"{year}-01-01", LAU_METADATA)
            elif country == "AT" and year == 2017 and code.isdigit() and len(code) == 5:
                austria[code[:3]].append(make_valid(shape(feature["geometry"])))
        for code, parts in austria.items():
            references["AUT", code] = (union_all(parts), "2017-01-01", LAU_METADATA)

    for feature in national.read_features(stage / "fin-seutu2016.geojson"):
        props = feature["properties"]
        assert props["vuosi"] == 2016
        references["FIN", props["seutukunta"]] = (
            make_valid(shape(feature["geometry"])), "2016-01-01", FIN_CLASSIFICATION)

    with ZipFile(stage / "prg2017-statistics.zip") as archive:
        reader, transformer = national.prg_layer(archive, "powiaty")
        with reader:
            for record in reader.iterShapeRecords():
                geometry = transform(transformer.transform, shape(record.shape.__geo_interface__))
                references["POL", record.record["jpt_kod_je"]] = (
                    make_valid(geometry), "2017-01-01", national.POL)

    with ZipFile(stage / "sk-zbgis.zip") as archive:
        reader, transformer = national.prg_layer(archive, "okres_3")
        with reader:
            for record in reader.iterShapeRecords():
                snapshot = record.record["DOW"]
                assert isinstance(snapshot, date)
                geometry = transform(transformer.transform, shape(record.shape.__geo_interface__))
                references["SVK", str(record.record["IDN3"])] = (
                    make_valid(geometry), snapshot.isoformat(), national.SVK)
    return references


def build(stage, repo):
    datasets = repo / "assets/geo-archive/datasets"
    official = catalog_builder.read(datasets / "gearbox-eu-adm2-statistical-keys.json")
    path = datasets / "gearbox-eu-adm2-historical-versions.json"
    existing = catalog_builder.read(path)
    existing_keys = {(row["boundary_key"], row.get("snapshot")) for row in existing}
    references = reference_polygons(stage)
    accepted = []
    compared = Counter()
    for iso, _, _, key, version, _, geometry in catalog_builder.catalog(stage, repo):
        if not (record := official.get(key)):
            continue
        code, system, edition, _, expected_version = record
        assert expected_version == version
        if not (reference := references.get((iso, code))):
            continue
        official_geometry, snapshot, url = reference
        compared[iso] += 1
        overlap = geometry.intersection(official_geometry).area
        # The map is generalised. Require equivalent extent in both directions
        # to confirm one snapshot, and never infer continuity between snapshots.
        if overlap < 0.98 * max(geometry.area, official_geometry.area):
            continue
        accepted.append(dict(boundary_key=key, source_version=version, official_code=code,
                             official_code_system=system, official_edition=edition,
                             snapshot=snapshot, source_url=url))
    additions = [row for row in accepted if (row["boundary_key"], row["snapshot"]) not in existing_keys]
    path.write_text(json.dumps(existing + sorted(additions, key=lambda row: row["boundary_key"]),
                               ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print("Compared", dict(sorted(compared.items())))
    print("Confirmed", dict(sorted(Counter(row["boundary_key"].split(":")[2] for row in accepted).items())))


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("stage", type=Path)
    parser.add_argument("repo", type=Path)
    args = parser.parse_args()
    build(args.stage, args.repo)
