"use strict";

const contractUrl = "https://spd-mv.de/uploads/bilderpool/2-Mecklenburg-Vorpommern/Wahlen-und-Kandidaturen/2026-Landtagswahlen/Koalitionsvertrag/MV-Koalition_2026_Vertrag_web.pdf";
const types = {
  U: {name: "Umsetzungszusage", group: "Konkrete Vorhaben", meaning: "Die Koalition hat eine konkrete Handlung oder ein greifbares Ergebnis zugesagt.", question: "Wann gilt das Vorhaben als umgesetzt?"},
  Z: {name: "Zielwertzusage", group: "Konkrete Vorhaben", meaning: "Die Zusage lässt sich an einem benannten Zielwert messen. Entscheidend ist, was tatsächlich erreicht wurde.", question: "Wann ist der Zielwert erreicht?"},
  B: {name: "Bestands- oder Dauerzusage", group: "Dauerzusagen", meaning: "Eine Regel, ein Angebot oder eine Aufgabe soll bestehen bleiben oder regelmäßig fortgeführt werden.", question: "Woran erkennt man, dass die Zusage eingehalten wird?"},
  P: {name: "Prüfauftrag", group: "Prüfaufträge", meaning: "Die Koalition hat eine Prüfung zugesagt. Deren Ergebnis kann auch gegen die geprüfte Maßnahme sprechen.", question: "Woran erkennt man, dass die Prüfung abgeschlossen ist?"},
  I: {name: "Politische Initiative", group: "Initiativen", meaning: "Das Land will sich für etwas einsetzen. Der Schritt des Landes und die Entscheidung anderer Stellen werden getrennt betrachtet.", question: "Woran erkennt man, dass das Land gehandelt hat?"},
  E: {name: "Entwicklungsabsicht", group: "Entwicklungsabsichten", meaning: "Die Koalition gibt eine Richtung vor. Belege können zeigen, was sich entwickelt hat.", question: "Welche Entwicklung lässt sich beobachten?"},
  L: {name: "Leitbild", group: "Leitbilder", meaning: "Diese Aussage beschreibt eine politische Grundrichtung.", question: "Lässt sich die Erfüllung überprüfen?"}
};

const measurements = {
  M4: ["Sehr hoch", "Die Zusage enthält etwa eine ausdrückliche Zahl, Frist, Häufigkeit oder Vollabdeckung."],
  M3: ["Hoch", "Der Gegenstand oder das erwartete Ergebnis ist klar bestimmbar."],
  M2: ["Mittel", "Eine Entwicklung oder Prüfung lässt sich verfolgen. Ein eindeutiger Maßstab für die Erfüllung fehlt."],
  M1: ["Gering", "Die Aussage lässt sich vorwiegend indirekt oder qualitativ einordnen."],
  M0: ["Kein objektiver Maßstab", "Aus dem Vertrag ergibt sich kein überprüfbares Abschlusskriterium."]
};

const statuses = {
  unchecked: ["Noch nicht geprüft", "Die Redaktion hat den Stand noch nicht bewertet."],
  noEvidence: ["Kein Schritt belegt", "Bei der letzten redaktionellen Prüfung lag kein Beleg für einen konkreten Schritt vor."],
  active: ["In Arbeit", "Ein konkreter Schritt ist belegt."],
  partial: ["Teilweise erfüllt", "Ein abgrenzbarer Teil ist nachweislich erfüllt."],
  done: ["Kriterium erfüllt", "Der Beleg erfüllt das Prüfkriterium der jeweiligen Zusage."],
  withdrawn: ["Aufgegeben oder zurückgenommen", "Eine Quelle belegt die Aufgabe oder Rücknahme."]
};

function isCoreItem(item) {
  return ["U", "Z"].includes(item.type) && ["M3", "M4"].includes(item.measurement);
}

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

const glossary = [
  [/Bundesratsinitiative/iu, "Bundesratsinitiative", "Ein Bundesland kann einen Vorschlag in den Bundesrat einbringen. Ob daraus Bundesrecht wird, hängt vom weiteren Verfahren ab."],
  [/Sozialind(?:ex|izes)/iu, "Sozialindex", "Ein Sozialindex bündelt Informationen über die soziale Lage. Er hilft dabei, Einrichtungen mit besonderem Unterstützungsbedarf zu erkennen."],
  [/Fachkraft[-‑]Kind[-‑]Relation|Betreuungsschlüssel/iu, "Betreuungsschlüssel", "Er beschreibt, wie viele Kinder rechnerisch auf eine pädagogische Fachkraft kommen."],
  [/Modellprojekt|Modellversuch/iu, "Modellprojekt", "Eine Maßnahme wird zunächst in einem begrenzten Rahmen erprobt, zum Beispiel an ausgewählten Standorten."],
  [/Evaluation|evaluier/iu, "Evaluation", "Eine strukturierte Untersuchung prüft, wie eine Maßnahme durchgeführt wurde und welche Ergebnisse sie erreicht hat."],
  [/Kofinanzier/iu, "Kofinanzierung", "Mehrere Stellen beteiligen sich an den Kosten eines Vorhabens, beispielsweise Land und Bund."],
  [/Haushaltsvorbehalt|Haushaltsmittelvorbehalt/iu, "Haushaltsvorbehalt", "Das Vorhaben steht unter der Bedingung, dass im Haushalt die erforderlichen Mittel verfügbar sind."],
  [/Förderrichtlinie/iu, "Förderrichtlinie", "Sie legt etwa fest, wer Förderung beantragen kann, welche Kosten gefördert werden und welche Bedingungen gelten."],
  [/Once[-‑]Only/iu, "Once-Only-Prinzip", "Bürgerinnen, Bürger oder Unternehmen sollen Angaben nur einmal einreichen. Zuständige Behörden nutzen sie bei Bedarf erneut."],
  [/One[-‑]Stop/iu, "One-Stop-Shop", "Eine zentrale Anlaufstelle bündelt mehrere Leistungen oder Verfahrensschritte."],
  [/Freiflächen[-‑](?:PV|Photovoltaik)/iu, "Freiflächen-Photovoltaik", "Solaranlagen stehen auf einer Freifläche, zum Beispiel auf einer geeigneten Fläche am Boden."],
  [/Vollzeitäquivalent/iu, "Vollzeitäquivalent", "Arbeitszeit wird in rechnerische Vollzeitstellen umgerechnet. Zwei halbe Stellen entsprechen einem Vollzeitäquivalent."],
  [/Tarifbindung/iu, "Tarifbindung", "Ein Tarifvertrag gilt verbindlich, etwa für Löhne oder Arbeitszeiten."],
  [/Verordnungsermächtigung/iu, "Verordnungsermächtigung", "Ein Gesetz erlaubt einer zuständigen Stelle, nähere Regeln durch eine Rechtsverordnung festzulegen."],
  [/Inkrafttreten|in Kraft treten/iu, "Inkrafttreten", "Ab diesem Zeitpunkt gilt eine Regelung. Zwischen Beschluss, Veröffentlichung und Inkrafttreten kann Zeit liegen."],
  [/kommunale Familie/iu, "Kommunale Familie", "Damit sind die Kommunen und ihre Vertretungen gemeint, etwa Gemeinden, Städte und Landkreise."]
];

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

function glossaryFor(item) {
  const text = [item.title, item.promise, item.criterion].join(" ");
  return glossary.filter(([pattern]) => pattern.test(text)).slice(0, 3);
}

const project = {
  id: "mv-2026",
  target: "2031-10-20T00:00:00+02:00",
  items: registerEntries.map(([id, chapter, section, promise, type, measurement, criterion, pages, references, note]) => ({
    id, chapter, section, promise, type, measurement, pages, references, note,
    title: registerTitle(promise), criterion, ...editorialText(id)
  }))
};
