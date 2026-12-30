"""Align shared land/water/shore vertices to independently corroborated district edges."""
import argparse
from collections import Counter
import json
from pathlib import Path

import numpy as np
from pyproj import Transformer
from shapely import (STRtree, contains_xy, get_coordinates, length, line_interpolate_point,
                     line_locate_point, make_valid, points, set_coordinates, set_precision, union_all)
from shapely.errors import GEOSException
from shapely.geometry import LineString, box, shape, mapping
from shapely.ops import transform

detail = __import__("build-europe-map-detail")
COASTAL = ("ALB", "BEL", "BGR", "BIH", "CYP", "DNK", "ESP", "EST", "FIN", "FRA",
           "GBR", "GEO", "GRC", "HRV", "IRL", "ISL", "ITA", "LTU", "LVA", "MLT",
           "MCO", "MNE", "NLD", "NOR", "POL", "ROU", "RUS", "SVN", "SWE", "TUR", "UKR")
# Conservative display-only tolerance around an independently mapped coast.
MAX_SHIFT = 20
SIDES = 38
BLOCK_SIZE = 24


def administrative_edges(stage, project):
    manifest = detail.read(stage / "public/v2/manifest.json")["datasets"]
    countries, sources, edges, owners = [], [], [], []
    extent = box(-33, 25, 69, 84)
    for iso in COASTAL:
        profile = manifest[iso]
        full = next((p for p in (stage / "audit-full" / f"{iso}.geojson",
                                stage / f"{iso}-full.geojson", stage / f"{iso}.geojson") if p.exists()), None)
        features = (detail.read(full)["features"] if full else [
            f for name in profile["files"] for f in detail.read(stage / "public/v2" / name)["features"]
        ])
        polygons = [part for feature in features if feature.get("geometry")
                    for part in detail.components(make_valid(shape(feature["geometry"])), "Polygon")]
        assert polygons, iso
        exterior = union_all([polygon.intersection(extent) for polygon in polygons if polygon.intersects(extent)],
                             grid_size=0.000001)
        region = make_valid(transform(project, exterior))
        countries.append(region)
        sources.append((iso, profile["source"], profile["license"], profile["snapshotYear"], profile["sourceUrl"]))
        # An exterior ring is eligible for comparison with the open sea;
        # municipal holes and boundaries between districts are excluded.
        for polygon in detail.components(region, "Polygon"):
            coords = list(polygon.exterior.coords)
            for i in range(0, len(coords) - 1, BLOCK_SIZE):
                edges.append(LineString(coords[i:i + BLOCK_SIZE + 1]))
                owners.append(len(countries) - 1)
        print(iso, len(polygons), flush=True)
    return countries, sources, STRtree(edges), np.array(owners)


def topology_signature(geometry):
    return sorted(len(polygon.interiors) for polygon in detail.components(geometry, "Polygon"))


def reconstruct(geometry, moves):
    coords = get_coordinates(geometry)
    for i, vertex in enumerate(coords):
        key = tuple(vertex)
        if key in moves:
            coords[i] = moves[key]
    return set_coordinates(geometry, coords)


def align(path, countries, tree, owners, project, unproject, *,
          min_shift=0.12, max_shift=MAX_SHIFT, side_probe=SIDES, allow_official=False):
    data = detail.read(path)
    if "coastSource" in data and not allow_official:
        return None, Counter()
    src = {f["properties"]["role"]: shape(f["geometry"]) for f in data["features"]}
    if not {"land", "water", "coast"}.issubset(src):
        return None, Counter()
    land = make_valid(transform(project, src["land"]))
    water = make_valid(transform(project, src["water"]))
    extent = transform(project, union_all([make_valid(src["land"]), make_valid(src["water"])]).boundary)
    exterior = STRtree(list(detail.components(extent, "LineString")))
    land_keys = {tuple(p) for p in get_coordinates(src["land"])}
    water_keys = {tuple(p) for p in get_coordinates(src["water"])}
    shared = land_keys & water_keys
    candidates = []
    normals = []
    for line in detail.components(src["coast"], "LineString"):
        coords = get_coordinates(line)
        if len(coords) < 3:
            continue
        x, y = project(coords[:, 0], coords[:, 1])
        vec = np.stack((-(y[2:] - y[:-2]), x[2:] - x[:-2]), axis=1)
        spans = np.linalg.norm(vec, axis=1)
        for key, p, tangent, span in zip(coords[1:-1], np.stack((x[1:-1], y[1:-1]), axis=1), vec, spans):
            if tuple(key) in shared and span > 8:
                candidates.append((tuple(key), p))
                normals.append(tangent / span)
    if not candidates or not len(exterior.geometries):
        return None, Counter()
    vertices = np.array([p for _, p in candidates])
    projected_vertices = points(vertices)
    near, distances = tree.query_nearest(projected_vertices, max_distance=max_shift, all_matches=False, return_distance=True)
    nonzero = distances > min_shift
    origin, routes = near[:, nonzero]
    if not len(origin):
        return None, Counter()
    edges = tree.geometries[routes]
    measure = line_locate_point(edges, projected_vertices[origin])
    target = get_coordinates(line_interpolate_point(edges, measure))
    directions = np.array(normals)[origin]
    dirs = directions * side_probe
    before = get_coordinates(line_interpolate_point(edges, np.maximum(0, measure - 10)))
    after = get_coordinates(line_interpolate_point(edges, np.minimum(length(edges), measure + 10)))
    delta = after - before
    # Reject transverse edges (e.g. administrative limits leading out to sea).
    parallel = np.abs(np.sum(delta * directions, axis=1)) <= 0.42 * np.linalg.norm(delta, axis=1)
    land_side_a = vertices[origin] + dirs
    land_side_b = vertices[origin] - dirs
    inside_a = contains_xy(land, land_side_a)
    inside_b = contains_xy(land, land_side_b)
    water_a = contains_xy(water, land_side_a)
    water_b = contains_xy(water, land_side_b)
    # A proposal on an exposed tile perimeter cannot be synchronized
    # safely. Leave the existing junction between neighboring tiles fixed.
    too_near_edge = set(exterior.query_nearest(projected_vertices[origin], max_distance=max_shift + 2,
                                              all_matches=False)[0])
    moves, counts = {}, Counter()
    for country in np.unique(owners[routes]):
        selected = np.flatnonzero(owners[routes] == country)
        plus = contains_xy(countries[country], target[selected] + dirs[selected])
        minus = contains_xy(countries[country], target[selected] - dirs[selected])
        for j, a, b in zip(selected, plus, minus):
            if not parallel[j] or j in too_near_edge or not ((a and not b and inside_a[j] and water_b[j])
                                          or (b and not a and inside_b[j] and water_a[j])):
                continue
            key = candidates[origin[j]][0]
            if key not in moves:
                moves[key] = unproject(*target[j])
                counts[country] += 1
    if not moves:
        return None, Counter()
    adjusted = {role: reconstruct(g, moves) for role, g in src.items()}
    for role in ("land", "water"):
        if not adjusted[role].is_valid or topology_signature(src[role]) != topology_signature(adjusted[role]):
            return None, Counter()
    # Water arms and islands retain their topology, and the same vertex
    # movement is applied to all three rendered geometries.
    if adjusted["land"].intersection(adjusted["water"]).area > src["land"].intersection(src["water"]).area + 1e-10:
        return None, Counter()
    if not adjusted["coast"].is_valid or (src["coast"].is_simple and not adjusted["coast"].is_simple):
        return None, Counter()
    for feature in data["features"]:
        feature["geometry"] = mapping(adjusted[feature["properties"]["role"]])
    return data, counts


def build(stage, output, write=False):
    project = Transformer.from_crs(4326, 3035, always_xy=True).transform
    unproject = Transformer.from_crs(3035, 4326, always_xy=True).transform
    countries, sources, tree, owners = administrative_edges(stage, project)
    index = detail.read(output / "index.json")
    total = Counter()
    modified = 0
    skipped = []
    for filename, _ in index["tiles"]:
        path = output / filename
        try:
            data, stats = align(path, countries, tree, owners, project, unproject)
        except GEOSException:
            skipped.append(filename)
            continue
        if data:
            modified += 1
            total.update(stats)
            data["administrativeShoreSources"] = [
                {"country": sources[i][0], "source": sources[i][1], "license": sources[i][2],
                 "year": sources[i][3], "url": sources[i][4]} for i in sorted(stats)
            ]
            if write:
                path.write_bytes(detail.compact(data))
    print("tiles:", modified, "vertices:", sum(total.values()), "unusable overlays:", skipped, flush=True)
    print(json.dumps({sources[i][0]: total[i] for i in sorted(total)}), flush=True)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("stage", type=Path)
    parser.add_argument("output", type=Path)
    parser.add_argument("--write", action="store_true")
    args = parser.parse_args()
    build(args.stage, args.output, args.write)
