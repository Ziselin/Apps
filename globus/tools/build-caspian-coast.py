"""Build the Caspian base-map shoreline and the associated decoration mask."""
import argparse
import io
from pathlib import Path
from zipfile import ZipFile

from pyproj import Transformer
import shapefile
from shapely import make_valid, set_precision, union_all
from shapely.geometry import Point, box, mapping, shape
from shapely.ops import transform

detail = __import__("build-europe-map-detail")
AREA = box(44, 35, 57, 49)
CENTER = Point(51, 41)
GRID = 0.000001


def enclosed_water(land):
    water, = [part for part in detail.components(AREA.difference(land), "Polygon") if part.covers(CENTER)]
    assert not water.intersects(AREA.boundary)
    return water


def build(repo, archive):
    to_mercator = Transformer.from_crs(4326, 3857, always_xy=True).transform
    to_wgs84 = Transformer.from_crs(3857, 4326, always_xy=True).transform
    extent = transform(to_mercator, AREA)
    with ZipFile(archive) as source:
        name = next(n for n in source.namelist() if n.endswith(".shp"))
        with shapefile.Reader(shp=io.BytesIO(source.read(name))) as stream:
            polygons = [make_valid(shape(record.__geo_interface__)).intersection(extent)
                        for record in stream.iterShapes(bbox=extent.bounds)]
    sea = enclosed_water(transform(to_wgs84, union_all(polygons)))
    natural = repo / "assets/geojson/natural-earth/10m"
    coarse_land = union_all([g.intersection(AREA) for feature in detail.read(natural / "ne_10m_land.geojson")["features"]
                             if (g := make_valid(shape(feature["geometry"]))).intersects(AREA)])
    coarse_water = enclosed_water(coarse_land)
    legacy, = [shape(f["geometry"]) for f in detail.read(natural / "ne_10m_enclosed_seas.geojson")["features"]
               if f["properties"]["name"] == "Caspian Sea"]
    # Cover both old shorelines and the new one. The surrounding land ribbon
    # restores islands and peninsulas where the former sources disagreed.
    old_and_new = union_all([sea, coarse_water, legacy])
    mask = set_precision(old_and_new.buffer(0.025, quad_segs=3), GRID)
    for level, tolerance in (("overview", 0.011), ("detail", 0.0015)):
        water = set_precision(sea.simplify(tolerance, preserve_topology=True), GRID)
        land = mask.difference(water, grid_size=GRID)
        assert water.is_valid and land.is_valid
        assert len(water.interiors) == len(sea.interiors)
        assert not water.covers(Point(46.6118, 40.9157))  # Mingəçevir Reservoir
        assert water.covers(Point(50.5, 40.6)) and not water.covers(Point(49.84, 40.4))
        for xy in [(50.1, 45.0), (52.1, 42.0), (51.2, 37.5)]:
            assert water.covers(Point(*xy))
        features = [{"type": "Feature", "properties": {"role": role}, "geometry": mapping(g)}
                    for role, g in (("land", land), ("water", water), ("coast", water.boundary))]
        output = repo / "assets/geojson/openstreetmap" / f"caspian-coast-{level}.geojson"
        output.write_bytes(detail.compact({"type": "FeatureCollection", "features": features,
            "source": "OpenStreetMap contributors", "license": "ODbL 1.0",
            "sourceUrl": "https://osmdata.openstreetmap.de/data/land-polygons.html"}))
        print(output.name, len(water.interiors), output.stat().st_size)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("repo", type=Path)
    parser.add_argument("archive", type=Path)
    args = parser.parse_args()
    build(args.repo, args.archive)
