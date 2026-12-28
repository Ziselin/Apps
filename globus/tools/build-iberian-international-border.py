import argparse
import json
from pathlib import Path
import sqlite3

from pyproj import Transformer
from shapely import from_wkb, line_merge, union_all
from shapely.geometry import LineString, Point, mapping, shape
from shapely.ops import substring, transform

VERSION = "v19"


def geometry(blob):
    envelope = (blob[3] >> 1) & 7
    return from_wkb(blob[8 + (0, 32, 48, 48, 64)[envelope]:])


def build(package, public, output):
    output.mkdir(exist_ok=True)
    with sqlite3.connect(package) as db:
        records = db.execute(
            "SELECT estado_limite_admin, geom FROM cont_trocos "
            "WHERE paises = 'Portugal#Espanha' AND (ea_direita = '98' OR ea_esquerda = '98')"
        ).fetchall()
    status = {"Definido": [], "Por Acordar": []}
    for label, blob in records:
        status[label].append(geometry(blob))
    assert len(status["Definido"]) == 134 and len(status["Por Acordar"]) == 3

    full = line_merge(union_all([line for group in status.values() for line in group]))
    unresolved = line_merge(union_all(status["Por Acordar"]))
    assert full.geom_type == "LineString" and unresolved.geom_type == "LineString"
    assert full.is_simple and full.covers(unresolved)
    # Simplify each source edge independently so junctions with other
    # official CAOP municipal segments keep their original coordinates.
    parts = [line.simplify(5) for line in status["Definido"]]
    for original, simplified in zip(status["Definido"], parts):
        assert original.coords[0] == simplified.coords[0] and original.coords[-1] == simplified.coords[-1]
        assert original.hausdorff_distance(simplified) <= 5.00001
    base = line_merge(union_all([*parts, unresolved]))
    assert base.geom_type == "LineString" and base.is_simple
    assert sum(line.length for line in parts) + unresolved.length - base.length < 1e-5
    project = Transformer.from_crs(3763, 4326, always_xy=True).transform
    base = transform(project, base)
    unresolved = transform(project, unresolved)

    previous = json.loads((public / "v18/international-esp-prt.geojson").read_bytes())
    previous_line = line_merge(shape(previous["features"][0]["geometry"]))
    assert previous_line.geom_type == "LineString"
    ends = [Point(unresolved.coords[i]) for i in (0,-1)]
    ends.sort(key=base.project)
    begin, end = [base.project(point) for point in ends]
    old_begin, old_end = [previous_line.project(point) for point in ends]
    old = list(substring(previous_line, min(old_begin, old_end), max(old_begin, old_end)).coords)
    if old_begin > old_end:
        old.reverse()
    assert max(a.distance(Point(b)) for a,b in zip(ends,[old[0],old[-1]])) < 0.006
    head = substring(base, 0, begin)
    tail = substring(base, end, base.length)
    corrected = LineString([*head.coords,*old,*tail.coords])
    assert corrected.is_simple
    assert corrected.coords[0] == base.coords[0] and corrected.coords[-1] == base.coords[-1]
    assert corrected.covers(head) and corrected.covers(tail)
    assert corrected.covers(LineString(old))

    payload = {"type":"FeatureCollection","features":[{
        "type":"Feature","properties":{"countries":["ESP","PRT"]},"geometry":mapping(corrected),
    }]}
    (output / "international-esp-prt.geojson").write_text(json.dumps(payload,separators=(",",":"))+"\n",encoding="utf-8")
    print("CAOP segments retained:",len(parts),"Disputed sections carried forward:",len(status["Por Acordar"]))
    print("New outline",corrected.bounds)
    sample_positions=(0.003,0.19,0.38,0.62,0.87,0.996)
    samples=[[point.x,point.y] for point in (corrected.interpolate(parameter,normalized=True) for parameter in sample_positions)]
    (output / "qa-points.json").write_text(json.dumps(samples),encoding="utf-8")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description="Align Portugal–Spain to the official CAOP municipal boundary network.")
    for name in ("package","public","output"):
        parser.add_argument(name,type=Path)
    args = parser.parse_args()
    build(args.package,args.public,args.output)

