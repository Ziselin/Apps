import {readFileSync, writeFileSync} from "node:fs";

// Aufruf: node import-zielregister.mjs <Zielregister.md>
const input = process.argv[2];
if (!input) throw new Error("Pfad zum Markdown-Zielregister fehlt.");

const chapters = [];
const chapterIndex = new Map();
const ids = new Set();
const entries = [];

for (const line of readFileSync(input, "utf8").split(/\r?\n/)) {
  if (!line.startsWith("| MV26-")) continue;
  const cells = line.trim().slice(1, -1).split(/(?<!\\)\|/).map(cell => cell.trim().replaceAll("\\|", "|"));
  const [id, chapter, section, promise, type, measurement, criterion, pages, references, , note] = cells;
  if (cells.length !== 11 || !/^MV26-\d{2}-(?:N)?\d{3}(?:-[A-Z])?$/.test(id) || ids.has(id) ||
      !chapter || !promise || !criterion || !pages || !/^[UZBPIEL]$/.test(type) || !/^M[0-4]$/.test(measurement)) {
    throw new Error(`Ungültiger oder doppelter Datensatz: ${id}`);
  }
  ids.add(id);
  if (!chapterIndex.has(chapter)) {
    chapterIndex.set(chapter, chapters.length);
    chapters.push(chapter);
  }
  const pageRanges = pages.split(/[;,]/).map(page => page.trim());
  if (pageRanges.some(page => !/^\d+(?:[–-]\d+)?$/.test(page))) {
    throw new Error(`Ungültige Vertragsfundstelle: ${id} (${pages})`);
  }
  entries.push([id, chapterIndex.get(chapter), section, promise, type, measurement, criterion, pageRanges, references, note]);
}

if (!entries.length) throw new Error("Keine Datensätze gefunden.");
const output = [
  "// Quelle: Regierungsmonitor MV 2026–2031, Zielregister V2.",
  "// Erzeugt mit import-zielregister.mjs; redaktionelle Texte stehen in vorhaben.js.",
  `const contractChapters = ${JSON.stringify(chapters, null, 2)};`,
  "const registerEntries = [",
  entries.map(entry => "  " + JSON.stringify(entry)).join(",\n"),
  "];\n"
].join("\n");

writeFileSync(new URL("./zielregister.js", import.meta.url), output, "utf8");
console.log(`${entries.length} Einträge aus ${chapters.length} Kapiteln übernommen.`);
