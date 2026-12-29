import argparse
from collections import Counter
import json
from pathlib import Path

from shapely import STRtree, union_all, set_precision
from shapely.geometry import MultiLineString, mapping, shape

audit = __import__("build-europe-boundary-audit")

# Municipality names follow the 2021 boundary source. Region membership
# follows Latvian Cabinet Regulation No. 418 as of 1 July 2021.
REGIONS = {
    "Kurzeme": ("Liepājas", "Ventspils", "Dienvidkurzemes novads", "Kuldīgas novads",
                "Saldus novads", "Talsu novads", "Tukuma novads", "Ventspils novads"),
    "Latgale": ("Daugavpils", "Rēzeknes", "Augšdaugavas novads", "Balvu novads", "Krāslavas novads",
                "Līvānu novads", "Ludzas novads", "Preiļu novads", "Rēzeknes novads"),
    "Rīga": ("Rīga", "Jūrmalas", "Ādažu novads", "Ķekavas novads", "Mārupes novads",
             "Olaines novads", "Ropažu novads", "Salaspils novads", "Siguldas novads"),
    "Vidzeme": ("Alūksnes novads", "Cēsu novads", "Gulbenes novads", "Limbažu novads",
                "Madonas novads", "Ogres novads", "Saulkrastu novads", "Smiltenes novads",
                "Valmieras novads", "Valkas novads", "Varakļānu novads"),
    "Zemgale": ("Jelgavas", "Aizkraukles novads", "Bauskas novads", "Dobeles novads",
                "Jelgavas novads", "Jēkabpils novads"),
}


def build(public, repo, output):
    helper = audit.load_helper(repo)
    features = helper.read(public / "v2/lva-01.geojson")["features"]
    names = [feature["properties"]["name"] for feature in features]
    assignment = {name: region for region, members in REGIONS.items() for name in members}
    assert len(names) == len(assignment) == 43 and set(names) == assignment.keys()
    geometries = [set_precision(shape(feature["geometry"]), 0.00001) for feature in features]
    tree = STRtree(geometries)
    boundaries = [geometry.boundary for geometry in geometries]
    upper, lower = [], []
    adjoining_regions = set()
    for i, geometry in enumerate(geometries):
        first = assignment[names[i]]
        for j in tree.query(geometry, predicate="intersects"):
            if j <= i:
                continue
            second = assignment[names[j]]
            edges = list(helper.components(boundaries[i].intersection(boundaries[j]), "LineString"))
            if first != second and edges:
                adjoining_regions.update((first, second))
                upper.extend(edges)
            else:
                lower.extend(edges)
    assert adjoining_regions == REGIONS.keys()
    a1, a2 = union_all(upper), union_all(lower)
    combined = union_all([a1, a2])
    expected = union_all(audit.line_parts(public / "v5/lva-provinces.geojson", helper))
    assert a1.intersection(a2).length < 1e-8
    assert combined.symmetric_difference(expected).length < 1e-8
    assert sum(line.length for line in upper + lower) - combined.length < 1e-8
    output.mkdir(exist_ok=True)
    region = list(helper.components(a1, "LineString"))
    filename, bounds = helper.write_part(output, "lva-provinces.geojson",
        [{"type": "Feature", "properties": {}, "geometry": mapping(MultiLineString(region))}], region)
    tiles = helper.political_tiles(output, "lva-districts", list(helper.components(a2, "LineString")))
    index_path = repo / "globus/config/europe-map-detail-index.js"
    header, data = index_path.read_text(encoding="utf-8").split("=", 1)
    index = json.loads(data.strip().rstrip(";"))
    index["countries"]["LVA"] = {
        "provinces": ["../v20/" + filename, bounds],
        "districts": [["../v20/" + name, extent] for name, extent in tiles],
    }
    (output / "index.js").write_bytes(header.encode() + b"=\n" + helper.compact(index) + b";\n")
    print("Planning regions and municipality counts:", Counter(assignment.values()))
    print("No changes to the complete boundary network; shared lines allocated to A1.")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description="Partition Latvia's 2021 municipal boundaries into display tiers.")
    for name in ("public", "repo", "output"):
        parser.add_argument(name, type=Path)
    args = parser.parse_args()
    build(args.public, args.repo, args.output)

