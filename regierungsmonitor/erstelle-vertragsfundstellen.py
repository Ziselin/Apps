"""Erzeugt die Markierungen aus dem Zielregister und der hinterlegten PDF-Fassung.

Aufruf mit installiertem pdfplumber: python regierungsmonitor/erstelle-vertragsfundstellen.py
Für die Regierungserklärung Sachsen-Anhalt zusätzlich --regierungserklaerung angeben.
"""

import hashlib
import json
import re
import sys
import unicodedata
from collections import defaultdict
from pathlib import Path

import pdfplumber


ROOT = Path(__file__).resolve().parent
PDF = ROOT / "koalitionsvertrag-mv-2026-2031.pdf"
ST_SPEECH = ROOT / "st26" / "regierungserklaerung-2026-12-15.pdf"


def normalize(text):
    return "".join(char for char in unicodedata.normalize("NFKC", text).casefold() if char.isalnum())


def pages_of(reference):
    numbers = [int(value) for value in re.findall(r"\d+", reference)]
    return range(numbers[0], numbers[-1] + 1)


def page_words(page):
    return [
        (page.page_number, word)
        for word in page.extract_words()
        if 52 < word["top"] < page.height - 44
    ]


def combine_rectangles(rectangles):
    merged = []
    for box in sorted(rectangles, key=lambda value: (value[1], value[0])):
        prior = merged[-1] if merged else None
        if prior and box[1] == prior[1] and box[0] <= prior[2]:
            prior[2] = max(prior[2], box[2])
            prior[3] = max(prior[3], box[3])
        else:
            merged.append(box)
    return merged


def mark_passage(words, phrase, page_sizes):
    # Suche über Zeilenumbrüche und Silbentrennung hinweg, im angegebenen Seitenbereich.
    indexed_words = []
    parts = []
    for pair in words:
        part = normalize(pair[1]["text"])
        parts.append(part)
        indexed_words.extend([pair] * len(part))
    body = "".join(parts)
    pattern = normalize(phrase)
    if not pattern:
        return None
    start = body.find(pattern)
    if start == -1 or body.find(pattern, start + 1) != -1:
        return None

    matches = indexed_words[start : start + len(pattern)]
    lines = defaultdict(list)
    for page, word in matches:
        lines[page, round(word["top"], 1)].append(word)
    rectangles = defaultdict(list)
    for (page, _), line in lines.items():
        width, height = page_sizes[page]
        box = (
            min(word["x0"] for word in line) / width,
            min(word["top"] for word in line) / height,
            max(word["x1"] for word in line) / width,
            max(word["bottom"] for word in line) / height,
        )
        rectangles[page].append([round(value, 5) for value in box])
    return dict(rectangles)


def main():
    verified = json.loads((ROOT / "vertragswortlaut.json").read_text(encoding="utf-8"))
    entries = [
        json.loads(line.strip().rstrip(","))
        for line in (ROOT / "zielregister.js").read_text(encoding="utf-8").splitlines()
        if line.startswith('  ["MV26-')
    ]
    requested = sorted({page for *_, references, _, _ in entries for ref in references for page in pages_of(ref)})
    with pdfplumber.open(PDF) as pdf:
        book, sizes = {}, {}
        for number in requested:
            page = pdf.pages[number - 1]
            book[number] = page_words(page)
            sizes[number] = page.width, page.height
            page.close()

    markings = {}
    missing = []
    for item_id, _, _, promise, _, _, _, references, _, _ in entries:
        rectangles = defaultdict(list)
        for reference in dict.fromkeys(references):
            words = [word for number in pages_of(reference) for word in book[number]]
            quotes = verified.get(item_id, {}).get(reference, promise)
            if isinstance(quotes, str):
                quotes = [quotes]
            for quote in quotes:
                match = mark_passage(words, quote, sizes)
                if not match:
                    missing.append(f"{item_id} S. {reference}: {quote}")
                    continue
                for number, boxes in match.items():
                    rectangles[number].extend(boxes)
        markings[item_id] = {page: combine_rectangles(boxes) for page, boxes in sorted(rectangles.items())}

    if missing:
        raise SystemExit("Vertragsstellen fehlen oder sind nicht eindeutig:\n" + "\n".join(missing))

    lines = ",\n".join(f"  {json.dumps(key)}: {json.dumps(value, separators=(',', ':'))}" for key, value in markings.items())
    digest = hashlib.sha256(PDF.read_bytes()).hexdigest()
    (ROOT / "vertragsfundstellen.js").write_text(
        f"// Erzeugt mit erstelle-vertragsfundstellen.py. PDF-SHA256: {digest}\n"
        f"const contractHighlights = {{\n{lines}\n}};\n",
        encoding="utf-8",
        newline="\n",
    )
    print(f"{len(markings)} von {len(entries)} Einträgen mit Markierung")


def mark_st_speech():
    passages = {
        "ST26-02-014": (4, "Einführung einer flächendeckenden Arbeitspflicht für Asylbewerber"),
        "ST26-02-030": (5, "Über alle Ressorts hinweg sollen Maßnahmen entwickelt werden, um Fehlanreize für illegale Migration abzuschaffen, bestehende Möglichkeiten konsequent auszuschöpfen und die Rückführung vollziehbar ausreisepflichtiger Personen zu beschleunigen."),
        "ST26-02-035": (5, "Wir werden unverzüglich eine Koordinierungsstelle für Remigration in der Staatskanzlei einrichten."),
        "ST26-02-044": (5, "Wir werden unverzüglich eine Koordinierungsstelle für Remigration in der Staatskanzlei einrichten. Über alle Ressorts hinweg sollen Maßnahmen entwickelt werden, um Fehlanreize für illegale Migration abzuschaffen, bestehende Möglichkeiten konsequent auszuschöpfen und die Rückführung vollziehbar ausreisepflichtiger Personen zu beschleunigen."),
        "ST26-03-011": (6, "Ideologische Einflüsse wie Gendersprache werden wir im Verwaltungshandeln unterbinden, damit wir uns wieder aufs Wesentliche konzentrieren können."),
        "ST26-04-008": (6, "Wir werden deshalb die Lehrpläne überprüfen und können uns bereits zum kommenden Schuljahr erste Korrekturen vorstellen."),
        "ST26-04-023": (7, "Dazu gehört auch, dass wir unsere Lehrer stärken, ihnen den Rücken freihalten und sie von unnötiger Bürokratie entlasten."),
        "ST26-07-013": (4, "Ergänzend prüft unser Justizminister die Möglichkeiten eines entsprechenden Aufarbeitungsgesetzes."),
        "ST26-07-016": (4, "Ergänzend prüft unser Justizminister die Möglichkeiten eines entsprechenden Aufarbeitungsgesetzes."),
        "ST26-09-008": (4, "einem Zuschuss zum Führerschein für Auszubildende"),
        "ST26-09-015": (5, "Die Einrichtung einer speziellen Stabsstelle für Großansiedlungen in der Staatskanzlei wurde bereits angestoßen. Wir werden damit eine zentrale Anlaufstelle schaffen, die Ansiedlungsvorhaben ressortübergreifend koordiniert, Entscheidungswege verkürzt und Unternehmen dabei unterstützt, möglichst schnell und unbürokratisch bei uns Fuß zu fassen."),
        "ST26-14-002": (3, "Dort wurde unter anderem der neue Ressortzuschnitt beschlossen, mit dem wir ein Ministerium vollständig einsparen."),
        "ST26-14-006": (6, "Wir werden die ersten Bereiche aus dem Landesverwaltungsamt herauslösen und gemeinsam mit den Kommunen neu strukturieren."),
        "ST26-14-015": (6, "Wir werden die ersten Bereiche aus dem Landesverwaltungsamt herauslösen und gemeinsam mit den Kommunen neu strukturieren."),
        "ST26-15-003": (4, "die eingeleiteten Schritte zur Beendigung des Medienstaatsvertrages"),
        "ST26-16-004": (6, "Der Bereich Restrukturierung im Finanzministerium arbeitet auf, was falsch lief, was wir besser machen können und welche Fehler wir in Zukunft vermeiden müssen."),
        "ST26-17-005": (7, "Ich möchte eine flächendeckende Grundversorgung im ganzen Land und dazu braucht man nicht immer gleich ein ganzes Krankenhaus. Schnelle Hilfe vor Ort, aber spezialisierte Zentralisierung, das ist der Schlüssel für eine gute medizinische Versorgung."),
        "ST26-17-010": (7, "In diesem Zusammenhang planen wir circa 20 % mehr Studienplätze in der Human- und auch Zahnmedizin, was wir bestmöglich mit dem Doppelhaushalt 2028/2029 schon umsetzen können."),
        "ST26-17-011": (7, "In Kombination mit einer höheren Landarztquote von bestenfalls 30% wollen wir uns auf die Herausforderungen der kommenden Jahrzehnte vorbereiten."),
        "ST26-17-017": (4, "der Einsetzung eines Corona-Untersuchungsausschusses"),
        "ST26-17-018": (7, "In diesem Zusammenhang planen wir circa 20 % mehr Studienplätze in der Human- und auch Zahnmedizin, was wir bestmöglich mit dem Doppelhaushalt 2028/2029 schon umsetzen können."),
        "ST26-17-019": (7, "In Kombination mit einer höheren Landarztquote von bestenfalls 30% wollen wir uns auf die Herausforderungen der kommenden Jahrzehnte vorbereiten."),
    }
    markings = {}
    with pdfplumber.open(ST_SPEECH) as pdf:
        page_count = len(pdf.pages)
        sizes = {page.page_number: (page.width, page.height) for page in pdf.pages}
        words = {page.page_number: page_words(page) for page in pdf.pages}
        for item, (page, phrase) in passages.items():
            marks = mark_passage(words[page], phrase, sizes)
            if not marks:
                raise SystemExit(f"{item}: Fundstelle auf Seite {page} fehlt oder ist nicht eindeutig.")
            markings[item] = marks

    digest = hashlib.sha256(ST_SPEECH.read_bytes()).hexdigest()
    lines = ",\n".join(f"  {json.dumps(key)}: {json.dumps(value, separators=(',', ':'))}" for key, value in markings.items())
    ST_SPEECH.with_name("regierungserklaerung-fundstellen.js").write_text(
        f"// PDF-SHA256: {digest}\n"
        f"const stSpeechPageCount = {page_count};\n"
        f"const stSpeechHighlights = {{\n{lines}\n}};\n",
        encoding="utf-8",
        newline="\n",
    )


if __name__ == "__main__":
    if sys.argv[1:] == ["--regierungserklaerung"]:
        mark_st_speech()
    else:
        main()
