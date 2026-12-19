"use strict";

const contractUrl = "https://afd-lsa.de/wp-content/uploads/2026/07/AfD_Sachsen-Anhalt_Regierungsprogramm_2026_230726-web.pdf";
const contractChapters = stChapters.map(([, title]) => title);
const shortChapters = contractChapters;
const deadlines = [];
const contractHighlights = stGoalMarks;

const speechTitle = "Regierungserklärung vom 15. Dezember 2026";
const stRelationLabels = {
  overlap: ["Verwandte Wahlzusage", "Verwandte Regierungszusage"],
  separate: ["Verwandte Wahlzusage", "Eigenständige Regierungszusage"],
  step: ["Weitergehende Wahlzusage", "Teilmaßnahme der Landesregierung"],
  replacement: ["Ursprüngliches Wahlziel", "Nachfolgende Regierungszusage"]
};
const stRelations = new Map();
for (const goal of stGovernmentGoals) {
  for (const {id, kind} of goal.related ?? []) {
    const [oldLabel, newLabel] = stRelationLabels[kind];
    if (!stRelations.has(id)) stRelations.set(id, []);
    stRelations.get(id).push([newLabel, goal.id]);
    if (!stRelations.has(goal.id)) stRelations.set(goal.id, []);
    stRelations.get(goal.id).push([oldLabel, id]);
  }
}

const project = {
  id: "st-2026",
  title: "Sachsen-Anhalt 2026–2031",
  target: "2031-09-07",
  dayCountdown: true,
  firstChapter: 0,
  registerName: "Vorhabenregister",
  documentName: "Wahlprogramm",
  documentStartPage: 1,
  documentOptions: {
    pdfUrl: new URL("wahlprogramm-afd-sachsen-anhalt-2026.pdf", location.href).href,
    markLabel: "Fundstelle im Programmtext gelb markiert"
  },
  supplementalDocuments: {
    regierungserklaerung: {
      title: speechTitle,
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
    status: "Gehalten und ausgewertet",
    description: "Die Regierungserklärung wurde im Landtag gehalten und für das Vorhabenregister ausgewertet. Das Redemanuskript und die Aufzeichnung dokumentieren die Aussagen der Landesregierung.",
    source: ["Regierungserklärung im PDF öffnen", stGovernmentSpeechUrl],
    relatedSources: [["Rede im Landtagsarchiv ansehen", "https://www.landtag.sachsen-anhalt.de/5-sitzungsperiode-1#section-video-3-1"]]
  }],
  items: stGoalRows.map(([id, chapter, sourceSection, first, last, type, measurement, title, criterion]) => ({
    id, chapter, sourceSection, type, measurement: "M" + measurement, title, criterion,
    explanation: stExplanations[id], goalLinks: stRelations.get(id),
    pages: [first === last ? String(first) : `${first}–${last}`],
    note: ""
  })).concat(stGovernmentGoals.map(goal => ({
    ...goal, promiseOrigin: speechTitle, goalLinks: stRelations.get(goal.id), pages: [], note: ""
  })))
};
