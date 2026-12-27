import argparse
from collections import defaultdict
from datetime import date, timedelta
import importlib.util
import json
from pathlib import Path
import sqlite3
import zipfile

from pyproj import Transformer
from shapely import make_valid, set_precision
from shapely.geometry import MultiPolygon, mapping
from shapely.ops import transform

def load_current_builder():
    filename = Path(__file__).with_name("build-german-district-history.py")
    spec = importlib.util.spec_from_file_location("build_current_districts", filename)
    module = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)
    return module

def compact(value):
    return json.dumps(value, ensure_ascii=False, separators=(",", ":"), allow_nan=False).encode("utf-8")

def build(archive, public, index_path):
    current = load_current_builder()
    first, last = "1945-12-31", "2025-12-31"
    db = sqlite3.connect(":memory:")
    db.row_factory = sqlite3.Row
    with zipfile.ZipFile(archive) as source:
        assert source.read("dokumentation/aktualitaet.txt").decode().strip() == current.AS_OF[:7]
        db.deserialize(source.read("vg-hist/vg-hist.gpkg"))
    converter = Transformer.from_crs(5243, 4326, always_xy=True)
    by_district = defaultdict(list)
    for row in db.execute("""
        SELECT VGHID, SKZ, GEN, BEZ, BEG_TOL, END_TOL, geom FROM vg_hist
        WHERE ADE=4 AND END_TOL>=? AND BEG_TOL<=? ORDER BY VGHID, BEG_TOL
    """, (first, last)):
        by_district[row["VGHID"]].append(row)

    output = public / "v4" / "deu"
    output.mkdir(parents=True, exist_ok=True)
    index = []
    packages = defaultdict(list)
    for identifier, rows in by_district.items():
        # Include the 1 January 2026 successor in continuity checks so an unchanged
        # 2025 shape does not get a misleading expiration date.
        successor = db.execute("""
            SELECT VGHID, SKZ, GEN, BEZ, BEG_TOL, END_TOL, geom FROM vg_hist
            WHERE ADE=4 AND VGHID=? AND BEG_TOL=?
        """, (identifier, current.AS_OF)).fetchone()
        versions = []
        previous = None
        for row in rows + ([successor] if successor else []):
            geometry = current.decode_geometry(row["geom"])
            if not geometry.is_valid:
                geometry = make_valid(geometry)
            continuous = bool(previous and date.fromisoformat(previous["end"]) + timedelta(days=1)
                              == date.fromisoformat(row["BEG_TOL"]) and previous["geometry"].equals(geometry))
            if continuous:
                previous["end"] = row["END_TOL"]
            else:
                previous = {"start": row["BEG_TOL"], "end": row["END_TOL"], "geometry": geometry, "names": []}
                versions.append(previous)
            if row["BEG_TOL"] <= last:
                start = int(row["BEG_TOL"][:4])
                end = int(row["END_TOL"][:4]) - (row["END_TOL"][5:] < "12-31")
                if max(1945, start) <= min(2025, end):
                    previous["names"].append([row["GEN"], row["SKZ"], row["BEZ"], max(1945, start), min(2025, end)])
        packages[identifier[:2]].append((identifier, versions))

    for region, districts in packages.items():
        for offset in range(0, len(districts), 12):
            filename = f"{region.lower()}-{offset // 12 + 1:02}.geojson"
            features = []
            for identifier, versions in districts[offset:offset+12]:
                for version in versions:
                    if not version["names"]:
                        continue
                    geometry = transform(converter.transform, version["geometry"])
                    polygon = set_precision(MultiPolygon(current.polygonal(geometry)), 0.00001)
                    assert not polygon.is_empty and polygon.is_valid
                    source_id = identifier + "~" + version["start"]
                    props = {
                        "sourceId": source_id, "name": version["names"][0][0],
                        "validFrom": version["start"], "validTo": None if version["end"] == "9999-12-31" else version["end"],
                        "boundaryAsOf": current.AS_OF, "source": "BKG VG-Hist",
                    }
                    features.append({"type": "Feature", "properties": props, "geometry": mapping(polygon)})
                    for name, code, classification, begin_year, end_year in version["names"]:
                        index.append([source_id, f"../v4/deu/{filename}", name, code, classification, begin_year, end_year])
            if features:
                payload = compact({"type": "FeatureCollection", "features": features})
                assert len(payload) < 25 * 1024 * 1024
                (output / filename).write_bytes(payload)

    open_data = {"minYear": 1945, "maxYear": 2025, "entries": index}
    index_path.write_bytes(b"// BKG VG-Hist year-end lookup, without geometries.\nwindow.GlobusGermanDistrictHistory = " + compact(open_data) + b";\n")
    manifest = json.loads((public / "v3" / "deu-bkg-2026-quellen.json").read_bytes())
    manifest.update({"selectionDay": "12-31", "minYear": 1945, "maxYear": 2025,
                     "geometryFiles": len(list(output.glob("*.geojson"))), "indexRows": len(index)})
    (public / "v4" / "deu-quellen.json").write_bytes(compact(manifest))
    print("Index rows:", len(index), "Files:", manifest["geometryFiles"], "Bytes:", sum(p.stat().st_size for p in output.glob("*.geojson")))
    for item in index:
        if item[2] == "Wartburgkreis":
            print(item)

if __name__ == "__main__":
    parser = argparse.ArgumentParser(description="Build historical BKG district boundary assets and a year-end index.")
    for name in ("archive", "public", "index"):
        parser.add_argument(name, type=Path)
    args = parser.parse_args()
    build(args.archive, args.public, args.index)
