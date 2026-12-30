"""Build scale-appropriate land, water and shoreline layers for coastal regions."""
import argparse
import io
from math import cos, radians
from pathlib import Path
from zipfile import ZipFile

from pyproj import Transformer
import shapefile
from shapely import line_merge, make_valid, set_precision, union_all
from shapely.affinity import scale
from shapely.geometry import Point, Polygon, box, mapping, shape
from shapely.ops import transform

detail = __import__("build-europe-map-detail")
GRID = 0.000001
VENICE = box(11.98, 45.1791, 12.9073, 45.71)
SCHELDT = box(3.12, 51.16, 4.55, 51.94)
LEVELS = {"overview": (145, 160000), "regional": (55, 20000), "detail": (20, 800)}
DELTA_WATERS = {"Oosterschelde": 6846427, "Haringvliet": 8115766,
                "Grevelingenmeer": 940363, "Veerse Meer": 1188130}


def polygons(geometry):
    return list(detail.components(geometry, "Polygon"))


def meters_per_longitude_degree(bounds):
    return 111320 * cos(radians((bounds.bounds[1] + bounds.bounds[3]) / 2))


def simplify_land(raw, extent, tolerance, minimum_area, pinned):
    x = meters_per_longitude_degree(extent)
    y = 111320
    def to_metric(g):
        return scale(g, xfact=x, yfact=y, origin=(0, 0))
    def from_metric(g):
        return scale(g, xfact=1/x, yfact=1/y, origin=(0, 0))
    protected = [to_metric(p) for p in pinned]
    parts = []
    for polygon in polygons(to_metric(raw)):
        if polygon.area < minimum_area and not any(polygon.covers(p) for p in protected):
            continue
        holes = [ring for ring in polygon.interiors if Polygon(ring).area >= minimum_area]
        parts.append(Polygon(polygon.exterior, holes))
    outlines = union_all(parts).simplify(tolerance, preserve_topology=True)
    return set_precision(from_metric(outlines).intersection(extent), GRID)


def export_levels(raw, extent, name, directory, land_checks, open_sea_checks, other_water_checks, metadata):
    land_pins = [Point(*xy) for xy in land_checks]
    sea_pins = [Point(*xy) for xy in open_sea_checks]
    for level, (tolerance, minimum_area) in LEVELS.items():
        # The existing Venice file is the fine level and remains reproducible
        # through build-venice-coast.py.
        if name == "venice" and level == "detail":
            continue
        land = simplify_land(raw, extent, tolerance, minimum_area, land_pins)
        water = set_precision(extent, GRID).difference(land, grid_size=GRID)
        coast = line_merge(union_all(list(detail.components(
            land.boundary.intersection(water.boundary, grid_size=GRID), "LineString"
        )), grid_size=GRID))
        assert land.is_valid and water.is_valid, (name, level)
        assert coast.intersection(extent.boundary).length < 1e-8, (name, level)
        assert all(land.covers(p) for p in land_pins), (name, level, "islands")
        assert any(all(part.covers(p) for p in sea_pins) for part in polygons(water)), (name, level, "main channel")
        for xy in other_water_checks:
            assert water.covers(Point(*xy)), (name, level, xy)
        payload = {"type": "FeatureCollection", "features": [
            {"type": "Feature", "properties": {"role": role}, "geometry": mapping(g)}
            for role, g in (("land", land), ("water", water), ("coast", coast))
        ], **metadata}
        path = directory / f"{name}-coast-{level}.geojson"
        path.write_bytes(detail.compact(payload))
        print(path.name, len(polygons(land)), "land components,", path.stat().st_size, "bytes", flush=True)


def scheldt_land(archive, inputs):
    to_mercator = Transformer.from_crs(4326, 3857, always_xy=True).transform
    to_wgs = Transformer.from_crs(3857, 4326, always_xy=True).transform
    clip = transform(to_mercator, SCHELDT)
    with ZipFile(archive) as source:
        filename = next(n for n in source.namelist() if n.endswith(".shp"))
        with shapefile.Reader(shp=io.BytesIO(source.read(filename))) as stream:
            marine_land = transform(to_wgs, union_all([
                make_valid(shape(record.__geo_interface__)).intersection(clip)
                for record in stream.iterShapes(bbox=clip.bounds)
            ]))
    grb = detail.read(inputs / "antwerpen-grb-full.geojson")
    river = union_all([shape(f["geometry"]) for f in grb["features"] if f["properties"]["VHAG"] == 2])
    assert river.is_valid and river.intersects(SCHELDT.difference(marine_land))
    waters = [river]
    for name, identifier in DELTA_WATERS.items():
        feature, = [f for f in detail.read(inputs / f"{name}.geojson")["features"]
                    if f["properties"]["osm_id"] == identifier]
        waters.append(make_valid(shape(feature["geometry"])))
    return set_precision(marine_land.difference(union_all(waters)).intersection(SCHELDT), GRID)


def exclude_from_generic_tiles(directory):
    index = detail.read(directory / "index.json")
    for filename, bounds in index["tiles"]:
        if not box(*bounds).intersects(SCHELDT):
            continue
        path = directory / filename
        document = detail.read(path)
        features = []
        for feature in document["features"]:
            kind = "LineString" if feature["properties"]["role"] == "coast" else "Polygon"
            original = shape(feature["geometry"])
            parts = list(detail.components(original.difference(SCHELDT, grid_size=GRID), kind))
            if parts:
                features.append({**feature, "geometry": mapping(union_all(parts, grid_size=GRID))})
        document["features"] = features
        path.write_bytes(detail.compact(document))


def build(archive, inputs, directory):
    venice = detail.read(directory / "venice-coast.geojson")
    raw = next(shape(f["geometry"]) for f in venice["features"] if f["properties"]["role"] == "land")
    export_levels(raw, VENICE, "venice", directory,
                  [(12.326, 45.435), (12.357, 45.458), (12.367, 45.414)],
                  [(12.556, 45.471), (12.423, 45.420), (12.346, 45.329), (12.308, 45.223)],
                  [(12.418, 45.483)],
                  {key: venice[key] for key in ("source", "license", "sourceUrl")})
    export_levels(scheldt_land(archive, inputs), SCHELDT, "scheldt", directory,
                  [(3.59, 51.54), (3.867, 51.686), (3.90, 51.47), (4.40, 51.22)],
                  [(3.72, 51.38), (4.247, 51.338), (4.30, 51.298), (4.389, 51.213)],
                  [(3.96434, 51.56326), (4.23336, 51.76246), (3.96562, 51.73556), (3.83408, 51.54893)],
                  {"sources": ["OpenStreetMap contributors (ODbL 1.0)",
                               "Bron: Grootschalig Referentie Bestand Vlaanderen, Digitaal Vlaanderen"]})
    exclude_from_generic_tiles(directory / "europe-coasts")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    for name in ("archive", "inputs", "directory"):
        parser.add_argument(name, type=Path)
    args = parser.parse_args()
    build(args.archive, args.inputs, args.directory)
