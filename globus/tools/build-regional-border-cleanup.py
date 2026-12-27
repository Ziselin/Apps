import argparse
from collections import defaultdict
import importlib.util
import json
from pathlib import Path
import sqlite3
import zipfile

from pyproj import Transformer
from shapely import STRtree, line_merge, make_valid, set_precision, union_all
from shapely.geometry import LineString, MultiLineString, Point, box, mapping, shape
from shapely.ops import nearest_points, transform

def load_helper(filename):
    path = Path(__file__).with_name(filename)
    spec = importlib.util.spec_from_file_location(path.stem, path)
    module = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)
    return module

def read(path):
    return json.loads(path.read_bytes())

def read_script(path):
    declaration, asset = path.read_text(encoding="utf-8").split("=", 1)
    return declaration, json.loads(asset.strip().rstrip(";"))

def write_script(path, declaration, content, compact):
    path.write_bytes(declaration.encode() + b"=\n" + compact(content) + b";\n")

def political_geometry(path):
    return [shape(feature["geometry"]) for feature in read(path)["features"]]

def snapped(boundary, original, clipped, tolerance):
    points = list(clipped.coords)
    if not boundary.intersects(original):
        return clipped
    for i, j in [(0, 1), (-1, -2)]:
        endpoint = Point(points[i])
        if endpoint.distance(Point(original.coords[i])) < 0.00005:
            continue
        endpoint_dist = boundary.distance(endpoint)
        if endpoint_dist > tolerance * 1.15 or endpoint_dist < 0.000015:
            continue
        if boundary.distance(Point(points[j])) < endpoint_dist + tolerance * 0.2:
            continue
        _, target = nearest_points(endpoint, boundary)
        points[i] = target.coords[0]
    route = LineString(points)
    return route if route.is_simple else clipped

def harmonize(lines, land, boundary, province_lines, helpers):
    shore = land.buffer(0.0012)
    boundary_strip = boundary.buffer(0.0040)
    province_strip = province_lines.buffer(0.0025)
    result = []
    for line in lines:
        land_part = line.intersection(shore)
        for inland in helpers.components(land_part, "LineString"):
            cut = inland.difference(boundary_strip)
            for section in helpers.components(cut, "LineString"):
                section = snapped(boundary, inland, section, 0.0040)
                for district in helpers.components(section.difference(province_strip), "LineString"):
                    district = snapped(province_lines, section, district, 0.0025)
                    if district.length > 0.0003:
                        result.extend(helpers.components(set_precision(district, 0.00001), "LineString"))
    return result

def german_junction_lines(features, archive, geometry_helpers):
    # Three foreign borders meet the more detailed German VG250 border near
    # Basel, the Bavarian/Czech/Austrian junction and the Lusatian Neisse.
    nodes = [(7.588, 47.589), (13.839, 48.770), (14.826, 50.871)]
    windows = union_all([Point(node).buffer(0.038) for node in nodes])
    database = sqlite3.connect(":memory:")
    with zipfile.ZipFile(archive) as source:
        database.deserialize(source.read("vg250_ebenen_0101/DE_VG250.gpkg"))
    polygon, = database.execute("select geom from vg250_sta where GF=4").fetchone()
    transformer = Transformer.from_crs(25832, 4326, always_xy=True)
    land = transform(transformer.transform, geometry_helpers.decode_geometry(polygon))
    interior = land.intersection(windows)
    cleaned, replaced, detail = [], [], []
    for feature in features:
        props = feature["properties"]
        if props.get("_ziselinGermanJunction"):
            if props["_ziselinGermanJunction"] == "detail":
                continue
            props = {k: v for k, v in props.items() if k != "_ziselinGermanJunction"}
        if props.get("_ziselinReplaceInGermany") or props.get("_ziselinEuropeDetailPair"):
            cleaned.append({**feature, "properties": props})
            continue
        remaining = []
        for coords in feature["geometry"]["coordinates"]:
            line = LineString(coords)
            if line.intersection(interior).length <= 0.0003:
                remaining.append(coords)
                continue
            replaced.append(coords)
            detail.extend([list(part.coords) for part in get_lines(line.difference(interior))])
        if remaining:
            cleaned.append({**feature, "properties": props, "geometry": {"type": "MultiLineString", "coordinates": remaining}})
    for kind, lines in [("legacy", replaced), ("detail", detail)]:
        if lines:
            cleaned.append({"type": "Feature",
                            "properties": {"_ziselinBoundaryRole": "admin-0-shared-international-only", "_ziselinGermanJunction": kind},
                            "geometry": {"type": "MultiLineString", "coordinates": lines}})
    return cleaned, len(replaced)

def get_lines(geometry):
    if geometry.geom_type == "LineString":
        return [] if geometry.is_empty else [geometry]
    return [line for part in getattr(geometry, "geoms", ()) for line in get_lines(part)]

def build(stage, repo, vg250):
    helper = load_helper("build-europe-map-detail.py")
    german_helper = load_helper("build-german-district-history.py")
    international_helper = load_helper("build-europe-international-detail.py")
    natural = repo / "assets/geojson/natural-earth/10m"
    p = repo / "globus/config/europe-map-detail-index.js"
    declaration, index = read_script(stage / "europe-map-detail-index.js")
    raw = stage / "public"
    output = raw / "v7"
    output.mkdir(exist_ok=True)
    admin_record = read(natural / "ne_10m_admin_0_countries.coast-aligned.geojson")
    scope = {"SVN", "MNE", "XKX", "PRT", "CHE"}
    owners = international_helper.old_segment_owners(admin_record, scope | {"DEU"})
    national = defaultdict(list)
    old_path = natural / "ne_10m_admin_0_countries.coastless.boundaries.js"
    old_header, old_borders = read_script(old_path)
    full_country = {}
    for feature in admin_record["features"]:
        iso = feature["properties"]["ADM0_A3"]
        iso = "XKX" if iso == "KOS" else iso
        if iso in scope:
            full_country[iso] = make_valid(shape(feature["geometry"]))
    active_international = {code: filename for code, filename, _ in index["international"]}
    for feature in old_borders["features"]:
        props = feature["properties"]
        if props.get("_ziselinGermanJunction") == "detail":
            continue
        pair = props.get("_ziselinEuropeDetailPair")
        if pair in active_international:
            for iso in pair.upper().split("-"):
                if iso in scope:
                    national[iso].extend(political_geometry(raw / "v5" / active_international[pair]))
            continue
        for line in feature["geometry"]["coordinates"]:
            if len(line) == 2:
                for iso in owners.get(international_helper.key(*line), set()) & scope:
                    national[iso].append(LineString(line))
    _, german = read_script(repo / "assets/geojson/bkg/vg250/deu-detail-2026.js")
    national["CHE"].append(next(shape(f["geometry"]) for f in german["features"] if f["properties"].get("level")==1))

    oceans = read(natural / "ne_10m_land.geojson")
    physical = [make_valid(poly) for f in oceans["features"]
                for poly in helper.components(shape(f["geometry"]), "Polygon")
                if box(*poly.bounds).intersects(box(-32, 29, 23, 50))]
    coast_tree = STRtree(physical)
    summary = {}
    for iso in sorted(scope):
        country = index["countries"][iso]
        context = full_country[iso].buffer(0.22)
        coast_land = union_all([physical[i].intersection(context) for i in coast_tree.query(context, predicate="intersects")])
        boundary = union_all(national[iso])
        provinces = country.get("provinces")
        districts = country["districts"]
        province_parts = []
        if provinces and iso not in ("SVN", "MNE"):
            province_parts = [line for geometry in political_geometry(raw / "v5" / provinces[0])
                              for line in helper.components(geometry, "LineString")]
        if iso in ("SVN", "MNE", "XKX"):
            src = read(stage / f"{iso}-full.geojson")
            meshes = helper.shared_mesh(src["features"])
        else:
            meshes = [line for filename, _ in districts for geometry in political_geometry(raw / "v5" / filename)
                      for line in helper.components(geometry, "LineString")]
        if iso == "MNE":
            province_parts, meshes = meshes, []
        province_lines = harmonize(province_parts, coast_land, boundary, MultiLineString([]), helper)
        district_lines = harmonize(meshes, coast_land, boundary, union_all(province_lines), helper)
        country["districts"] = [[f"../v7/{filename}", extent] for filename, extent in
                                helper.political_tiles(output, iso.lower() + "-districts", district_lines)]
        country.pop("provinces", None)
        if province_lines:
            geometry = MultiLineString(province_lines)
            file, extent = helper.write_part(output, iso.lower() + "-provinces.geojson",
                [{"type": "Feature", "properties": {}, "geometry": mapping(geometry)}], province_lines)
            country["provinces"] = ["../v7/" + file, extent]
        summary[iso] = {"districtLines": len(district_lines), "provinceLines": len(province_lines),
                        "detailedSource": "geoBoundaries unsimplified geometry" if iso in ("SVN", "MNE", "XKX") else "existing geoBoundaries boundary source"}
        print(iso, summary[iso], flush=True)

    index["districtsReplaceLegacyProvince"] = {"SVN": "SVN", "XKX": "KOS"}
    old_borders["features"], junctions = german_junction_lines(old_borders["features"], vg250, german_helper)
    summary["DEU"] = {"nearbyForeignSegmentsClippedToBkgLand": junctions}
    write_script(p, declaration, index, helper.compact)
    write_script(old_path, old_header, old_borders, helper.compact)
    manifest = read(raw / "v6/quellen.json")
    manifest["regionalCleanup"] = summary
    manifest["regionalMethod"] = "One local hierarchy; political lines trimmed to coastline land and matched to the published national or province line."
    (output / "quellen.json").write_bytes(helper.compact(manifest))
    print("DEU",summary["DEU"])

if __name__ == "__main__":
    parser = argparse.ArgumentParser(description="Correct independent regional strokes without modifying physical land or water.")
    for name in ("stage", "repository", "vg250"):
        parser.add_argument(name, type=Path)
    args = parser.parse_args()
    build(args.stage, args.repository, args.vg250)
