"""Build statistical crosswalks to existing Globus search features."""
import argparse
import csv
import json
import re
import unicodedata
from collections import Counter, defaultdict
from html import unescape
from importlib import import_module
from io import StringIO
from pathlib import Path
from zipfile import ZipFile

from openpyxl import load_workbook
from pyproj import Geod
from shapely import make_valid, union_all
from shapely.geometry import shape
from shapely.geometry.polygon import orient

national = import_module("gearbox-national-statistical-sources")
historical = import_module("gearbox-historical-statistical-sources")

EU = dict(zip(
    "AUT BEL BGR HRV CYP CZE DNK EST FIN FRA GRC HUN IRL ITA LVA LTU LUX MLT NLD POL PRT ROU SVK SVN ESP SWE".split(),
    "AT BE BG HR CY CZ DK EE FI FR EL HU IE IT LV LT LU MT NL PL PT RO SK SI ES SE".split(),
))
LAU = {"DNK": 2018, "LTU": 2017, "MLT": 2022, "LVA": 2022, "SVN": 2017, "SWE": 2017}
LAU_URL = "https://gisco-services.ec.europa.eu/distribution/v2/lau/lau-{}-files.html"
NUTS_URL = "https://gisco-services.ec.europa.eu/distribution/v2/nuts/nuts-{}-files.html"
INSEE = "https://www.insee.fr/fr/information/6051727"
INE = "https://www.ine.es/daco/daco42/codmun/cod_provincia.htm"
CORRESPONDENCE = {
    2014: (2013, "EU-28_2014"),
    2017: (2016, "EU-28_LAU_2017_NUTS_2016"),
    2018: (2016, "EU-28-LAU-2018-NUTS-2016"),
    2019: (2016, "EU-28-LAU-2019-NUTS-2016"),
    2023: (2021, "EU-27-LAU-2023-NUTS-2021"),
    2024: (2024, "EU-27-LAU-2024-NUTS-2024"),
}
CORRESPONDENCE_URL = "https://ec.europa.eu/eurostat/documents/345175/501971/{}.xlsx"
GEOD = Geod(ellps="WGS84")
EXACT_ALIASES = {
    "DNK": {"Copenhagen": "København", "Nordfyn": "Nordfyns", "Vesthimmerland": "Vesthimmerlands"},
    "NLD": {"Hengelo (O)": "Hengelo"},
    "SWE": {"Gothenburg": "Göteborg"},
    "SVN": {"Piran / Pirano": "Piran", "Izola / Isola": "Izola", "Ankaran / Ancarano": "Ankaran"},
}


def read(path):
    return json.loads(path.read_bytes())


def normal(name):
    letters = unicodedata.normalize("NFKC", name.casefold())
    return "".join(char for char in letters if char.isalnum())


def folded(name):
    return normal("".join(c for c in unicodedata.normalize("NFKD", name) if not unicodedata.combining(c)))


def polygons(geometry):
    if geometry.geom_type == "Polygon":
        yield geometry
    elif hasattr(geometry, "geoms"):
        for member in geometry.geoms:
            yield from polygons(member)


def area(geometry):
    return sum(abs(GEOD.geometry_area_perimeter(orient(p))[0]) for p in polygons(geometry)) / 1e6


def catalog(stage, root):
    js = (root / "globus/config/europe-pilot-index.js").read_text(encoding="utf-8-sig")
    index = json.loads(js.split("=", 1)[1].strip().rstrip(";"))
    manifest = read(stage / "public/v2/manifest.json")["datasets"]
    for iso, country in EU.items():
        files = {}
        entries = index[iso]["entries"]
        by_id = {entry[1][0]: entry for entry in entries}
        groups = {members[0]: members[1:] for members in index[iso].get("statisticalGroups", [])}
        joined = {member for members in groups.values() for member in members}
        for name, ids, filename, *_ in entries:
            if ids[0] in joined:
                continue
            members = [by_id[ident] for ident in [ids[0], *groups.get(ids[0], [])]]
            polygons = []
            for _, member_ids, member_file, *_ in members:
                if member_file not in files:
                    features = read(stage / "public/v2" / member_file)["features"]
                    files[member_file] = {f["properties"]["sourceId"]: f["geometry"] for f in features}
                polygons.extend(make_valid(shape(files[member_file][ident])) for ident in member_ids)
            version = "|".join(dict.fromkeys(member[2] for member in members))
            key = f"globus:eu-adm2:{iso}:{ids[0]}"
            yield iso, country, name, key, version, int(manifest[iso]["snapshotYear"]), union_all(polygons)


def french_tables(stage):
    with ZipFile(stage / "cog2022.zip") as archive:
        def rows(filename):
            return list(csv.DictReader(StringIO(archive.read(filename).decode("utf-8-sig"))))
        departments = {folded(r["LIBELLE"]): r["DEP"] for r in rows("departement_2022.csv")}
        communes = [r for r in rows("commune_2022.csv") if r["TYPECOM"] == "COM"]
    assert len(departments) == 101 and len({r["COM"] for r in communes}) == len(communes)
    return departments, communes


def spanish_provinces(stage):
    html = (stage / "ine-provinces.html").read_bytes().decode("utf-8")
    rows = re.findall(r"<td>\s*(\d{2})\s*</td>\s*<td>([^<]+)</td>", html)
    assert len(rows) == len({code for code, _ in rows}) == 52
    names = {folded(name): code for code, label in rows for name in unescape(label).split("/")}
    names[folded("Coruna")] = names[folded("Coruna, A")]
    return names


def lau_tables(stage):
    tables = {}
    for year in sorted(set(LAU.values())):
        with (stage / f"lau{year}.csv").open(encoding="utf-8-sig") as file:
            tables[year] = list(csv.DictReader(file))
    return tables


def find_lau(iso, country, name, geometry, table):
    name = EXACT_ALIASES.get(iso, {}).get(name, name)
    # Exact spellings take precedence over aliases with stripped accents.
    candidates = [r for r in table if r["CNTR_CODE"] == country and normal(r["LAU_NAME"]) == normal(name)]
    if not candidates:
        candidates = [r for r in table if r["CNTR_CODE"] == country and folded(r["LAU_NAME"]) == folded(name)]
    if len(candidates) != 1:
        return None
    candidate, = candidates
    size = float(candidate["AREA_KM2"] or 0)
    return candidate["LAU_ID"] if size and 0.8 <= area(geometry) / size <= 1.25 else None


def nuts_tables(stage):
    tables = {}
    for year in (2010, 2013, 2016, 2021, 2024):
        countries = defaultdict(list)
        for f in read(stage / f"nuts{year}.geojson")["features"]:
            p = f["properties"]
            if p["CNTR_CODE"] in EU.values() and p["LEVL_CODE"] and f["geometry"]:
                countries[p["CNTR_CODE"]].append((p, make_valid(shape(f["geometry"]))))
        tables[year] = countries
    return tables


def find_nuts(iso, name, geometry, candidates):
    matches = []
    region_name = folded(name)
    equivalent_levels = {"BEL": 3, "BGR": 3, "HRV": 3, "GRC": 2, "ITA": 3, "ROU": 3}
    for props, polygon in candidates:
        equivalent = props["LEVL_CODE"] == equivalent_levels.get(iso)
        same_name = region_name in {folded(props.get(k) or "") for k in ("NUTS_NAME", "NAME_LATN")}
        if not (same_name or equivalent):
            continue
        overlap = polygon.intersection(geometry).area
        threshold = 0.95 if equivalent else 0.97
        # Some county sources use markedly different coastal waters or a
        # different cartographic scale. Require the exact name in those cases.
        if iso == "ITA" and equivalent and same_name:
            threshold = 0.80
        if iso == "BGR" and equivalent and (same_name or (name == "Sofia City" and props["NUTS_ID"] == "BG411")):
            threshold = 0.90
        if overlap / geometry.area >= threshold and overlap / polygon.area >= threshold:
            matches.append(props)
    if iso in equivalent_levels:
        exact_level = [p for p in matches if p["LEVL_CODE"] == equivalent_levels[iso]]
        if exact_level:
            matches = exact_level
    if len(matches) == 1:
        return matches[0]
    return None


def municipality_links(stage, versions, references):
    countries_by_year = defaultdict(dict)
    for key, (code, system, edition, _, _) in references.items():
        iso = key.split(":")[2]
        year = versions[key]
        if system == "NUTS 3" and year in CORRESPONDENCE and int(edition) == CORRESPONDENCE[year][0]:
            countries_by_year[year].setdefault(iso, {})[code] = key
    for year, countries in sorted(countries_by_year.items()):
        edition, filename = CORRESPONDENCE[year]
        workbook = load_workbook(stage / f"crosswalk-{year}.xlsx", read_only=True, data_only=True)
        for iso, parent_keys in sorted(countries.items()):
            rows = workbook[EU[iso]].values
            headers = next(rows)
            parent_col = 0
            assert headers[parent_col] in ("NUTS 3 CODE", "NUTS3", "NUTS_3")
            code_col = headers.index("LAU2_NAT_CODE" if year == 2014 else "LAU CODE")
            counts = Counter()
            links = []
            for row in rows:
                parent = str(row[parent_col] or "").strip()
                municipality = row[code_col]
                if not parent or municipality is None or municipality == "":
                    continue
                municipality = str(municipality).strip()
                counts[municipality] += 1
                if key := parent_keys.get(parent):
                    links.append((iso, year, municipality, "LAU", parent, f"NUTS 3 ({edition})",
                                  key, CORRESPONDENCE_URL.format(filename)))
            yield from (link for link in links if counts[link[2]] == 1)
        workbook.close()


def lau_geometry_tables(stage):
    countries = {**LAU, "AUT": 2017}
    tables = {}
    for year in sorted(set(countries.values())):
        groups = defaultdict(list)
        codes = {EU[iso] for iso, edition in countries.items() if edition == year}
        if year == 2017:
            codes.add("SK")
        for feature in read(stage / f"lau{year}.geojson")["features"]:
            country = feature["properties"]["CNTR_CODE"]
            if country in codes and feature["geometry"]:
                groups[country].append(feature)
        tables.update(groups)
    return tables


def national_catalogs(stage, lau_features):
    return {
        "AUT": ("Statistik Austria PBK", "2017", national.AUT, national.austria_districts(lau_features["AT"])),
        "CYP": ("CYSTAT district", "2007", national.CYP, national.cyprus_districts(stage)),
        "CZE": ("CZ LAU1", "2010-01-01", national.CZE, national.czech_districts(stage)),
        "EST": ("EPS maakond", "2016", national.EST, national.estonian_counties(stage)),
        "FIN": ("Statistics Finland Seutukunta", "2016", national.FIN, national.finland_subregions(stage)),
        "HUN": ("KSH járás", "2017", national.HUN, national.hungarian_districts(stage)),
        "IRL": ("CSO geographic county", "CSO NUTS and County", national.IRL, national.irish_counties(stage)),
        "LUX": ("STATEC canton", "2017", national.LUX, national.luxembourg_cantons(stage)),
        "NLD": ("CBS GemeentecodeGM", "2022-01-01", national.NLD, national.dutch_municipalities(stage)),
        "POL": ("TERYT TERC powiat", "2017-01-01", national.POL, national.polish_districts(stage)),
        "PRT": ("CAOP DICO", "2020", national.PRT, national.portugal_municipalities(stage)),
        "SVK": ("SK district IDN3", "ZBGIS 2024-12-31", national.SVK, national.slovak_districts(stage, lau_features["SK"])),
    }


def build(stage, root):
    departments, communes = french_tables(stage)
    provinces = spanish_provinces(stage)
    lau = lau_tables(stage)
    nuts = nuts_tables(stage)
    lau_features = lau_geometry_tables(stage)
    registers = national_catalogs(stage, lau_features)
    lau_shapes = {iso: national.OfficialPolygons((f["properties"]["LAU_ID"], shape(f["geometry"]))
                                                for f in lau_features[EU[iso]]) for iso in LAU}
    references = {}
    versions = {}
    boundary_catalog = list(catalog(stage, root))
    for iso, country, name, key, version, year, geometry in boundary_catalog:
        if iso == "FRA":
            code, system, edition, url = departments[folded(name)], "INSEE COG DEP", "2022-01-01", INSEE
        elif iso == "ESP":
            assert year == 2018
            code, system, edition, url = provinces[folded(name)], "INE CPRO", "2018", INE
        elif iso == "BEL" and name == "Verviers":
            code, system, edition, url = "63000", "Statbel REFNIS", "2014", national.VERVIERS
        elif iso == "GRC" and name == "Agion Oros":
            code, system, edition, url = "99", "ELSTAT Kallikratis", "2011", national.ATHOS
        elif iso in registers:
            system, edition, url, (matcher, _) = registers[iso]
            code = matcher(name, geometry)
            if not code:
                continue
        elif iso in LAU:
            edition = LAU[iso]
            threshold = {"MLT": 0.60, "LVA": 0.88, "SWE": 0.44}.get(iso, 0.90)
            if iso == "SWE":
                # Strong names disambiguate official polygons that differ in
                # their representation of archipelago and coastal water.
                same_name = [(f["properties"]["LAU_ID"], shape(f["geometry"]))
                             for f in lau_features[country] if normal(f["properties"]["LAU_NAME"]) ==
                             normal(EXACT_ALIASES.get(iso, {}).get(name, name))]
                if len(same_name) == 1:
                    code = national.OfficialPolygons(same_name).match(geometry, threshold)
                else:
                    code = lau_shapes[iso].match(geometry, 0.90)
            else:
                code = lau_shapes[iso].match(geometry, threshold)
            # Same-period name and near-complete official land coverage
            # disambiguate these coastal or differently generalized polygons.
            confirmed = {"Ballerup": "151"} if iso == "DNK" else {
                "Piran / Pirano": "090", "Izola / Isola": "040", "Ankaran / Ancarano": "213"
            } if iso == "SVN" else {}
            if not code and name in confirmed:
                code = confirmed[name]
            if not code and edition == year:
                code = find_lau(iso, country, name, geometry, lau[edition])
            if not code:
                continue
            system, url = "LAU", LAU_URL.format(edition)
        else:
            edition = max(year_ for year_ in nuts if year_ <= year)
            match = find_nuts(iso, name, geometry, nuts[edition][country])
            if not match:
                continue
            code = match["NUTS_ID"]
            system, url = f'NUTS {match["LEVL_CODE"]}', NUTS_URL.format(edition)
        references[key] = [code, system, str(edition), url, version]
        versions[key] = year

    # Different Globus records may describe parts of the same official unit.
    # Do not publish a code unless it identifies one drawable record.
    counts = Counter((key.split(":")[2], *v[:2]) for key, v in references.items())
    references = {key: v for key, v in references.items()
                  if counts[(key.split(":")[2], *v[:2])] == 1}
    france = {values[0]: key for key, values in references.items() if values[1] == "INSEE COG DEP"}
    assert len(france) == 96
    output = root / "assets/geo-archive/datasets"
    with (output / "gearbox-eu-adm2-statistical-keys.json").open("w", encoding="utf-8", newline="\n") as file:
        json.dump(references, file, ensure_ascii=False, separators=(",", ":"), sort_keys=True)
        file.write("\n")
    historical_versions, historical_links = historical.build(stage, boundary_catalog)
    temporal = output / "gearbox-eu-adm2-historical-versions.json"
    existing = read(temporal) if temporal.exists() else []
    by_version = {(row["boundary_key"], row.get("snapshot") or row["valid_from"]): row for row in existing}
    for row in historical_versions + historical.bkg_current_validity(stage / "public/v2" / historical.BKG_FILENAME):
        key = (row["boundary_key"], row.get("snapshot") or row["valid_from"])
        assert key not in by_version or by_version[key] == row, key
        by_version[key] = row
    historical_versions = [by_version[key] for key in sorted(by_version)]
    with (output / "gearbox-eu-adm2-historical-versions.json").open("w", encoding="utf-8", newline="\n") as file:
        json.dump(historical_versions, file, ensure_ascii=False, indent=2)
        file.write("\n")
    links = [*municipality_links(stage, versions, references), *historical_links]
    national_keys = {(key.split(":")[2], values[0]): key for key, values in references.items()}
    for iso, (system, edition, _, (_, source_links)) in registers.items():
        link_edition = {"CYP": "2017", "EST": "2016", "SVK": "2017"}.get(iso, edition)
        counts = Counter(code for code, *_ in source_links)
        for code, parent, child_system, source in source_links:
            key = national_keys.get((iso, parent))
            if key and counts[code] == 1:
                links.append((iso, link_edition, code, child_system, parent, system, key, source))
    verviers, = [key for key, values in references.items() if values[1] == "Statbel REFNIS" and values[0] == "63000"]
    workbook = load_workbook(stage / "crosswalk-2014.xlsx", read_only=True, data_only=True)
    rows = workbook["BE"].values
    assert next(rows)[:3] == ("NUTS_3", "LAU1_NAT_CODE", "LAU2_NAT_CODE")
    for nuts3, _, municipality, *_ in rows:
        code = str(municipality).strip()
        if str(nuts3).strip() in {"BE335", "BE336"} and re.fullmatch(r"63[0-9]{3}", code):
            links.append(("BEL", 2014, code, "Statbel REFNIS municipality", "63000", "Statbel REFNIS",
                          verviers, CORRESPONDENCE_URL.format(CORRESPONDENCE[2014][1])))
    workbook.close()
    greek_regions = {values[0]: key for key, values in references.items()
                     if key.startswith("globus:eu-adm2:GRC:") and values[1] == "NUTS 2"}
    workbook = load_workbook(stage / "crosswalk-2016.xlsx", read_only=True, data_only=True)
    rows = workbook["EL"].values
    assert next(rows)[:3] == ("NUTS_3", "LAU1_NAT_CODE", "LAU2_NAT_CODE")
    parents = defaultdict(set)
    for nuts3, municipality, *_ in rows:
        if nuts3 and municipality and re.fullmatch(r"[0-9]{4}", str(municipality)):
            parents[str(municipality)].add(str(nuts3).strip()[:4])
    workbook.close()
    for municipality, regions in parents.items():
        if len(regions) == 1 and (parent := next(iter(regions))) in greek_regions:
            links.append(("GRC", "2016", municipality, "EL LAU1 municipality", parent, "NUTS 2",
                          greek_regions[parent], "https://ec.europa.eu/eurostat/documents/345175/501971/EU-28_LAU_2016"))
    spain = {codes[0]: key for key, codes in references.items() if codes[1] == "INE CPRO"}
    assert len(spain) == 52
    _, filename = CORRESPONDENCE[2018]
    workbook = load_workbook(stage / "crosswalk-2018.xlsx", read_only=True, data_only=True)
    rows = workbook["ES"].values
    code_col = next(rows).index("LAU CODE")
    for row in rows:
        code = str(row[code_col]).strip()
        if re.fullmatch(r"[0-9]{5}", code) and code[:2] in spain:
            links.append(("ESP", 2018, code, "INE CMUN", code[:2], "INE CPRO", spain[code[:2]],
                          CORRESPONDENCE_URL.format(filename)))
    workbook.close()
    links.extend(("FRA", "2022-01-01", row["COM"], "INSEE COG COM", row["DEP"], "INSEE COG DEP",
                  france[row["DEP"]], INSEE) for row in communes if row["DEP"] in france)
    assert len(links) == len({row[:3] for row in links})
    with (output / "gearbox-eu-adm2-municipality-links.csv").open("w", encoding="utf-8", newline="") as file:
        writer = csv.writer(file, delimiter=";", lineterminator="\n")
        writer.writerow(["iso3", "mapping_edition", "municipality_code", "municipality_code_system",
                         "official_parent_code", "official_parent_code_system", "boundary_key", "mapping_source_url"])
        writer.writerows(sorted(links))
    import_module("build-gearbox-public-reference").build(root)
    print(dict(sorted(Counter(row[0] for row in links).items())))
    print(dict(sorted(Counter(key.split(":")[2] for key in references).items())))


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("stage", type=Path)
    parser.add_argument("repo", type=Path)
    args = parser.parse_args()
    build(args.stage, args.repo)
