import argparse
from collections import defaultdict
import json
from pathlib import Path

from shapely import STRtree, line_locate_point, line_merge, make_valid, points, union_all
from shapely.geometry import LineString, MultiLineString, Point, mapping, shape
from shapely.ops import substring

detail = __import__("build-europe-international-detail")
DISPUTED = {("ARM", "AZE"), ("GEO", "RUS"), ("RUS", "UKR"), ("SRB", "XKX")}
VERSION = "v17"
CORRIDOR = 0.024
AGREEMENT = 0.010


def proposals(baseline, candidates):
    # Compare local pieces independently. A large turn elsewhere in the
    # country-pair route must not reject an otherwise well-matched section.
    for piece in candidates:
        for line in detail.get_lines(piece):
            coords = list(line.coords)
            measures = line_locate_point(baseline, points(coords))
            if measures[-1] < measures[0]:
                coords.reverse()
                measures = measures[::-1]
            for start in range(0, len(coords) - 1, 180):
                stop = min(start + 300, len(coords))
                indices = [i for i in range(start, stop) if 0.002 < measures[i] < baseline.length - 0.002]
                if len(indices) < 2:
                    continue
                a, b = indices[0], indices[-1]
                lo, hi = float(measures[a]), float(measures[b])
                if hi - lo < 0.009 or min(measures[a:b+1]) < lo - 0.003 or max(measures[a:b+1]) > hi + 0.003:
                    continue
                prior = substring(baseline, lo, hi)
                source = coords[a:b+1]
                route = LineString(source)
                if (route.length < prior.length * 0.90 or route.length > prior.length * 2.8
                        or route.hausdorff_distance(prior) > CORRIDOR):
                    continue
                ends = [LineString([prior.coords[0], source[0]]).length,
                        LineString([prior.coords[-1], source[-1]]).length]
                if max(ends) > 0.007:
                    continue
                # Preserve the old junctions. Short connectors are part of
                # the replacement geometry, never a second rendered stroke.
                replacement = LineString([prior.coords[0], *source, prior.coords[-1]])
                if replacement.is_simple:
                    yield lo, hi, replacement, prior


def reconcile(line, tree, accept):
    band = line.buffer(CORRIDOR, cap_style="flat")
    nearby = [tree.geometries[i].intersection(band) for i in tree.query(band, predicate="intersects")]
    choices = sorted(proposals(line, nearby), key=lambda row: row[0]-row[1])
    selected = []
    for lo, hi, geometry, prior in choices:
        if all(hi+0.001 < start or lo > stop+0.001 for start, stop, _ in selected) and accept(geometry, prior):
            selected.append((lo, hi, geometry))
    coords = []
    at = 0
    for lo, hi, geometry in sorted(selected):
        coords.extend(substring(line, at, lo).coords[:-1])
        coords.extend(geometry.coords[:-1])
        at = hi
    coords.extend(substring(line, at, line.length).coords)
    derived = LineString(coords)
    return (derived, selected) if derived.is_simple else (line, [])


def official_dutch_routes(baseline, official):
    rings = [LineString(ring) for polygon in detail.polygon_parts(official)
             for ring in [polygon.exterior, *polygon.interiors]]
    routes = []
    replaced = []
    for line in detail.get_lines(baseline):
        start, end = Point(line.coords[0]), Point(line.coords[-1])
        choices = []
        for ring in rings:
            if max(ring.distance(start), ring.distance(end)) > 0.008:
                continue
            lo, hi = sorted((ring.project(start), ring.project(end)))
            if lo == hi:
                continue
            inner = substring(ring,lo,hi)
            outer = LineString([*substring(ring,hi,ring.length).coords,*list(substring(ring,0,lo).coords)[1:]])
            for option in (inner,outer):
                if not 0.85*line.length <= option.length <= 1.65*line.length:
                    continue
                distance = option.hausdorff_distance(line)
                if distance > 0.032:
                    continue
                points_ = list(option.coords)
                if start.distance(Point(points_[0])) > start.distance(Point(points_[-1])):
                    points_.reverse()
                candidate = LineString([line.coords[0],*points_,line.coords[-1]])
                if candidate.is_simple:
                    choices.append((distance,candidate))
        if not choices:
            return [], []
        routes.append(min(choices,key=lambda item:item[0])[1])
        replaced.append((0.0,line.length,routes[-1]))
    return routes,replaced


def build(stage, repo, output, dutch_source):
    public = stage / "public"
    output.mkdir(exist_ok=True)
    natural = repo / "assets/geojson/natural-earth/10m"
    path = natural / "ne_10m_admin_0_countries.coastless.boundaries.js"
    declaration, asset = path.read_text(encoding="utf-8").split("=", 1)
    original = json.loads(asset.strip().rstrip(";"))
    profiles = detail.read(public / "v2/manifest.json")["datasets"]
    countries = set(profiles)-{"DEU"}
    owners = detail.old_segment_owners(detail.read(natural / "ne_10m_admin_0_countries.coast-aligned.geojson"), countries)
    index_path = repo / "globus/config/europe-map-detail-index.js"
    head, asset = index_path.read_text(encoding="utf-8").split("=", 1)
    index = json.loads(asset.strip().rstrip(";"))
    already = {code for code, _, _ in index["international"]}
    pairs = defaultdict(list)
    fixed = []
    remainder = []
    for feature in original["features"]:
        if len(feature["properties"]) > 1:
            fixed.append(feature)
            continue
        for coords in feature["geometry"]["coordinates"]:
            pair = tuple(sorted(owners.get(detail.key(coords[0], coords[1]), []))) if len(coords)==2 else ()
            if len(pair)==2 and pair not in DISPUTED and "-".join(pair).lower() not in already:
                pairs[pair].append(coords)
            else:
                remainder.append(coords)
    cached = {}
    def outside(iso):
        if iso not in cached:
            full = stage / "audit-full" / f"{iso}.geojson"
            if full.exists() and iso not in {"RUS", "SRB", "UKR"}:
                features = detail.read(full)["features"]
            else:
                features = [f for name in profiles[iso]["files"] for f in detail.read(public/"v2"/name)["features"]]
            cached[iso] = union_all([part for f in features
                                     for part in detail.polygon_parts(make_valid(shape(f["geometry"])))]).boundary
        return cached[iso]
    overview = [(pair,LineString(run)) for pair,runs in pairs.items() for run in runs]
    overview.extend((None,LineString(run)) for run in remainder)
    overview.extend((None,LineString(run)) for f in fixed for run in f["geometry"]["coordinates"])
    overview_tree = STRtree([g for _,g in overview])
    def accept(candidate, prior, owner):
        for i in overview_tree.query(candidate,predicate="crosses"):
            pair, old = overview[i]
            if pair != owner and not prior.crosses(old):
                return False
        return True

    dutch = union_all([shape(f["geometry"]) for f in detail.read(dutch_source)["features"]])
    installed = []
    report={}
    for pair, runs in sorted(pairs.items()):
        code="-".join(pair).lower()
        baseline=line_merge(union_all([LineString(run) for run in runs]))
        corridor=baseline.buffer(CORRIDOR+AGREEMENT)
        left,right=[outside(iso).intersection(corridor) for iso in pair]
        candidate_lines=[]
        for candidate, other in ((left,right),(right,left)):
            if not other.is_empty:
                candidate_lines.extend(detail.get_lines(line_merge(union_all(
                    detail.get_lines(candidate.intersection(other.buffer(AGREEMENT)))))))
        tree=STRtree(candidate_lines)
        parts=[]
        replacements=[]
        for line in detail.get_lines(baseline):
            derived,selected=reconcile(line,tree,lambda geometry,prior:accept(geometry,prior,pair))
            parts.append(derived)
            replacements.extend(selected)
        if pair == ("BEL", "NLD"):
            parts, replacements = official_dutch_routes(baseline, dutch)
        geometry=MultiLineString(parts)
        if (not geometry.is_simple or not accept(geometry,baseline,pair) or not replacements
                or any(geometry.intersection(other).length > 1e-8
                       or (geometry.crosses(other) and not baseline.crosses(prior))
                       for prior,other in installed)):
            remainder.extend(runs)
            report[code]={"updated":False}
            continue
        assert {tuple(x) for line in detail.get_lines(baseline) for x in (line.coords[0],line.coords[-1])} == {
            tuple(x) for line in parts for x in (line.coords[0],line.coords[-1])}
        installed.append((baseline,geometry))
        file=f"international-{code}.geojson"
        data={"type":"FeatureCollection","features":[{"type":"Feature","properties":{"countries":list(pair)},
                                                        "geometry":mapping(geometry)}]}
        (output/file).write_bytes(detail.compact(data))
        index["international"].append([code,f"../{VERSION}/{file}",list(geometry.bounds)])
        fixed.append({"type":"Feature","properties":{"_ziselinBoundaryRole":"admin-0-shared-international-only",
                                                     "_ziselinEuropeDetailPair":code},
                       "geometry":{"type":"MultiLineString","coordinates":runs}})
        report[code]={"updated":True,"replacementRuns":len(replacements),
                      "baselineFraction":round(sum(hi-lo for lo,hi,_ in replacements)/baseline.length,4)}
        print(code,report[code],flush=True)

    original["features"]=[{"type":"Feature","properties":{"_ziselinBoundaryRole":"admin-0-shared-international-only"},
                          "geometry":{"type":"MultiLineString","coordinates":remainder}},*fixed]
    (output/path.name).write_bytes(declaration.encode()+b"=\n"+detail.compact(original)+b";\n")
    (output/"index.js").write_bytes(head.encode()+b"=\n"+detail.compact(index)+b";\n")
    (output/"audit.json").write_bytes(detail.compact(report))
    print("New pairs",sum(row["updated"] for row in report.values()),"of",len(report),flush=True)


if __name__=="__main__":
    parser=argparse.ArgumentParser(description="Extend zoomed international boundaries using verified external district edges.")
    for name in ("stage","repo","output","dutch_source"):
        parser.add_argument(name,type=Path)
    args=parser.parse_args()
    build(args.stage,args.repo,args.output,args.dutch_source)

