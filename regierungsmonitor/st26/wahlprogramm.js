"use strict";

const contractUrl = "https://afd-lsa.de/wp-content/uploads/2026/07/AfD_Sachsen-Anhalt_Regierungsprogramm_2026_230726-web.pdf";
const stGovernmentSpeechUrl = "https://sachsen-anhalt.de/api/media/12-15-Regierungserkla%CC%88rung-00005ca0.pdf?collection=document";
const contractChapters = stChapters.map(([, title]) => title);
const shortChapters = contractChapters;
const deadlines = [];
const contractHighlights = stGoalMarks;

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
    markLabel: "Fundstelle im Programmtext gelb markiert"
  },
  supplementalDocuments: {
    regierungserklaerung: {
      title: "Regierungserklärung vom 15. Dezember 2026",
      heading: "Fundstelle in der Regierungserklärung",
      originalUrl: stGovernmentSpeechUrl,
      highlights: stSpeechHighlights,
      options: {
        pdfUrl: new URL("regierungserklaerung-2026-12-15.pdf", location.href).href,
        markLabel: "Fundstelle in der Regierungserklärung gelb markiert"
      }
    }
  },
  sourceHeading: "Fundstellen im Wahlprogramm",
  initiativeRelatedLabel: "Zum Wahlvorhaben",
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
    description: "Das Redemanuskript liegt als PDF vor. Geprüft wird, welche Wahlversprechen die Landesregierung ausdrücklich übernimmt und welche neuen Zusagen hinzukommen.",
    source: ["Regierungserklärung im PDF öffnen", stGovernmentSpeechUrl]
  }],
  items: stGoalRows.map(([id, chapter, sourceSection, first, last, type, measurement, title, criterion]) => ({
    id, chapter, sourceSection, type, measurement: "M" + measurement, title, criterion,
    explanation: stExplanations[id],
    pages: [first === last ? String(first) : `${first}–${last}`],
    note: ""
  }))
};
