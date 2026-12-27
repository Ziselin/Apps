import argparse
import importlib.util
import json
from pathlib import Path
from collections import defaultdict

from shapely import STRtree, line_merge, make_valid, set_precision, union_all
from shapely.geometry import LineString, MultiLineString, mapping, shape

def helper(filename):
    path = Path(__file__).with_name(filename)
    spec = importlib.util.spec_from_file_location(path.stem, path)
    module = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)
    return module

def read(path):
    return json.loads(path.read_bytes())

def build(stage, repo):
    tile = helper("build-europe-map-detail.py")
    regional = helper("build-regional-border-cleanup.py")
    border = helper("build-europe-international-detail.py")
    path = repo / "globus/config/europe-map-detail-index.js"
    declaration, index = regional.read_script(path)
    public = stage / "public"
    output = public / "v8"
    output.mkdir(exist_ok=True)
    natural = repo / "assets/geojson/natural-earth/10m"
    countries = read(natural / "ne_10m_admin_0_countries.coast-aligned.geojson")
    owners = border.old_segment_owners(countries, {"BEL", "CHE"})
    _, overview = regional.read_script(natural / "ne_10m_admin_0_countries.coastless.boundaries.js")
    _, german = regional.read_script(repo / "assets/geojson/bkg/vg250/deu-detail-2026.js")
    national = defaultdict(list)
    for feature in overview["features"]:
        properties = feature["properties"]
        pair = properties.get("_ziselinEuropeDetailPair", "")
        for iso in set(pair.upper().split("-")) & {"BEL", "CHE"}:
            national[iso].extend(regional.political_geometry(public / "v6" / f"international-{pair}.geojson"))
        if pair:
            continue
        if properties.get("_ziselinReplaceInGermany"):
            continue
        for line in feature["geometry"]["coordinates"]:
            if len(line)==2:
                for iso in owners.get(border.key(*line), []):
                    national[iso].append(LineString(line))
    national["CHE"].append(next(shape(f["geometry"]) for f in german["features"] if f["properties"].get("level")==1))

    stats = {}
    for iso in ("BEL", "CHE"):
        parents = [make_valid(shape(f["geometry"])) for f in read(stage / "state-sources" / (iso+".geojson"))["features"]]
        parent_tree = STRtree(parents)
        source = read(stage / (iso+"-full.geojson"))["features"]
        pieces, district_ids = [], []
        assignments = {}
        minimum_share = 1
        for ordinal, feature in enumerate(source):
            # A single lake polygon spanning two cantons cannot be treated as
            # an ordinary district belonging to one canton.
            if iso == "CHE" and feature["properties"]["shapeName"] == "Bodensee":
                continue
            geometry = make_valid(shape(feature["geometry"]))
            options = parent_tree.query(geometry, predicate="intersects")
            ranked = sorted(((geometry.intersection(parents[i]).area / geometry.area, int(i)) for i in options), reverse=True)
            share, parent = ranked[0]
            runner_up = ranked[1][0] if len(ranked) > 1 else 0
            assert share > 0.50 and share - runner_up > 0.25, (iso, feature["properties"], ranked)
            minimum_share = min(share, minimum_share)
            assignments[ordinal] = parent
            for part in tile.components(geometry, "Polygon"):
                rounded = set_precision(part, 0.00001)
                if not rounded.is_empty:
                    pieces.append(rounded)
                    district_ids.append(ordinal)
        tree = STRtree(pieces)
        outlines = [geometry.boundary for geometry in pieces]
        raw_lines = {False: [], True: []}
        left, right = tree.query(pieces, predicate="intersects")
        for a,b in zip(left,right):
            if a>=b:
                continue
            da,db=district_ids[a],district_ids[b]
            if da==db:
                continue
            common = outlines[a].intersection(outlines[b])
            raw_lines[assignments[da]!=assignments[db]].extend(tile.components(common,"LineString"))
        seam = union_all(national[iso]).buffer(0.0025)
        high = line_merge(union_all(raw_lines[True])).difference(seam)
        low = line_merge(union_all(raw_lines[False])).difference(seam).difference(high)
        assert not high.is_empty and not low.is_empty
        assert high.intersection(low).length==0
        high_parts=list(tile.components(high,"LineString"))
        name, extent = tile.write_part(output, iso.lower()+"-provinces.geojson",
            [{"type":"Feature","properties":{},"geometry":mapping(MultiLineString(high_parts))}],high_parts)
        index["countries"][iso]["provinces"]=["../v8/"+name,extent]
        low_parts=list(tile.components(low,"LineString"))
        index["countries"][iso]["districts"]=[
            ["../v8/"+filename,extent] for filename,extent in tile.political_tiles(output,iso.lower()+"-districts",low_parts)]
        stats[iso] = {"districtObjects":len(source),"higherAreas":len(set(assignments.values())),
                      "minimumParentOverlap":round(minimum_share,4),"coincidentLineLength":0}
        print(iso, stats[iso], "higher lines",len(high_parts),"district lines",len(low_parts),flush=True)

    regional.write_script(path,declaration,index,tile.compact)
    manifest=read(public/"v7/quellen.json")
    manifest["sharedHierarchy"]=stats
    manifest["GermanProvisionalLandBorders"]={"source":"BKG VG250","selection":"AGZ=2, GMK=0, RDG=2",
        "sourceUrl":"https://sgx.geodatenzentrum.de/web_public/gdz/dokumentation/deu/vg250.pdf#page=7"}
    (output/"quellen.json").write_bytes(tile.compact(manifest))

if __name__=="__main__":
    parser=argparse.ArgumentParser(description="Generate disjoint higher and lower internal borders from the same district geometry.")
    parser.add_argument("stage",type=Path)
    parser.add_argument("repo",type=Path)
    args=parser.parse_args()
    build(args.stage,args.repo)
