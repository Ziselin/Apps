"use strict";

const contractUrl = "https://spd-mv.de/uploads/bilderpool/2-Mecklenburg-Vorpommern/Wahlen-und-Kandidaturen/2026-Landtagswahlen/Koalitionsvertrag/MV-Koalition_2026_Vertrag_web.pdf";
// Die alten Pilotlinks verweisen auf die entsprechenden V2-Zusagen.
const legacyIds = {
  bildungspakt: "MV26-03-073",
  pflichtstunden: "MV26-03-077",
  schulteams: "MV26-03-079",
  lehramt: "MV26-04-032",
  arbeitsplatz: "MV26-03-095",
  schulbau: "MV26-03-102",
  schulsozialarbeit: "MV26-06-057",
  streetwork: "MV26-06-057",
  "childhood-haus": "MV26-06-062",
  jugendbeteiligung: "MV26-06-069-B",
  jugendstrategie: "MV26-06-070",
  kita: "MV26-02-001"
};
const pilotTopics = [...new Set(Object.entries(legacyIds)
  .filter(([alias]) => alias !== "kita").map(([, id]) => id))];

const chapterTexts = {
  ...economyTexts, ...kitaTexts, ...schoolTexts, ...scienceTexts, ...healthTexts,
  ...socialTexts, ...equalityTexts, ...housingTexts, ...transportTexts,
  ...agricultureTexts, ...environmentTexts, ...stateTexts, ...municipalTexts,
  ...integrationTexts, ...cultureTexts, ...mediaTexts, ...faithTexts,
  ...eastGermanyTexts, ...europeTexts,
  ...democracyTexts, ...financeTexts,
  ...cooperationTexts
};

function editorialText(id) {
  const text = chapterTexts[id];
  if (!text) return;
  const [title, explanation, criterion, steps, sources] = text;
  return {title, explanation, criterion, steps, sources};
}

function registerTitle(promise) {
  const heading = promise.replace(/^(?:Wir|Die Koalitionspartner|Die Koalition) (?:werden|wollen) /u, "");
  const sentence = heading.match(/^.*?[.!?](?=\s+\p{Lu})/u)?.[0] ?? heading;
  return sentence[0].toLocaleUpperCase("de") + sentence.slice(1).replace(/\.$/, "");
}

const shortChapters = [
  "Präambel", "Wirtschaft & Arbeit", "Kita", "Schule", "Wissenschaft & Forschung",
  "Gesundheit & Pflege", "Soziales, Jugend, Sport & Ehrenamt", "Gleichstellung",
  "Bauen & Wohnen", "Mobilität & Verkehr", "Landwirtschaft & ländliche Räume",
  "Umwelt, Natur & Klima", "Moderner Staat", "Kommunen", "Flucht, Migration & Integration",
  "Kultur", "Medien & Medienkompetenz", "Glaubensgemeinschaften & jüdisches Leben",
  "Ostdeutschland", "Europa & internationale Beziehungen", "Demokratie",
  "Finanzen & Digitalisierung", "Zusammenarbeit & Organisation"
];
const deadlines = [
  ["2027", "MV26-02-002", "1. Januar 2027", "2027-01-01"],
  ["2027", "MV26-21-110-B", "Im Jahr 2027"],
  ["2028", "MV26-02-004", "1. Januar 2028", "2028-01-01"],
  ["2030", "MV26-11-050", "Bis 2030"],
  ["2031", "MV26-03-077", "Schuljahr 2031/32"],
  ["2035", "MV26-05-014", "Bis 2035"],
  ["2037", "MV26-01-213", "Bis 2037"],
  ["2045", "MV26-11-024", "Spätestens 2045"]
];
const project = {
  id: "mv-2026",
  title: "Mecklenburg-Vorpommern 2026–2031",
  target: "2031-10-20T00:00:00+02:00",
  items: registerEntries.map(([id, chapter, section, promise, type, measurement, criterion, pages, references, note]) => ({
    id, chapter, section, promise, type, measurement, pages, references, note,
    title: registerTitle(promise), criterion, ...editorialText(id)
  }))
};
