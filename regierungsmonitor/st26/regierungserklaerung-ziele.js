"use strict";

const stGovernmentSpeechUrl = "https://sachsen-anhalt.de/api/media/12-15-Regierungserkla%CC%88rung-00005ca0.pdf?collection=document";
const stGovernmentGoals = [
  {
    id: "ST26-02-044", chapter: 1, type: "U", measurement: "M3",
    title: "Ressortübergreifende Koordinierungsstelle in der Staatskanzlei einrichten",
    explanation: "Die Landesregierung will in der Staatskanzlei eine Stelle einrichten, die die Arbeit der Ministerien zur Rückführung ausreisepflichtiger Personen koordiniert. In der Rede nennt der Ministerpräsident außerdem die Rückgewinnung von Fachkräften für Sachsen-Anhalt.",
    criterion: "Ein amtlicher Einsetzungsakt oder Organisationsplan nennt Leitung, Aufgaben, beteiligte Ressorts und den Beginn der Arbeit.",
    related: [{id: "ST26-02-035", kind: "overlap"}]
  },
  {
    id: "ST26-07-016", chapter: 6, type: "P", measurement: "M3",
    title: "Ein Corona-Aufarbeitungsgesetz prüfen",
    explanation: "Der Justizminister prüft, ob und wie ein Landesgesetz zur Aufarbeitung der Corona-Politik möglich ist. Der Auftrag betrifft die Prüfung eines Gesetzes. Über dessen Inhalt und Einführung ist damit noch nicht entschieden.",
    criterion: "Ein Ergebnisvermerk oder Entwurf dokumentiert den Prüfgegenstand, die rechtlichen Möglichkeiten und das Ergebnis der Prüfung.",
    related: [{id: "ST26-07-013", kind: "separate"}, {id: "ST26-17-017", kind: "separate"}]
  },
  {
    id: "ST26-09-015", chapter: 8, type: "U", measurement: "M3",
    title: "Stabsstelle für Großansiedlungen in der Staatskanzlei einrichten",
    explanation: "Für größere Unternehmensansiedlungen soll es in der Staatskanzlei eine zentrale Anlaufstelle geben. Sie soll die beteiligten Ministerien koordinieren und Unternehmen durch die Verfahren begleiten.",
    criterion: "Ein veröffentlichter Einsetzungsakt oder Organisationsplan weist die Stabsstelle mit ihren Aufgaben aus. Ein dokumentierter Ansiedlungsfall zeigt, dass sie arbeitet."
  },
  {
    id: "ST26-14-015", chapter: 13, type: "U", measurement: "M3",
    title: "Erste Aufgaben des Landesverwaltungsamts mit Kommunen neu ordnen",
    explanation: "Die Landesregierung will zunächst einzelne Aufgaben aus dem Landesverwaltungsamt herauslösen und mit den Kommunen neu organisieren. Welche Aufgaben und Behörden betroffen sind, nennt die Regierungserklärung noch nicht.",
    criterion: "Veröffentlichte Zuständigkeitsregelungen nennen die betroffenen Aufgaben, ihre neuen Träger und das Wirksamkeitsdatum. Vollzugsnachweise zeigen, dass die Aufgaben tatsächlich übertragen wurden.",
    related: [{id: "ST26-14-006", kind: "step"}]
  },
  {
    id: "ST26-17-018", chapter: 16, type: "Z", measurement: "M3",
    title: "Studienplätze in Human- und Zahnmedizin um rund 20 Prozent ausbauen",
    explanation: "Die Landesregierung plant mehr Studienplätze in Human- und Zahnmedizin. Sie nennt rund 20 Prozent als Größenordnung und strebt an, den Ausbau bereits mit dem Doppelhaushalt 2028/29 zu ermöglichen.",
    criterion: "Amtliche Zulassungszahlen für Halle und Magdeburg weisen je Fach aus, wie viele Plätze vor und nach dem Ausbau zur Verfügung stehen. Bezugsjahr, Berechnung und Haushaltsmittel sind ausgewiesen und der Aufwuchs liegt ungefähr bei 20 Prozent.",
    related: [{id: "ST26-17-010", kind: "replacement"}]
  },
  {
    id: "ST26-17-019", chapter: 16, type: "Z", measurement: "M3",
    title: "Landarztquote möglichst auf 30 Prozent erhöhen",
    explanation: "Die Landesregierung will mehr Medizinstudienplätze über die Landarztquote vergeben. Diese Plätze sind an eine spätere hausärztliche Tätigkeit in unterversorgten Regionen gebunden. Die Rede nennt 30 Prozent als angestrebten Wert unter Vorbehalt.",
    criterion: "Eine wirksame Regelung beziffert die höhere Quote und ihren Geltungsbereich. Amtliche Zulassungszahlen zeigen, wie viele Plätze darüber vergeben werden und wie nah der Anteil bei 30 Prozent liegt.",
    related: [{id: "ST26-17-011", kind: "separate"}]
  }
];
