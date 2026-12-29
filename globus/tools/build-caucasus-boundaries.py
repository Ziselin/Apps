import argparse
from collections import Counter
import json
from pathlib import Path
from zipfile import ZipFile

from shapely import difference, line_merge, union_all
from shapely.geometry import MultiLineString, box, mapping

audit = __import__("build-europe-boundary-audit")
overview = __import__("build-europe-a1-overview")
GRID = 0.00001
VERSION = "v22"
SOURCES = {
    "ARM": "Government of Armenia / OCHA, 2023",
    "GEO": "UN SALB / OCHA, 2023",
    "AZE": "FAO GAUL 2015 / OCHA",
}


def source_mesh(archive, iso, level, helper):
    features = json.loads(archive.read(f"{iso.lower()}_admin{level}.geojson"))["features"]
    return union_all(helper.shared_mesh(features), grid_size=GRID)


def write_network(helper, output, iso, level, network):
    lines = list(helper.components(line_merge(network), "LineString"))
    assert lines, (iso, level)
    files = helper.political_tiles(output, f"{iso.lower()}-{level}", lines)
    return [[f"../{VERSION}/{name}", extent] for name, extent in files]


def build(repo, public, archives):
    helper = audit.load_helper(repo)
    output = public / VERSION
    output.mkdir(exist_ok=True)
    index_path = repo / "globus/config/europe-map-detail-index.js"
    declaration, asset = index_path.read_text(encoding="utf-8").split("=", 1)
    index = json.loads(asset.strip().rstrip(";"))

    for iso in SOURCES:
        with ZipFile(archives / f"{iso.lower()}.zip") as archive:
            upper = source_mesh(archive, iso, 1, helper)
            if iso == "AZE":
                # These are the units Globus already displays at A1.
                reservoir_area = box(46.55, 40.77, 47.18, 41.03)
                lines = list(helper.components(line_merge(upper), "LineString"))
                ends = Counter(point for line in lines for point in (line.coords[0], line.coords[-1]))
                clipped = upper.intersection(reservoir_area)
                assert clipped.length > 1
                west, south, east, north = reservoir_area.bounds
                assert not any(west < x < east and south < y < north and count == 1
                               for (x, y), count in ends.items())
                index["countries"][iso] = {"districts": write_network(helper, output, iso, "districts", upper)}
                print(f"{iso}: no loose endpoints around the reservoir")
                continue
            full = source_mesh(archive, iso, 2, helper)

        assert difference(upper, full, grid_size=GRID).is_empty, iso
        lower = difference(full, upper, grid_size=GRID)
        assert lower.intersection(upper).length == 0, iso
        assert full.symmetric_difference(union_all([upper, lower], grid_size=GRID)).length < 1e-8, iso
        upper_lines = list(helper.components(line_merge(upper), "LineString"))
        province_name, extent = helper.write_part(
            output, f"{iso.lower()}-provinces.geojson",
            [{"type": "Feature", "properties": {}, "geometry": mapping(MultiLineString(upper_lines))}],
            upper_lines,
        )
        index["countries"][iso] = {
            "provinces": [f"../{VERSION}/{province_name}", extent],
            "districts": write_network(helper, output, iso, "districts", lower),
        }
        print(f"{iso}: complete source network, disjoint A1 and A2 linework")

    credits = helper.read(public / "v21/quellen.json")
    credits["caucasusAdministrativeLines"] = {
        iso: {"source": source, "url": f"https://data.humdata.org/dataset/cod-ab-{iso.lower()}",
              "license": "CC BY-IGO", "processing": "Shared internal polygon edges; outer country outlines excluded."}
        for iso, source in SOURCES.items()
    }
    (output / "quellen.json").write_bytes(helper.compact(credits))
    index_path.write_bytes(declaration.encode() + b"=\n" + helper.compact(index) + b";\n")
    overview.build(public, repo, output, VERSION)
    (output / "index.js").replace(index_path)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description="Build shared administrative lines for the South Caucasus.")
    for name in ("repo", "public", "archives"):
        parser.add_argument(name, type=Path)
    args = parser.parse_args()
    build(args.repo, args.public, args.archives)
