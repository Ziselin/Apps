import argparse
from collections import defaultdict
import importlib.util
import json
from pathlib import Path
import sqlite3
import zipfile

from pyproj import Transformer
from shapely import line_merge, make_valid, set_precision, union_all
from shapely.geometry import MultiLineString, MultiPolygon, Polygon, box, mapping, shape
from shapely.ops import transform

def load_geometry_helpers():
    spec = importlib.util.spec_from_file_location("districts", Path(__file__).with_name("build-german-district-history.py"))
    module = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)
    return module

def compact(data):
    return json.dumps(data, ensure_ascii=False, separators=(",", ":"), allow_nan=False)

def polyrings(geometry):
    coordinates = geometry["coordinates"]
    return coordinates if geometry["type"] == "Polygon" else [ring for poly in coordinates for ring in poly]

def segment_key(a, b):
    return tuple(sorted(tuple(round(float(v), 5) for v in point[:2]) for point in (a, b)))

def build(archive, repository):
    assets = repository / "assets"
    natural = assets / "geojson" / "natural-earth" / "10m"
    admin = json.loads((natural / "ne_10m_admin_0_countries.coast-aligned.geojson").read_bytes())
    germany = next(f for f in admin["features"] if f["properties"]["ADM0_A3"] == "DEU")
    segments = {segment_key(a, b) for ring in polyrings(germany["geometry"]) for a, b in zip(ring, ring[1:])}
    old_file = natural / "ne_10m_admin_0_countries.coastless.boundaries.js"
    declaration, old = old_file.read_text(encoding="utf-8").split("=", 1)
    old = json.loads(old.strip().rstrip(";"))
    low = defaultdict(list)
    for feature in old["features"]:
        for line in feature["geometry"]["coordinates"]:
            is_german = all(segment_key(a, b) in segments for a, b in zip(line, line[1:]))
            low[is_german].append(line)
    assert 500 < len(low[True]) < 2000, len(low[True])
    old["features"] = [{
        "type": "Feature", "properties": {"_ziselinBoundaryRole": "admin-0-shared-international-only",
                                          **({"_ziselinReplaceInGermany": True} if is_german else {})},
        "geometry": {"type": "MultiLineString", "coordinates": low[is_german]},
    } for is_german in (False, True)]

    helpers = load_geometry_helpers()
    db = sqlite3.connect(":memory:")
    with zipfile.ZipFile(archive) as source:
        assert source.read("dokumentation/aktualitaet.txt").decode().strip() == "01.01.2026"
        db.deserialize(source.read("vg250_ebenen_0101/DE_VG250.gpkg"))
    convert = Transformer.from_crs(25832, 4326, always_xy=True).transform
    features = []
    sizes = {}
    for level in range(1, 5):
        allowed = [helpers.decode_geometry(row[0]) for row in db.execute(
            "SELECT geom FROM vg250_li WHERE AGZ=? AND GMK IN (0, 8) AND RDG=1", (level,))]
        merged = line_merge(MultiLineString(allowed))
        geometry = set_precision(transform(convert, merged.simplify(12, preserve_topology=True)), 0.00001)
        features.append({"type": "Feature", "properties": {"level": level}, "geometry": mapping(geometry)})
        sizes[level] = len(allowed)
    provisional = [helpers.decode_geometry(row[0]) for row in db.execute(
        "SELECT geom FROM vg250_li WHERE AGZ=2 AND GMK=0 AND RDG=2")]
    if provisional:
        geometry = set_precision(transform(convert, line_merge(MultiLineString(provisional))), 0.00001)
        features.append({"type": "Feature", "properties": {"level": 2, "provisional": True}, "geometry": mapping(geometry)})
    # Supplement only independent, offshore islands absent from the full
    # Natural Earth land silhouette. Official maritime areas (GF 2) never
    # enter the land overlay. Existing water polygons render above this layer.
    bounds = box(5.5, 53.0, 14.8, 55.35)
    land = json.loads((natural / "ne_10m_land.geojson").read_bytes())
    nearby = []
    for feature in land["features"]:
        for part in helpers.polygonal(shape(feature["geometry"])):
            if box(*part.bounds).intersects(bounds):
                nearby.append(make_valid(part))
    baseline = union_all(nearby)
    blob, = db.execute("SELECT geom FROM vg250_sta WHERE GF=4").fetchone()
    islands = []
    for part in helpers.polygonal(helpers.decode_geometry(blob)):
        if not 20000 <= part.area <= 100000000:
            continue
        projected = transform(convert, part)
        if projected.intersects(bounds) and not projected.intersects(baseline):
            islands.append(set_precision(projected, 0.00001))
    assert islands and all(island.is_valid and not island.is_empty for island in islands)
    features += [{"type": "Feature", "properties": {"land": True}, "geometry": mapping(island)} for island in islands]
    out = assets / "geojson" / "bkg" / "vg250"
    out.mkdir(parents=True, exist_ok=True)
    asset = out / "deu-detail-2026.js"
    manifest = {"type": "FeatureCollection", "source": "BKG VG250, © BKG (2026), dl-de/by-2-0, Daten verändert",
                "asOf": "2026-01-01", "features": features}
    asset.write_text("window.GlobusGermanMapDetail = " + compact(manifest) + ";\n", encoding="utf-8")
    ordered = json.loads(old_file.read_text(encoding="utf-8").split("=", 1)[1].strip().rstrip(";"))
    if not any(f["properties"].get("_ziselinReplaceInGermany") for f in ordered["features"]):
        old_file.write_text(declaration + "=\n" + compact(old) + ";\n", encoding="utf-8")
    print("BKG source lines by level:", sizes, "Natural Earth segments matched:", len(low[True]), "New island polygons:", len(islands),
          "asset bytes:", asset.stat().st_size)
    print("Example new islands:", [(round(i.centroid.x, 5), round(i.centroid.y, 5)) for i in islands[:12]])

if __name__ == "__main__":
    parser = argparse.ArgumentParser(description="Build independent BKG boundary lines and offshore island supplements for close zooms.")
    parser.add_argument("archive", type=Path)
    parser.add_argument("repository", type=Path)
    args = parser.parse_args()
    build(args.archive, args.repository)
