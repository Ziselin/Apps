"""Erzeugt die Markierungen aus dem Zielregister und der hinterlegten PDF-Fassung.

Aufruf mit installiertem pdfplumber: python regierungsmonitor/erstelle-vertragsfundstellen.py
"""

import hashlib
import json
import re
import unicodedata
from collections import defaultdict
from pathlib import Path

import pdfplumber


ROOT = Path(__file__).resolve().parent
PDF = ROOT / "koalitionsvertrag-mv-2026-2031.pdf"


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


if __name__ == "__main__":
    main()
