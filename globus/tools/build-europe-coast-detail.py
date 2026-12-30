"""Derive viewport-sized coastal surfaces from the European OSM coastline."""
import argparse
import io
from math import floor, ceil
from pathlib import Path
from zipfile import ZipFile

from pyproj import Transformer
import shapefile
from shapely import STRtree, line_merge, make_valid, set_precision, union_all
from shapely.geometry import Polygon, box, mapping, shape
from shapely.ops import transform

detail = __import__("build-europe-map-detail")
GRID = 0.00001
STEP = 6
BUFFER = 0.012
# Offshore processing limits, including Iceland, the Faroes, the Azores,
# Madeira, the Canaries and Svalbard.
EUROPE = union_all([
    Polygon([(-26, 34), (-14, 33), (-8, 35.6), (0, 36.3), (10, 36.4),
             (13, 35), (25, 33.5), (37, 33.5), (42, 40), (43, 46),
             (50, 62), (68, 67), (68, 83), (-26, 83)]),
    box(-32, 35.5, -24, 41), box(-19, 26.5, -12, 34),
])


def polygonal(geometry):
    polygons = list(detail.components(geometry, "Polygon"))
    return union_all(polygons, grid_size=GRID) if polygons else Polygon()


def extract(tree, area):
    parts = (tree.geometries[i].intersection(area)
             for i in tree.query(area, predicate="intersects"))
    polygons = [piece for part in parts for piece in detail.components(part, "Polygon")]
    return union_all(polygons, grid_size=GRID) if polygons else Polygon()


def split_large_tiles(output, size=1.5):
    index_path = output / "index.json"
    index = detail.read(index_path)
    result = []
    replaced = []
    for filename, bounds in index["tiles"]:
        path = output / filename
        if path.stat().st_size <= 1_000_000:
            result.append([filename, bounds])
            continue
        document = detail.read(path)
        features = [(item["properties"], shape(item["geometry"])) for item in document["features"]]
        west, south, east, north = bounds
        for x in range(floor(west / size), ceil(east / size)):
            for y in range(floor(south / size), ceil(north / size)):
                tile = box(x * size, y * size, (x + 1) * size, (y + 1) * size)
                items = []
                portions = []
                for props, geometry in features:
                    part = geometry.intersection(tile, grid_size=GRID)
                    part = polygonal(part) if props["role"] != "coast" else union_all(
                        list(detail.components(part, "LineString")), grid_size=GRID)
                    if not part.is_empty:
                        items.append({"type": "Feature", "properties": props, "geometry": mapping(part)})
                        portions.append(part)
                if items:
                    name = f"{path.stem}-{x}-{y}.geojson"
                    (output / name).write_bytes(detail.compact({**document, "features": items}))
                    result.append([name, detail.bbox(portions)])
        replaced.append(path)
    index["tiles"] = result
    index_path.write_bytes(detail.compact(index))
    for path in replaced:
        path.unlink()
    print(len(result), "viewport tiles after subdivision")
    if replaced and size > 0.2:
        split_large_tiles(output, size / 3)


def deduplicate_tile_edges(output):
    index = detail.read(output / "index.json")
    coasts = []
    for filename, _ in index["tiles"]:
        path = output / filename
        document = detail.read(path)
        for feature in document["features"]:
            if feature["properties"]["role"] == "coast":
                coasts.append((path, document, feature, shape(feature["geometry"])))
    tree = STRtree([line for _, _, _, line in coasts])
    updated = 0
    for i, (path, document, feature, line) in enumerate(coasts):
        # Both adjacent tiles cover a shared edge. The earlier tile owns
        # any coincident shoreline stroke along that edge.
        overlaps = [coasts[j][3] for j in tree.query(line, predicate="intersects")
                    if j < i and line.intersection(coasts[j][3]).length > 1e-8]
        if overlaps:
            unique = line.difference(union_all(overlaps))
            feature["geometry"] = mapping(unique)
            path.write_bytes(detail.compact(document))
            updated += 1
    print(updated, "tiles with duplicate shoreline strokes removed")


def build(repo, archive, output, resume=False):
    output.mkdir(parents=True, exist_ok=True)
    to_wgs = Transformer.from_crs(3857, 4326, always_xy=True).transform
    to_mercator = Transformer.from_crs(4326, 3857, always_xy=True).transform
    ocean_extent = transform(to_mercator, box(*EUROPE.bounds)).bounds
    with ZipFile(archive) as source:
        filename = next(name for name in source.namelist() if name.endswith(".shp"))
        with shapefile.Reader(shp=io.BytesIO(source.read(filename))) as stream:
            detailed = [set_precision(make_valid(transform(to_wgs, shape(f.__geo_interface__))), GRID)
                        for f in stream.iterShapes(bbox=ocean_extent)]
    natural = repo / "assets/geojson/natural-earth/10m/ne_10m_land.geojson"
    coarse = [set_precision(make_valid(piece), GRID)
              for f in detail.read(natural)["features"]
              for piece in detail.components(shape(f["geometry"]), "Polygon")
              if EUROPE.intersects(box(*piece.bounds))]
    fine_tree, coarse_tree = STRtree(detailed), STRtree(coarse)
    # Germany and Venice already have synchronized regional coastlines.
    existing = repo / "assets/geojson"
    protected = [shape(f["geometry"]) for f in detail.read(existing / "bkg/vg250/deu-outline-detail.json")["surface"]["features"]
                 if f["properties"]["role"] in ("land", "water")]
    protected += [box(11.98, 45.1791, 12.9073, 45.71)]
    protected = union_all(protected, grid_size=GRID)

    tiles = []
    for west in range(-36, 68, STEP):
        for south in range(24, 83, STEP):
            name = f"coast-{west}-{south}.geojson"
            existing_tile = output / name
            if resume and existing_tile.exists():
                features = [shape(f["geometry"]) for f in detail.read(existing_tile)["features"]]
                tiles.append([name, detail.bbox(features)])
                continue
            core = box(west, south, west + STEP, south + STEP)
            if not EUROPE.intersects(core):
                continue
            halo = core.buffer(0.06, cap_style="square", join_style="mitre")
            land = extract(fine_tree, halo)
            baseline = extract(coarse_tree, halo)
            margin = halo.boundary.buffer(2 * GRID)
            shore = land.boundary.difference(margin)
            old_shore = baseline.boundary.difference(margin)
            change = land.symmetric_difference(baseline, grid_size=GRID)
            local = old_shore.buffer(BUFFER, quad_segs=2)
            mask = union_all([change, local], grid_size=GRID).intersection(core).intersection(EUROPE)
            mask = polygonal(set_precision(mask.difference(protected), GRID))
            if mask.is_empty or mask.area < 1e-8:
                continue
            land_fill = polygonal(land.intersection(mask, grid_size=GRID))
            # Drop the fixed-precision model before partitioning. Re-rounding
            # narrow intersections can put slivers on both sides of the shore.
            land_fill = set_precision(land_fill, 0)
            water_fill = set_precision(mask, 0).difference(land_fill)
            coast = line_merge(union_all(list(detail.components(shore.intersection(mask, grid_size=GRID), "LineString")), grid_size=GRID))
            assert land_fill.is_valid and water_fill.is_valid
            assert land_fill.intersection(water_fill).area < 1e-8, (name, land_fill.intersection(water_fill).area)
            features = [{"type": "Feature", "properties": {"role": role}, "geometry": mapping(g)}
                        for role, g in (("land", land_fill), ("water", water_fill), ("coast", coast)) if not g.is_empty]
            (output / name).write_bytes(detail.compact({"type": "FeatureCollection", "features": features}))
            tiles.append([name, list(mask.bounds)])
    (output / "index.json").write_bytes(detail.compact({"tiles": tiles, "source": "OpenStreetMap contributors",
        "license": "ODbL 1.0", "sourceUrl": "https://osmdata.openstreetmap.de/data/land-polygons.html"}))
    print(len(tiles), "coastal tiles")
    split_large_tiles(output)
    deduplicate_tile_edges(output)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    for name in ("repo", "archive", "output"):
        parser.add_argument(name, type=Path)
    parser.add_argument("--resume", action="store_true")
    args = parser.parse_args()
    build(args.repo, args.archive, args.output, args.resume)
