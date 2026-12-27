import argparse
from collections import defaultdict
import json
from pathlib import Path

from shapely import STRtree, line_locate_point, line_merge, make_valid, points, set_precision, union_all
from shapely.geometry import LineString, MultiLineString, mapping, shape
from shapely.ops import substring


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


# Distances are in WGS84 degrees, as in the two published source datasets.
# Keep the outline close to the existing border and retain its original nodes.
MATCH_CORRIDOR = 0.018
JOIN_LIMIT = 0.006
END_MARGIN = 0.002


def replace_border_chain(baseline, tree, crosses_other_border):
    choices = []
    nearby = tree.query(baseline.buffer(MATCH_CORRIDOR), predicate="intersects")
    for index in nearby:
        piece = tree.geometries[index]
        # Never stretch a candidate across a different branch or border pair.
        for candidate in get_lines(piece.intersection(baseline.buffer(MATCH_CORRIDOR, cap_style="flat"))):
            if candidate.length < 0.012 or not candidate.is_simple:
                continue
            coordinates = list(candidate.coords)
            measures = line_locate_point(baseline, points(coordinates))
            if measures[-1] < measures[0]:
                coordinates.reverse()
                measures = measures[::-1]
            inside = [i for i, measure in enumerate(measures)
                      if END_MARGIN < measure < baseline.length - END_MARGIN]
            if len(inside) < 2:
                continue
            first, last = inside[0], inside[-1]
            coordinates = coordinates[first:last + 1]
            measures = measures[first:last + 1]
            candidate = LineString(coordinates)
            lo, hi = float(measures[0]), float(measures[-1])
            if hi - lo < 0.01:
                continue
            if (measures[1:] - measures[:-1]).min() < -0.003:
                continue
            if (measures.min() < lo - 0.002 or measures.max() > hi + 0.002
                            or candidate.length > (hi - lo) * 1.65):
                continue
            old = substring(baseline, lo, hi)
            if (candidate.hausdorff_distance(old) > MATCH_CORRIDOR
                            or candidate.length < old.length * 0.85):
                continue
            head, tail = old.coords[0], old.coords[-1]
            if LineString([head, coordinates[0]]).length > JOIN_LIMIT or LineString([tail, coordinates[-1]]).length > JOIN_LIMIT:
                continue
            # One continuous splice between exact points of the existing line.
            coordinates[0], coordinates[-1] = head, tail
            replacement = LineString(coordinates)
            if replacement.is_simple and not crosses_other_border(replacement, old):
                choices.append((lo, hi, replacement))
    chosen = []
    for lo, hi, replacement in sorted(choices, key=lambda item: -(item[1] - item[0])):
        if all(hi + END_MARGIN < start or lo > stop + END_MARGIN for start, stop, _ in chosen):
            chosen.append((lo, hi, replacement))
    if not chosen:
        return baseline, 0
    coordinates = []
    offset = 0
    for lo, hi, replacement in sorted(chosen, key=lambda item: item[0]):
        coordinates.extend(substring(baseline, offset, lo).coords[:-1])
        coordinates.extend(replacement.coords[:-1])
        offset = hi
    coordinates.extend(substring(baseline, offset, baseline.length).coords)
    route = LineString(coordinates)
    if not route.is_simple:
        return baseline, 0
    return route, len(chosen)


def build(stage, repo, index_filename):
    natural = repo / "assets/geojson/natural-earth/10m"
    path = natural / "ne_10m_admin_0_countries.coastless.boundaries.js"
    declaration, asset = path.read_text(encoding="utf-8").split("=", 1)
    original = json.loads(asset.strip().rstrip(";"))
    source = stage / "public/v2"
    published = stage / "public/v6"
    published.mkdir(exist_ok=True)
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

    overview = [(None, LineString(run)) for run in remainder + german]
    overview.extend((pair, LineString(run)) for pair, runs in pairs.items() for run in runs)
    overview_tree = STRtree([line for _, line in overview])

    def crosses_other_border(candidate, prior, pair):
        return any(overview[index][0] != pair and not prior.crosses(overview[index][1])
                   for index in overview_tree.query(candidate, predicate="crosses"))

    high = []
    split = []
    installed = []
    # Keep the existing national depiction on explicitly disputed pairs.
    disputed = {("ARM", "AZE"), ("GEO", "RUS"), ("RUS", "UKR"), ("SRB", "XKX")}
    replacement_count = 0
    for (a, b), runs in sorted(pairs.items()):
        if (a, b) in disputed:
            remainder.extend(runs)
            continue
        baseline = line_merge(union_all([LineString(run) for run in runs]))
        if baseline.length < 0.015:
            remainder.extend(runs)
            continue
        corridor = baseline.buffer(0.023)
        left = coast(a).intersection(corridor)
        right = coast(b).intersection(corridor)
        agree = left.intersection(right.buffer(0.008))
        candidates = get_lines(line_merge(union_all(get_lines(agree)))) if not agree.is_empty else []
        if not candidates or not baseline.is_simple:
            remainder.extend(runs)
            continue
        tree = STRtree(candidates)
        pair = (a, b)
        chains = [replace_border_chain(line, tree, lambda route, old: crosses_other_border(route, old, pair))
                  for line in get_lines(baseline)]
        replacements = sum(count for _, count in chains)
        if not replacements:
            remainder.extend(runs)
            continue
        geom = set_precision(MultiLineString([chain for chain, _ in chains]), 0.00001)
        if (geom.is_empty or not geom.is_simple
                        or len(get_lines(geom)) != len(get_lines(baseline))
                        or crosses_other_border(geom, baseline, pair)
                        or any(geom.crosses(detail) and not baseline.crosses(old) for old, detail in installed)):
            remainder.extend(runs)
            continue
        installed.append((baseline, geom))
        replacement_count += replacements
        code = a.lower() + "-" + b.lower()
        filename = "international-" + code + ".geojson"
        data = {"type": "FeatureCollection", "features": [
            {"type": "Feature", "properties": {"countries": [a, b]}, "geometry": mapping(geom)}
        ]}
        payload = compact(data)
        assert len(payload) < 25 * 1024 * 1024
        (published / filename).write_bytes(payload)
        high.append([code, "../v6/" + filename, [round(v, 5) for v in geom.bounds]])
        split.append({"type": "Feature",
                      "properties": {"_ziselinBoundaryRole": "admin-0-shared-international-only", "_ziselinEuropeDetailPair": code},
                      "geometry": {"type": "MultiLineString", "coordinates": runs}})
        print(a, b, replacements, "verified splices", flush=True)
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
    manifest = read(stage / "public/v5/quellen.json")
    manifest["international"] = {"coveredPairs": [code for code, _, _ in high],
                                 "method": "Verified continuous, simple routes anchored to the existing Natural Earth lines.",
                                 "verifiedSplices": replacement_count}
    (published / "quellen.json").write_bytes(compact(manifest))
    print("International pairs:", len(high))

if __name__ == "__main__":
    parser = argparse.ArgumentParser(description="Match international detail to the shared external edges of adjoining district datasets.")
    for name in ("stage", "repository", "output_index"):
        parser.add_argument(name, type=Path)
    args = parser.parse_args()
    build(args.stage, args.repository, args.output_index)
