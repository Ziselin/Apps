"""Read national statistical registers for the existing Globus boundary crosswalk."""
import csv
import json
import re
import unicodedata
from collections import defaultdict
from io import BytesIO
from xml.etree import ElementTree as ET
from zipfile import ZipFile

import shapefile
import xlrd
from openpyxl import load_workbook
from pypdf import PdfReader
from pyproj import CRS, Transformer
from shapely import STRtree, make_valid, union_all
from shapely.geometry import shape
from shapely.ops import transform

CZE = "https://csu.gov.cz/docs/107508/1d8db917-04aa-56d0-b70e-fcfbdaee2f69/13011001.pdf"
FIN = "https://stat.fi/en/services/statistical-data-services/geographic-data/statistical-areas/municipality-based-statistical-units"
PRT = "https://www.dgterritorio.gov.pt/Carta-Administrativa-Oficial-de-Portugal-CAOP-2020"
POL = "https://www.geoportal.gov.pl/pl/dane/panstwowy-rejestr-granic-prg/"
LUX = "https://data.public.lu/en/datasets/limites-administratives-du-grand-duche-de-luxembourg/"
LAU_2010 = "https://ec.europa.eu/eurostat/documents/345175/501971/EU-27_2010.xlsx"


def normal(name):
    letters = unicodedata.normalize("NFKC", name.casefold())
    return "".join(char for char in letters if char.isalnum())


def folded(name):
    return normal("".join(c for c in unicodedata.normalize("NFKD", name) if not unicodedata.combining(c)))


def read_features(path):
    return json.loads(path.read_bytes())["features"]


class OfficialPolygons:
    def __init__(self, features):
        self.items = [(str(code), make_valid(geometry)) for code, geometry in features]
        self.tree = STRtree([geometry for _, geometry in self.items])

    def match(self, geometry, min_share=0.93):
        matches = []
        for i in self.tree.query(geometry, predicate="intersects"):
            code, candidate = self.items[i]
            overlap = candidate.intersection(geometry).area
            if overlap >= min_share * candidate.area and overlap >= min_share * geometry.area:
                matches.append(code)
        return matches[0] if len(matches) == 1 else None

    def containing(self, child, min_share=0.995):
        matches = [self.items[i][0] for i in self.tree.query(child, predicate="intersects")
                   if self.items[i][1].intersection(child).area >= min_share * child.area]
        return matches[0] if len(matches) == 1 else None


def czech_districts(stage):
    text = "\n".join(page.extract_text() for page in PdfReader(stage / "cze-2010.pdf").pages)
    districts = {folded(name): code for code, name in re.findall(r"^(CZ[0-9A-Z]{4})\s+([^\n]+?)\s+\d+\s+\d+", text, re.M)}
    aliases = {
        "Prague": "Praha", "Prague-East": "Praha-východ", "Prague-West": "Praha-západ",
        "Plzeň-North": "Plzeň-sever", "Plzeň-South": "Plzeň-jih", "Plzeň-City": "Plzeň-město",
        "Brno-Country": "Brno-venkov", "Brno-City": "Brno-město", "Ostrava-City": "Ostrava-město",
    }
    workbook = load_workbook(stage / "crosswalk-2010.xlsx", read_only=True, data_only=True)
    records = list(workbook["CZ"].values)
    workbook.close()
    assert records[0][1:3] == ("LAU1_NAT_CODE", "LAU2_NAT_CODE")
    assert any(r[1] == "CZ010" and r[2] == "554782" for r in records[1:])
    districts[folded("Praha")] = "CZ010"
    assert len(districts) == 77
    return lambda name, _: districts.get(folded(aliases.get(name, name))), [
        (str(r[2]), str(r[1]), "CZ LAU2", LAU_2010) for r in records[1:] if r[1] and r[2]
    ]


def finland_subregions(stage):
    districts = OfficialPolygons((f["properties"]["seutukunta"], shape(f["geometry"]))
                                 for f in read_features(stage / "fin-seutu2016.geojson"))
    source = "https://stat.fi/en/luokitukset/corrmaps/kunta_1_20160101%23seutukunta_1_20160101"
    html = (stage / "fin-corr2016.html").read_bytes().decode("utf-8")
    assignments = re.findall(r"<tr><td>([0-9]{3}) [^<]+</td><td>([0-9]{3}) [^<]+</td>", html)
    assert len(assignments) == len({code for code, _ in assignments}) == 313
    def match(name, geometry):
        code = districts.match(geometry, 0.90)
        if code:
            return code
        # The separate island groups have the same identities despite differing
        # sea and skerry coverage in the two coastline representations.
        return {"Ålands skärgård": "213", "Turunmaan seutukunta": "021"}.get(name)
    return match, [(code, parent, "Statistics Finland Kunta", source) for code, parent in assignments]


def portugal_municipalities(stage):
    with ZipFile(stage / "caop2020-extra.zip") as archive:
        workbook = xlrd.open_workbook(file_contents=archive.read("InfExtra_Concelhos_Freguesias_CAOP2020.xls"))
    sheet = workbook.sheet_by_name("infExtra_Concelho")
    names = defaultdict(list)
    for code, _, name, _ in list(sheet.get_rows())[1:]:
        assert re.fullmatch(r"[0-9]{4}", code.value)
        names[folded(name.value)].append(code.value)

    aliases = {"Barriero": "Barreiro", "Setubul": "Setúbal", "Alijezur": "Aljezur",
               "Alcanenena": "Alcanena", "Server do Vouga": "Sever do Vouga",
               "Ferriera do Alentejo": "Ferreira do Alentejo", "Povoa de Lanhosa": "Póvoa de Lanhoso"}

    def match(name, geometry):
        if name == "Calheta" and geometry.representative_point().y > 36:
            name = "Calheta de São Jorge"
        matches = names[folded(aliases.get(name, name))]
        if len(matches) == 1:
            return matches[0]
        if len(matches) > 1:
            # The Azores and Madeira contain several identically named municipalities.
            point = geometry.representative_point()
            candidates = [code for code in matches if
                          (code.startswith(("3", "4")) if point.x < -12 else int(code[:2]) <= 18)
                          and (point.x >= -12 or ((code.startswith("4")) == (point.y > 36)))]
            return candidates[0] if len(candidates) == 1 else None
        return None

    with (stage / "lau2020.csv").open(encoding="utf-8-sig") as file:
        links = [(row["LAU_ID"], row["LAU_ID"][:4], "CAOP DICOFRE", PRT)
                 for row in csv.DictReader(file) if row["CNTR_CODE"] == "PT" and re.fullmatch(r"[0-9]{6}", row["LAU_ID"])]
    return match, links


def luxembourg_cantons(stage):
    names = defaultdict(set)
    with (stage / "lux-official.csv").open(encoding="utf-8-sig") as file:
        for record in csv.DictReader(file):
            code = record["CODE_LAU2"].strip()
            if re.fullmatch(r"\d{4}", code):
                names[folded(record["CANTON"])].add(code[:2])
    assert len(names) == 12 and all(len(codes) == 1 for codes in names.values())
    workbook = load_workbook(stage / "crosswalk-2017.xlsx", read_only=True, data_only=True)
    rows = list(workbook["LU"].values)
    workbook.close()
    assert rows[0][1] == "LAU CODE"
    links = [(row[1], row[1][:2], "STATEC commune", LUX)
             for row in rows[1:] if isinstance(row[1], str) and re.fullmatch(r"\d{4}", row[1])]
    assert all(parent in set().union(*names.values()) for _, parent, *_ in links)
    return lambda name, _: next(iter(names[folded(name.removeprefix("Canton "))]), None), links


def prg_layer(archive, name, encoding=None):
    stem, = [f.removesuffix(".shp") for f in archive.namelist()
             if f.lower().endswith(name + ".shp")]
    data = {field: BytesIO(archive.read(stem + "." + field)) for field in ("shp", "shx", "dbf")}
    crs = CRS.from_wkt(archive.read(stem + ".prj").decode("ascii"))
    return shapefile.Reader(**data, encoding=encoding or ("utf-8" if name.endswith("_3") else "cp1250")), Transformer.from_crs(crs, 4326, always_xy=True)

EST = "https://transpordiamet.ee/sites/default/files/documents/2021-11/4ma2010_15aruanne_l11_15.pdf#page=9"
HUN = "https://magyarkozlony.hu/dokumentumok/8755d8cf754e010b38782ddfde0f112cf148f468/letoltes"
SVK = "https://www.skgeodesy.sk/geoportal-en/zbgis/download/"


def estonian_counties(stage):
    # The downloadable EPS export has been revised with post-reform codes.
    # This is the archived pre-reform coding, validated against the 2016 table.
    names = {folded(name + " maakond"): code for name, code in zip(
        "Harju Hiiu Ida-Viru Jõgeva Järva Lääne Lääne-Viru Põlva Pärnu Rapla Saare Tartu Valga Viljandi Võru".split(),
        "0037 0039 0044 0049 0051 0057 0059 0065 0067 0070 0074 0078 0082 0084 0086".split(),
        strict=True,
    )}
    workbook = load_workbook(stage / "crosswalk-2016.xlsx", read_only=True, data_only=True)
    records = list(workbook["EE"].values)
    workbook.close()
    assert records[0][1:3] == ("LAU1_NAT_CODE", "LAU2_NAT_CODE")
    source = "https://ec.europa.eu/eurostat/documents/345175/501971/EU-28_LAU_2016"
    links = [(str(row[2]), str(row[1]), "EPS municipality", source) for row in records[1:]
             if row[1] in names.values() and row[2]]
    return lambda name, _: names.get(folded(name)), sorted(set(links))


def hungarian_districts(stage):
    pages = PdfReader(stage / "hun-2017.pdf").pages
    records = {}
    pattern = re.compile(r"^(\d{5})\s+([^\n]+?)\s+\d{4}(?:\s+\d+){5}\s+HU\w+\s+(\d{3})\s+(\d+)\s+\d{4,5}\b", re.M)
    for page in pages:
        for ident, name, district, seat in pattern.findall(page.extract_text() or ""):
            if district != "999":
                records[ident] = (name, district, seat)
    district_names = defaultdict(set)
    for ident, (name, district, seat) in records.items():
        if seat == "1" or name.startswith("Budapest "):
            district_names[folded(name)].add(district)
    for alias, name in {"Hegyhát": "Sásd", "Polgard": "Polgárdi"}.items():
        if folded(name) in district_names:
            district_names[folded(alias)] = district_names[folded(name)]
    district_names[folded("Pannonhalma")] = {"090"}
    district_names[folded("Pannonhalm")] = {"090"}
    district_names[folded("Kunszentmártonj")] = {"165"}
    roman_districts = "I II III IV V VI VII VIII IX X XI XII XIII XIV XV XVI XVII XVIII XIX XX XXI XXII XXIII".split()

    def match(name, _):
        # The old Polgárdi district is still present in the search polygons.
        # These adjacent outlines predate at least one of the 2015 transfers.
        if name in {"Polgard", "Enying", "Székesfehérvár", "Bicske", "Mór"}:
            return None
        if name.endswith(". kerület") and name.split(".")[0] in roman_districts:
            name = f"Budapest {roman_districts.index(name.split('.')[0]) + 1:02d}. ker."
        if result := re.fullmatch(r"(?:Budapest\s+)?(?:District\s+)?(\d{1,2})\.?\s*(?:ker\.?)?", name, re.I):
            name = f"Budapest {int(result[1]):02d}. ker."
        matches = district_names[folded(name)]
        return next(iter(matches)) if len(matches) == 1 else None
    return match, [(ident, district, "KSH településazonosító", HUN)
                   for ident, (_, district, _) in records.items()]


def polish_districts(stage):
    with ZipFile(stage / "prg2017-statistics.zip") as archive:
        reader, transformer = prg_layer(archive, "powiaty")
        with reader:
            records = [(r.record.as_dict(), r.shape.__geo_interface__) for r in reader.iterShapeRecords()]
        dbf, = [name for name in archive.namelist() if name.lower().endswith("gminy.dbf")]
        with shapefile.Reader(dbf=BytesIO(archive.read(dbf)), encoding="cp1250") as reader:
            codes = [record["jpt_kod_je"] for record in reader.iterRecords()]
    names = defaultdict(list)
    shapes = []
    for record, geometry in records:
        name = record["jpt_nazwa_"].removeprefix("miasto ")
        item = (record["jpt_kod_je"], transform(transformer.transform, shape(geometry)))
        names[folded(name)].append(item)
        if item[0][2:] >= "60":
            names[folded(name.removeprefix("powiat "))].append(item)
        shapes.append(item)
    districts = OfficialPolygons(shapes)

    def match(name, geometry):
        if code := districts.match(geometry, 0.94):
            return code
        candidates = names[folded(name)]
        if candidates:
            # For these coastal units, the PRG outline includes water that
            # the display geometry omits. Keep the name and dominant overlap.
            threshold = 0.61 if name == "Świnoujście" else 0.75
            return OfficialPolygons(candidates).match(geometry, threshold)
        return None

    return match, [
        (code, code[:4], "TERYT TERC gmina", POL) for code in codes if re.fullmatch(r"[0-9]{7}", code)
    ]

CYP = "https://library.cystat.gov.cy/NEW/STATISTICAL_CODES.pdf"
LAU_2017 = "https://gisco-services.ec.europa.eu/distribution/v2/lau/lau-2017-files.html"


def cyprus_districts(stage):
    # CYSTAT identifies each district by the first digit of the locality code.
    names = dict(zip(("Nicosia", "Kyrenia", "Famagusta", "Larnaca", "Limassol", "Paphos"), "123456"))
    with (stage / "lau2017.csv").open(encoding="utf-8-sig") as file:
        links = [(row["LAU_ID"], row["LAU_ID"][0], "CYSTAT locality", LAU_2017)
                 for row in csv.DictReader(file) if row["CNTR_CODE"] == "CY"
                 and re.fullmatch(r"[1-6][0-9]{3}", row["LAU_ID"])]
    return lambda name, _: names.get(name), links


def slovak_districts(stage, lau_features):
    with ZipFile(stage / "sk-zbgis.zip") as archive:
        reader, transformer = prg_layer(archive, "okres_3")
        with reader:
            records = [(str(record.record["IDN3"]), transform(transformer.transform, shape(record.shape.__geo_interface__)))
                       for record in reader.iterShapeRecords()]
        reader, _ = prg_layer(archive, "obec_3")
        with reader:
            present = {str(r["IDN4"]): str(r["IDN3"]) for r in reader.iterRecords()}
    districts = OfficialPolygons(records)
    workbook = load_workbook(stage / "crosswalk-2010.xlsx", read_only=True, data_only=True)
    old = list(workbook["SK"].values)
    workbook.close()
    assert old[0][1:3] == ("LAU1_NAT_CODE", "LAU2_NAT_CODE")
    historic = {str(row[2]): str(row[1]) for row in old[1:] if row[1] and row[2]}
    links = []
    for feature in lau_features:
        code = feature["properties"]["LAU_ID"]
        if (parent := historic.get(code)) and present.get(code) == parent:
            geometry = make_valid(shape(feature["geometry"]))
            if districts.containing(geometry, 0.96) == parent:
                links.append((code, parent, "SK municipality IDN4", LAU_2017))
    return lambda _, geometry: districts.match(geometry, 0.96), links

IRL = "https://www.cso.ie/en/methods/classifications/csodatastandardsandclassifications/csostatisticalclassifications/csocountyandnutsregionsclassification/"
AUT = "https://www.statistik.at/fileadmin/publications/Gemeindeverzeichnis_Stand_1.1.2019.pdf"


def irish_counties(stage):
    ns = {"w": "http://schemas.openxmlformats.org/wordprocessingml/2006/main"}
    with ZipFile(stage / "ireland-cso.docx") as archive:
        root = ET.fromstring(archive.read("word/document.xml"))
    names = {}
    for row in root.findall(".//w:tr", ns):
        cells = ["".join(n.text or "" for n in cell.findall(".//w:t", ns)).strip()
                 for cell in row.findall("w:tc", ns)]
        if len(cells) >= 5 and cells[4].startswith("Co. "):
            names[folded(cells[4][4:])] = cells[0]
    assert len(names) == 26 and len(set(names.values())) == 26
    return lambda name, _: names.get(folded(name.removeprefix("County "))), []


def austria_districts(lau_features):
    parts = defaultdict(list)
    links = []
    for feature in lau_features:
        code = feature["properties"]["LAU_ID"]
        if re.fullmatch(r"[0-9]{5}", code):
            parts[code[:3]].append(make_valid(shape(feature["geometry"])))
            links.append((code, code[:3], "Statistik Austria GKZ", LAU_2017))
    districts = OfficialPolygons((code, union_all(geometries)) for code, geometries in parts.items())
    return lambda _, geometry: districts.match(geometry, 0.94), links

NLD = "https://www.cbs.nl/nl-nl/onze-diensten/methoden/classificaties/overig/gemeentelijke-indelingen-per-jaar/indeling%20per%20jaar/gemeentelijke-indeling-op-1-januari-2022"
ATHOS = "https://www.statistics.gr/documents/20181/1210503/FEK_Nomimos_rev.pdf/9c385e3d-cd1c-4a9f-8caa-036bb1febe69"


def dutch_municipalities(stage):
    workbook = load_workbook(stage / "cbs-nld-2022.xlsx", read_only=True, data_only=True)
    records = list(workbook.active.values)
    workbook.close()
    assert records[0][:3] == ("Gemeentecode", "GemeentecodeGM", "Gemeentenaam")
    names = {folded(row[2]): row[1] for row in records[1:] if row[2]}
    assert len(names) == 345
    names[folded("Hengelo (O)")] = names[folded("Hengelo")]
    return lambda name, _: names.get(folded(name)), []

VERVIERS = "https://statbel.fgov.be/sites/default/files/files/opendata/Nuts/20200105-Note%20Refnis%20et%20Nuts-FR.pdf"
