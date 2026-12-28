import argparse
from collections import defaultdict
import json
from pathlib import Path
import sqlite3

from pyproj import Transformer
from shapely import STRtree, force_2d, from_wkb, line_merge, make_valid, union_all
from shapely.geometry import LineString, MultiLineString, Point, mapping, shape
from shapely.ops import substring, transform

expansion = __import__("build-europe-international-expansion")
detail = expansion.detail
VERSION = "v18"


def valid_polygon_features(features):
    return [polygon for feature in features
            for polygon in detail.polygon_parts(make_valid(force_2d(shape(feature["geometry"]))))]


def package_polygons(path, table, epsg, where=""):
    def geometry(blob):
        envelope = (blob[3] >> 1) & 7
        return force_2d(from_wkb(blob[8 + (0, 32, 48, 48, 64)[envelope]:]))
    project = Transformer.from_crs(epsg, 4326, always_xy=True).transform
    with sqlite3.connect(path) as database:
        local = [geometry(blob) for blob, in database.execute(f'SELECT geom FROM "{table}" {where}')]
    return transform(project, union_all(local))


def official_sources(stage, source):
    temp = stage.parent
    external = source / "official"
    for iso in ("CZE", "FRA"):
        yield iso, union_all(valid_polygon_features(detail.read(external / f"{iso}.geojson")["features"]))
    swiss = next((external / "che").rglob("*.gpkg"))
    yield "CHE", package_polygons(swiss, "tlm_landesgebiet", 2056, "WHERE icc = 'CH'")
    portugal = next((temp / "globus-portugal-caop/Continente").rglob("*.gpkg"))
    yield "PRT", package_polygons(portugal, "cont_municipios", 3763)
    finnish = temp / "globus-finland-official/maakunta1000k_2026.geojson"
    yield "FIN", union_all(valid_polygon_features(detail.read(finnish)["features"]))


def ring_routes(old, boundary, other, authoritative):
    start, end = Point(old.coords[0]), Point(old.coords[-1])
    limit = 0.008 if authoritative else 0.004
    band = old.buffer(0.030)
    confirmation = other.intersection(band).buffer(0.012)
    for ring in detail.get_lines(boundary):
        if max(ring.distance(start), ring.distance(end)) > limit:
            continue
        a, b = ring.project(start), ring.project(end)
        lo, hi = sorted((a, b))
        if lo == hi:
            continue
        alternatives = [substring(ring,lo,hi)]
        if ring.is_ring:
            alternatives.append(LineString([*substring(ring,hi,ring.length).coords,
                                            *list(substring(ring,0,lo).coords)[1:]]))
        for route in alternatives:
            if not 0.88 * old.length <= route.length <= 1.85 * old.length:
                continue
            if (route.difference(band).length > 1e-7
                    or route.difference(confirmation).length > route.length * (0.025 if authoritative else 0.007)):
                continue
            coords = list(route.coords)
            if start.distance(Point(coords[0])) > start.distance(Point(coords[-1])):
                coords.reverse()
            joined = LineString([old.coords[0], *coords, old.coords[-1]])
            if joined.is_simple and old.difference(joined.buffer(0.025)).length < 1e-7:
                yield joined


def build(stage, repo, source, output):
    output.mkdir(exist_ok=True)
    public = stage / "public"
    natural = repo / "assets/geojson/natural-earth/10m"
    path = natural / "ne_10m_admin_0_countries.coastless.boundaries.js"
    declaration, asset = path.read_text(encoding="utf-8").split("=", 1)
    overview = json.loads(asset.strip().rstrip(";"))
    profiles = detail.read(public / "v2/manifest.json")["datasets"]
    countries = set(profiles)-{"DEU"}
    owners = detail.old_segment_owners(detail.read(natural / "ne_10m_admin_0_countries.coast-aligned.geojson"), countries)
    index_path = repo / "globus/config/europe-map-detail-index.js"
    head, asset = index_path.read_text(encoding="utf-8").split("=", 1)
    index = json.loads(asset.strip().rstrip(";"))
    existing = {code: (filename, bounds) for code, filename, bounds in index["international"]}
    pairs = defaultdict(list)
    fixed = []
    unassigned = []
    for feature in overview["features"]:
        properties = feature["properties"]
        pair_code = properties.get("_ziselinEuropeDetailPair")
        if pair_code:
            pairs[tuple(pair_code.upper().split("-"))].extend(feature["geometry"]["coordinates"])
        elif len(properties)>1:
            fixed.append(feature)
        else:
            for coords in feature["geometry"]["coordinates"]:
                pair = tuple(sorted(owners.get(detail.key(coords[0], coords[1]), []))) if len(coords)==2 else ()
                if len(pair)==2:
                    pairs[pair].append(coords)
                else:
                    unassigned.append(coords)

    official = {iso: geom.boundary.simplify(0.000035) for iso,geom in official_sources(stage,source)}
    local = {}
    def local_outline(iso):
        if iso not in local:
            full = stage / "audit-full" / f"{iso}.geojson"
            if full.exists() and iso not in {"RUS","SRB","UKR"}:
                features = detail.read(full)["features"]
            else:
                features = [f for name in profiles[iso]["files"] for f in detail.read(public/"v2"/name)["features"]]
            local[iso] = union_all(valid_polygon_features(features)).boundary
        return local[iso]

    # The published municipal inputs for these countries originate with
    # their own national mapping, cadastral or statistical agencies.
    for iso in ("ARM", "AUT", "ESP", "GBR", "IRL", "ITA", "LVA", "NLD"):
        official[iso]=local_outline(iso)

    def current_geometry(pair, runs):
        code = "-".join(pair).lower()
        if code in existing:
            filename,_ = existing[code]
            return shape(detail.read(public/"v5"/filename)["features"][0]["geometry"])
        return line_merge(union_all([LineString(run) for run in runs]))

    baseline_geoms = {pair: current_geometry(pair, runs) for pair,runs in pairs.items()}
    active = [(pair,g) for pair,g in baseline_geoms.items()]
    active.extend((None,LineString(run)) for run in unassigned)
    active.extend((None,LineString(run)) for feature in fixed for run in feature["geometry"]["coordinates"])
    tree = STRtree([g for _,g in active])
    installed = []
    def compatible(candidate, baseline, pair):
        for i in tree.query(candidate,predicate="intersects"):
            other,g = active[i]
            if other==pair:
                continue
            if candidate.intersection(g).length>1e-8 or (candidate.crosses(g) and not baseline.crosses(g)):
                return False
        return not any(candidate.intersection(g).length>1e-8 or
                       (candidate.crosses(g) and not baseline.crosses(prior))
                       for prior,g in installed)

    report={}
    for pair,runs in sorted(pairs.items()):
        code = "-".join(pair).lower()
        prior=baseline_geoms[pair]
        if pair in expansion.DISPUTED or code=="bel-nld":
            report[code]={"updated":False,"reason":"existing depiction retained"}
            continue
        if prior.length<0.015:
            report[code]={"updated":False,"reason":"short or special junction"}
            continue
        sources = [iso for iso in pair if iso in official]
        if code in existing and not sources:
            report[code]={"updated":False,"reason":"earlier detail retained"}
            continue
        outlines=[official[iso] if iso in official else local_outline(iso) for iso in pair]
        alternatives=[]
        for i,iso in enumerate(pair):
            if sources and iso not in official:
                continue
            alternatives.append((iso,outlines[i],outlines[1-i]))
        updated=[]
        exact=0.0
        used=set()
        for chain in detail.get_lines(prior):
            replacement=chain
            possible=[]
            if not chain.is_ring and chain.length>=0.02:
                for iso,line,opposite in alternatives:
                    for candidate in ring_routes(chain,line,opposite,iso in official):
                        if compatible(candidate,chain,pair):
                            possible.append((candidate.hausdorff_distance(chain),iso,candidate))
                if possible:
                    _,iso,replacement=min(possible,key=lambda candidate:candidate[0])
                    exact+=chain.length
                    used.add(iso)
            if not possible and (sources or code not in existing) and chain.length>=0.04:
                band=chain.buffer(0.027)
                for iso,line,opposite in alternatives:
                    local_other=opposite.intersection(band)
                    if local_other.is_empty:
                        continue
                    good=line.intersection(band).intersection(local_other.buffer(0.008))
                    candidates=detail.get_lines(line_merge(union_all(detail.get_lines(good))))
                    revised,splices=expansion.reconcile(chain,STRtree(candidates),
                        lambda candidate,old:compatible(candidate,old,pair))
                    if sum(hi-lo for lo,hi,_ in splices)>=chain.length*0.10:
                        replacement=revised
                        exact+=sum(hi-lo for lo,hi,_ in splices)
                        used.add(iso)
                        break
            updated.append(replacement)
        result=MultiLineString(updated)
        if not exact or not result.is_simple or not compatible(result,prior,pair):
            report[code]={"updated":False,"reason":"no sufficiently confirmed continuous replacement"}
            continue
        assert [(g.coords[0],g.coords[-1]) for g in updated] == [(g.coords[0],g.coords[-1]) for g in detail.get_lines(prior)]
        installed.append((prior,result))
        name=f"international-{code}.geojson"
        payload={"type":"FeatureCollection","features":[{"type":"Feature","properties":{"countries":list(pair)},
                                                           "geometry":mapping(result)}]}
        (output/name).write_bytes(detail.compact(payload))
        existing[code]=[f"../{VERSION}/{name}",list(result.bounds)]
        report[code]={"updated":True,"replacementFraction":round(exact/prior.length,4),"referenceCountries":sorted(used),
                      "official":sorted(used & set(official))}
        print(code,report[code],flush=True)

    index["international"]=[[code,*entry] for code,entry in sorted(existing.items())]
    for pair,runs in sorted(pairs.items()):
        code="-".join(pair).lower()
        if code in existing:
            fixed.append({"type":"Feature","properties":{"_ziselinBoundaryRole":"admin-0-shared-international-only",
                                                         "_ziselinEuropeDetailPair":code},
                          "geometry":{"type":"MultiLineString","coordinates":runs}})
        else:
            unassigned.extend(runs)
    overview["features"]=[{"type":"Feature","properties":{"_ziselinBoundaryRole":"admin-0-shared-international-only"},
                           "geometry":{"type":"MultiLineString","coordinates":unassigned}},*fixed]
    (output/path.name).write_bytes(declaration.encode()+b"=\n"+detail.compact(overview)+b";\n")
    (output/"index.js").write_bytes(head.encode()+b"=\n"+detail.compact(index)+b";\n")
    (output/"audit.json").write_bytes(detail.compact(report))
    print("Pairs in audit:",len(report),"updated:",sum(r["updated"] for r in report.values()),flush=True)


if __name__=="__main__":
    parser=argparse.ArgumentParser(description="Review remaining European state borders against cadastral and detailed outlines.")
    for name in ("stage","repo","source","output"):
        parser.add_argument(name,type=Path)
    args=parser.parse_args()
    build(args.stage,args.repo,args.source,args.output)

