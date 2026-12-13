"use strict";

const pressTypes = {
  report: "Medienbericht",
  release: "Pressemitteilung",
  statement: "Stellungnahme"
};

const pressCoverage = {
  "MV26-02-002": [
    {
      date: "2026-06-18", type: "statement", publisher: "GEW Mecklenburg-Vorpommern",
      title: "GEW zur Änderung des Kindertagesförderungsgesetzes",
      url: "https://www.regierung-mv.de/Landesregierung/bm/Aktuell/?id=221041&processor=processor.sa.pressemitteilung",
      context: "Im Regierungsportal begrüßt die GEW die geplante Absenkung auf fünf Kinder je Fachkraft."
    },
    {
      date: "2026-12-08", type: "release", publisher: "Bildungsministerium MV",
      title: "Drese zum Personalbedarf in der Kindertagesbetreuung",
      url: "https://www.land-mv.de/aktuelles/presse/pressemitteilung/drese-gute-betreuungsangebote-mecklenburg-vorpommern-sichern-und",
      context: "Die Ministerin verweist auf den neuen Schlüssel von 1:5 in Krippen ab Januar 2027."
    }
  ],
  "MV26-02-003": [
    {
      date: "2026-12-08", type: "release", publisher: "Bildungsministerium MV",
      title: "Drese zum Personalbedarf in der Kindertagesbetreuung",
      url: "https://www.land-mv.de/aktuelles/presse/pressemitteilung/drese-gute-betreuungsangebote-mecklenburg-vorpommern-sichern-und",
      context: "Die Ministerin nennt für Horte den 1. August 2027 als Termin für die Absenkung von 22 auf 21 Kinder je Fachkraft."
    }
  ],
  "MV26-03-004": [
    {
      date: "2026-12-12", type: "report", publisher: "NDR",
      title: "Kritik vom Landesschülerrat: Zu viele Schulabgänger ohne Berufsreife",
      url: "https://www.ndr.de/nachrichten/mecklenburg-vorpommern/kritik-vom-landesschuelerrat-zu-viele-schulabgaenger-ohne-berufsreife,schule-672.html",
      context: "Der Landesschülerrat fordert angesichts vieler Schulabgänge ohne Berufsreife gezieltere Förderung und mehr Schulsozialarbeit. Bildungsministerin Stefanie Drese kündigt für Januar ein Gespräch mit dem Rat an."
    }
  ],
  "MV26-03-035": [
    {
      date: "2026-09-17", type: "release", publisher: "Bildungsministerium MV",
      title: "Land startet Pilotprojekt zur datengestützten Schulentwicklung",
      url: "https://www.regierung-mv.de/Aktuell/?id=223610&processor=processor.sa.pressemitteilung",
      context: "Das Ministerium erläutert, wie Schulen Lernstandsdaten nutzen sollen, um Unterricht und Förderung weiterzuentwickeln."
    }
  ],
  "MV26-04-047": [
    {
      date: "2026-06-18", type: "release", publisher: "Universität Rostock und HZDR",
      title: "Universität Rostock und HZDR stellen die Forschungsinitiative HEDI vor",
      url: "https://www.uni-rostock.de/universitaet/kommunikation-und-aktuelles/medieninformationen/detailansicht/n/gemeinsame-pressemitteilung-der-universitaet-rostock-und-des-helmholtz-zentrums-dresden-rossendorf-hzdr-millionen-investition-fuer-die-zukunft-der-energie-universitaet-rostock-und-hzdr-gruenden-hedi-279550/",
      context: "Die Partner erläutern die Finanzierung des Helmholtz-Instituts und den Forschungsneubau in Rostock."
    }
  ],
  "MV26-05-058": [
    {
      date: "2026-08-11", type: "report", publisher: "NDR",
      title: "Mecklenburg-Vorpommern stellt erstmals einen Landes-Demenzplan vor",
      url: "https://www.ndr.de/nachrichten/mecklenburg-vorpommern/mv-stellt-erstmals-landes-demenzplan-vor,demenzplan-100.html",
      context: "Zu Wort kommen das Sozialministerium und die Alzheimer Gesellschaft. Der erste Plan bildet die Grundlage für die zugesagte Fortschreibung."
    },
    {
      date: "2026-10-23", type: "release", publisher: "Sozialministerium MV",
      title: "Sozialministerium stellt den Demenzplan beim Landesseniorenbeirat vor",
      url: "https://mecklenburg-vorpommern.de/aktuelles/presse/pressemitteilung/herbstkonferenz-des-landesseniorenbeirates-landes-demenzplan-gibt",
      context: "Das Ministerium erläutert die zehn Handlungsfelder des bestehenden Plans."
    }
  ],
  "MV26-10-121": [
    {
      date: "2026-11-17", type: "report", publisher: "NDR",
      title: "Gericht stoppt vorerst die Abschussregelung für auffällige Wölfe",
      url: "https://www.ndr.de/nachrichten/mecklenburg-vorpommern/gericht-stoppt-vorerst-abschussregelung-fuer-auffaellige-woelfe-in-mv,wolf-728.html",
      context: "Der NDR berichtet über den Eilantrag eines Naturschutzvereins und die vorläufige Aussetzung der Landesregelung."
    },
    {
      date: "2026-11-27", type: "release", publisher: "Landwirtschaftsministerium MV",
      title: "Backhaus erläutert das Vorgehen bei schadstiftenden Wölfen",
      url: "https://www.land-mv.de/aktuelles/presse/pressemitteilung/backhaus-kein-flickenteppich-bei-der-wolfsentnahme",
      context: "Nach der Gerichtsentscheidung erläutert der Minister die Abstimmung mit den Jagdbehörden zu Entnahmen im Einzelfall."
    }
  ],
  "MV26-12-019-B": [
    {
      date: "2026-09-02", type: "report", publisher: "NDR",
      title: "Spatenstiche für Polizeireviere in Ueckermünde und Friedland",
      url: "https://www.tagesschau.de/inland/regional/mecklenburgvorpommern/spatenstich-fuer-polizeireviere-in-ueckermuende-und-friedland,mvregioneubrandenburg-5014.html",
      context: "Der Bericht beschreibt zwei der Neubauten und die Absicht des Landes, die Polizeiarbeit vor Ort zu stärken."
    }
  ],
  "MV26-19-009": [
    {
      date: "2026-12-10", type: "report", publisher: "NDR",
      title: "Deutsch-polnische Projekte bekommen Geld von der Europäischen Union",
      url: "https://www.ndr.de/nachrichten/mecklenburg-vorpommern/haff-mueritz/deutsch-polnische-projekte-bekommen-geld-von-der-europaeischen-union,mvregioneubrandenburg-6100.html",
      context: "Der Verein Grenzland aus Löcknitz erhält EU-Fördermittel für Ausstellungen und zweisprachige Veranstaltungen mit einer Stettiner Kunstinstitution."
    }
  ],
  "MV26-21-091": [
    {
      date: "2026-11-17", type: "release", publisher: "Staatskanzlei MV",
      title: "Schwesig kündigt beim IHK-Jahresempfang eine Förderbank an",
      url: "https://land-mv.de/aktuelles/presse/pressemitteilung/schwesig-wir-brauchen-einen-wirksamen-tankpreisdeckel",
      context: "Die Staatskanzlei gibt wieder, wie die Ministerpräsidentin das Vorhaben beim Jahresempfang der IHK Neubrandenburg begründet."
    },
    {
      date: "2026-11-25", type: "report", publisher: "NDR",
      title: "Geplante Förderbank in MV: offene Fragen zu Zeitplan und Rechtsform",
      url: "https://www.ndr.de/nachrichten/mecklenburg-vorpommern/neue-foerderbank-in-mv-mehr-wunsch-als-wirklichkeit,mvlandtag-138.html",
      context: "Der NDR fragt beim Finanzministerium und bei der NORD/LB nach, wie die Überführung des Landesförderinstituts vorbereitet wird."
    }
  ],
  "MV26-21-094": [
    {
      date: "2026-11-17", type: "release", publisher: "Staatskanzlei MV",
      title: "Schwesig erläutert die geplante Bündelung von Förderprogrammen",
      url: "https://land-mv.de/aktuelles/presse/pressemitteilung/schwesig-wir-brauchen-einen-wirksamen-tankpreisdeckel",
      context: "Die Ministerpräsidentin kündigt an, dass die Förderbank die Umsetzung der bislang auf 28 Bewilligungsstellen verteilten Programme bündeln soll."
    }
  ],
  "ST26-14-002": [
    {
      date: "2026-12-12", type: "report", publisher: "MDR",
      title: "AfD-Regierung macht Ausnahmen bei Ausgaben und fordert Verfassungsschutzakten",
      url: "https://www.mdr.de/nachrichten/sachsen-anhalt/politik/landtagswahl/afd-siegmund-buettner-verfassungsschutz-haushaltssperre,pressekonferenz-regierung-akt-100.html",
      context: "Ministerpräsident Ulrich Siegmund zählt den Wegfall eines Ministeriums auf der ersten Pressekonferenz seiner Regierung zu den bereits umgesetzten Vorhaben."
    }
  ],
  "ST26-15-003": [
    {
      date: "2026-12-10", type: "report", publisher: "ZDFheute",
      title: "AfD-Fraktion beantragt Kündigung von Rundfunkverträgen",
      url: "https://www.zdfheute.de/politik/deutschland/afd-medien-staatsvertraege-sachsen-anhalt-kuendigung-100.html",
      context: "Die AfD-Fraktion hat beantragt, die Rundfunkstaatsverträge zum Ende des Jahres 2029 zu kündigen. Der Antrag steht zur Beratung im Landtag an."
    }
  ]
};
