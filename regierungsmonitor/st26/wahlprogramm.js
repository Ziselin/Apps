"use strict";

const contractUrl = "https://afd-lsa.de/wp-content/uploads/2026/07/AfD_Sachsen-Anhalt_Regierungsprogramm_2026_230726-web.pdf";
const contractChapters = stChapters.map(([roman, title]) => roman + ". " + title);
const shortChapters = contractChapters;
const deadlines = [];
const publishedReviews = {};
const contractHighlights = Object.fromEntries(stGoalRows.map(([id, , section]) => [id, stSectionMarks[section]]));

const project = {
  id: "st-2026",
  title: "Sachsen-Anhalt 2026–2031",
  target: "2031-09-07",
  dayCountdown: true,
  firstChapter: 0,
  registerName: "Wahlprogrammregister",
  documentName: "Wahlprogramm",
  documentStartPage: 1,
  documentOptions: {
    pdfUrl: new URL("wahlprogramm-afd-sachsen-anhalt-2026.pdf", location.href).href,
    markLabel: "Überschrift des Programmabschnitts gelb markiert"
  },
  sourceHeading: "Fundstellen im Wahlprogramm",
  promiseOrigin: "Wahlversprechen der AfD",
  uncheckedReason: "Die Übernahme durch die Landesregierung und der Umsetzungsstand sind noch zu prüfen.",
  deadlineLabels: ["ausgewählter Termin", "ausgewählte Termine"],
  anchors: {termine: "entwicklungen", "state-start": "start"},
  appointments: [{
    year: "2026",
    date: "2026-12-15",
    label: "15. Dezember 2026",
    anchor: "regierungserklaerung",
    title: "Erste Regierungserklärung im Landtag",
    status: "Prüfung offen",
    description: "Nach Veröffentlichung des Wortlauts prüfen wir, welche Wahlversprechen die Landesregierung ausdrücklich übernimmt und welche neuen Zusagen hinzukommen.",
    source: ["Tagesordnung des Landtags öffnen", "https://www.landtag.sachsen-anhalt.de/5-sitzungsperiode-1"]
  }],
  items: stGoalRows.map(([id, chapter, sourceSection, first, last, type, measurement, title, criterion]) => ({
    id, chapter, sourceSection, type, measurement: "M" + measurement, title, criterion,
    pages: [first === last ? String(first) : `${first}–${last}`],
    note: ""
  }))
};
