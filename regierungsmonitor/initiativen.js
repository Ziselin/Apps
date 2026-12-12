"use strict";

const initiativeOrigins = {
  civic: "Bürgerschaft",
  government: "Landesregierung",
  coalition: "Koalitionsfraktionen",
  opposition: "Opposition",
  local: "Kommunen",
  associations: "Verbände und Vereine"
};

const initiativeResults = {
  open: "Noch offen",
  successful: "Erfolgreich",
  partial: "Teilweise erfolgreich",
  unsuccessful: "Ohne Erfolg beendet"
};

const coalitionApplicants = ["SPD", "Die Linke", "Bündnis 90/Die Grünen"];
const octoberPlenary = "https://www.dokumentation.landtag-mv.de/parldok/dokument/72331";

const termInitiatives = [
  {
    title: "Eine gemeinsame Arbeitsgruppe zum rechtlichen Umgang mit der AfD einrichten",
    origins: ["government"],
    applicants: ["Landesregierung Mecklenburg-Vorpommern"],
    applicantNote: "Gemeinsam mit weiteren Ländern",
    date: "2026-12-08",
    stage: "Bundesratsinitiative angekündigt",
    summary: "Eine Arbeitsgruppe von Bund und Ländern soll ergebnisoffen prüfen, welche rechtlichen Schritte gegenüber der AfD in Betracht kommen.",
    result: "open",
    resultNote: "Die Staatskanzlei hat den gemeinsamen Antrag vorgestellt. Eine Entscheidung des Bundesrates oder ein Bericht der Arbeitsgruppe ist durch diese Quelle noch nicht belegt.",
    sources: [
      ["Staatskanzlei M-V · Gemeinsame Bundesratsinitiative vom 8. Dezember 2026", "https://www.land-mv.de/aktuelles/presse/pressemitteilung/bundesratsinitiative-voraussetzungen-fuer-afd-verbot"]
    ]
  },
  {
    title: "Verhaltensregeln und Entschädigung der Abgeordneten neu regeln",
    origins: ["coalition"],
    applicants: coalitionApplicants,
    date: "2026-12-02",
    stage: "In Ausschussberatung",
    summary: "Der Gesetzentwurf sieht strengere Verhaltensregeln, Ordnungsgelder sowie Änderungen bei Rechenschaftspflichten, Entschädigung und Kostenpauschalen vor.",
    result: "open",
    resultNote: "Der Rechtsausschuss hat Sachverständige angehört. Der Finanzausschuss hat sich mit Änderungen am Entwurf befasst. Eine abschließende Entscheidung des Landtages steht nach den vorliegenden Quellen aus.",
    sources: [
      ["Landtag M-V · Erste Lesung der Drucksache 9/12, Plenarprotokoll 9/1, S. 17", octoberPlenary + "#page=17"],
      ["Rechtsausschuss · Anhörung vom 25. November 2026", "https://www.landtag-mv.de/plenum-und-ausschuesse/staendige-ausschuesse/rechtsausschuss/anhoerungen"],
      ["Finanzausschuss · Beratung vom 2. Dezember 2026", "https://www.landtag-mv.de/aktuelles/artikel/der-finanzausschuss-hat-sich-konstituiert-1"]
    ]
  },
  {
    title: "Demokratiestärkende Bildungs- und Beratungsangebote absichern",
    origins: ["civic", "associations"],
    applicants: ["Netzwerk aus Initiativen, Trägern und Vereinen"],
    date: "2026-11-03",
    stage: "Petition an Fraktionsvertreter übergeben",
    summary: "Ein zivilgesellschaftliches Netzwerk fordert verlässliche Finanzierung für Bildungs-, Beratungs- und Beteiligungsangebote in Mecklenburg-Vorpommern.",
    result: "open",
    resultNote: "Die Beteiligten berichten über die Übergabe der Petition im Oktober. Eine verbindliche Finanzierungsentscheidung für das Anliegen ist durch die vorliegenden Quellen noch nicht belegt.",
    sources: [
      ["Diên Hồng e. V. · Bericht eines beteiligten Trägers zur Übergabe der Petition", "https://www.dienhong.de/2026/11/03/demokratie-unter-druck-projektfoerderung-in-mv-jetzt-absichern/"],
      ["Netzwerk für Demokratie und Courage · Forderungen des Netzwerks und Link zur Petition", "https://www.netzwerk-courage.de/offener-brief-mv/"]
    ]
  },
  {
    title: "Eine Geschäftsordnung für den neuen Landtag beschließen",
    origins: ["coalition"],
    applicants: coalitionApplicants,
    date: "2026-10-20",
    stage: "Vom Landtag beschlossen",
    summary: "Die Fraktionen legten dem neu gewählten Landtag die Regeln für seine parlamentarische Arbeit vor. Dazu gehören die Abläufe im Plenum und in den Ausschüssen.",
    result: "successful",
    resultNote: "Der Landtag hat den Antrag auf eine Geschäftsordnung für die neunte Wahlperiode angenommen.",
    sources: [
      ["Landtag M-V · Abstimmung über Drucksache 9/1, Plenarprotokoll 9/1, S. 11–12", octoberPlenary + "#page=11"],
      ["Gesetz- und Verordnungsblatt M-V · Geschäftsordnung, Ausgabe 31/2026", "https://land-mv.de/sites/default/files/2026-11/GVOBl.%20Nr.%2031%20v.%206.11.2026.pdf#page=14"]
    ]
  },
  {
    title: "Den Auftrag der Kommission zum Bevölkerungsschutz ändern",
    origins: ["opposition"],
    applicants: ["AfD"],
    date: "2026-10-20",
    stage: "Änderungsantrag im Landtag abgelehnt",
    summary: "Die AfD-Fraktion legte einen eigenen Änderungsvorschlag zum Antrag auf Einsetzung der Enquete-Kommission für Krisenvorsorge und Bevölkerungsschutz vor.",
    result: "unsuccessful",
    resultNote: "Der Landtag lehnte den Änderungsantrag ab und nahm anschließend den Einsetzungsantrag von SPD, Die Linke und Bündnis 90/Die Grünen an.",
    relatedItem: "MV26-12-084",
    sources: [
      ["Landtag M-V · Änderungsantrag 9/21 und Abstimmung, Plenarprotokoll 9/1, S. 23 und 33", octoberPlenary + "#page=33"]
    ]
  }
];
