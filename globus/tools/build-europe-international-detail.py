import argparse
from collections import defaultdict
import json
from pathlib import Path

from shapely import line_merge, make_valid, set_precision, union_all
from shapely.geometry import LineString, MultiLineString, Point, mapping, shape
from shapely.ops import nearest_points


def read(path):
    return json.loads(path.read_bytes())

def compact(value):
    return json.dumps(value, ensure_ascii=False, separators=(",", ":"), allow_nan=False).encode("utf-8")

def key(a, b):
    return tuple(sorted(tuple(round(float(v), 5) for v in point[:2]) for point in (a, b)))

def old_segment_owners(world, relevant):
    owners = defaultdict(set)
    for feature in world["features"]:
        iso = feature["properties"]["ADM0_A3"]
        iso = "XKX" if iso == "KOS" else iso
        if iso not in relevant:
            continue
        geometry = feature["geometry"]
        polygons = [geometry["coordinates"]] if geometry["type"] == "Polygon" else geometry["coordinates"]
        for polygon in polygons:
            for ring in polygon:
                for a, b in zip(ring, ring[1:]):
                    owners[key(a, b)].add(iso)
    return owners

def get_lines(geometry):
    if geometry.geom_type == "LineString" and not geometry.is_empty:
        return [geometry]
    return [line for part in getattr(geometry, "geoms", ()) for line in get_lines(part)]

def polygon_parts(geometry):
    if geometry.geom_type == "Polygon":
        return [geometry]
    return [polygon for part in getattr(geometry, "geoms", ()) for polygon in polygon_parts(part)]


def build(stage, repo, index_filename):
    natural = repo / "assets/geojson/natural-earth/10m"
    path = natural / "ne_10m_admin_0_countries.coastless.boundaries.js"
    declaration, asset = path.read_text(encoding="utf-8").split("=", 1)
    original = json.loads(asset.strip().rstrip(";"))
    source = stage / "public/v2"
    published = stage / "public/v5"
    profiles = read(source / "manifest.json")["datasets"]
    countries = set(profiles) - {"DEU"}
    owners = old_segment_owners(read(natural / "ne_10m_admin_0_countries.coast-aligned.geojson"), countries)
    pairs = defaultdict(list)
    remainder = []
    german = []
    for feature in original["features"]:
        for run in feature["geometry"]["coordinates"]:
            if feature["properties"].get("_ziselinReplaceInGermany"):
                german.append(run)
                continue
            pair = tuple(sorted(owners.get(key(run[0], run[1]), []))) if len(run) == 2 else ()
            if len(pair) == 2:
                pairs[pair].append(run)
            else:
                remainder.append(run)
    cached = {}
    def coast(iso):
        if iso not in cached:
            features = [f for filename in profiles[iso]["files"] for f in read(source / filename)["features"]]
            shapes = [shape(f["geometry"]) for f in features]
            valid = [g if g.is_valid else make_valid(g) for g in shapes]
            cached[iso] = union_all([polygon for geometry in valid for polygon in polygon_parts(geometry)]).boundary
        return cached[iso]

    high = []
    split = []
    # Keep the existing national depiction on explicitly disputed pairs.
    disputed = {("ARM", "AZE"), ("GEO", "RUS"), ("RUS", "UKR"), ("SRB", "XKX")}
    for (a, b), runs in sorted(pairs.items()):
        if (a, b) in disputed:
            remainder.extend(runs)
            continue
        baseline = line_merge(union_all([LineString(run) for run in runs]))
        if baseline.length < 0.015:
            remainder.extend(runs)
            continue
        corridor = baseline.buffer(0.026)
        left = coast(a).intersection(corridor)
        right = coast(b).intersection(corridor)
        agree = left.intersection(right.buffer(0.012))
        detailed = [line for line in get_lines(agree) if line.length >= 0.008]
        if not detailed:
            remainder.extend(runs)
            continue
        detailed_geometry = MultiLineString(detailed)
        coverage_buffer = detailed_geometry.buffer(0.013)
        coverage = baseline.intersection(coverage_buffer).length / baseline.length
        if coverage < 0.18 or detailed_geometry.length / baseline.length > 1.65:
            remainder.extend(runs)
            print(a, b, "ambiguous; overview kept", round(coverage, 3), flush=True)
            continue
        # Keep small unmatched stretches of the existing line. The official
        # polygon boundaries never fill territory or water.
        fallback = get_lines(baseline.difference(coverage_buffer))
        joints = []
        for line in fallback:
            for endpoint in (line.coords[0], line.coords[-1]):
                point = Point(endpoint)
                if point.distance(coverage_buffer.boundary) < 0.000015:
                    _, nearest = nearest_points(point, detailed_geometry)
                    if 0.00002 < point.distance(nearest) <= 0.01302:
                        joints.append(LineString([endpoint, nearest.coords[0]]))
        stitched = fallback + detailed + joints
        geom = set_precision(MultiLineString(stitched), 0.00001)
        code = a.lower() + "-" + b.lower()
        filename = "international-" + code + ".geojson"
        data = {"type": "FeatureCollection", "features": [
            {"type": "Feature", "properties": {"countries": [a, b]}, "geometry": mapping(geom)}
        ]}
        payload = compact(data)
        assert len(payload) < 25 * 1024 * 1024
        (published / filename).write_bytes(payload)
        high.append([code, filename, [round(v, 5) for v in geom.bounds]])
        split.append({"type": "Feature",
                      "properties": {"_ziselinBoundaryRole": "admin-0-shared-international-only", "_ziselinEuropeDetailPair": code},
                      "geometry": {"type": "MultiLineString", "coordinates": runs}})
        print(a, b, "matched", round(coverage, 3), flush=True)
    globals_ = [{"type": "Feature",
                "properties": {"_ziselinBoundaryRole": "admin-0-shared-international-only", **extra},
                "geometry": {"type": "MultiLineString", "coordinates": lines}}
               for lines, extra in [(remainder, {}), (german, {"_ziselinReplaceInGermany": True})]]
    assert len(high) >= 10
    original["features"] = globals_ + split
    path.write_bytes(declaration.encode() + b"=\n" + compact(original) + b";\n")
    header, data = index_filename.read_text(encoding="utf-8").split(" = ", 1)
    updated = json.loads(data.strip().rstrip(";"))
    updated["international"] = high
    index_filename.write_bytes(header.encode() + b" = " + compact(updated) + b";\n")
    manifest = read(published / "quellen.json")
    manifest["international"] = {"coveredPairs": [code for code, _, _ in high],
                                 "method": "Checked adjacent administrative polygon edges against both countries and existing Natural Earth lines."}
    (published / "quellen.json").write_bytes(compact(manifest))
    print("International pairs:", len(high))

if __name__ == "__main__":
    parser = argparse.ArgumentParser(description="Match international detail to the shared external edges of adjoining district datasets.")
    for name in ("stage", "repository", "output_index"):
        parser.add_argument(name, type=Path)
    args = parser.parse_args()
    build(args.stage, args.repository, args.output_index)
