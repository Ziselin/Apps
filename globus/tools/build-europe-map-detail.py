import argparse
from collections import defaultdict
import io
import json
from pathlib import Path
import zipfile

from pyproj import Transformer
import shapefile
from shapely import STRtree, line_merge, make_valid, set_precision, union_all
from shapely.geometry import MultiLineString, box, mapping, shape
from shapely.ops import transform

def compact(data):
    return json.dumps(data, ensure_ascii=False, separators=(",", ":"), allow_nan=False).encode("utf-8")

def read(path):
    return json.loads(path.read_bytes())

def components(geometry, kind):
    if geometry.geom_type == kind:
        if not geometry.is_empty:
            yield geometry
    elif hasattr(geometry, "geoms"):
        for member in geometry.geoms:
            yield from components(member, kind)

def shared_mesh(features):
    polygons = []
    identifiers = []
    for index, feature in enumerate(features):
        geometry = shape(feature["geometry"])
        if not geometry.is_valid:
            geometry = make_valid(geometry)
        for part in components(geometry, "Polygon"):
            geometry = set_precision(part, 0.00001)
            if not geometry.is_empty:
                polygons.append(geometry)
                identifiers.append(index)
    if not polygons:
        return []
    tree = STRtree(polygons)
    boundaries = [polygon.boundary for polygon in polygons]
    lines = []
    for i, neighbors in enumerate(tree.query(polygons, predicate="intersects")):
        if i == 0:
            pairs = neighbors
            continue
        for a, b in zip(pairs, neighbors):
            if a >= b or identifiers[a] == identifiers[b]:
                continue
            lines.extend(components(boundaries[a].intersection(boundaries[b]), "LineString"))
    return list(components(line_merge(union_all(lines)), "LineString")) if lines else []

def region_key(geometry):
    point = geometry.representative_point()
    return int(point.x // 7), int(point.y // 5)

def bbox(parts):
    bounds = [g.bounds for g in parts]
    return [round(f(b[i] for b in bounds), 5) for i, f in enumerate((min, min, max, max))]

def write_part(output, filename, features, shapes):
    payload = compact({"type": "FeatureCollection", "features": features})
    assert len(payload) < 25 * 1024 * 1024, filename
    (output / filename).write_bytes(payload)
    return [filename, bbox(shapes)]

def political_tiles(output, prefix, lines):
    by_area = defaultdict(list)
    for line in lines:
        # Keep each line whole. Grouping by location avoids tile edges becoming
        # spurious borders, and files use their real geometry extents.
        by_area[region_key(line)].append(line)
    files = []
    for index, (_, pieces) in enumerate(sorted(by_area.items()), 1):
        geometry = MultiLineString(pieces)
        files.append(write_part(output, f"{prefix}-{index:02}.geojson", [
            {"type": "Feature", "properties": {}, "geometry": mapping(geometry)},
        ], pieces))
    return files

def supplement_islands(stage, existing_land, german_detail, output):
    coast_extent = box(-33, 25, 45, 82)
    natural = []
    for feature in read(existing_land)["features"]:
        for piece in components(shape(feature["geometry"]), "Polygon"):
            if box(*piece.bounds).intersects(coast_extent):
                natural.append(make_valid(piece) if not piece.is_valid else piece)
    body = german_detail.read_text(encoding="utf-8").split(" = ", 1)[1].strip().rstrip(";")
    natural.extend(shape(f["geometry"]) for f in json.loads(body)["features"] if f["properties"].get("land"))
    tree = STRtree(natural)
    to_wgs = Transformer.from_crs(3857, 4326, always_xy=True).transform
    to_metric = Transformer.from_crs(4326, 3857, always_xy=True).transform
    w, s = to_metric(-33, 25)
    e, n = to_metric(45, 82)
    with zipfile.ZipFile(stage / "osm-simplified-land.zip") as source:
        filename = next(path for path in source.namelist() if path.endswith(".shp"))
        with shapefile.Reader(shp=io.BytesIO(source.read(filename))) as stream:
            islands = defaultdict(list)
            for record in stream.iterShapes():
                if record.bbox[0] < w or record.bbox[1] < s or record.bbox[2] > e or record.bbox[3] > n:
                    continue
                if record.bbox[2] - record.bbox[0] > 170000 or record.bbox[3] - record.bbox[1] > 170000:
                    continue
                geometry = shape(record.__geo_interface__)
                for part in components(make_valid(geometry) if not geometry.is_valid else geometry, "Polygon"):
                    if part.area < 20000:
                        continue
                    island = set_precision(transform(to_wgs, part), 0.00001)
                    if island.is_empty or tree.query(island, predicate="intersects").size:
                        continue
                    islands[region_key(island)].append(island)
    parts = []
    for number, (_, polygons) in enumerate(sorted(islands.items()), 1):
        features = [{"type": "Feature", "properties": {}, "geometry": mapping(polygon)} for polygon in polygons]
        parts.append(write_part(output, f"islands-{number:02}.geojson", features, polygons))
    return parts, sum(map(len, islands.values()))

def build(stage, repo, config):
    public = stage / "public"
    output = public / "v5"
    output.mkdir(exist_ok=True)
    metadata = read(public / "v2" / "manifest.json")["datasets"]
    provinces = read(stage / "state-sources" / "sources.json")
    admin_index = {}
    credits = {}
    for iso, item in sorted(metadata.items()):
        if iso == "DEU":
            continue
        features = [f for filename in item["files"] for f in read(public / "v2" / filename)["features"]]
        mesh = shared_mesh(features)
        districts = political_tiles(output, iso.lower() + "-districts", mesh) if item.get("level") != "ADM1" else []
        detail = {"districts": districts}
        credits[iso] = {"districts": item}
        province_lines = []
        if iso in provinces:
            meta = provinces[iso]
            province_lines = shared_mesh(read(stage / "state-sources" / (iso + ".geojson"))["features"])
            credits[iso]["provinces"] = {
                "source": meta["boundarySource"], "sourceUrl": meta["boundarySourceURL"],
                "license": meta["boundaryLicense"], "licenseUrl": meta["licenseSource"],
                "snapshotYear": meta["boundaryYearRepresented"], "boundaryId": meta["boundaryID"],
            }
        elif iso == "UKR":
            with zipfile.ZipFile(stage / "UKR.zip") as source:
                province_lines = shared_mesh(json.loads(source.read("ukr_admin1.geojson"))["features"])
            credits[iso]["provinces"] = item
        elif item.get("level") == "ADM1":
            province_lines = mesh
            detail["districts"] = []
        if province_lines:
            geometry = MultiLineString(province_lines)
            detail["provinces"] = write_part(output, iso.lower() + "-provinces.geojson", [
                {"type": "Feature", "properties": {}, "geometry": mapping(geometry)},
            ], province_lines)
        admin_index[iso] = detail
        print(iso, "shared district lines:", len(mesh), "province lines:", len(province_lines), flush=True)

    coast, island_count = supplement_islands(
        stage, repo / "assets/geojson/natural-earth/10m/ne_10m_land.geojson",
        repo / "assets/geojson/bkg/vg250/deu-detail-2026.js", output,
    )
    manifest = {
        "political": credits,
        "islands": {"source": "OpenStreetMap contributors / OSM Coastline", "license": "ODbL 1.0",
                    "sourceUrl": "https://osmdata.openstreetmap.de/data/land-polygons.html",
                    "licenseUrl": "https://www.openstreetmap.org/copyright",
                    "processing": "Offshore island polygons absent from existing land, transformed to WGS84 and rounded.",
                    "count": island_count},
    }
    (output / "quellen.json").write_bytes(compact(manifest))
    config.write_bytes(b"// Viewport bounds and file names only.\nwindow.GlobusEuropeMapDetailIndex = "
                       + compact({"countries": admin_index, "islands": coast}) + b";\n")
    files = list(output.iterdir())
    print("Countries:", len(admin_index), "islands:", island_count, "files:", len(files),
          "bytes:", sum(p.stat().st_size for p in files), "largest:", max(p.stat().st_size for p in files))

if __name__ == "__main__":
    parser = argparse.ArgumentParser(description="Build shared European administrative line detail and independent coastline island supplements.")
    for name in ("stage", "repository", "output_index"):
        parser.add_argument(name, type=Path)
    args = parser.parse_args()
    build(args.stage, args.repository, args.output_index)
