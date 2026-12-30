import argparse, io
from pathlib import Path
from zipfile import ZipFile

from pyproj import Transformer
import shapefile
from shapely import get_num_coordinates, make_valid, set_precision, union_all
from shapely.geometry import Point, Polygon, box, mapping, shape
from shapely.ops import transform

detail = __import__("build-europe-map-detail")
AREA = Polygon([(26.5, 40.3), (28.8, 40.3), (28.95, 41.12),
                (29.22, 41.12), (29.4, 40.3), (42.7, 40.3),
                (42.7, 48.5), (26.5, 48.5)])
GRID = 0.000001
LEVELS = (("overview", 0.007), ("regional", 0.0025), ("detail", 0.00065))
CENTER = Point(33, 43)
SYVASH_SHORE = box(33.55, 45.25, 35.6, 46.5)


def black_sea(land):
    sea, = [part for part in detail.components(AREA.difference(land), "Polygon")
            if part.covers(CENTER)]
    return sea


def osm_land(archive):
    to_mercator = Transformer.from_crs(4326, 3857, always_xy=True).transform
    to_wgs84 = Transformer.from_crs(3857, 4326, always_xy=True).transform
    extent = transform(to_mercator, AREA)
    with ZipFile(archive) as source:
        name = next(n for n in source.namelist() if n.endswith(".shp"))
        with shapefile.Reader(shp=io.BytesIO(source.read(name))) as stream:
            polygons = [make_valid(shape(record.__geo_interface__)).intersection(extent)
                        for record in stream.iterShapes(bbox=extent.bounds)]
    return transform(to_wgs84, union_all(polygons))


def exclude_generic_coast(directory, mask):
    index = detail.read(directory / "index.json")
    for filename, bounds in index["tiles"]:
        if not mask.intersects(box(*bounds)):
            continue
        path = directory / filename
        document = detail.read(path)
        retained = []
        changed = False
        for feature in document["features"]:
            original = shape(feature["geometry"])
            # Only change tile features with a positive-length/area overlap.
            overlap = original.intersection(mask)
            is_line = feature["properties"]["role"] == "coast"
            if (overlap.length if is_line else overlap.area) == 0:
                retained.append(feature)
                continue
            changed = True
            kind = "LineString" if is_line else "Polygon"
            parts = list(detail.components(original.difference(mask, grid_size=GRID), kind))
            if parts:
                retained.append({**feature, "geometry": mapping(union_all(parts, grid_size=GRID))})
        if changed:
            document["features"] = retained
            path.write_bytes(detail.compact(document))


def build(repo, archive):
    natural = repo / "assets/geojson/natural-earth/10m"
    coarse_land = union_all([g.intersection(AREA)
                             for feature in detail.read(natural / "ne_10m_land.geojson")["features"]
                             if (g := make_valid(shape(feature["geometry"]))).intersects(AREA)])
    coarse_water = black_sea(coarse_land)
    sea = black_sea(osm_land(archive))
    syvash, = [shape(f["geometry"]) for f in detail.read(natural / "ne_10m_lakes.geojson")["features"]
               if f["properties"]["name"] == "Syvash"]
    assert sea.intersection(syvash).area > syvash.area / 2
    mask = set_precision(union_all([sea, coarse_water, syvash]).buffer(0.023, quad_segs=3)
                         .intersection(AREA), GRID)
    cut = AREA.boundary.buffer(5 * GRID)
    directory = repo / "assets/geojson/openstreetmap"
    previous_coordinates = 0
    # Keep one shoreline for the lagoon across all levels, and retain the
    # original geometry at the Bosporus seam with the adjacent coast tiles.
    simplified_area = AREA.buffer(-0.02).difference(SYVASH_SHORE)
    fixed_water = sea.difference(simplified_area)
    lagoon_check = SYVASH_SHORE.buffer(-0.015)
    exact_lagoon = set_precision(sea, GRID).boundary.intersection(lagoon_check)
    for level, tolerance in LEVELS:
        simplified = sea.simplify(tolerance, preserve_topology=True)
        water = set_precision(union_all([simplified.intersection(simplified_area), fixed_water]),
                              GRID).intersection(mask, grid_size=GRID)
        assert water.boundary.intersection(lagoon_check).symmetric_difference(exact_lagoon).length < 1e-8
        land = mask.difference(water, grid_size=GRID)
        coast = water.boundary.difference(cut, grid_size=GRID)
        assert water.is_valid and land.is_valid
        assert water.geom_type == "Polygon" and len(water.interiors) == len(sea.interiors)
        # Black Sea, Azov, Kerch Strait, Syvash and the north entrance to the Bosporus.
        assert all(water.covers(Point(*xy)) for xy in [
            (33, 43), (36.7, 46.2), (36.53, 45.31), (34.3531, 46.0428), (29.09, 41.13)])
        # Crimea, Tuzla Island, and an inland lake outside this marine replacement.
        assert all(not water.covers(Point(*xy)) for xy in [
            (34.15, 44.95), (36.549, 45.27), (30.3, 46.24)])
        coordinates = get_num_coordinates(coast)
        assert coordinates > previous_coordinates
        previous_coordinates = coordinates
        payload = {"type": "FeatureCollection", "features": [
            {"type": "Feature", "properties": {"role": role}, "geometry": mapping(geometry)}
            for role, geometry in (("land", land), ("water", water), ("coast", coast))
        ], "source": "OpenStreetMap contributors", "license": "ODbL 1.0",
            "sourceUrl": "https://osmdata.openstreetmap.de/data/land-polygons.html"}
        output = directory / f"black-sea-coast-{level}.geojson"
        output.write_bytes(detail.compact(payload))
        print(output.name, coordinates, output.stat().st_size, flush=True)
    exclude_generic_coast(directory / "europe-coasts", mask)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description="Build shared Black Sea shoreline and water levels.")
    parser.add_argument("repo", type=Path)
    parser.add_argument("archive", type=Path)
    args = parser.parse_args()
    build(args.repo, args.archive)
