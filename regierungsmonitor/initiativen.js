"use strict";

const initiativeOrigins = {
  civic: "Bürgerschaft",
  government: "Landesregierung",
  coalition: "Koalitionsfraktionen",
  opposition: "Opposition",
  local: "Kommunen",
  associations: "Verbände und Vereine",
  institutions: "Öffentliche Einrichtungen"
};

const initiativeResults = {
  open: "Noch offen",
  successful: "Erfolgreich",
  partial: "Teilweise erfolgreich",
  unsuccessful: "Ohne Erfolg beendet"
};

const coalitionApplicants = ["SPD", "Die Linke", "Bündnis 90/Die Grünen"];
const octoberPlenary = "https://www.dokumentation.landtag-mv.de/parldok/dokument/72331";
const decemberAgenda = "https://www.landtag-mv.de/fileadmin/1.Abteilung_P/PD1_Parlamentssekretariat_Aeltestenrat/Tagesordnungen_9._WP/TO-3-4-Sitzung.pdf";
const federalMotion = "https://dserver.bundestag.de/brd/2026/0741-26.pdf";
const oppositionApplicants = ["AfD"];

const covidInquiryApplicants = [
  "Inken Arndt", "Steffi Burmeister", "Carlos Dias Rodrigues", "Nicole Ehlers", "Petra Federau", "Sandra Graf",
  "Sarah Hoge", "David Jenniches", "Michael Kasch", "Nikolaus Kramer", "Kevin Kurtze", "Jan-Michael Martin",
  "Hans-Werner Moltzen", "Frank Müller", "Thomas Naulin", "Peter Reizlein", "Stephan J. Reuken", "Stephan Scheel",
  "Jarod Schilke", "Martin Schmidt", "Robert Schnell", "Jannik Schreiber", "Enrico Schult", "Jens Schulze-Wiehenbrauk",
  "Christian Skotnik", "Thore Stein", "Jan Steinfurth", "Jan-Phillip Tadsen", "Tommy Thormann", "Paul-Joachim Timm",
  "Alexander Tschich", "Christian Zorn"
];

const fundingInquiryApplicants = [
  "Julian Barlen", "Johannes Barsch", "Falko Beitz", "Christian Brade", "Philipp da Cunha", "Stefanie Drese",
  "Vanessa Freund", "Tilo Gundlack", "Lennart Harms", "Beatrix Hegenkötter", "Birgit Hesse", "Christine Klingohr",
  "Thomas Krüger", "Ralf Mucha", "Christian Pegel", "Dr. Sylva Rahm-Pröger", "Grit Schmelzer", "Dr. Anna-Konstanze Schröder",
  "Dirk Stamer", "Erik von Malottki", "Sandra Wandt", "Thomas Würdisch", "Christian Albrecht", "Jacqueline Bernhardt",
  "Hennis Herbst", "Sebastian Höller", "Ole Krüger", "Maya Tischler", "Jutta Wegner"
];

function scheduledLandtagMotion({number, page, origin, title, summary, names, relatedItem}) {
  const actors = origin === "coalition" ? coalitionApplicants : origin === "opposition"
    ? oppositionApplicants : ["Landesregierung Mecklenburg-Vorpommern"];
  return {
    title, origins: [origin], actors, individualApplicants: names, relatedItem,
    date: "2026-12-11",
    stage: "Auf der vorläufigen Tagesordnung",
    summary,
    result: "open",
    resultNote: "Der Vorgang ist für die Plenarsitzungen am 16. und 17. Dezember vorgesehen. Ein Beschluss liegt zum Stand der Tagesordnung noch nicht vor.",
    sources: [[`Landtag M-V · Drucksache 9/${number} auf der vorläufigen Tagesordnung, S. ${page}`, `${decemberAgenda}#page=${page}`]]
  };
}

const termInitiatives = [
  {
    title: "Eine gemeinsame Arbeitsgruppe zum rechtlichen Umgang mit der AfD einrichten",
    origins: ["government"],
    actors: ["Hamburg", "Baden-Württemberg", "Berlin", "Bremen", "Landesregierung Mecklenburg-Vorpommern",
      "Niedersachsen", "Nordrhein-Westfalen", "Rheinland-Pfalz", "Saarland", "Schleswig-Holstein"],
    date: "2026-12-10",
    stage: "Gemeinsamer Antrag beim Bundesrat eingereicht",
    summary: "Eine Arbeitsgruppe von Bund und Ländern soll ergebnisoffen prüfen, welche rechtlichen Schritte gegenüber der AfD in Betracht kommen.",
    result: "open",
    resultNote: "Zehn Länder haben den Antrag eingereicht und um Behandlung am 18. Dezember gebeten. Die Entscheidung über die Einrichtung der Arbeitsgruppe steht aus.",
    sources: [
      ["Bundesrat · Antrag und vollständige Liste der Antragsteller, Drucksache 741/26", federalMotion + "#page=1"],
      ["Staatskanzlei M-V · Gemeinsame Bundesratsinitiative vom 8. Dezember 2026", "https://www.land-mv.de/aktuelles/presse/pressemitteilung/bundesratsinitiative-voraussetzungen-fuer-afd-verbot"]
    ]
  },
  {
    title: "Verhaltensregeln und Entschädigung der Abgeordneten neu regeln",
    origins: ["coalition"],
    actors: coalitionApplicants,
    date: "2026-12-11",
    stage: "Schlussabstimmung für das Dezemberplenum vorgesehen",
    summary: "Der Gesetzentwurf sieht strengere Verhaltensregeln, Ordnungsgelder sowie Änderungen bei Rechenschaftspflichten, Entschädigung und Kostenpauschalen vor.",
    result: "open",
    resultNote: "Nach Anhörung und Ausschussberatung setzt die vorläufige Tagesordnung die zweite Lesung und Schlussabstimmung an. Die Entscheidung des Landtages steht aus.",
    sources: [
      ["Landtag M-V · Zweite Lesung und Schlussabstimmung auf der vorläufigen Tagesordnung, S. 2", decemberAgenda + "#page=2"],
      ["Landtag M-V · Erste Lesung der Drucksache 9/12, Plenarprotokoll 9/1, S. 17", octoberPlenary + "#page=17"],
      ["Rechtsausschuss · Anhörung vom 25. November 2026", "https://www.landtag-mv.de/plenum-und-ausschuesse/staendige-ausschuesse/rechtsausschuss/anhoerungen"],
      ["Finanzausschuss · Beratung vom 2. Dezember 2026", "https://www.landtag-mv.de/aktuelles/artikel/der-finanzausschuss-hat-sich-konstituiert-1"]
    ]
  },
  {
    title: "Demokratiestärkende Bildungs- und Beratungsangebote absichern",
    origins: ["civic", "associations"],
    actorLabel: "Petition gestartet von",
    actors: ["Netzwerk aus Initiativen, Trägern und Vereinen"],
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
    actors: coalitionApplicants,
    date: "2026-10-20",
    stage: "Vom Landtag beschlossen",
    summary: "Die Fraktionen legten dem neu gewählten Landtag die Regeln für seine parlamentarische Arbeit vor. Dazu gehören die Abläufe im Plenum und in den Ausschüssen.",
    result: "successful",
    resultNote: "Der Landtag hat den Antrag auf eine Geschäftsordnung für die neunte Wahlperiode angenommen.",
    sources: [
      ["Landtag M-V · Abstimmung über Drucksache 9/1, Plenarprotokoll 9/1, S. 11–12", octoberPlenary + "#page=11"],
      ["Gesetz- und Verordnungsblatt M-V · Geschäftsordnung, Ausgabe 31/2026, ab S. 1168", "https://land-mv.de/sites/default/files/2026-11/GVOBl.%20Nr.%2031%20v.%206.11.2026.pdf#page=4"]
    ]
  },
  {
    title: "Den Auftrag der Kommission zum Bevölkerungsschutz ändern",
    origins: ["opposition"],
    actors: oppositionApplicants,
    date: "2026-10-20",
    stage: "Änderungsantrag im Landtag abgelehnt",
    summary: "Die AfD-Fraktion legte einen eigenen Änderungsvorschlag zum Antrag auf Einsetzung der Enquete-Kommission für Krisenvorsorge und Bevölkerungsschutz vor.",
    result: "unsuccessful",
    resultNote: "Der Landtag lehnte den Änderungsantrag ab und nahm anschließend den Einsetzungsantrag von SPD, Die Linke und Bündnis 90/Die Grünen an.",
    relatedItem: "MV26-12-084",
    sources: [
      ["Landtag M-V · Änderungsantrag 9/21 und Abstimmung, Plenarprotokoll 9/1, S. 23 und 33", octoberPlenary + "#page=33"]
    ]
  },
  {
    title: "Eine Kommission für Krisenvorsorge und Bevölkerungsschutz einsetzen",
    origins: ["coalition"],
    actors: coalitionApplicants,
    date: "2026-10-20",
    stage: "Einsetzung vom Landtag beschlossen",
    summary: "Eine Enquete-Kommission soll untersuchen, wie Mecklenburg-Vorpommern sich besser auf Krisen und Katastrophen vorbereiten kann.",
    result: "successful",
    resultNote: "Der Landtag hat den Einsetzungsantrag angenommen. Für den 17. Dezember steht die Wahl des Vorsitzes auf der vorläufigen Tagesordnung. Die Empfehlungen der Kommission stehen noch aus.",
    relatedItem: "MV26-12-084",
    sources: [
      ["Landtag M-V · Beschluss zum Einsetzungsantrag 9/13, Plenarprotokoll 9/1, S. 33", octoberPlenary + "#page=33"],
      ["Landtag M-V · Vorgesehene Wahl des Kommissionsvorsitzes, S. 4", decemberAgenda + "#page=4"]
    ]
  },
  {
    ...scheduledLandtagMotion({number: 79, page: 3, origin: "opposition", names: covidInquiryApplicants,
      title: "Die Corona-Krisenpolitik des Landes parlamentarisch untersuchen",
      summary: "32 Abgeordnete der AfD beantragen einen Untersuchungsausschuss zu Entscheidungen und Maßnahmen der Landesregierung während der Corona-Pandemie."}),
    stage: "Überwiesen an den Rechtsausschuss, erneut fürs Plenum vorgesehen",
    resultNote: "Der Landtag überwies den Antrag am 16. November an den Rechtsausschuss. Die Beratung im Plenum steht erneut auf der vorläufigen Tagesordnung. Die Einsetzung ist noch offen.",
    sources: [
      ["Landtag M-V · Einsetzungsantrag, Drucksache 9/79", "https://www.dokumentation.landtag-mv.de/parldok/dokument/72410"],
      ["Landtag M-V · Überweisung an den Rechtsausschuss, Plenarprotokoll 9/2, S. 18", "https://www.dokumentation.landtag-mv.de/parldok/dokument/72417#page=18"],
      ["Landtag M-V · Erneute Plenarberatung, vorläufige Tagesordnung, S. 3", decemberAgenda + "#page=3"]
    ]
  },
  {
    title: "Die Warnowbrücke in Rostock weiterverfolgen",
    origins: ["civic"],
    actorLabel: "Petition gestartet von",
    actors: ["Bürgerinitiative Ja zur Warnowbrücke"],
    date: "2026-11-26",
    stage: "Bürgerschaft beschließt die Fortführung",
    summary: "Mit einer Petition bat die Bürgerinitiative die Rostocker Bürgerschaft, dem Bau der Geh- und Radwegbrücke zuzustimmen und die Voraussetzungen dafür zu schaffen.",
    result: "partial",
    resultNote: "Die Bürgerschaft hat die Fortführung des Projekts und des Vergabeverfahrens beschlossen. Weitere Fördermittel waren noch in Prüfung. Der Bauabschluss steht aus.",
    sources: [
      ["Bürgerinitiative · Wortlaut und Verlauf der Petition", "https://www.openpetition.de/petition/online/ja-zur-warnowbruecke-rostock-waechst-zusammen"],
      ["Stadt Rostock · Beschluss zur Fortführung und Finanzierungsstand, 26. November", "https://rathaus.rostock.de/de/rathaus/aktuelles_medien/buergerschaft_macht_weg_fuer_warnowbruecke_frei_rostock_setzt_wichtiges_zukunftsprojekt_um/416851"]
    ]
  },
  {
    title: "Einen Gedenkort am jüdischen Friedhof in Greifswald vorbereiten",
    origins: ["civic", "associations", "local"],
    actorLabel: "Beteiligte",
    actors: ["Initiative „Erinnern und Leben“", "Landesverband der Jüdischen Gemeinden", "Stadt Greifswald"],
    date: "2026-10-28",
    stage: "Gedenkort angekündigt",
    summary: "Die Beteiligten wollen am historischen Friedhof einen Gedenkort schaffen, der über seine Geschichte informiert.",
    result: "open",
    resultNote: "Die Stadt dokumentiert vorbereitende Arbeiten auf dem Gelände und kündigt einen weiteren Arbeitseinsatz an. Die Fertigstellung des Gedenkorts ist noch nicht belegt.",
    sources: [
      ["Stadt Greifswald · Beteiligte und Plan für den Gedenkort, 28. Oktober", "https://share.greifswald.de/de/verwaltung-politik/rathaus/pressemitteilungen/Greifswald-erinnert-an-juedisches-Leben-und-seine-Geschichte/"]
    ]
  },
  {
    title: "Die Landespolitik zur Prüfung eines AfD-Verbotsverfahrens bewegen",
    origins: ["civic", "associations"],
    actorLabel: "Petition gestartet von",
    actors: ["PRÜF MV und weitere Bündnispartner"],
    date: "2026-12-10",
    stage: "Petition übergeben, Land trägt Bundesratsantrag mit",
    summary: "Ein zivilgesellschaftliches Bündnis fordert, dass Mecklenburg-Vorpommern sich für die Prüfung eines AfD-Verbotsverfahrens einsetzt.",
    result: "partial",
    resultNote: "Die Übergabe an Vertreter der späteren Koalitionsfraktionen ist belegt. Mecklenburg-Vorpommern hat einen Bundesratsantrag zur ergebnisoffenen Prüfung mitgetragen. Über die Arbeitsgruppe ist noch nicht entschieden. Aus den Quellen geht kein ursächlicher Zusammenhang mit der Petition hervor.",
    sources: [
      ["NDR · Anliegen und Übergabe der Petition, 3. November", "https://www.tagesschau.de/inland/regional/mecklenburgvorpommern/kundgebung-in-schwerin-initiative-fordert-afd-verbot,mvregioschwerin-6358.html"],
      ["Bundesrat · Antrag zur Einrichtung einer Arbeitsgruppe, Drucksache 741/26", federalMotion]
    ]
  },
  {
    title: "Sechs Kultureinrichtungen bei eigenen Digitalstrategien unterstützen",
    origins: ["government"],
    actorLabel: "Ausgeschrieben von",
    actors: ["Kulturministerium Mecklenburg-Vorpommern"],
    date: "2026-12-11",
    stage: "Bewerbung geöffnet",
    summary: "Das Land finanziert die Beratung von sechs Einrichtungen. Dataport soll mit ihnen Strategien entwickeln, die digitale und analoge Angebote verbinden.",
    result: "open",
    resultNote: "Kultureinrichtungen können sich bis zum 15. Januar 2027 bewerben. Auswahl und Übergabe der Strategien stehen aus.",
    relatedItem: "MV26-15-041",
    sources: [
      ["Kulturministerium M-V · Ausschreibung, Zielgruppe und Frist, 11. Dezember", "https://land-mv.de/aktuelles/presse/pressemitteilung/drese-digitalisierung-eroeffnet-neue-perspektiven-fuer-die-kultur"],
      ["Regierungsportal M-V · Ausschreibung und Antragsformular", "https://land-mv.de/seite/digitalisierung-kunst-und-kultur"]
    ]
  },
  {
    title: "Verwaltungsgebühren im Schornsteinfegerwesen neu festsetzen",
    origins: ["government"],
    actorLabel: "Erlassen von",
    actors: ["Wirtschaftsministerium im Einvernehmen mit dem Finanzministerium"],
    date: "2026-11-27",
    stage: "Verkündet und in Kraft",
    summary: "Eine Landesverordnung ersetzt die Gebührentabelle für Amtshandlungen im Schornsteinfegerwesen. Dazu gehören die Bestellung von Bezirksschornsteinfegern und bestimmte behördliche Aufsichtsmaßnahmen.",
    result: "successful",
    resultNote: "Die Verordnung wurde am 26. November verkündet. Nach Artikel 2 gilt die neue Tabelle seit dem Folgetag.",
    sources: [
      ["Gesetz- und Verordnungsblatt M-V · Änderungsverordnung und Gebührentabelle, Ausgabe 32/2026, S. 1210–1211", "https://land-mv.de/sites/default/files/2026-11/GVOBl.%20Nr.%2032%20v.%2026.11.2026.pdf#page=2"]
    ]
  },
  {
    title: "Die gemeinsame Filmförderung von MV und ZDF bis 2028 verlängern",
    origins: ["institutions"],
    actorLabel: "Vertragspartner",
    actors: ["MV Filmförderung", "ZDF"],
    date: "2026-10-22",
    stage: "Verlängerung vereinbart",
    summary: "Die MV Filmförderung und das ZDF führen ihre Zusammenarbeit für Nachwuchsfilmproduktionen nach dem Fifty-Fifty-Modell fort.",
    result: "successful",
    resultNote: "Die beteiligten Einrichtungen haben die Fortsetzung bis 2028 vereinbart. Einzelne Förderentscheidungen werden im Programm getroffen.",
    sources: [
      ["Regierungsportal M-V · Vereinbarung zur Verlängerung des Fifty-Fifty-Programms, 22. Oktober", "https://mecklenburg-vorpommern.de/aktuelles/presse/pressemitteilung/mv-filmfoerderung-und-zdf-setzen-erfolgreiche-kooperation-fort"]
    ]
  },
  ...[
    {number: 109, page: 2, origin: "government", title: "Das Dauergrünlanderhaltungsgesetz aufheben",
      summary: "Die Landesregierung legt einen Gesetzentwurf zur Aufhebung des Landesgesetzes vor, das die Erhaltung von Dauergrünland regelt. Die Tagesordnung sieht eine erste Lesung vor."},
    {number: 110, page: 5, origin: "coalition", names: fundingInquiryApplicants, title: "Den Einsatz von Fraktionsmitteln und Fraktionspersonal untersuchen",
      summary: "29 Abgeordnete von SPD, Die Linke und Bündnis 90/Die Grünen beantragen einen Untersuchungsausschuss zum Einsatz von Fraktionsmitteln und Personal sowie zum Schutz demokratischer Beteiligung."},
    {number: 111, page: 6, origin: "coalition", title: "Beschlüsse der Ostseeparlamentarierkonferenz aufgreifen",
      summary: "Die drei Fraktionen beantragen eine Entschließung zur Umsetzung der Beschlüsse der 35. Ostseeparlamentarierkonferenz in Lübeck."},
    {number: 112, page: 6, origin: "coalition", title: "Beschlüsse des Parlamentsforums Südliche Ostsee aufgreifen",
      summary: "Die drei Fraktionen beantragen eine Entschließung zur Umsetzung von Beschlüssen des 22. Parlamentsforums Südliche Ostsee in Schwerin."},
    {number: 113, page: 4, origin: "coalition", title: "Die Pflegereform ohne Leistungskürzungen gestalten",
      summary: "Die drei Fraktionen wollen sich gegen Einsparungen in der Pflege wenden, die den Zugang zu Leistungen erschweren. Der Antrag ist zusammen mit dem Antrag zum Pflegegrad 1 zur Beratung vorgesehen."},
    {number: 114, page: 5, origin: "coalition", title: "Mutterschutz für Selbstständige finanziell absichern",
      summary: "Der gemeinsame Antrag fordert finanzielle Absicherung während des Mutterschutzes auch für selbstständig arbeitende Frauen."},
    {number: 115, page: 5, origin: "coalition", title: "Vereine bei GEMA-Gebühren und Umsatzsteuer entlasten",
      summary: "Die drei Fraktionen beantragen eine unkomplizierte Erstattung von GEMA-Gebühren und mehr Rechtssicherheit bei der Umsatzbesteuerung von Vereinen.",
      relatedItem: "MV26-06-124"},
    {number: 116, page: 2, origin: "opposition", title: "Den Grunderwerbsteuersatz ändern",
      summary: "Die AfD-Fraktion legt einen Gesetzentwurf zur Änderung des Landesgesetzes über den Steuersatz beim Erwerb von Grundstücken und Immobilien vor. Die Tagesordnung sieht eine erste Lesung vor."},
    {number: 117, page: 2, origin: "opposition", title: "Die Landesverfassung ändern",
      summary: "Die AfD-Fraktion hat einen Entwurf zur Änderung der Landesverfassung eingebracht. Die vorläufige Tagesordnung nennt den Entwurf und die erste Lesung, führt die konkreten Änderungen aber nicht aus."},
    {number: 118, page: 7, origin: "opposition", title: "Den weiteren Windkraftausbau im Land stoppen",
      summary: "Die AfD-Fraktion beantragt, den weiteren Ausbau der Windkraft in Mecklenburg-Vorpommern zu stoppen."},
    {number: 119, page: 6, origin: "opposition", title: "Die Haushaltslage prüfen und einen Nachtragshaushalt vorbereiten",
      summary: "Die AfD-Fraktion fordert eine Bestandsaufnahme der Landesfinanzen und die Vorbereitung eines Nachtragshaushalts."},
    {number: 120, page: 7, origin: "opposition", title: "Familienfreundliche Politik im Land stärker fördern",
      summary: "Die AfD-Fraktion legt einen Antrag zur Familienpolitik vor. Die vorläufige Tagesordnung benennt das Thema, führt einzelne Maßnahmen aber nicht aus."},
    {number: 121, page: 7, origin: "opposition", title: "Einheitliche Eildienstregeln für Anträge auf Abschiebungshaft schaffen",
      summary: "Die AfD-Fraktion fordert ein landesweit einheitliches Verfahren zur Beantragung von Abschiebungshaft außerhalb der regulären Dienstzeiten."},
    {number: 122, page: 4, origin: "opposition", title: "Entlastungsleistungen bei Pflegegrad 1 sichern",
      summary: "Die AfD-Fraktion beantragt, Entlastungsleistungen für Pflegebedürftige mit Pflegegrad 1 zu sichern und Versorgungslücken zu verhindern."},
    {number: 123, page: 6, origin: "opposition", title: "Schlachtkapazitäten im Land sichern",
      summary: "Die AfD-Fraktion beantragt, auf ausreichende Schlachtkapazitäten in Mecklenburg-Vorpommern hinzuwirken."},
    {number: 124, page: 7, origin: "opposition", title: "Den NDR-Staatsvertrag kündigen",
      summary: "Die AfD-Fraktion beantragt, den Staatsvertrag über den Norddeutschen Rundfunk zu kündigen."}
  ].map(scheduledLandtagMotion)
];
