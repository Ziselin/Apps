"""Verify the pre-reform Hungarian boundaries against official 2014 municipalities."""
import json
import re
from importlib import import_module

from openpyxl import load_workbook
from shapely import make_valid, union_all
from shapely.geometry import shape

national = import_module("gearbox-national-statistical-sources")
GAZETTEER = "https://www.ksh.hu/docs/hun/hnk/hnk_2014.pdf"
FOUNDING = "https://njt.jog.gov.hu/jogszabaly/2012-218-20-22"
GAZETTEER_2013 = "https://www.ksh.hu/docs/hun/hnk/hnk_2013.pdf"
REFORM = "https://njt.jog.gov.hu/jogszabaly/2014-308-20-22"
LAU = "https://gisco-services.ec.europa.eu/distribution/v2/lau/lau-2014-files.html"
LINKS = "https://ec.europa.eu/eurostat/documents/345175/501971/EU-28_{}.xlsx"
DISTRICTS = {"Polgard": "083", "Bicske": "077", "Enying": "079", "Mór": "082", "Székesfehérvár": "085"}


def read_members(stage, year):
    workbook = load_workbook(stage / f"crosswalk-{year}.xlsx", read_only=True, data_only=True)
    records = workbook["HU"].values
    headers = next(records)
    district_col = headers.index("LAU1_NAT_CODE_VER2.0" if year == 2013 else "LAU1_NAT_CODE")
    municipality_col = headers.index("LAU2_NAT_CODE")
    members = {code: set() for code in DISTRICTS.values()}
    for record in records:
        district, municipality = record[district_col], record[municipality_col]
        if isinstance(district, str) and district[:3] in members and re.fullmatch(r"[0-9]{4}", str(municipality)):
            members[district[:3]].add(municipality)
    workbook.close()
    return members


BKG = "https://gdz.bkg.bund.de/"
BKG_FILENAME = "../v3/deu-bkg-2026.geojson"


def bkg_current_validity(path):
    features = national.read_features(path)
    assert len(features) == 401
    result = []
    for feature in features:
        props = feature["properties"]
        code, start, snapshot = (props[k] for k in ("officialCode", "validFrom", "boundaryAsOf"))
        assert re.fullmatch(r"[0-9]{5}", code) and start <= snapshot == "2026-01-01"
        result.append(dict(boundary_key=f"globus:eu-adm2:DEU:{code}", source_version=BKG_FILENAME,
                           official_code=code, official_code_system="BKG SKZ", official_edition=snapshot,
                           valid_from=start, valid_until=None, confirmed_through=snapshot, source_url=BKG))
    return sorted(result, key=lambda row: row["boundary_key"])


def build(stage, boundary_catalog):
    members = read_members(stage, 2014)
    assert read_members(stage, 2013) == members, "The two gazetteer years have different municipal memberships."
    assert {district: len(codes) for district, codes in members.items()} == {
        "077": 14, "079": 5, "082": 12, "083": 9, "085": 22,
    }
    municipalities = {p["LAU_ID"]: make_valid(shape(f["geometry"]))
                      for f in national.read_features(stage / "lau2014.geojson")
                      if (p := f["properties"])["CNTR_CODE"] == "HU" and f["geometry"]}
    versions, links = [], []
    for iso, _, name, key, version, _, geometry in boundary_catalog:
        if iso != "HUN" or name not in DISTRICTS:
            continue
        code = DISTRICTS[name]
        official = union_all([municipalities[municipality] for municipality in members[code]])
        overlap = official.intersection(geometry).area
        assert min(overlap / geometry.area, overlap / official.area) >= 0.98, (name, code)
        versions.append(dict(boundary_key=key, source_version=version, official_code=code,
                             official_code_system="KSH járás", official_edition="2014",
                             valid_from="2013-01-01", valid_until="2015-01-01",
                             source_url=GAZETTEER, evidence=[FOUNDING, GAZETTEER_2013, REFORM, LAU, LINKS.format(2013), LINKS.format(2014)]))
        links.extend((iso, str(year), municipality, f"Eurostat LAU2 HU ({year})", code, "KSH járás", key, LINKS.format(year))
                     for year in (2013, 2014) for municipality in members[code])
    assert len(versions) == 5
    return sorted(versions, key=lambda row: row["boundary_key"]), links
