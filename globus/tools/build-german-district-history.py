import argparse
from collections import defaultdict
from datetime import date, timedelta
import json
from pathlib import Path
import sqlite3
import zipfile

from pyproj import Transformer
from shapely import from_wkb, make_valid, set_precision
from shapely.geometry import MultiPolygon, mapping
from shapely.ops import transform

AS_OF = "2026-01-01"
PRODUCT = "https://gdz.bkg.bund.de/index.php/default/open-data/verwaltungsgebiete-historisch-vg-hist.html"
SOURCES = "https://sgx.geodatenzentrum.de/web_public/gdz/datenquellen/datenquellen_vg-hist.pdf"
FILENAME = "deu-bkg-2026.geojson"

def decode_geometry(blob):
    # GeoPackage binary header precedes the standard WKB payload.
    assert blob[:2] == b"GP"
    envelope_size = (0, 32, 48, 48, 64)[(blob[3] >> 1) & 7]
    return from_wkb(blob[8 + envelope_size:])

def polygonal(geometry):
    if geometry.geom_type == "Polygon":
        return [geometry]
    if geometry.geom_type in ("MultiPolygon", "GeometryCollection"):
        return [polygon for part in geometry.geoms for polygon in polygonal(part)]
    return []

def build(archive, published, old_index, new_index):
    database = sqlite3.connect(":memory:")
    database.row_factory = sqlite3.Row
    with zipfile.ZipFile(archive) as source:
        assert source.read("dokumentation/aktualitaet.txt").decode().strip() == AS_OF[:7]
        database.deserialize(source.read("vg-hist/vg-hist.gpkg"))
    history = defaultdict(list)
    for row in database.execute("""
        SELECT VGHID, SKZ, GEN, BEZ, BEG_TOL, END_TOL, geom
        FROM vg_hist WHERE ADE=4 AND BEG_TOL<=? ORDER BY VGHID, BEG_TOL DESC
    """, (AS_OF,)):
        history[row["VGHID"]].append(row)
    converter = Transformer.from_crs(5243, 4326, always_xy=True)
    records, entries = [], []
    merged, changed = 0, 0
    bounds = []
    for identifier, rows in history.items():
        current = rows[0]
        if current["END_TOL"] < AS_OF:
            continue
        geometry = decode_geometry(current["geom"])
        comparison = geometry if geometry.is_valid else make_valid(geometry)
        start = current["BEG_TOL"]
        geometry_count = 1
        for previous in rows[1:]:
            if date.fromisoformat(previous["END_TOL"]) + timedelta(days=1) != date.fromisoformat(start):
                break
            earlier = decode_geometry(previous["geom"])
            if not earlier.is_valid:
                earlier = make_valid(earlier)
            if not comparison.equals(earlier):
                break
            start = previous["BEG_TOL"]
            geometry_count += 1
        merged += geometry_count - 1
        changed += start != current["BEG_TOL"]
        projected = transform(converter.transform, comparison)
        result = set_precision(MultiPolygon(polygonal(projected)), 0.00001)
        assert not result.is_empty and result.is_valid
        bounds.append(result.bounds)
        name = current["GEN"]
        district_type = current["BEZ"]
        indexed_name = f"{name}, {district_type.title()}" if district_type in ("kreisfreie Stadt", "Stadtkreis") else name
        properties = {
            "sourceId": identifier, "name": name, "officialCode": current["SKZ"],
            "districtType": district_type, "validFrom": start, "boundaryAsOf": AS_OF,
            "sourceRecordFrom": current["BEG_TOL"], "source": "BKG VG-Hist",
        }
        records.append({"type": "Feature", "properties": properties, "geometry": mapping(result)})
        entries.append([indexed_name, [identifier], "../v3/" + FILENAME,
                        [current["SKZ"], f"{district_type} {name}"]])
    assert len(records) == len({f["properties"]["officialCode"] for f in records}) == 401
    archive_dir = published / "v3"
    archive_dir.mkdir(parents=True, exist_ok=True)
    data = {"type": "FeatureCollection", "features": records}
    asset = archive_dir / FILENAME
    asset.write_text(json.dumps(data, ensure_ascii=False, separators=(",", ":"), allow_nan=False), encoding="utf-8")
    assert asset.stat().st_size < 25 * 1024 * 1024
    catalog = json.loads(old_index.read_text(encoding="utf-8").split(" = ", 1)[1][:-2])
    old = catalog["DEU"]
    filename = "../v3/" + FILENAME
    catalog["DEU"] = {
        **old, "parts": {filename: [round(fn(b[i] for b in bounds), 5)
                         for i, fn in enumerate((min, min, max, max))]},
        "entries": entries, "legacyEntries": old.get("legacyEntries", old["entries"]),
    }
    new_index.write_text("// Administrative names, bounding boxes and file references; no geometries.\n"
                         + "window.EarthMapEuropePilotIndex = "
                         + json.dumps(catalog, ensure_ascii=False, separators=(",", ":")) + ";\n", encoding="utf-8")
    manifest = {
        "source": "BKG VG-Hist", "sourceUrl": PRODUCT, "dataSources": SOURCES,
        "asOf": AS_OF, "license": "CC BY 4.0", "licenseUrl": "https://creativecommons.org/licenses/by/4.0/",
        "attribution": "© BKG (2026), CC BY 4.0, Daten verändert",
        "processing": "EPSG:5243 nach WGS84, Koordinaten gerundet; unmittelbar aufeinanderfolgende topologisch gleiche Flächen derselben VGHID zusammengefasst.",
        "validityMeaning": "Frühester belegter Beginn des unveränderten Verlaufs im VG-Hist; Zeitreihe ab 1945.",
        "dataset": FILENAME, "districts": len(records), "earlierStartCount": changed,
        "mergedPreviousRecords": merged,
    }
    (archive_dir / "deu-bkg-2026-quellen.json").write_text(json.dumps(manifest, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(json.dumps(manifest, ensure_ascii=False))
    for feature in records:
        props = feature["properties"]
        if props["officialCode"] in ("13073", "08115", "03159", "16063"):
            print(props["officialCode"], props["name"], props["validFrom"], props["sourceRecordFrom"])
    print("Bytes:", asset.stat().st_size)

if __name__ == "__main__":
    parser = argparse.ArgumentParser(description="Publish the current VG-Hist districts with verified continuity of the recorded boundary.")
    for name in ("archive", "published", "old_index", "new_index"):
        parser.add_argument(name, type=Path)
    args = parser.parse_args()
    build(args.archive, args.published, args.old_index, args.new_index)
