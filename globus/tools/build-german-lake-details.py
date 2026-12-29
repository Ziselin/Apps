"""Package verified OpenStreetMap lake polygons for Globus close zoom."""
import argparse
import json
from pathlib import Path

from shapely import union_all
from shapely.geometry import mapping, shape

LAKES = {
    "Ammersee": 168893, "Bärwalder See": 155704994, "Chiemsee": 32246,
    "Cottbuser Ostsee": 17175028, "Dümmer": 556521, "Fleesensee": 70716878,
    "Forggensee": 897899, "Geiseltalsee": 2939544, "Großer Goitzschesee": 49688,
    "Großer Plöner See": 282740, "Großer Ratzeburger See": 11734013, "Kölpinsee": 5729995,
    "Krakower See": 172181, "Kummerower See": 662219702, "Malchiner See": 466900005,
    "Müritz": 13157981, "Plauer See Mecklenburg": 2567608, "Schaalsee": 282724,
    "Schweriner Außensee": 1104680, "Schweriner Innensee": 21142, "Selenter See": 18101057,
    "Starnberger See": 168892, "Steinhuder Meer": 32810, "Walchensee": 168897,
}
REPLACES = [1159117823, 1159117837, 1159122453]


def build(downloads, output):
    sources = []
    features = []
    for name, identifier in LAKES.items():
        candidates = json.loads((downloads / f"{name}.geojson").read_bytes())["features"]
        original, = [f for f in candidates if f["properties"]["osm_id"] == identifier]
        properties = original["properties"]
        lake = shape(original["geometry"])
        assert lake.geom_type in ("Polygon", "MultiPolygon") and lake.is_valid and not lake.is_empty
        assert lake.bounds[0] >= 5.8 and lake.bounds[2] <= 15.1 and lake.bounds[1] >= 47.2 and lake.bounds[3] <= 55.1
        sources.append(lake)
        features.append({
            "type": "Feature",
            "properties": {"name": properties["display_name"].split(",")[0],
                           "osmUrl": f"https://www.openstreetmap.org/{properties['osm_type']}/{identifier}"},
            "geometry": mapping(lake),
        })
    # Adjacent polygons may share an edge. Dissolve it rather than stroking
    # internal seams, without simplifying or filtering small water features.
    water = union_all(sources)
    assert water.is_valid
    assert abs(sum(lake.area for lake in sources) - water.area) < 1e-10
    separate_shores = sum(lake.boundary.length for lake in sources)
    if abs(separate_shores - water.boundary.length) > 1e-9:
        features = [{"type": "Feature", "properties": {}, "geometry": mapping(water)}]
    payload = {"type": "FeatureCollection", "features": features, "replaces": REPLACES,
               "source": "OpenStreetMap contributors", "license": "ODbL 1.0"}
    output.write_text(json.dumps(payload, ensure_ascii=False, separators=(",", ":")) + "\n", encoding="utf-8")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("downloads", type=Path)
    parser.add_argument("output", type=Path)
    args = parser.parse_args()
    build(args.downloads, args.output)
