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


def follow_up_references(stage):
    references = defaultdict(list)

    def add(iso, code, geometry, snapshot, url):
        references[iso, code].append((make_valid(geometry), snapshot, url))

    for feature in national.read_features(stage / "swe-municipalities-2026.geojson"):
        props = feature["properties"]
        assert props["referensdatumfran"] == "2026-01-01"
        add("SWE", props["kommunkod"], shape(feature["geometry"]), props["referensdatumfran"],
            "https://github.com/GioPalusa/SwedenGeoJSON")

    for feature in national.read_features(stage / "esp-prov2026.geojson"):
        province_code = feature["properties"]["CODINE_PRO"]
        if province_code is None:
            continue
        code = f"{province_code:02d}"
        add("ESP", code, shape(feature["geometry"]), "2026-07-10",
            "https://www.arcgis.com/home/item.html?id=503ef1cb832f4e8bb4be7fc024ad9aa2")

    with ZipFile(stage / "malta-riu2023.zip") as archive:
        reader, transformer = national.prg_layer(archive, "malta_lau2", encoding="utf-8")
        with reader:
            for record in reader.iterShapeRecords():
                geometry = transform(transformer.transform, shape(record.shape.__geo_interface__))
                add("MLT", record.record["LAU"], geometry, "2023-10-30",
                    "https://riu.gov.mt/malta-local-and-regional-lau2/")

    ireland = catalog_builder.read(stage / "irl-complete-2026.geojson")
    revision = ireland["editingInfo"]["dataLastEditDate"]
    snapshot = datetime.fromtimestamp(revision / 1000, tz=timezone.utc).date().isoformat()
    assert snapshot == "2026-04-01" and len(ireland["features"]) == 9261
    match_county, _ = national.irish_counties(stage)
    by_county = defaultdict(list)
    for feature in ireland["features"]:
        properties = feature["properties"]
        assert (properties["POLY_GEOM_VALID_DATE"] or 0) <= revision
        code = match_county(properties["ENG_NAME_VALUE"], None)
        if not code:
            raise ValueError(f'Unrecognised Irish county: {properties["ENG_NAME_VALUE"]}')
        by_county[code].append(make_valid(shape(feature["geometry"])))
    assert len(by_county) == 26
    for code, parts in by_county.items():
        add("IRL", code, union_all(parts), snapshot,
            "https://data.gov.ie/dataset/counties-national-statutory-boundaries-ungeneralised-20261")

    for year in (2017, 2016, 2015, 2018, 2026):
        with ZipFile(stage / f"aut-pb{year}.zip") as archive:
            reader, transformer = national.prg_layer(archive, f"statistik_austria_polbez_{year}0101",
                                                     encoding="iso-8859-1")
            with reader:
                for record in reader.iterShapeRecords():
                    geometry = transform(transformer.transform, shape(record.shape.__geo_interface__))
                    add("AUT", record.record["g_id"], geometry, f"{year}-01-01",
                        "https://data.statistik.gv.at/web/meta.jsp?dataset=OGDEXT_POLBEZ_1")

    for year in (2024, 2023, 2021, 2020, 2019, 2016):
        targets = {"DK": "DNK", "LT": "LTU", "LV": "LVA", "MT": "MLT", "NL": "NLD", "SE": "SWE", "SI": "SVN"}
        parts = defaultdict(list)
        for feature in national.read_features(stage / f"lau{year}.geojson"):
            props = feature["properties"]
            if (iso := targets.get(props["CNTR_CODE"])) and feature["geometry"]:
                code = props["LAU_ID"] if "LAU_ID" in props else props["GISCO_ID"].removeprefix(props["CNTR_CODE"] + "_")
                parts[iso, code].append(make_valid(shape(feature["geometry"])))
        for (iso, code), geometries in parts.items():
            add(iso, code, union_all(geometries), f"{year}-01-01", LAU_METADATA)

    for year in (2017, 2015, 2018):
        for feature in national.read_features(stage / f"fin-seutu{year}.geojson"):
            props = feature["properties"]
            assert props["vuosi"] == year
            add("FIN", props["seutukunta"], shape(feature["geometry"]), f"{year}-01-01",
                f"https://stat.fi/en/luokitukset/seutukunta/seutukunta_1_{year}0101")
    for feature in national.read_features(stage / "nuts2024.geojson"):
        props = feature["properties"]
        if props["CNTR_CODE"] == "BG" and props["LEVL_CODE"] == 3:
            add("BGR", props["NUTS_ID"], shape(feature["geometry"]), "2024-01-01",
                "https://gisco-services.ec.europa.eu/distribution/v2/nuts/download/")
    project = Transformer.from_crs(5514, 4326, always_xy=True).transform
    for feature in national.read_features(stage / "cze-ruian-okres.geojson"):
        props = feature["properties"]
        if props["platido"] is None and props["platiod"]:
            reference_date = datetime.fromtimestamp(props["platiod"] / 1000, tz=timezone.utc).date()
            add("CZE", props["nutslau"], transform(project, shape(feature["geometry"])),
                reference_date.isoformat(), "https://ags.cuzk.cz/arcgis/rest/services/RUIAN/MapServer/15")
    return references


def original_boundaries(stage):
    originals = {}
    for iso in ("BGR", "CZE", "SVN"):
        simplified = {f["properties"]["shapeID"]: make_valid(shape(f["geometry"]))
                      for f in national.read_features(stage / f"{iso}.geojson")}
        for feature in national.read_features(stage / f"gb-full-{iso}.geojson"):
            ident = feature["properties"]["shapeID"]
            if ident in simplified:
                originals[iso, ident] = (simplified[ident], make_valid(shape(feature["geometry"])))
    return originals


def overlap_share(a, b):
    area = max(a.area, b.area)
    return a.intersection(b).area / area if area else 0


def build(stage, repo, caop, follow_up):
    datasets = repo / "assets/geo-archive/datasets"
    official = catalog_builder.read(datasets / "gearbox-eu-adm2-statistical-keys.json")
    path = datasets / "gearbox-eu-adm2-historical-versions.json"
    existing = catalog_builder.read(path)
    existing_keys = {(row["boundary_key"], row.get("snapshot")) for row in existing}
    if follow_up:
        references = follow_up_references(stage)
        previously_dated = {row["boundary_key"] for row in existing}
    else:
        references = {key: [ref] for key, ref in reference_polygons(stage, caop).items()}
        previously_dated = set()
    originals = original_boundaries(stage) if follow_up else {}
    accepted = []
    compared = Counter()
    for iso, _, _, key, version, _, geometry in catalog_builder.catalog(stage, repo):
        if key in previously_dated or not (record := official.get(key)):
            continue
        code, system, edition, _, expected_version = record
        assert expected_version == version
        source_geometry = geometry
        original = originals.get((iso, key.rsplit(":", 1)[-1]))
        if original and overlap_share(geometry, original[0]) >= 0.999:
            source_geometry = original[1]
        for official_geometry, snapshot, url in references.get((iso, code), ()):
            if (key, snapshot) in existing_keys:
                continue
            compared[iso] += 1
            # Require equivalent extent in both directions. Never infer continuity between snapshots.
            if overlap_share(source_geometry, official_geometry) < 0.98:
                continue
            accepted.append(dict(boundary_key=key, source_version=version, official_code=code,
                                 official_code_system=system, official_edition=edition,
                                 snapshot=snapshot, source_url=url))
            break
    path.write_text(json.dumps(existing + sorted(accepted, key=lambda row: row["boundary_key"]),
                               ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print("Compared", dict(sorted(compared.items())))
    print("Confirmed", dict(sorted(Counter(row["boundary_key"].split(":")[2] for row in accepted).items())))


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("stage", type=Path)
    parser.add_argument("repo", type=Path)
    sources = parser.add_mutually_exclusive_group(required=True)
    sources.add_argument("--caop", type=Path, help="directory with the four official CAOP 2025 GeoPackages")
    sources.add_argument("--follow-up", action="store_true", help="check remaining undated areas against later sources")
    args = parser.parse_args()
    build(args.stage, args.repo, args.caop, args.follow_up)
