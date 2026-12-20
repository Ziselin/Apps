"use strict";

const types = {
  U: {name: "Umsetzungszusage", group: "Konkrete Vorhaben", meaning: "Die Zusage benennt eine konkrete Handlung oder ein greifbares Ergebnis.", question: "Wann gilt das Vorhaben als umgesetzt?"},
  Z: {name: "Zielwertzusage", group: "Konkrete Vorhaben", meaning: "Die Zusage lässt sich an einem benannten Zielwert messen. Entscheidend ist, was tatsächlich erreicht wurde.", question: "Wann ist der Zielwert erreicht?"},
  B: {name: "Bestands- oder Dauerzusage", group: "Dauerzusagen", meaning: "Eine Regel, ein Angebot oder eine Aufgabe soll bestehen bleiben oder regelmäßig fortgeführt werden.", question: "Woran erkennt man, dass die Zusage eingehalten wird?"},
  P: {name: "Prüfauftrag", group: "Prüfaufträge", meaning: "Die Zusage umfasst eine Prüfung. Deren Ergebnis kann auch gegen die geprüfte Maßnahme sprechen.", question: "Woran erkennt man, dass die Prüfung abgeschlossen ist?"},
  I: {name: "Politische Initiative", group: "Initiativen", meaning: "Das Land will sich für etwas einsetzen. Der Schritt des Landes und die Entscheidung anderer Stellen werden getrennt betrachtet.", question: "Woran erkennt man, dass das Land gehandelt hat?"},
  E: {name: "Entwicklungsabsicht", group: "Entwicklungsabsichten", meaning: "Die Zusage gibt eine Richtung vor. Belege können zeigen, was sich entwickelt hat.", question: "Welche Entwicklung lässt sich beobachten?"},
  L: {name: "Leitbild", group: "Leitbilder", meaning: "Diese Aussage beschreibt eine politische Grundrichtung.", question: "Lässt sich die Erfüllung überprüfen?"},
  R: {name: "Reform", group: "Reformen"}
};

const measurements = {
  M4: ["Sehr hoch", "Die Zusage enthält etwa eine ausdrückliche Zahl, Frist, Häufigkeit oder Vollabdeckung."],
  M3: ["Hoch", "Der Gegenstand oder das erwartete Ergebnis ist klar bestimmbar."],
  M2: ["Mittel", "Eine Entwicklung oder Prüfung lässt sich verfolgen. Ein eindeutiger Maßstab für die Erfüllung fehlt."],
  M1: ["Gering", "Die Aussage lässt sich vorwiegend indirekt oder qualitativ einordnen."],
  M0: ["Kein objektiver Maßstab", "Aus der Zusage ergibt sich kein überprüfbares Abschlusskriterium."]
};

const statuses = {
  unchecked: ["Noch nicht geprüft", "Die Redaktion hat den Stand noch nicht bewertet."],
  noEvidence: ["Kein Schritt belegt", "Bei der letzten redaktionellen Prüfung lag kein Beleg für einen konkreten Schritt vor."],
  active: ["In Arbeit", "Ein konkreter Schritt ist belegt."],
  partial: ["Teilweise erfüllt", "Ein abgrenzbarer Teil ist nachweislich erfüllt."],
  fulfilledSoFar: ["Bislang erfüllt", "Eine laufende Zusage ist für den ausgewiesenen Zeitraum belegt. Die nächste Prüfung steht auf der Detailkarte."],
  done: ["Kriterium erfüllt", "Der Beleg erfüllt das gesamte Prüfkriterium der Zusage, einschließlich eines gegebenenfalls verlangten Zeitraums."],
  withdrawn: ["Aufgegeben oder zurückgenommen", "Eine Quelle belegt die Aufgabe oder Rücknahme."]
};

function isCoreItem(item) {
  return ["U", "Z"].includes(item.type) && ["M3", "M4"].includes(item.measurement);
}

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

function glossaryFor(item) {
  const text = [item.title, item.promise, item.criterion].join(" ");
  return glossary.filter(([pattern]) => pattern.test(text)).slice(0, 3);
}
