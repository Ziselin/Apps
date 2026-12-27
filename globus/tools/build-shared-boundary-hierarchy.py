import argparse
import json
from collections import defaultdict
from pathlib import Path

from shapely import STRtree, make_valid, set_precision, union_all
from shapely.geometry import MultiLineString, mapping, shape

audit = __import__("build-europe-boundary-audit")
RELEASES = {
    "v11": ("v10", ("AUT", "HUN", "KAZ")),
    "v12": ("v11", ("BIH", "BLR", "CHE", "FRA", "GBR", "ITA", "LTU", "NLD", "POL", "SVK", "TUR")),
}


def export_country(stage, output, manifest, iso, helper):
    version = output.name
    full_source = stage / "audit-full" / f"{iso}.geojson"
    provinces = [make_valid(shape(f["geometry"])) for f in
                 helper.read(stage / "state-sources" / f"{iso}.geojson")["features"]]
    if full_source.exists():
        features = helper.read(full_source)["features"]
    else:
        features = [f for filename in manifest[iso]["files"]
                    for f in helper.read(stage / "public/v2" / filename)["features"]]

    tree = STRtree(provinces)
    groups = defaultdict(list)
    for feature in features:
        district = make_valid(shape(feature["geometry"]))
        candidates = tree.query(district, predicate="intersects")
        share, parent = max((district.intersection(provinces[i]).area / district.area, int(i))
                            for i in candidates)
        # Atyrau's 2017 district polygon extends into the Caspian. Its only
        # overlapping province is Atyrau, despite the low area coverage.
        assert share > 0.5 or len(candidates) == 1, (iso, feature["properties"], share)
        groups[parent].append(set_precision(district, 0.00001))

    all_lines = union_all(helper.shared_mesh(features))
    regions = [{"geometry": mapping(union_all(parts))} for parts in groups.values()]
    upper = all_lines.intersection(union_all(helper.shared_mesh(regions)))
    lower = all_lines.difference(upper)
    assert all_lines.symmetric_difference(union_all([upper, lower])).length < 1e-8, iso

    # Astana exists at ADM1 only in this snapshot. Keep its distinct city
    # outline in the province layer, even though no ADM2 unit represents it.
    unmatched = set(range(len(provinces))) - groups.keys()
    for parent in unmatched:
        assert iso == "KAZ", (iso, unmatched)
        upper = union_all([upper, set_precision(provinces[parent].boundary, 0.00001)])
    lower = lower.difference(upper)
    assert lower.intersection(upper).length < 1e-8, iso
    combined = union_all([upper, lower])
    lines = list(helper.components(combined, "LineString"))
    tree = STRtree(lines)
    for gap in helper.components(all_lines.difference(combined), "LineString"):
        corridor = gap.buffer(1e-8)
        nearby = tree.query(corridor, predicate="intersects")
        assert gap.difference(union_all([lines[i].buffer(1e-8) for i in nearby])).length < 1e-8, iso

    district_lines = list(helper.components(lower, "LineString"))
    upper_lines = list(helper.components(upper, "LineString"))
    province_file, extent = helper.write_part(
        output, f"{iso.lower()}-provinces.geojson",
        [{"type": "Feature", "properties": {}, "geometry": mapping(MultiLineString(upper_lines))}], upper_lines,
    )
    districts = helper.political_tiles(output, f"{iso.lower()}-districts", district_lines)
    print(iso, "district tiles", len(districts), "assigned provinces", len(groups),
          "province-only outlines", len(unmatched), flush=True)
    return {
        "districts": [[f"../{version}/{filename}", bounds] for filename, bounds in districts],
        "provinces": [f"../{version}/{province_file}", extent],
    }


def build(stage, repo, version):
    previous, countries = RELEASES[version]
    helper = audit.load_helper(repo)
    output = stage / "public" / version
    output.mkdir(exist_ok=True)
    manifest = helper.read(stage / "public/v2/manifest.json")["datasets"]
    path = repo / "globus/config/europe-map-detail-index.js"
    declaration, asset = path.read_text(encoding="utf-8").split("=", 1)
    index = json.loads(asset.strip().rstrip(";"))
    for iso in countries:
        index["countries"][iso] = export_country(stage, output, manifest, iso, helper)
    credits = helper.read(stage / "public" / previous / "quellen.json")
    prior_countries = credits.get("sharedHierarchy", {}).get("countries", [])
    (output / "quellen.json").write_bytes(helper.compact({
        **credits,
        "sharedHierarchy": {
            "countries": sorted(set(prior_countries).union(countries)),
            "method": "Districts assigned by largest province intersection; shared district edges partitioned by province membership. Astana's distinct city outline is retained.",
        },
    }))
    path.write_bytes(declaration.encode() + b"=\n" + helper.compact(index) + b";\n")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description="Build shared province and district edges for the repaired detail maps.")
    parser.add_argument("stage", type=Path)
    parser.add_argument("repo", type=Path)
    parser.add_argument("--version", choices=RELEASES, required=True)
    args = parser.parse_args()
    build(args.stage, args.repo, args.version)
