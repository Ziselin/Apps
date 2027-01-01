"""Check existing GearBox geometry against dated official reference polygons."""
import argparse
import json
import sqlite3
from collections import Counter, defaultdict
from datetime import date, datetime, timezone
from importlib import import_module
from pathlib import Path
from zipfile import ZipFile

from pyproj import Transformer
from shapely import force_2d, from_wkb, make_valid, union_all
from shapely.geometry import shape
from shapely.ops import transform

catalog_builder = import_module("build-gearbox-eu-statistical-keys")
national = import_module("gearbox-national-statistical-sources")
LAU_METADATA = "https://gisco-services.ec.europa.eu/distribution/v2/lau/download/"
FIN_CLASSIFICATION = "https://stat.fi/en/luokitukset/seutukunta/seutukunta_1_20160101"
LAU_COUNTRIES = {"DNK": 2018, "LTU": 2017, "SVN": 2017, "SWE": 2017, "MLT": 2022, "LVA": 2022, "NLD": 2023}


CAOP_NOTICE = "https://diariodarepublica.pt/dr/detalhe/aviso/3502-2026-1051479293"


def portuguese_references(directory):
    packages = sorted(directory.rglob("*CAOP2025.gpkg"))
    if len(packages) != 4:
        raise ValueError("Expected CAOP 2025 packages for the mainland, Madeira and both Azores groups")
    references = {}
    for package in packages:
        with sqlite3.connect(package) as db:
            table, epsg = db.execute(
                "SELECT table_name, srs_id FROM gpkg_geometry_columns WHERE table_name LIKE '%_municipios'"
            ).fetchone()
            project = Transformer.from_crs(epsg, 4326, always_xy=True).transform
            for code, blob in db.execute(f'SELECT dtmn, geom FROM "{table}"'):
                envelope_size = (0, 32, 48, 48, 64)[(blob[3] >> 1) & 7]
                geometry = force_2d(from_wkb(blob[8 + envelope_size:]))
                if ("PRT", code) in references:
                    raise ValueError(f"Duplicate CAOP municipality {code}")
                references["PRT", code] = (
                    make_valid(transform(project, geometry)), "2025-12-31", CAOP_NOTICE)
    if len(references) != 308:
        raise ValueError("Incomplete CAOP 2025 municipality coverage")
    return references


def reference_polygons(stage, caop):
    references = portuguese_references(caop)
    years = sorted(set(LAU_COUNTRIES.values()))
    _, links = national.hungarian_districts(stage)
    hungarian_districts = {municipality: district for municipality, district, _, _ in links}
    for year in years:
        countries = {catalog_builder.EU[iso]: iso for iso, edition in LAU_COUNTRIES.items() if edition == year}
        austria = defaultdict(list)
        hungary = defaultdict(list)
        seen_hungarian_municipalities = set()
        for feature in national.read_features(stage / f"lau{year}.geojson"):
            props = feature["properties"]
            if not feature["geometry"]:
                continue
            country, code = props["CNTR_CODE"], props["LAU_ID"]
            if iso := countries.get(country):
                references[iso, code] = (make_valid(shape(feature["geometry"])), f"{year}-01-01", LAU_METADATA)
            elif country == "AT" and year == 2017 and code.isdigit() and len(code) == 5:
                austria[code[:3]].append(make_valid(shape(feature["geometry"])))
            elif country == "HU" and year == 2017 and code in hungarian_districts:
                hungary[hungarian_districts[code]].append(make_valid(shape(feature["geometry"])))
                seen_hungarian_municipalities.add(code)
        for code, parts in austria.items():
            references["AUT", code] = (union_all(parts), "2017-01-01", LAU_METADATA)
        expected = Counter(hungarian_districts.values())
        observed = Counter(hungarian_districts[code] for code in seen_hungarian_municipalities)
        for code, parts in hungary.items():
            if expected[code] == observed[code]:
                references["HUN", code] = (union_all(parts), "2017-01-01", national.HUN)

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
    with ZipFile(stage / "fra-dep2025.zip") as archive:
        dataset = json.loads(archive.read("Departement2025.geojson"))
    for feature in dataset["features"]:
        props = feature["properties"]
        assert props["VersionReferentiel"] == "2025"
        references["FRA", props["CdDepartement"]] = (
            make_valid(shape(feature["geometry"])), "2025-01-01",
            "https://www.data.gouv.fr/datasets/departements-administratifs-au-1er-janvier-2025")

    nuts_targets = {
        2021: {"IT": ("ITA", 3)},
        2024: {"BE": ("BEL", 3), "BG": ("BGR", 3), "EL": ("GRC", 2),
               "HR": ("HRV", 3), "RO": ("ROU", 3)},
    }
    for year, countries in nuts_targets.items():
        for feature in national.read_features(stage / f"nuts{year}.geojson"):
            props = feature["properties"]
            target = countries.get(props["CNTR_CODE"])
            if target and props["LEVL_CODE"] == target[1]:
                references[target[0], props["NUTS_ID"]] = (
                    make_valid(shape(feature["geometry"])), f"{year}-01-01",
                    "https://gisco-services.ec.europa.eu/distribution/v2/nuts/download/")
    project = Transformer.from_crs(5514, 4326, always_xy=True).transform
    for feature in national.read_features(stage / "cze-ruian-okres.geojson"):
        props = feature["properties"]
        if props["platido"] is not None or not props["platiod"]:
            continue
        reference_date = datetime.fromtimestamp(props["platiod"] / 1000, tz=timezone.utc).date()
        references["CZE", props["nutslau"]] = (
            make_valid(transform(project, shape(feature["geometry"]))), reference_date.isoformat(),
            "https://ags.cuzk.cz/arcgis/rest/services/RUIAN/MapServer/15")
    return references


def build(stage, repo, caop):
    datasets = repo / "assets/geo-archive/datasets"
    official = catalog_builder.read(datasets / "gearbox-eu-adm2-statistical-keys.json")
    path = datasets / "gearbox-eu-adm2-historical-versions.json"
    existing = catalog_builder.read(path)
    existing_keys = {(row["boundary_key"], row.get("snapshot")) for row in existing}
    references = reference_polygons(stage, caop)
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
        if (key, snapshot) in existing_keys:
            continue
        compared[iso] += 1
        overlap = geometry.intersection(official_geometry).area
        # The map is generalised. Require equivalent extent in both directions
        # to confirm one snapshot, and never infer continuity between snapshots.
        if overlap < 0.98 * max(geometry.area, official_geometry.area):
            continue
        accepted.append(dict(boundary_key=key, source_version=version, official_code=code,
                             official_code_system=system, official_edition=edition,
                             snapshot=snapshot, source_url=url))
    path.write_text(json.dumps(existing + sorted(accepted, key=lambda row: row["boundary_key"]),
                               ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print("Compared", dict(sorted(compared.items())))
    print("Confirmed", dict(sorted(Counter(row["boundary_key"].split(":")[2] for row in accepted).items())))


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("stage", type=Path)
    parser.add_argument("repo", type=Path)
    parser.add_argument("--caop", required=True, type=Path, help="directory with the four official CAOP 2025 GeoPackages")
    args = parser.parse_args()
    build(args.stage, args.repo, args.caop)
