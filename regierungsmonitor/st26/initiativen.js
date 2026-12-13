"use strict";

const initiativeTopics = {
  ...commonInitiativeTopics,
  education: "Kita und Bildung",
  municipal: "Kommunen und Verwaltung"
};

const stNovemberPlenary = "https://www.landtag.sachsen-anhalt.de/3-sitzungsperide";
const stDecemberAgenda = "https://www.landtag.sachsen-anhalt.de/5-sitzungsperiode-1";
const stPrintRoot = "https://www.landtag.sachsen-anhalt.de/fileadmin/files/drs/wp9/drs/";

const termInitiatives = [
  {
    id: "landtag-9-184",
    title: "Rundfunkstaatsverträge kündigen",
    topics: ["culture"],
    origins: ["governing"],
    actors: ["AfD-Fraktion"],
    date: "2026-12-11",
    stage: "Beratung für den 16. Dezember vorgesehen",
    summary: "Die AfD-Fraktion fordert die Landesregierung auf, die Rundfunkstaatsverträge zum nächstmöglichen Zeitpunkt zu kündigen. Aus ihrer Sicht soll das eine grundlegende Neuordnung des öffentlich-rechtlichen Rundfunks ermöglichen.",
    result: "open",
    resultNote: "Der Antrag ist eingereicht und steht auf der Tagesordnung. Ein Beschluss des Landtags und Kündigungserklärungen des Landes stehen aus.",
    relatedItem: "ST26-15-003",
    sources: [
      ["Landtag Sachsen-Anhalt · Antrag, Drucksache 9/184", stPrintRoot + "d0184aan.pdf"],
      ["Landtag Sachsen-Anhalt · Dezemberplenum, TOP 11 a", stDecemberAgenda]
    ]
  },
  {
    id: "landtag-9-190",
    title: "Tatsächliche Einnahmen und Ausgaben des Landes monatlich veröffentlichen",
    topics: ["finance", "parliament"],
    origins: ["opposition"],
    actors: ["SPD-Fraktion"],
    date: "2026-12-11",
    stage: "Beratung für den 16. Dezember vorgesehen",
    summary: "Die SPD-Fraktion will die tatsächlichen Einnahmen und Ausgaben des Landes jeden Monat veröffentlichen und den digitalen Landeshaushalt ausbauen. Dadurch soll leichter nachvollziehbar sein, wie der beschlossene Haushalt umgesetzt wird.",
    result: "open",
    resultNote: "Der Landtag hat den Antrag auf die Tagesordnung gesetzt. Eine Entscheidung und die Einführung der monatlichen Veröffentlichung stehen aus.",
    relatedItem: "ST26-16-009",
    sources: [
      ["Landtag Sachsen-Anhalt · Antrag, Drucksache 9/190", stPrintRoot + "d0190san.pdf"],
      ["Landtag Sachsen-Anhalt · Dezemberplenum, TOP 21", stDecemberAgenda]
    ]
  },
  {
    id: "landtag-9-158",
    title: "Kommunalrecht vereinfachen und die Aufsicht neu ordnen",
    topics: ["municipal"],
    origins: ["government", "associations"],
    actors: ["Geschäftsführende Landesregierung vor dem 8. Dezember 2026"],
    actorLabel: "Vorgelegt von",
    date: "2026-12-11",
    stage: "Erste Beratung für den 15. Dezember vorgesehen",
    summary: "Die vorherige Landesregierung hat einen Entwurf der kommunalen Spitzenverbände eingebracht. Er soll die Kommunalaufsicht neu ordnen und Gemeinden von Schriftform-, Anzeige- und Berichtspflichten entlasten.",
    result: "open",
    resultNote: "Der Gesetzentwurf steht zur ersten Beratung auf der Tagesordnung. Ein Beschluss liegt noch nicht vor.",
    sources: [
      ["Landtag Sachsen-Anhalt · Gesetzentwurf, Drucksache 9/158", stPrintRoot + "d0158lge.pdf"],
      ["Landtag Sachsen-Anhalt · Dezemberplenum, TOP 14", stDecemberAgenda]
    ]
  },
  {
    id: "landtag-9-187",
    title: "Frauenhäuser und Beratungsstellen dauerhaft finanzieren",
    topics: ["social"],
    origins: ["opposition"],
    actors: ["SPD-Fraktion"],
    date: "2026-12-11",
    stage: "Beratung für den 16. Dezember vorgesehen",
    summary: "Die SPD-Fraktion will Frauenhäuser, Beratungsstellen und weitere Hilfen für von Gewalt betroffene Frauen und Mädchen dauerhaft finanzieren und nach Bedarf ausbauen.",
    result: "open",
    resultNote: "Der Antrag steht zur Beratung an. Über die geforderte Absicherung und Finanzierung ist noch nicht entschieden.",
    sources: [
      ["Landtag Sachsen-Anhalt · Antrag, Drucksache 9/187", stPrintRoot + "d0187san.pdf"],
      ["Landtag Sachsen-Anhalt · Dezemberplenum, TOP 8", stDecemberAgenda]
    ]
  },
  {
    id: "landtag-9-62",
    title: "Geschwisterbonus fortführen und beitragsfreie Kitas ab 2029 vorbereiten",
    topics: ["education", "social", "finance"],
    origins: ["beforeGovernment"],
    actors: ["AfD-Fraktion", "BSW-Fraktion"],
    date: "2026-11-18",
    stage: "Landtag hat den Antrag angenommen",
    summary: "Die beiden Fraktionen wollten die Entlastung für Familien mit mehreren Kindern zunächst fortführen. Ab 2029 soll beitragsfreie Kinderbetreuung für alle Familien eingeführt werden, wobei das Land die Einnahmeausfälle der Kommunen ausgleichen soll.",
    result: "successful",
    resultNote: "Der beantragte Auftrag an die Landesregierung wurde am 18. November beschlossen. Für die Beitragsfreiheit braucht es noch eine wirksame gesetzliche Regelung und eine gesicherte Finanzierung.",
    relatedItem: "ST26-01-013",
    sources: [
      ["Landtag Sachsen-Anhalt · Antrag, Drucksache 9/62", stPrintRoot + "d0062ran.pdf"],
      ["Landtag Sachsen-Anhalt · Abstimmung über den Geschwisterbonus und den Übergang zur Beitragsfreiheit", "https://www.landtag.sachsen-anhalt.de/artikel/kita-gebuehren"]
    ]
  },
  {
    id: "landtag-9-77",
    title: "Geschwisterbonus um ein Jahr verlängern und den Personalschlüssel in den Blick nehmen",
    topics: ["education", "social"],
    origins: ["beforeGovernment"],
    actors: ["CDU-Fraktion"],
    date: "2026-11-18",
    stage: "Landtag hat den Antrag abgelehnt",
    summary: "Der CDU-Antrag wollte die bestehende Geschwisterregelung zunächst um ein Jahr verlängern und Verbesserungen beim Personalschlüssel in der Kindertagesbetreuung anstoßen.",
    result: "unsuccessful",
    resultNote: "Der Landtag hat diesen Antrag am 18. November abgelehnt. Im selben Tagesordnungspunkt nahm er den eigenständigen Antrag 9/62 an.",
    sources: [
      ["Landtag Sachsen-Anhalt · Antrag, Drucksache 9/77", stPrintRoot + "d0077can.pdf"],
      ["Landtag Sachsen-Anhalt · Novemberplenum, Ergebnis zu TOP 2 e", stNovemberPlenary]
    ]
  },
  {
    id: "landtag-9-78",
    title: "Mindestens neun Millionen Euro aus der Feuerschutzsteuer an Kommunen auszahlen",
    topics: ["interior", "finance", "municipal"],
    origins: ["beforeGovernment"],
    actors: ["AfD-Fraktion"],
    date: "2026-11-18",
    stage: "Nach erster Beratung an die Ausschüsse überwiesen",
    summary: "Die AfD-Fraktion will die gesetzliche Mindestauszahlung an Städte und Gemeinden von drei auf neun Millionen Euro im Jahr erhöhen. Das Geld soll den kommunalen Brandschutz finanzieren.",
    result: "open",
    resultNote: "Der Gesetzentwurf und ein Änderungsantrag gingen an den Innen- und den Finanzausschuss. Ein Gesetzesbeschluss steht aus.",
    relatedItem: "ST26-06-023",
    sources: [
      ["Landtag Sachsen-Anhalt · Gesetzentwurf, Drucksache 9/78", stPrintRoot + "d0078age.pdf"],
      ["Landtag Sachsen-Anhalt · Novemberplenum, Ergebnis zu TOP 11", stNovemberPlenary]
    ]
  },
  {
    id: "landtag-9-81",
    title: "Direkte Demokratie und Bürgerbeteiligung erleichtern",
    topics: ["parliament", "municipal"],
    origins: ["beforeGovernment"],
    actors: ["Fraktion Bündnis 90/Die Grünen"],
    date: "2026-11-18",
    stage: "Nach erster Beratung an die Ausschüsse überwiesen",
    summary: "Die Grünen wollen unter anderem Altersgrenzen und die erforderliche Zahl an Unterstützungsunterschriften für einzelne Verfahren senken. Der Entwurf sieht auch Regeln für Bürgerräte und einen Bürgerbeauftragten vor.",
    result: "open",
    resultNote: "Der Entwurf wird im Innenausschuss sowie mitberatend im Rechts- und Finanzausschuss behandelt. Ein Gesetzesbeschluss steht aus.",
    relatedItem: "ST26-08-009",
    sources: [
      ["Landtag Sachsen-Anhalt · Gesetzentwurf, Drucksache 9/81", stPrintRoot + "d0081gge.pdf"],
      ["Landtag Sachsen-Anhalt · Novemberplenum, Ergebnis zu TOP 5", stNovemberPlenary]
    ]
  }
];
