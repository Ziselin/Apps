"""Build the two lazy-loaded Globus river layers from Natural Earth 5.0.0."""
import argparse
import json
from pathlib import Path
from zipfile import ZipFile

from importlib import import_module

from shapely.geometry import mapping, shape

sources = import_module("gearbox-national-statistical-sources")


def rounded(coordinates, precision):
    if isinstance(coordinates[0], (float, int)):
        return [round(value, precision) for value in coordinates]
    return [rounded(child, precision) for child in coordinates]


def build(archive_path, destination):
    levels = {"overview": [], "detail": []}
    with ZipFile(archive_path) as archive:
        reader, _ = sources.prg_layer(archive, "ne_10m_rivers_lake_centerlines", encoding="utf-8")
        with reader:
            for record in reader.iterShapeRecords():
                attrs = record.record
                if attrs["featurecla"] != "River":
                    continue
                rank = attrs["scalerank"]
                line = shape(record.shape.__geo_interface__)
                properties = {"rank": rank}
                for level, geometry, precision in (("overview", line.simplify(0.012), 4), ("detail", line.simplify(0.003), 4)):
                    if level == "overview" and rank > 5:
                        continue
                    data = mapping(geometry)
                    data["coordinates"] = rounded(data["coordinates"], precision)
                    levels[level].append({"type": "Feature", "properties": properties, "geometry": data})
    destination.mkdir(parents=True, exist_ok=True)
    for level, features in levels.items():
        path = destination / f"rivers-{level}.geojson"
        path.write_text(json.dumps({"type": "FeatureCollection", "features": features},
                                   separators=(",", ":")) + "\n", encoding="utf-8")
        print(level, len(features), path.stat().st_size)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("archive", type=Path)
    parser.add_argument("destination", type=Path)
    args = parser.parse_args()
    build(args.archive, args.destination)
