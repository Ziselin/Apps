import argparse
import collections
import html
import json
from pathlib import Path
import shutil
import zipfile

from shapely import make_valid, union_all
from shapely.geometry import shape, mapping, box

MAX_ASSET_BYTES = 25 * 1024 * 1024
TARGET_PACK_BYTES = 1400000
COUNTRIES = {
    # ISO: German country name and local tier in the selected source.
    "ALB": ("Albanien", "Qark"), "AND": ("Andorra", "Parròquia"),
    "ARM": ("Armenien", "Gemeinde"), "AUT": ("Österreich", "Bezirk"),
    "AZE": ("Aserbaidschan", "Rayon oder Stadt"), "BEL": ("Belgien", "Arrondissement"),
    "BGR": ("Bulgarien", "Oblast"), "BIH": ("Bosnien und Herzegowina", "Kanton oder Region"),
    "BLR": ("Belarus", "Rajon"), "CHE": ("Schweiz", "Bezirk"),
    "CYP": ("Zypern", "Bezirk"), "CZE": ("Tschechien", "Okres"),
    "DNK": ("Dänemark", "Kommune"), "ESP": ("Spanien", "Provinz"),
    "EST": ("Estland", "Maakond"), "FIN": ("Finnland", "Seutukunta"),
    "GBR": ("Vereinigtes Königreich", "County oder Unitary Authority"),
    "GEO": ("Georgien", "Munizipalität"), "GRC": ("Griechenland", "Region"),
    "HRV": ("Kroatien", "Gespanschaft"), "HUN": ("Ungarn", "Járás"),
    "IRL": ("Irland", "County"), "ISL": ("Island", "Gemeinde"),
    "ITA": ("Italien", "Provinz oder Metropolitanstadt"), "KAZ": ("Kasachstan", "Audan"),
    "XKX": ("Kosovo", "Gemeinde"), "LIE": ("Liechtenstein", "Gemeinde"),
    "LTU": ("Litauen", "Selbstverwaltungsgemeinde"), "LUX": ("Luxemburg", "Kanton"),
    "LVA": ("Lettland", "Novads oder Stadt"), "MCO": ("Monaco", "Stadtbezirk"),
    "MDA": ("Moldau", "Rajon"), "MKD": ("Nordmazedonien", "Opština"),
    "MLT": ("Malta", "Local Council"), "MNE": ("Montenegro", "Opština"),
    "NLD": ("Niederlande", "Gemeente"), "NOR": ("Norwegen", "Kommune"),
    "POL": ("Polen", "Powiat oder kreisfreie Stadt"), "PRT": ("Portugal", "Município"),
    "ROU": ("Rumänien", "Județ"), "RUS": ("Russland", "Rajon oder Stadtbezirk"),
    "SMR": ("San Marino", "Castello"), "SRB": ("Serbien", "Okrug"),
    "SVK": ("Slowakei", "Okres"), "SVN": ("Slowenien", "Občina"),
    "SWE": ("Schweden", "Kommun"), "TUR": ("Türkei", "İlçe"),
    "UKR": ("Ukraine", "Rajon"),
}

def compact(value):
    return json.dumps(value, ensure_ascii=False, separators=(",", ":"), allow_nan=False).encode("utf-8")

def read(path):
    return json.loads(path.read_bytes())

def polygon_coordinates(geometry):
    if geometry["type"] == "Polygon":
        return [geometry["coordinates"]]
    if geometry["type"] == "MultiPolygon":
        return geometry["coordinates"]
    if geometry["type"] == "GeometryCollection":
        return [p for g in geometry["geometries"] for p in polygon_coordinates(g)]
    return []

def rounded_geometry(geometry):
    polygons = []
    for polygon in polygon_coordinates(geometry):
        rings = []
        for ring in polygon:
            vertices = []
            for x, y, *_ in ring:
                vertex = [round(x, 5), round(y, 5)]
                if not vertices or vertex != vertices[-1]:
                    vertices.append(vertex)
            if vertices and vertices[0] != vertices[-1]:
                vertices.append(vertices[0])
            if len(vertices) >= 4:
                rings.append(vertices)
            elif not rings:
                break
        if rings:
            polygons.append(rings)
    if not polygons:
        raise ValueError("Geometry has no polygon rings after rounding")
    return {"type": "MultiPolygon", "coordinates": polygons}

def combined_bbox(boxes):
    west = min(b[0] for b in boxes)
    east = max(b[2] for b in boxes)
    if east - west > 180 and all(abs(b[0]) > 120 and abs(b[2]) > 120 for b in boxes):
        western = [b[0] for b in boxes if b[0] > 0]
        eastern = [b[2] for b in boxes if b[2] < 0]
        if western and eastern:
            west, east = min(western), max(eastern)
    return [west, min(b[1] for b in boxes), east, max(b[3] for b in boxes)]

def area_bbox(geometry):
    boxes = []
    for polygon in polygon_coordinates(geometry):
        xs, ys = zip(*polygon[0])
        boxes.append([min(xs), min(ys), max(xs), max(ys)])
    return combined_bbox(boxes)

def center_of(bounds):
    west, south, east, north = bounds
    lon = (west + east + (360 if east < west else 0)) / 2
    return ((lon + 180) % 360 - 180, (south + north) / 2)

def named_files(records):
    longitude = [row["center"][0] for row in records]
    latitude = [row["center"][1] for row in records]
    spread = [max(longitude) - min(longitude), max(latitude) - min(latitude)]
    # Keep geographically dispersed files small enough to load by viewport.
    if len(records) > 1 and (sum(len(row["payload"]) for row in records) > TARGET_PACK_BYTES
                              or len(records) > 100 or max(spread) > 18):
        axis = 0 if spread[0] * 0.65 > spread[1] else 1
        ordered = sorted(records, key=lambda row: row["center"][axis])
        middle = len(ordered) // 2
        yield from named_files(ordered[:middle])
        yield from named_files(ordered[middle:])
    else:
        yield records

def remove_foreign_claim(geometry, masks):
    bounds = area_bbox(geometry)
    if bounds[2] < bounds[0]:
        return geometry
    for mask in masks:
        if not box(*bounds).intersects(box(*mask.bounds)):
            continue
        polygon = make_valid(shape(geometry))
        if polygon.area and polygon.intersection(mask).area / polygon.area > 0.03:
            remaining = mapping(polygon.difference(mask))
            if not polygon_coordinates(remaining):
                return None
            geometry = remaining
    return geometry

def build(source_root, pilot, kosovo_file, public, config):
    version = public / "v2"
    version.mkdir(parents=True, exist_ok=True)
    shutil.copytree(pilot / "v1", public / "v1", dirs_exist_ok=True)
    (public / "_headers").write_text("/*\n  Access-Control-Allow-Origin: *\n", encoding="utf-8")
    old_meta = {row["country"]: row for row in read(pilot / "v1" / "manifest.json")["datasets"]}
    sources = read(source_root / "selection.json")
    assert set(sources) == set(COUNTRIES) - {"UKR"}
    hdx = read(source_root / "ukr-hdx.json")["result"]
    with zipfile.ZipFile(source_root / "UKR.zip") as archive:
        ukraine = json.loads(archive.read("ukr_admin2.geojson"))
        border = json.loads(archive.read("ukr_admin0.geojson"))
    ukraine_mask = union_all([make_valid(shape(f["geometry"])) for f in border["features"]])
    kosovo_mask = union_all([make_valid(shape(f["geometry"])) for f in read(kosovo_file)["features"]])
    index = {}
    manifest = {}
    for iso, (country, subdivision) in sorted({**COUNTRIES, "DEU": ("Deutschland", "Kreis"), "FRA": ("Frankreich", "Département")}.items()):
        paths = {}
        entries = []
        if iso in old_meta:
            meta = old_meta[iso]
            filename = "../v1/" + meta["geojson"]
            source = read(pilot / "v1" / meta["geojson"])
            groups = collections.defaultdict(list)
            for feature in source["features"]:
                props = feature["properties"]
                groups[props["name"]].append(props["sourceId"])
            bounds = [5.8, 47.2, 15.2, 55.2] if iso == "DEU" else [-5.3, 41.2, 8.4, 51.2]
            paths[filename] = bounds
            entries = [[name, ids, filename] for name, ids in groups.items()]
            level = "ADM3" if iso == "DEU" else "ADM2"
            manifest[iso] = {**meta, "name": country, "subdivision": subdivision,
                             "featureCount": len(entries), "sourceObjectCount": meta["featureCount"], "files": [filename]}
        else:
            if iso == "UKR":
                level = "ADM2"
                source = ukraine
                meta = {
                    "source": "OCHA Ukraine / State Scientific Production Enterprise Kartographia",
                    "sourceUrl": "https://data.humdata.org/dataset/cod-ab-ukr",
                    "license": hdx["license_title"], "licenseUrl": hdx["license_url"],
                    "snapshotYear": 2026,
                    "geometrySourceUrl": next(r["url"] for r in hdx["resources"] if r["name"] == "ukr_admin_boundaries.geojson.zip"),
                }
            else:
                row = sources[iso]
                level = row["boundaryType"]
                source = read(source_root / f"{iso}.geojson")
                meta = {
                    "source": row["boundarySource"], "sourceUrl": row["boundarySourceURL"],
                    "license": row["boundaryLicense"], "licenseUrl": row["licenseSource"],
                    "snapshotYear": row["boundaryYearRepresented"], "boundaryId": row["boundaryID"],
                    "geometrySourceUrl": row["simplifiedGeometryGeoJSON"],
                }
            assert meta["license"] and meta["licenseUrl"]
            masks = [ukraine_mask] if iso == "RUS" else [kosovo_mask] if iso == "SRB" else []
            records = []
            seen = set()
            adjusted = 0
            for feature in source["features"]:
                props = feature["properties"]
                if iso == "UKR":
                    identifier, name = props["adm2_pcode"], props["adm2_name"]
                    aliases = [alias for alias in (props.get("adm2_name1"), props.get("adm2_srcid")) if alias]
                else:
                    identifier, name = props["shapeID"], props["shapeName"]
                    aliases = []
                assert identifier and identifier not in seen and name, (iso, identifier, name)
                seen.add(identifier)
                original = feature["geometry"]
                geometry = remove_foreign_claim(original, masks) if masks else original
                if geometry is not original:
                    adjusted += 1
                if geometry is None:
                    continue
                geometry = rounded_geometry(geometry)
                bounds = area_bbox(geometry)
                properties = {"sourceId": identifier, "name": name, "validFrom": None}
                if iso == "UKR":
                    properties.update({"officialCode": props.get("adm2_srcid"), "sourceVersionDate": props.get("valid_from")})
                payload = compact({"type": "Feature", "properties": properties, "geometry": geometry})
                records.append({"id": identifier, "name": name, "aliases": aliases, "bbox": bounds,
                                "center": center_of(bounds), "payload": payload})
            name_counts = collections.Counter(row["name"] for row in records)
            for number, group in enumerate(named_files(records), start=1):
                filename = f"{iso.lower()}-{number:02}.geojson"
                blob = b'{"type":"FeatureCollection","features":[' + b",".join(row["payload"] for row in group) + b"]}"
                assert len(blob) < MAX_ASSET_BYTES, (filename, len(blob))
                (version / filename).write_bytes(blob)
                paths[filename] = combined_bbox([row["bbox"] for row in group])
                for row in group:
                    aliases = row["aliases"]
                    place = ""
                    if name_counts[row["name"]] > 1:
                        lon, lat = row["center"]
                        place = f"{abs(lat):.2f}°{'N' if lat >= 0 else 'S'} / {abs(lon):.2f}°{'E' if lon >= 0 else 'W'}"
                    entries.append([row["name"], [row["id"]], filename, aliases, place] if aliases or place else
                                   [row["name"], [row["id"]], filename])
            manifest[iso] = {**meta, "name": country, "subdivision": subdivision, "level": level,
                             "featureCount": len(records), "sourceObjectCount": len(source["features"]),
                             "boundaryAdjustments": adjusted, "files": list(paths)}
        index[iso] = {"level": level, "country": country, "subdivision": subdivision, "parts": paths, "entries": entries}
        print(iso, level, len(entries), len(paths), manifest[iso]["snapshotYear"])
    manifest_document = {"datasets": manifest, "excluded": {"VAT": "No comparable subnational tier"}}
    (version / "manifest.json").write_bytes(compact(manifest_document))
    rows = []
    for item in manifest.values():
        reference = html.escape(item["sourceUrl"], quote=True)
        license_url = html.escape(item["licenseUrl"], quote=True)
        attribution = html.escape(item["source"])
        license_name = html.escape(item["license"])
        title = html.escape(f'{item["name"]} – {item["subdivision"]}')
        osm = ' · © <a href="https://www.openstreetmap.org/copyright">OpenStreetMap-Mitwirkende</a>' if "OpenStreetMap" in item["source"] else ""
        rows.append(f'<li><strong>{title}</strong>, Stand {html.escape(str(item["snapshotYear"]))}, '
                    f'<a href="{reference}">{attribution}</a> · <a href="{license_url}">{license_name}</a>{osm}</li>')
    (version / "quellen.html").write_text(
        '<!doctype html><html lang="de"><meta charset="utf-8"><title>Globus – Quellen zu Verwaltungsgrenzen</title>'
        '<h1>Quellen zu Verwaltungsgrenzen</h1><p>Aufbereitet für Globus aus geoBoundaries und für die Ukraine aus OCHA HDX. '
        'Die Geometrien wurden für die Webkarte gerundet und in Dateien aufgeteilt. Die Quellen verwenden unterschiedliche '
        'Stichtage. Die Grenzverläufe in den Daten werden mit den Quellen geographisch verortet. Vatikanstadt hat keine vergleichbare Verwaltungsebene.</p>'
        '<p><a href="https://www.geoboundaries.org/">geoBoundaries</a> · '
        '<a href="https://www.openstreetmap.org/copyright">© OpenStreetMap-Mitwirkende, ODbL</a> · '
        '<a href="manifest.json">Maschinenlesbarer Quellenkatalog</a></p><ul>' + "".join(rows) + "</ul></html>", encoding="utf-8")
    config.write_bytes(b"// Administrative names, bounding boxes and file references; no geometries.\nwindow.EarthMapEuropePilotIndex = "
                       + compact(index) + b";\n")
    files = [p for p in public.rglob("*") if p.is_file()]
    assert len(files) <= 20000 and all(p.stat().st_size <= MAX_ASSET_BYTES for p in files)
    print("Countries:", len(index), "Units:", sum(len(x["entries"]) for x in index.values()),
          "Files:", len(files), "Total bytes:", sum(p.stat().st_size for p in files),
          "Largest asset:", max(p.stat().st_size for p in files), "Index bytes:", config.stat().st_size)

if __name__ == "__main__":
    parser = argparse.ArgumentParser(description="Prepare an offline source snapshot for the free static Globus data site.")
    for argument in ("source_root", "pilot", "kosovo_file", "public", "config"):
        parser.add_argument(argument, type=Path)
    args = parser.parse_args()
    build(args.source_root, args.pilot, args.kosovo_file, args.public, args.config)
