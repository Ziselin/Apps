"use strict";

const pressTypes = {
  report: "Medienbericht",
  release: "Pressemitteilung",
  statement: "Stellungnahme"
};

const stCoordinationPress = {
  date: "2026-12-15", type: "report", publisher: "Deutschlandfunk",
  title: "Diakonie kritisiert die geplante Koordinierungsstelle",
  url: "https://www.deutschlandfunk.de/diakonie-kritisiert-siegmunds-plaene-fuer-remigrations-koordinierungsstelle-100.html"
};
const stPersonnelPress = {
  date: "2026-12-15", type: "report", publisher: "MDR",
  title: "Geplante Personalübernahmen trotz Haushaltssperre",
  url: "https://www.mdr.de/nachrichten/deutschland/politik/afd-lehrer-polizisten-reichardt-buettner,video-klartext-haushaltssperre-einstellungsstopp-100.html"
};
const stMedicalPlacesPress = {
  date: "2026-12-15", type: "report", publisher: "dpa / Süddeutsche Zeitung",
  title: "Sachsen-Anhalt kündigt mehr Medizinstudienplätze und eine höhere Landarztquote an",
  url: "https://www.sueddeutsche.de/politik/landtag-sachsen-anhalt-plant-20-prozent-mehr-medizinstudienplaetze-dpa.urn-newsml-dpa-com-20090101-261215-930-150605"
};

const mvHospitalAllocationsPress = {
  date: "2026-12-15", type: "report", publisher: "NDR",
  title: "Kliniken in MV erhalten ihre neuen Leistungszuweisungen",
  url: "https://www.tagesschau.de/inland/regional/mecklenburgvorpommern/krankenhausreform-kliniken-in-mv-bekommen-post%2Ckrankenhausreform-170.html"
};

const pressCoverage = {
  "MV26-00-001": [
    {
      date: "2026-11-11", type: "report", publisher: "NDR",
      title: "Verbände und Gewerkschaften bewerten den Koalitionsvertrag",
      url: "https://www.tagesschau.de/inland/regional/mecklenburgvorpommern/viel-kritik-und-wenig-lob-fuer-rot-rot-gruenen-koalitionsvertrag,reax-170.html",
      context: "Der Beitrag dokumentiert das erste Echo auf den Koalitionsvertrag. Verbände begrüßen einzelne Zusagen, bezweifeln aber, dass sie mit Stellenabbau und engem Haushalt vereinbar sind."
    }
  ],
  "MV26-01-019": [
    {
      date: "2026-11-11", type: "statement", publisher: "Industrie- und Handelskammern in MV",
      title: "Die IHKs bewerten den Koalitionsvertrag aus Sicht der Wirtschaft",
      url: "https://www.ihk.de/rostock/servicemarken/presse/medieninformationen/ihks-zum-abschluss-der-koalitionsverhandlungen-in-mv-7233992",
      context: "Die Kammern begrüßen, dass Betriebe bereits gemeldete Daten nach dem Once-Only-Prinzip bei Behördenverfahren wiederverwenden können sollen."
    }
  ],
  "MV26-01-048": [
    {
      date: "2026-11-05", type: "report", publisher: "NDR",
      title: "Rot-Rot-Grün stellt Vorhaben zur Gleichstellung vor",
      url: "https://www.tagesschau.de/inland/regional/mecklenburgvorpommern/rot-rot-gruen-in-mv-zu-gleichberechtigung-frauen-stehen-im-zentrum,mvlandtag-112.html",
      context: "Die Grünen-Verhandlerin Claudia Müller beschreibt die fehlende Absicherung selbstständiger Frauen als Lücke, die das Land mit dem Bund schließen will."
    }
  ],
  "MV26-01-220": [
    {
      date: "2026-11-11", type: "report", publisher: "NDR",
      title: "Landesjugendring reagiert auf Vorhaben für junge Menschen",
      url: "https://www.ndr.de/nachrichten/mecklenburg-vorpommern/rot-rot-gruen-in-mv-mehr-unterstuetzung-fuer-kinder-und-jugendliche,koalitionsvertrag-202.html",
      context: "Der NDR beschreibt das zinslose Startdarlehen von 1.000 Euro für die erste Berufsausbildung im Land. Der Landesjugendring begrüßt die Jugendvorhaben und sieht offene Finanzierungsfragen."
    }
  ],
  "MV26-02-001": [
    {
      date: "2026-11-11", type: "report", publisher: "NDR",
      title: "Verbände und Gewerkschaften bewerten den Koalitionsvertrag",
      url: "https://www.tagesschau.de/inland/regional/mecklenburgvorpommern/viel-kritik-und-wenig-lob-fuer-rot-rot-gruenen-koalitionsvertrag,reax-170.html",
      context: "Ministerpräsidentin Manuela Schwesig nennt die gebührenfreie Kita als bestehende Leistung, die die Koalition trotz der knappen Landesfinanzen erhalten will."
    }
  ],
  "MV26-02-002": [
    {
      date: "2026-11-11", type: "statement", publisher: "GEW Mecklenburg-Vorpommern",
      title: "GEW bewertet die Bildungspläne im Koalitionsvertrag",
      url: "https://www.gew-mv.de/presse/detailseite/bildung-im-koalitionsvertrag-gew-im-wesentlichen-zufrieden-kritik-an-geplanter-erhoehung-der-wochenarbeitszeit",
      context: "Die GEW begrüßt, dass der Kita-Zukunftspakt im Koalitionsvertrag aufgegriffen wird. Die vereinbarten Qualitätsverbesserungen bleiben aus ihrer Sicht wegen der Haushaltslage hinter dem Bedarf zurück."
    },
    {
      date: "2026-12-08", type: "release", publisher: "Bildungsministerium MV",
      title: "Drese zum Personalbedarf in der Kindertagesbetreuung",
      url: "https://www.land-mv.de/aktuelles/presse/pressemitteilung/drese-gute-betreuungsangebote-mecklenburg-vorpommern-sichern-und",
      context: "Die Ministerin verweist auf den neuen Schlüssel von 1:5 in Krippen ab Januar 2027."
    },
    {
      date: "2026-07-02", type: "report", publisher: "NDR",
      title: "Landtag beschließt Kita-Reform mit kleineren Gruppen",
      url: "https://www.ndr.de/nachrichten/mecklenburg-vorpommern/landtag-beschliesst-kita-reform-kleinere-gruppen-in-krippe-und-hort,kita-514.html",
      context: "Der NDR ordnet ein, dass der Landtag die Absenkung auf fünf Krippenkinder je Fachkraft bereits im Sommer beschlossen hatte. Die Initiative Zukunft Kita MV hatte kleinere Gruppen gefordert."
    }
  ],
  "MV26-02-003": [
    {
      date: "2026-12-08", type: "release", publisher: "Bildungsministerium MV",
      title: "Drese zum Personalbedarf in der Kindertagesbetreuung",
      url: "https://www.land-mv.de/aktuelles/presse/pressemitteilung/drese-gute-betreuungsangebote-mecklenburg-vorpommern-sichern-und",
      context: "Die Ministerin nennt für Horte den 1. August 2027 als Termin für die Absenkung von 22 auf 21 Kinder je Fachkraft."
    },
    {
      date: "2026-07-02", type: "report", publisher: "NDR",
      title: "Landtag beschließt Kita-Reform mit kleineren Gruppen",
      url: "https://www.ndr.de/nachrichten/mecklenburg-vorpommern/landtag-beschliesst-kita-reform-kleinere-gruppen-in-krippe-und-hort,kita-514.html",
      context: "Der NDR berichtet über den bereits im Sommer beschlossenen Hortschlüssel von 1:21 und die vorausgegangene Kampagne für kleinere Gruppen."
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
      date: "2026-09-17", type: "report", publisher: "Bildungsspiegel",
      title: "Pilotprojekt EBSE: Wie Lernstandsdaten den Unterricht verbessern sollen",
      url: "https://bildungsspiegel.de/wissenschaft-forschung/16931-pilotprojekt-ebse-wie-lernstandsdaten-den-unterricht-verbessern-sollen",
      context: "Der Bericht erläutert, wie Schulen Lernstandsdaten nutzen sollen, um Unterricht und Förderung weiterzuentwickeln. Die Pilotschulen sollen an der Auswahl der Daten mitwirken."
    }
  ],
  "MV26-03-073": [
    {
      date: "2026-11-11", type: "statement", publisher: "GEW Mecklenburg-Vorpommern",
      title: "GEW bewertet die Bildungspläne im Koalitionsvertrag",
      url: "https://www.gew-mv.de/presse/detailseite/bildung-im-koalitionsvertrag-gew-im-wesentlichen-zufrieden-kritik-an-geplanter-erhoehung-der-wochenarbeitszeit",
      context: "Die GEW begrüßt, dass der gemeinsam erarbeitete Bildungspakt in den Koalitionsvertrag aufgenommen wurde."
    },
    {
      date: "2026-11-11", type: "report", publisher: "NDR",
      title: "Landesjugendring reagiert auf Vorhaben für junge Menschen",
      url: "https://www.ndr.de/nachrichten/mecklenburg-vorpommern/rot-rot-gruen-in-mv-mehr-unterstuetzung-fuer-kinder-und-jugendliche,koalitionsvertrag-202.html",
      context: "Der NDR nennt die Stärkung von Deutsch und Mathematik, digitale Ausstattung und zusätzliches Personal. Bei den Einstellungen verweist der Vertrag auf die Haushaltslage."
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
  "MV26-04-057": [
    {
      date: "2026-12-04", type: "release", publisher: "Wissenschaftsministerium MV",
      title: "Bund und Länder einigen sich auf langfristige Wissenschaftsfinanzierung",
      url: "https://www.land-mv.de/aktuelles/presse/pressemitteilung/wissenschaft-bund-und-laender-einigen-sich-auf-langfristige",
      context: "Das Wissenschaftsministerium begrüßt die Einigung der Gemeinsamen Wissenschaftskonferenz. Es hebt verlässlich steigende Mittel für Studium und Lehre hervor."
    }
  ],
  "MV26-05-008": [
    {...mvHospitalAllocationsPress, context: "Der NDR berichtet über die Zuweisungen und die Zusage, alle 37 Standorte zu erhalten. Welche Angebote sich vor Ort ändern, hängt von den einzelnen Zuweisungen ab."}
  ],
  "MV26-05-009": [
    {
      date: "2026-11-06", type: "report", publisher: "NDR",
      title: "Kliniken kritisieren die Folgen der Krankenhausreform",
      url: "https://www.ndr.de/nachrichten/mecklenburg-vorpommern/krankenhaus-reform-kliniken-ueben-heftige-kritik-an-plaenen,krankenhausreform-166.html",
      context: "Klinikvertreter kritisieren die kurze Frist zur neuen Zuteilung von Leistungen. Das Land verweist auf Versorgungsqualität in der Fläche, während der NDR mögliche längere Anfahrten beschreibt."
    }
  ],
  "MV26-05-010": [
    {
      date: "2026-12-15", type: "report", publisher: "NDR",
      title: "LUP-Kliniken erhalten ihre Leistungsgruppen",
      url: "https://www.ndr.de/nachrichten/mecklenburg-vorpommern/start-fuer-krankenhausreform-lup-kliniken-erhalten-leistungsgruppen,krankenhausreform-172.html",
      context: "Der NDR berichtet über die Zuteilung für die LUP-Kliniken und nennt die Schlaganfallversorgung in Ludwigslust als Beispiel für die künftigen Aufgaben eines Standorts."
    },
    {...mvHospitalAllocationsPress, context: "Der NDR erklärt, wie Land und beteiligte Stellen die Leistungsgruppen zugeordnet haben. Für die Spezialisierung bleibt entscheidend, welche Behandlungen die Häuser anschließend tatsächlich anbieten."}
  ],
  "MV26-05-039": [
    {
      date: "2026-12-18", type: "report", publisher: "NDR",
      title: "Mecklenburg-Vorpommern wirbt für den Vermittlungsausschuss",
      url: "https://www.tagesschau.de/inland/regional/mecklenburgvorpommern/umstrittene-pflegereform-mv-will-fuer-vermittlungsausschuss-werben,pflegereform-234.html",
      context: "Der NDR dokumentiert, warum das Land vor der Bundesratssitzung Änderungen an der Pflegereform erreichen wollte. Die Ministerin verwies auf mögliche Mehrkosten für Länder und Kommunen."
    },
    {
      date: "2026-12-17", type: "release", publisher: "Sozialministerium MV",
      title: "Pflegeministerin fordert Begrenzung der Eigenanteile",
      url: "https://land-mv.de/aktuelles/presse/pressemitteilung/mieth-finanzielle-schieflage-der-pflegeversicherung-darf-nicht-zu",
      context: "Die Ministerin begrüßt den Erhalt der Verhinderungspflege im Bundesentwurf und fordert Änderungen bei Eigenanteilen und Finanzierung."
    }
  ],
  "MV26-06-124": [
    {
      date: "2026-12-17", type: "release", publisher: "Sozialministerium MV",
      title: "Sozialministerium kündigt Gespräche mit der GEMA an",
      url: "https://land-mv.de/aktuelles/presse/pressemitteilung/musik-soll-verbinden-nicht-die-vereinskassen-belasten",
      context: "Das Ministerium schlägt vor, Lizenzgebühren für bis zu drei nichtkommerzielle Veranstaltungen mit freiem Eintritt pro Jahr zu übernehmen. Die Bedingungen des Pauschalvertrags stehen noch aus."
    }
  ],
  "MV26-20-087": [
    {
      date: "2026-12-16", type: "report", publisher: "NDR",
      title: "Schwesig kündigt jährlich ausgelosten Bürgerrat an",
      url: "https://www.ndr.de/nachrichten/mecklenburg-vorpommern/regierungserklaerung-im-landtag-rot-rot-gruen-und-die-ziele-fuer-diese-legislatur%2Clandtagmv-134.html",
      context: "Der NDR ordnet ein, wie die Ministerpräsidentin mit Bürgergesprächen und einem Bürgerrat mehr Beteiligung ermöglichen will."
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
  "MV26-05-065": [
    {
      date: "2026-12-07", type: "report", publisher: "NDR",
      title: "Schwerin baut ein Netz öffentlicher Defibrillatoren auf",
      url: "https://www.tagesschau.de/inland/regional/mecklenburgvorpommern/schwerin-will-leben-retten-mit-defibrillatoren,mvregioschwerin-6828.html",
      context: "Der NDR stellt Schwerins Netzwerk öffentlicher Geräte und die Standortanzeige in der Ersthelfer-App des ASB als örtliches Beispiel vor."
    }
  ],
  "MV26-06-063": [
    {
      date: "2026-11-11", type: "report", publisher: "NDR",
      title: "Landesjugendring reagiert auf Vorhaben für junge Menschen",
      url: "https://www.ndr.de/nachrichten/mecklenburg-vorpommern/rot-rot-gruen-in-mv-mehr-unterstuetzung-fuer-kinder-und-jugendliche,koalitionsvertrag-202.html",
      context: "Der NDR beschreibt die geplante Stärkung von Jugendclubs, Begegnungsorten und mobilen Angeboten. Der Landesjugendring sieht die Finanzierung der Jugendvorhaben als offene Frage."
    }
  ],
  "MV26-06-070": [
    {
      date: "2026-11-11", type: "report", publisher: "NDR",
      title: "Landesjugendring reagiert auf Vorhaben für junge Menschen",
      url: "https://www.ndr.de/nachrichten/mecklenburg-vorpommern/rot-rot-gruen-in-mv-mehr-unterstuetzung-fuer-kinder-und-jugendliche,koalitionsvertrag-202.html",
      context: "Die Koalition will eine eigenständige Strategie gemeinsam mit jungen Menschen erarbeiten. Der NDR ordnet die Zusage in die Vorschläge der Jugend-Enquete ein."
    }
  ],
  "MV26-07-010": [
    {
      date: "2026-11-05", type: "report", publisher: "NDR",
      title: "Rot-Rot-Grün stellt Vorhaben zur Gleichstellung vor",
      url: "https://www.tagesschau.de/inland/regional/mecklenburgvorpommern/rot-rot-gruen-in-mv-zu-gleichberechtigung-frauen-stehen-im-zentrum,mvlandtag-112.html",
      context: "Der NDR erläutert den angekündigten Gleichstellungscheck, mit dem die Folgen neuer Landesgesetze für Frauen geprüft werden sollen."
    }
  ],
  "MV26-07-017": [
    {
      date: "2026-11-05", type: "report", publisher: "NDR",
      title: "Rot-Rot-Grün stellt Vorhaben zur Gleichstellung vor",
      url: "https://www.tagesschau.de/inland/regional/mecklenburgvorpommern/rot-rot-gruen-in-mv-zu-gleichberechtigung-frauen-stehen-im-zentrum,mvlandtag-112.html",
      context: "Die Verhandlungsführer nennen eine gleichberechtigte Besetzung von Führungspositionen in der Landesverwaltung als Ziel."
    }
  ],
  "MV26-07-035": [
    {
      date: "2026-11-05", type: "report", publisher: "NDR",
      title: "Rot-Rot-Grün stellt Vorhaben zur Gleichstellung vor",
      url: "https://www.tagesschau.de/inland/regional/mecklenburgvorpommern/rot-rot-gruen-in-mv-zu-gleichberechtigung-frauen-stehen-im-zentrum,mvlandtag-112.html",
      context: "Laut Landesfrauenrat fehlen Schutzplätze für Frauen und Kinder sowie Beratungsangebote. Die Koalition kündigt einen Ausbau der Frauenhäuser mit Hilfe des Bundes an."
    },
    {
      date: "2026-10-11", type: "report", publisher: "NDR",
      title: "Der Landesfrauenrat warnt vor zu wenigen Schutzplätzen",
      url: "https://www.tagesschau.de/inland/regional/mecklenburgvorpommern/landesfrauenrat-mv-zu-wenige-schutzplaetze-fuer-frauen,frauenschutzplaetze-100.html",
      context: "Der Landesfrauenrat verweist auf Familien, die in Schutzhäusern abgewiesen werden, und auf Lücken bei der spezialisierten Beratung im ländlichen Raum."
    }
  ],
  "MV26-08-015": [
    {
      date: "2025-11-12", type: "report", publisher: "NDR",
      title: "Streit um die Mietpreisbremse in den Küstenorten",
      url: "https://www.ndr.de/nachrichten/mecklenburg-vorpommern/mietpreisbremse-mv-weitet-regelungen-fuer-bezahlbaren-wohnraum-aus,mietpreisbremse-206.html",
      context: "Der NDR gibt die Bedenken des Verbands norddeutscher Wohnungsunternehmen zur schon vor der Wahl angekündigten Ausweitung auf Küstenorte wieder. Der Verband erwartet davon keinen zusätzlichen Wohnraum."
    }
  ],
  "MV26-09-020": [
    {
      date: "2026-11-11", type: "report", publisher: "NDR",
      title: "Landesjugendring reagiert auf Vorhaben für junge Menschen",
      url: "https://www.ndr.de/nachrichten/mecklenburg-vorpommern/rot-rot-gruen-in-mv-mehr-unterstuetzung-fuer-kinder-und-jugendliche,koalitionsvertrag-202.html",
      context: "Der Bericht nennt ein günstigeres Ticket für 14- bis 21-jährige Schülerinnen und Schüler und ordnet es als Beitrag zur Mobilität auf dem Land ein."
    }
  ],
  "MV26-09-022": [
    {
      date: "2026-11-11", type: "report", publisher: "NDR",
      title: "Landesjugendring reagiert auf Vorhaben für junge Menschen",
      url: "https://www.ndr.de/nachrichten/mecklenburg-vorpommern/rot-rot-gruen-in-mv-mehr-unterstuetzung-fuer-kinder-und-jugendliche,koalitionsvertrag-202.html",
      context: "Der NDR berichtet aus der Debatte über ein günstiges Darlehen für den ersten Führerschein. Das Prüfkriterium der Karte folgt den Konditionen im Koalitionsvertrag."
    }
  ],
  "MV26-10-028": [
    {
      date: "2026-11-24", type: "report", publisher: "NDR",
      title: "Landwirte aus MV kritisieren die Pläne zur EU-Agrarförderung",
      url: "https://www.ndr.de/nachrichten/mecklenburg-vorpommern/weniger-foerderung-landwirte-aus-mv-kritisieren-eu-plaene-scharf,bauernverbandmv-104.html",
      context: "Der Landesbauernverband warnt vor Kürzungen ab 2028 und vor Nachteilen für größere Betriebe. Er fordert weiterhin getrennte Mittel für Landwirtschaft und ländliche Entwicklung."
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
  "MV26-11-042": [
    {
      date: "2026-06-03", type: "report", publisher: "NDR",
      title: "Landtag verabschiedet das Klimagesetz nach langer Debatte",
      url: "https://www.ndr.de/nachrichten/mecklenburg-vorpommern/nach-gut-vier-jahren-debatte-landtag-in-mv-verabschiedet-klimagesetz,klimagesetzmv-100.html",
      context: "Der NDR dokumentiert die Debatte über das bestehende Klimagesetz. Der BUND kritisiert insbesondere, dass die geplante Vorgabe zur Wiedervernässung von Moorböden gestrichen wurde."
    }
  ],
  "MV26-12-019-A": [
    {
      date: "2026-11-04", type: "statement", publisher: "GdP Mecklenburg-Vorpommern",
      title: "Polizeigewerkschaft reagiert auf die Koalitionsverhandlungen",
      url: "https://www.gdp.de/mv/de/stories/2026/11/05112026-pm",
      context: "Die Polizeigewerkschaft begrüßt die Zusage, die bisherigen Reviere zu erhalten. Sie verlangt zugleich ausreichend Personal für die Standorte."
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
  "MV26-12-020": [
    {
      date: "2026-11-04", type: "statement", publisher: "GdP Mecklenburg-Vorpommern",
      title: "Polizeigewerkschaft reagiert auf die Koalitionsverhandlungen",
      url: "https://www.gdp.de/mv/de/stories/2026/11/05112026-pm",
      context: "Die GdP begrüßt den Erhalt der Polizeistationen als Voraussetzung für eine vor Ort erreichbare Polizei."
    }
  ],
  "MV26-12-022": [
    {
      date: "2026-11-04", type: "statement", publisher: "GdP Mecklenburg-Vorpommern",
      title: "Polizeigewerkschaft reagiert auf die Koalitionsverhandlungen",
      url: "https://www.gdp.de/mv/de/stories/2026/11/05112026-pm",
      context: "Die Gewerkschaft begrüßt die geplante Stärkung der Kontaktbeamtinnen und Kontaktbeamten."
    }
  ],
  "MV26-12-034": [
    {
      date: "2026-12-22", type: "report", publisher: "NDR",
      title: "Zwei neue Polizeihubschrauber sollen Anfang 2027 in den Einsatz gehen",
      url: "https://www.tagesschau.de/inland/regional/mecklenburgvorpommern/polizei-in-mv-zwei-neue-hubschrauber-ab-2027-im-einsatz,hubschrauber-246.html",
      context: "Der NDR berichtet über die Übernahme der zweiten Maschine und den angekündigten Beginn des regulären Einsatzes."
    }
  ],
  "MV26-12-039": [
    {
      date: "2026-11-04", type: "statement", publisher: "GdP Mecklenburg-Vorpommern",
      title: "Polizeigewerkschaft reagiert auf die Koalitionsverhandlungen",
      url: "https://www.gdp.de/mv/de/stories/2026/11/05112026-pm",
      context: "Die GdP fordert für Ermittlungen gegen sexualisierte Gewalt an Kindern leistungsfähige Rechner, geeignete Software und ausreichend Fachpersonal."
    }
  ],
  "MV26-12-049-B": [
    {
      date: "2026-11-12", type: "report", publisher: "netzpolitik.org",
      title: "Analyse der Digitalpolitik im Koalitionsvertrag von MV",
      url: "https://netzpolitik.org/2026/analyse-des-koalitionsvertrages-automatisierte-datenanalyse-kommt-auch-in-mecklenburg-vorpommern/",
      context: "Die Redaktion begrüßt den Ausschluss von Palantir als Leitplanke und warnt zugleich vor Grundrechtseingriffen durch vergleichbare automatisierte Analysen."
    }
  ],
  "MV26-12-128": [
    {
      date: "2026-11-11", type: "report", publisher: "NDR",
      title: "Verbände und Gewerkschaften bewerten den Koalitionsvertrag",
      url: "https://www.tagesschau.de/inland/regional/mecklenburgvorpommern/viel-kritik-und-wenig-lob-fuer-rot-rot-gruenen-koalitionsvertrag,reax-170.html",
      context: "Der Richterbund begrüßt den Erhalt aller Gerichtsstandorte und warnt zugleich vor Personalkürzungen in der Justiz."
    }
  ],
  "MV26-12-155": [
    {
      date: "2026-11-05", type: "report", publisher: "NDR",
      title: "Rot-Rot-Grün stellt Vorhaben zur Gleichstellung vor",
      url: "https://www.tagesschau.de/inland/regional/mecklenburgvorpommern/rot-rot-gruen-in-mv-zu-gleichberechtigung-frauen-stehen-im-zentrum,mvlandtag-112.html",
      context: "Der NDR berichtet, dass die Verhandlungsführer die statistische Erfassung von Femiziden als bundespolitisches Thema angesprochen haben."
    }
  ],
  "MV26-13-005": [
    {
      date: "2026-12-02", type: "report", publisher: "NDR",
      title: "Landesrechnungshof drängt auf Reformen bei den Kommunalfinanzen",
      url: "https://www.ndr.de/nachrichten/mecklenburg-vorpommern/ohne-reformen-keine-besserung-der-kommunalen-finanzsituation,kommunalfinanzen-116.html",
      context: "Der Landesrechnungshof sieht steigende Kosten bei übertragenen Aufgaben als Hauptproblem. Der Bericht erläutert die Abhängigkeit vieler Kommunen von Landeszuweisungen außerhalb des Finanzausgleichs."
    }
  ],
  "MV26-14-048": [
    {
      date: "2026-11-18", type: "report", publisher: "NDR",
      title: "Städte und Gemeinden in MV verlangen ausstehende Kostenerstattungen",
      url: "https://www.tagesschau.de/inland/regional/mecklenburgvorpommern/kommunen-klagen-ueber-saeumige-ministerien,erstattungen-100.html",
      context: "Der Städte- und Gemeindetag verlangt die vollständige Erstattung ausstehender Kosten für unbegleitete Minderjährige. Das Finanzministerium kündigt eine zeitnahe Zahlung an."
    }
  ],
  "MV26-15-030": [
    {
      date: "2026-12-02", type: "report", publisher: "NDR",
      title: "Die Landeskulturkonferenz diskutiert Digitalisierung",
      url: "https://www.ndr.de/radiomv/digitalisierung-in-der-kultur-thema-der-landeskulturkonferenz,audio-3632680.html",
      context: "Der Radiobeitrag begleitet die Landeskulturkonferenz 2026 und beschreibt ihre Rolle für den Austausch zwischen Kulturschaffenden am Beispiel der Digitalisierung."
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
  "MV26-20-002": [
    {
      date: "2026-12-08", type: "report", publisher: "NDR",
      title: "MV beteiligt sich am Bundesratsvorstoß zur Prüfung der AfD",
      url: "https://www.tagesschau.de/inland/regional/mecklenburgvorpommern/ueberpruefung-der-afd-mv-beteiligt-sich-an-laender-initiative-im-bundesrat,afd-verbot-136.html",
      context: "Der NDR berichtet über den Vorstoß für eine ergebnisoffene Bund-Länder-Prüfung. Er dokumentiert die Reaktionen der Koalition und der AfD-Fraktion sowie eine politikwissenschaftliche Einordnung."
    }
  ],
  "MV26-21-018": [
    {
      date: "2026-11-11", type: "report", publisher: "NDR",
      title: "Verbände und Gewerkschaften bewerten den Koalitionsvertrag",
      url: "https://www.tagesschau.de/inland/regional/mecklenburgvorpommern/viel-kritik-und-wenig-lob-fuer-rot-rot-gruenen-koalitionsvertrag,reax-170.html",
      context: "DGB, Beamtenbund und Verdi kritisieren den geplanten Stellenabbau. Der Beamtenbund warnt, dass die Aufgaben trotz geringerer Stellenzahl bestehen bleiben."
    }
  ],
  "MV26-21-022": [
    {
      date: "2026-11-11", type: "report", publisher: "NDR",
      title: "Verbände und Gewerkschaften bewerten den Koalitionsvertrag",
      url: "https://www.tagesschau.de/inland/regional/mecklenburgvorpommern/viel-kritik-und-wenig-lob-fuer-rot-rot-gruenen-koalitionsvertrag,reax-170.html",
      context: "Beamtenbund, Verdi und GEW kritisieren die 41-Stunden-Woche. Die GEW warnt vor möglichen Folgen auch für Lehrkräfte."
    }
  ],
  "MV26-21-045": [
    {
      date: "2026-11-12", type: "report", publisher: "netzpolitik.org",
      title: "Analyse der Digitalpolitik im Koalitionsvertrag von MV",
      url: "https://netzpolitik.org/2026/analyse-des-koalitionsvertrages-automatisierte-datenanalyse-kommt-auch-in-mecklenburg-vorpommern/",
      context: "Die Analyse hebt den angekündigten Einsatz quelloffener Software hervor und ordnet ihn in die Pläne zur digitalen Eigenständigkeit der Verwaltung ein."
    }
  ],
  "MV26-21-072": [
    {
      date: "2026-12-02", type: "report", publisher: "NDR",
      title: "Landesrechnungshof drängt auf Reformen bei den Kommunalfinanzen",
      url: "https://www.ndr.de/nachrichten/mecklenburg-vorpommern/ohne-reformen-keine-besserung-der-kommunalen-finanzsituation,kommunalfinanzen-116.html",
      context: "Der Landesrechnungshof beziffert den Anteil kommunaler Sozialausgaben und benennt die Eingliederungshilfe als einen Treiber des Anstiegs."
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
    },
    {
      date: "2026-11-11", type: "statement", publisher: "Industrie- und Handelskammern in MV",
      title: "Die IHKs bewerten den Koalitionsvertrag aus Sicht der Wirtschaft",
      url: "https://www.ihk.de/rostock/servicemarken/presse/medieninformationen/ihks-zum-abschluss-der-koalitionsverhandlungen-in-mv-7233992",
      context: "Die Kammern sehen in der geplanten Förderbank eine Möglichkeit, Investitionen zu erleichtern, und bieten der Landesregierung ihre Mitarbeit an."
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
  "ST26-01-002": [
    {
      date: "2026-09-02", type: "report", publisher: "MDR",
      title: "Wahlprogramme zu Sozial- und Gesundheitspolitik im Vergleich",
      url: "https://www.mdr.de/nachrichten/sachsen-anhalt/landtagswahl/vergleich-parteien-106,wahlprogramm-soziales-gesundheit-100.html",
      context: "Der MDR ordnet das einmalige Kinderwillkommensgeld den unterschiedlichen familienpolitischen Schwerpunkten der Parteien zu."
    }
  ],
  "ST26-01-009": [
    {
      date: "2026-09-02", type: "report", publisher: "MDR",
      title: "Wahlprogramme zu Sozial- und Gesundheitspolitik im Vergleich",
      url: "https://www.mdr.de/nachrichten/sachsen-anhalt/landtagswahl/vergleich-parteien-106,wahlprogramm-soziales-gesundheit-100.html",
      context: "Der MDR führt die Verankerung von Elternrechten in der Landesverfassung als Programmpunkt auf und stellt sie anderen familienpolitischen Ansätzen gegenüber."
    }
  ],
  "ST26-01-013": [
    {
      date: "2026-12-15", type: "report", publisher: "MDR",
      title: "Landtag verlängert Kita-Geschwisterbonus bis Ende 2028",
      url: "https://www.tagesschau.de/inland/regional/sachsenanhalt/kita-beitrag-landtag-gesetz-verlaengert-2028,kinderfoerdergesetz-100.html",
      context: "Der MDR berichtet über die Mehrheit für die Verlängerung des Geschwisterbonus bis Ende 2028. Die beschlossene Entlastung betrifft Familien mit mehreren Kindern."
    },
    {
      date: "2026-11-19", type: "report", publisher: "MDR",
      title: "Landtag fordert einen Plan für beitragsfreie Kitas",
      url: "https://www.tagesschau.de/inland/regional/sachsenanhalt/kita-beitraege-abschaffung-antrag-angenommen-geschwister,landtag-638.html",
      context: "Der MDR berichtet über den Auftrag des Landtags für einen Stufenplan. Die CDU bezweifelt die Finanzierung und das Sozialministerium beziffert die zusätzlichen Kosten auf rund 190 Millionen Euro jährlich."
    }
  ],
  "ST26-02-004": [
    {
      date: "2026-11-15", type: "report", publisher: "tagesschau.de",
      title: "Menschen mit Einwanderungsgeschichte berichten von Verunsicherung",
      url: "https://www.tagesschau.de/inland/gesellschaft/sachsen-anhalt-afd-migranten-residenzpflicht-100.html",
      context: "Die tagesschau nennt das geplante Vorgehen gegen Kirchenasyl unter den Vorhaben, die von LAMSA beschriebene Verunsicherung auslösen."
    }
  ],
  "ST26-02-005": [
    {
      date: "2026-12-09", type: "report", publisher: "ZDFheute",
      title: "Welche Vorhaben Sachsen-Anhalts Regierung kurzfristig ändern kann",
      url: "https://www.zdfheute.de/politik/deutschland/afd-sachsen-anhalt-siegmund-versprechen-plaene-100.html",
      context: "ZDFheute ordnet ein, dass eine Änderung des Asylgrundrechts die Kompetenzen des Landes überschreitet."
    }
  ],
  "ST26-02-013": [
    {
      date: "2026-11-15", type: "report", publisher: "tagesschau.de",
      title: "Menschen mit Einwanderungsgeschichte berichten von Verunsicherung",
      url: "https://www.tagesschau.de/inland/gesellschaft/sachsen-anhalt-afd-migranten-residenzpflicht-100.html",
      context: "Der Bericht nennt die geplante Heranziehung von Vermögen. Das Landesnetzwerk der Migrantenorganisationen schildert die Sorgen, die Betroffene seit der Wahl in die Beratungsstelle tragen."
    }
  ],
  "ST26-02-014": [
    {
      date: "2026-12-12", type: "report", publisher: "MDR",
      title: "Landesregierung stellt erste Vorhaben und Ausnahmen von der Haushaltssperre vor",
      url: "https://www.mdr.de/nachrichten/sachsen-anhalt/politik/landtagswahl/afd-siegmund-buettner-verfassungsschutz-haushaltssperre,pressekonferenz-regierung-akt-100.html",
      context: "Der Innenminister kündigt an, den Weg zu einer Arbeitspflicht per Erlass prüfen zu lassen. Der Bericht dokumentiert die Ankündigung."
    },
    {
      date: "2026-11-15", type: "report", publisher: "tagesschau.de",
      title: "Menschen mit Einwanderungsgeschichte berichten von Verunsicherung",
      url: "https://www.tagesschau.de/inland/gesellschaft/sachsen-anhalt-afd-migranten-residenzpflicht-100.html",
      context: "Die tagesschau verbindet den Wahlprogrammpunkt zur Arbeitspflicht mit der Perspektive des Landesnetzwerks der Migrantenorganisationen und dessen Beratungspraxis."
    }
  ],
  "ST26-02-027": [
    {
      date: "2026-12-11", type: "report", publisher: "MDR",
      title: "Wirtschaft und Forschung über den Regierungswechsel",
      url: "https://www.tagesschau.de/inland/regional/sachsenanhalt/erwartungen-afd-regierung-handwerk-industrie,unternehmen-124.html",
      context: "Unternehmen schildern Sorgen um die Gewinnung ausländischer Fachkräfte. Das IWH warnt vor gesamtwirtschaftlichen Folgen einer ausländerfeindlichen Atmosphäre."
    }
  ],
  "ST26-02-030": [
    {
      ...stCoordinationPress,
      context: "Die Diakonie äußert Bedenken zur Ausrichtung der angekündigten Rückführungspolitik. Der Beitrag liefert keine Vollzugszahlen."
    },
    {
      date: "2026-12-09", type: "report", publisher: "ZDFheute",
      title: "Welche Vorhaben Sachsen-Anhalts Regierung kurzfristig ändern kann",
      url: "https://www.zdfheute.de/politik/deutschland/afd-sachsen-anhalt-siegmund-versprechen-plaene-100.html",
      context: "ZDFheute erläutert zu der geplanten Abschiebeoffensive, dass Sachsen-Anhalt auf die Zusammenarbeit der Herkunftsstaaten und auf Entscheidungen des Bundes angewiesen ist."
    }
  ],
  "ST26-02-032": [
    {
      date: "2026-12-09", type: "report", publisher: "ZDFheute",
      title: "Welche Vorhaben Sachsen-Anhalts Regierung kurzfristig ändern kann",
      url: "https://www.zdfheute.de/politik/deutschland/afd-sachsen-anhalt-siegmund-versprechen-plaene-100.html",
      context: "Der Beitrag führt zusätzliche Abschiebehaftplätze als Programmpunkt auf und ordnet die Handlungsspielräume des Landes bei Rückführungen ein."
    }
  ],
  "ST26-02-035": [
    {
      ...stCoordinationPress,
      context: "Der Deutschlandfunk dokumentiert Kritik der Diakonie an der angekündigten Koordinierungsstelle und ihrer Bezeichnung. Die Stelle ist mit der Taskforce aus dem Wahlprogramm thematisch verwandt."
    },
    {
      date: "2026-11-15", type: "report", publisher: "tagesschau.de",
      title: "Menschen mit Einwanderungsgeschichte berichten von Verunsicherung",
      url: "https://www.tagesschau.de/inland/gesellschaft/sachsen-anhalt-afd-migranten-residenzpflicht-100.html",
      context: "Die tagesschau nennt die geplante Taskforce und dokumentiert, welche Sorgen zu Abschiebungen das Landesnetzwerk aus Beratungsgesprächen kennt."
    }
  ],
  "ST26-02-044": [
    {
      ...stCoordinationPress,
      context: "Der Deutschlandfunk berichtet über die Reaktion der Diakonie auf die in der Regierungserklärung angekündigte Koordinierungsstelle in der Staatskanzlei."
    }
  ],
  "ST26-03-002": [
    {
      date: "2026-12-08", type: "statement", publisher: "Deutscher Kulturrat",
      title: "Kulturrat fordert die Einhaltung des Kulturfördergesetzes",
      url: "https://www.kulturrat.de/presse/pressemitteilung/sachsen-anhalt-kultur-in-gefahr/",
      context: "Der Kulturrat nennt den geplanten Wegfall des Mietkostenzuschusses für das Deutsche Zentrum Kulturgutverluste und fordert die Einhaltung des Kulturfördergesetzes."
    }
  ],
  "ST26-03-003": [
    {
      date: "2026-12-08", type: "statement", publisher: "Deutscher Kulturrat",
      title: "Kulturrat fordert die Einhaltung des Kulturfördergesetzes",
      url: "https://www.kulturrat.de/presse/pressemitteilung/sachsen-anhalt-kultur-in-gefahr/",
      context: "Der Kulturrat zählt die geplante Landesstelle für Kriegerdenkmäler zu den Änderungen in der Kulturpolitik."
    }
  ],
  "ST26-03-006": [
    {
      date: "2026-12-08", type: "statement", publisher: "Deutscher Kulturrat",
      title: "Kulturrat fordert die Einhaltung des Kulturfördergesetzes",
      url: "https://www.kulturrat.de/presse/pressemitteilung/sachsen-anhalt-kultur-in-gefahr/",
      context: "Der Kulturrat benennt die angekündigten Vorgaben für die Gestaltung öffentlicher Bauten als Teil der kulturpolitischen Neuausrichtung."
    }
  ],
  "ST26-03-007": [
    {
      date: "2026-12-08", type: "statement", publisher: "Deutscher Kulturrat",
      title: "Kulturrat fordert die Einhaltung des Kulturfördergesetzes",
      url: "https://www.kulturrat.de/presse/pressemitteilung/sachsen-anhalt-kultur-in-gefahr/",
      context: "Der Kulturrat stellt dem Identitätskriterium die gesetzlich verankerten Grundsätze der Kunstfreiheit, Gleichbehandlung und kulturellen Vielfalt gegenüber."
    }
  ],
  "ST26-03-019": [
    {
      date: "2026-09-23", type: "report", publisher: "MDR",
      title: "Radio Corax und Evangelische Akademie zur unsicheren Förderung",
      url: "https://www.mdr.de/nachrichten/sachsen-anhalt/landtagswahl/zuversicht-trotz-ungewisser-foerderung-104,afd-will-radio-corax-und-der-evangelischen-akademie-die-foerdermittel-streichen-100.html",
      context: "Der MDR lässt Beschäftigte der Evangelischen Akademie zu Wort kommen und beschreibt, was der angekündigte Förderstopp für deren Dialogarbeit bedeuten könnte."
    }
  ],
  "ST26-04-004": [
    {
      date: "2026-12-11", type: "report", publisher: "MDR",
      title: "Bildungs-, Wissenschafts- und Kulturpläne lösen Kritik aus",
      url: "https://www.tagesschau.de/inland/regional/sachsenanhalt/kultur-wissenschaft-sonderklassen-vorhaben-afd,bildung-akt-102.html",
      context: "Der Verband Bildung und Erziehung erörtert Chancen von Förderschulen und warnt davor, den Lehrkräftemangel von einem Lernort zum anderen zu verschieben."
    },
    {
      date: "2026-09-10", type: "report", publisher: "tagesschau.de",
      title: "Was die AfD an Schulen in Sachsen-Anhalt verändern könnte",
      url: "https://www.tagesschau.de/inland/innenpolitik/afd-sachsen-anhalt-bildungspolitik-100.html",
      context: "Die tagesschau ordnet die Abkehr vom gemeinsamen Unterricht ein und erläutert rechtliche Grenzen für die Rücknahme von Inklusion."
    }
  ],
  "ST26-04-008": [
    {
      date: "2026-09-10", type: "report", publisher: "tagesschau.de",
      title: "Was die AfD an Schulen in Sachsen-Anhalt verändern könnte",
      url: "https://www.tagesschau.de/inland/innenpolitik/afd-sachsen-anhalt-bildungspolitik-100.html",
      context: "Die Analyse erläutert die Spielräume des Bildungsministeriums bei Lehrplänen und setzt die gewünschte Neugewichtung des Geschichtsunterrichts in diesen Rahmen."
    }
  ],
  "ST26-04-011": [
    {
      date: "2026-12-11", type: "report", publisher: "MDR",
      title: "Bildungs-, Wissenschafts- und Kulturpläne lösen Kritik aus",
      url: "https://www.tagesschau.de/inland/regional/sachsenanhalt/kultur-wissenschaft-sonderklassen-vorhaben-afd,bildung-akt-102.html",
      context: "Der MDR berichtet, dass die Entfernung von Regenbogenflaggen als Maßnahme für die ersten 100 Tage angekündigt wurde."
    }
  ],
  "ST26-04-013": [
    {
      date: "2026-12-11", type: "report", publisher: "MDR",
      title: "Bildungs-, Wissenschafts- und Kulturpläne lösen Kritik aus",
      url: "https://www.tagesschau.de/inland/regional/sachsenanhalt/kultur-wissenschaft-sonderklassen-vorhaben-afd,bildung-akt-102.html",
      context: "Der Bericht nennt die geplante Bundesflagge an Schulgebäuden. Das Wahlprogramm formuliert darüber hinaus einen täglichen Rhythmus."
    }
  ],
  "ST26-04-014-B": [
    {
      date: "2026-04-09", type: "report", publisher: "MDR",
      title: "Sachsen-Anhalt überlässt Handyregeln den Schulen",
      url: "https://www.mdr.de/nachrichten/sachsen-anhalt/handy-verbot-schule-smartphone-regelung-bildungsministerium-104.html",
      context: "Der MDR beschreibt die Ausgangslage vor dem Regierungswechsel. Die Schulen konnten Handyregeln eigenständig festlegen und das Land setzte auf Orientierung per Erlass."
    }
  ],
  "ST26-04-023": [
    {
      date: "2026-12-22", type: "report", publisher: "MDR",
      title: "Bildungsminister erläutert Einstellungen trotz Haushaltssperre",
      url: "https://www.mdr.de/nachrichten/sachsen-anhalt/landespolitik/neue-regierung-kuendigung-staatsvertraege,landespressekonferenz-kabinett-100.html",
      context: "Der Bildungsminister erklärt, der Einstellungsstopp erfasse Lehrkräfte einschließlich Quereinsteiger nicht. Einstellungszahlen nennt der Bericht dazu nicht."
    },
    {
      ...stPersonnelPress,
      context: "Laut MDR kündigt der Bildungsminister an, Referendarinnen und Referendare in Halle und Magdeburg trotz Haushaltssperre zu übernehmen."
    },
    {
      date: "2026-12-11", type: "statement", publisher: "GEW Sachsen-Anhalt",
      title: "GEW fordert Ausnahmen vom Einstellungsstopp",
      url: "https://www.gew-sachsenanhalt.net/presse/detailseite/gew-konfrontiert-ministerpraesident-siegmund-mit-seiner-eigenen-warnung-einstellungsstopp-als-bankrotterklaerung-4",
      context: "Die GEW warnt vor Unterrichtsausfall und Abwanderung von Nachwuchs. Sie fordert generelle Ausnahmen für Lehrkräfte und Personen im Vorbereitungsdienst."
    },
    {
      date: "2026-12-12", type: "report", publisher: "MDR",
      title: "Landesregierung stellt erste Vorhaben und Ausnahmen von der Haushaltssperre vor",
      url: "https://www.mdr.de/nachrichten/sachsen-anhalt/politik/landtagswahl/afd-siegmund-buettner-verfassungsschutz-haushaltssperre,pressekonferenz-regierung-akt-100.html",
      context: "Die Landesregierung erklärt, dass 40 angehende Lehrkräfte vom Einstellungsstopp ausgenommen worden seien. Der Bericht dokumentiert die Reichweite der angekündigten Ausnahme."
    }
  ],
  "ST26-04-026": [
    {
      date: "2026-09-10", type: "report", publisher: "tagesschau.de",
      title: "Was die AfD an Schulen in Sachsen-Anhalt verändern könnte",
      url: "https://www.tagesschau.de/inland/innenpolitik/afd-sachsen-anhalt-bildungspolitik-100.html",
      context: "Die tagesschau erläutert, dass eine Ersetzung der Schulpflicht durch häuslichen Unterricht auf verfassungsrechtliche Hürden stößt."
    }
  ],
  "ST26-04-030": [
    {
      date: "2026-12-11", type: "report", publisher: "MDR",
      title: "Bildungs-, Wissenschafts- und Kulturpläne lösen Kritik aus",
      url: "https://www.tagesschau.de/inland/regional/sachsenanhalt/kultur-wissenschaft-sonderklassen-vorhaben-afd,bildung-akt-102.html",
      context: "Der MDR beschreibt den Plan, ukrainische Kinder getrennt zu unterrichten, und setzt ihn ins Verhältnis zu den bisherigen Willkommensklassen."
    },
    {
      date: "2026-07-30", type: "report", publisher: "CORRECTIV",
      title: "Rechtliche Einordnung der AfD-Pläne für Schulen und Hochschulen",
      url: "https://correctiv.org/aktuelles/afd/2026/07/30/schule-unter-der-afd-die-plaene-und-was-wirklich-moeglich-waere/",
      context: "Von CORRECTIV befragte Rechtsexperten ordnen gesonderte Klassen für geflüchtete Kinder ein und diskutieren die Grenzen einer auf Dauer angelegten Trennung."
    }
  ],
  "ST26-04-032": [
    {
      date: "2026-12-11", type: "report", publisher: "MDR",
      title: "Bildungs-, Wissenschafts- und Kulturpläne lösen Kritik aus",
      url: "https://www.tagesschau.de/inland/regional/sachsenanhalt/kultur-wissenschaft-sonderklassen-vorhaben-afd,bildung-akt-102.html",
      context: "Der MDR nennt Wachdienste an Schulen mit Gewaltproblemen als Vorhaben des 100-Tage-Programms."
    },
    {
      date: "2026-07-30", type: "report", publisher: "CORRECTIV",
      title: "Rechtliche Einordnung der AfD-Pläne für Schulen und Hochschulen",
      url: "https://correctiv.org/aktuelles/afd/2026/07/30/schule-unter-der-afd-die-plaene-und-was-wirklich-moeglich-waere/",
      context: "Die befragten Rechtsexperten halten Wachdienste grundsätzlich für möglich und weisen auf die Risiken hin, wenn externe Anbieter Zugang zu Schülerinnen und Schülern erhalten."
    }
  ],
  "ST26-05-006": [
    {
      date: "2026-12-11", type: "report", publisher: "MDR",
      title: "Bildungs-, Wissenschafts- und Kulturpläne lösen Kritik aus",
      url: "https://www.tagesschau.de/inland/regional/sachsenanhalt/kultur-wissenschaft-sonderklassen-vorhaben-afd,bildung-akt-102.html",
      context: "Die Vorsitzende der Studierendenrätekonferenz warnt vor dem Wegfall von Beratung, Sportangeboten und Sozialdarlehen, falls die Vertretungen geschwächt werden."
    }
  ],
  "ST26-06-001": [
    {
      ...stPersonnelPress,
      context: "Der Innenminister kündigt laut MDR für 2027 die Übernahme der derzeit ausgebildeten Polizeianwärter an. Ab März sollen außerdem 150 neue Anwärter eingestellt werden."
    }
  ],
  "ST26-06-020": [
    {
      date: "2026-08-30", type: "report", publisher: "ZDFheute",
      title: "Polizeirechtler sieht bei der geplanten Bürgerwacht rechtliche Hürden",
      url: "https://www.zdfheute.de/politik/deutschland/afd-sachsen-anhalt-buergerwacht-plan-100.html",
      context: "Der Polizeirechtler Markus Thiel hält einen freiwilligen Polizeidienst grundsätzlich für regelbar und sieht in einer dritten Säule mit hoheitlichen Befugnissen verfassungsrechtliche Probleme."
    }
  ],
  "ST26-06-021": [
    {
      date: "2026-09-02", type: "report", publisher: "MDR",
      title: "Wahlprogramme zur Sicherheit im Vergleich",
      url: "https://www.mdr.de/nachrichten/sachsen-anhalt/landtagswahl/vergleich-parteien-106,wahlprogramm-sicherheit-104.html",
      context: "Der MDR vergleicht die Vorschläge der Parteien und nennt für die AfD die Bündelung von Brandschutz, Rettungsdienst und Katastrophenschutz in einem Gesetz."
    }
  ],
  "ST26-07-001": [
    {
      date: "2026-12-13", type: "report", publisher: "MDR",
      title: "Richterbund warnt vor Folgen des Einstellungsstopps",
      url: "https://www.tagesschau.de/inland/regional/sachsenanhalt/haushaltssperre-auswirkungen-,richterbund-warnt-personalmangel-100.html",
      context: "Der Richterbund hält schnellere Verfahren für sinnvoll. Er nennt ausreichend qualifiziertes Personal als Voraussetzung und warnt vor den Folgen des Einstellungsstopps."
    }
  ],
  "ST26-07-002": [
    {
      date: "2026-12-13", type: "report", publisher: "MDR",
      title: "Richterbund warnt vor Folgen des Einstellungsstopps",
      url: "https://www.tagesschau.de/inland/regional/sachsenanhalt/haushaltssperre-auswirkungen-,richterbund-warnt-personalmangel-100.html",
      context: "Der Richterbund lehnt politische Vorgaben zur Strafzumessung ab und verweist auf die Bindung der Gerichte an Recht und Gesetz."
    }
  ],
  "ST26-07-004": [
    {
      date: "2026-12-13", type: "report", publisher: "MDR",
      title: "Richterbund warnt vor Folgen des Einstellungsstopps",
      url: "https://www.tagesschau.de/inland/regional/sachsenanhalt/haushaltssperre-auswirkungen-,richterbund-warnt-personalmangel-100.html",
      context: "Der Richterbund sieht wegen Ruhestandsabgängen und gesperrten Einstellungen Engpässe in mehreren Berufsgruppen der Justiz."
    }
  ],
  "ST26-07-009": [
    {
      date: "2026-11-14", type: "report", publisher: "MDR",
      title: "Kontrollen in der JVA Halle decken verbotene Gegenstände auf",
      url: "https://www.mdr.de/nachrichten/sachsen-anhalt/halle/halle/gefaengnis-kontrollen,durchsuchungen-jva-halle-100.html",
      context: "Der MDR dokumentiert als Ausgangslage eine länderübergreifende Kontrolle an beiden Standorten der JVA Halle und die dabei gefundenen verbotenen Gegenstände."
    }
  ],
  "ST26-08-007": [
    {
      date: "2026-12-08", type: "statement", publisher: "Deutscher Kulturrat",
      title: "Kulturrat fordert die Einhaltung des Kulturfördergesetzes",
      url: "https://www.kulturrat.de/presse/pressemitteilung/sachsen-anhalt-kultur-in-gefahr/",
      context: "Der Kulturrat nennt die angekündigte Patriotismuserklärung für geförderte Vereine und verweist auf Kunstfreiheit und Gleichbehandlung als geltende Fördergrundsätze."
    }
  ],
  "ST26-09-010": [
    {
      date: "2026-12-11", type: "report", publisher: "MDR",
      title: "Wirtschaft und Forschung über den Regierungswechsel",
      url: "https://www.tagesschau.de/inland/regional/sachsenanhalt/erwartungen-afd-regierung-handwerk-industrie,unternehmen-124.html",
      context: "Die Handwerkskammer Halle begründet den Bedarf an finanzieller Unterstützung für die Meisterausbildung mit anstehenden Betriebsübergaben. Sie wirbt für den bestehenden Meisterbonus."
    }
  ],
  "ST26-10-001": [
    {
      date: "2026-09-02", type: "report", publisher: "MDR",
      title: "Wahlprogramme im Vergleich zu Energie und Klima",
      url: "https://www.mdr.de/nachrichten/sachsen-anhalt/landtagswahl/vergleich-parteien-106,wahlprogramm-energie-klima-100.html",
      context: "Im Programmvergleich stellt der MDR die Abschaffung der Förderung für erneuerbare Energien den Ausbauplänen anderer Parteien gegenüber."
    }
  ],
  "ST26-10-002": [
    {
      date: "2026-09-02", type: "report", publisher: "MDR",
      title: "Wahlprogramme im Vergleich zu Energie und Klima",
      url: "https://www.mdr.de/nachrichten/sachsen-anhalt/landtagswahl/vergleich-parteien-106,wahlprogramm-energie-klima-100.html",
      context: "Der MDR nennt die Senkung auf den EU-Mindestwert als Bundesratsvorhaben. Auch die Linke spricht sich im Vergleich für eine Senkung der Stromsteuer auf Bundesebene aus."
    }
  ],
  "ST26-10-003": [
    {
      date: "2026-09-02", type: "report", publisher: "MDR",
      title: "Wahlprogramme im Vergleich zu Energie und Klima",
      url: "https://www.mdr.de/nachrichten/sachsen-anhalt/landtagswahl/vergleich-parteien-106,wahlprogramm-energie-klima-100.html",
      context: "Der MDR beschreibt die Auflösung der Landesenergieagentur als Teil des von der AfD vorgeschlagenen Kurswechsels in der Energiepolitik."
    }
  ],
  "ST26-10-004": [
    {
      date: "2026-09-02", type: "report", publisher: "MDR",
      title: "Wahlprogramme im Vergleich zu Energie und Klima",
      url: "https://www.mdr.de/nachrichten/sachsen-anhalt/landtagswahl/vergleich-parteien-106,wahlprogramm-energie-klima-100.html",
      context: "Der MDR stellt die geplante Abschaffung des Akzeptanzgesetzes den Beteiligungsmodellen anderer Parteien für Gemeinden und Anwohner gegenüber."
    }
  ],
  "ST26-10-006": [
    {
      date: "2026-09-02", type: "report", publisher: "MDR",
      title: "Wahlprogramme im Vergleich zu Energie und Klima",
      url: "https://www.mdr.de/nachrichten/sachsen-anhalt/landtagswahl/vergleich-parteien-106,wahlprogramm-energie-klima-100.html",
      context: "Der MDR stellt das geplante Aussetzen des Windkraftausbaus den Vorschlägen anderer Parteien für neue Anlagen und Beteiligungsmodelle gegenüber."
    }
  ],
  "ST26-10-010": [
    {
      date: "2026-01-14", type: "report", publisher: "MDR",
      title: "Wie Sachsen-Anhalt auf längere Stromausfälle vorbereitet ist",
      url: "https://www.mdr.de/nachrichten/sachsen-anhalt/stromausfall-notfallplan-stadtwerke-netzbetreiber-krankenhaeuser-106.html",
      context: "Der MDR fragt Netzbetreiber, Stadtwerke und Kliniken nach vorhandenen Vorkehrungen für einen längeren Stromausfall. Der Beitrag dokumentiert die Ausgangslage vor dem Wahlprogramm."
    }
  ],
  "ST26-10-015": [
    {
      date: "2026-09-02", type: "report", publisher: "MDR",
      title: "Wahlprogramme im Vergleich zu Energie und Klima",
      url: "https://www.mdr.de/nachrichten/sachsen-anhalt/landtagswahl/vergleich-parteien-106,wahlprogramm-energie-klima-100.html",
      context: "Der MDR erläutert im Wahlprogrammvergleich, dass die AfD den Kohlestandort über 2038 hinaus erhalten will."
    }
  ],
  "ST26-10-016": [
    {
      date: "2026-09-02", type: "report", publisher: "MDR",
      title: "Wahlprogramme im Vergleich zu Energie und Klima",
      url: "https://www.mdr.de/nachrichten/sachsen-anhalt/landtagswahl/vergleich-parteien-106,wahlprogramm-energie-klima-100.html",
      context: "Der MDR vergleicht die Forderungen zur Kernenergie. Neben der AfD verlangt auch die FDP einen bundesrechtlichen Rahmen zur Reaktivierung geeigneter Anlagen."
    }
  ],
  "ST26-10-024": [
    {
      date: "2026-09-02", type: "report", publisher: "MDR",
      title: "Wahlprogramme im Vergleich zu Energie und Klima",
      url: "https://www.mdr.de/nachrichten/sachsen-anhalt/landtagswahl/vergleich-parteien-106,wahlprogramm-energie-klima-100.html",
      context: "Der Wahlprogrammvergleich nennt den geforderten Austritt aus dem Pariser Klimaschutzabkommen und die Abschaffung des Bundesklimaschutzgesetzes."
    }
  ],
  "ST26-10-025": [
    {
      date: "2026-09-02", type: "report", publisher: "MDR",
      title: "Wahlprogramme im Vergleich zu Energie und Klima",
      url: "https://www.mdr.de/nachrichten/sachsen-anhalt/landtagswahl/vergleich-parteien-106,wahlprogramm-energie-klima-100.html",
      context: "Der MDR nennt die Bundesratsinitiative zum Ende des Emissionshandels als Teil der Energiepolitik der AfD."
    }
  ],
  "ST26-12-001": [
    {
      date: "2026-11-03", type: "report", publisher: "MDR",
      title: "Kommunalverbände fordern mehr Geld für Städte, Gemeinden und Landkreise",
      url: "https://www.mdr.de/nachrichten/sachsen-anhalt/landespolitik/news-heimatmilliarde-forderung-stadte-kreise,kommunen-finanzen-110.html",
      context: "Die Kommunalverbände fordern zusätzlich eine Milliarde Euro jährlich für Pflichtaufgaben und Investitionen. Der geschäftsführende Finanzminister sieht im Landeshaushalt dafür keinen Spielraum."
    }
  ],
  "ST26-13-006": [
    {
      date: "2026-11-02", type: "report", publisher: "MDR",
      title: "Elbfähre Ferchland–Grieben fällt monatelang aus",
      url: "https://www.mdr.de/nachrichten/sachsen-anhalt/magdeburg/jerichow/ferchland-grieben-revision-elbe,elbfaehre-146.html",
      context: "Der MDR zeigt an der Revision der Elbfähre, wie Land und Landkreis die Kosten derzeit teilen und welche Umwege die Ausfallzeit für Pendelnde bedeutet."
    }
  ],
  "ST26-14-002": [
    {
      date: "2026-12-12", type: "report", publisher: "MDR",
      title: "AfD-Regierung macht Ausnahmen bei Ausgaben und fordert Verfassungsschutzakten",
      url: "https://www.mdr.de/nachrichten/sachsen-anhalt/politik/landtagswahl/afd-siegmund-buettner-verfassungsschutz-haushaltssperre,pressekonferenz-regierung-akt-100.html",
      context: "Ministerpräsident Ulrich Siegmund zählt den Wegfall eines Ministeriums auf der ersten Pressekonferenz seiner Regierung zu den bereits umgesetzten Vorhaben."
    },
    {
      date: "2026-12-11", type: "report", publisher: "MDR",
      title: "Wirtschaft und Forschung über den Regierungswechsel",
      url: "https://www.tagesschau.de/inland/regional/sachsenanhalt/erwartungen-afd-regierung-handwerk-industrie,unternehmen-124.html",
      context: "Die Handwerkskammer Magdeburg erläutert, welche Vorteile sie in der Zusammenlegung von Finanz- und Wirtschaftsressort sieht."
    }
  ],
  "ST26-15-002": [
    {
      date: "2026-09-23", type: "report", publisher: "MDR",
      title: "Radio Corax und Evangelische Akademie zur unsicheren Förderung",
      url: "https://www.mdr.de/nachrichten/sachsen-anhalt/landtagswahl/zuversicht-trotz-ungewisser-foerderung-104,afd-will-radio-corax-und-der-evangelischen-akademie-die-foerdermittel-streichen-100.html",
      context: "Redaktionsmitglieder und Beteiligte des mehrsprachigen Programms schildern die Bedeutung des Senders für Menschen mit Flucht- und Migrationserfahrung."
    },
    {
      date: "2026-12-08", type: "statement", publisher: "Deutscher Kulturrat",
      title: "Kulturrat fordert die Einhaltung des Kulturfördergesetzes",
      url: "https://www.kulturrat.de/presse/pressemitteilung/sachsen-anhalt-kultur-in-gefahr/",
      context: "Der Kulturrat nennt die geplante Streichung der Förderung für Radio Corax und fordert die Beachtung des Kulturfördergesetzes."
    }
  ],
  "ST26-15-003": [
    {
      date: "2026-12-22", type: "report", publisher: "epd medien",
      title: "Siegmund nennt Zeitplan für das Zustimmungsgesetz",
      url: "https://medien.epd.de/article/5748",
      context: "Der Bericht nennt Januar für die geplante Einbringung und Februar für den angestrebten Beschluss. Er dokumentiert auch die Reaktion des MDR auf das geplante Verfahren."
    },
    {
      date: "2026-12-22", type: "report", publisher: "Deutschlandfunk",
      title: "Landesregierung unterzeichnet Arbeitsauftrag zur Kündigung der Staatsverträge",
      url: "https://www.deutschlandfunk.de/regierung-in-sachsen-anhalt-bringt-kuendigung-von-staatsvertraegen-auf-den-weg-102.html",
      context: "Der Deutschlandfunk berichtet über den unterzeichneten Arbeitsauftrag und den angekündigten Gesetzentwurf. Die Kündigungen selbst stehen noch aus."
    },
    {
      date: "2026-12-18", type: "statement", publisher: "Konferenz der Landessportbünde",
      title: "Sportverbände wollen vielfältige regionale Berichterstattung sichern",
      url: "https://www.lsb-sachsen-anhalt.de/aktuelles/detailansicht/organisierter-sport-in-deutschland-warnt-vor-folgen-einer-kuendigung-der-medienstaatsvertraege-1",
      context: "Die Sportverbände fordern, dass in einer möglichen neuen Medienordnung auch kleinere Sportarten, Vereine und ehrenamtliches Engagement sichtbar bleiben."
    },
    {
      date: "2026-12-16", type: "statement", publisher: "MDR",
      title: "MDR reagiert auf den Landtagsbeschluss zur Kündigung der Staatsverträge",
      url: "https://www.mdr.de/presse/landtagsdebatte-beschluss-sachsen-anhalt%2Creaktion-stellungnahme-mdr-kuendigung-medienstaatsvertraege-100.html",
      context: "Der MDR nimmt als betroffene Rundfunkanstalt Stellung zum Beschluss. Der Auftrag des Landtags richtet sich an die Landesregierung, die die Kündigungen erklären müsste."
    },
    {
      date: "2026-12-16", type: "report", publisher: "tagesschau.de",
      title: "Fragen und Antworten zur Kündigung der Medienstaatsverträge",
      url: "https://www.tagesschau.de/inland/innenpolitik/sachsen-anhalt-medienrechtliche-staatsvertraege-kuendigung-landtag-faq-100.html",
      context: "Die tagesschau erläutert, welche Verträge betroffen sind und welche Schritte zwischen dem Antrag, einer Kündigung und ihrem Wirksamwerden liegen."
    },
    {
      date: "2026-12-10", type: "report", publisher: "ZDFheute",
      title: "AfD-Fraktion beantragt Kündigung von Rundfunkverträgen",
      url: "https://www.zdfheute.de/politik/deutschland/afd-medien-staatsvertraege-sachsen-anhalt-kuendigung-100.html",
      context: "Die AfD-Fraktion hat beantragt, die Rundfunkstaatsverträge zum Ende des Jahres 2029 zu kündigen. Der Antrag steht zur Beratung im Landtag an."
    },
    {
      date: "2026-12-10", type: "report", publisher: "MDR",
      title: "CDU bietet dem BSW Gespräche zur Rundfunkreform an",
      url: "https://www.tagesschau.de/inland/regional/sachsenanhalt/staatsvertrag-cdu-bsw-afd-rundfunkreform-gespraech,fakt-ist-972.html",
      context: "CDU und BSW diskutieren Reformgespräche. Die CDU will eine Kündigung verhindern, das BSW schließt eine Zustimmung nach einer Bestandsaufnahme zunächst nicht aus."
    },
    {
      date: "2026-11-18", type: "report", publisher: "MDR",
      title: "Schulze warnt vor Folgen einer Kündigung der Rundfunkverträge",
      url: "https://www.tagesschau.de/inland/regional/sachsenanhalt/ausstieg-rundfunkstaatsvertraege-100.html",
      context: "Der damalige Ministerpräsident warnt vor Stellenabbau beim MDR und weniger Berichterstattung über Sachsen-Anhalt. Eine finanzielle Entlastung der Haushalte hält er für fraglich."
    },
    {
      date: "2026-12-04", type: "report", publisher: "Verfassungsblog",
      title: "Analyse zur Kündigungsfrist für die Medienstaatsverträge",
      url: "https://verfassungsblog.de/spater-sendeschluss/",
      context: "Der Verfassungsblog erläutert Kündigungsfristen und die nach der Parlamentsreform nötige Mitwirkung des Landtags."
    }
  ],
  "ST26-15-004": [
    {
      date: "2026-12-08", type: "statement", publisher: "Deutscher Kulturrat",
      title: "Kulturrat fordert die Einhaltung des Kulturfördergesetzes",
      url: "https://www.kulturrat.de/presse/pressemitteilung/sachsen-anhalt-kultur-in-gefahr/",
      context: "Die Stellungnahme nennt das geplante Grundangebot und die Prüfung von Steuern oder Werbung als Finanzierungswege und äußert Sorge um die Medienvielfalt."
    }
  ],
  "ST26-16-010": [
    {
      date: "2026-11-03", type: "report", publisher: "MDR",
      title: "Kommunalverbände fordern mehr Geld für Städte, Gemeinden und Landkreise",
      url: "https://www.mdr.de/nachrichten/sachsen-anhalt/landespolitik/news-heimatmilliarde-forderung-stadte-kreise,kommunen-finanzen-110.html",
      context: "MDR stellt die unterschiedlichen Positionen zum Reformbedarf im Finanzausgleich gegenüber. Der Finanzminister verweist auf ein Gutachten, die Kommunalverbände auf steigende Sozialausgaben und Defizite."
    }
  ],
  "ST26-17-001": [
    {
      date: "2026-09-02", type: "report", publisher: "MDR",
      title: "Wahlprogramme zu Sozial- und Gesundheitspolitik im Vergleich",
      url: "https://www.mdr.de/nachrichten/sachsen-anhalt/landtagswahl/vergleich-parteien-106,wahlprogramm-soziales-gesundheit-100.html",
      context: "Der MDR führt höhere Krankenhausinvestitionen als Schwerpunkt der AfD auf und vergleicht ihn mit den anderen Programmen zur Sicherung der Versorgung."
    }
  ],
  "ST26-17-002": [
    {
      date: "2026-09-02", type: "report", publisher: "MDR",
      title: "Wahlprogramme zu Sozial- und Gesundheitspolitik im Vergleich",
      url: "https://www.mdr.de/nachrichten/sachsen-anhalt/landtagswahl/vergleich-parteien-106,wahlprogramm-soziales-gesundheit-100.html",
      context: "Der Vergleich benennt den laut AfD gewünschten Vorrang öffentlicher Träger bei Krankenhauskäufen und eine mögliche Rückführung privater Häuser."
    }
  ],
  "ST26-17-005": [
    {
      date: "2026-12-01", type: "report", publisher: "MDR",
      title: "Richtfest für das Gesundheitszentrum in Hettstedt",
      url: "https://www.mdr.de/video/mdr-videos/c/video-1693444.html",
      context: "Der MDR berichtet über das Richtfest für ein örtliches Gesundheits- und Notfallzentrum mit Arztpraxen, Operationsräumen und Rettungsdienst."
    },
    {
      date: "2026-09-02", type: "report", publisher: "MDR",
      title: "Wahlprogramme zu Sozial- und Gesundheitspolitik im Vergleich",
      url: "https://www.mdr.de/nachrichten/sachsen-anhalt/landtagswahl/vergleich-parteien-106,wahlprogramm-soziales-gesundheit-100.html",
      context: "Der Wahlprogrammvergleich ordnet regionale Gesundheitszentren als eines von mehreren Modellen ein, mit denen Parteien die wohnortnahe Versorgung sichern wollen."
    }
  ],
  "ST26-17-010": [
    {
      ...stMedicalPlacesPress,
      context: "Die dpa berichtet über eine geplante Steigerung um rund 20 Prozent in Human- und Zahnmedizin. Das Wahlprogramm hatte mindestens 20 Prozent gefordert."
    }
  ],
  "ST26-17-011": [
    {
      date: "2026-09-02", type: "report", publisher: "MDR",
      title: "Wahlprogramme zu Sozial- und Gesundheitspolitik im Vergleich",
      url: "https://www.mdr.de/nachrichten/sachsen-anhalt/landtagswahl/vergleich-parteien-106,wahlprogramm-soziales-gesundheit-100.html",
      context: "Der MDR nennt das Landarztstipendium als Vorschlag für die medizinische Versorgung im ländlichen Raum."
    }
  ],
  "ST26-17-013": [
    {
      date: "2026-09-02", type: "report", publisher: "MDR",
      title: "Wahlprogramme zu Sozial- und Gesundheitspolitik im Vergleich",
      url: "https://www.mdr.de/nachrichten/sachsen-anhalt/landtagswahl/vergleich-parteien-106,wahlprogramm-soziales-gesundheit-100.html",
      context: "Der MDR führt die Rückkehr zu getrennten Pflegeausbildungen als Bestandteil des Programms gegen den Personalmangel auf."
    }
  ],
  "ST26-17-017": [
    {
      date: "2026-12-12", type: "report", publisher: "MDR",
      title: "Landesregierung stellt erste Vorhaben und Ausnahmen von der Haushaltssperre vor",
      url: "https://www.mdr.de/nachrichten/sachsen-anhalt/politik/landtagswahl/afd-siegmund-buettner-verfassungsschutz-haushaltssperre,pressekonferenz-regierung-akt-100.html",
      context: "Der Ministerpräsident stellt einen Corona-Untersuchungsausschuss für Januar oder Februar in Aussicht. Der Bericht hält die Ankündigung der Regierung fest."
    }
  ],
  "ST26-17-018": [
    {
      ...stMedicalPlacesPress,
      context: "Die dpa berichtet über den angekündigten Ausbau in Human- und Zahnmedizin. Die Landesregierung möchte die zusätzlichen Plätze möglichst im Doppelhaushalt 2028/29 berücksichtigen."
    }
  ],
  "ST26-17-019": [
    {
      ...stMedicalPlacesPress,
      context: "Die dpa berichtet, dass der Ministerpräsident neben dem Ausbau der Studienplätze eine Landarztquote von etwa 30 Prozent in Aussicht stellt."
    }
  ]
};
