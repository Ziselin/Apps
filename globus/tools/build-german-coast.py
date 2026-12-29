"""Build the Vorpommern-RÃƒÆ’Ã‚Â¼gen coastal pilot from BKG VG250 land-only faces."""
import argparse
import json
from pathlib import Path
import sqlite3
from zipfile import ZipFile

from pyproj import Transformer
from shapely import coverage_is_valid, coverage_simplify, set_precision, union_all
from shapely.geometry import Point, box, mapping
from shapely.ops import transform

detail = __import__("build-german-map-detail")
map_detail = __import__("build-europe-map-detail")
GRID = 0.000001


def build(archive, output):
    decode = detail.load_geometry_helpers().decode_geometry
    with ZipFile(archive) as source, sqlite3.connect(":memory:") as db:
        assert source.read("dokumentation/aktualitaet.txt").decode().strip() == "01.01.2026"
        db.deserialize(source.read("vg250_ebenen_0101/DE_VG250.gpkg"))
        district, = db.execute("SELECT geom FROM vg250_krs WHERE AGS='13073' AND GF=4").fetchone()
        country, = db.execute("SELECT geom FROM vg250_sta WHERE GF=4").fetchone()
        maritime = [decode(blob) for blob, in db.execute("SELECT geom FROM vg250_sta WHERE GF IN (1, 2, 3)")]

    to_degrees = Transformer.from_crs(25832, 4326, always_xy=True).transform
    land = decode(country)
    # Inland lakes have their own water fill and shoreline. The German
    # coastline source can only represent the part on the German side.
    to_meters = Transformer.from_crs(4326, 25832, always_xy=True).transform
    lake_constance = box(8.87, 47.44, 9.79, 47.84)
    lake_extent = transform(to_meters, lake_constance.segmentize(0.01))
    german_water = union_all([
        part for area in maritime for part in map_detail.components(area, "Polygon")
        if not part.intersects(lake_extent)
    ]).difference(land)
    district = decode(district).intersection(land)
    partition = [district, land.difference(district), german_water]
    assert coverage_is_valid(partition)
    for key, tolerance in (("overview", 120), ("detail", 35)):
        reduced = coverage_simplify(partition, tolerance, simplify_boundary=False)
        assert coverage_is_valid(reduced)
        district, adjacent, water = [
            set_precision(transform(to_degrees, piece), GRID) for piece in reduced
        ]
        land = union_all([district, adjacent], grid_size=GRID)
        # Only the edge shared with maritime water is a coastline.
        coast = land.boundary.intersection(water.boundary, grid_size=GRID)
        coast = union_all(list(map_detail.components(coast, "LineString")))
        assert district.difference(land).is_empty
        # Danish land near the former upper-left corner must remain on the base map.
        assert not water.covers(Point(11.95, 54.81))
        assert not water.intersects(lake_constance)
        for lon, lat in [(13.102, 54.501), (13.55, 54.19)]:
            assert water.covers(Point(lon, lat)), (key, lon, lat)
        assert land.covers(Point(13.104, 54.548)), key  # Hiddensee
        payload = {"district": mapping(district), "surface": {"type": "FeatureCollection", "features": [
            {"type": "Feature", "properties": {"role": role}, "geometry": mapping(geometry)}
            for role, geometry in (("land", land), ("water", water), ("coast", coast))
        ]}, "source": "BKG VG250, Ãƒâ€šÃ‚Â© BKG (2026), dl-de/by-2-0, Daten verÃƒÆ’Ã‚Â¤ndert"}
        (output / f"deu-outline-{key}.json").write_text(
            json.dumps(payload, ensure_ascii=False, separators=(",", ":")) + "\n", encoding="utf-8",
        )


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("archive", type=Path)
    parser.add_argument("output", type=Path)
    args = parser.parse_args()
    build(args.archive, args.output)
