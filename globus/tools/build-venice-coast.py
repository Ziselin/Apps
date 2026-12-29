"""Build the Venetian Lagoon shoreline from OSM coastline and lagoon polygons."""
import argparse
import io
from pathlib import Path
from zipfile import ZipFile

from pyproj import Transformer
import shapefile
from shapely import line_merge, make_valid, set_precision, union_all
from shapely.geometry import Point, box, mapping, shape
from shapely.ops import transform

detail = __import__("build-europe-map-detail")
# Southern and eastern edges meet the existing coastline near points where
# the published outlines already cross, away from the lagoon's own inlets.
AREA = box(11.98, 45.1791, 12.9073, 45.71)
GRID = 0.000001


def build(archive, lagoon_file, output):
    mercator = Transformer.from_crs(4326, 3857, always_xy=True).transform
    wgs84 = Transformer.from_crs(3857, 4326, always_xy=True).transform
    clip = transform(mercator, AREA)
    with ZipFile(archive) as source:
        filename = next(name for name in source.namelist() if name.endswith(".shp"))
        with shapefile.Reader(shp=io.BytesIO(source.read(filename))) as stream:
            polygons = [make_valid(shape(record.__geo_interface__)).intersection(clip)
                        for record in stream.iterShapes(bbox=clip.bounds)]
    coastline_land = transform(wgs84, union_all(polygons))
    lagoon, = [shape(f["geometry"]) for f in detail.read(lagoon_file)["features"]
               if f["properties"]["osm_id"] == 3049430]
    assert lagoon.is_valid
    # The sea coastline dataset does not consistently cut out the lagoon's
    # mapped water. Subtract the water polygons, retaining their island holes.
    raw_land = set_precision(coastline_land.difference(lagoon).intersection(AREA), GRID)
    land = set_precision(raw_land.simplify(0.00017, preserve_topology=True), GRID)
    water = set_precision(AREA, GRID).difference(land)
    shared = land.boundary.intersection(water.boundary, grid_size=GRID)
    coast = line_merge(union_all(list(detail.components(shared, "LineString")), grid_size=GRID))
    assert land.is_valid and water.is_valid
    assert coast.intersection(AREA.boundary).length < 1e-8
    for lon, lat in [(12.326, 45.435), (12.357, 45.458), (12.367, 45.414)]:
        assert land.covers(Point(lon, lat)), (lon, lat)
    for lon, lat in [(12.367, 45.426), (12.418, 45.483), (12.556, 45.471)]:
        assert water.covers(Point(lon, lat)), (lon, lat)
    inlets = [Point(12.423, 45.420), Point(12.346, 45.329), Point(12.308, 45.223)]
    sea = Point(12.556, 45.471)
    assert any(all(part.covers(point) for point in [sea, *inlets])
               for part in detail.components(water, "Polygon"))
    print(output.name, len(list(detail.components(land, "Polygon"))), "land areas")
    payload = {"type": "FeatureCollection", "features": [
        {"type": "Feature", "properties": {"role": role}, "geometry": mapping(geometry)}
        for role, geometry in (("land", land), ("water", water), ("coast", coast))
    ], "source": "OpenStreetMap contributors", "license": "ODbL 1.0",
       "sourceUrl": "https://www.openstreetmap.org/relation/3049430"}
    output.write_bytes(detail.compact(payload))


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    for name in ("archive", "lagoon_file", "output"):
        parser.add_argument(name, type=Path)
    args = parser.parse_args()
    build(args.archive, args.lagoon_file, args.output)
