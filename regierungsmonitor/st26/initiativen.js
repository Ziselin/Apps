"use strict";

const initiativeTopics = {
  ...commonInitiativeTopics,
  education: "Kita und Bildung",
  municipal: "Kommunen und Verwaltung"
};

const stConstituentPlenary = "https://www.landtag.sachsen-anhalt.de/1-sitzungsperiode";
const stOctoberPlenary = "https://www.landtag.sachsen-anhalt.de/2-sitzungsperiode-1";
const stNovemberPlenary = "https://www.landtag.sachsen-anhalt.de/3-sitzungsperide";
const stDecemberAgenda = "https://www.landtag.sachsen-anhalt.de/5-sitzungsperiode-1";
const stPrintRoot = "https://www.landtag.sachsen-anhalt.de/fileadmin/files/drs/wp9/drs/";
const stPersonnelReport = "https://www.mdr.de/nachrichten/deutschland/politik/afd-lehrer-polizisten-reichardt-buettner,video-klartext-haushaltssperre-einstellungsstopp-100.html";
const stCabinetPressReport = "https://www.mdr.de/nachrichten/sachsen-anhalt/landespolitik/neue-regierung-kuendigung-staatsvertraege,landespressekonferenz-kabinett-100.html";

const termInitiatives = [
  {
    id: "landtag-9-183",
    title: "Mitglied und Vizepräsidenten des Landesverfassungsgerichts wählen",
    topics: ["parliament", "interior"],
    origins: ["institutions"],
    actors: ["Ausschuss für Recht, Verfassung und Verbraucherschutz"],
    actorLabel: "Vorgeschlagen von",
    date: "2026-12-15",
    stage: "Wahlvorschlag erhält die erforderliche Mehrheit",
    summary: "Der Rechtsausschuss schlug Heidi Völker-Clausen als Mitglied und Volker Buchloh als Vizepräsidenten des Landesverfassungsgerichts vor.",
    result: "successful",
    resultNote: "Der Landtag wählte beide Vorgeschlagenen. Heidi Völker-Clausen wurde am selben Sitzungstag vereidigt.",
    relatedItem: "ST26-07-005",
    sources: [
      ["Landtag Sachsen-Anhalt · Wahlvorschlag, Drucksache 9/183", stPrintRoot + "d0183vwv.pdf"],
      ["Landtag Sachsen-Anhalt · Wahlergebnis, TOP 4", stDecemberAgenda + "#section-inner-tops04-4783"],
      ["Landtag Sachsen-Anhalt · Vereidigung, TOP 22", stDecemberAgenda + "#section-inner-tops06-4801"]
    ]
  },
  {
    id: "landtag-9-204",
    title: "Eine Landesstrategie zur psychischen Gesundheit junger Menschen erarbeiten",
    topics: ["health", "social", "education"],
    origins: ["opposition"],
    actors: ["Fraktion Die Linke"],
    date: "2026-12-16",
    stage: "Mit dem SPD-Antrag an den Sozialausschuss überwiesen",
    summary: "Die Linke schlägt eine ressortübergreifende Strategie für die psychische Gesundheit junger Menschen vor. Sie fordert unter anderem, bestehende Angebote zu sichern, Versorgungslücken zu erfassen und die Hilfen für Kinder psychisch oder suchterkrankter Eltern zu verbessern.",
    result: "open",
    resultNote: "Der Landtag überwies den Alternativantrag zusammen mit dem SPD-Antrag 9/188. Die Ausschussberatung, eine Entscheidung über die Strategie und ihre Finanzierung stehen aus.",
    sources: [
      ["Landtag Sachsen-Anhalt · Alternativantrag, Drucksache 9/204", stPrintRoot + "d0204daa.pdf"],
      ["Landtag Sachsen-Anhalt · Gemeinsame Überweisung, TOP 20", stDecemberAgenda + "#section-inner-tops19-4799"]
    ]
  },
  {
    id: "landtag-9-205",
    title: "Kunstfreiheit schützen und Kulturförderung an fachlichen Kriterien ausrichten",
    topics: ["culture", "parliament"],
    origins: ["opposition"],
    actors: ["CDU-Fraktion"],
    date: "2026-12-16",
    stage: "Landtag nimmt Alternativantrag mehrheitlich an",
    summary: "Die CDU fordert, das geltende Kulturfördergesetz umzusetzen, Kunstfreiheit und Eigenständigkeit zu schützen und Förderentscheidungen transparent und ohne parteipolitische oder weltanschauliche Vorgaben zu treffen.",
    result: "successful",
    resultNote: "Der Landtag nahm den Alternativantrag an und lehnte den Grünen-Antrag 9/160 ab. Wie die Landesregierung den Beschluss in der Förderpraxis berücksichtigt, bleibt zu prüfen.",
    relatedItem: "ST26-03-007",
    sources: [
      ["Landtag Sachsen-Anhalt · Alternativantrag, Drucksache 9/205", stPrintRoot + "d0205caa.pdf"],
      ["Landtag Sachsen-Anhalt · Beide Abstimmungen vom 16. Dezember, TOP 9", stDecemberAgenda + "#section-inner-tops12-4788"]
    ]
  },
  {
    id: "landtag-9-191",
    title: "Über die Risiken von Haushaltskürzungen debattieren",
    topics: ["finance", "culture", "education", "social"],
    origins: ["opposition"],
    actors: ["SPD-Fraktion"],
    date: "2026-12-15",
    stage: "Aktuelle Debatte durchgeführt",
    summary: "Die SPD-Fraktion ließ im Landtag darüber beraten, welche Folgen die Haushaltssperre und mögliche Kürzungen für Kultur, Wissenschaft, Sport, Vereine und soziale Angebote haben könnten.",
    result: "open",
    resultNote: "Die Debatte fand am 15. Dezember ohne Sachbeschluss statt. Entscheidungen über die Finanzierung einzelner Angebote oder Förderprogramme bleiben offen.",
    sources: [
      ["Landtag Sachsen-Anhalt · Antrag auf Aktuelle Debatte, Drucksache 9/191", stPrintRoot + "d0191sad.pdf"],
      ["Landtag Sachsen-Anhalt · Ablauf und Ergebnis, TOP 5", stDecemberAgenda + "#section-inner-tops05-4784"]
    ]
  },
  {
    id: "landtag-9-192",
    title: "Über Studiengebühren für ausländische Studierende debattieren",
    topics: ["education", "finance"],
    origins: ["opposition"],
    actors: ["CDU-Fraktion"],
    date: "2026-12-15",
    stage: "Aktuelle Debatte durchgeführt",
    summary: "Die CDU-Fraktion stellte Studiengebühren für ausländische Studierende zur Debatte. Sie verband das Thema mit der Finanzierung der Hochschulen und der Frage, wie Sachsen-Anhalt ausgebildete Fachkräfte im Land halten kann.",
    result: "open",
    resultNote: "Die Debatte fand am 15. Dezember ohne Sachbeschluss statt. Ein Gesetzentwurf und eine Entscheidung über Gebühren stehen aus.",
    sources: [
      ["Landtag Sachsen-Anhalt · Antrag auf Aktuelle Debatte, Drucksache 9/192", stPrintRoot + "d0192cad.pdf"],
      ["Landtag Sachsen-Anhalt · Ablauf und Ergebnis, TOP 6", stDecemberAgenda + "#section-inner-tops07-4785"]
    ]
  },
  {
    id: "landtag-9-193",
    title: "Über den Schutz der Zivilgesellschaft debattieren",
    topics: ["parliament", "social"],
    origins: ["opposition"],
    actors: ["Fraktion Bündnis 90/Die Grünen"],
    date: "2026-12-15",
    stage: "Aktuelle Debatte durchgeführt",
    summary: "Die Grünen beantragten eine Debatte darüber, wie Sachsen-Anhalt zivilgesellschaftliche Organisationen und demokratisches Engagement schützen kann. Anlass waren Berichte von Organisationen und Minderheitenvertretungen über Einschüchterungsversuche.",
    result: "open",
    resultNote: "Die Debatte fand am 15. Dezember ohne Sachbeschluss statt. Konkrete Landesmaßnahmen bleiben offen.",
    sources: [
      ["Landtag Sachsen-Anhalt · Antrag auf Aktuelle Debatte, Drucksache 9/193", stPrintRoot + "d0193gad.pdf"],
      ["Landtag Sachsen-Anhalt · Ablauf und Ergebnis, TOP 7", stDecemberAgenda + "#section-inner-tops08-4786"]
    ]
  },
  {
    id: "landtag-9-184",
    title: "Rundfunkstaatsverträge kündigen",
    topics: ["culture"],
    origins: ["governing"],
    actors: ["AfD-Fraktion"],
    date: "2026-12-22",
    stage: "Kabinett beauftragt Vorbereitung der Kündigungen",
    summary: "Die AfD-Fraktion fordert die Landesregierung auf, die Rundfunkstaatsverträge zum nächstmöglichen Zeitpunkt zu kündigen. Aus ihrer Sicht soll das eine grundlegende Neuordnung des öffentlich-rechtlichen Rundfunks ermöglichen.",
    result: "successful",
    resultNote: "Nach dem Landtagsbeschluss vom 16. Dezember erteilte der Ministerpräsident am 22. Dezember den Arbeitsauftrag. Auf der Pressekonferenz kündigte er ein Zustimmungsgesetz an. Nach Angaben von epd medien strebt er die Einbringung im Januar und den Beschluss im Februar 2027 an. Ein veröffentlichter Gesetzentwurf und Kündigungserklärungen stehen aus. Ende 2029 ist der im Antrag angestrebte Beendigungstermin.",
    relatedItem: "ST26-15-003",
    sources: [
      ["Staatskanzlei · Kabinettsbeschluss und Arbeitsauftrag vom 22. Dezember", "https://sachsen-anhalt.de/staatskanzlei-und-ministerium-fuer-kultur/2026/12/22/ministerpraesident-siegmund-bringt-kuendigung-der-medienstaatsvertraege-auf-den-weg-705049"],
      ["Landtag Sachsen-Anhalt · Antrag, Drucksache 9/184", stPrintRoot + "d0184aan.pdf"],
      ["Landtag Sachsen-Anhalt · Beschluss vom 16. Dezember, TOP 11 a", stDecemberAgenda + "#section-inner-tops14-4790"],
      ["Regierungserklärung · Ankündigung zu den Medienstaatsverträgen", "https://sachsen-anhalt.de/api/media/12-15-Regierungserkla%CC%88rung-00005ca0.pdf?collection=document#page=4"],
      ["epd medien · Bericht über den angekündigten Zeitplan und die Reaktion des MDR", "https://medien.epd.de/article/5748"]
    ]
  },
  {
    id: "landtag-9-190",
    title: "Tatsächliche Einnahmen und Ausgaben des Landes monatlich veröffentlichen",
    topics: ["finance", "parliament"],
    origins: ["opposition"],
    actors: ["SPD-Fraktion"],
    date: "2026-12-16",
    stage: "Landtag lehnt Antrag ab",
    summary: "Die SPD-Fraktion will die tatsächlichen Einnahmen und Ausgaben des Landes jeden Monat veröffentlichen und den digitalen Landeshaushalt ausbauen. Dadurch soll leichter nachvollziehbar sein, wie der beschlossene Haushalt umgesetzt wird.",
    result: "unsuccessful",
    resultNote: "Der Landtag lehnte den Antrag 9/190 am 16. Dezember ab. Damit entfiel der beantragte Auftrag zur monatlichen Veröffentlichung und zum Ausbau des digitalen Landeshaushalts.",
    relatedItem: "ST26-16-009",
    sources: [
      ["Landtag Sachsen-Anhalt · Antrag, Drucksache 9/190", stPrintRoot + "d0190san.pdf"],
      ["Landtag Sachsen-Anhalt · Abstimmung vom 16. Dezember, TOP 21", stDecemberAgenda + "#section-inner-tops110-4800"]
    ]
  },
  {
    id: "landtag-9-158",
    title: "Kommunalrecht vereinfachen und die Aufsicht neu ordnen",
    topics: ["municipal"],
    origins: ["government", "associations"],
    actors: ["Geschäftsführende Landesregierung vor dem 8. Dezember 2026"],
    actorLabel: "Vorgelegt von",
    date: "2026-12-15",
    stage: "Von der Tagesordnung abgesetzt",
    summary: "Die vorherige Landesregierung hat einen Entwurf der kommunalen Spitzenverbände eingebracht. Er soll die Kommunalaufsicht neu ordnen und Gemeinden von Schriftform-, Anzeige- und Berichtspflichten entlasten.",
    result: "open",
    resultNote: "Der Landtag setzte die erste Beratung am 15. Dezember ab. Der Entwurf würde die obere Kommunalaufsicht beim Landesverwaltungsamt entfallen lassen und berührt damit einen Teil der in der Regierungserklärung angekündigten Neuordnung. Ein neuer Termin und eine Sachentscheidung stehen aus.",
    relatedItem: "ST26-14-015",
    sources: [
      ["Landtag Sachsen-Anhalt · Gesetzentwurf, Drucksache 9/158", stPrintRoot + "d0158lge.pdf"],
      ["Landtag Sachsen-Anhalt · Absetzung, TOP 14", stDecemberAgenda + "#section-inner-tops011-4793"]
    ]
  },
  {
    id: "landtag-9-187",
    title: "Frauenhäuser und Beratungsstellen dauerhaft finanzieren",
    topics: ["social"],
    origins: ["opposition"],
    actors: ["SPD-Fraktion"],
    date: "2026-12-16",
    stage: "An Sozial-, Rechts- und Finanzausschuss überwiesen",
    summary: "Die SPD-Fraktion will Frauenhäuser, Beratungsstellen und weitere Hilfen für von Gewalt betroffene Frauen und Mädchen dauerhaft finanzieren und nach Bedarf ausbauen.",
    result: "open",
    resultNote: "Der Sozialausschuss führt die Beratung, Rechts- und Finanzausschuss beraten mit. Das Sozialministerium sagte dem epd zu, dass in der vorläufigen Haushaltsführung notwendige Förderungen möglich sind. Förderbescheide, die dauerhafte Finanzierung und der Sachbeschluss zum Antrag stehen gesondert aus.",
    sources: [
      ["Landtag Sachsen-Anhalt · Antrag, Drucksache 9/187", stPrintRoot + "d0187san.pdf"],
      ["Landtag Sachsen-Anhalt · Überweisung vom 16. Dezember, TOP 8", stDecemberAgenda + "#section-inner-tops11-4787"],
      ["Medienbericht · epd vom 18. Dezember zur Auskunft des Sozialministeriums", "https://www.evangelisch.de/inhalte/262140/18-12-2026/frauenhaeuser-sachsen-anhalt-erhalten-finanzierungszusage"],
      ["Stellungnahme · Frauenhauskoordinierung und Landesarbeitsgemeinschaft Frauenhäuser vom 18. Dezember", "https://www.frauenhauskoordinierung.de/fileadmin/redakteure/Publikationen/Pressemeldungen/Pressemitteilung_18.12.2026.pdf#page=1"]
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
    resultNote: "Der Landtag beschloss den beantragten Auftrag am 18. November. Am 15. Dezember nahm er auch die gesonderte Verlängerung des Geschwisterbonus bis Ende 2028 an. Für Beitragsfreiheit ab dem ersten Kind fehlen weiterhin eine gesetzliche Regelung und die gesicherte Finanzierung.",
    relatedItem: "ST26-01-013",
    sources: [
      ["Landtag Sachsen-Anhalt · Antrag, Drucksache 9/62", stPrintRoot + "d0062ran.pdf"],
      ["Landtag Sachsen-Anhalt · Beschluss zum Geschwisterbonus, Drucksache 9/121", stPrintRoot + "d0121vbs.pdf"],
      ["Landtag Sachsen-Anhalt · Abstimmung über den Geschwisterbonus und den Übergang zur Beitragsfreiheit", "https://www.landtag.sachsen-anhalt.de/artikel/kita-gebuehren"],
      ["Landtag Sachsen-Anhalt · Beschluss zur Verlängerung am 15. Dezember, TOP 3 d", stDecemberAgenda + "#section-inner-tops03-4782"],
      ["Landtag Sachsen-Anhalt · Zweite Beratung zum Gesetzentwurf, TOP 3 d", stDecemberAgenda + "#section-inner-tops03-4782"]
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
  },
  {
    id: "landtag-9-11",
    title: "Vorschlagsrecht für das Landtagspräsidium ändern",
    topics: ["parliament"],
    origins: ["beforeGovernment"],
    actors: ["AfD-Fraktion"],
    date: "2026-10-06",
    stage: "Landtag hat eine geänderte Fassung beschlossen",
    summary: "Die AfD-Fraktion wollte in der Geschäftsordnung festlegen, dass die stärkste Fraktion eine Person für das Landtagspräsidentenamt vorschlägt. Die Fraktionen sollten auch eine andere Verteilung der Vorschlagsrechte vereinbaren können.",
    result: "partial",
    resultNote: "Der Landtag überwies den Antrag an den Ältestenrat und nahm dessen Beschlussempfehlung noch am selben Tag an. Das Vorschlagsrecht der stärksten Fraktion gilt für den ersten Wahlgang. Bei einem zweiten Wahlgang können alle Fraktionen Vorschläge machen.",
    sources: [
      ["Landtag Sachsen-Anhalt · Änderungsantrag, Drucksache 9/11", stPrintRoot + "d0011aae.pdf"],
      ["Landtag Sachsen-Anhalt · Beschlossene Fassung, Drucksache 9/18", stPrintRoot + "d0018vbs.pdf"],
      ["Landtag Sachsen-Anhalt · Ergebnis der konstituierenden Sitzung, TOP 6 a", stConstituentPlenary + "#section-inner-tops05-4739"]
    ]
  },
  {
    id: "landtag-9-31",
    title: "Einen Landesvorstoß für Verhandlungen zum Ukrainekrieg anstoßen",
    topics: ["europe"],
    origins: ["beforeGovernment"],
    actors: ["AfD-Fraktion", "BSW-Fraktion"],
    date: "2026-10-14",
    stage: "Landtag hat den Antrag angenommen",
    summary: "AfD und BSW beantragten, dass sich Sachsen-Anhalt unter anderem über den Bundesrat für einen Waffenstillstand und Friedensverhandlungen mit Russland einsetzt.",
    result: "successful",
    resultNote: "Der Landtag hat den Auftrag an die Landesregierung beschlossen. Ob diese den geforderten Bundesratsvorstoß eingereicht hat, ist mit der Abstimmung noch nicht belegt.",
    sources: [
      ["Landtag Sachsen-Anhalt · Antrag, Drucksache 9/31", stPrintRoot + "d0031ran.pdf"],
      ["Landtag Sachsen-Anhalt · Beschluss, Drucksache 9/45", stPrintRoot + "d0045vbs.pdf"],
      ["Landtag Sachsen-Anhalt · Ergebnis vom 14. Oktober, TOP 1", stOctoberPlenary + "#section-inner-tops03-4747"]
    ]
  },
  {
    id: "landtag-9-38",
    title: "Die Unterstützung der Ukraine bekräftigen",
    topics: ["europe"],
    origins: ["beforeGovernment"],
    actors: ["SPD-Fraktion", "Fraktion Bündnis 90/Die Grünen"],
    date: "2026-10-14",
    stage: "Nach Annahme des Hauptantrags gegenstandslos",
    summary: "SPD und Grüne wollten die Solidarität mit der Ukraine bekräftigen und gewaltsame Grenzverschiebungen zurückweisen. Sie brachten dazu einen Alternativantrag zu 9/31 ein.",
    result: "unsuccessful",
    resultNote: "Nach Annahme von 9/31 erklärte der Landtag den Alternativantrag für gegenstandslos. Es gab keine gesonderte Sachabstimmung über ihn.",
    sources: [
      ["Landtag Sachsen-Anhalt · Alternativantrag, Drucksache 9/38", stPrintRoot + "d0038iaa.pdf"],
      ["Landtag Sachsen-Anhalt · Ergebnis vom 14. Oktober, TOP 1", stOctoberPlenary + "#section-inner-tops03-4747"]
    ]
  },
  {
    id: "landtag-9-39",
    title: "Russlands Angriff verurteilen und zivile Hilfe für die Ukraine sichern",
    topics: ["europe"],
    origins: ["beforeGovernment"],
    actors: ["Fraktion Die Linke"],
    date: "2026-10-14",
    stage: "Nach Annahme des Hauptantrags gegenstandslos",
    summary: "Die Linke beantragte, den russischen Angriff zu verurteilen, diplomatische Verhandlungen voranzutreiben und die zivile Hilfe zu sichern.",
    result: "unsuccessful",
    resultNote: "Nach Annahme von 9/31 erklärte der Landtag den Alternativantrag für gegenstandslos. Es gab keine gesonderte Sachabstimmung über ihn.",
    sources: [
      ["Landtag Sachsen-Anhalt · Alternativantrag, Drucksache 9/39", stPrintRoot + "d0039daa.pdf"],
      ["Landtag Sachsen-Anhalt · Ergebnis vom 14. Oktober, TOP 1", stOctoberPlenary + "#section-inner-tops03-4747"]
    ]
  },
  {
    id: "landtag-9-40",
    title: "Die Ukraine unterstützen und Sachsen-Anhalts Sicherheit stärken",
    topics: ["europe", "interior"],
    origins: ["beforeGovernment"],
    actors: ["CDU-Fraktion"],
    date: "2026-10-14",
    stage: "Nach Annahme des Hauptantrags gegenstandslos",
    summary: "Die CDU legte einen eigenen Antrag zur Unterstützung der Ukraine, zur Förderung eines gerechten Friedens und zum Schutz Sachsen-Anhalts vor.",
    result: "unsuccessful",
    resultNote: "Nach Annahme von 9/31 erklärte der Landtag den Alternativantrag für gegenstandslos. Es gab keine gesonderte Sachabstimmung über ihn.",
    sources: [
      ["Landtag Sachsen-Anhalt · Alternativantrag, Drucksache 9/40", stPrintRoot + "d0040caa.pdf"],
      ["Landtag Sachsen-Anhalt · Ergebnis vom 14. Oktober, TOP 1", stOctoberPlenary + "#section-inner-tops03-4747"]
    ]
  },
  {
    id: "landtag-9-41",
    title: "Schulsozialarbeit gesetzlich absichern",
    topics: ["education", "social"],
    origins: ["beforeGovernment"],
    actors: ["Fraktion Bündnis 90/Die Grünen"],
    date: "2026-11-18",
    stage: "Nach erster Beratung an die Ausschüsse überwiesen",
    summary: "Die Grünen wollen Schulsozialarbeit dauerhaft in der Kinder- und Jugendhilfe des Landes verankern und die Förderung gesetzlich regeln.",
    result: "open",
    resultNote: "Der Bildungsausschuss berät den Entwurf und den dazu eingebrachten Entschließungsantrag der Linken federführend. Ein Gesetzesbeschluss steht aus.",
    sources: [
      ["Landtag Sachsen-Anhalt · Gesetzentwurf, Drucksache 9/41", stPrintRoot + "d0041gge.pdf"],
      ["Landtag Sachsen-Anhalt · Entschließungsantrag der Linken, Drucksache 9/55", stPrintRoot + "d0055gea.pdf"],
      ["Landtag Sachsen-Anhalt · Überweisung, TOP 4 a", stNovemberPlenary + "#section-inner-tops04-4758"]
    ]
  },
  {
    id: "landtag-9-43",
    title: "Informationssicherheit der Landesverwaltung gesetzlich regeln",
    topics: ["municipal", "interior"],
    origins: ["government"],
    actors: ["Landesregierung unter Sven Schulze", "Ministerium für Infrastruktur und Digitales"],
    actorLabel: "Vorgelegt von",
    date: "2026-11-18",
    stage: "Nach erster Beratung an die Ausschüsse überwiesen",
    summary: "Der Regierungsentwurf sieht verbindliche Vorgaben für die Informationssicherheit des Landes vor. Er soll Zuständigkeiten und den Umgang mit Sicherheitsvorfällen regeln.",
    result: "open",
    resultNote: "Der Ausschuss für Infrastruktur und Digitales berät den Entwurf federführend, der Finanzausschuss wirkt mit. Ein Gesetzesbeschluss ist noch offen.",
    sources: [
      ["Landtag Sachsen-Anhalt · Gesetzentwurf, Drucksache 9/43", stPrintRoot + "d0043lge.pdf"],
      ["Landtag Sachsen-Anhalt · Überweisung, TOP 10", stNovemberPlenary + "#section-inner-tops07-4764"]
    ]
  },
  {
    id: "landtag-9-44",
    title: "Kita-Geschwisterregelung bis Ende 2031 verlängern",
    topics: ["education", "social", "finance"],
    origins: ["beforeGovernment"],
    actors: ["Fraktion Die Linke"],
    date: "2026-12-15",
    stage: "Landtag lehnt Gesetzentwurf ab",
    summary: "Die Linke will die Entlastung von Familien mit mehreren Kindern bis Ende 2031 sichern und die Zahlungen an Kommunen an steigende Personalkosten anpassen.",
    result: "unsuccessful",
    resultNote: "Der Landtag folgte am 15. Dezember der Empfehlung des Sozialausschusses. Er lehnte den Gesetzentwurf 9/44 und den zugehörigen Entschließungsantrag 9/46 ab.",
    sources: [
      ["Landtag Sachsen-Anhalt · Gesetzentwurf, Drucksache 9/44", stPrintRoot + "d0044dge.pdf"],
      ["Landtag Sachsen-Anhalt · Entschließungsantrag, Drucksache 9/46", stPrintRoot + "d0046dea.pdf"],
      ["Landtag Sachsen-Anhalt · Beschlussempfehlung, Drucksache 9/152", stPrintRoot + "d0152vbe.pdf"],
      ["Landtag Sachsen-Anhalt · Dezemberplenum, TOP 3 a", stDecemberAgenda + "#section-inner-tops03-4782"]
    ]
  },
  {
    id: "landtag-9-58",
    title: "Strom-, Gas- und Wärmesperren für Privathaushalte verhindern",
    topics: ["social", "environment"],
    origins: ["beforeGovernment"],
    actors: ["Fraktion Die Linke"],
    date: "2026-11-18",
    stage: "Landtag hat den Antrag abgelehnt",
    summary: "Die Linke wollte ein Verbot von Versorgungssperren bei Zahlungsrückständen über den Bundesrat anstoßen und einen Härtefallfonds des Landes einrichten.",
    result: "unsuccessful",
    resultNote: "Der Landtag lehnte sowohl den Antrag als auch den Änderungsantrag der Grünen ab.",
    sources: [
      ["Landtag Sachsen-Anhalt · Antrag, Drucksache 9/58", stPrintRoot + "d0058dan.pdf"],
      ["Landtag Sachsen-Anhalt · Ergebnis, TOP 6", stNovemberPlenary + "#section-inner-tops06-4760"]
    ]
  },
  {
    id: "landtag-9-59",
    title: "Freiwilligendienste verbessern und Schülerproteste gegen Wehrpflicht ermöglichen",
    topics: ["education", "social"],
    origins: ["beforeGovernment"],
    actors: ["BSW-Fraktion"],
    date: "2026-12-16",
    stage: "Von der Tagesordnung abgesetzt",
    summary: "Das BSW beantragt unter anderem bessere Bedingungen in Freiwilligendiensten. Schülerinnen und Schüler sollen ohne schulische Sanktionen gegen die Wehrpflicht demonstrieren können.",
    result: "open",
    resultNote: "Der Landtag setzte TOP 18 am 16. Dezember ab. Für den BSW-Antrag, den SPD-Änderungsantrag 9/200 und den Alternativantrag der Linken 9/202 ist in der Sitzung keine Sachentscheidung ausgewiesen.",
    sources: [
      ["Landtag Sachsen-Anhalt · Antrag, Drucksache 9/59", stPrintRoot + "d0059ban.pdf"],
      ["Landtag Sachsen-Anhalt · SPD-Änderungsantrag, Drucksache 9/200", stPrintRoot + "d0200sae.pdf"],
      ["Landtag Sachsen-Anhalt · Alternativantrag der Linken, Drucksache 9/202", stPrintRoot + "d0202daa.pdf"],
      ["Landtag Sachsen-Anhalt · Absetzung vom 16. Dezember, TOP 18", stDecemberAgenda + "#section-inner-tops17-4797"]
    ]
  },
  {
    id: "landtag-9-60",
    title: "Die geplante Rüstungsansiedlung in Sangerhausen verhindern",
    topics: ["economy", "interior"],
    origins: ["beforeGovernment"],
    actors: ["BSW-Fraktion"],
    date: "2026-11-12",
    stage: "Unternehmen sagt Ansiedlung ab, Landtagsberatung nicht weiterverfolgt",
    summary: "Die BSW-Fraktion wollte die geplante Ansiedlung verhindern. Ihr Antrag forderte von der Landesregierung unter anderem, die Öffentlichkeit über das Projekt zu informieren und freiwillige Landesförderung für neue Rüstungsansiedlungen bis zu einer dokumentierten Prüfung auszusetzen.",
    result: "partial",
    resultNote: "Elbit Systems sagte die Ansiedlung ab. Das BSW kündigte daraufhin an, den Antrag nicht auf die Tagesordnung setzen zu lassen. Ein Landtagsbeschluss zu den weiteren Forderungen und ein ursächlicher Beitrag des Antrags zur Absage sind nicht belegt.",
    sources: [
      ["Landtag Sachsen-Anhalt · Antrag, Drucksache 9/60", stPrintRoot + "d0060ban.pdf"],
      ["MDR · Absage des Unternehmens und Reaktion des BSW", "https://www.tagesschau.de/inland/regional/sachsenanhalt/ruestung-ansiedlung-investition-absage,sangerhausen-absage-elbit-100.html"]
    ]
  },
  {
    id: "landtag-9-63",
    title: "Kita-Geschwisterbonus bis Ende 2028 gesetzlich verlängern",
    topics: ["education", "social", "finance"],
    origins: ["beforeGovernment"],
    actors: ["AfD-Fraktion", "BSW-Fraktion"],
    date: "2026-12-17",
    stage: "Landtag beschließt Verlängerung bis Ende 2028",
    summary: "AfD und BSW wollen die befristete Entlastung von Familien mit mehreren Kindern bis Ende 2028 im Kinderförderungsgesetz fortschreiben. Der Entwurf regelt den Übergang, während der gesonderte Antrag 9/62 auch die Beitragsfreiheit ab 2029 zum Ziel hat.",
    result: "successful",
    resultNote: "Der Landtag nahm die Beschlussempfehlung 9/155 am 15. Dezember an. Laut Ausschussbericht umfasst die geänderte Fassung auch die Verlängerung der Schulgeldfreiheit in der Ausbildung von Erziehern, Kinderpflegern und Sozialassistenten bis zum Schuljahr 2028/29. Für den Geschwisterbonus nennt Nienburg den 1. Januar 2027 als Beginn der Verlängerung und den 31. Dezember 2028 als Ende. Die Fundstelle im Gesetz- und Verordnungsblatt ist noch nachzutragen.",
    relatedItem: "ST26-01-013",
    sources: [
      ["Landtag Sachsen-Anhalt · Gesetzentwurf, Drucksache 9/63", stPrintRoot + "d0063rge.pdf"],
      ["Landtag Sachsen-Anhalt · Beschlussempfehlung, Drucksache 9/155", stPrintRoot + "d0155vbe.pdf"],
      ["Landtag Sachsen-Anhalt · Dezemberplenum, TOP 3 d", stDecemberAgenda + "#section-inner-tops03-4782"],
      ["Landtag Sachsen-Anhalt · Ausschussbericht zur geänderten Fassung im Plenartranskript", "https://www.landtag.sachsen-anhalt.de/plenarsitzungen/transkript?cHash=15e5eee5932e77cc9372f81d1f8f8b31&tx_lsasessions_transcript%5Bspeaker%5D=19580"],
      ["Stadt Nienburg (Saale) · Auskunft zur verlängerten Geschwisterkindermäßigung", "https://www.stadt-nienburg-saale.de/news/1/1326419"]
    ]
  },
  {
    id: "landtag-9-71",
    title: "Kita-Geschwisterbonus und Qualitätsmittel bis Ende 2029 sichern",
    topics: ["education", "social", "finance"],
    origins: ["beforeGovernment"],
    actors: ["Fraktion Bündnis 90/Die Grünen"],
    date: "2026-12-15",
    stage: "Landtag lehnt Gesetzentwurf ab",
    summary: "Die Grünen wollen die Beitragsentlastung bis Ende 2029 verlängern und die Unterstützung der Kommunen, die Fachberatung und zusätzliches Personal in Kitas mit besonderem Förderbedarf weiter sichern.",
    result: "unsuccessful",
    resultNote: "Der Landtag folgte am 15. Dezember der Beschlussempfehlung 9/153. Damit ist das Paket der Grünen zur Entlastung bis Ende 2029 abgelehnt.",
    sources: [
      ["Landtag Sachsen-Anhalt · Gesetzentwurf, Drucksache 9/71", stPrintRoot + "d0071gge.pdf"],
      ["Landtag Sachsen-Anhalt · Beschlussempfehlung, Drucksache 9/153", stPrintRoot + "d0153vbe.pdf"],
      ["Landtag Sachsen-Anhalt · Dezemberplenum, TOP 3 b", stDecemberAgenda + "#section-inner-tops03-4782"]
    ]
  },
  {
    id: "landtag-9-76",
    title: "Schifffahrt auf Elbe und Saale bei Niedrigwasser sichern",
    topics: ["environment", "economy"],
    origins: ["beforeGovernment"],
    actors: ["CDU-Fraktion"],
    date: "2026-11-18",
    stage: "An die Ausschüsse überwiesen",
    summary: "Die CDU will, dass Sachsen-Anhalt bei Bund und Anrainerländern auf einen verbindlichen Maßnahmen- und Finanzierungsplan für die Bundeswasserstraßen Elbe und Saale drängt.",
    result: "open",
    resultNote: "Der Infrastruktur- und der Umweltausschuss beraten den Antrag. Ein Beschluss des Landtags steht aus.",
    sources: [
      ["Landtag Sachsen-Anhalt · Antrag, Drucksache 9/76", stPrintRoot + "d0076can.pdf"],
      ["Landtag Sachsen-Anhalt · Überweisung, TOP 3", stNovemberPlenary + "#section-inner-tops03-4757"]
    ]
  },
  {
    id: "landtag-9-84",
    title: "Die neue Pflegefachassistenzausbildung im Land umsetzen",
    topics: ["health", "education"],
    origins: ["government"],
    actors: ["Landesregierung unter Sven Schulze", "Bildungsministerium"],
    actorLabel: "Vorgelegt von",
    date: "2026-11-18",
    stage: "Nach erster Beratung an die Ausschüsse überwiesen",
    summary: "Der Gesetzentwurf passt das Landesrecht an die bundesrechtlich geregelte Pflegefachassistenzausbildung an und legt Zuständigkeiten in Sachsen-Anhalt fest.",
    result: "open",
    resultNote: "Sozial- und Bildungsausschuss beraten den Entwurf. Ein Gesetzesbeschluss steht aus.",
    sources: [
      ["Landtag Sachsen-Anhalt · Gesetzentwurf, Drucksache 9/84", stPrintRoot + "d0084lge.pdf"],
      ["Landtag Sachsen-Anhalt · Überweisung, TOP 12", stNovemberPlenary + "#section-inner-tops09-4766"]
    ]
  },
  {
    id: "landtag-9-87",
    title: "Ein Bundesratsvorhaben für bessere Freiwilligendienste anstoßen",
    topics: ["education", "social"],
    origins: ["beforeGovernment"],
    actors: ["Fraktion Die Linke"],
    date: "2026-11-19",
    stage: "Landtag hat den Antrag abgelehnt",
    summary: "Die Linke wollte eine Bundesratsinitiative für bessere Freiwilligendienste und mehr Raum für Schülerproteste und Beratung zur Wehrdienstverweigerung.",
    result: "unsuccessful",
    resultNote: "Der Landtag lehnte den Antrag und den Änderungsantrag der SPD ab. Der ähnliche BSW-Antrag 9/59 ist ein eigener Vorgang.",
    sources: [
      ["Landtag Sachsen-Anhalt · Antrag, Drucksache 9/87", stPrintRoot + "d0087dan.pdf"],
      ["Landtag Sachsen-Anhalt · Abstimmung, TOP 9 b", stNovemberPlenary + "#section-inner-tops13-4763"]
    ]
  },
  {
    id: "landtag-9-88",
    title: "Klima- und Artenschutz gemeinsam stärken",
    topics: ["environment", "agriculture"],
    origins: ["beforeGovernment"],
    actors: ["SPD-Fraktion"],
    date: "2026-11-19",
    stage: "Landtag hat den Antrag abgelehnt",
    summary: "Die SPD schlug Maßnahmen für erneuerbare Energien, Hochwasser- und Dürreschutz sowie für Wälder und Moore vor. Sie wollte außerdem regelmäßig prüfen lassen, welche Ziele das Land erreicht.",
    result: "unsuccessful",
    resultNote: "Der Landtag lehnte das Maßnahmenpaket ab.",
    sources: [
      ["Landtag Sachsen-Anhalt · Antrag, Drucksache 9/88", stPrintRoot + "d0088san.pdf"],
      ["Landtag Sachsen-Anhalt · Abstimmung, TOP 7 b", stNovemberPlenary + "#section-inner-tops11-4761"]
    ]
  },
  {
    id: "landtag-9-89",
    title: "Ein eigenes Landesprogramm für Schulsozialarbeit auflegen",
    topics: ["education", "social"],
    origins: ["beforeGovernment"],
    actors: ["SPD-Fraktion"],
    date: "2026-11-18",
    stage: "An die Ausschüsse überwiesen",
    summary: "Die SPD beantragt ein Landesprogramm für dauerhaft verlässliche Schulsozialarbeit. Es soll die bestehenden Angebote absichern und an den Bedarf der Schulen anpassen.",
    result: "open",
    resultNote: "Der Bildungsausschuss berät den Antrag federführend. Über das Programm und seine Finanzierung ist noch nicht entschieden.",
    sources: [
      ["Landtag Sachsen-Anhalt · Antrag, Drucksache 9/89", stPrintRoot + "d0089san.pdf"],
      ["Landtag Sachsen-Anhalt · Überweisung, TOP 4 b", stNovemberPlenary + "#section-inner-tops04-4758"]
    ]
  },
  {
    id: "landtag-9-91",
    title: "Kita-Entlastung bis Ende 2027 und Qualitätsförderung sichern",
    topics: ["education", "social", "finance"],
    origins: ["beforeGovernment"],
    actors: ["SPD-Fraktion"],
    date: "2026-12-15",
    stage: "Landtag lehnt Gesetzentwurf ab",
    summary: "Die SPD will die Beitragsentlastung für Familien mit mehreren Kindern um ein Jahr verlängern. Ihr Entwurf sieht außerdem Unterstützung für Kommunen, pädagogische Beratung und Personal für Kitas mit besonderem Bedarf vor.",
    result: "unsuccessful",
    resultNote: "Der Landtag folgte am 15. Dezember der Beschlussempfehlung 9/154. Er lehnte den Gesetzentwurf 9/91 und den zugehörigen Entschließungsantrag 9/109 ab.",
    sources: [
      ["Landtag Sachsen-Anhalt · Gesetzentwurf, Drucksache 9/91", stPrintRoot + "d0091sge.pdf"],
      ["Landtag Sachsen-Anhalt · Früherer SPD-Entwurf zum selben Anliegen, Drucksache 9/47", stPrintRoot + "d0047sge.pdf"],
      ["Landtag Sachsen-Anhalt · Entschließungsantrag, Drucksache 9/109", stPrintRoot + "d0109sea.pdf"],
      ["Landtag Sachsen-Anhalt · Beschlussempfehlung, Drucksache 9/154", stPrintRoot + "d0154vbe.pdf"],
      ["Landtag Sachsen-Anhalt · Dezemberplenum, TOP 3 c", stDecemberAgenda + "#section-inner-tops03-4782"]
    ]
  },
  {
    id: "landtag-9-127",
    title: "Über den Digitalen Medien-Staatsvertrag im Landtag entscheiden",
    topics: ["culture", "parliament"],
    origins: ["beforeGovernment"],
    actors: ["Fraktion Die Linke"],
    date: "2026-12-16",
    stage: "Plenum folgt ablehnendem Ausschussvotum nicht",
    summary: "Der zuständige Ausschuss hat sich gegen den Entwurf des Digitalen Medien-Staatsvertrags ausgesprochen. Die Linke verlangt, dass das Plenum darüber entscheidet.",
    result: "successful",
    resultNote: "Das Entscheidungsverlangen erreichte sein Ziel: Das Plenum stimmte am 16. Dezember über die Stellungnahme ab und verweigerte dem ablehnenden Ausschussvotum die Zustimmung. Die Abstimmung betraf die Ausschussstellungnahme. Eine Ratifizierung des Staatsvertrags ist damit nicht belegt.",
    sources: [
      ["Landtag Sachsen-Anhalt · Entscheidungsverlangen, Drucksache 9/127", stPrintRoot + "d0127dev.pdf"],
      ["Landtag Sachsen-Anhalt · Stellungnahme, Drucksache 9/98", stPrintRoot + "d0098vun.pdf"],
      ["Landtag Sachsen-Anhalt · Abstimmung vom 16. Dezember, TOP 16", stDecemberAgenda + "#section-inner-tops15-4795"]
    ]
  },
  {
    id: "landtag-9-139",
    title: "Gebäudevermessung für Eigentümer vereinfachen",
    topics: ["housing", "municipal"],
    origins: ["government"],
    actors: ["Landesregierung unter Sven Schulze"],
    actorLabel: "Vorgelegt von",
    date: "2026-12-18",
    stage: "Ausschusstermin am 8. Januar 2027 angesetzt",
    summary: "Die frühere Landesregierung will die kostenpflichtige Vermessungspflicht für Eigentümer aufheben. Das Land soll Gebäudeänderungen für das Kataster von Amts wegen erfassen, vor allem mit hochaufgelösten Luftbildern.",
    result: "open",
    resultNote: "Nach der Überweisung am 15. Dezember setzte der Ausschuss für Infrastruktur und Digitales den Entwurf auf die Tagesordnung seiner Sitzung am 8. Januar 2027 um 10:15 Uhr. Unter TOP 3 soll er das weitere Verfahren abstimmen. Eine Beschlussempfehlung und ein Gesetzesbeschluss stehen aus.",
    sources: [
      ["Landtag Sachsen-Anhalt · Gesetzentwurf, Drucksache 9/139", stPrintRoot + "d0139lge.pdf"],
      ["Landtag Sachsen-Anhalt · Überweisung, TOP 12", stDecemberAgenda + "#section-inner-tops09-4791"],
      ["Landtag Sachsen-Anhalt · Ausschusseinladung vom 18. Dezember, 9/AID/3, TOP 3", "https://padoka.landtag.sachsen-anhalt.de/files/aussch/wp9/AID/einlad/aid003e9.pdf#page=1"]
    ]
  },
  {
    id: "landtag-9-140",
    title: "Das Gesetz zum Normenkontrollrat aufheben",
    topics: ["municipal", "finance"],
    origins: ["beforeGovernment"],
    actors: ["CDU-Fraktion"],
    date: "2026-12-15",
    stage: "An Rechts- und Wirtschaftsausschuss überwiesen",
    summary: "Die CDU will das Gesetz über den Normenkontrollrat aufheben, bevor sich das Gremium konstituiert. Sie begründet dies unter anderem mit den erwarteten Haushaltsbelastungen.",
    result: "open",
    resultNote: "Der Rechtsausschuss führt die Beratung, der Ausschuss für Wirtschaft und Tourismus berät mit. Eine Aufhebung des geltenden Gesetzes steht noch aus.",
    sources: [
      ["Landtag Sachsen-Anhalt · Gesetzentwurf, Drucksache 9/140", stPrintRoot + "d0140cge.pdf"],
      ["Landtag Sachsen-Anhalt · Überweisung, TOP 13", stDecemberAgenda + "#section-inner-tops010-4792"]
    ]
  },
  {
    id: "landtag-9-159",
    title: "Eine Reformkommission für den öffentlich-rechtlichen Rundfunk einsetzen",
    topics: ["culture"],
    origins: ["beforeGovernment"],
    actors: ["Fraktion Bündnis 90/Die Grünen"],
    date: "2026-12-16",
    stage: "Landtag lehnt Antrag ab",
    summary: "Die Grünen wollen eine Kommission mit Beteiligung aller Landtagsfraktionen. Sie soll Vorschläge zur journalistischen Qualität, zum Einsatz der Beitragsmittel und zu effizienteren Strukturen machen.",
    result: "unsuccessful",
    resultNote: "Der Landtag lehnte den Antrag 9/159 am 16. Dezember ab. Die darin vorgeschlagene Reformkommission wurde daher nicht eingesetzt.",
    sources: [
      ["Landtag Sachsen-Anhalt · Antrag, Drucksache 9/159", stPrintRoot + "d0159gan.pdf"],
      ["Landtag Sachsen-Anhalt · Abstimmung vom 16. Dezember, TOP 11 b", stDecemberAgenda + "#section-inner-tops14-4790"]
    ]
  },
  {
    id: "landtag-9-160",
    title: "Kunstfreiheit und unabhängige Kulturförderung schützen",
    topics: ["culture", "parliament"],
    origins: ["beforeGovernment"],
    actors: ["Fraktion Bündnis 90/Die Grünen"],
    date: "2026-12-16",
    stage: "Antrag abgelehnt, Alternativantrag angenommen",
    summary: "Die Grünen wollen Kulturförderung fachlich und transparent vergeben und vor parteipolitischer Einflussnahme schützen. Staatlich vorgegebene Bekenntniserklärungen sollen keine Fördervoraussetzung sein.",
    result: "unsuccessful",
    resultNote: "Der Landtag lehnte den Grünen-Antrag 9/160 am 16. Dezember mehrheitlich ab und nahm den gesonderten Alternativantrag 9/205 mehrheitlich an.",
    sources: [
      ["Landtag Sachsen-Anhalt · Antrag, Drucksache 9/160", stPrintRoot + "d0160gan.pdf"],
      ["Landtag Sachsen-Anhalt · Alternativantrag, Drucksache 9/205", stPrintRoot + "d0205caa.pdf"],
      ["Landtag Sachsen-Anhalt · Beide Abstimmungen vom 16. Dezember, TOP 9", stDecemberAgenda + "#section-inner-tops12-4788"]
    ]
  },
  {
    id: "landtag-9-161",
    title: "Die Altersvorsorge für Landtagsabgeordnete neu regeln",
    topics: ["parliament", "finance"],
    origins: ["beforeGovernment"],
    actors: ["Fraktion Bündnis 90/Die Grünen"],
    date: "2026-12-15",
    stage: "An Ältestenrat, Rechts- und Finanzausschuss überwiesen",
    summary: "Die Grünen wollen ab 2028 monatliche Vorsorgebeiträge für die Abgeordneten. Die Beiträge sollen eine freiwillige gesetzliche Rentenversicherung oder eine andere eigene Altersvorsorge finanzieren.",
    result: "open",
    resultNote: "Der Ältestenrat führt die Beratung. Rechts- und Finanzausschuss beraten mit. Ein Beschluss über die neue Altersvorsorge steht aus.",
    sources: [
      ["Landtag Sachsen-Anhalt · Gesetzentwurf, Drucksache 9/161", stPrintRoot + "d0161gge.pdf"],
      ["Landtag Sachsen-Anhalt · Überweisung, TOP 15", stDecemberAgenda + "#section-inner-tops012-4794"]
    ]
  },
  {
    id: "landtag-9-182",
    title: "Wegfall der Bundesförderung für das Festspiel in Bad Lauchstädt ausgleichen",
    topics: ["culture", "finance"],
    origins: ["governing"],
    actors: ["AfD-Fraktion"],
    date: "2026-12-16",
    stage: "Antrag von der AfD-Fraktion zurückgezogen",
    summary: "Die AfD-Fraktion beantragt, ab 2027 ausfallende Bundesmittel von jährlich 150.000 Euro für das Festspiel der deutschen Sprache vollständig aus dem Landeshaushalt auszugleichen.",
    result: "unsuccessful",
    resultNote: "Der Landtagspräsident dokumentiert die Rücknahme am 16. Dezember in Drucksache 9/212. Der Tagesordnungspunkt wurde abgesetzt. Diese Sitzung belegt keine Landesbewilligung. Der Alternativantrag der Linken 9/203 ist als Beratungsunterlage verzeichnet.",
    sources: [
      ["Landtag Sachsen-Anhalt · Antrag, Drucksache 9/182", stPrintRoot + "d0182aan.pdf"],
      ["Landtag Sachsen-Anhalt · Unterrichtung über die Rücknahme, Drucksache 9/212", stPrintRoot + "d0212vun.pdf"],
      ["Landtag Sachsen-Anhalt · Alternativantrag, Drucksache 9/203", stPrintRoot + "d0203daa.pdf"],
      ["Landtag Sachsen-Anhalt · Absetzung vom 16. Dezember, TOP 19", stDecemberAgenda + "#section-inner-tops18-4798"]
    ]
  },
  {
    id: "landtag-9-185",
    title: "Im Bundesrat eine solidarische Pflegevollversicherung anstoßen",
    topics: ["health", "social"],
    origins: ["opposition"],
    actors: ["Fraktion Die Linke"],
    date: "2026-12-16",
    stage: "Landtag lehnt Antrag ab",
    summary: "Die Linke will, dass das Land dem geplanten Bundesgesetz zur Neuordnung der Pflege nicht zustimmt und im Bundesrat eine Pflegevollversicherung anstößt, in die alle Einkommensgruppen einzahlen.",
    result: "unsuccessful",
    resultNote: "Der Landtag lehnte den Antrag 9/185 am 16. Dezember ab. Aus diesem Verfahren folgt kein Auftrag an die Landesregierung für einen Vorstoß im Bundesrat.",
    sources: [
      ["Landtag Sachsen-Anhalt · Antrag, Drucksache 9/185", stPrintRoot + "d0185dan.pdf"],
      ["Landtag Sachsen-Anhalt · Abstimmung vom 16. Dezember, TOP 10", stDecemberAgenda + "#section-inner-tops13-4789"]
    ]
  },
  {
    id: "landtag-9-188",
    title: "Kinder psychisch erkrankter Eltern gezielt unterstützen",
    topics: ["health", "social"],
    origins: ["opposition"],
    actors: ["SPD-Fraktion"],
    date: "2026-12-16",
    stage: "Mit dem Alternativantrag an den Sozialausschuss überwiesen",
    summary: "Die SPD will zunächst klären lassen, welche Hilfen es im Land gibt und wie sie finanziert werden. Anschließend sollen leicht zugängliche Angebote für betroffene Kinder eingerichtet und im Haushalt abgesichert werden.",
    result: "open",
    resultNote: "Der Landtag überwies am 16. Dezember beide Anträge, 9/188 und 9/204, an den Ausschuss für Arbeit, Soziales, Gesundheit und Gleichstellung. Die Sachentscheidung, neue Hilfsangebote und ihre Finanzierung stehen aus.",
    sources: [
      ["Landtag Sachsen-Anhalt · Antrag, Drucksache 9/188", stPrintRoot + "d0188san.pdf"],
      ["Landtag Sachsen-Anhalt · Alternativantrag der Linken, Drucksache 9/204", stPrintRoot + "d0204daa.pdf"],
      ["Landtag Sachsen-Anhalt · Gemeinsame Überweisung, TOP 20", stDecemberAgenda + "#section-inner-tops19-4799"]
    ]
  },
  {
    id: "landesregierung-verfassungsschutzakten-afd-2026",
    title: "Verfassungsschutzakten zur AfD-Beobachtung anfordern",
    topics: ["interior"],
    origins: ["government"],
    actors: ["Matthias Büttner, Minister für Inneres und Heimat"],
    actorLabel: "Angestoßen von",
    date: "2026-12-22",
    stage: "Akten übergeben, Sichtung läuft",
    summary: "Innenminister Matthias Büttner erklärte am 11. Dezember, er habe beim Landesverfassungsschutz die Akten zur Beobachtung des AfD-Landesverbands angefordert. Er wolle die Unterlagen sichten und bewerten.",
    result: "partial",
    resultNote: "Das Innenministerium bestätigte am 17. Dezember den Eingang der Akten. Am 22. Dezember kündigte Büttner laut MDR an, die Prüfung spätestens Anfang Februar 2027 abzuschließen. Ein Ergebnis und eine daraus folgende Entscheidung zur Einstufung stehen aus.",
    sources: [
      ["Innenministerium · Bestätigung der Aktenübergabe vom 17. Dezember", "https://sachsen-anhalt.de/ministerium-fuer-inneres-und-sport/2026/12/17/innenminister-sichtet-unterlagen-des-verfassungsschutzes-zur-afd-704118"],
      ["MDR · Bericht zur angekündigten Frist für die Aktensichtung", stCabinetPressReport],
      ["ZDFheute · Angaben zur Aktenanforderung auf der Pressekonferenz vom 11. Dezember", "https://www.zdfheute.de/politik/deutschland/afd-sachsen-anhalt-verfassungsschutz-akten-100.html"],
      ["MDR · Bericht zur Pressekonferenz der Landesregierung", "https://www.mdr.de/nachrichten/sachsen-anhalt/politik/landtagswahl/afd-siegmund-buettner-verfassungsschutz-haushaltssperre,pressekonferenz-regierung-akt-100.html"]
    ]
  },
  {
    id: "landesregierung-waffenrecht-verfahren-2026",
    title: "Laufende waffenrechtliche Verfahren mit Bezug zur AfD-Einstufung ruhen lassen",
    topics: ["interior"],
    origins: ["government"],
    actors: ["Matthias Büttner, Minister für Inneres und Heimat"],
    actorLabel: "Veranlasst von",
    date: "2026-12-22",
    stage: "Runderlass auf der Pressekonferenz bekanntgegeben",
    summary: "Der Innenminister gab einen Runderlass bekannt, nach dem die unteren Waffenbehörden laufende Verfahren im Zusammenhang mit der nachrichtendienstlichen Einstufung des AfD-Landesverbands vorerst ruhen lassen sollen.",
    result: "partial",
    resultNote: "Die Bekanntgabe des Runderlasses ist durch MDR und dpa dokumentiert. Der vollständige Wortlaut und die tatsächliche Anwendung durch die Behörden sind noch nachzuweisen. Das Ergebnis der Aktenprüfung steht gesondert aus.",
    sources: [
      ["MDR · Bericht zum Runderlass bei der Kabinettspressekonferenz", stCabinetPressReport],
      ["dpa / Express · Bericht zur Unterzeichnung und zum Zusammenhang mit der Aktenprüfung", "https://www.express.de/politik-und-wirtschaft/sachsen-anhalt-innenminister-stoppt-entwaffnung-von-afd-leuten-1446730"]
    ]
  },
  {
    id: "lvg-27-26-wahlverfahren",
    title: "Nein-Stimmen bei mehreren Kandidaten für das Ministerpräsidentenamt ermöglichen",
    topics: ["parliament"],
    origins: ["beforeGovernment"],
    actors: ["Acht Abgeordnete des Landtags"],
    actorLabel: "Antrag gestellt von",
    date: "2026-12-11",
    stage: "Hauptsacheverhandlung auf den 15. Februar 2027 verlegt",
    summary: "Acht Abgeordnete wandten sich gegen Stimmzettel zur Ministerpräsidentenwahl, auf denen bei mehreren Kandidaten keine ausdrückliche Nein-Stimme vorgesehen war.",
    result: "partial",
    resultNote: "Nach der einstweiligen Anordnung hätte ein dritter Wahlgang mit mehreren Wahlvorschlägen vor der Hauptsacheentscheidung nur mit einer Nein-Option stattfinden dürfen. Die Wahl endete im zweiten Wahlgang. Das Gericht verlegte die Verhandlung vom 15. Dezember auf den 15. Februar 2027 um 14 Uhr. Die Entscheidung in der Hauptsache steht aus.",
    sources: [
      ["Landesverfassungsgericht · Eingang des Organstreitantrags", "https://mj.sachsen-anhalt.de/landesverfassungsgericht/2026/12/04/eingang-eines-antrags-im-organstreitverfahren-und-auf-erlass-einer-einstweiligen-anordnung-701316"],
      ["Landesverfassungsgericht · Einstweilige Anordnung vom 6. Dezember", "https://mj.sachsen-anhalt.de/landesverfassungsgericht/2026/12/07/erlass-einer-einstweiligen-anordnung-im-organstreitverfahren-um-die-wahl-eines-ministerpraesidenten-701685"],
      ["Landesverfassungsgericht · Terminverlegung im Verfahren LVG 27/26, Mitteilung vom 11. Dezember", "https://presse.sachsen-anhalt.de/landesverfassungsgericht/2026/12/11/verlegung-des-termins-zur-muendlichen-verhandlung-ueber-die-hauptsache-in-dem-organstreitverfahren-lvg-27-26"]
    ]
  },
  {
    id: "landesregierung-haushaltssperre-2026",
    title: "Ausgaben des Landes kurzfristig begrenzen",
    topics: ["finance", "municipal"],
    origins: ["government"],
    actors: ["Peter Kurth, Minister für Finanzen und Wirtschaft"],
    actorLabel: "Erlassen von",
    date: "2026-12-22",
    stage: "Erlass gilt, Minister erläutern Personal und Sparziel",
    summary: "Das Finanzministerium hat die Haushaltsführung am 10. Dezember weiter eingeschränkt. Grundsätzlich sind nur rechtlich zwingende Ausgaben zulässig. Der Minister kann in begründeten Fällen Ausnahmen zulassen.",
    result: "successful",
    resultNote: "Am 15. Dezember kündigte die Regierung Personalübernahmen bei Schulen und Polizei an. Am 22. Dezember erklärte der Bildungsminister laut MDR, auch Quereinsteiger seien vom Einstellungsstopp ausgenommen. Das Landesschulamt weist beim Vorbereitungsdienst weiterhin auf eine Prüfung möglicher Ausnahmen hin. Der Finanzminister nannte ein Sparziel in dreistelliger Millionenhöhe. Weitere schriftliche Freigaben, tatsächliche Einstellungen und nachgewiesene Einsparungen bleiben offen.",
    sources: [
      ["Finanzministerium Sachsen-Anhalt · Erlass zur Haushaltsführung vom 10. Dezember", "https://mf.sachsen-anhalt.de/news/article/landeshaushalt-weitere-einschraenkungen-in-der-haushaltsfuehrung"],
      ["MDR · Bericht zur Pressekonferenz und zu den Ausnahmen", "https://www.mdr.de/nachrichten/sachsen-anhalt/politik/landtagswahl/afd-siegmund-buettner-verfassungsschutz-haushaltssperre,pressekonferenz-regierung-akt-100.html"],
      ["Staatskanzlei · Kabinettsmitteilung vom 11. Dezember zu Bildung und Polizei", "https://presse.sachsen-anhalt.de/staatskanzlei/2026/12/11/kabinett-haushaltssperre-wird-nicht-zu-sachwidrigen-ergebnissen-im-personalbereich-bildung-und-polizei-fuehren"],
      ["Landtag Sachsen-Anhalt · Regierungsbefragung vom 15. Dezember, TOP 1", stDecemberAgenda + "#section-inner-tops01-4780"],
      ["MDR · Übernahmen von Referendaren und Polizeianwärtern", stPersonnelReport],
      ["MDR · Aussagen des Bildungs- und Finanzministers vom 22. Dezember", stCabinetPressReport],
      ["Landesschulamt · Hinweise zum Vorbereitungsdienst und zur Haushaltssperre", "https://landesschulamt.sachsen-anhalt.de/personalgewinnung/vorbereitungsdienst"]
    ]
  },
  {
    id: "kulturrat-kulturfoerdergesetz-2026",
    title: "Die gesetzlichen Grundsätze der Kulturförderung einhalten",
    topics: ["culture"],
    origins: ["associations"],
    actors: ["Deutscher Kulturrat"],
    actorLabel: "Angestoßen von",
    date: "2026-12-08",
    stage: "Öffentliche Forderung an die Landesregierung",
    summary: "Der Deutsche Kulturrat fordert die neue Landesregierung auf, bei der Vergabe von Fördermitteln die im Kulturfördergesetz festgelegten Grundsätze zu beachten. Dazu zählen künstlerische Freiheit, Vielfalt und Gleichbehandlung.",
    result: "open",
    resultNote: "Die Forderung ist veröffentlicht. Eine förmliche Befassung mit dem Appell oder eine konkrete Reaktion der Landesregierung ist bisher nicht belegt.",
    sources: [
      ["Deutscher Kulturrat · Forderung vom 8. Dezember", "https://www.kulturrat.de/presse/pressemitteilung/sachsen-anhalt-kultur-in-gefahr/"]
    ]
  }
];
