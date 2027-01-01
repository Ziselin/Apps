"""Export the public GearBox reference from the same indices used by Globus."""
import argparse
import csv
import json
import re
from collections import Counter, defaultdict
from datetime import date, timedelta
from pathlib import Path
from urllib.parse import urljoin

COUNTRIES = set(
    "AUT BEL BGR HRV CYP CZE DNK EST FIN FRA DEU GRC HUN IRL ITA LVA LTU LUX MLT NLD POL PRT ROU SVK SVN ESP SWE".split()
)
BASE = "https://ziselin.com/globus/gearbox/"
GEOMETRY_BASE = "https://ziselin-globus-grenzen.pages.dev/v2/"
MUNICIPALITIES = "../../assets/geo-archive/datasets/gearbox-eu-adm2-municipality-links.csv"
HEADERS = (
    "boundary_key", "boundary_label", "iso3", "country", "territory_type", "source_level",
    "official_code", "official_code_system", "official_edition", "official_source_url",
    "boundary_as_of", "boundary_valid_from", "boundary_valid_until", "boundary_confirmed_through",
    "validity_status", "validity_source_url", "source_version", "source_url",
    "code_status", "nuts_code", "nuts_level", "nuts_edition"
)


def read(path):
    return json.loads(path.read_text(encoding="utf-8-sig"))


def boundary_label(iso, name, category, country, location):
    parts = name.split(", ")
    if iso == "DEU":
        return f"{parts[0]} ({parts[1] if len(parts) > 1 and parts[1] else 'Kreisgebiet'})"
    if iso == "FRA":
        return f"Département {parts[0]}"
    qualifier = " · ".join(filter(None, (category, country, location)))
    return f"{name.replace(',', ' –')} ({qualifier})"


def reference_rows(iso, dataset, official, historic, bindings):
    seen = set()
    extra_entries = dataset.get("statisticalOnlyEntries", [])
    all_entries = dataset["entries"] + extra_entries
    entries = {entry[1][0]: entry for entry in all_entries}
    statistical_only = {entry[1][0] for entry in extra_entries}
    if len(entries) != len(all_entries):
        raise ValueError(f"{iso}: duplicate source identifier")
    groups = {first: other for first, *other in dataset.get("statisticalGroups", [])}
    joined = {member for other in groups.values() for member in other}
    for ident, (name, _, filename, *extra) in entries.items():
        if ident in joined:
            continue
        aliases = extra[0] if extra else []
        code = aliases[0] if ident not in statistical_only and iso == "DEU" and aliases and re.fullmatch(r"[0-9]{5}", aliases[0]) else ""
        key = f"globus:eu-adm2:{iso}:{code or ident}"
        assert key not in seen, key
        seen.add(key)
        filenames = list(dict.fromkeys([filename, *(entries[member][2] for member in groups.get(ident, []))]))
        source_version = "|".join(filenames)
        bindings[key] = [[entries[member][2], entries[member][1]] for member in [ident, *groups.get(ident, [])]]
        edition = "2026-01-01" if code else ""
        system = "BKG SKZ" if code else ""
        source = "https://gdz.bkg.bund.de/" if code else ""
        if match := official.get(key):
            code, system, edition, source, expected_version = match
            assert expected_version == source_version, key
        row = dict(
            boundary_key=key,
            boundary_label=name if ident in statistical_only else boundary_label(
                iso, name, dataset["subdivision"], dataset["country"], extra[1] if len(extra) > 1 else ""),
            iso3=iso, country=dataset["country"], territory_type=dataset["subdivision"], source_level=dataset["level"],
            official_code=code, official_code_system=system, official_edition=edition, official_source_url=source,
            boundary_as_of="2026-01-01" if filename == "../v3/deu-bkg-2026.geojson" else "",
            source_version=source_version, source_url=" | ".join(urljoin(GEOMETRY_BASE, part) for part in filenames),
            code_status="confirmed" if code else "unverified",
        )
        if nuts := re.fullmatch(r"NUTS ([123])", system):
            row.update(nuts_code=code, nuts_level=nuts[1], nuts_edition=edition)
        historical_versions = historic.get(key, [])
        row["validity_status"] = "snapshot_only" if row["boundary_as_of"] else "unknown"
        base_versions = [version for version in historical_versions if version.get("confirmed_through")
                         and version["confirmed_through"] == row["boundary_as_of"]
                         and version["official_code"] == code]
        if len(base_versions) > 1:
            raise ValueError(f"{key}: overlapping base versions")
        if base_versions:
            version, = base_versions
            row.update(boundary_valid_from=version["valid_from"],
                       boundary_confirmed_through=version["confirmed_through"],
                       validity_status="confirmed_through", validity_source_url=version["source_url"])
        if not base_versions and not row["boundary_as_of"] and code:
            snapshots = [version for version in historical_versions if version.get("snapshot")
                         and (version["official_code"], version["official_code_system"], version["official_edition"],
                              version["source_version"]) == (code, system, edition, source_version)]
            if snapshots:
                snapshot = min(snapshots, key=lambda version: version["snapshot"])
                row.update(boundary_as_of=snapshot["snapshot"], validity_status="snapshot_only",
                           validity_source_url=snapshot["source_url"])
                base_versions.append(snapshot)
        if code or not historical_versions:
            yield row
        for version in historical_versions:
            if version in base_versions:
                continue
            assert version["source_version"] == source_version, key
            if version.get("snapshot"):
                same_system = version["official_code_system"] == system and version["official_edition"] == edition
                yield {**row, **{field: version[field] for field in ("official_code", "official_code_system", "official_edition")},
                       "code_status": "historical", "boundary_as_of": version["snapshot"],
                       "boundary_valid_from": "", "boundary_valid_until": "", "boundary_confirmed_through": "",
                       "validity_status": "snapshot_only", "validity_source_url": version["source_url"],
                       "nuts_code": version["official_code"] if same_system and row.get("nuts_level") else "",
                       "nuts_level": row.get("nuts_level", "") if same_system else "",
                       "nuts_edition": row.get("nuts_edition", "") if same_system else ""}
                continue
            yield {**row, **{field: version[field] for field in ("official_code", "official_code_system", "official_edition")},
                   "official_source_url": version["source_url"], "boundary_as_of": version["valid_from"],
                   "boundary_valid_from": version["valid_from"], "boundary_valid_until": version["valid_until"],
                   "boundary_confirmed_through": version.get("confirmed_through", ""),
                   "validity_status": "closed_interval" if version["valid_until"] else "confirmed_through",
                   "validity_source_url": version["source_url"],
                   "code_status": "historical", "nuts_code": "", "nuts_level": "", "nuts_edition": ""}


def write_csv(path, rows):
    with path.open("w", encoding="utf-8-sig", newline="") as file:
        writer = csv.DictWriter(file, HEADERS, delimiter=";", lineterminator="\n")
        writer.writeheader()
        writer.writerows(rows)


def validate_registry(rows, bindings, ledger):
    """Existing keys keep the exact versioned parts that already resolve them."""
    for key, bound_parts in ledger.get("bindings", {}).items():
        if bindings.get(key) != bound_parts:
            raise ValueError(f"{key}: published binding was removed or repointed. Append a new key and versioned source.")
    periods = defaultdict(list)
    aliases = {}
    evidence = {}
    for row in rows:
        first = row.get("boundary_valid_from") or row["boundary_as_of"]
        if not row["official_code"]:
            continue
        identity = row["iso3"], row["official_code_system"], row["official_code"]
        if row["code_status"] == "confirmed":
            alias = "|".join((*identity, row["official_edition"]))
            if alias in aliases:
                raise ValueError(f"{alias}: ambiguous undated import")
            aliases[alias] = row["boundary_key"]
        if not first:
            continue
        start = date.fromisoformat(first)
        end = row.get("boundary_valid_until")
        through = row.get("boundary_confirmed_through")
        if end:
            last = date.fromisoformat(end) - timedelta(days=1)
        else:
            last = date.fromisoformat(through or row["boundary_as_of"])
        if last < start or any(start <= prior_end and prior_start <= last
                               for prior_start, prior_end in periods[identity]):
            raise ValueError(f"{identity}: invalid or overlapping confirmed intervals")
        periods[identity].append((start, last))
        key = "|".join((row["boundary_key"], *identity, row["official_edition"], first))
        evidence[key] = [last.isoformat(), end or ""]
    for alias, key in ledger.get("official_aliases", {}).items():
        if aliases.get(alias) != key:
            raise ValueError(f"{alias}: existing import alias was removed or repointed")
    for key, (last, end) in ledger.get("temporal_coverage", {}).items():
        coverage = evidence.get(key)
        if not coverage or coverage[0] < last or (end and coverage[1] != end):
            raise ValueError(f"{key}: existing temporal coverage was removed or shortened")
    return dict(bindings=bindings, official_aliases=aliases, temporal_coverage=evidence)


def build(root):
    official_path = root / "assets" / "geo-archive" / "datasets"
    raw_index = (root / "globus/config/europe-pilot-index.js").read_text(encoding="utf-8-sig")
    index = json.loads(raw_index.split("=", 1)[1].strip().rstrip(";"))
    official = read(official_path / "gearbox-eu-adm2-statistical-keys.json")
    historic = defaultdict(list)
    for version in read(official_path / "gearbox-eu-adm2-historical-versions.json"):
        historic[version["boundary_key"]].append(version)
    destination = root / "globus" / "gearbox"
    country_dir = destination / "countries"
    country_dir.mkdir(parents=True, exist_ok=True)
    all_rows = []
    countries = []
    bindings = {}
    ledger_path = root / "globus/config/gearbox-boundary-bindings.json"
    ledger = read(ledger_path) if ledger_path.exists() else {}
    per_country = {}
    for iso in sorted(COUNTRIES):
        dataset = index[iso]
        rows = list(reference_rows(iso, dataset, official, historic, bindings))
        all_rows.extend(rows)
        path = f"countries/{iso}.csv"
        per_country[path] = rows
        systems = Counter((row["official_code_system"], row["official_edition"]) for row in rows if row["official_code"])
        countries.append(dict(
            iso3=iso, country=dataset["country"], territory_type=dataset["subdivision"], source_level=dataset["level"],
            catalog_rows=len(rows), unverified_rows=sum(row["code_status"] == "unverified" for row in rows),
            systems=[dict(system=system, edition=edition, rows=count) for (system, edition), count in sorted(systems.items())],
            validity=dict(sorted(Counter(row["validity_status"] for row in rows).items())),
            csv=path,
        ))
    assert (official.keys() | historic.keys()) <= {row["boundary_key"] for row in all_rows}
    next_ledger = validate_registry(all_rows, bindings, ledger)
    ledger_path.write_text(json.dumps(next_ledger, ensure_ascii=False, sort_keys=True, separators=(",", ":")) + "\n",
                           encoding="utf-8")
    for path, rows in per_country.items():
        write_csv(destination / path, rows)
    write_csv(destination / "gebiete.csv", all_rows)
    manifest = dict(
        schema="globus-gearbox-geography-v1", documentation="./", boundary_catalog="gebiete.csv",
        municipality_links=urljoin(BASE, MUNICIPALITIES),
        csv_format=dict(delimiter=";", encoding="UTF-8 with BOM"),
        join=dict(
            globus_key=["boundary_key", "source_version"],
            official_key=["iso3", "official_code_system", "official_edition", "official_code"],
            nuts_key=["iso3", "nuts_level", "nuts_edition", "nuts_code"],
            reference_date_field="boundary_as_of", reporting_period_field="valid_at",
            valid_from_inclusive=True, valid_until_inclusive=False, confirmed_through_inclusive=True,
        ),
        coverage=dict(countries=len(countries), catalog_rows=len(all_rows),
                      unverified_rows=sum(row["code_status"] == "unverified" for row in all_rows),
                      validity=dict(sorted(Counter(row["validity_status"] for row in all_rows).items()))),
        countries=countries,
    )
    (destination / "catalog.json").write_text(json.dumps(manifest, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("repo", type=Path)
    build(parser.parse_args().repo)
