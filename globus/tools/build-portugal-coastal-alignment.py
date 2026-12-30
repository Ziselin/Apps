"""Align verified coastal sections with the Portuguese CAOP district geometry."""
import argparse
import sqlite3
from pathlib import Path

from pyproj import Transformer
from shapely import line_merge, make_valid, set_precision, union_all
from shapely.geometry import Polygon, box, mapping, shape
from shapely.ops import transform

detail = __import__("build-europe-map-detail")
decode = __import__("build-german-map-detail").load_geometry_helpers().decode_geometry
CREDIT = {
    "source": "Direção-Geral do Território (DGT), CAOP 2025",
    "license": "CC BY 4.0", "processing": "Clipped and combined with OpenStreetMap coastline",
}


def polygonal(geometry):
    parts = list(detail.components(geometry, "Polygon"))
    return union_all(parts, grid_size=0.01) if parts else Polygon()


def build(archive, directory):
    with sqlite3.connect(archive) as db:
        land = union_all([make_valid(decode(blob)) for blob, in db.execute("SELECT geom FROM cont_distritos")])
        shore = union_all([decode(blob) for blob, in db.execute(
            "SELECT geom FROM cont_trocos WHERE significado_linha='Limite e Linha de Costa'")])
        maritime_limits = union_all([decode(blob) for blob, in db.execute(
            "SELECT geom FROM cont_trocos WHERE significado_linha='Limite na Água'")])
    assert abs(shore.length - shore.intersection(land.boundary).length) < 0.1
    wgs_to_metric = Transformer.from_crs(4326, 3763, always_xy=True).transform
    metric_to_wgs = Transformer.from_crs(3763, 4326, always_xy=True).transform

    documents = [(file, detail.read(file)) for file in sorted(directory.glob("coast--12-*.geojson"))]
    previous_coast = union_all([
        transform(wgs_to_metric, shape(f["geometry"]))
        for _, doc in documents for f in doc["features"] if f["properties"]["role"] == "coast"
    ])
    # Use only coast explicitly classified as such in CAOP, in agreement
    # with the independent shoreline and separated from water boundaries.
    eligible = shore.intersection(previous_coast.buffer(50)).difference(maritime_limits.buffer(400))
    eligible = line_merge(union_all(list(detail.components(eligible, "LineString"))))
    mask = eligible.buffer(180, quad_segs=3)
    print(f"{eligible.length / 1000:.0f} km of official coast within 50 m of the independently mapped shore")
    for file, doc in documents:
        layers = {f["properties"]["role"]: transform(wgs_to_metric, shape(f["geometry"])) for f in doc["features"]}
        if not {"land", "water", "coast"}.issubset(layers):
            continue
        coverage = polygonal(union_all([layers["land"], layers["water"]]))
        patch = polygonal(mask.intersection(coverage))
        if patch.is_empty:
            continue
        land_fill = polygonal(union_all([layers["land"].difference(patch), land.intersection(patch)]))
        water = polygonal(coverage.difference(land_fill))
        # Render the shoreline only, with no artificial lines at patch edges.
        coast = union_all([layers["coast"].difference(patch), shore.intersection(patch)], grid_size=0.01)
        assert land_fill.is_valid and water.is_valid
        assert land_fill.intersection(water).area < 0.01
        doc["features"] = [{"type": "Feature", "properties": {"role": role},
                            "geometry": mapping(set_precision(transform(metric_to_wgs, g), 0.000001))}
                           for role, g in (("land", land_fill), ("water", water), ("coast", coast))]
        doc["coastSource"] = CREDIT
        file.write_bytes(detail.compact(doc))
        print(file.name)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("archive", type=Path)
    parser.add_argument("directory", type=Path)
    args = parser.parse_args()
    build(args.archive, args.directory)
