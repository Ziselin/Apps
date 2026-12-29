"""Extend Europe's zoomed state borders with agreed district edges."""
import argparse
from collections import defaultdict
import json
from pathlib import Path

from shapely import STRtree, line_merge, make_valid, union_all
from shapely.geometry import LineString, MultiLineString, mapping, shape

detail = __import__("build-europe-international-detail")
expansion = __import__("build-europe-international-expansion")
# Keep areas with unresolved status or incompatible boundary claims out of this pass.
EXCLUDED = {"XKX", "RUS", "BLR", "AZE", "GEO", "ARM", "KAZ"}
AGREEMENT = 0.003
ASSETS = "../assets/geojson/europe-boundary-detail/"


def build(repo, stage):
    index_path = repo / "globus/config/europe-map-detail-index.js"
    declaration, asset = index_path.read_text(encoding="utf-8").split("=", 1)
    index = json.loads(asset.strip().rstrip(";"))
    natural = repo / "assets/geojson/natural-earth/10m"
    path = natural / "ne_10m_admin_0_countries.coastless.boundaries.js"
    header, asset = path.read_text(encoding="utf-8").split("=", 1)
    old = json.loads(asset.strip().rstrip(";"))
    primary = old["features"][0]
    runs = primary["geometry"]["coordinates"]
    owners = detail.old_segment_owners(detail.read(natural / "ne_10m_admin_0_countries.coast-aligned.geojson"),
                                       set(index["countries"]))
    manifest = detail.read(stage / "public/v2/manifest.json")["datasets"]
    installed = {pair for pair, _, _ in index["international"]}
    pending = defaultdict(list)
    for position, coords in enumerate(runs):
        countries = owners.get(detail.key(*coords), ()) if len(coords) == 2 else ()
        if len(countries) != 2 or EXCLUDED.intersection(countries):
            continue
        pair = tuple(sorted(countries))
        if "-".join(pair).lower() not in installed:
            pending[pair].append(position)

    background = [LineString(coords) for coords in runs]
    for feature in old["features"][1:]:
        background.extend(detail.get_lines(shape(feature["geometry"])))
    tree = STRtree(background)
    borders = {}

    def outline(iso):
        if iso not in borders:
            files = [stage / directory / f"{iso}.geojson" for directory in ("audit-full", ".")]
            source = next((p for p in files if p.exists()), None)
            features = (detail.read(source)["features"] if source else
                        [f for name in manifest[iso]["files"]
                         for f in detail.read(stage / "public/v2" / name)["features"]])
            borders[iso] = union_all([
                part for f in features for part in detail.polygon_parts(make_valid(shape(f["geometry"])))
            ]).boundary
        return borders[iso]

    output = repo / "assets/geojson/europe-boundary-detail"
    accepted = []
    replaced_indices = set()
    for pair, positions in sorted(pending.items()):
        baseline = line_merge(union_all([background[i] for i in positions]))
        corridor = baseline.buffer(expansion.CORRIDOR + AGREEMENT)
        left, right = (outline(iso).intersection(corridor) for iso in pair)
        candidates = detail.get_lines(line_merge(left.intersection(right.buffer(AGREEMENT))))
        candidates += detail.get_lines(line_merge(right.intersection(left.buffer(AGREEMENT))))
        candidate_tree = STRtree(candidates)
        selected = set(positions)

        def acceptable(route, prior):
            return all(int(i) in selected or prior.crosses(background[i])
                       for i in tree.query(route, predicate="crosses"))

        parts = []
        changed = 0
        for line in detail.get_lines(baseline):
            result, replacements = expansion.reconcile(line, candidate_tree, acceptable)
            parts.append(result)
            changed += sum(hi - lo for lo, hi, _ in replacements)
            assert result.coords[0] == line.coords[0] and result.coords[-1] == line.coords[-1]

        geometry = MultiLineString(parts)
        code = "-".join(pair).lower()
        if (changed < baseline.length * 0.10 or not geometry.is_simple or not acceptable(geometry, baseline)
                or any(geometry.intersection(other).length > 1e-8
                       or (geometry.crosses(other) and not baseline.crosses(prior))
                       for prior, other in accepted)):
            print(code, "kept baseline", round(changed / baseline.length, 3))
            continue
        assert baseline.hausdorff_distance(geometry) <= expansion.CORRIDOR
        assert sum(len(line.coords) for line in parts) > sum(len(line.coords) for line in detail.get_lines(baseline))
        accepted.append((baseline, geometry))
        replaced_indices.update(positions)
        filename = f"international-{code}.geojson"
        output.mkdir(exist_ok=True)
        (output / filename).write_bytes(detail.compact({
            "type": "FeatureCollection", "features": [
                {"type": "Feature", "properties": {"countries": pair, "sources": [
                    {key: manifest[iso][key] for key in ("source", "sourceUrl", "license")}
                    for iso in pair
                ]}, "geometry": mapping(geometry)}
            ],
        }))
        index["international"].append([code, ASSETS + filename, geometry.bounds])
        old["features"].append({
            "type": "Feature", "properties": {**primary["properties"], "_ziselinEuropeDetailPair": code},
            "geometry": {"type": "MultiLineString", "coordinates": [runs[i] for i in positions]},
        })
        print(code, "refined", round(changed / baseline.length, 3))

    assert accepted
    primary["geometry"]["coordinates"] = [run for i, run in enumerate(runs) if i not in replaced_indices]
    path.write_bytes(header.encode() + b"=\n" + detail.compact(old) + b";\n")
    index_path.write_bytes(declaration.encode() + b"=\n" + detail.compact(index) + b";\n")
    print(f"Refined {len(accepted)} of {len(pending)} audited border pairs")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("repo", type=Path)
    parser.add_argument("stage", type=Path)
    args = parser.parse_args()
    build(args.repo, args.stage)
