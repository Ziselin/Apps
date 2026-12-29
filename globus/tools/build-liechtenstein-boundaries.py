import argparse
import sqlite3
from pathlib import Path
from zipfile import ZipFile

from pyproj import Transformer
from shapely import force_2d, line_merge, union_all
from shapely.geometry import Point, mapping, shape
from shapely.ops import transform

detail = __import__("build-europe-map-detail")
german = __import__("build-german-map-detail")
CREDIT = "swisstopo, swissBOUNDARIES3D, 2026-01"


def build(archive, previous_aut_che, output):
    decode = german.load_geometry_helpers().decode_geometry
    with ZipFile(archive) as source, sqlite3.connect(":memory:") as db:
        db.deserialize(source.read(next(name for name in source.namelist() if name.endswith(".gpkg"))))
        districts = [decode(blob) for blob, in db.execute("SELECT geom FROM tlm_hoheitsgebiet WHERE icc='LI'")]
        networks = {
            filename: line_merge(union_all([decode(blob) for blob, in db.execute(
                "SELECT geom FROM tlm_hoheitsgrenze WHERE icc=?", (code,)
            )]))
            for filename, code in (("lie-provinces", "LI"), ("international-aut-lie", "AT#LI"),
                                   ("international-che-lie", "CH#LI"), ("international-aut-che", "AT#CH"))
        }
    country = union_all(districts)
    international = union_all([networks["international-aut-lie"], networks["international-che-lie"]])
    assert len(districts) == 11 and international.symmetric_difference(country.boundary).length < 0.01
    internal = networks["lie-provinces"]
    assert internal.difference(country).length < 0.01
    assert internal.intersection(international).length < 0.01
    convert = Transformer.from_crs(2056, 4326, always_xy=True).transform
    # Use the official northern branch through to its Bodensee endpoint.
    # Preserve the existing southern branch beyond the requested junction.
    junctions = networks["international-aut-lie"].intersection(networks["international-che-lie"])
    assert junctions.geom_type == "MultiPoint" and len(junctions.geoms) == 2
    north = max(junctions.geoms, key=lambda point: point.y)
    official_branches = list(detail.components(networks.pop("international-aut-che"), "LineString"))
    north_branch, = [line for line in official_branches
                     if any(Point(end).equals(north) for end in (line.coords[0], line.coords[-1]))]
    north_branch = force_2d(transform(convert, north_branch))
    previous = line_merge(union_all([shape(feature["geometry"])
                                    for feature in detail.read(previous_aut_che)["features"]]))
    old_north, south = sorted(detail.components(previous, "LineString"), key=lambda line: line.bounds[1], reverse=True)
    assert old_north.distance(north_branch) < 0.001 and south.disjoint(north_branch)
    for filename, geometry in networks.items():
        feature = {"type": "Feature", "properties": {"source": CREDIT},
                   "geometry": mapping(force_2d(transform(convert, geometry)))}
        (output / f"{filename}.geojson").write_bytes(detail.compact({
            "type": "FeatureCollection", "features": [feature],
        }))
    (output / "international-aut-che.geojson").write_bytes(detail.compact({
        "type": "FeatureCollection", "features": [
            {"type": "Feature", "properties": {"source": source}, "geometry": mapping(line)}
            for source, line in ((CREDIT, north_branch), ("Previous Globus boundary", south))
        ],
    }))


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description="Build Liechtenstein's official state and municipal lines.")
    parser.add_argument("archive", type=Path)
    parser.add_argument("previous_aut_che", type=Path)
    parser.add_argument("output", type=Path)
    args = parser.parse_args()
    args.output.mkdir(parents=True, exist_ok=True)
    build(args.archive, args.previous_aut_che, args.output)
