"""Precompute the intermediate state-border view from the detailed routes."""
import argparse
from pathlib import Path
import json

from shapely import union_all
from shapely.geometry import MultiLineString, mapping, shape

detail = __import__("build-europe-international-detail")
PREFIX = "../assets/"


def build(repo, public):
    index_path = repo / "globus/config/europe-map-detail-index.js"
    header, asset = index_path.read_text(encoding="utf-8").split("=", 1)
    index = json.loads(asset.strip().rstrip(";"))
    originals = {}
    overview = {}
    for pair, filename, _ in index["international"]:
        path = repo / filename[3:] if filename.startswith(PREFIX) else public / "v5" / filename
        source = union_all([shape(f["geometry"]) for f in detail.read(path)["features"]])
        lines = detail.get_lines(source)
        reduced = [line.simplify(0.004, preserve_topology=True) for line in lines]
        assert all(l.coords[0] == r.coords[0] and l.coords[-1] == r.coords[-1] for l, r in zip(lines, reduced))
        originals[pair] = MultiLineString(lines)
        overview[pair] = MultiLineString(reduced)
    # Fall back to the full route wherever simplification could add a
    # crossing or overlap with another country's border.
    for pair, geometry in overview.items():
        others = [other for other in overview if other != pair]
        if (not geometry.is_simple or any(
            (geometry.crosses(overview[other]) and not originals[pair].crosses(originals[other]))
            or geometry.intersection(overview[other]).length > originals[pair].intersection(originals[other]).length + 1e-8
            for other in others
        )):
            overview[pair] = originals[pair]
    path = repo / "assets/geojson/europe-boundary-detail/europe-country-overview.geojson"
    path.write_bytes(detail.compact({
        "type": "FeatureCollection", "features": [
            {"type": "Feature", "properties": {"pair": pair}, "geometry": mapping(geometry)}
            for pair, geometry in overview.items()
        ],
    }))
    index["countryOverview"] = {"filename": PREFIX + str(path.relative_to(repo).as_posix()).removeprefix("assets/"),
                                "pairs": list(overview)}
    index_path.write_bytes(header.encode() + b"=\n" + detail.compact(index) + b";\n")
    print(len(overview), "pairs,", path.stat().st_size, "bytes")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("repo", type=Path)
    parser.add_argument("public", type=Path)
    args = parser.parse_args()
    build(args.repo, args.public)
