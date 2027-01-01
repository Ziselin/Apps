"""Build the Thames estuary coastline from the OSM simplified land archive."""

import argparse
import io
from pathlib import Path
from zipfile import ZipFile

import shapefile
from pyproj import Transformer
from shapely import line_merge, make_valid, set_precision, union_all
from shapely.geometry import Point, box, mapping, shape
from shapely.ops import transform

detail = __import__("build-europe-map-detail")
AREA = box(0.35, 50.85, 1.94, 52.15)
GRID = 0.000001


def build(archive, output):
    project = Transformer.from_crs(4326, 3857, always_xy=True).transform
    unproject = Transformer.from_crs(3857, 4326, always_xy=True).transform
    clip = transform(project, AREA)
    with ZipFile(archive) as source:
        filename, = (name for name in source.namelist() if name.endswith(".shp"))
        with shapefile.Reader(shp=io.BytesIO(source.read(filename))) as stream:
            polygons = [make_valid(shape(record.__geo_interface__)).intersection(clip)
                        for record in stream.iterShapes(bbox=clip.bounds)]
    land = set_precision(transform(unproject, union_all(polygons)).intersection(AREA), GRID)
    water = set_precision(AREA, GRID).difference(land)
    shared = land.boundary.intersection(water.boundary, grid_size=GRID)
    coast = line_merge(union_all(list(detail.components(shared, "LineString")), grid_size=GRID))
    assert land.covers(Point(0.62, 51.67)) and land.covers(Point(0.63, 51.31))
    assert water.covers(Point(0.85, 51.52))
    assert coast.intersection(AREA.boundary).length < 1e-8
    output.write_bytes(detail.compact({
        "type": "FeatureCollection",
        "features": [{"type": "Feature", "properties": {"role": role}, "geometry": mapping(geometry)}
                     for role, geometry in (("land", land), ("water", water), ("coast", coast))],
        "source": "OpenStreetMap contributors",
        "sourceUrl": "https://osmdata.openstreetmap.de/data/land-polygons.html",
        "license": "ODbL 1.0",
    }))


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("archive", type=Path)
    parser.add_argument("output", type=Path)
    args = parser.parse_args()
    build(args.archive, args.output)
