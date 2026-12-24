"use strict";

const initiativeTopics = commonInitiativeTopics;

const coalitionApplicants = ["SPD", "Die Linke", "Bündnis 90/Die Grünen"];
const octoberPlenary = "https://www.dokumentation.landtag-mv.de/parldok/dokument/72331";
const decemberAgenda = "https://www.landtag-mv.de/fileadmin/1.Abteilung_P/PD1_Parlamentssekretariat_Aeltestenrat/Tagesordnungen_9._WP/TO-3-4-Sitzung.pdf";
const decemberThird = "https://www.dokumentation.landtag-mv.de/parldok/dokument/72662";
const decemberFourth = "https://www.dokumentation.landtag-mv.de/parldok/dokument/72687";
const federalMotion = "https://dserver.bundestag.de/brd/2026/0741-26.pdf";
const federalDecision = "https://dserver.bundestag.de/brd/2026/0741-26B.pdf#page=3";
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

const decemberDecisions = {
  109: [5, "open", "An den Agrarausschuss überwiesen", "Der Landtag überwies den Regierungsentwurf nach der ersten Lesung an den Agrarausschuss."],
  110: [6, "successful", "Untersuchungsausschuss beschlossen", "Der Landtag nahm den geänderten Einsetzungsantrag mit 35 zu 30 Stimmen an."],
  111: [8, "successful", "Entschließung angenommen", "Der Landtag nahm den Antrag zur Ostseeparlamentarierkonferenz an. Die Umsetzung der einzelnen Beschlüsse steht gesondert an."],
  112: [8, "successful", "Entschließung angenommen", "Der Landtag nahm den Antrag zum Parlamentsforum Südliche Ostsee an. Die Umsetzung der einzelnen Beschlüsse steht gesondert an."],
  113: [5, "successful", "Entschließung angenommen", "Der Landtag nahm die Ziffern I, II und III Nummern 1 bis 6 an. Die Bundesreform ist ein eigenes Gesetzgebungsverfahren."],
  114: [7, "successful", "Antrag angenommen", "Der Landtag nahm den Antrag an. Eine neue bundesrechtliche Absicherung des Mutterschutzes ist damit noch nicht wirksam."],
  115: [7, "successful", "Antrag angenommen", "Der Landtag nahm den Antrag an. Das Sozialministerium kündigte Gespräche mit der GEMA an. Vertrag und tatsächliche Entlastung stehen aus."],
  116: [5, "open", "Zweite Lesung steht aus", "Der Landtag lehnte die Überweisung ab. Der Gesetzentwurf selbst ist damit nicht entschieden und wird spätestens nach drei Monaten zur zweiten Lesung aufgerufen."],
  117: [5, "open", "Zweite Lesung steht aus", "Der Landtag lehnte die Überweisung ab. Der Gesetzentwurf selbst ist damit nicht entschieden und wird spätestens nach drei Monaten zur zweiten Lesung aufgerufen."],
  118: [9, "unsuccessful", "Antrag abgelehnt"],
  119: [8, "unsuccessful", "Antrag abgelehnt"],
  120: [9, "unsuccessful", "Antrag abgelehnt"],
  121: [9, "unsuccessful", "Antrag abgelehnt"],
  122: [5, "unsuccessful", "Antrag abgelehnt"],
  123: [2, "open", "Auf Januar 2027 verschoben", "Der Landtag setzte den Antrag von der Dezember-Tagesordnung ab und beschloss, ihn im Januar erneut aufzurufen."],
  124: [10, "unsuccessful", "Antrag abgelehnt"]
};

function decemberLandtagMotion({number, page, origin, topics, title, summary, names, relatedItem}) {
  const actors = origin === "coalition" ? coalitionApplicants : origin === "opposition"
    ? oppositionApplicants : ["Landesregierung Mecklenburg-Vorpommern"];
  const [decisionPage, result, stage, resultNote = "Der Landtag lehnte den Antrag am 17. Dezember ab."] = decemberDecisions[number];
  const firstDay = [109, 116, 117].includes(number);
  const protocol = firstDay ? decemberThird : decemberFourth;
  return {
    id: `landtag-9-${number}`, title, origins: [origin], topics, actors, individualApplicants: names, relatedItem,
    date: firstDay ? "2026-12-16" : "2026-12-17",
    stage, summary, result, resultNote,
    sources: [
      [`Landtag M-V · Beschlussprotokoll, S. ${decisionPage}`, `${protocol}#page=${decisionPage}`],
      [`Landtag M-V · Drucksache 9/${number} auf der Tagesordnung, S. ${page}`, `${decemberAgenda}#page=${page}`]
    ]
  };
}

const termInitiatives = [
  {
    id: "bundesrat-741-26",
    title: "Eine gemeinsame Arbeitsgruppe zum rechtlichen Umgang mit der AfD einrichten",
    topics: ["parliament", "interior"],
    origins: ["government"],
    actors: ["Hamburg", "Baden-Württemberg", "Berlin", "Bremen", "Landesregierung Mecklenburg-Vorpommern",
      "Niedersachsen", "Nordrhein-Westfalen", "Rheinland-Pfalz", "Saarland", "Schleswig-Holstein"],
    date: "2026-12-21",
    stage: "Bundesregierung berät über das weitere Vorgehen",
    summary: "Eine Arbeitsgruppe von Bund und Ländern soll ergebnisoffen prüfen, welche rechtlichen Schritte gegenüber der AfD in Betracht kommen.",
    result: "partial",
    resultNote: "Der Bundesrat forderte am 18. Dezember die Einrichtung der Arbeitsgruppe. Am 21. Dezember bestätigte die Bundesregierung, dass sie das weitere Vorgehen einschließlich des Alternativvorschlags des Bundesinnenministers berät. Die Einsetzung bleibt offen. Der Bundesrat nennt den 1. November 2027 als gewünschten Termin für das Prüfergebnis.",
    sources: [
      ["Bundesrat · Beschlossene Entschließung vom 18. Dezember, Drucksache 741/26", federalDecision],
      ["Bundesrat · Antrag und vollständige Liste der Antragsteller, Drucksache 741/26", federalMotion + "#page=1"],
      ["Staatskanzlei M-V · Gemeinsame Bundesratsinitiative vom 8. Dezember 2026", "https://www.land-mv.de/aktuelles/presse/pressemitteilung/bundesratsinitiative-voraussetzungen-fuer-afd-verbot"],
      ["Bundesregierung · Pressekonferenz vom 21. Dezember zum weiteren Vorgehen", "https://www.bundesregierung.de/breg-de/aktuelles/regierungspressekonferenz-vom-21-dezember-2026-2467578"],
      ["Medienbericht · Tagesschau vom 21. Dezember zum Alternativvorschlag", "https://www.tagesschau.de/inland/innenpolitik/afd-bundesregierung-arbeitsgruppe-verbotsverfahren-100.html"]
    ]
  },
  {
    id: "landtag-9-12",
    title: "Verhaltensregeln und Entschädigung der Abgeordneten neu regeln",
    topics: ["parliament"],
    origins: ["coalition"],
    actors: coalitionApplicants,
    date: "2026-12-16",
    stage: "Landtag beschließt Gesetz",
    summary: "Der Gesetzentwurf sieht strengere Verhaltensregeln, Ordnungsgelder sowie Änderungen bei Rechenschaftspflichten, Entschädigung und Kostenpauschalen vor.",
    result: "successful",
    resultNote: "Der Landtag nahm den Entwurf in der Fassung der Beschlussempfehlung 9/132 an und lehnte die Änderungsanträge 9/146 bis 9/153 ab. Die Verkündung ist gesondert zu prüfen.",
    sources: [
      ["Landtag M-V · Schlussabstimmung, TOP 3", decemberThird + "#page=4"],
      ["Landtag M-V · Zweite Lesung und Schlussabstimmung auf der vorläufigen Tagesordnung, S. 2", decemberAgenda + "#page=2"],
      ["Landtag M-V · Erste Lesung der Drucksache 9/12, Plenarprotokoll 9/1, S. 17", octoberPlenary + "#page=17"],
      ["Rechtsausschuss · Anhörung vom 25. November 2026", "https://www.landtag-mv.de/plenum-und-ausschuesse/staendige-ausschuesse/rechtsausschuss/anhoerungen"],
      ["Finanzausschuss · Beratung vom 2. Dezember 2026", "https://www.landtag-mv.de/aktuelles/artikel/der-finanzausschuss-hat-sich-konstituiert-1"]
    ]
  },
  {
    id: "demokratie-bildungsangebote",
    title: "Demokratiestärkende Bildungs- und Beratungsangebote absichern",
    topics: ["parliament", "social"],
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
      ["WeAct · Originalpetition an die Landesregierung und die Parteien", "https://weact.campact.de/petitions/demokratie-beginnt-vor-ort-sichert-bildungs-beratungs-und-beteiligungsangebote"],
      ["Netzwerk für Demokratie und Courage · Forderungen des Netzwerks und Link zur Petition", "https://www.netzwerk-courage.de/offener-brief-mv/"]
    ]
  },
  {
    id: "landtag-9-1",
    title: "Eine Geschäftsordnung für den neuen Landtag beschließen",
    topics: ["parliament"],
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
    id: "landtag-9-21",
    title: "Den Auftrag der Kommission zum Bevölkerungsschutz ändern",
    topics: ["interior"],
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
    id: "landtag-9-13",
    title: "Eine Kommission für Krisenvorsorge und Bevölkerungsschutz einsetzen",
    topics: ["interior"],
    origins: ["coalition"],
    actors: coalitionApplicants,
    date: "2026-12-17",
    stage: "Vorsitz und Stellvertretungen gewählt",
    summary: "Eine Enquete-Kommission soll untersuchen, wie Mecklenburg-Vorpommern sich besser auf Krisen und Katastrophen vorbereiten kann.",
    result: "successful",
    resultNote: "Nach der Einsetzung im Oktober wählte der Landtag Hannes Möller zum Vorsitzenden sowie Nadine Julitz und Jannik Schreiber zu seinen Stellvertretungen. Die Empfehlungen der Kommission stehen noch aus.",
    relatedItem: "MV26-12-084",
    sources: [
      ["Landtag M-V · Beschluss zum Einsetzungsantrag 9/13, Plenarprotokoll 9/1, S. 33", octoberPlenary + "#page=33"],
      ["Landtag M-V · Wahl des Kommissionsvorsitzes, TOP 9", decemberFourth + "#page=3"]
    ]
  },
  {
    id: "landtag-9-79",
    title: "Die Corona-Krisenpolitik des Landes parlamentarisch untersuchen",
    topics: ["health", "parliament"], origins: ["opposition"], actors: oppositionApplicants, individualApplicants: covidInquiryApplicants,
    date: "2026-12-16",
    stage: "Im Dezemberplenum von der Tagesordnung abgesetzt",
    summary: "32 Abgeordnete der AfD beantragen einen Untersuchungsausschuss zu Entscheidungen und Maßnahmen der Landesregierung während der Corona-Pandemie.",
    result: "open",
    resultNote: "Der Landtag überwies den Antrag am 16. November an den Rechtsausschuss. Am 16. Dezember wurde der Punkt von der Tagesordnung abgesetzt, weil die Beschlussempfehlung noch ausstand.",
    sources: [
      ["Landtag M-V · Einsetzungsantrag, Drucksache 9/79", "https://www.dokumentation.landtag-mv.de/parldok/dokument/72410"],
      ["Landtag M-V · Überweisung an den Rechtsausschuss, Plenarprotokoll 9/2, S. 18", "https://www.dokumentation.landtag-mv.de/parldok/dokument/72417#page=18"],
      ["Landtag M-V · Absetzung von der Tagesordnung, TOP 7", decemberThird + "#page=6"]
    ]
  },
  {
    id: "petition-pruef-mv",
    title: "Die Landespolitik zur Prüfung eines AfD-Verbotsverfahrens bewegen",
    topics: ["parliament", "interior"],
    origins: ["civic", "associations"],
    actorLabel: "Petition gestartet von",
    actors: ["PRÜF MV und weitere Bündnispartner"],
    date: "2026-12-18",
    stage: "Petition übergeben, Bundesrat fasst Entschließung",
    summary: "Ein zivilgesellschaftliches Bündnis fordert, dass Mecklenburg-Vorpommern sich für die Prüfung eines AfD-Verbotsverfahrens einsetzt.",
    result: "partial",
    resultNote: "Die Übergabe an Vertreter der späteren Koalitionsfraktionen ist belegt. Mecklenburg-Vorpommern trug den Antrag mit. Der Bundesrat hat die Bundesregierung aufgefordert, die Arbeitsgruppe gemeinsam mit den Ländern einzurichten. Die Einsetzung und ein ursächlicher Zusammenhang mit der Petition sind offen.",
    sources: [
      ["NDR · Anliegen und Übergabe der Petition, 3. November", "https://www.tagesschau.de/inland/regional/mecklenburgvorpommern/kundgebung-in-schwerin-initiative-fordert-afd-verbot,mvregioschwerin-6358.html"],
      ["Bundesrat · Entschließung vom 18. Dezember, Drucksache 741/26", federalDecision]
    ]
  },
  {
    id: "digitalstrategien-kultur",
    title: "Sechs Kultureinrichtungen bei eigenen Digitalstrategien unterstützen",
    topics: ["culture"],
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
    id: "schornsteinfeger-verwaltungsgebuehren",
    title: "Verwaltungsgebühren im Schornsteinfegerwesen neu festsetzen",
    topics: ["economy"],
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
    id: "filmfoerderung-fifty-fifty",
    title: "Die gemeinsame Filmförderung von MV und ZDF bis 2028 verlängern",
    topics: ["culture"],
    origins: ["institutions"],
    actorLabel: "Vertragspartner",
    actors: ["MV Filmförderung", "ZDF"],
    date: "2026-10-22",
    stage: "Verlängerung vereinbart",
    summary: "Die MV Filmförderung und das ZDF führen ihre Zusammenarbeit für Nachwuchsfilmproduktionen nach dem Fifty-Fifty-Modell fort.",
    result: "successful",
    resultNote: "Die beteiligten Einrichtungen haben die Fortsetzung bis 2028 vereinbart. Einzelne Förderentscheidungen werden im Programm getroffen.",
    sources: [
      ["Regierungsportal M-V · Vereinbarung zur Verlängerung des Fifty-Fifty-Programms, 22. Oktober", "https://mecklenburg-vorpommern.de/aktuelles/presse/pressemitteilung/mv-filmfoerderung-und-zdf-setzen-erfolgreiche-kooperation-fort"],
      ["Regierungsportal M-V · Landesweiter Förderauftrag der MV Filmförderung", "https://www.mecklenburg-vorpommern.de/seite/mv-filmfoerderung-gmbh"]
    ]
  },
  ...[
    {number: 109, page: 2, origin: "government", topics: ["agriculture", "environment"], title: "Das Dauergrünlanderhaltungsgesetz aufheben",
      summary: "Die Landesregierung legt einen Gesetzentwurf zur Aufhebung des Landesgesetzes vor, das die Erhaltung von Dauergrünland regelt. Die Tagesordnung sieht eine erste Lesung vor."},
    {number: 110, page: 5, origin: "coalition", topics: ["parliament"], names: fundingInquiryApplicants, title: "Den Einsatz von Fraktionsmitteln und Fraktionspersonal untersuchen",
      summary: "29 Abgeordnete von SPD, Die Linke und Bündnis 90/Die Grünen beantragen einen Untersuchungsausschuss zum Einsatz von Fraktionsmitteln und Personal sowie zum Schutz demokratischer Beteiligung."},
    {number: 111, page: 6, origin: "coalition", topics: ["europe"], title: "Beschlüsse der Ostseeparlamentarierkonferenz aufgreifen",
      summary: "Die drei Fraktionen beantragen eine Entschließung zur Umsetzung der Beschlüsse der 35. Ostseeparlamentarierkonferenz in Lübeck."},
    {number: 112, page: 6, origin: "coalition", topics: ["europe"], title: "Beschlüsse des Parlamentsforums Südliche Ostsee aufgreifen",
      summary: "Die drei Fraktionen beantragen eine Entschließung zur Umsetzung von Beschlüssen des 22. Parlamentsforums Südliche Ostsee in Schwerin."},
    {number: 113, page: 4, origin: "coalition", topics: ["health"], title: "Die Pflegereform ohne Leistungskürzungen gestalten",
      summary: "Die drei Fraktionen wollen sich gegen Einsparungen in der Pflege wenden, die den Zugang zu Leistungen erschweren. Der Antrag ist zusammen mit dem Antrag zum Pflegegrad 1 zur Beratung vorgesehen."},
    {number: 114, page: 5, origin: "coalition", topics: ["social", "economy"], title: "Mutterschutz für Selbstständige finanziell absichern",
      summary: "Der gemeinsame Antrag fordert finanzielle Absicherung während des Mutterschutzes auch für selbstständig arbeitende Frauen."},
    {number: 115, page: 5, origin: "coalition", topics: ["social", "finance"], title: "Vereine bei GEMA-Gebühren und Umsatzsteuer entlasten",
      summary: "Die drei Fraktionen beantragen eine unkomplizierte Erstattung von GEMA-Gebühren und mehr Rechtssicherheit bei der Umsatzbesteuerung von Vereinen.",
      relatedItem: "MV26-06-124"},
    {number: 116, page: 2, origin: "opposition", topics: ["finance", "housing"], title: "Den Grunderwerbsteuersatz ändern",
      summary: "Die AfD-Fraktion legt einen Gesetzentwurf zur Änderung des Landesgesetzes über den Steuersatz beim Erwerb von Grundstücken und Immobilien vor. Die Tagesordnung sieht eine erste Lesung vor."},
    {number: 117, page: 2, origin: "opposition", topics: ["parliament", "interior"], title: "Die Landesverfassung ändern",
      summary: "Die AfD-Fraktion hat einen Entwurf zur Änderung der Landesverfassung eingebracht. Die vorläufige Tagesordnung nennt den Entwurf und die erste Lesung, führt die konkreten Änderungen aber nicht aus."},
    {number: 118, page: 7, origin: "opposition", topics: ["environment"], title: "Den weiteren Windkraftausbau im Land stoppen",
      summary: "Die AfD-Fraktion beantragt, den weiteren Ausbau der Windkraft in Mecklenburg-Vorpommern zu stoppen."},
    {number: 119, page: 6, origin: "opposition", topics: ["finance"], title: "Die Haushaltslage prüfen und einen Nachtragshaushalt vorbereiten",
      summary: "Die AfD-Fraktion fordert eine Bestandsaufnahme der Landesfinanzen und die Vorbereitung eines Nachtragshaushalts."},
    {number: 120, page: 7, origin: "opposition", topics: ["social"], title: "Familienfreundliche Politik im Land stärker fördern",
      summary: "Die AfD-Fraktion legt einen Antrag zur Familienpolitik vor. Die vorläufige Tagesordnung benennt das Thema, führt einzelne Maßnahmen aber nicht aus."},
    {number: 121, page: 7, origin: "opposition", topics: ["migration", "interior"], title: "Einheitliche Eildienstregeln für Anträge auf Abschiebungshaft schaffen",
      summary: "Die AfD-Fraktion fordert ein landesweit einheitliches Verfahren zur Beantragung von Abschiebungshaft außerhalb der regulären Dienstzeiten."},
    {number: 122, page: 4, origin: "opposition", topics: ["health"], title: "Entlastungsleistungen bei Pflegegrad 1 sichern",
      summary: "Die AfD-Fraktion beantragt, Entlastungsleistungen für Pflegebedürftige mit Pflegegrad 1 zu sichern und Versorgungslücken zu verhindern."},
    {number: 123, page: 6, origin: "opposition", topics: ["agriculture", "economy"], title: "Schlachtkapazitäten im Land sichern",
      summary: "Die AfD-Fraktion beantragt, auf ausreichende Schlachtkapazitäten in Mecklenburg-Vorpommern hinzuwirken."},
    {number: 124, page: 7, origin: "opposition", topics: ["culture"], title: "Den NDR-Staatsvertrag kündigen",
      summary: "Die AfD-Fraktion beantragt, den Staatsvertrag über den Norddeutschen Rundfunk zu kündigen."}
  ].map(decemberLandtagMotion)
];
