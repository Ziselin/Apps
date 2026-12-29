import argparse
import json
from pathlib import Path
import re

from shapely import line_merge, union_all
from shapely.geometry import mapping, shape

detail = __import__("build-europe-international-detail")


def script_data(path):
    head, body = path.read_text(encoding="utf-8").split("=", 1)
    return head, json.loads(body.strip().rstrip(";"))


def display_countries(source, variable):
    declaration = re.search(rf'{variable} = new Set\(\[(.*?)\]', source, re.S)
    return set(re.findall(r'"([A-Z]{3})"', declaration[1]))


def build(public, repo, output, version):
    header, index = script_data(repo / "globus/config/europe-map-detail-index.js")
    runtime = (repo / "globus/earthmap.js").read_text(encoding="utf-8")
    national = display_countries(runtime, "NATIONAL_A1_COUNTRIES")
    municipalities = display_countries(runtime, "SINGLE_TIER_DISTRICT_SOURCES")
    lines_by_country = {}
    for iso, country in sorted(index["countries"].items()):
        if iso in national:
            continue
        if country.get("provinces"):
            files = [country["provinces"]]
        elif iso in municipalities:
            files = country["districts"]
        else:
            assert not country["districts"], iso
            continue
        lines_by_country[iso] = [
            shape(feature["geometry"])
            for name, _ in files for feature in detail.read(public / "v5" / name)["features"]
        ]
    _, germany = script_data(repo / "assets/geojson/bkg/vg250/deu-detail-2026.js")
    lines_by_country["DEU"] = [
        shape(feature["geometry"]) for feature in germany["features"]
        if feature["properties"].get("level") == 2 or feature["properties"].get("provisional")
    ]

    features = []
    for iso, pieces in sorted(lines_by_country.items()):
        combined = line_merge(union_all(pieces))
        simplified = combined.simplify(0.005, preserve_topology=True)
        def ends(network):
            return sorted((line.coords[0], line.coords[-1]) for line in detail.get_lines(network))
        assert not simplified.is_empty and ends(combined) == ends(simplified), iso
        features.append({"type": "Feature", "properties": {"iso3": iso}, "geometry": mapping(simplified)})
    output.mkdir(exist_ok=True)
    (output / "europe-a1-overview.geojson").write_bytes(detail.compact({
        "type": "FeatureCollection", "features": features,
    }))
    index["a1Overview"] = {"filename": f"../{version}/europe-a1-overview.geojson",
                          "countries": sorted(lines_by_country)}
    (output / "index.js").write_bytes(header.encode() + b"=\n" + detail.compact(index) + b";\n")
    print(f"Overview generated from the same A1 detail sources for {len(features)} countries")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description="Build a consistent European A1 overview from existing detail files.")
    for name in ("public", "repo", "output"):
        parser.add_argument(name, type=Path)
    parser.add_argument("--version", default="v21")
    args = parser.parse_args()
    build(args.public, args.repo, args.output, args.version)

