import {readFileSync} from "node:fs";
import {createHash} from "node:crypto";
import {createContext, runInContext} from "node:vm";

const read = file => readFileSync(new URL(file, import.meta.url), "utf8");
const page = read("mv26/index.html");
const scripts = [...page.matchAll(/<script\b[^>]*\bsrc="\.\.\/([^"/]+\.js)(?:\?[^"\n]*)?"/gu)]
  .map(([, file]) => file);
const monitor = scripts.indexOf("monitor.js");
if (monitor === -1) throw new Error("Der Einstieg monitor.js fehlt in index.html.");

// Die Datendateien stehen in derselben Reihenfolge wie beim Laden im Browser.
const context = createContext({});
for (const file of scripts.slice(0, monitor)) {
  runInContext(read(file), context, {filename: file, timeout: 5000});
}
const {items, reforms, contractChapters, chapterTexts, types, measurements, statuses, isCoreItem, publishedReviews,
  contractHighlights, pressCoverage, pressTypes} = runInContext(
  "({items: project.items, reforms: project.reforms ?? [], contractChapters, chapterTexts, types, measurements, statuses, isCoreItem, publishedReviews, contractHighlights, pressCoverage, pressTypes})", context
);
const stRegister = read("st26/zielregister.js");
const stGovernmentGoalsFile = "st26/regierungserklaerung-ziele.js";
const stGovernmentGoalsScript = read(stGovernmentGoalsFile);
runInContext(stRegister, context, {filename: "st26/zielregister.js"});
runInContext(read("st26/erklaertexte.js"), context, {filename: "st26/erklaertexte.js"});
runInContext(stGovernmentGoalsScript, context, {filename: stGovernmentGoalsFile});
const {stChapters, stGoalRows, stGoalMarks, stExplanations, stGovernmentGoals} = runInContext(
  "({stChapters, stGoalRows, stGoalMarks, stExplanations, stGovernmentGoals})", context
);

const errors = [];
const itemsById = new Map();
const assessed = new Set();
const isText = value => typeof value === "string" && value.trim().length > 0;
const isRecord = value => value && typeof value === "object" && !Array.isArray(value);
const publishableStatuses = new Set(Object.keys(statuses).filter(status => status !== "unchecked"));
let reviewCount = 0;
let sourceCount = 0;

function requireText(record, fields, label) {
  for (const field of fields) {
    if (!isText(record[field])) errors.push(`${label}: ${field} fehlt oder ist leer.`);
  }
}

function validDate(date) {
  if (typeof date !== "string" || !/^\d{4}-\d{2}-\d{2}$/u.test(date)) return false;
  const parsed = new Date(date);
  return Number.isFinite(parsed.getTime()) && parsed.toISOString().slice(0, 10) === date;
}

function checkSource(title, href, label) {
  sourceCount++;
  if (!isText(title)) errors.push(`${label}: Quellentitel fehlt.`);
  const url = isText(href) ? URL.parse(href) : null;
  const placeholder = url && /(^|\.)(?:example\.(?:com|org|net)|localhost|invalid|test)$/iu.test(url.hostname);
  if (!url || !/^https?:\/\//u.test(href) || /\s/u.test(href) || url.username || url.password || placeholder) {
    errors.push(`${label}: direkte HTTP(S)-Quellenadresse fehlt, ist ungültig oder ist ein Platzhalter.`);
  }
}

function checkSourceList(sources, label) {
  if (sources === undefined) return;
  if (!Array.isArray(sources)) {
    errors.push(`${label}: Quellen müssen als Liste eingetragen sein.`);
    return;
  }
  for (const [index, source] of sources.entries()) {
    const location = `${label}, Quelle ${index + 1}`;
    if (!Array.isArray(source) || source.length !== 2) {
      errors.push(`${location}: Titel und URL als Paar angeben.`);
      continue;
    }
    checkSource(...source, location);
  }
}

function checkFulfillment(review, label) {
  if (review.status === "fulfilledSoFar") {
    if (!isRecord(review.fulfillment)) {
      errors.push(`${label}: Bei „Bislang erfüllt“ fehlen der belegte Zeitraum und die nächste Prüfung.`);
      return;
    }
    requireText(review.fulfillment, ["period", "nextCheck"], label);
  } else if (review.fulfillment !== undefined) {
    errors.push(`${label}: Der belegte Erfüllungszeitraum gehört zum Status „Bislang erfüllt“.`);
  }
}

function checkChecklist(review, label) {
  const {checklist} = review;
  if (checklist === undefined) return;
  if (!review.status || !Array.isArray(checklist) || checklist.length < 2) {
    errors.push(`${label}: Eine Checkliste braucht eine Bewertung und mindestens zwei Prüfschritte.`);
    return;
  }
  const titles = new Set();
  for (const [index, step] of checklist.entries()) {
    const location = `${label}, Prüfschritt ${index + 1}`;
    if (!isRecord(step)) {
      errors.push(`${location}: Prüfschritt ist ungültig.`);
      continue;
    }
    requireText(step, ["title", "detail"], location);
    if (titles.has(step.title)) errors.push(`${location}: Doppelter Prüfschritt.`);
    titles.add(step.title);
    if (step.source !== undefined &&
        (!Number.isInteger(step.source) || step.source < 0 || step.source > (review.relatedSources?.length ?? 0))) {
      errors.push(`${location}: Der Beleg muss auf eine Quelle dieser Bewertung verweisen.`);
    }
  }
}

function checkInitiatives(initiativesContext, items, land) {
  const {termInitiatives, initiativeOrigins, initiativeTopics, initiativeResults} = runInContext(
    "({termInitiatives, initiativeOrigins, initiativeTopics, initiativeResults})", initiativesContext
  );
  const ids = new Set();
  for (const initiative of termInitiatives) {
    const label = `${land}, Initiative ${initiative.id}`;
    requireText(initiative, ["id", "title", "stage", "summary", "resultNote"], label);
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/u.test(initiative.id) || ids.has(initiative.id)) {
      errors.push(`${label}: ungültiger oder doppelter Direktlink.`);
    }
    ids.add(initiative.id);
    if (!validDate(initiative.date)) errors.push(`${label}: Verfahrensdatum fehlt oder ist ungültig.`);
    if (!Object.hasOwn(initiativeResults, initiative.result)) errors.push(`${label}: unbekanntes Ergebnis.`);
    for (const [field, values, names] of [["Ursprung", initiative.origins, initiativeOrigins], ["Themen", initiative.topics, initiativeTopics]]) {
      if (!Array.isArray(values) || !values.length || values.some(value => !Object.hasOwn(names, value)) ||
          new Set(values).size !== values.length) {
        errors.push(`${label}: ${field} fehlen oder sind ungültig.`);
      }
    }
    if (!Array.isArray(initiative.actors) || !initiative.actors.length || !initiative.actors.every(isText)) {
      errors.push(`${label}: Beteiligte fehlen oder sind ungültig.`);
    }
    if (initiative.relatedItem && !items.has(initiative.relatedItem)) errors.push(`${label}: verlinktes Vorhaben fehlt.`);
    if (!initiative.sources?.length) errors.push(`${label}: Quellen fehlen.`);
    checkSourceList(initiative.sources, label);
  }
  return termInitiatives.length;
}

for (const item of items) {
  const label = item.id || "Registereintrag ohne ID";
  requireText(item, ["id", "title", "promise", "explanation", "criterion"], label);
  if (isText(item.explanation) && item.explanation.trim() === item.title) {
    errors.push(`${label}: Der Erklärtext muss über den Kartentitel hinausgehen.`);
  }
  if (itemsById.has(item.id)) errors.push(`${label}: ID kommt mehrfach im Register vor.`);
  itemsById.set(item.id, item);
  if (!Object.hasOwn(types, item.type)) errors.push(`${label}: unbekannter Zusagetyp.`);
  if (!Object.hasOwn(measurements, item.measurement)) errors.push(`${label}: unbekannte Messbarkeitsstufe.`);
  if (!Array.isArray(item.pages) || item.pages.length === 0 ||
      !item.pages.every(ref => typeof ref === "string" && /^[1-9]\d*(?:[–-][1-9]\d*)?$/u.test(ref)) ||
      new Set(item.pages).size !== item.pages.length) {
    errors.push(`${label}: Vertragsfundstelle fehlt, ist ungültig oder kommt mehrfach vor.`);
  } else {
    const markedPages = Object.keys(contractHighlights[item.id] ?? {}).map(Number);
    for (const reference of item.pages) {
      const [from, to = from] = reference.match(/\d+/g).map(Number);
      if (!markedPages.some(number => number >= from && number <= to)) {
        errors.push(`${label}: Keine markierte Passage zur Vertragsfundstelle S. ${reference}.`);
      }
    }
  }
  checkSourceList(item.sources, `${label}, ergänzende Quellen der Karte`);
}

for (const id of Object.keys(chapterTexts)) {
  if (!itemsById.has(id)) errors.push(`${id}: Erklärtext ohne passenden Registereintrag.`);
}

const reformIds = new Set();
for (const reform of reforms) {
  const {id, chapter, type, reviewed, milestones, openQuestions, relatedIds} = reform;
  requireText(reform, ["id", "title", "explanation", "responsibility"], id);
  if (!/^MV26-R-[A-Z0-9]+(?:-[A-Z0-9]+)*$/u.test(id) || reformIds.has(id) || itemsById.has(id) ||
      type !== "R" || !Number.isInteger(chapter) || !contractChapters[chapter] || !validDate(reviewed)) {
    errors.push(`${id}: Ungültige Reform-ID, Zuordnung oder Prüfdatum.`);
  }
  reformIds.add(id);
  if (!Array.isArray(relatedIds) || relatedIds.length < 2 || new Set(relatedIds).size !== relatedIds.length ||
      relatedIds.some(ref => !itemsById.has(ref))) {
    errors.push(`${id}: Eine Reform braucht mindestens zwei eindeutig verknüpfte Vorhaben.`);
  }
  if (!Array.isArray(milestones) || !milestones.some(step => !step.planned) ||
      !Array.isArray(openQuestions) || !openQuestions.length) {
    errors.push(`${id}: Belegte Etappen oder offene Folgen fehlen.`);
    continue;
  }
  let latest = "";
  for (const step of milestones) {
    requireText(step, ["title", "text"], id);
    const date = /^\d{4}-\d{2}$/u.test(step.date) ? step.date + "-01" : step.date;
    if (!validDate(date) || date < latest || (!step.planned && date > reviewed)) {
      errors.push(`${id}: Etappe hat ein ungültiges oder falsch eingeordnetes Datum.`);
    }
    latest = date;
    checkSourceList([step.source], `${id}, Etappe ${step.title}`);
  }
  for (const question of openQuestions) requireText(question, ["title", "text"], id);
}

for (const [id, reviews] of Object.entries(publishedReviews)) {
  const item = itemsById.get(id);
  if (!item) errors.push(`${id}: veröffentlichte Prüfung ohne passenden Registereintrag.`);
  if (!Array.isArray(reviews) || reviews.length === 0) {
    errors.push(`${id}: Prüfungen müssen als nicht leere Liste eingetragen sein.`);
    continue;
  }
  let lastReviewed;
  for (const [index, review] of reviews.entries()) {
    reviewCount++;
    const label = `${id}, Prüfung ${index + 1}`;
    if (!isRecord(review)) {
      errors.push(`${label}: ungültiger Prüfeintrag.`);
      continue;
    }
    requireText(review, ["type", "text", "evidence"], label);
    const datesValid = validDate(review.date) && validDate(review.reviewed);
    if (!datesValid) errors.push(`${label}: Ereignis- und Prüfdatum müssen gültige Kalendertage im Format JJJJ-MM-TT sein.`);
    if (datesValid && review.date > review.reviewed) errors.push(`${label}: das Ereignis liegt nach dem Prüfdatum.`);
    if (validDate(review.reviewed)) {
      if (lastReviewed && review.reviewed < lastReviewed) errors.push(`${label}: Prüfdatum liegt vor dem vorherigen Eintrag.`);
      lastReviewed = review.reviewed;
    }
    checkSource(review.sourceTitle, review.url, `${label}, Hauptquelle`);
    checkSourceList(review.relatedSources, `${label}, ergänzende Belege`);
    checkChecklist(review, label);
    checkFulfillment(review, label);

    if (review.status === undefined) continue;
    if (!publishableStatuses.has(review.status) || item?.type === "L") {
      errors.push(`${label}: Status ist für diesen Eintrag ungültig.`);
      continue;
    }
    assessed.add(id);
    requireText(review, ["reason"], label);
    if (["noEvidence", "active", "partial"].includes(review.status)) requireText(review, ["open"], label);
  }
}

const coreItems = items.filter(isCoreItem);
for (const item of coreItems) {
  if (!assessed.has(item.id)) errors.push(`${item.id}: Umsetzungsbewertung für konkretes Vorhaben fehlt.`);
}

const pdf = readFileSync(new URL("koalitionsvertrag-mv-2026-2031.pdf", import.meta.url));
const validHighlightBoxes = boxes => Array.isArray(boxes) && boxes.length > 0 && boxes.every(box =>
  Array.isArray(box) && box.length === 4 && box.every(value => Number.isFinite(value) && value >= 0 && value <= 1) &&
  box[0] < box[2] && box[1] < box[3]);
const digest = createHash("sha256").update(pdf).digest("hex");
if (read("vertragsfundstellen.js").split(/\r?\n/, 1)[0] !==
    `// Erzeugt mit erstelle-vertragsfundstellen.py. PDF-SHA256: ${digest}`) {
  errors.push("Die Markierungen gehören zu einer anderen PDF-Fassung.");
}
for (const [id, pages] of Object.entries(contractHighlights)) {
  const item = itemsById.get(id);
  if (!item) {
    errors.push(`${id}: Markierung für einen unbekannten Registereintrag.`);
    continue;
  }
  const ranges = item.pages.map(ref => ref.match(/\d+/g).map(Number));
  for (const [pageNumber, boxes] of Object.entries(pages)) {
    if (!/^\d+$/.test(pageNumber) || !ranges.some(([from, to = from]) => pageNumber >= from && pageNumber <= to)) {
      errors.push(`${id}: Markierung auf Seite ${pageNumber} außerhalb der Vertragsfundstellen.`);
    }
    if (!validHighlightBoxes(boxes)) {
      errors.push(`${id}: Ungültige Markierungsfläche auf Seite ${pageNumber}.`);
    }
  }
}

const stPdf = readFileSync(new URL("st26/wahlprogramm-afd-sachsen-anhalt-2026.pdf", import.meta.url));
const stDigest = createHash("sha256").update(stPdf).digest("hex");
if (!stRegister.split(/\r?\n/).includes("// PDF-SHA256: " + stDigest)) {
  errors.push("Sachsen-Anhalt: Die Markierungen gehören zu einer anderen PDF-Fassung.");
}
const stIds = new Set();
const stRefs = new Set();
const stCoveredChapters = new Set();
let stPreviousPage = 0;
for (const [id, chapter, ref, page, last, type, measurement, title, criterion] of stGoalRows) {
  const definition = stChapters[chapter];
  if (!/^ST26-\d{2}-\d{3}(?:-[A-Z])?$/u.test(id) || stIds.has(id) || !definition ||
      id.slice(5, 7) !== String(chapter + 1).padStart(2, "0") ||
      typeof ref !== "string" || !ref.startsWith(definition[0] + ".") || !Number.isInteger(page) || !Number.isInteger(last) ||
      page < definition[2] || page < stPreviousPage || last < page || last >= (stChapters[chapter + 1]?.[2] ?? 248) ||
      !Object.hasOwn(types, type) || !Object.hasOwn(measurements, "M" + measurement) ||
      !isText(title) || !isText(criterion)) {
    errors.push(`${id}: Ungültiger oder nicht eindeutig zugeordneter Eintrag aus dem Wahlprogramm Sachsen-Anhalt.`);
  }
  if (!isText(stExplanations[id]) || stExplanations[id].trim() === title) {
    errors.push(`${id}: Eigenständiger Erklärtext fehlt.`);
  }
  const marks = Object.entries(stGoalMarks[id] ?? {});
  if (!marks.length) errors.push(`${id}: Markierung im Wahlprogramm fehlt.`);
  for (const [markedPage, boxes] of marks) {
    if (!/^[1-9]\d*$/u.test(markedPage) || Number(markedPage) < page || Number(markedPage) > last ||
        !validHighlightBoxes(boxes)) {
      errors.push(`${id}: Ungültige Markierung im Wahlprogramm auf Seite ${markedPage}.`);
    }
  }
  stPreviousPage = page;
  stCoveredChapters.add(chapter);
  stIds.add(id);
  stRefs.add(ref);
}
if (stCoveredChapters.size !== 17 || stRefs.size !== 323) {
  errors.push("Sachsen-Anhalt: Das Wahlprogrammregister muss alle 17 Kapitel und 323 nummerierten Abschnitte abdecken.");
}
if (Object.keys(stGoalMarks).length !== stIds.size || Object.keys(stExplanations).length !== stIds.size) {
  errors.push("Sachsen-Anhalt: PDF-Markierungen und Erklärtexte müssen genau den Einträgen im Wahlprogrammregister entsprechen.");
}

const stWahlIds = new Set(stIds);
const stReplacedIds = new Set();
for (const goal of stGovernmentGoals) {
  const {id, chapter, type, measurement, related = []} = goal;
  const prefix = "ST26-" + String(chapter + 1).padStart(2, "0") + "-";
  if (!/^ST26-\d{2}-\d{3}$/u.test(id) || !id.startsWith(prefix) || stIds.has(id) ||
      !Number.isInteger(chapter) || !stChapters[chapter] || !Object.hasOwn(types, type) ||
      !Object.hasOwn(measurements, measurement)) {
    errors.push(`${id}: Ungültige oder mehrfache Regierungszusage.`);
  }
  requireText(goal, ["title", "explanation", "criterion"], id);
  if (new Set(related.map(link => link.id)).size !== related.length) {
    errors.push(`${id}: Doppelte Verknüpfung zu einem Wahlziel.`);
  }
  for (const link of related) {
    if (!stWahlIds.has(link.id) || !["overlap", "separate", "step", "replacement"].includes(link.kind)) {
      errors.push(`${id}: Ungültige Verknüpfung zu einem Wahlziel.`);
    }
    if (link.kind === "replacement") stReplacedIds.add(link.id);
  }
  stIds.add(id);
}

const speechMarksFile = "st26/regierungserklaerung-fundstellen.js";
const speechMarks = read(speechMarksFile);
const speechPdf = readFileSync(new URL("st26/regierungserklaerung-2026-12-15.pdf", import.meta.url));
const speechDigest = createHash("sha256").update(speechPdf).digest("hex");
const {stSpeechHighlights, stSpeechPageCount} = runInContext(
  speechMarks + "\n;({stSpeechHighlights, stSpeechPageCount})",
  createContext({}), {filename: speechMarksFile, timeout: 5000}
);
if (speechMarks.split(/\r?\n/, 1)[0] !== "// PDF-SHA256: " + speechDigest ||
    !Number.isInteger(stSpeechPageCount) || stSpeechPageCount < 1 || !Object.keys(stSpeechHighlights).length) {
  errors.push("Sachsen-Anhalt: PDF-Fassung oder Fundstellen der Regierungserklärung fehlen oder stimmen nicht überein.");
}
for (const [id, pages] of Object.entries(stSpeechHighlights)) {
  const marks = Object.entries(pages);
  if (!stIds.has(id) || !marks.length || marks.some(([page, boxes]) =>
    !/^[1-9]\d*$/u.test(page) || Number(page) > stSpeechPageCount || !validHighlightBoxes(boxes))) {
    errors.push(`${id}: Ungültige Fundstelle in der Regierungserklärung.`);
  }
}

const mvSourceCount = sourceCount;
const {stReviews, stInitialCount} = runInContext(
  stGovernmentGoalsScript + "\n" + read("st26/umsetzungsstand.js") +
    "\n;({stReviews: publishedReviews, stInitialCount: stReviewRows.length})",
  createContext({}), {filename: "st26/umsetzungsstand.js", timeout: 5000}
);
const stTypes = new Map(stGoalRows.map(([id, , , , , type]) => [id, type]));
for (const {id, type} of stGovernmentGoals) stTypes.set(id, type);
let stReviewCount = 0;
for (const [id, reviews] of Object.entries(stReviews)) {
  if (!stTypes.has(id) || stTypes.get(id) === "L" || !Array.isArray(reviews) || !reviews.length) {
    errors.push(`${id}: Sachsen-Anhalt-Prüfung ohne passendes Vorhaben oder ohne Prüfeintrag.`);
    continue;
  }
  let lastReviewed;
  for (const [index, review] of reviews.entries()) {
    const label = `${id}, Prüfung ${index + 1}`;
    stReviewCount++;
    requireText(review, ["type", "text", "evidence", "reason"], label);
    if (!publishableStatuses.has(review.status)) errors.push(`${label}: Ungültiger Umsetzungsstatus.`);
    if (!validDate(review.date) || !validDate(review.reviewed) || review.date > review.reviewed ||
        (lastReviewed && review.reviewed < lastReviewed)) {
      errors.push(`${label}: Ereignis- und Prüfdatum müssen gültig und chronologisch sein.`);
    }
    lastReviewed = review.reviewed;
    checkSource(review.sourceTitle, review.url, `${label}, Hauptquelle`);
    checkSourceList(review.relatedSources, `${label}, ergänzende Belege`);
    checkChecklist(review, label);
    checkFulfillment(review, label);
    if (["noEvidence", "active", "partial"].includes(review.status)) requireText(review, ["open"], label);
  }
}
if (Object.keys(stReviews).length < stInitialCount) errors.push("Sachsen-Anhalt: Mehrfache ID in der Erstprüfung.");
for (const {id} of stGovernmentGoals) {
  if (!Object.hasOwn(stSpeechHighlights, id) || !stReviews[id]?.length) {
    errors.push(`${id}: Regierungszusage ohne PDF-Markierung oder Bewertung.`);
  }
}
for (const id of stReplacedIds) {
  if (stReviews[id]?.at(-1)?.status !== "withdrawn") {
    errors.push(`${id}: Das ersetzte Wahlziel ist nicht als zurückgenommen gekennzeichnet.`);
  }
}
for (const [id, , , , , type, measurement] of stGoalRows) {
  if (isCoreItem({type, measurement: "M" + measurement}) && !stReviews[id]) {
    errors.push(`${id}: Umsetzungsbewertung für konkretes Vorhaben in Sachsen-Anhalt fehlt.`);
  }
}
const stSourceCount = sourceCount - mvSourceCount;
let mvPressCount = 0;
let stPressCount = 0;
for (const [id, entries] of Object.entries(pressCoverage)) {
  const isMv = itemsById.has(id);
  if ((!isMv && !stIds.has(id)) || !Array.isArray(entries) || !entries.length) {
    errors.push(`${id}: Presseliste ohne bekanntes Vorhaben oder ohne Einträge.`);
    continue;
  }
  const links = new Set();
  for (const [index, entry] of entries.entries()) {
    const label = `${id}, Presselink ${index + 1}`;
    if (!isRecord(entry)) {
      errors.push(`${label}: Eintrag muss ein Objekt sein.`);
      continue;
    }
    if (!validDate(entry.date)) errors.push(`${label}: gültiges Veröffentlichungsdatum fehlt.`);
    if (!Object.hasOwn(pressTypes, entry.type)) errors.push(`${label}: unbekannte Beitragsart.`);
    requireText(entry, ["publisher", "context"], label);
    checkSource(entry.title, entry.url, label);
    if (links.has(entry.url)) errors.push(`${label}: URL ist beim Vorhaben schon eingetragen.`);
    links.add(entry.url);
    if (isMv) mvPressCount++;
    else stPressCount++;
  }
}
const stInitiativeContext = createContext({});
for (const file of ["initiativen-raster.js", "st26/initiativen.js"]) {
  runInContext(read(file), stInitiativeContext, {filename: file, timeout: 5000});
}
const mvInitiativeCount = checkInitiatives(context, itemsById, "Mecklenburg-Vorpommern");
const stInitiativeCount = checkInitiatives(stInitiativeContext, stIds, "Sachsen-Anhalt");
if (errors.length) {
  console.error(errors.map(error => `- ${error}`).join("\n"));
  console.error(`${errors.length} Fehler im Regierungsmonitor.`);
  process.exitCode = 1;
} else {
  console.log(`Mecklenburg-Vorpommern: ${items.length} Registereinträge mit Erklärtexten und Vertragsmarkierungen, ${coreItems.length} konkrete Vorhaben, ${reviewCount} Prüfungen und ${mvSourceCount} Quellenverweise geprüft.`);
  console.log(`Reformkarten: ${reforms.length} mit Etappen, Quellen und verknüpften Vorhaben geprüft.`);
  console.log(`Sachsen-Anhalt: ${stIds.size} Einträge aus ${stRefs.size} Programmabschnitten und ${stGovernmentGoals.length} Regierungszusagen, ${stReviewCount} Prüfungen und ${stSourceCount} Quellenverweise geprüft.`);
  console.log(`Presselinks: ${mvPressCount} in Mecklenburg-Vorpommern und ${stPressCount} in Sachsen-Anhalt geprüft.`);
  console.log(`Initiativen: ${mvInitiativeCount} in Mecklenburg-Vorpommern und ${stInitiativeCount} in Sachsen-Anhalt geprüft.`);
}
