import argparse
import importlib.util
import json
from pathlib import Path

from shapely import STRtree, set_precision, union_all
from shapely.geometry import MultiLineString, mapping, shape

# A close approach is considered a duplicate only if it follows the other
# line's direction for a sustained interval. Transverse crossings stay intact.
PARALLEL_DISTANCE = 0.0025
PARALLEL_LENGTH = 0.0065
MISSING_DISTANCE = 0.006
MISSING_LENGTH = 0.014
RECENT_STABLE = {"BEL", "CHE", "MNE", "PRT", "SVN", "XKX"}

def load_helper(repo):
    path = repo / "globus/tools/build-europe-map-detail.py"
    spec = importlib.util.spec_from_file_location("europe_detail", path)
    module = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)
    return module

def line_parts(path, helper):
    return [segment for row in helper.read(path)["features"]
            for segment in helper.components(shape(row["geometry"]), "LineString")]

def follows(segment, reference):
    positions = [reference.project(segment.interpolate(t, normalized=True)) for t in (0, 0.25, 0.5, 0.75, 1)]
    span = abs(positions[-1]-positions[0])
    path = sum(abs(b-a) for a,b in zip(positions,positions[1:]))
    return span >= 0.72*segment.length and path <= 1.18*span

def remove_duplicates(low, high, helper):
    tree = STRtree(high)
    buffers = {}
    kept = []
    exact_total = approximate_total = 0
    for line in low:
        neighbors = tree.query(line.buffer(PARALLEL_DISTANCE), predicate="intersects")
        if not len(neighbors):
            kept.append(line)
            continue
        nearby = [tree.geometries[index] for index in neighbors]
        unique = line.difference(union_all(nearby))
        exact_total += max(0, line.length-unique.length)
        removals = []
        for index, reference in zip(neighbors, nearby):
            strip = buffers.get(int(index))
            if strip is None:
                strip = reference.buffer(PARALLEL_DISTANCE)
                buffers[int(index)] = strip
            for segment in helper.components(unique.intersection(strip), "LineString"):
                if segment.length >= PARALLEL_LENGTH and follows(segment, reference):
                    removals.append(segment)
        remainder = unique.difference(union_all(removals)) if removals else unique
        approximate_total += max(0, unique.length-remainder.length)
        rounded = set_precision(remainder, 0.00001)
        # Rounding can put a shortened stroke back on top of the upper line.
        # Remove that exact overlap last and keep the resulting endpoints.
        for part in helper.components(rounded, "LineString"):
            peers = tree.query(part, predicate="intersects")
            clean = part.difference(union_all([tree.geometries[i] for i in peers])) if len(peers) else part
            exact_total += max(0, part.length-clean.length)
            kept.extend(helper.components(clean, "LineString"))
    return kept, exact_total, approximate_total

def find_missing(mesh, current, helper):
    tree = STRtree(current)
    strips = {}
    length = pieces = 0
    for line in mesh:
        if line.length < MISSING_LENGTH:
            continue
        neighbors = tree.query(line.buffer(MISSING_DISTANCE), predicate="intersects")
        adjacent = []
        for index in neighbors:
            if int(index) not in strips:
                strips[int(index)] = tree.geometries[index].buffer(MISSING_DISTANCE)
            adjacent.append(strips[int(index)])
        uncovered = line.difference(union_all(adjacent)) if adjacent else line
        for part in helper.components(uncovered,"LineString"):
            if part.length >= MISSING_LENGTH:
                pieces += 1
                length += part.length
    return pieces,length

def write_output(output, iso, layer, lines, helper):
    prefix = iso.lower() + "-" + layer
    if layer == "districts":
        return [["../v9/"+filename,extent] for filename,extent in helper.political_tiles(output,prefix,lines)]
    filename,extent = helper.write_part(output,prefix+".geojson",
        [{"type":"Feature","properties":{},"geometry":mapping(MultiLineString(lines))}],lines)
    return ["../v9/"+filename,extent]

def build(stage, repo):
    helper=load_helper(repo)
    public = stage / "public"
    output = public / "v9"
    output.mkdir(exist_ok=True)
    source = helper.read(public/"v2/manifest.json")["datasets"]
    path = repo / "globus/config/europe-map-detail-index.js"
    declaration, asset = path.read_text(encoding="utf-8").split("=",1)
    index = json.loads(asset.strip().rstrip(";"))
    report={}
    for iso, country in sorted(index["countries"].items()):
        lower=[line for filename,_ in country["districts"] for line in line_parts(public/"v5"/filename,helper)]
        upper=line_parts(public/"v5"/country["provinces"][0],helper) if country.get("provinces") else []
        report[iso]={"source":"existing detail files","missingRuns":0,"missingDegrees":0,
                     "exactDuplicateDegrees":0,"parallelDuplicateDegrees":0}
        if iso in RECENT_STABLE:
            report[iso]["source"]="reviewed v7/v8 hierarchy"
            continue

        full = stage/"audit-full"/(iso+".geojson")
        if full.exists():
            features = helper.read(full)["features"]
            reference = "same licensed source at full resolution"
        else:
            features=[f for name in source[iso]["files"] for f in helper.read(public/"v2"/name)["features"]]
            reference="published source polygons"
        # Full-resolution polygons outside the recognized territorial scope
        # of the published display are not imported (e.g. adjusted territory).
        if iso in {"RUS","SRB"}:
            features=[f for name in source[iso]["files"] for f in helper.read(public/"v2"/name)["features"]]
            reference="published source polygons with existing territorial scope"
        mesh=helper.shared_mesh(features)
        missing,loss=find_missing(mesh,lower+upper,helper)
        report[iso].update({"source":reference,"missingRuns":missing,"missingDegrees":round(loss,5)})
        if missing:
            # Simplification is applied to an already shared line, once, so
            # different polygon encodings cannot create a new seam.
            replacement=[line for original in mesh
                         for line in helper.components(set_precision(original.simplify(0.00013),0.00001),"LineString")]
            if lower:
                lower=replacement
            else:
                upper=replacement
        exact=near=0
        if lower and upper:
            lower,exact,near=remove_duplicates(lower,upper,helper)
            assert lower or not country["districts"],iso
        if lower and (missing or exact>0.00001 or near>0.00001):
            country["districts"]=write_output(output,iso,"districts",lower,helper)
        elif missing and upper:
            country["provinces"]=write_output(output,iso,"provinces",upper,helper)
        report[iso].update({"exactDuplicateDegrees":round(exact,5),"parallelDuplicateDegrees":round(near,5)})
        print(iso,report[iso],flush=True)

    path.write_bytes(declaration.encode()+b"=\n"+helper.compact(index)+b";\n")
    manifest=helper.read(public/"v8/quellen.json")
    manifest["boundaryAudit"]={
        "scope":"All 49 European detail entries outside Germany; Germany uses VG250 directly.",
        "method":"Exact shared edges compared to visible lines. Uncovered full-source stretches were re-exported. Repeated or sustained parallel secondary lines were removed only where a higher border already covers the route.",
        "comparisonDegrees":{"missingDistance":MISSING_DISTANCE,"minimumMissingLength":MISSING_LENGTH,
                             "parallelDistance":PARALLEL_DISTANCE,"minimumParallelLength":PARALLEL_LENGTH},
        "countries":report,
    }
    (output/"quellen.json").write_bytes(helper.compact(manifest))
    print("Missing-run countries:",[iso for iso,r in report.items() if r["missingRuns"]])
    print("Duplicate-line countries:",[iso for iso,r in report.items() if r["exactDuplicateDegrees"] or r["parallelDuplicateDegrees"]])

if __name__ == "__main__":
    parser=argparse.ArgumentParser(description="Audit and repair the displayed European administrative line layers.")
    parser.add_argument("stage",type=Path)
    parser.add_argument("repo",type=Path)
    args=parser.parse_args()
    build(args.stage,args.repo)
