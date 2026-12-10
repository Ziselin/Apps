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

const explanations = {
  "MV26-02-001": {
    title: "Beitragsfreie Kindertagesförderung erhalten",
    explanation: "Eltern sollen auch weiterhin keine regulären Elternbeiträge für die Kindertagesförderung zahlen. Der Monitor prüft für den jeweiligen Zeitraum, ob die Beitragsfreiheit weiter gilt."
  },
  "MV26-02-002": {
    title: "Betreuungsschlüssel in der Krippe auf 1:5 verbessern",
    explanation: "Der Betreuungsschlüssel gibt an, wie viele Kinder rechnerisch auf eine pädagogische Fachkraft kommen. In der Krippe sollen es ab dem 1. Januar 2027 fünf Kinder je Fachkraft sein."
  },
  "MV26-02-036": {
    title: "Ganztagsbetreuung evaluieren und weiterentwickeln",
    explanation: "Das Land will bis zur Mitte der Wahlperiode auswerten, wie die Einführung der Ganztagsbetreuung läuft. Auf Basis dieser Erkenntnisse will es das Angebot weiterentwickeln.",
    criterion: "Ein dokumentiertes Ergebnis belegt den Abschluss der Evaluation bis Mitte der Wahlperiode. Die anschließende Weiterentwicklung wird als eigener Schritt dokumentiert.",
    steps: ["Evaluation der Einführung des Ganztags abschließen.", "Weiterentwicklung anhand der Ergebnisse dokumentieren."]
  },
  "MV26-03-073": {
    title: "Bildungspakt für Gute Schule 2036 in Kraft setzen",
    explanation: "Land, Gewerkschaften und Verbände sollen sich auf Maßnahmen für bessere Arbeitsbedingungen und eine bessere Personalausstattung an Schulen verständigen.",
    steps: ["Der Bildungspakt ist nachweislich in Kraft.", "Die Durchführung der vereinbarten Maßnahmen ist dokumentiert."]
  },
  "MV26-03-077": {
    title: "Pflichtstunden für Lehrkräfte einer Schulart senken",
    explanation: "Pflichtstunden sind die Unterrichtsstunden, die eine Lehrkraft regulär pro Woche erteilen muss. Ab dem Schuljahr 2031/32 soll die Pflichtstundenzahl zunächst in einer Schulart sinken. Voraussetzung ist, dass sich die Unterrichtsversorgung rechnerisch nicht verschlechtert."
  },
  "MV26-03-079": {
    title: "Teams aus mehreren pädagogischen Berufen an Schulen aufbauen",
    explanation: "Lehrkräfte sollen stärker mit Fachkräften etwa aus Schulsozialarbeit, Sonderpädagogik und Schulpsychologie zusammenarbeiten. Die Teams sollen schrittweise aufgebaut werden. Ein landesweiter Sozialindex soll helfen, den Unterstützungsbedarf der Schulen einzuordnen.",
    criterion: "Belege zeigen, an welchen allgemein- und berufsbildenden Schulen die vorgesehenen Teams entsprechend dem Sozialindex tatsächlich arbeiten. Einzelne Startschulen belegen eine Teilumsetzung."
  },
  "MV26-04-032": {
    title: "Reform der Lehrkräftebildung 2028 evaluieren",
    explanation: "Das Land will überprüfen, wie sich die Reform der Lehrkräftebildung bewährt. Die Prüfung umfasst das Studium und die zweite Ausbildungsphase, also den Vorbereitungsdienst.",
    criterion: "Eine für 2028 dokumentierte, abgeschlossene Evaluation deckt das Lehramtsstudium und die zweite Ausbildungsphase ab."
  },
  "MV26-03-095": {
    title: "Einen einheitlichen digitalen Arbeitsplatz für Lehrkräfte einführen",
    explanation: "Alle Lehrkräfte sollen einen einheitlichen digitalen Arbeitsplatz nutzen können. Dazu soll das Land zunächst erproben, wie der Arbeitsplatz im Schulalltag funktioniert, und ihn anschließend bereitstellen.",
    criterion: "Die Erprobung beginnt im Schuljahr 2027/28. Die vollständige Umsetzung ist belegt, sobald alle Lehrkräfte Zugang zu einem funktionsfähigen Arbeitsplatz haben.",
    steps: ["Erprobung im Schuljahr 2027/28 gestartet.", "Funktionsfähiger Arbeitsplatz für alle Lehrkräfte bereitgestellt."]
  },
  "MV26-03-102": {
    title: "600 Millionen Euro für Schulbau einsetzen",
    explanation: "Das Land will Schulen bauen und sanieren. Von den 600 Millionen Euro sind 60 Millionen für Schulen in freier Trägerschaft und 540 Millionen für Landkreise und kreisfreie Städte eingeplant.",
    criterion: "Programm- oder Haushaltsberichte belegen den Einsatz der Mittel für beide Empfängergruppen. Bewilligte und ausgezahlte Beträge werden getrennt festgehalten."
  },
  "MV26-06-057": {
    title: "Koordinierungsstelle Schulsozialarbeit und Digital Streetwork prüfen",
    explanation: "Das Land prüft zwei Ansätze in den vorhandenen Strukturen. Eine Koordinierungsstelle könnte die Schulsozialarbeit besser abstimmen. Digital Streetwork soll junge Menschen in digitalen Räumen erreichen.",
    criterion: "Für beide Prüfgegenstände liegt ein nachvollziehbar dokumentiertes Ergebnis vor. Ein Bericht kann beide Gegenstände abdecken. Die Gründung einer Stelle oder der Start des Projekts wäre eine eigene Entwicklung.",
    steps: ["Prüfergebnis zur Koordinierungsstelle Schulsozialarbeit.", "Prüfergebnis zum Projekt Digital Streetwork."]
  },
  "MV26-06-062": {
    title: "Eine Kinderschutzeinrichtung nach dem Childhood-Haus-Modell in Vorpommern schaffen",
    explanation: "Eine weitere Kinderschutzeinrichtung soll nach dem Vorbild des Childhood-Hauses Schwerin entstehen. In einer solchen Einrichtung arbeiten Fachleute verschiedener Stellen für betroffene Kinder zusammen.",
    criterion: "Eine vergleichbare Einrichtung in Vorpommern ist nachweislich eingerichtet. Ein Standortvorschlag oder Beschluss belegt einen Zwischenschritt."
  },
  "MV26-06-069-B": {
    title: "Wirksamkeit des Jugendbeteiligungsgesetzes evaluieren",
    explanation: "Das Land will untersuchen, wie gut die gesetzlich vorgesehene Beteiligung junger Menschen in der Praxis funktioniert. Je nach Ergebnis kann das Gesetz weiterentwickelt werden.",
    criterion: "Eine dokumentierte Evaluation bewertet die Wirkung des Gesetzes. Eine mögliche Gesetzesänderung wird anschließend als eigener Schritt dokumentiert."
  },
  "MV26-06-070": {
    title: "Eine Kinder- und Jugendstrategie mit jungen Menschen entwickeln",
    explanation: "Mehrere Ministerien sollen sich auf eine gemeinsame Strategie für Kinder und Jugendliche einigen. Darin soll stehen, welche Ziele gelten und wer wofür zuständig ist. Junge Menschen und ihre Interessenvertretungen sollen daran mitarbeiten.",
    criterion: "Die Strategie liegt mit verbindlichen Zielen und klaren Zuständigkeiten vor. Die Mitgestaltung junger Menschen und ihrer Interessenvertretungen ist dokumentiert."
  }
};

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
    title: registerTitle(promise), criterion, ...explanations[id]
  }))
};
