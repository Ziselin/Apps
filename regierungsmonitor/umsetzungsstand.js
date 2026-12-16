"use strict";

const kitaLaw = "https://land-mv.de/sites/default/files/2026-07/GVOBl.%20Nr.%2021%20v.%2021.7.2026.pdf#page=80";

// Freigegebene Prüfungen nach Ziel-ID. Das Ereignisdatum kann vor der Wahlperiode liegen.
const publishedReviews = {
  "MV26-02-002": [{
    date: "2026-07-21",
    reviewed: "2026-12-11",
    type: "Gesetz verkündet",
    text: "Das Land hat den Krippenschlüssel 1:5 schon vor dem Koalitionsvertrag im Gesetz verankert.",
    sourceTitle: "GVOBl. M-V 2026, Nr. 21, S. 760 · Änderung zu § 14 Abs. 1 KiföG M-V",
    url: kitaLaw,
    evidence: "Das Gesetz sieht den Schlüssel ab 1. Januar 2027 vor. Bei Personalmangel kann unter den im Gesetz genannten Voraussetzungen bis Ende Juli 2029 der bisherige Schlüssel gelten.",
    status: "active",
    reason: "Der künftige Schlüssel ist gesetzlich geregelt. Für den Zielwert zählt auch seine tatsächliche Anwendung in den Krippen.",
    open: "Personaldaten oder Aufsichtsberichte ab Januar 2027, einschließlich Angaben zu genutzten Ausnahmen.",
    checklist: [
      {title: "Krippenschlüssel 1:5 gesetzlich geregelt", detail: "Das verkündete Gesetz sieht den neuen Schlüssel ab Januar 2027 vor und lässt befristete Ausnahmen zu.", source: 0},
      {title: "Anwendung in den Krippen belegt", detail: "Es fehlen Personaldaten oder Aufsichtsberichte zum Schlüssel und zu genutzten Ausnahmen."}
    ]
  }],
  "MV26-02-003": [{
    date: "2026-07-21",
    reviewed: "2026-12-11",
    type: "Gesetz verkündet",
    text: "Das Land hat den Hortschlüssel 1:21 schon vor dem Koalitionsvertrag im Gesetz verankert.",
    sourceTitle: "GVOBl. M-V 2026, Nr. 21, S. 760 · Änderung zu § 14 Abs. 1 KiföG M-V",
    url: kitaLaw,
    evidence: "Das Gesetz sieht den Schlüssel ab 1. August 2027 vor. Bei Personalmangel kann unter den im Gesetz genannten Voraussetzungen bis Ende Juli 2029 der bisherige Schlüssel gelten.",
    status: "active",
    reason: "Der künftige Schlüssel ist gesetzlich geregelt. Für den Zielwert zählt auch seine tatsächliche Anwendung in den Horten.",
    open: "Personaldaten oder Aufsichtsberichte ab August 2027, einschließlich Angaben zu genutzten Ausnahmen.",
    checklist: [
      {title: "Hortschlüssel 1:21 gesetzlich geregelt", detail: "Das verkündete Gesetz sieht den neuen Schlüssel ab August 2027 vor und lässt befristete Ausnahmen zu.", source: 0},
      {title: "Anwendung in den Horten belegt", detail: "Es fehlen Personaldaten oder Aufsichtsberichte zum Schlüssel und zu genutzten Ausnahmen."}
    ]
  }],
  "MV26-02-004": [{
    date: "2026-05-27",
    reviewed: "2026-12-11",
    type: "Nächste Novelle vorgesehen",
    text: "Die Partner haben den nächsten Schritt zum Betreuungsschlüssel 1:13 im Zukunftsplan festgehalten.",
    sourceTitle: "Erklärung zum Zukunftsplan Kita vom 27. Mai 2026",
    url: "https://table.media/assets/briefings/bildung/zukunftsplan-kita_erklarung_mv_2026.pdf#page=3",
    evidence: "Die Erklärung sieht dafür eine weitere KiföG-Novelle im Jahr 2027 vor. Die Juli-Novelle regelt die ersten Absenkungen für Krippe und Hort.",
    status: "active",
    reason: "Die Partner haben Ziel und geplanten Gesetzgebungsweg gemeinsam dokumentiert. Der Schlüssel 1:13 ist damit noch nicht verbindlich geregelt.",
    open: "Eine wirksame Regelung ab 1. Januar 2028 sowie Personaldaten oder Aufsichtsberichte zur Anwendung in den Kindergärten.",
    relatedSources: [["GVOBl. M-V 2026, Nr. 21, S. 760 · Änderung zu § 14 Abs. 1 KiföG M-V","https://land-mv.de/sites/default/files/2026-07/GVOBl.%20Nr.%2021%20v.%2021.7.2026.pdf#page=80"]]
  }],
  "MV26-02-005": [{
    date: "2026-05-27",
    reviewed: "2026-12-11",
    type: "Nächste Novelle vorgesehen",
    text: "Der Zukunftsplan benennt 1:20 als nächsten Absenkungsschritt im Hort.",
    sourceTitle: "Erklärung zum Zukunftsplan Kita vom 27. Mai 2026",
    url: "https://table.media/assets/briefings/bildung/zukunftsplan-kita_erklarung_mv_2026.pdf#page=3",
    evidence: "Die Partner streben dafür eine weitere KiföG-Novelle 2027 an. Die Juli-Novelle schreibt zunächst 1:21 ab August 2027 vor.",
    status: "active",
    reason: "Die schriftliche Verständigung skizziert den nächsten Gesetzgebungsschritt. Der bereits geregelte Zwischenschritt 1:21 erfüllt dieses Ziel noch nicht.",
    open: "Eine wirksame Regelung für 1:20 ab 1. Januar 2029 und Daten zur tatsächlichen Anwendung in den Horten.",
    relatedSources: [["GVOBl. M-V 2026, Nr. 21, S. 760 · Änderung zu § 14 Abs. 1 KiföG M-V","https://land-mv.de/sites/default/files/2026-07/GVOBl.%20Nr.%2021%20v.%2021.7.2026.pdf#page=80"]]
  }],
  "MV26-02-009": [{
    date: "2026-12-11",
    reviewed: "2026-12-11",
    type: "Quellenprüfung",
    text: "Für Vorpommern-Rügen liegt ein Bedarfs- und Entwicklungsplan vor.",
    sourceTitle: "Landkreis Vorpommern-Rügen · Bedarfs- und Entwicklungsplan 2026–2030, Planungsräume",
    url: "https://www.lk-vr.de/media/custom/3034_8103_1.PDF?1770025736=#page=115",
    evidence: "Der Landkreis vergleicht Kita-Plätze und erwarteten Platzbedarf in seinen Planungsräumen. Die zusätzliche Fachkräfteprognose der Bertelsmann Stiftung weist Ergebnisse auf Ebene der Bundesländer aus.",
    status: "noEvidence",
    reason: "Die vorliegenden Unterlagen belegen keinen gemeinsam entwickelten Prognosesatz zum Fachkräftebedarf in den Regionen. Zahlen zum Platzbedarf beantworten eine andere Frage.",
    open: "Vergleichbare Personalprognosen mehrerer Regionen mit gemeinsamen Annahmen, dokumentierter Beteiligung von Kommunen, Trägern und Sozialpartnern sowie Bezug zur Ausbildungsplanung.",
    relatedSources: [["Bertelsmann Stiftung · Fachkräftebedarf in Kitas und Ganztag, Prognose 2026, S. 8","https://www.bertelsmann-stiftung.de/fileadmin/files/user_upload/Ergebnisbericht_Kita_Transformationsbarometer_Prognose_2026_final.pdf#page=8"]]
  }],
  "MV26-02-012": [{
    date: "2026-05-27",
    reviewed: "2026-12-11",
    type: "Start und Laufzeit vereinbart",
    text: "Die gemeinsame Erklärung legt den 1. Januar 2027 als Start des Zukunftspakts Kita fest.",
    sourceTitle: "Erklärung zum Zukunftsplan Kita vom 27. Mai 2026",
    url: "https://table.media/assets/briefings/bildung/zukunftsplan-kita_erklarung_mv_2026.pdf#page=2",
    evidence: "Die Beteiligten vereinbaren eine Laufzeit von fünf Jahren und benennen Themen wie die Auswertung des Landesrahmenvertrags.",
    status: "active",
    reason: "Starttermin und Laufzeit stehen schriftlich fest. Zum Prüfdatum liegt der vereinbarte Beginn noch in der Zukunft.",
    open: "Ein Startnachweis Anfang 2027, etwa ein unterzeichneter Pakt mit Geltungsbeginn oder ein dokumentierter Auftakt der Vertragspartner."
  }],
  "MV26-02-019": [{
    date: "2026-12-11",
    reviewed: "2026-12-11",
    type: "Quellenprüfung",
    text: "Das Land kennt bereits zusätzliche personelle Unterstützung für Einrichtungen mit besonderen Bedarfen.",
    sourceTitle: "Bildungsministerium · Kindertagesförderungsgesetz und Qualitätsmaßnahmen",
    url: "https://www.land-mv.de/seite/kindertagesfoerderungsgesetz",
    evidence: "Die KiföG-Übersicht nennt bessere Fachkraft-Kind-Verhältnisse für Einrichtungen, in denen überdurchschnittlich viele sozial benachteiligte Kinder oder Kinder mit Migrationsgeschichte betreut werden.",
    status: "noEvidence",
    reason: "Die Förderkriterien zeigen, dass soziale Bedarfe berücksichtigt werden. Eine veröffentlichte Berechnung und Anwendung des zugesagten landeseinheitlichen Index sind in den geprüften Unterlagen nicht belegt.",
    open: "Eine veröffentlicht nachvollziehbare Indexberechnung und eine Landes- oder Vollzugsunterlage, die ihren Einsatz bei der Kindertagesförderung zeigt."
  }],
  "MV26-02-024": [{
    date: "2026-12-11",
    reviewed: "2026-12-11",
    type: "Quellenprüfung",
    text: "Das Land beschreibt die individuelle Förderung in Kitas und Kindertagespflege.",
    sourceTitle: "Bildungsministerium · Mein Kind kommt in die Kita, S. 19",
    url: "https://land-mv.de/sites/default/files/2026-07/mein%20kind%20kommt%20in%20die%20Kita_web_0.pdf#page=19",
    evidence: "Als Grundlage nennt die Elternbroschüre die Beobachtung und Dokumentation im Alltag. Sie weist keine landesweite Nutzung eines verbindlichen Angebots speziell im letzten Kita-Jahr aus.",
    status: "noEvidence",
    reason: "Der allgemeine Bildungsauftrag ist dokumentiert. Ein konkreter Schritt zum flächendeckenden Angebot nach diesem Prüfkriterium ist in den geprüften Quellen nicht belegt.",
    open: "Ein verbindlich beschriebenes Angebot nach Bildungskonzeption und eine landesweite Auswertung, aus der Angebot und Zugang für die Zielgruppe hervorgehen."
  }],
  "MV26-02-025": [{
    date: "2026-12-11",
    reviewed: "2026-12-11",
    type: "Quellenprüfung",
    text: "Für den Übergang in die Schule empfiehlt das Ministerium einen einheitlichen Entwicklungsbogen.",
    sourceTitle: "Bildungsministerium · Elternunterrichtung und Entwicklungsbogen",
    url: "https://www.land-mv.de/seite/elternunterrichtung",
    evidence: "Der Bogen fasst Beobachtungen vor dem Übergang zusammen. Die Seite beschreibt eine Empfehlung und nennt die Voraussetzungen für die Datenübermittlung an die Schule.",
    status: "noEvidence",
    reason: "Der vorhandene Bogen belegt keine verbindliche zweifache Erfassung des Sprach- und Entwicklungsstands aller Kinder.",
    open: "Ein verbindlich eingeführtes Standardverfahren für beide Zeitpunkte und zusammengefasste Teilnahmezahlen, die alle Kinder erfassen."
  }],
  "MV26-02-032": [{
    date: "2026-12-11",
    reviewed: "2026-12-11",
    type: "Quellenprüfung",
    text: "Die Stadt Rostock beschreibt individuelle Unterstützung durch Inklusionshelfer beim Schulbesuch.",
    sourceTitle: "Hansestadt Rostock · Inklusionshelfer Lernen",
    url: "https://rathaus.rostock.de/de/aemter/407129",
    evidence: "Das kommunale Angebot belegt die Aufgabe der Helfer. Daraus geht keine eingeführte landeseinheitliche Grundqualifikation hervor.",
    status: "noEvidence",
    reason: "Für die im Vertrag zugesagte Grundqualifikation liegt in den geprüften Quellen kein Einführungsnachweis vor.",
    open: "Ein landesweit eingeführtes Konzept mit Inhalten und Geltungsbereich sowie Unterlagen zu ersten Kursen oder anderen praktischen Anwendungen."
  }],
  "MV26-02-037": [{
    date: "2026-12-11",
    reviewed: "2026-12-11",
    type: "Dokumentenprüfung",
    text: "Das Land hat für die Ganztagsförderung gesetzliche Vorgaben in einer Handreichung erläutert.",
    sourceTitle: "Bildungsministerium · Handreichung zum Rechtsanspruch auf Ganztagsförderung",
    url: "https://land-mv.de/sites/default/files/2026-09/1%29%20NEU%21%20Handreichung%20Umsetzung%20Rechtsanspruch%20Ganztagsf%C3%B6rderung_b.pdf#page=39",
    evidence: "Die Unterlagen konkretisieren unter anderem Betreuungsumfang und Vereinbarungen zum Betrieb und zur Qualität vor Ort.",
    status: "active",
    reason: "Damit sind erste überprüfbare Anforderungen für den Ganztag vorhanden. Ein beschlossenes, zusammenhängendes Mindeststandard-Regelwerk für die betroffenen Angebote ist noch nicht belegt.",
    open: "Ein veröffentlichtes, verbindliches Regelwerk oder beschlossenes Konzept, das die Mindestanforderungen und ihren Geltungsbereich landesweit ausdrücklich festlegt.",
    relatedSources: [["Landeselternrat · Gemeinsame Forderung nach verbindlichen Qualitätsstandards","https://ler-mv.de/verbindliche-qualitaetsstandards-fuer-ganztaegige-bildung-und-foerderung-im-grundschulalter/"]]
  }],
  "MV26-03-007": [{
    date: "2026-12-11",
    reviewed: "2026-12-11",
    type: "Quellenprüfung",
    text: "Das Startchancen-Programm veröffentlicht Kriterien für die Auswahl seiner Schulen.",
    sourceTitle: "Bildungsministerium · Startchancen-Programm und Auswahl der Schulen",
    url: "https://www.land-mv.de/seite/startchancen-programm",
    evidence: "Zu den Kriterien gehören soziale und schulische Merkmale. Die veröffentlichte Auswahl gilt für das Förderprogramm.",
    status: "noEvidence",
    reason: "Die Programmauswahl liefert Anknüpfungspunkte. In den geprüften Unterlagen ist kein landeseinheitlicher Sozialindex für die Schulen mit veröffentlichter Berechnung und tatsächlicher Anwendung belegt.",
    open: "Eine veröffentlichte Methode mit Auswahl und Gewichtung der Merkmale sowie ein Nachweis, für welche Schulen der Index berechnet und eingesetzt wird."
  }],
  "MV26-03-016": [{
    date: "2026-02-05",
    reviewed: "2026-12-11",
    type: "Neuausrichtung vereinbart",
    text: "Landesregierung, Kommunen und Bildungspartner haben sich auf eine Neuausrichtung der Inklusionsstrategie verständigt.",
    sourceTitle: "Bildungsministerium · Neuausrichtung der Inklusionsstrategie",
    url: "https://www.land-mv.de/seite/inklusion-der-schule",
    evidence: "Das Ministerium nennt ein Begleitgremium und Schritte für Schulen mit dem Förderschwerpunkt Lernen bis 2035.",
    status: "active",
    reason: "Die Verständigung zeigt konkrete Vorarbeiten für das gemeinsame Lernen. Die nun zugesagte Strategie mit dem Landesschulbeirat und ihre Wirkung in den Schulen sind damit noch nicht vollständig belegt.",
    open: "Eine mit dem Landesschulbeirat erarbeitete Strategie bis 2035 mit Umsetzungsschritten sowie Schulberichte zu Verbesserungen wie verfügbarer Unterstützung im inklusiven Unterricht."
  }],
  "MV26-03-031": [{
    date: "2026-11-03",
    reviewed: "2026-12-11",
    type: "Programmarbeit bestätigt",
    text: "Die damalige Bildungsministerin berichtete über die laufende Erarbeitung des Mathebands.",
    sourceTitle: "dpa im Landtagsportal · Pressekonferenz vom 3. November 2026",
    url: "https://www.landtag-mv.de/dpa-ticker/dpa-mitteilung?cHash=37881defa48589d81cfbf80172edaa63&tx_w3dpa_dpalist%5Baction%5D=detail&tx_w3dpa_dpalist%5Bcontroller%5D=Dpa&tx_w3dpa_dpalist%5Buid%5D=8265",
    evidence: "Laut dpa nannte sie tägliche Rechenübungen und Fortbildungen für Lehrkräfte. Das Ministerium hatte mit der Programmarbeit bereits begonnen.",
    status: "active",
    reason: "Die belegte Erarbeitung geht über eine Absichtserklärung hinaus. Einen Start des Mathebands im Unterricht bestätigt die Quelle noch nicht.",
    open: "Offizielle Programmunterlagen oder Einführungsvorgaben und Schulnachweise zur tatsächlichen Nutzung."
  }],
  "MV26-03-035": [{
    date: "2026-09-17",
    reviewed: "2026-12-11",
    type: "Pilotstart dokumentiert",
    text: "Das Pilotprojekt zur datengestützten Schul- und Unterrichtsentwicklung startete im Schuljahr 2026/27.",
    sourceTitle: "Bildungsministerium M-V · Start des Pilotprojekts zur datengestützten Schulentwicklung",
    url: "https://land-mv.de/aktuelles/presse/pressemitteilung/daten-fuer-bessere-bildung-land-startet-pilotprojekt",
    evidence: "Das Bildungsministerium bestätigt den Start zum Schuljahr 2026/27. Es beschreibt, wie Lernstände und ihre Entwicklung ausgewertet werden sollen. Die Meldung weist keine vollständige Abdeckung aller Schularten aus.",
    status: "partial",
    reason: "Der im Prüfkriterium genannte Start ist belegt. Für die landesweite Ausweitung fehlt der Nachweis, dass alle Schularten einbezogen sind.",
    open: "Eine Übersicht mit dem dokumentierten Start und der tatsächlichen Beteiligung je Schulart. Das Kriterium ist vollständig erfüllt, wenn jede vorgesehene Schulart erfasst ist."
  }],
  "MV26-03-036": [{
    date: "2026-12-11",
    reviewed: "2026-12-11",
    type: "Quellenprüfung",
    text: "Der Bildungsserver dokumentiert die bestehenden Vorgaben zur internen und externen Evaluation.",
    sourceTitle: "Deutscher Bildungsserver · Qualität von Schule – Evaluation in Mecklenburg-Vorpommern",
    url: "https://www.bildungsserver.de/onlineressource.html?onlineressourcen_id=51819",
    evidence: "Die Seite beschreibt die bestehende interne und externe Evaluation und verweist auf die Fachinformationen des Landes.",
    status: "noEvidence",
    reason: "Das vorhandene Verfahren belegt weder die zugesagte Aktualisierung der Handbücher zur Schulqualität noch eine Vorgabe zu ihrem verbindlichen Einsatz.",
    open: "Die neuen Fassungen der einschlägigen Handbücher mit Versionsstand sowie ein Erlass oder eine andere verbindliche Einführungsvorgabe."
  }],
  "MV26-03-043": [{
    date: "2026-02-12",
    reviewed: "2026-12-11",
    type: "Schulgesetz geändert",
    text: "Das Schulgesetz schafft ein gemeinsames Gremium für digitale Bildung und beschreibt Zuständigkeiten der beteiligten Stellen.",
    sourceTitle: "GVOBl. M-V 2026, Nr. 5 · Achtes Gesetz zur Änderung des Schulgesetzes, §§ 114 und 114a",
    url: "https://www.dokumentation.landtag-mv.de/parldok/dokument/70431#page=7",
    evidence: "In §§ 114 und 114a geht es um die Bildungsmedieninfrastruktur und die gemeinsame Steuerung mit kommunalen Vertretungen.",
    status: "active",
    reason: "Die gesetzliche Grundlage für die Zusammenarbeit steht. Das vollständige Zielbild mit Mindeststandards, Finanzierung und Verantwortung für Ausstattung, Betrieb und Support ist damit noch nicht belegt.",
    open: "Eine gemeinsame Vereinbarung mit den Kommunen, die Mindeststandards, gesicherte Finanzierung, Betrieb und Support ausdrücklich regelt."
  }],
  "MV26-03-047": [{
    date: "2026-09-01",
    reviewed: "2026-12-11",
    type: "Förderprogramm in Kraft",
    text: "Der Digitalpakt 2.0 trat laut Landesportal am 1. September 2026 rückwirkend zum 1. Januar in Kraft.",
    sourceTitle: "Bildungsministerium · Digitalpakt 2.0 und seine Handlungsstränge",
    url: "https://land-mv.de/seite/digitalpakt",
    evidence: "Das Land beschreibt die Förderbereiche für Infrastruktur, Unterrichtsentwicklung und Fortbildung. Damit ist der Förderrahmen eröffnet.",
    status: "active",
    reason: "Der Programmstart ist belegt. Die geprüfte Landesinformation weist noch keine fertiggestellten Maßnahmen von Schulträgern in Mecklenburg-Vorpommern aus.",
    open: "Förderbescheide für Vorhaben in Mecklenburg-Vorpommern, Angaben zur Mittelverwendung und Abnahme- oder Abschlussnachweise."
  }],
  "MV26-03-061": [{
    date: "2026-07-03",
    reviewed: "2026-12-11",
    type: "Masterplan im Landtag vorgestellt",
    text: "Der BNE-Masterplan liegt vor und umfasst Bildung von der Kita über die Schule bis zur beruflichen Bildung.",
    sourceTitle: "Landtag · Plenarprotokoll der 138. Sitzung, Vorstellung des BNE-Masterplans",
    url: "https://www.dokumentation.landtag-mv.de/parldok/dokument/72004#page=87",
    evidence: "Die Bildungsministerin stellte im Landtag 40 Ziele und 130 Maßnahmen des Masterplans vor.",
    status: "active",
    reason: "Mit dem Masterplan sind Maßnahmen und Bildungsbereiche benannt. Vollständige Abdeckung aller im Vorhaben erfassten Einrichtungen geht daraus nicht hervor.",
    open: "Umsetzungsberichte, die konkrete Maßnahmen, die erreichten Einrichtungen und die noch fehlenden Einrichtungen ausweisen.",
    relatedSources: [["Bundesregierung · Achter BNE-Bericht, Länderbeitrag Mecklenburg-Vorpommern","https://familienportal.de/resource/blob/292052/eafbf5fb1f66eb6b300038075394aeba/achter-bericht-zur-bildung-fuer-nachhaltige-entwicklung-data.pdf#page=128"]]
  }],
  "MV26-03-065": [{
    date: "2025-10-22",
    reviewed: "2026-12-11",
    type: "Ergebnisse des Schwimmkonzepts veröffentlicht",
    text: "Das Land setzt ein Schwimmkonzept um und erhebt Ergebnisse am Ende der Grundschule.",
    sourceTitle: "Familieninfo MV · Wiedergabe der Ergebnisse des Schwimmunterrichts 2024/25",
    url: "https://www.familieninfo-mv.de/search_keywords/foerderung/#:~:text=Immer%20mehr%20Kinder%20in%20MV%20lernen%20sicher%20schwimmen",
    evidence: "Für 2024/25 meldete das Ministerium unter 12.756 teilnehmenden Viertklässlern 1.824 Nichtschwimmerinnen und Nichtschwimmer. Das sind 14,3 Prozent der Teilnehmenden.",
    status: "active",
    reason: "Die Durchführung des Programms und Ergebnisse für Viertklässler sind belegt. Die Statistik verfolgt nicht gezielt alle Kinder, die bei der Einschulung noch nicht schwimmen konnten.",
    open: "Zusammengefasste Start- und Abschlussdaten für dieselbe Zielgruppe, einschließlich der Kinder ohne Teilnahme oder ohne Abschlussnachweis.",
    relatedSources: [
      ["Landesregierung · Ergänzende Schwimmlernkurse für Grundschulkinder", "https://www.land-mv.de/seite/landesprogramm-mv-kann-schwimmen"]
    ]
  }],
  "MV26-03-073": [{
    date: "2026-12-11",
    reviewed: "2026-12-11",
    type: "Quellenprüfung",
    text: "Das Landesportal dokumentiert den bestehenden Bildungspakt für Gute Schule 2030.",
    sourceTitle: "Landesportal Lehrer in MV · Bildungspakt für Gute Schule 2030",
    url: "https://www.lehrer-in-mv.de/gute-schule",
    evidence: "Das Portal beschreibt Vereinbarungen und Maßnahmen des früheren Pakts, etwa bei der Lehrkräftegewinnung.",
    status: "noEvidence",
    reason: "Der Vorgängerpakt ist belegt. Für den im Vertrag genannten Bildungspakt 2036 lag in den geprüften Quellen kein Nachweis seines Inkrafttretens vor.",
    open: "Ein unterzeichneter und in Kraft gesetzter Pakt 2036 sowie Berichte zur praktischen Umsetzung der darin vereinbarten Maßnahmen.",
    checklist: [
      {title: "Bildungspakt für Gute Schule 2036 in Kraft", detail: "Die geprüfte Fundstelle beschreibt den Vorgängerpakt. Für den neuen Pakt fehlt der Nachweis des Inkrafttretens."},
      {title: "Vereinbarte Maßnahmen umgesetzt", detail: "Es fehlen Berichte, die zeigen, welche Maßnahmen des neuen Pakts praktisch umgesetzt wurden."}
    ]
  }],
  "MV26-03-077": [{
    date: "2026-12-11",
    reviewed: "2026-12-11",
    type: "Quellenprüfung",
    text: "Das Land veröffentlicht die derzeit geltenden regelmäßigen Unterrichtsstunden nach Schulart.",
    sourceTitle: "Landesregierung · Lehrkräfte und pädagogisches Personal, Unterrichtsverpflichtung",
    url: "https://www.land-mv.de/thema/lehrkraefte-und-paedagogisches-personal",
    evidence: "Die Übersicht beschreibt den Ausgangsstand. Sie enthält keine ab 2031/32 wirksame Senkung für die zugesagte erste Schulart.",
    status: "noEvidence",
    reason: "Die aktuelle Unterrichtsverpflichtung ist dokumentiert. Eine auf 2031/32 bezogene Regelung und die im Vertrag vorausgesetzte Vergleichsrechnung sind in den geprüften Quellen nicht belegt.",
    open: "Eine wirksame Regelung für eine benannte Schulart ab 2031/32 und eine nachvollziehbare Vorher-nachher-Rechnung zur Unterrichtsversorgung."
  }],
  "MV26-03-079": [{
    date: "2026-12-11",
    reviewed: "2026-12-11",
    type: "Dokumentenprüfung",
    text: "Mecklenburg-Vorpommern setzt das Startchancen-Programm auch an beruflichen Schulen um.",
    sourceTitle: "Bildungsministerium · Startchancen-Programm und Auswahl der Schulen",
    url: "https://www.land-mv.de/seite/startchancen-programm",
    evidence: "Die dritte Programmsäule stellt ausgewählten Schulen zusätzliches Personal zur Stärkung multiprofessioneller Teams bereit.",
    status: "active",
    reason: "Ein konkreter Finanzierungs- und Förderweg ist belegt. Die Programmbeschreibung weist nicht aus, welche Teams entsprechend dem vereinbarten Sozialindex bereits arbeiten und welche Berufsgruppen sie umfassen.",
    open: "Standortberichte für allgemeinbildende und berufliche Schulen, die Besetzung, Arbeitsbeginn und Zuteilung nach dem Sozialindex nachvollziehbar machen."
  }],
  "MV26-03-087": [{
    date: "2026-12-11",
    reviewed: "2026-12-11",
    type: "Quellenprüfung",
    text: "Das Landesportal dokumentiert den Vorbereitungsdienst und die zugehörigen Ausbildungs- und Prüfungsregeln.",
    sourceTitle: "Landesportal Lehrer in MV · Weitere Informationen zum Referendariat und geltende Vorschriften",
    url: "https://www.lehrer-in-mv.de/referendariat/weitere-informationen",
    evidence: "Die Universität Rostock hat neue Lehramtsstudiengänge ab dem Wintersemester 2026/27 veröffentlicht. Das betrifft zunächst das Studium.",
    status: "noEvidence",
    reason: "Die erste Ausbildungsphase ist in der Reform weiter. Für das an diese Studiengänge angepasste Referendariat liegt in den geprüften Quellen kein eigener Einführungsnachweis vor.",
    open: "Eine wirksame Ausbildungs- oder Prüfungsregel für das angepasste Referendariat und Unterlagen zu ersten nach dieser Regel ausgebildeten Jahrgängen.",
    relatedSources: [["Universität Rostock · Neue Lehramtsstudiengänge ab Wintersemester 2026/27","https://www.zlb.uni-rostock.de/studium-an-der-universitaet/studium-an-der-universitaet-rostock/neue-lehramtsstudiengaenge-ab-wise-2026/27/"]]
  }],
  "MV26-03-095": [{
    date: "2026-09-07",
    reviewed: "2026-12-11",
    type: "Kooperation vereinbart",
    text: "Das Land hat mit einem IT-Partner die Entwicklung eines digitalen Arbeitsplatzes auf Basis von openDesk vereinbart.",
    sourceTitle: "dpa im Landtagsportal · Unterzeichnete Vereinbarung zum digitalen Arbeitsplatz",
    url: "https://www.landtag-mv.de/dpa-ticker/dpa-mitteilung?cHash=cfdbe878576177dc596c0d8b6accfe40&tx_w3dpa_dpalist%5Baction%5D=detail&tx_w3dpa_dpalist%5Bcontroller%5D=Dpa&tx_w3dpa_dpalist%5Buid%5D=7366",
    evidence: "Die Meldung vom 7. September 2026 bestätigt die Unterzeichnung der Kooperationsvereinbarung. Das Vorhaben richtet sich an rund 16.000 Lehrkräfte und Schulbeschäftigte.",
    status: "active",
    reason: "Die Kooperation belegt einen konkreten Vorbereitungsschritt. Die genannte Zahl beschreibt den vorgesehenen Nutzerkreis.",
    open: "Ein belegter Pilotstart im Schuljahr 2027/28 und später Nutzungs- oder Freischaltdaten zum funktionsfähigen Zugang für alle Lehrkräfte.",
    checklist: [
      {title: "Zusammenarbeit zur Entwicklung vereinbart", detail: "Land und IT-Partner haben die Kooperationsvereinbarung unterzeichnet.", source: 0},
      {title: "Erprobung im Schuljahr 2027/28 gestartet", detail: "Es fehlt ein Nachweis zum tatsächlichen Pilotstart."},
      {title: "Funktionsfähiger Arbeitsplatz für alle Lehrkräfte bereitgestellt", detail: "Es fehlen Nutzungs- oder Freischaltdaten für alle Lehrkräfte."}
    ]
  }],
  "MV26-03-102": [{
    date: "2026-12-01",
    reviewed: "2026-12-11",
    type: "Förderverfahren läuft",
    text: "Das Land hat den Schulbaurahmen von 600 Millionen Euro eingerichtet. Erste kommunale Projektlisten sind eingereicht.",
    sourceTitle: "Staatskanzlei · Zwischenstand zum MV-Plan 2035 vom 1. Dezember 2026",
    url: "https://www.land-mv.de/aktuelles/presse/pressemitteilung/mv-plan-2035-rund-30-prozent-der-mittel-bereits-bewilligt",
    evidence: "Die Förderseite weist 540 Millionen Euro für öffentliche und 60 Millionen für freie Schulträger aus. Die Zwischenbilanz nennt Bewilligungen und Auszahlungen für den gesamten MV-Plan 2035.",
    status: "active",
    reason: "Aufteilung und konkrete Vorbereitung im Schulbau sind belegt. Die Gesamtzahlen des MV-Plans lassen sich dem Schulbau nicht vollständig zurechnen.",
    open: "Ein Schulbau-spezifischer Bericht über die Verwendung der 600 Millionen Euro mit getrennter Aufschlüsselung nach Trägerschaft, Bewilligungen und Auszahlungen.",
    relatedSources: [["Bildungsministerium · Schulbauförderung, Mittelaufteilung und Verfahren","https://land-mv.de/seite/schulbaufoerderung"]]
  }],
  "MV26-03-122-A": [{
    date: "2025-11-17",
    reviewed: "2026-12-11",
    type: "Verbindlicher Rahmen vereinbart",
    text: "Die Rahmenvereinbarung von Land und Bundesagentur für Arbeit legt Zuständigkeiten und schulbezogene Zusammenarbeit fest. Die verlinkten Schulen zeigen Beispiele für Berufsberatung vor Ort.",
    sourceTitle: "Bundesagentur für Arbeit · Rahmenvereinbarung vom 17. November 2025",
    url: "https://www.arbeitsagentur.de/vor-ort/rd-n/presse/2025-37-mv-starkt-den-ubergang-von-der-schule-in-den-beruf",
    evidence: "Die Rahmenvereinbarung beschreibt das Tandem aus einer Ansprechperson der Schule und der Berufsberatung. Für die Regionale Schule Sassnitz und die Gesamtschule Vier Tore sind Schulsprechstunden dokumentiert. Die beiden Seiten weisen nicht aus, ob dort jeweils ein Tandem arbeitet und den Beratungsablauf gemeinsam plant.",
    status: "partial",
    reason: "Der verbindliche Rahmen trägt den Teilstatus. Für die konkrete Anwendung des vollständigen Modells fehlen den verlinkten Schulbeispielen die Angaben zu Tandem und gemeinsamer Planung.",
    open: "Eine Schulvereinbarung oder ein Tätigkeitsbericht je belegtem Standort, der beide Ansprechpersonen, den abgestimmten Ablauf und die gemeinsame Beratungsplanung dokumentiert.",
    relatedSources: [
      ["Bundesagentur für Arbeit · Schulsprechstunde an der Regionalen Schule Sassnitz", "https://www.arbeitsagentur.de/vor-ort/stralsund/berufsberatung/berufsberatung-an-deiner-schule/regionale-schulen-gesamtschulen/regionale-schule-sassnitz"],
      ["Gesamtschule Vier Tore · Monatliche Schulsprechstunde der Berufsberatung", "https://www.igs-nb.de/kontakt/berufsberater/"]
    ]
  }],
  "MV26-03-126": [{
    date: "2026-12-11",
    reviewed: "2026-12-11",
    type: "Quellenprüfung",
    text: "Das Land dokumentiert vorhandene Angebote und Netzwerke zur beruflichen Orientierung.",
    sourceTitle: "Bildungsministerium · Berufliche Orientierung an Schulen, Angebote und Partner",
    url: "https://www.land-mv.de/seite/berufliche-orientierung",
    evidence: "Die Materialien erläutern Programme, Zuständigkeiten und Unterstützungsangebote für Schulen. Sie weisen keinen Pilotbetrieb der zugesagten Fach- und Servicestelle aus.",
    status: "noEvidence",
    reason: "Die vorhandenen Angebote sind eine Grundlage. Für ein abgestimmtes Konzept und eine konkrete Erprobung der neuen Stelle gibt es in den geprüften Quellen keinen Beleg.",
    open: "Ein mit der Wirtschaft abgestimmtes Konzept und ein Praxisbericht mit teilnehmenden Schulen, Leistungen und Ergebnissen der Erprobung."
  }],
  "MV26-03-132": [{
    date: "2026-04-09",
    reviewed: "2026-12-11",
    type: "Projektbestand dokumentiert",
    text: "Das Land meldete 152 eröffnete Plätze in Rostock und plante weitere 126 Plätze in einem zweiten Bauabschnitt.",
    sourceTitle: "Wissenschaftsministerium · Eröffnung des Rostocker Wohnheim-Neubaus",
    url: "https://land-mv.de/sites/default/files/documents/058%2520-%2520Wohnheim%2520Rostock.pdf#page=1",
    evidence: "Die erste Eröffnung liegt vor dem neuen Koalitionsvertrag. Die Landesregierung dokumentiert auch weitere Vorhaben des Förderprogramms Junges Wohnen.",
    status: "active",
    reason: "Es gibt konkrete Vorhaben und einen belegten Ausgangsstand. Die vor dem Vertrag eröffneten Plätze werden ohne eine veröffentlichte Zuordnung nicht auf die neue 1.000er-Zusage angerechnet.",
    open: "Eine projektbezogene Landesbilanz mit Bezugszeitraum, Zuordnung zur Zusage und Abnahmen für insgesamt mindestens 1.000 neue oder sanierte Plätze. Jeder Platz zählt einmal.",
    relatedSources: [["Landtag · Drucksache 8/5858 zu Projekten aus Junges Wohnen","https://www.dokumentation.landtag-mv.de/parldok/dokument/68952/8_5858_junges_wohnen_in_mecklenburg_vorpommern#page=1"]]
  }],
  "MV26-04-003-B": [{
    date: "2026-12-11",
    reviewed: "2026-12-11",
    type: "Quellenprüfung",
    text: "Das Land arbeitet mit Eckwerten, Zielvereinbarungen und Hochschulentwicklungsplänen.",
    sourceTitle: "Wissenschaftsrat · Landesstrukturbegutachtungen",
    url: "https://www.wissenschaftsrat.de/DE/Aufgabenfelder/Evaluation/Landesstrukturbegutachtungen/landesstrukturbegutachtungen",
    evidence: "Die Landesübersicht beschreibt das reguläre Verfahren der Hochschulentwicklung. Die veröffentlichte Übersicht des Wissenschaftsrats weist für dieses Vorhaben kein neues Gutachten zu Mecklenburg-Vorpommern aus.",
    status: "noEvidence",
    reason: "Die bestehende Planung bildet den Ausgangspunkt. Eine darauf aufbauende neue Strategie mit dokumentiertem Bezug zu der angekündigten Begutachtung ist in den geprüften Unterlagen nicht belegt.",
    open: "Das Gutachten, die veröffentlichte überarbeitete Strategie und eine Dokumentation, welche Beteiligten und Empfehlungen eingeflossen sind.",
    relatedSources: [
      ["Landesregierung · Hochschulentwicklung", "https://www.land-mv.de/seite/hochschulentwicklung"]
    ]
  }],
  "MV26-04-015": [{
    date: "2026-07-20",
    reviewed: "2026-12-11",
    type: "Qualifizierungsangebot dokumentiert",
    text: "Die Universität Rostock bietet Lehrenden ein hochschuldidaktisches Zertifikatsprogramm an.",
    sourceTitle: "Universität Rostock · Hochschuldidaktisches Zertifikat",
    url: "https://www.uni-rostock.de/weiterbildung/hochschuldidaktik/startseite/neuigkeiten-aus-der-hochschuldidaktik/detailansicht-der-neuigkeit/n/das-hochschuldidaktische-zertifikat-der-universitaet-rostock-265941/",
    evidence: "Die Universität beschreibt praxisnahe Module zur Verbesserung der Lehre. Das Angebot zeigt, dass an einer Hochschule eine Qualifizierungsstruktur vorhanden ist.",
    status: "noEvidence",
    reason: "Das Zertifikatsprogramm belegt ein vorhandenes Fortbildungsangebot an der Universität Rostock. Eine konkrete Vorbereitung der verbindlichen Einarbeitung für neu einsteigendes Lehrpersonal ist in der Quelle nicht dokumentiert.",
    open: "Ein Vereinbarungsentwurf oder ein abgestimmter Auftrag für die verbindliche Einarbeitung. Für die Erfüllung sind Zielgruppen, Pflichtinhalte und Geltungsbereich sowie Kurs- oder Teilnahmebelege nötig."
  }],
  "MV26-04-028": [{
    date: "2026-12-11",
    reviewed: "2026-12-11",
    type: "Dokumentenprüfung",
    text: "Die Landesregierung beschreibt eine Neuentwicklung des BAföG-Fachverfahrens mit integrierter elektronischer Akte bis Ende 2029.",
    sourceTitle: "Landtag · Drucksache 8/5262, Fragen 3, 4 und 7 zur BAföG-E-Akte",
    url: "https://www.dokumentation.landtag-mv.de/parldok/dokument/66116/8_5262_bafoeg_antragstellung_fuer_studenten_in_mecklenburg_vorpommern_stand_der_digitalisierung#page=3",
    evidence: "Die Landtagsantwort nennt die Federführung und die geplante Zusammenarbeit im BAföG-EDV-Verbund. Bei beiden Studierendenwerken wurden die Akten zum Zeitpunkt der Antwort noch auf Papier geführt.",
    status: "active",
    reason: "Die Einführung ist konkret geplant. Die Möglichkeit, einen Antrag online einzureichen, belegt keinen gemeinsamen Aktenbetrieb in den Ämtern.",
    open: "Eine Betriebsfreigabe und Nachweise über die Nutzung an den zuständigen Stellen sowie Vergleichsdaten zu Bearbeitungszeit und Aufwand.",
    relatedSources: [
      ["Studierendenwerk Rostock-Wismar · BAföG-Antragstellung", "https://www.stw-rw.de/de/studienfinanzierung/antragstellung/antragstellung.html"]
    ]
  }],
  "MV26-04-033": [{
    date: "2026-12-11",
    reviewed: "2026-12-11",
    type: "Dokumentenprüfung",
    text: "Die Universität Rostock hat die neuen Lehramtsstudiengänge zum Wintersemester 2026/27 aufgenommen.",
    sourceTitle: "Universität Rostock · Erste Jahrgänge in den neuen Lehramtsstudiengängen",
    url: "https://www.uni-rostock.de/universitaet/kommunikation-und-aktuelles/presse-und-kommunikationsstelle/medieninformationen/detailansicht/n/neue-wege-in-der-lehrkraeftebildung-560-erstsemester-starten-an-der-universitaet-rostock-291445/",
    evidence: "Die Universität berichtet über 560 Erstsemester und beschreibt die neuen Studienstrukturen als Teil der laufenden Reformphase.",
    status: "active",
    reason: "Die Maßnahmen, die später bewertet werden können, sind angelaufen. Eine auf Evaluation gestützte dauerhafte Übernahme ab 2031 ist damit noch nicht entschieden.",
    open: "Ein veröffentlichter Evaluationsbefund und ab 2031 wirksame Regelungen, Studienprogramme oder Finanzierung für die ausgewählten Maßnahmen.",
    relatedSources: [
      ["Universität Rostock · Neue Lehramtsstudiengänge", "https://www.zlb.uni-rostock.de/studium-an-der-universitaet/studium-an-der-universitaet-rostock/neue-lehramtsstudiengaenge-ab-wise-2026/27/"]
    ]
  }],
  "MV26-04-042": [{
    date: "2026-12-11",
    reviewed: "2026-12-11",
    type: "Quellenprüfung",
    text: "Die Landesregierung erläutert, wie sich das Urteil auf die Beurteilung einer Beschäftigung auswirken kann.",
    sourceTitle: "Landtag · Drucksache 8/4996 zu Lehrbeauftragten und dem Herrenberg-Urteil",
    url: "https://www.dokumentation.landtag-mv.de/parldok/dokument/64744/8_4996_situation_der_lehrbeauftragten_an_den_hochschulen_in_mecklenburg_vorpommern#page=1",
    evidence: "Die Landtagsantwort beschreibt die rechtliche Ausgangslage und die Bedeutung der konkreten Eingliederung in die Hochschule. Sie weist keine neu eingeführten einheitlichen Landesstandards aus.",
    status: "noEvidence",
    reason: "Die Folgen des Urteils sind für die Hochschulen eingeordnet. Ein konkreter Schritt zu gemeinsam eingeführten Standards in Mecklenburg-Vorpommern ist in den geprüften Unterlagen nicht belegt.",
    open: "Abgestimmte Standards des Landes und Unterlagen der Hochschulen zu ihrer Anwendung, etwa bei der Prüfung oder Gestaltung von Lehraufträgen."
  }],
  "MV26-04-047": [{
    date: "2026-06-18",
    reviewed: "2026-12-11",
    type: "Institut gegründet",
    text: "Universität Rostock und HZDR haben HEDI im Juni 2026 gegründet. Das Institut am Standort Rostock befand sich laut Mitteilung im Aufbau.",
    sourceTitle: "Universität Rostock und HZDR · Gemeinsame Mitteilung zur Gründung von HEDI",
    url: "https://www.physik.uni-rostock.de/neuigkeiten-und-highlights/detailansicht-der-news/n/gemeinsame-pressemitteilung-der-universitaet-rostock-und-des-helmholtz-zentrums-dresden-rossendorf-hzdr-millionen-investition-fuer-die-zukunft-der-energie-universitaet-rostock-und-hzdr-gruenden-hedi-279592/",
    evidence: "Die Partner dokumentieren Gründung, Standort und Finanzierung. Mecklenburg-Vorpommern unterstützt den Aufbau mit 20 Millionen Euro.",
    status: "partial",
    reason: "Die Gründung und die Finanzierung erfüllen einen Teil des Prüfkriteriums. Bestehende Forschung der Universität belegt noch nicht den Betrieb des neuen Helmholtz-Instituts.",
    open: "Nachweise über Personal am neuen Institut, nutzbare Infrastruktur und Forschungsarbeit, die dem Institut zugeordnet ist."
  }],
  "MV26-04-049": [{
    date: "2026-11-23",
    reviewed: "2026-12-11",
    type: "Gründungsförderung dokumentiert",
    text: "Das Land dokumentiert laufende Beratung und Förderung für Gründungen, auch im Hochschulumfeld.",
    sourceTitle: "Wirtschaftsministerium · Businessplanwettbewerb in Greifswald und Gründungsförderung",
    url: "https://land-mv.de/aktuelles/presse/pressemitteilung/mirass-wuerdigt-geschaeftsideen-beim-businessplanwettbewerb-mv",
    evidence: "Das Wirtschaftsministerium dokumentiert den Wettbewerb und das Gründungsstipendium. Eine Landtagsantwort nennt weitere Programme für Hochschulausgründungen.",
    status: "noEvidence",
    reason: "Wettbewerb und Förderprogramme belegen den bestehenden Gründungstransfer. Die Quellen weisen keinen Auftrag oder Entwurf für eine gemeinsame landesweite Transfer- und Startupstrategie aus.",
    open: "Ein dokumentierter Arbeitsauftrag oder Entwurf zur gemeinsamen Strategie. Für die Erfüllung braucht es die veröffentlichte Strategie und Angebote, deren Umsetzung ihr nachvollziehbar zugeordnet ist.",
    relatedSources: [
      ["Landtag · Drucksache 8/5469, Programme für Ausgründungen aus der Wissenschaft", "https://www.dokumentation.landtag-mv.de/parldok/dokument/68044#page=2"]
    ]
  }],
  "MV26-04-058": [{
    date: "2026-08-31",
    reviewed: "2026-12-11",
    type: "Regionales Kapitel in Vorbereitung",
    text: "Das Land hat Unterstützung für die Erarbeitung seines regionalen Kapitels zum Partnerschaftsplan 2028–2034 ausgeschrieben.",
    sourceTitle: "Vergabebekanntmachung des Landesamts für innere Verwaltung · Regionales Kapitel zum Partnerschaftsplan",
    url: "https://auftrag-select.com/notices/erstellung-regionales-kapitel-mecklenburg-vorpommern-nrppx-x01m1c1dp987p296pettxchca7f",
    evidence: "Die wiedergegebene Bekanntmachung beschreibt ein fondsübergreifendes Kapitel und Abstimmung mit Bund, EU und regionalen Partnern. Konkrete Forschungsschwerpunkte stehen darin noch nicht.",
    status: "active",
    reason: "Das Verfahren zur Planerstellung läuft. Die Ausschreibung belegt noch keine eingereichten Forschungs- und Innovationsvorschläge oder verabschiedeten Fördermöglichkeiten.",
    open: "Eingereichte Vorschläge des Landes für Forschung und Innovation und schließlich verabschiedete Pläne mit konkreten Schwerpunkten oder Fördermöglichkeiten."
  }],
  "MV26-04-061": [{
    date: "2026-12-11",
    reviewed: "2026-12-11",
    type: "Quellenprüfung",
    text: "Die Landesbibliothek erläutert die bestehende Pflichtablieferung für Druckwerke.",
    sourceTitle: "Landesbibliothek Mecklenburg-Vorpommern · Pflichtablieferung",
    url: "https://www.kulturwerte-mv.de/Landesbibliothek/Wir-%C3%BCber-uns/Pflichtexemplar/",
    evidence: "Die Landesinformationen bezeichnen die Landesbibliothek als Annahmestelle für in Mecklenburg-Vorpommern verlegte Druckwerke. Die Deutsche Nationalbibliothek sammelt auf Bundesebene.",
    status: "noEvidence",
    reason: "Die bestehende Pflichtablieferung belegt keinen neuen digitalen Abgabeweg an die Hochschulbibliotheken des Landes.",
    open: "Eine wirksame Regelung zur digitalen Ablieferung an Hochschulbibliotheken sowie ein nutzbares Verfahren und dokumentierte digitale Eingänge."
  }],
  "MV26-04-062": [{
    date: "2026-12-11",
    reviewed: "2026-12-11",
    type: "Dokumentenprüfung",
    text: "Mit dem Datenkompass M-V arbeiten Hochschulen am gemeinsamen Umgang mit Forschungsdaten.",
    sourceTitle: "Universität Greifswald · Datenkompass M-V",
    url: "https://ub.uni-greifswald.de/bibliothek/information/projekte/datenkompass-m-v/",
    evidence: "Das Vorhaben geht fachlich über den freien Zugang zu wissenschaftlichen Publikationen hinaus. Das Land veröffentlicht weiterhin seine Open-Access-Strategie als eigenen Rahmen.",
    status: "active",
    reason: "Für Forschungsdaten gibt es einen konkreten Baustein. Eine veröffentlichte umfassende Open-Science-Landesstrategie ist in den geprüften Quellen noch nicht belegt.",
    open: "Eine verabschiedete Landesstrategie, die über Publikationen hinausgeht und konkrete Schritte und Zuständigkeiten etwa für offene Forschungsdaten oder Methoden festlegt.",
    relatedSources: [
      ["Landesregierung · Open-Access-Strategie", "https://land-mv.de/seite/open-access-strategie-wissenschaft-und-forschung-mv"]
    ]
  }],
  "MV26-04-072-B": [{
    date: "2026-12-11",
    reviewed: "2026-12-11",
    type: "Dokumentenprüfung",
    text: "Die Universität beschreibt den Wandel vom Kurs- und Exkursionsstandort zur Tagungsstätte.",
    sourceTitle: "Universität Greifswald · Tagungsstätte Hiddensee",
    url: "https://www.uni-greifswald.de/universitaet/einrichtungen/tagungsstaette-hiddensee/",
    evidence: "Sie dokumentiert Seminar- und Arbeitsmöglichkeiten und regelmäßig stattfindende internationale Workshops sowie die Nutzung durch Gastforschende aus dem In- und Ausland.",
    status: "noEvidence",
    reason: "Räume und internationale Begegnungen sind für die bestehende Tagungsstätte belegt. Ein Arbeitsschritt für den zugesagten weiteren Ausbau zum Begegnungscampus ist in der Quelle nicht ausgewiesen.",
    open: "Ein benannter Projektauftrag oder dokumentierter Ausbauschritt. Für die Erfüllung braucht es zusätzlich Nachweise über nutzbare neue oder erweiterte Infrastruktur und dort durchgeführte internationale Forschungs- oder Begegnungsangebote."
  }],
  "MV26-04-077-B": [{
    date: "2026-06-28",
    reviewed: "2026-12-11",
    type: "Datenaustausch im Pilot belegt",
    text: "In einem Pilotprojekt wurden erstmals klinische Datensätze aus beiden Universitätsmedizinen für einen Forschungsantrag bereitgestellt.",
    sourceTitle: "Krankenhaus-IT Journal · Gemeinsame Nutzung klinischer Datensätze in Greifswald und Rostock",
    url: "https://www.krankenhaus-it.de/item.5618/greifswald-und-rostock-buendeln-klinische-daten-fuer-die-forschung.html",
    evidence: "Der Bericht dokumentiert die Zusammenarbeit der beiden Datenintegrationszentren. Die Universitätsmedizin Greifswald beschreibt außerdem ihre bereits vorhandene Infrastruktur zur pseudonymisierten Datennutzung.",
    status: "partial",
    reason: "Der institutionsübergreifende Pilot belegt einen Teil der Umsetzung. Der dauerhafte Betrieb einer gemeinsamen Landesplattform ist damit noch nicht belegt.",
    open: "Ein nachgewiesener Plattformbetrieb mit beteiligten Einrichtungen, betrieblicher Verantwortung und dokumentierten Zugriffs- und Datenschutzverfahren.",
    relatedSources: [
      ["Universitätsmedizin Greifswald · Infrastruktur und Plan für eine landesweite Plattform", "https://www.unimedizin-greifswald.de/fileadmin/user_extern_upload/Wissenschaftskommunikation/2026/PM_Gesundheitsdaten-Plattform.pdf#page=1"]
    ]
  }],
  "MV26-04-N002": [{
    date: "2026-12-11",
    reviewed: "2026-12-11",
    type: "Quellenprüfung",
    text: "Öffentliches Material zu Stipendien und zur Bewerbung ist vorhanden.",
    sourceTitle: "Studienstiftung des deutschen Volkes · Informationsmaterial",
    url: "https://www.studienstiftung.de/publikationen/informationsmaterial",
    evidence: "Die Studienstiftung bietet Informationsmaterial an. Einzelne Informationsangebote der Förderwerke belegen für sich noch keine gemeinsame Landesaktion in Schulen und Hochschulen.",
    status: "noEvidence",
    reason: "In den geprüften Quellen ist keine Durchführung der zugesagten Kampagne an beiden Arten von Einrichtungen belegt.",
    open: "Veröffentlichte Kampagnenmaterialien und Termine, Verteilnachweise oder Berichte für Schulen und Hochschulen in Mecklenburg-Vorpommern."
  }],
  "MV26-05-014": [{
    date: "2026-10-26",
    reviewed: "2026-12-11",
    type: "Förderverfahren läuft",
    text: "Das Land arbeitet an der Krankenhausreform und hat ein Verfahren für Förderungen aus dem Transformationsfonds eingerichtet.",
    sourceTitle: "Gesundheitsministerium · Krankenhausreform und laufende Verfahren",
    url: "https://land-mv.de/aktuelles/presse/pressemitteilung/krankenhausreform-mv-versorgung-der-flaeche-sichern-qualitaet",
    evidence: "Das Landesportal erläutert den Förderweg und nennt für den Fonds einen jährlichen Gesamtrahmen aus Bundes- und Landesmitteln bis 2035. Der Haushaltsentwurf erläutert zusätzlich Finanzierungswege über das Sondervermögen.",
    status: "active",
    reason: "Die Förderstruktur ist eingerichtet. Angaben zum gesamten Fonds oder zur Krankenhausplanung belegen für sich noch nicht, dass die konkret zugesagten 420 Millionen Euro in der vorgesehenen Zusammensetzung bereitgestellt sind.",
    open: "Verbindliche Haushalts- und Förderunterlagen über insgesamt 420 Millionen Euro bis 2035, darin gesondert 250 Millionen Euro aus dem Sondervermögen des Bundes. Weitere Bundesmittel und Auszahlungen sind getrennt auszuweisen.",
    relatedSources: [
      ["Landesregierung · Krankenhauswesen und Verfahrensablauf des Transformationsfonds", "https://land-mv.de/seite/krankenhauswesen"],
      ["Landtag · Haushaltsentwurf 2026/27, Einzelplan 10, Erläuterungen zum Transformationsfonds", "https://www.landtag-mv.de/fileadmin/1.Abteilung_P/PA4_Finanzausschuss/Dokumente_8.WP/Unterlagen_zum_Haushalt/Hpl_2026_2027/EP10-Soziales.pdf#page=185"]
    ]
  }],
  "MV26-05-N001": [{
    date: "2026-12-11",
    reviewed: "2026-12-11",
    type: "Dokumentenprüfung",
    text: "Die Gesundheitsministerkonferenz fordert einstimmig, die Planung der Plätze für Kinder und Jugendliche von der Planung für Erwachsene zu trennen.",
    sourceTitle: "Gesundheitsministerkonferenz · Beschluss 2026, TOP 15.3",
    url: "https://www.gmkonline.de/beschluesse.html?id=1883&jahr=2026",
    evidence: "Die Länder haben den Bund und die zuständigen Stellen der gemeinsamen Selbstverwaltung ausdrücklich aufgefordert, die Trennung einzuleiten. Der G-BA dokumentiert bislang eine Quotenregelung für die Versorgung von Kindern und Jugendlichen.",
    status: "active",
    reason: "Der gemeinsame Länderbeschluss ist ein belegter politischer Schritt. Die Quote ersetzt keine eigenständige Bedarfsplanung.",
    open: "Ein wirksamer Beschluss der zuständigen Selbstverwaltung mit einer eigenen Planungsgrundlage und darauf basierenden regionalen Bedarfszahlen.",
    relatedSources: [
      ["Gemeinsamer Bundesausschuss · Quotenregelung", "https://www.g-ba.de/beschluesse/1452/"]
    ]
  }],
  "MV26-05-041": [{
    date: "2026-12-01",
    reviewed: "2026-12-11",
    type: "Regionales Lotsenprojekt angelaufen",
    text: "Das Land dokumentiert Pflegestützpunkte und der Bund ein Lotsenprojekt zur digitalen Gesundheitskompetenz in Vorpommern-Greifswald. Die Koalition will Pflegestützpunkte, Gemeindeschwestern und Gesundheitslotsen regional vernetzen.",
    sourceTitle: "Bundesgesundheitsministerium · Projekt DigiKom-VG, Laufzeit ab Dezember 2026",
    url: "https://www.bundesgesundheitsministerium.de/ministerium/ressortforschung/suche-projektsteckbriefe/digikom-vg",
    evidence: "Die Quellen beschreiben zwei Angebote mit unterschiedlichen Aufgaben. Eine gemeinsame Vorbereitung des Vermittlungsnetzes mit allen drei Diensten geht aus ihnen nicht hervor.",
    status: "noEvidence",
    reason: "Für die zugesagte Zusammenarbeit ist in den verlinkten Quellen kein konkreter gemeinsamer Schritt belegt.",
    open: "Ein gemeinsamer Auftrag oder ein Abstimmungstermin der drei Dienste. Für die Erfüllung braucht es regionale Vereinbarungen mit Zuständigkeiten und Praxisberichte über tatsächliche Weitervermittlungen.",
    relatedSources: [
      ["Landesregierung · Pflegestützpunkte und Beratung", "https://www.land-mv.de/seite/pflegestuetzpunkte"]
    ]
  }],
  "MV26-05-049-B": [{
    date: "2026-01-01",
    reviewed: "2026-12-11",
    type: "Wohnformen- und Teilhabegesetz in Kraft",
    text: "Das Wohnformen- und Teilhabegesetz regelt seit Januar 2026 unter anderem Tagespflegeangebote und ambulant betreute Wohnformen in Anbieterverantwortung.",
    sourceTitle: "GVOBl. M-V 2025, Nr. 26 · Wohnformen- und Teilhabegesetz",
    url: "https://www.paritaet-mv.de/fileadmin/user_upload/Fachbereiche/Altenhilfe_und_Pflege/Gesetzgebung_MV/WoTG/Wohnformen-_und_Teilhabegesetz_M-V_-_GVBl._M-V_vom_30.12.2025.pdf#page=2",
    evidence: "Der vor dem Koalitionsvertrag verkündete Rechtsrahmen erfasst teilstationäre Angebote und bestimmte Pflegewohngemeinschaften. Er regelt Schutz, Beratung und Aufsicht in diesen Wohn- und Angebotsformen.",
    status: "partial",
    reason: "Ein Teil des rechtlichen Rahmens für wohnortnahe Pflege wurde bereits angepasst. Eine weitergehende Änderung für ehrenamtliche Nachbarschaftshilfe, Unterstützungsangebote im Alltag und lokale Netzwerke bleibt offen.",
    open: "Eine wirksame Regelung, aus der hervorgeht, welche weiteren Angebote für die Pflege zu Hause rechtlich erleichtert oder gestärkt werden."
  }],
  "MV26-05-050": [{
    date: "2026-03-26",
    reviewed: "2026-12-11",
    type: "Förderbudget ausgewiesen",
    text: "Das Bundesamt weist für Mecklenburg-Vorpommern für die erfassten Unterstützungsangebote 2026 insgesamt 987.522,50 Euro aus, einschließlich Übertrag.",
    sourceTitle: "Bundesamt für Soziale Sicherung · Förderbudget 2026 nach § 45c SGB XI",
    url: "https://www.bundesamtsozialesicherung.de/fileadmin/redaktion/Pflegeversicherung/Foerdergelder/20260326_Budget_2026_zur_Foerderung_nach____45c_SGB_XI_Unterstuetzungsangebote.pdf#page=1",
    evidence: "Das LAGuS stellt Anträge für Unterstützungsangebote, Modellvorhaben und Pflege-Selbsthilfe bereit. Die Budgetübersicht zeigt verfügbare Mittel, aber keine Endabrechnung.",
    status: "active",
    reason: "Ein Förderrahmen und Antragswege sind belegt. Daraus geht nicht hervor, welcher Anteil tatsächlich abgerufen und kofinanziert wurde.",
    open: "Abrechnungen je Förderbereich und Berichtszeitraum über das verfügbare und abgerufene Budget, die tatsächlich bereitgestellte Kofinanzierung und die geförderten Leistungen für pflegende Angehörige.",
    relatedSources: [
      ["LAGuS · Fördergrundlagen und Anträge", "https://www.lagus.mv-regierung.de/Foerderungen/MV"]
    ]
  }],
  "MV26-05-051": [{
    date: "2026-11-12",
    reviewed: "2026-12-11",
    type: "Bericht zum Förderstand",
    text: "Das Land hat bereits vor dem neuen Koalitionsvertrag ein Investitionsprogramm für die Kurzzeitpflege mit 4,4 Millionen Euro aufgelegt.",
    sourceTitle: "Landtag M-V · Antwort der Landesregierung zum Kurzzeitpflegeprogramm, Drucksache 9/50, S. 2–3",
    url: "https://www.dokumentation.landtag-mv.de/parldok/dokument/72370#page=2",
    evidence: "Zum 3. November 2026 lagen 17 Anträge und 14 Bewilligungen vor. Von den 4,4 Millionen Euro waren 3.067.719,46 Euro bewilligt und 785.365 Euro ausgezahlt. Die Landesregierung ging davon aus, dass die geförderten zusätzlichen Plätze zu diesem Zeitpunkt noch nicht in Betrieb waren.",
    status: "partial",
    reason: "Das befristete Vorgängerprogramm für Kurzzeitpflege wurde finanziert und genutzt. Ob das Land es für die aktuelle Zusage fortführt oder ein neues Pflegeinvestitionsprogramm startet, ist offen.",
    open: "Ein dokumentierter Beschluss zur Zuordnung oder finanzierten Fortführung des bisherigen Programms oder ein neues nutzbares Programm mit Förderregeln und Antragsverfahren. Betriebsnachweise zu neuen Plätzen und regionale Versorgungsdaten sind für die gesonderte Prüfung der Entlastungswirkung erforderlich.",
    relatedSources: [
      ["Sozialministerium · 4,4 Millionen Euro für Kurzzeitpflege", "https://mecklenburg-vorpommern.de/aktuelles/presse/pressemitteilung/land-investiert-entlastung-fuer-pflegende-angehoerige-44"],
      ["LAGuS · Fördergrundlagen und Anträge zur Kurzzeitpflege", "https://www.lagus.mv-regierung.de/Foerderungen/MV"]
    ]
  }],
  "MV26-05-058": [{
    date: "2026-08-11",
    reviewed: "2026-12-11",
    type: "Erster Landes-Demenzplan vorgestellt",
    text: "Das Land hat vor Abschluss des Koalitionsvertrags seinen ersten Demenzplan vorgestellt.",
    sourceTitle: "Sozialministerium · Erster Landes-Demenzplan",
    url: "https://mecklenburg-vorpommern.de/aktuelles/presse/pressemitteilung/erster-landes-demenzplan-fuer-mecklenburg-vorpommern-vorgestellt",
    evidence: "Der Plan umfasst zehn Handlungsfelder, darunter Beratung, Entlastung Nahestehender und regionale Netzwerke. Ein eigener Abschnitt beschreibt Umsetzung und Auswertung.",
    status: "noEvidence",
    reason: "Der erste Landesdemenzplan beschreibt bereits, wie er umgesetzt und später evaluiert werden soll. Die Quellen belegen keinen Arbeitsbeginn an der jetzt zugesagten Fortschreibung.",
    open: "Ein dokumentierter Auftrag oder Beginn der Fortschreibung. Für die Erfüllung braucht es den aktualisierten Plan mit Maßnahmen und regionale Angebots- oder Förderberichte.",
    relatedSources: [
      ["Landes-Demenzplan · Vorgesehene Evaluation und Fortschreibung", "https://land-mv.de/sites/default/files/documents/SM_Demenzplan_final_.pdf#page=42"]
    ]
  }],
  "MV26-05-062": [{
    date: "2026-11-20",
    reviewed: "2026-12-11",
    type: "Bundesreform hat Bundesrat passiert",
    text: "Die Bundesreform zur Notfallversorgung hat den Bundesrat passiert. Mecklenburg-Vorpommern hat laut Gesundheitsministerium an den Vorarbeiten mitgewirkt.",
    sourceTitle: "Bundesrat · Reform der Notfallversorgung, Sitzung vom 20. November 2026",
    url: "https://bundesrat.de/DE/plenum/bundesrat-kompakt/26/1070/1070-pk.html",
    evidence: "Das Bundesverfahren sieht die digitale Vernetzung der Rettungsleitstellen und der Akutleitstellen des Bereitschaftsdienstes vor. Die Landesregierung beschreibt ihren Beitrag zur Reform.",
    status: "active",
    reason: "Die bundesrechtliche Grundlage und vorbereitende Mitwirkung sind belegt. Das zugesagte novellierte Landesrettungsdienstgesetz und der Betrieb neuer Übergabeabläufe sind noch nicht belegt.",
    open: "Ein in Kraft getretenes Änderungsgesetz des Landes und dokumentierte Abläufe oder Betriebsberichte, die die Übergabe zwischen Rettungsdienst, Leitstellen und 116117 zeigen.",
    relatedSources: [
      ["Gesundheitsministerium MV · Beitrag des Landes zur Notfallreform", "https://land-mv.de/aktuelles/presse/pressemitteilung/drese-notfallreform-ist-ueberfaellig-mv-hat-wichtige-weichen"]
    ]
  }],
  "MV26-05-063": [{
    date: "2026-12-11",
    reviewed: "2026-12-11",
    type: "Quellenprüfung",
    text: "Die bestehenden Rechtsgrundlagen und die Organisation des Rettungsdienstes sind dokumentiert.",
    sourceTitle: "vdek Mecklenburg-Vorpommern · Öffentlicher Rettungsdienst und geltende Grundlagen",
    url: "https://www.vdek.com/LVen/MVP/Vertragspartner/Rettungsdienst_und_Krankentransport_in_Mecklenburg-Vorpommern/Oeffentlicher_Rettungsdienst_Mecklenburg-Vorpommern.html",
    evidence: "Die Rettungsdienstplanverordnung und die Umsetzung im Land bilden den Ausgangspunkt. Die geprüften Unterlagen weisen keine neuen, verbindlich eingeführten landesweiten Krisenstandards mit Übungsnachweisen aus.",
    status: "noEvidence",
    reason: "Die geltenden Strukturen belegen für sich noch keinen konkreten Schritt zu den zusätzlich zugesagten einheitlichen und krisenfesten Leitstellenstandards.",
    open: "Ein veröffentlichter verbindlicher Landesstandard und Betriebs- oder Übungsberichte, die seine Anwendung in den Leitstellen nachweisen."
  }],
  "MV26-05-064": [{
    date: "2026-12-11",
    reviewed: "2026-12-11",
    type: "Dokumentenprüfung",
    text: "In Vorpommern-Greifswald bindet der Rettungsdienst freiwillige Ersthelfende per Leitstellenalarmierung ein. Vorpommern-Rügen dokumentiert den Telenotarzt im Rettungsdienst.",
    sourceTitle: "Landkreis Vorpommern-Greifswald · Land|Retter",
    url: "https://www.kreis-vg.de/B%C3%BCrgerservice/Dienstleistungen/Land-Retter.php?FID=3079.490.1&ModID=10",
    evidence: "Die Landkreise dokumentieren zwei Bausteine im Betrieb. Der ASB führt ein öffentliches Defibrillator-Verzeichnis für Mecklenburg-Vorpommern.",
    status: "partial",
    reason: "Telenotarzt und App-Anbindung sind regional belegt. Für das AED-Verzeichnis steht der Nachweis aus, wie es in Leitstellen oder Rettungsabläufen praktisch genutzt wird.",
    open: "Betriebsberichte je Baustein mit Verbreitung, Anbindung an Leitstellen oder Rettungsabläufe und tatsächlicher Nutzung, besonders für das AED-Verzeichnis.",
    relatedSources: [
      ["Landkreis Vorpommern-Rügen · Telemedizinische Anbindung des Rettungsdienstes", "https://www.lk-vr.de/Willkommen/Aktuelles/Rettungsdienst-des-Landkreises-jetzt-komplett-telemedizinisch-angebunden.php?FID=3034.40188.1&ModID=255"],
      ["ASB · Defibrillator-Verzeichnis Mecklenburg-Vorpommern", "https://www.asb-schockt.de/standorte/mecklenburg-vorpommern-schockt/"]
    ]
  }],
  "MV26-05-065": [{
    date: "2026-12-07",
    reviewed: "2026-12-11",
    type: "Erster Schweriner Standort in Betrieb",
    text: "Der erste Standort des Schweriner Projekts am Platz der Freiheit wurde in Betrieb genommen. Ein weiterer öffentlich zugänglicher Standort ist in Wismar dokumentiert.",
    sourceTitle: "NDR · Öffentliche Defibrillatoren in Schwerin",
    url: "https://www.tagesschau.de/inland/regional/mecklenburgvorpommern/schwerin-will-leben-retten-mit-defibrillatoren,mvregioschwerin-6828.html",
    evidence: "Für Schwerin sind 50 Geräte bis Mitte 2027 geplant. NOFiAS dokumentiert den Aufbau als Teil des Vorhabens für Mecklenburg-Vorpommern.",
    status: "partial",
    reason: "Einzelne öffentlich nutzbare Geräte sind in Betrieb. Ein funktionsfähiges Flächennetz mit einem gemeinsamen Verzeichnis verlässlicher Zugangszeiten ist damit noch nicht belegt.",
    open: "Eine Übersicht, die für das Netz die in Betrieb genommenen Standorte, ihre Zugangszeiten und die Abdeckung der vorgesehenen Gebiete nachvollziehbar macht.",
    relatedSources: [
      ["phanTECHNIKUM Wismar · Öffentlich zugänglicher Standort seit 26. November 2026", "https://tlm-mv.de/nachrichten/ein-lebensretter-vor-unserer-tuer"],
      ["NOFiAS · Planung des öffentlichen Schweriner AED-Netzes", "https://www.nofias.de/aktuelles/landeshauptstadt-schwerin-startet-mit-der-planung-fuer-ein-oeffentliches-aed-netz"]
    ]
  }],
  "MV26-05-071": [{
    date: "2026-01-01",
    reviewed: "2026-12-11",
    type: "Bundesgesetz in Kraft",
    text: "Das Bundesgesetz zur Befugniserweiterung und Entbürokratisierung in der Pflege ist in Kraft. Das Land hat die Umsetzung als nächsten Schritt benannt.",
    sourceTitle: "Landesgesundheitsministerium · Erweiterte Befugnisse für Pflegefachkräfte",
    url: "https://www.mecklenburg-vorpommern.de/aktuelles/presse/pressemitteilung/neues-gesetz-mehr-befugnisse-fuer-pflegefachkraefte",
    evidence: "Das Landesministerium erläutert, dass qualifizierte Pflegefachkräfte künftig Leistungen übernehmen können, die bisher Ärztinnen und Ärzten vorbehalten waren.",
    status: "active",
    reason: "Die bundesrechtliche Grundlage steht. Die Mitteilung zeigt noch nicht, welche Befugnisse Einrichtungen in Mecklenburg-Vorpommern tatsächlich übertragen haben.",
    open: "Wirksame Regelungen oder Vereinbarungen für Mecklenburg-Vorpommern und dokumentierte Abläufe aus Einrichtungen, die den tatsächlichen Einsatz der erweiterten Befugnisse zeigen.",
    relatedSources: [
      ["Bundesgesundheitsministerium · Gesetz zur Befugniserweiterung und Entbürokratisierung", "https://www.bundesgesundheitsministerium.de/service/gesetze-und-verordnungen/detail/gesetz-befugniserweiterung-entbuerokratisierung-pflege"]
    ]
  }],
  "MV26-05-077-A": [{
    date: "2026-12-11",
    reviewed: "2026-12-11",
    type: "Dokumentenprüfung",
    text: "Das Zielbild ist veröffentlicht. Der Krankenhausplan 2026 enthält Anforderungen für die Kinder- und Jugendmedizin und für die Verbindung mit der Geburtshilfe.",
    sourceTitle: "Landesregierung · Krankenhausplan Mecklenburg-Vorpommern 2026",
    url: "https://land-mv.de/sites/default/files/2026-10/Krankenhausplan%20Mecklenburg-Vorpommern%202026.pdf#page=49",
    evidence: "Der Krankenhausplan nennt fachliche Strukturmerkmale, darunter Zertifizierungen, Kinderintensivmedizin und Netzwerkbildung. Das Zielbild beschreibt darüber hinaus die regionale Versorgung und Zusammenarbeit.",
    status: "active",
    reason: "Planung und Anforderungen sind dokumentiert. Welche einzelnen Verbesserungen des Zielbilds für Familien bereits nutzbar sind, geht daraus noch nicht vollständig hervor.",
    open: "Ein öffentlicher Soll-Ist-Abgleich je Versorgungsziel mit Karten und Betriebsnachweisen, die zeigen, welche Leistungen tatsächlich erreichbar sind.",
    relatedSources: [
      ["Landesregierung · Zielbild Geburtshilfe und Pädiatrie 2030, Gesamtfassung", "https://land-mv.de/aktuelles/publikationen-downloads/publikation/zielbild-geburtshilfe-und-paediatrie"]
    ],
    checklist: [
      {title: "Zielbild veröffentlicht", detail: "Die Landesregierung hat das Zielbild mit den vorgesehenen Versorgungszielen veröffentlicht.", source: 1},
      {title: "Erreichbarkeit und gleichwertige Versorgung nachgewiesen", detail: "Es fehlen Fahrzeitkarten zur Erreichbarkeit innerhalb von 40 Pkw-Minuten und Nachweise über Alternativen in Regionen mit längeren Wegen."},
      {title: "Zusammenarbeit in der Versorgung dokumentiert", detail: "Es fehlen dokumentierte Versorgungspfade und Übergaben zwischen Praxen, Kliniken und Hebammen."},
      {title: "Angebote für Notfälle nachgewiesen", detail: "Es fehlen Betriebs- und Fortbildungsnachweise zu geburtshilflichen und kinderärztlichen Notfällen."}
    ]
  }],
  "MV26-05-078": [{
    date: "2026-12-11",
    reviewed: "2026-12-11",
    type: "Quellenprüfung",
    text: "Die Gesundheitskommission beschreibt eine Amtshebamme als mögliches Modell und skizziert Aufgaben.",
    sourceTitle: "Gesundheitskommission MV · Zielbild 2030, Abschnitt Amtshebamme",
    url: "https://land-mv.de/sites/default/files/2026-10/Zielbild%20Geburtshilfe%20und%20P%C3%A4diatrie%202030.pdf#page=15",
    evidence: "Das Zielbild nennt etwa Aufgaben in der Vernetzung, der Aufsicht und der Versorgung rund um Geburt und Wochenbett. Es dokumentiert keinen Betriebsstart in Mecklenburg-Vorpommern.",
    status: "noEvidence",
    reason: "Die fachliche Vorarbeit ist veröffentlicht. Ein konkret eingerichteter oder angelaufener Pilot ist in den geprüften Quellen nicht belegt.",
    open: "Ein bestätigter Pilotstart mit Trägerschaft, Einsatzgebiet, Aufgaben und einem Nachweis der tatsächlichen Tätigkeit."
  }],
  "MV26-05-092": [{
    date: "2026-12-11",
    reviewed: "2026-12-11",
    type: "Quellenprüfung",
    text: "Das Land hat bereits Regeln zum Nichtraucherschutz in öffentlichen Einrichtungen.",
    sourceTitle: "Nichtraucherschutzgesetz Mecklenburg-Vorpommern · Gesetzestext",
    url: "https://www.lexaris.eu/book/version/documentflat/head/1353324",
    evidence: "Der geprüfte Gesetzestext und die amtliche Verkündungsübersicht liefern keinen Beleg für eine neue landesrechtliche Regelung zu E-Zigaretten oder anderen neuartigen Nikotinprodukten.",
    status: "noEvidence",
    reason: "Die bisherige Regelung bildet den Ausgangspunkt. Ein Entwurf oder eine in Kraft getretene Novelle zum angekündigten Gegenstand ist in den geprüften Quellen nicht belegt.",
    open: "Ein Gesetzentwurf als nächster belegbarer Schritt. Für die Erfüllung zählt eine verkündete und in Kraft getretene Novelle mit Vorschriften zu neuartigen Nikotinprodukten.",
    relatedSources: [
      ["Justizministerium · Amtliche Gesetz- und Verordnungsblätter", "https://land-mv.de/landeregierung/jm/gesetz-verordnungsblaetter"]
    ]
  }],
  "MV26-05-098": [{
    date: "2026-12-11",
    reviewed: "2026-12-11",
    type: "Dokumentenprüfung",
    text: "Der Krankenhausplan 2026 dokumentiert die stationäre und teilstationäre psychiatrische Versorgung und enthält eine Bedarfsprognose.",
    sourceTitle: "Landesregierung · Krankenhausplan 2026, Psychiatrie und Psychosomatik",
    url: "https://land-mv.de/sites/default/files/2026-10/Krankenhausplan%20Mecklenburg-Vorpommern%202026.pdf#page=108",
    evidence: "Der Plan weist Psychiatrie, Psychosomatik und Kinder- und Jugendpsychiatrie gesondert aus. Diese Daten liefern eine Grundlage für die fachliche Abstimmung.",
    status: "noEvidence",
    reason: "Der Krankenhausplan bildet die Klinikseite ab. Die Quelle weist weder den Beginn einer Fortschreibung des eigenen Psychiatrieplans noch einen Arbeitsschritt zum Abgleich beider Pläne aus.",
    open: "Ein dokumentierter Auftrag zur Fortschreibung oder ein abgestimmter Arbeitsstand. Für die Erfüllung braucht es den beschlossenen aktualisierten Psychiatrieplan und einen nachvollziehbaren Abgleich mit den Kapazitäten und Angeboten der Krankenhausplanung."
  }],
  "MV26-05-101": [{
    date: "2026-12-11",
    reviewed: "2026-12-11",
    type: "Quellenprüfung",
    text: "Für Hilfen und Schutzmaßnahmen besteht bereits ein Psychischkrankengesetz des Landes.",
    sourceTitle: "Psychischkrankengesetz Mecklenburg-Vorpommern · Gesetzestext",
    url: "https://www.lexaris.eu/book/version/documentflat/head/1351977",
    evidence: "Das geltende Regelwerk enthält Vorgaben zu Hilfen und Unterbringung. In den geprüften Gesetzesunterlagen ist die zugesagte umfassende Anpassung an neuere Rechtsprechung und Praxiserfahrungen nicht dokumentiert.",
    status: "noEvidence",
    reason: "Der bestehende Rechtsrahmen ist belegt. Ein konkreter Novellierungsschritt zur zugesagten Anpassung ist in den geprüften Unterlagen nicht belegt.",
    open: "Ein konkreter Entwurf mit Begründung als Zwischenschritt. Für die Erfüllung braucht es eine verkündete und wirksame Novelle samt nachvollziehbarer Bezugnahme auf Rechtsprechung und Praxis.",
    relatedSources: [
      ["Justizministerium · Amtliche Gesetz- und Verordnungsblätter", "https://land-mv.de/landeregierung/jm/gesetz-verordnungsblaetter"],
      ["Amtliches Fundstellenverzeichnis des Landes · Psychischkrankengesetz", "https://land-mv.de/sites/default/files/2026-10/1-System%20%C3%9Cbersicht%20Stand%2030_2026_0.pdf#page=114"]
    ]
  }],
  "MV26-05-105": [{
    date: "2026-12-11",
    reviewed: "2026-12-11",
    type: "Quellenprüfung",
    text: "Das Land hat einen gesundheitsbezogenen Hitzeschutzplan veröffentlicht. Im Impressum ist Juli 2025 als Stand angegeben.",
    sourceTitle: "Gesundheitsministerium · Gesundheitsbezogener Hitzeschutzplan, Impressum und Stand",
    url: "https://land-mv.de/sites/default/files/2026-10/Hitzeschutzplan%20des%20Landes_Gesundheit_Brosch%C3%BCre.pdf#page=2",
    evidence: "Der Plan enthält Handreichungen für Land, Kommunen und Einrichtungen. Der neuere Ablagepfad der Datei ändert ihren ausgewiesenen Bearbeitungsstand nicht.",
    status: "noEvidence",
    reason: "Die Ausgangsfassung ist belegt. In den geprüften Unterlagen liegt keine veröffentlichte Fortschreibung mit neuerem Bearbeitungsstand vor.",
    open: "Eine datierte neue Fassung, die aktualisierte Maßnahmen, Zuständigkeiten und Schutzangebote nennt."
  }],
  "MV26-05-N002": [{
    date: "2026-12-11",
    reviewed: "2026-12-11",
    type: "Dokumentenprüfung",
    text: "Für Pflegeeinrichtungen liegen bundesweite Empfehlungen vor. Für Krankenhäuser stellt das Bundesgesundheitsministerium einen Musterhitzeschutzplan bereit.",
    sourceTitle: "Qualitätsausschuss Pflege · Empfehlungen nach § 113b Abs. 4 SGB XI",
    url: "https://gs-qsa-pflege.de/wp-content/uploads/2025/12/20251202_Bundeseinheitliche-Empfehlung-Hitzeschutzplaene-gem.-%C2%A7113b-Abs.-4-Satz-3-SGB-XI_akt.pdf#page=3",
    evidence: "Die Materialien beschreiben verantwortliche Personen, Maßnahmen und praktische Vorbereitung. Der Landes-Hitzeschutzplan enthält außerdem Handreichungen für Gesundheitseinrichtungen.",
    status: "active",
    reason: "Praxisgrundlagen stehen zur Verfügung. Die Unterlagen belegen für sich keine flächendeckend verbindliche Vorgabe und Anwendung für beide Einrichtungsarten in Mecklenburg-Vorpommern.",
    open: "Die verbindliche Grundlage für Krankenhäuser und Pflegeeinrichtungen sowie dokumentierte nutzbare Pläne und Abläufe in den betroffenen Einrichtungen.",
    relatedSources: [
      ["Bundesgesundheitsministerium · Musterhitzeschutzplan für Krankenhäuser", "https://www.bundesgesundheitsministerium.de/fileadmin/Dateien/3_Downloads/H/Hitzeschutzplan/Musterhitzeschutzplan_Krankenhaeuser_BF.pdf#page=2"],
      ["Landesgesundheitsministerium · Gesundheitsbezogener Hitzeschutzplan", "https://land-mv.de/sites/default/files/2026-10/Hitzeschutzplan%20des%20Landes_Gesundheit_Brosch%C3%BCre.pdf#page=6"]
    ]
  }],
  "MV26-06-019": [{
    date: "2026-12-11",
    reviewed: "2026-12-11",
    type: "Quellenprüfung",
    text: "Der Landkreis Vorpommern-Greifswald beschreibt seine eigene Sozialplanung. Das Land hat außerdem einen Pflegeplan für Mecklenburg-Vorpommern veröffentlicht.",
    sourceTitle: "Landkreis Vorpommern-Greifswald · Sozialplanung",
    url: "https://www.kreis-vg.de/B%C3%BCrgerservice/Dienstleistungen/Sozialplanung.php?FID=3079.197.1&ModID=10",
    evidence: "Die Quellen zeigen kommunale Planung und einen landesweiten Plan für den Teilbereich Pflege.",
    status: "noEvidence",
    reason: "Ein integrierter und verbindlicher Sozialplan für ganz Mecklenburg-Vorpommern ist in den geprüften Unterlagen nicht belegt.",
    open: "Ein veröffentlichter Landesplan, der regionalen Bedarf zusammenführt und zeigt, wie er in Planung und Förderung einfließt.",
    relatedSources: [
      ["Landesregierung · Landesplan Pflege 2026", "https://land-mv.de/sites/default/files/2026-10/2026_Landesplan%20Pflege%20Mecklenburg-Vorpommern_AGP_dip-1.pdf"]
    ]
  }],
  "MV26-06-021": [{
    date: "2026-12-11",
    reviewed: "2026-12-11",
    type: "Quellenprüfung",
    text: "Die Regierung hat Zahlen zur Armutsentwicklung vorgelegt. Das Statistische Amt veröffentlicht weitere Sozialdaten in seinen Jahrbüchern.",
    sourceTitle: "Landtag · Antwort zur Armutsentwicklung, Drucksache 8/3827",
    url: "https://www.dokumentation.landtag-mv.de/parldok/dokument/61021/armutsentwicklung_in_mecklenburg_vorpommern.pdf#page=2",
    evidence: "Die Veröffentlichungen liefern Kennzahlen, die in eine Berichterstattung zur sozialen Lage einfließen können.",
    status: "noEvidence",
    reason: "Für einen zusammenhängenden Sozialbericht des Landes mit regionaler Auswertung und Empfehlungen liegt kein Nachweis vor.",
    open: "Ein veröffentlichter Bericht, der die soziale Lage in den Regionen vergleicht und konkrete Handlungsempfehlungen daraus ableitet.",
    relatedSources: [
      ["Statistisches Amt · Statistische Jahrbücher", "https://www.laiv-mv.de/Statistik/Ver%C3%B6ffentlichungen/Jahrbuecher"]
    ]
  }],
  "MV26-06-028": [{
    date: "2026-12-11",
    reviewed: "2026-12-11",
    type: "Quellenprüfung",
    text: "Für die Eingliederungshilfe sind der Landesrahmenvertrag und Beschlüsse seiner Evaluierungs- und Entwicklungskommission öffentlich dokumentiert.",
    sourceTitle: "Kommunaler Sozialverband · Vertragliche Grundlagen der Eingliederungshilfe",
    url: "https://www.ksv-mv.de/eingliederungshilfe/vertragliche-grundlagen",
    evidence: "Die veröffentlichten Unterlagen betreffen die Eingliederungshilfe und zeigen, wie dort gemeinsame Vereinbarungen dokumentiert werden.",
    status: "noEvidence",
    reason: "In den geprüften Quellen ist keine Ausweitung des Gesprächsformats auf weitere Sozialleistungen belegt.",
    open: "Ein Protokoll oder eine Vereinbarung, die Land, Kommunen und Leistungserbringer für eine weitere Leistung wie die Hilfe zur Pflege zusammenführt.",
    relatedSources: [
      ["Amtsblatt · Beschluss der Evaluierungs- und Entwicklungskommission", "https://www.ksv-mv.de/fileadmin/download/eingliederungshilfe/vertragliche_grundlagen/amtsblatt_m-v_05_2023.pdf#page=3"]
    ]
  }],
  "MV26-06-038": [{
    date: "2026-12-03",
    reviewed: "2026-12-11",
    type: "Bericht",
    text: "Das Sozialministerium berichtet über die Umsetzung der 126 Maßnahmen des bestehenden Inklusionsplans. Der Inklusionsförderrat begleitet die weitere Umsetzung.",
    sourceTitle: "Landesregierung · Stand der Inklusionsarbeit vom 3. Dezember 2026",
    url: "https://www.land-mv.de/aktuelles/presse/pressemitteilung/tag-der-menschen-mit-behinderungen-inklusion-braucht-gemeinsames",
    evidence: "Die Begleitung und die veröffentlichte Berichterstattung liefern eine Grundlage dafür, den Plan fortzuschreiben.",
    status: "active",
    reason: "Die laufende Arbeit am vorhandenen Plan ist belegt. Eine neue Fassung mit dokumentierter Beteiligung liegt in den geprüften Quellen noch nicht vor.",
    open: "Eine datierte Fortschreibung und eine Dokumentation, welche Vorschläge Menschen mit Behinderungen eingebracht haben und wie sie berücksichtigt wurden.",
    relatedSources: [
      ["Landtag · Zweiter Umsetzungsbericht zum Maßnahmenplan 2.0, Drucksache 8/4448", "https://www.dokumentation.landtag-mv.de/parldok/dokument/63430/8_4448_zweiter_bericht_ueber_den_stand_der_umsetzung_des_massnahmenplans_2_0_der_landesregierung_mecklenburg_vorpommern_zur_umsetzung_der_un_behindertenrecht#page=3"]
    ]
  }],
  "MV26-06-039": [{
    date: "2026-12-11",
    reviewed: "2026-12-11",
    type: "Dokumentenprüfung",
    text: "Der Landtag hat eine Zentrale Kontaktstelle für Barrierefreiheit beim Bürgerbeauftragten eingerichtet. Der Fachdienst kobinet berichtet von der Arbeitsaufnahme im Juli 2026.",
    sourceTitle: "kobinet-nachrichten · Arbeitsaufnahme der Zentralen Kontaktstelle Barrierefreiheit",
    url: "https://kobinet-nachrichten.org/2026/09/29/zentrale-kontaktstelle-barrierefreiheit-in-mecklenburg-vorpommern-gestartet/",
    evidence: "Der Fachdienst bestätigt den Start am 1. Juli 2026 und beschreibt Auftrag und Aufbau der Kontaktstelle. Der Bericht des Bürgerbeauftragten und die Ausschussunterlagen dokumentieren ihre organisatorische Zuordnung und Besetzung.",
    status: "partial",
    reason: "Eine arbeitsfähige Anlaufstelle existiert. Für den Ausbau zum Kompetenzzentrum mit einem Auftrag über mehrere Ministerien hinweg fehlt der Nachweis.",
    open: "Eine verbindliche Vereinbarung zur ressortübergreifenden Zusammenarbeit mit Auftrag und Zuständigkeiten. Beratungs- oder Tätigkeitsberichte sollen zeigen, wie die Kontaktstelle und die Ministerien diese Zusammenarbeit praktisch anwenden.",
    relatedSources: [
      ["Landtag · Bericht des Bürgerbeauftragten zur Zentralen Kontaktstelle", "https://www.dokumentation.landtag-mv.de/parldok/dokument/70768#page=76"],
      ["Landtag · Beratung zur Besetzung der Kontaktstelle, Drucksache 8/6606", "https://www.dokumentation.landtag-mv.de/parldok/dokument/71539#page=8"]
    ]
  }],
  "MV26-06-043": [{
    date: "2026-12-11",
    reviewed: "2026-12-11",
    type: "Dokumentenprüfung",
    text: "Die Lewitz-Werkstätten benennen ihre Frauenbeauftragte öffentlich. Die Werkstätten-Mitwirkungsverordnung regelt Wahl und Unterstützung.",
    sourceTitle: "Lewitz-Werkstätten · Werkstattrat und Frauenbeauftragte",
    url: "https://lewitzwerkstaetten.de/arbeiten/werkstattrat/",
    evidence: "Das Beispiel belegt eine besetzte Interessenvertretung vor Ort. Für die Unterstützung der Frauenbeauftragten gibt es eine Rechtsgrundlage.",
    status: "partial",
    reason: "Ein Teil des Ziels ist belegt. Die regelmäßige Mitwirkung der Frauenbeauftragten im Inklusionsförderrat und die praktische Unterstützung in weiteren Werkstätten bleiben offen.",
    open: "Unterlagen zur Unterstützung der gewählten Frauenbeauftragten in den Werkstätten sowie ein Mandat oder Protokolle, die ihre Einbindung in den Inklusionsförderrat zeigen.",
    relatedSources: [
      ["Bundesrecht · Werkstätten-Mitwirkungsverordnung", "https://www.gesetze-im-internet.de/wmvo/"],
      ["Inklusionsförderrat · Aktuelles", "https://www.inklusionsfoerderrat.de/aktuelles/"]
    ]
  }],
  "MV26-06-046": [{
    date: "2026-12-11",
    reviewed: "2026-12-11",
    type: "Quellenprüfung",
    text: "TelefonSeelsorge und Silbernetz bieten eigene telefonische Anlaufstellen an. Die Träger beschreiben ihre jeweiligen Angebote.",
    sourceTitle: "TelefonSeelsorge · Beratungswege",
    url: "https://www.telefonseelsorge.de/",
    evidence: "Die bestehenden Hilfen und ihre Zugänge sind dokumentiert.",
    status: "noEvidence",
    reason: "Ein gemeinsames Vorhaben zur barrierefreien Erreichbarkeit beider Dienste ist in den geprüften Quellen nicht belegt.",
    open: "Ein abgestimmtes Konzept für beide Angebote und eine Dokumentation der Beteiligung der Träger und betroffenen Nutzerinnen und Nutzer.",
    relatedSources: [
      ["Silbernetz · Hilfsangebote", "https://silbernetz.org/"]
    ]
  }],
  "MV26-06-062": [{
    date: "2026-12-11",
    reviewed: "2026-12-11",
    type: "Quellenprüfung",
    text: "Das Landesportal nennt das Childhood-Haus in Schwerin. Ein Landtagsantrag aus der vorigen Wahlperiode forderte Angebote in allen Landgerichtsbezirken.",
    sourceTitle: "Landesregierung · Kinderrechte und Kinderschutz",
    url: "https://www.land-mv.de/thema/kinderrechte-und-kinderschutz",
    evidence: "Der Schweriner Standort ist belegt. Der Antrag dokumentiert eine parlamentarische Initiative zum Ausbau.",
    status: "noEvidence",
    reason: "Für Vorpommern ist in den geprüften Quellen weder eine konkrete Standortentscheidung noch ein verfügbares Angebot nach dem Vorbild des Childhood-Hauses belegt.",
    open: "Zunächst ein Standort- oder Trägerbeschluss für Vorpommern, für die Erfüllung ein nutzbares Angebot mit abgestimmten Abläufen für Kinder, Justiz, Medizin und Jugendhilfe.",
    relatedSources: [
      ["Landtag · Antrag zu Childhood-Häusern, Drucksache 8/5689", "https://www.dokumentation.landtag-mv.de/parldok/dokument/68572/8_5689_kindgerechte_justiz_in_mecklenburg_vorpommern_staerken_ein_childhood_haus_in_jedem_landgerichtsbezirk#page=1"]
    ]
  }],
  "MV26-06-063": [{
    date: "2026-12-11",
    reviewed: "2026-12-11",
    type: "Quellenprüfung",
    text: "Für Kinder- und Jugendfreizeiten gelten Fördergrundsätze des Landesjugendplans. Für Begegnungsorte gibt es daneben die Förderrichtlinie „Dritte Orte“.",
    sourceTitle: "Landesamt für Gesundheit und Soziales · Landesjugendplan, Förderung von Freizeiten",
    url: "https://www.lagus.mv-regierung.de/static/LAGUS/Inhalte/Seiten/F%C3%B6rderungen/MV/Jugend/Landesjugendplan%20neu/Kinder-%20und%20Jugendfreizeiten/Dokumente/04.02.2026/Bewirtschaftungsgrunds%C3%A4tze%20f%C3%BCr%20die%20F%C3%B6rderung%20von%20Kinder-%20und%20Jugendfreizeiten%20nach%20LJP%20M-V%20%28ZB%204%29%20vom%2016.01.2026.pdf#page=1",
    evidence: "Belegt sind Fördergrundlagen für Freizeiten und ein eigenes Programm für Begegnungsorte.",
    status: "noEvidence",
    reason: "Die geprüften Richtlinien zeigen keinen neuen ausdrücklichen Förderschwerpunkt für leicht zugängliche Jugendtreffpunkte im Landesjugendplan.",
    open: "Ein überarbeiteter Landesjugendplan mit diesem Schwerpunkt und veröffentlichte Förderentscheidungen für konkrete Jugendtreffpunkte.",
    relatedSources: [
      ["Landesamt für Gesundheit und Soziales · Richtlinie Dritte Orte", "https://www.lagus.mv-regierung.de/static/LAGUS/Inhalte/Seiten/F%C3%B6rderungen/MV/Begegnungs-%20und%20Gemeinschaftsorte/Dritte%20Orte/Dokumente/Richtlinie%20Dritte%20Orte.pdf#page=1"]
    ]
  }],
  "MV26-06-070": [{
    date: "2026-12-11",
    reviewed: "2026-12-11",
    type: "Dokumentenprüfung",
    text: "Die Enquete-Kommission des Landtags hat über 130 Empfehlungen zum Aufwachsen in Mecklenburg-Vorpommern beschlossen. In die Arbeit floss ein Kinder- und Jugendgutachten ein.",
    sourceTitle: "Landtag · Abschluss der Enquete-Kommission „Jung sein in Mecklenburg-Vorpommern“",
    url: "https://www.landtag-mv.de/presse/pressemitteilung/enquete-kommission-jung-sein-in-mecklenburg-vorpommern-beschliesst-die-arbeit-mit-ueber-130-handlungsempfehlungen",
    evidence: "Empfehlungen und dokumentierte Beteiligung junger Menschen sind als Grundlage für eine Jugendstrategie verfügbar.",
    status: "active",
    reason: "Die Vorarbeit ist belegt. Eine von der Landesregierung beschlossene Jugendstrategie mit Zuständigkeiten über mehrere Ministerien hinweg ist noch nicht belegt.",
    open: "Eine verabschiedete Strategie mit verbindlichen Zielen und Zuständigkeiten sowie ein Nachweis, wie junge Menschen bei der Erarbeitung mitgestaltet haben.",
    relatedSources: [
      ["Landtag · Kinder- und Jugendgutachten", "https://www.landtag-mv.de/presse/pressemitteilung/volle-dosis-jung-sein-in-m-v-enquete-kommission-legt-das-kinder-und-jugendgutachten-vor"]
    ]
  }],
  "MV26-06-080": [{
    date: "2026-12-11",
    reviewed: "2026-12-11",
    type: "Quellenprüfung",
    text: "Unterhaltsvorschuss kann online beantragt werden. Der Antrag wird an die örtlich zuständige Stelle weitergeleitet.",
    sourceTitle: "Landesregierung · Unterhaltsvorschuss und Onlineantrag",
    url: "https://land-mv.de/seite/hilfen-leistungen-und-zuschuesse-fuer-familien-und-alleinerziehende-unterhaltsvorschuss",
    evidence: "Der Onlinezugang für Familien ist dokumentiert. Das Angebot betrifft den Antrag auf Auszahlung.",
    status: "noEvidence",
    reason: "Für die zentrale Rückforderung des Geldes beim unterhaltspflichtigen Elternteil ist in den geprüften Unterlagen kein neuer Vollzug belegt.",
    open: "Die Entscheidung über Zuständigkeit und Datenaustausch sowie Nachweise, dass Rückforderungen nach dem neuen Verfahren landesweit einheitlich bearbeitet werden."
  }],
  "MV26-06-091": [{
    date: "2026-12-11",
    reviewed: "2026-12-11",
    type: "Dokumentenprüfung",
    text: "Der Antidiskriminierungsverband dokumentiert den Ausbau der Beratung durch zwei regionale Teams und die Finanzierung durch Bund und Land.",
    sourceTitle: "Antidiskriminierungsverband M-V · Aufbau regionaler Antidiskriminierungsberatung",
    url: "https://antidiskriminierung-mv.de/pressemitteilung-2/",
    evidence: "Die Beratung schafft einen praktischen Zugang für Betroffene und wird vom Land mitfinanziert.",
    status: "active",
    reason: "Ein konkretes Angebot ist belegt. Eine gemeinsame Strategie für alle zuständigen Ministerien und deren ressortübergreifende Anwendung bleiben offen.",
    open: "Eine beschlossene Landesstrategie mit Zuständigkeiten und Maßnahmen sowie erste Vollzugsnachweise aus mehreren Ministerien."
  }],
  "MV26-06-095": [{
    date: "2026-12-11",
    reviewed: "2026-12-11",
    type: "Quellenprüfung",
    text: "Die Landesregierung hat den Landesaktionsplan für die Akzeptanz sexueller und geschlechtlicher Vielfalt 2024 überarbeitet. Das Landtagsprotokoll dokumentiert die Vorstellung des Plans.",
    sourceTitle: "Landtag · Plenarprotokoll vom 25. September 2024, S. 109",
    url: "https://www.dokumentation.landtag-mv.de/parldok/dokument/62689#page=109",
    evidence: "Die vorherige Fortschreibung und ihre Maßnahmen sind belegt. Eine Stellungnahme der GEW dokumentiert die damalige Beteiligung.",
    status: "noEvidence",
    reason: "Für die nächste Fortschreibung des Plans ist in den geprüften Quellen kein eigener Schritt belegt.",
    open: "Ein neuer Entwurf oder Beschluss mit überarbeiteten Maßnahmen sowie eine Dokumentation der erneuten Beteiligung queerer Organisationen und Betroffener.",
    relatedSources: [
      ["GEW M-V · Stellungnahme zur Fortschreibung von 2024", "https://www.gew-mv.de/fileadmin/media/sonstige_downloads/mv/Stellungnahmen/Stellungnahmen-2024/2024-LAP-Vielfalt-GEW-final.pdf#page=1"]
    ]
  }],
  "MV26-06-124": [{
    date: "2026-12-11",
    reviewed: "2026-12-11",
    type: "Quellenprüfung",
    text: "Die GEMA führt Mecklenburg-Vorpommern in ihrer Übersicht der allgemeinen Landesvereinbarungen für das Ehrenamt bisher nicht auf. Für Sportvereine bestehen eigene Verbandsvereinbarungen.",
    sourceTitle: "GEMA · Landesvereinbarungen für ehrenamtliche Vereine",
    url: "https://www.gema.de/de/musiknutzer/ehrenamtsvereinbarungen",
    evidence: "Die Sportvereinbarung gilt für die beteiligten Landessportbünde und ihre Mitglieder. Sie weist keine landesweite Erstattung für kleine Vereine unterschiedlicher Sparten nach.",
    status: "noEvidence",
    reason: "Für die zugesagte Erstattung von Gebühren für bis zu drei öffentliche Veranstaltungen pro Jahr liegt in den geprüften Quellen kein Nachweis vor.",
    open: "Eine veröffentlichte Landesregelung mit Finanzierung und Antragsweg sowie belegte Erstattungen an berechtigte Vereine.",
    relatedSources: [
      ["Deutscher Olympischer Sportbund · GEMA-Pauschalvertrag 2026–2029", "https://cdn.dosb.de/user_upload/GEMA/GEMA-Pauschalvertrag_2026-2029_Auszug.pdf#page=3"]
    ]
  }],
  "MV26-06-136": [{
    date: "2026-12-11",
    reviewed: "2026-12-11",
    type: "Quellenprüfung",
    text: "Das Verkündungsverzeichnis des Landes führt das bestehende Sportfördergesetz. Das Land informiert über die laufende Sportförderung.",
    sourceTitle: "Justizministerium · Systematische Übersicht des Landesrechts, Eintrag 227-1",
    url: "https://land-mv.de/sites/default/files/2026-10/1-System%20%C3%9Cbersicht%20Stand%2030_2026_0.pdf#page=174",
    evidence: "Die Fundstellen zeigen die bisherige Rechts- und Fördergrundlage für den Sport.",
    status: "noEvidence",
    reason: "In den geprüften Verkündungen ist keine Änderung des Sportfördergesetzes belegt, die Vereinsförderung und demografischen Wandel wie zugesagt berücksichtigt.",
    open: "Eine im Gesetz- und Verordnungsblatt verkündete und in Kraft getretene Änderung mit den einschlägigen Regelungen.",
    relatedSources: [
      ["Landesregierung · Sportförderung und Bundesstützpunkte", "https://land-mv.de/seite/sportfoerderung-und-bundesstuetzpunkte"]
    ]
  }],
  "MV26-06-138": [{
    date: "2026-12-11",
    reviewed: "2026-12-11",
    type: "Dokumentenprüfung",
    text: "Die Kooperationsinitiative für ganztägig arbeitende Schulen schafft einen Rahmen für die Zusammenarbeit mit außerschulischen Partnern. Das Land fördert mit „Gemeinsam Sport in Schule und Verein“ sportliche Angebote an Schulen.",
    sourceTitle: "Serviceagentur Ganztag · Kooperationsinitiative",
    url: "https://www.ganztag-mv.de/kooperationsinitiative",
    evidence: "Die Serviceagentur beschreibt die Zusammenarbeit im Ganztag. Das Landesprogramm dokumentiert Förderung für Bewegungsangebote in Kooperation mit Sportvereinen.",
    status: "active",
    reason: "Die Zusammenarbeit von Schulen und Sportvereinen ist praktisch vorbereitet und wird gefördert. Eine gemeinsame landesweite Strategie mit Bewegungsplan und dazugehörigen Angeboten bleibt offen.",
    open: "Eine veröffentlichte Strategie und ein Bewegungsplan sowie dokumentierte Kooperationen und Bewegungsangebote an Schulen.",
    relatedSources: [
      ["Landesregierung M-V · Förderprogramm Gemeinsam Sport in Schule und Verein", "https://www.land-mv.de/seite/gemeinsam-sport-schule-und-verein"]
    ]
  }],
  "MV26-07-007-A": [{
    date: "2026-12-11",
    reviewed: "2026-12-11",
    type: "Dokumentenprüfung",
    text: "Die vorige Landesregierung hat im Frühjahr 2026 ein neues Gleichstellungspolitisches Rahmenprogramm beschlossen. Das Programm ordnet Maßnahmen und Zeiträume den zuständigen Stellen zu.",
    sourceTitle: "dbb Mecklenburg-Vorpommern · Beschluss des Gleichstellungspolitischen Rahmenprogramms",
    url: "https://www.dbb-mv.de/aktuelles/news/landesregierung-beschliesst-neues-gleichstellungspolitisches-rahmenprogramm/",
    evidence: "Mit dem Rahmenprogramm liegen Ziele, Maßnahmen und Zuständigkeiten vor. Es ist die Grundlage für die zugesagte Weiterentwicklung.",
    status: "partial",
    reason: "Der Maßnahmenrahmen ist belegt. Für die Weiterentwicklung mit verbindlichen Berichtspflichten und nachgewiesenen Fortschritten stehen Belege aus.",
    open: "Eine veröffentlichte Fortschreibung mit überprüfbaren Zielen, Terminen und Berichtspflichten sowie erste Berichte zum Stand der Maßnahmen.",
    relatedSources: [
      ["Gleichstellungspolitisches Rahmenprogramm 2026", "https://fokus-gleichstellung.de/wp-content/uploads/Gleichstellungspolitisches-Rahmenprogramm-M-V.pdf#page=9"]
    ]
  }],
  "MV26-07-008": [{
    date: "2026-11-16",
    reviewed: "2026-12-11",
    type: "Zuständigkeit",
    text: "Seit der Kabinettsbildung vom 16. November 2026 ist Gleichstellung im Ministerium für Umwelt, Klima, Infrastruktur und Gleichstellung angesiedelt.",
    sourceTitle: "Staatskanzlei · Ernennung des neuen Kabinetts",
    url: "https://land-mv.de/aktuelles/presse/pressemitteilung/ministerpraesidentin-schwesig-ernennt-neues-kabinett",
    evidence: "Die Kabinettsmeldung benennt das Ressort für Gleichstellung. Das Rahmenprogramm von 2026 ordnet Maßnahmen mehreren Ressorts zu.",
    status: "partial",
    reason: "Die Zuordnung zum Ressort und Verantwortlichkeiten für einzelne Maßnahmen sind dokumentiert. Eine wirksame Organisationsregel zur ressortübergreifenden Koordinierung und Nachweise über deren Anwendung fehlen noch.",
    open: "Eine wirksame Organisationsregel, die die zentrale Koordinierungsstelle und ihre Zuständigkeit ausweist. Hinzu kommen Arbeitsprogramme oder Berichte der beteiligten Ministerien über ihre konkreten Beiträge.",
    relatedSources: [
      ["Gleichstellungspolitisches Rahmenprogramm 2026", "https://fokus-gleichstellung.de/wp-content/uploads/Gleichstellungspolitisches-Rahmenprogramm-M-V.pdf#page=9"]
    ]
  }],
  "MV26-07-016-B": [{
    date: "2026-12-11",
    reviewed: "2026-12-11",
    type: "Quellenprüfung",
    text: "Das bestehende Gleichstellungsgesetz regelt unter anderem Gleichstellungspläne und die Rechte der Gleichstellungsbeauftragten im öffentlichen Dienst.",
    sourceTitle: "Universität Rostock · Gleichstellungsgesetz des Landes von 2016",
    url: "https://www.uni-rostock.de/storages/uni-rostock/UniHome/Gremien/Wahlen/GBA-Wahl/GleichstG_MV_2016.pdf#page=1",
    evidence: "Die Fassung von 2016 ist die Grundlage für den Vergleich der Pflichten und Verfahren.",
    status: "noEvidence",
    reason: "Für die zugesagte Überarbeitung ist in den geprüften Verkündungen kein entsprechendes Änderungsgesetz belegt.",
    open: "Eine verkündete und in Kraft getretene Neufassung oder Änderung, aus der sich die vereinfachten oder präzisierten Pflichten und Verfahren ergeben.",
    relatedSources: [
      ["Justizministerium · Systematische Übersicht des Landesrechts", "https://land-mv.de/sites/default/files/2026-11/1-System%20%C3%9Cbersicht%20Stand%2031_2026.pdf#page=66"]
    ]
  }],
  "MV26-07-030": [{
    date: "2026-07-31",
    reviewed: "2026-12-11",
    type: "Verkündung",
    text: "Das Land hat das Ausführungsgesetz zum Gewalthilfegesetz verkündet. Es tritt am 1. Januar 2027 in Kraft. Eine Investitionsrichtlinie für das Hilfenetz ist bereits veröffentlicht.",
    sourceTitle: "Justizministerium · Verkündungsverzeichnis, GVOBl. M-V Nr. 23/2026, S. 842",
    url: "https://land-mv.de/sites/default/files/2026-11/1-System%20%C3%9Cbersicht%20Stand%2031_2026.pdf#page=129",
    evidence: "Die Landesregelung ist beschlossen. Träger können Investitionen beantragen, die den Zugang zu Frauenhäusern und Fachberatungsstellen verbessern.",
    status: "partial",
    reason: "Rechtsgrundlage und Förderweg sind belegt. Der tatsächliche Ausbau des Schutz- und Beratungsangebots bleibt zu prüfen.",
    open: "Nach dem Inkrafttreten Nachweise über bewilligte Mittel und nutzbare Verbesserungen, etwa zusätzliche Schutzplätze oder besser zugängliche Beratungsstellen.",
    relatedSources: [
      ["Frauenhauskoordinierung · Auswertung der Länderberichte zum Gewalthilfegesetz", "https://www.frauenhauskoordinierung.de/fileadmin/redakteure/Publikationen/Statistik/Camino_Auswertung___8_GewHG_17.11.2026_final.pdf#page=31"],
      ["LAGuS · Förderrichtlinie für Investitionen im Hilfenetz", "https://www.lagus.mv-regierung.de/static/LAGUS/Inhalte/Seiten/F%C3%B6rderungen/MV/Bauinvestitionen/Einrichtungen%20des%20Beratungs-%20und%20Hilfenetzes/Dokumente/04.09.2026/Hilfenetzinvestitionsf%C3%B6rderrichtlinie.pdf#page=1"]
    ]
  }],
  "MV26-07-034": [{
    date: "2026-12-11",
    reviewed: "2026-12-11",
    type: "Dokumentenprüfung",
    text: "Die geltende Förderrichtlinie beschreibt Anforderungen an die geförderten Frauenhäuser und Beratungsstellen. Dazu gehören die Leistungen, die Einrichtungen anbieten müssen.",
    sourceTitle: "Förderdatenbank des Bundes · Richtlinie zur Förderung des Beratungs- und Hilfenetzes",
    url: "https://www.foerderdatenbank.de/FDB/Content/DE/Foerderprogramm/Land/Mecklenburg-Vorpommern/foerderung-beratung-hilfenetzwerk.html",
    evidence: "Für geförderte Einrichtungen gibt es fachliche Vorgaben. Die Koalition hat darauf aufbauend landesweite Qualitätsstandards angekündigt.",
    status: "active",
    reason: "Die bestehenden Förderanforderungen sind eine Grundlage. Die zugesagten landesweiten Standards und ihre Einführung bei den Trägern sind noch nicht belegt.",
    open: "Veröffentlichte, verbindlich eingeführte Standards und Nachweise ihrer Anwendung, etwa über Anerkennung, Prüfberichte oder Vereinbarungen mit Trägern.",
    relatedSources: [
      ["Landesregierung · Landesstrategie zur Istanbul-Konvention, Schutz und Unterstützung", "https://land-mv.de/sites/default/files/2026-10/2026%20JM_Landesstrategie%20zur%20Umsetzung%20der%20Istanbul-Konvention-1.pdf#page=31"]
    ]
  }],
  "MV26-07-042-A": [{
    date: "2026-06-16",
    reviewed: "2026-12-11",
    type: "Kabinettsbeschluss",
    text: "Die Landesregierung hat im Juni 2026 eine ressortübergreifende Strategie zur Istanbul-Konvention beschlossen. Sie bündelt über 100 bestehende und neue Maßnahmen zum Gewaltschutz.",
    sourceTitle: "Landesregierung · Landesstrategie zur Umsetzung der Istanbul-Konvention",
    url: "https://land-mv.de/sites/default/files/2026-10/2026%20JM_Landesstrategie%20zur%20Umsetzung%20der%20Istanbul-Konvention-1.pdf#page=12",
    evidence: "Die Strategie entwickelt den vorherigen Aktionsplan weiter und benennt Zuständigkeiten. Für Investitionen zur Verbesserung des Zugangs zum Hilfenetz existiert eine Förderrichtlinie.",
    status: "partial",
    reason: "Eine veröffentlichte Strategie und ein konkreter Schritt zur Umsetzung sind belegt. Die weitere Umsetzung und Fortschreibung bleiben zu prüfen.",
    open: "Ein öffentlicher Umsetzungsbericht mit Fortschritten und offenen Maßnahmen aus den zuständigen Ministerien sowie eine dokumentierte Aktualisierung der Strategie.",
    relatedSources: [
      ["Landesregierung · Handlungsfeld Schutz und Unterstützung", "https://land-mv.de/sites/default/files/2026-10/2026%20JM_Landesstrategie%20zur%20Umsetzung%20der%20Istanbul-Konvention-1.pdf#page=31"],
      ["LAGuS · Förderrichtlinie für Investitionen im Hilfenetz", "https://www.lagus.mv-regierung.de/static/LAGUS/Inhalte/Seiten/F%C3%B6rderungen/MV/Bauinvestitionen/Einrichtungen%20des%20Beratungs-%20und%20Hilfenetzes/Dokumente/04.09.2026/Hilfenetzinvestitionsf%C3%B6rderrichtlinie.pdf#page=1"]
    ]
  }],
  "MV26-08-003": [{
    date: "2026-09-15",
    reviewed: "2026-12-11",
    type: "Förderrichtlinie",
    text: "Seit dem 15. September 2026 gilt eine neue Richtlinie für den sozialen Wohnungsbau. Sie ersetzt die bisherigen zwei Förderwege durch einen einheitlichen Förderweg, der auch mittlere Einkommen einbezieht.",
    sourceTitle: "Bauministerium · Neue Regelungen für den sozialen Wohnungsbau",
    url: "https://land-mv.de/aktuelles/presse/pressemitteilung/wohnungsbau-sozial-neue-regelungen-fuer-mecklenburg-vorpommern",
    evidence: "Förderfähig sind miet- und belegungsgebundene Wohnungen. Das Land nennt eine Höchstmiete von 6,75 Euro pro Quadratmeter. Das Landesförderinstitut nimmt Anträge entgegen.",
    status: "noEvidence",
    reason: "Die geltende Richtlinie erweitert die Einkommensgrenzen innerhalb eines einheitlichen Förderwegs. Für die zugesagte Erweiterung auf mehrere Förderwege ist in den Quellen kein konkreter Schritt belegt.",
    open: "Ein dokumentierter Entwurf oder Auftrag zur Erweiterung auf mehrere Förderwege. Für die Erfüllung braucht es eine wirksame Richtlinie mit Einkommensgrenzen und Bindungen je Förderweg sowie zugeordnete Bewilligungen.",
    relatedSources: [
      ["Landesförderinstitut · Geltende Richtlinie Wohnungsbau Sozial", "https://www.lfi-mv.de/export/sites/lfi/.galleries/wohnungsbau-sozial/richtlinie-wohnungsbau-sozial.pdf"],
      ["Landesförderinstitut · Programm und Antrag", "https://www.lfi-mv.de/foerderfinder/wohnungsbau-sozial/"]
    ]
  }],
  "MV26-08-005": [{
    date: "2026-12-11",
    reviewed: "2026-12-11",
    type: "Quellenprüfung",
    text: "Das Programm „Wohnungsbau Sozial“ stützt sich auf eine Landesrichtlinie und verweist bei der Bestimmung der förderfähigen Vorhaben auf das Wohnraumförderungsgesetz des Bundes.",
    sourceTitle: "Landesförderinstitut · Rechtsgrundlagen für Wohnungsbau Sozial",
    url: "https://www.lfi-mv.de/foerderfinder/wohnungsbau-sozial/",
    evidence: "Das Landesförderinstitut ermöglicht seit September 2026 digitale Anträge. Damit ist eine veränderte Antragspraxis dokumentiert.",
    status: "noEvidence",
    reason: "Für ein eigenes Wohnraumförderungsgesetz des Landes liegt in den geprüften Unterlagen kein Beleg vor. Die Digitalisierung des Antrags erfolgte bereits auf der bestehenden Grundlage.",
    open: "Ein verkündetes und in Kraft getretenes Landesgesetz sowie Regelungen, aus denen sich die konkreten Verfahrensvereinfachungen ergeben.",
    relatedSources: [
      ["Bundesrecht · Wohnraumförderungsgesetz", "https://www.gesetze-im-internet.de/wofg/"],
      ["Landesförderinstitut · Digitaler Antrag seit dem 15. September 2026", "https://www.lfi-mv.de/meldungen/wohnungsbau-sozial-darlehen-jetzt-im-foerderportal-verfuegbar/"]
    ]
  }],
  "MV26-08-011": [{
    date: "2026-12-11",
    reviewed: "2026-12-11",
    type: "Quellenprüfung",
    text: "Die KfW bietet Familien bundesweit einen Förderkredit für Neubau und Ersterwerb klimafreundlicher Neubauten an. Das bestehende Landesdarlehen betrifft die Modernisierung von Wohnraum.",
    sourceTitle: "KfW · Förderkredit Wohneigentum für Familien, Programm 300",
    url: "https://www.kfw.de/PDF/Download-Center/F%C3%B6rderprogramme-%28Inlandsf%C3%B6rderung%29/PDF-Dokumente/6000005060_M_300_WEF.pdf#page=2",
    evidence: "Die Kreditbedingungen des Bundesprogramms und der Zweck der bestehenden Landesförderung sind öffentlich. Die Staatskanzlei hat die Einrichtung einer Landesförderbank angekündigt.",
    status: "noEvidence",
    reason: "Ein eigenes Darlehensangebot für das erste Eigenheim von Familien über die künftige Landesförderbank in Kooperation mit der KfW ist noch nicht belegt.",
    open: "Ein beantragbares Förderangebot mit Zinskonditionen, Angaben zu berechtigten Familien und den beteiligten Banken sowie Nachweise über erste Bewilligungen.",
    relatedSources: [
      ["Landesförderinstitut · Modernisierungsdarlehen", "https://www.lfi-mv.de/foerderfinder/modernisierung/"],
      ["Staatskanzlei · Ankündigung einer Landesförderbank", "https://land-mv.de/aktuelles/presse/pressemitteilung/schwesig-wir-brauchen-einen-wirksamen-tankpreisdeckel"]
    ]
  }],
  "MV26-08-056-A": [{
    date: "2026-12-11",
    reviewed: "2026-12-11",
    type: "Dokumentenprüfung",
    text: "Das Bürokratieentlastungsgesetz von Juli 2026 änderte bereits einzelne Abläufe im Architekten- und Ingenieurrecht.",
    sourceTitle: "Gesetz- und Verordnungsblatt M-V · Artikel 16 des Ersten Bürokratieentlastungsgesetzes",
    url: "https://land-mv.de/sites/default/files/2026-07/GVOBl.%20Nr.%2021%20v.%2021.7.2026.pdf#page=53",
    evidence: "Bei den betroffenen Eintragungsunterlagen entfiel eine Beglaubigungspflicht. Verpflichtende Erklärungen der Kammer können auch in der gesetzlich vorgesehenen elektronischen Form abgegeben werden.",
    status: "partial",
    reason: "Einzelne Modernisierungen sind schon vor der neuen Wahlperiode in Kraft getreten. Die vom Innenausschuss ausdrücklich zur weiteren Bearbeitung genannten Fragen der Berufsausübung und der Handlungsfähigkeit der Kammern bleiben offen.",
    open: "Eine weitere verkündete und in Kraft getretene Änderung, die zeigt, wie die Rechtsgrundlagen für die Kammern an heutige Berufsformen und Aufgaben angepasst werden.",
    relatedSources: [
      ["Landtag · Beschlussempfehlung und Bericht zur weiteren Modernisierung, Drucksache 8/6500", "https://www.dokumentation.landtag-mv.de/parldok/dokument/71151#page=6"]
    ]
  }],
  "MV26-09-007": [{
    date: "2026-12-11",
    reviewed: "2026-12-11",
    type: "Dokumentenprüfung",
    text: "Für geförderte Rufbusse gelten Qualitätskriterien. Die Landesregierung dokumentiert deren Überprüfung und verlangt von Landkreisen mit zu kurzen Betriebszeiten einen Plan, wie sie die Vorgaben erreichen.",
    sourceTitle: "Landtag · Antwort zum Rufbusverkehr und dessen Qualitätskriterien, Drucksache 8/6361",
    url: "https://www.dokumentation.landtag-mv.de/parldok/dokument/70657#page=7",
    evidence: "Für einen Teil des Angebots sind verbindliche Förderkriterien und ihre Kontrolle belegt. Am Beispiel des Landkreises Rostock berichtet das Land, dass die vorgegebenen Bedienzeiten seit Februar 2026 vollständig erfüllt sind.",
    status: "active",
    reason: "Die Überprüfung der bestehenden Standards ist ein konkreter Schritt. Weiterentwickelte gemeinsame Vorgaben für die Angebote der gesamten Marke „MV fährt gut“ sind noch nicht belegt.",
    open: "Eine verbindliche Vereinbarung mit Kreisen und kreisfreien Städten über Takt, Betriebszeiten, Anschlüsse, Barrierefreiheit, Information und Buchung sowie Verträge und Angebotsdaten, die deren Anwendung zeigen.",
    relatedSources: [
      ["VMV · Förderrichtlinie und Qualitätskriterien für Rufbusverkehre", "https://www.vmv-mbh.de/die-vmv/foerderung/investitionsfoerderung-von-rufbusverkehren/"]
    ]
  }],
  "MV26-09-010-B": [{
    date: "2026-12-11",
    reviewed: "2026-12-11",
    type: "Dokumentenprüfung",
    text: "In Vorpommern-Rügen lässt sich der VVR-Surfer über die App des örtlichen Verkehrsunternehmens oder das Onlineformular bestellen. Die Landes-App „MV fährt gut“ bietet Fahrplanauskunft.",
    sourceTitle: "Verkehrsgesellschaft Vorpommern-Rügen · Buchungswege für den VVR-Surfer",
    url: "https://vvr-bus.de/rufbus/",
    evidence: "Eine regionale digitale Buchung ist nutzbar. Die Landesregierung beschreibt die schrittweise Einbindung der regionalen Rufbussysteme in die Landes-App.",
    status: "active",
    reason: "Die Landesregierung dokumentiert den Ausbau der App zur Mobilitätsplattform ab 2026 und die schrittweise Einbindung der Rufbussysteme. Die bestehende Buchung beim VVR erfolgt über dessen eigene Wege. Eine verbindliche Buchung in „MV fährt gut“ ist noch nicht belegt.",
    open: "Eine freigeschaltete Buchungsfunktion in „MV fährt gut“ und ein dokumentierter Fall, in dem Fahrgäste darüber eine bestätigte Rufbusbuchung erhalten. Die verfügbaren Bediengebiete sollen ausgewiesen werden.",
    relatedSources: [
      ["Landtag · Landesregierung zur App-Integration, Drucksache 8/6361, Frage 7", "https://www.dokumentation.landtag-mv.de/parldok/dokument/70657#page=7"],
      ["VMV · Funktionsbeschreibung der Landes-App", "https://mvfaehrtgut.de/fahrplanauskunft/"]
    ]
  }],
  "MV26-09-012": [{
    date: "2026-09-11",
    reviewed: "2026-12-11",
    type: "Erprobungsbericht",
    text: "Der autonome Rufbus der Verkehrsgesellschaft Ludwigslust-Parchim fährt in Hagenow im öffentlichen Straßenverkehr zur Erprobung. Das Kraftfahrt-Bundesamt genehmigte die Erprobung im Juli 2026.",
    sourceTitle: "Verkehrsgesellschaft Ludwigslust-Parchim · Technischer Testbetrieb in Hagenow",
    url: "https://www.vlp-lup.de/autonomer-rufbus-im-testbetrieb-unterwegs/",
    evidence: "Erlaubnis und Testfahrten mit Sicherheitsfahrer sind dokumentiert. Die Autonome-Fahrzeuge-Genehmigungs-und-Betriebs-Verordnung regelt unter anderem Betriebserlaubnis und Betriebsbereich.",
    status: "partial",
    reason: "Erprobung und Genehmigungsvorbereitung laufen. Der nutzbare Genehmigungsweg für den regulären ländlichen Fahrgastbetrieb in Mecklenburg-Vorpommern ist damit noch nicht vollständig belegt.",
    open: "Dokumentierte Zuständigkeiten und Antragswege im Land. Weitere Meilensteine wären die reguläre Betriebserlaubnis, ein genehmigter Betriebsbereich und nachweisbare regelmäßige Fahrgastfahrten.",
    relatedSources: [
      ["Bundesrecht · Autonome-Fahrzeuge-Genehmigungs-und-Betriebs-Verordnung", "https://www.gesetze-im-internet.de/afgbv/"],
      ["Landtag · Stand des Pilotvorhabens, Drucksache 8/6361, Frage 8", "https://www.dokumentation.landtag-mv.de/parldok/dokument/70657#page=8"]
    ]
  }],
  "MV26-09-020": [{
    date: "2026-12-11",
    reviewed: "2026-12-11",
    type: "Dokumentenprüfung",
    text: "Das vergünstigte Deutschlandticket für Auszubildende ist bereits bestellbar und gilt auch für Freiwilligendienstleistende. Schülerinnen und Schüler an allgemeinbildenden Schulen können es bisher nicht beziehen.",
    sourceTitle: "DB Regio Mecklenburg-Vorpommern · Bezugsberechtigung und Bestellung des Deutschlandtickets Azubi",
    url: "https://www.dbregio-mecklenburg-vorpommern.de/db-regio-mv/tickets-und-tarife/deutschlandticket-azubi",
    evidence: "Für einen Teil der zugesagten Zielgruppen besteht bereits ein rabattiertes Ticket auf Deutschlandticket-Basis. Die Stadt Rostock dokumentiert seine Verlängerung für 2026/27.",
    status: "partial",
    reason: "Der Tarif deckt Auszubildende und Freiwilligendienstleistende ab. Die zugesagte Ausweitung auf Schülerinnen und Schüler ab 14 Jahren sowie die gemeinsame Finanzierung mit den Kommunen sind noch nicht belegt.",
    open: "Eine wirksame Tarif- und Finanzierungsregel mit den Kommunen und ein Bestellangebot, das die zusätzlichen Berechtigten ab 14 Jahren einschließt.",
    relatedSources: [
      ["Hansestadt Rostock · Verlängerung des Azubi-Tickets 2026/27", "https://rathaus.rostock.de/de/rathaus/aktuelles_medien/verlaengerung_des_deutschland_tickets_fuer_azubis_in_mecklenburg_vorpommern/408364"]
    ]
  }],
  "MV26-09-022": [{
    date: "2026-12-11",
    reviewed: "2026-12-11",
    type: "Quellenprüfung",
    text: "Das zinslose Darlehen für den ersten Führerschein ist an die geplante Landesförderbank geknüpft. Ende November wurde die Förderbank weiterhin als Vorhaben beschrieben.",
    sourceTitle: "NDR · Umsetzungsstand der geplanten Landesförderbank vom 25. November 2026",
    url: "https://www.tagesschau.de/inland/regional/mecklenburgvorpommern/neue-foerderbank-in-mv-mehr-wunsch-als-wirklichkeit%2Cmvlandtag-138.html",
    evidence: "Die Staatskanzlei hat eine Landesförderbank für zinsgünstige Darlehen angekündigt. Die geprüften Quellen dokumentieren beim Führerscheindarlehen den politischen Plan.",
    status: "noEvidence",
    reason: "Eine umsetzende Richtlinie oder ein freigeschalteter Antrag für das zinslose Führerscheindarlehen ist nicht belegt.",
    open: "Eine gültige Richtlinie mit Anspruchsvoraussetzungen, Darlehenshöhe und Rückzahlungsregeln, ein nutzbarer Antragsweg und Nachweise über erste Bewilligungen.",
    relatedSources: [
      ["Staatskanzlei · Ankündigung einer Landesförderbank", "https://land-mv.de/aktuelles/presse/pressemitteilung/schwesig-wir-brauchen-einen-wirksamen-tankpreisdeckel"],
      ["Landesregierung · Übersicht der Landesförderungen", "https://www.land-mv.de/thema/landesfoerderungen"]
    ]
  }],
  "MV26-09-045": [{
    date: "2026-12-11",
    reviewed: "2026-12-11",
    type: "Quellenprüfung",
    text: "Im Juli 2026 änderte das Erste Bürokratieentlastungsgesetz das Straßen- und Wegegesetz und daneben das allgemeine Verwaltungsverfahrensrecht.",
    sourceTitle: "Gesetz- und Verordnungsblatt M-V · Artikel 25 des Ersten Bürokratieentlastungsgesetzes",
    url: "https://land-mv.de/sites/default/files/2026-07/GVOBl.%20Nr.%2021%20v.%2021.7.2026.pdf#page=55",
    evidence: "Artikel 25 betrifft unter anderem die straßenrechtliche Genehmigung nach § 10 und Solaranlagen entlang von Straßen. Die Gesetzesänderung liegt vor dem Koalitionsvertrag.",
    status: "noEvidence",
    reason: "Eine einschlägige weitere Änderung des Straßen- und Wegegesetzes, die Planungs- oder Genehmigungsverfahren für Straßenbau und Sanierung wie zugesagt erleichtert, ist in den geprüften Verkündungen nicht belegt.",
    open: "Eine einschlägige verkündete und in Kraft getretene Änderung, aus der hervorgeht, welche Schritte bei Straßenbau oder Sanierung einfacher werden.",
    relatedSources: [
      ["Landesamt für Straßenbau und Verkehr · Planfeststellung für Straßenbauvorhaben", "https://www.strassen-mv.de/de/planfeststellung/verfahren/"]
    ]
  }],
  "MV26-09-046-B": [{
    date: "2026-12-11",
    reviewed: "2026-12-11",
    type: "Dokumentenprüfung",
    text: "Das Landesamt dokumentiert Bauarbeiten an den Bundesstraßen-Ortsumgehungen Dargun (B 110) und Wolgast (B 111). Beide Vorhaben führt der Bund im vordringlichen Bedarf des Bundesverkehrswegeplans.",
    sourceTitle: "Landesamt für Straßenbau und Verkehr · B 110, Ortsumgehung Dargun",
    url: "https://www.strassen-mv.de/de/projekte/bau/ou-dargun/",
    evidence: "In Dargun begannen 2026 unter anderem Arbeiten an Entwässerung und Leitungen. In Wolgast belegt der Projektbericht Baufortschritt und benennt die Kostenträger.",
    status: "active",
    reason: "Für mehrere prioritäre Vorhaben ist die Umsetzung durch die Straßenbauverwaltung belegt. Die Bauarbeiten an den geprüften Beispielen sind noch nicht abgeschlossen. Ein Gesamtstand aller prioritären Landesaufgaben ist in diesen Projektberichten nicht enthalten.",
    open: "Eine Übersicht je prioritärem Vorhaben mit erledigten Landesaufgaben und offenen Freigaben oder Finanzierungsentscheidungen des Bundes. Abnahmen oder Verkehrsfreigaben belegen den jeweiligen Abschluss.",
    relatedSources: [
      ["Landesamt für Straßenbau und Verkehr · B 111, Ortsumgehung Wolgast", "https://www.strassen-mv.de/de/ou-wolgast/ueberblick/"],
      ["Bundesverkehrsministerium · Bundesverkehrswegeplan 2030, Vorhaben in Mecklenburg-Vorpommern", "https://www.bmv.de/SharedDocs/DE/Publikationen/G/bundesverkehrswegeplan-2030-gesamtplan.pdf?__blob=publicationFile&lang=de#page=125"]
    ]
  }],
  "MV26-09-068": [{
    date: "2026-12-11",
    reviewed: "2026-12-11",
    type: "Quellenprüfung",
    text: "Das Landesportal stellt den Integrierten Landesverkehrsplan als bestehendes Mobilitätskonzept vor. Die veröffentlichte Planfassung trägt den Stand November 2018.",
    sourceTitle: "Landesregierung · Integrierter Landesverkehrsplan und Infrastruktur",
    url: "https://www.land-mv.de/thema/infrastruktur-und-landesverkehrsplan",
    evidence: "Der bestehende Plan betrachtet Auto, Bahn, Bus, Rad- und Fußverkehr gemeinsam. Das Land dokumentiert einzelne Projekte zur besseren Verknüpfung von Verkehrsmitteln.",
    status: "noEvidence",
    reason: "Eine Fortschreibung des landesweiten Plans ist in den geprüften Quellen nicht belegt. Die dokumentierten Einzelprojekte zeigen Fortschritte an bestimmten Orten.",
    open: "Ein veröffentlichter, fortgeschriebener Landesverkehrsplan, der die Verkehrsarten verknüpft und gemeinsame Ziele, Maßnahmen sowie Zuständigkeiten benennt.",
    relatedSources: [
      ["Landtag · Planfassung von November 2018, Drucksache 7/2846", "https://www.dokumentation.landtag-mv.de/parldok/dokument/42018/integrierter_landesverkehrsplan_mecklenburg_vorpommern_ilvp_m_v.pdf#page=1"]
    ]
  }],
  "MV26-10-020": [{
    date: "2026-12-11",
    reviewed: "2026-12-11",
    type: "Quellenprüfung",
    text: "Das Serviceportal weist die Bewilligung weiter zwei Ebenen zu. In Flurneuordnungsgebieten sind die Staatlichen Ämter für Landwirtschaft und Umwelt zuständig, in den übrigen Fällen die Landkreise.",
    sourceTitle: "MV-Serviceportal · Zuschuss zur integrierten ländlichen Entwicklung",
    url: "https://www.mv-serviceportal.de/leistung/142724235",
    evidence: "Die Landesämter haben bereits für einen abgegrenzten Teil der Anträge Bewilligungsaufgaben. Die übrigen Anträge bearbeiten die Kreise.",
    status: "noEvidence",
    reason: "Für die Übertragung der bisher kommunalen Bewilligungen auf Landesebene ist kein konkreter Schritt belegt.",
    open: "Eine wirksame neue Zuständigkeitsregel für die bisher von Landkreisen bearbeiteten Fälle sowie Bewilligungsbescheide der danach zuständigen Landesstelle."
  }],
  "MV26-10-044": [{
    date: "2026-12-11",
    reviewed: "2026-12-11",
    type: "Dokumentenprüfung",
    text: "Das Landwirtschaftsministerium meldet für den 30. März 2026 rund 206.500 Hektar ökologisch bewirtschaftete Fläche und beziffert den Anteil auf etwa 16 Prozent.",
    sourceTitle: "Landwirtschaftsministerium · Ökologischer Landbau, Flächenstand März 2026",
    url: "https://www.land-mv.de/seite/oekologischer-landbau",
    evidence: "Das Landesprogramm Ökokompetenz 2030 und die Flächenförderung unterstützen ökologische Bewirtschaftung. Die Länderstatistik weist für 2024 einen Anteil von 15,4 Prozent aus.",
    status: "active",
    reason: "Förderung und amtliche Flächendaten sind vorhanden. Der zuletzt dokumentierte Anteil liegt unter dem Ziel von 20 Prozent.",
    open: "Amtliche Daten für denselben Stichtag und dieselbe Abgrenzung beider Flächen, die einen Öko-Anteil von mindestens 20 Prozent belegen.",
    relatedSources: [
      ["Statistische Ämter des Bundes und der Länder · Ökologischer Landbau im Ländervergleich", "https://www.statistikportal.de/de/nachhaltigkeit/ergebnisse/ziel-2-kein-hunger/oekologischer-landbau"]
    ]
  }],
  "MV26-10-053": [{
    date: "2026-12-11",
    reviewed: "2026-12-11",
    type: "Quellenprüfung",
    text: "Das Land veröffentlicht die Rechtsgrundlagen für Tierschutz und Nutztierhaltung und beschreibt die Überwachung von Futtermitteln.",
    sourceTitle: "Landesregierung · Rechtsgrundlagen im Tierschutz",
    url: "https://www.land-mv.de/seite/rechtsgrundlagen-im-tierschutz",
    evidence: "Die geltenden Haltungs- und Kontrollvorgaben sind dokumentiert. Die Futtermittelüberwachung betrifft unter anderem die Sicherheit von Futter.",
    status: "noEvidence",
    reason: "Für standortgerechte Tierplatzobergrenzen in Verbindung mit einer verpflichtenden Eigenproduktion von mindestens 50 Prozent des Futters ist kein konkreter Umsetzungsschritt belegt.",
    open: "Anwendbare Regeln für Tierplatzobergrenzen und die Berechnung des betriebseigenen Futteranteils sowie vergleichbare Betriebsdaten zur Einhaltung der 50-Prozent-Vorgabe.",
    relatedSources: [
      ["Landesregierung · Tierhaltung, Tiergesundheit und Futtermittelüberwachung", "https://www.mecklenburg-vorpommern.de/thema/tierhaltung-und-tiergesundheit"]
    ]
  }],
  "MV26-10-070-A": [{
    date: "2026-12-11",
    reviewed: "2026-12-11",
    type: "Quellenprüfung",
    text: "Die Fachschule beschreibt die heute genutzten Lehr- und Verwaltungsgebäude am Campus Güstrow-Bockhorst und verweist auf frühere Sanierungen.",
    sourceTitle: "Fachschule für Agrarwirtschaft · Campus Güstrow-Bockhorst",
    url: "https://www.agrarfachschule-mv.de/campus/",
    evidence: "Die Schulnutzung und frühere Arbeiten sind dokumentiert. Das Landesportal führt die Fachschule weiterhin als Fortbildungsstandort.",
    status: "noEvidence",
    reason: "Für die im Koalitionsvertrag zugesagte neue Sanierung der Lehr- und Verwaltungsgebäude ist in den geprüften Unterlagen kein eigener Baustart belegt.",
    open: "Ein Projekt- oder Baubericht zum zugesagten Umfang sowie später Abnahme und Nachweis, welche modernisierten Räume für Unterricht und Verwaltung nutzbar sind.",
    relatedSources: [
      ["Landesregierung · Fortbildung in der Agrarwirtschaft", "https://www.land-mv.de/seite/fortbildung"]
    ]
  }],
  "MV26-10-089-A": [{
    date: "2026-12-11",
    reviewed: "2026-12-11",
    type: "Quellenprüfung",
    text: "Das Land hat 2026 die Abfall-Zuständigkeitsverordnung geändert. Die Verkündung betrifft unter anderem die Aufsicht bei Deponien und die Verbringung von Abfällen.",
    sourceTitle: "Gesetz- und Verordnungsblatt M-V · Änderung der Abfall-Zuständigkeitsverordnung",
    url: "https://land-mv.de/sites/default/files/2026-05/GVOBl.%20Nr.%2014%20v.%2019.5.2026_neu.pdf#page=22",
    evidence: "Die Neuzuordnung von Behördenaufgaben ist als Änderung einer Verordnung dokumentiert.",
    status: "noEvidence",
    reason: "Eine einschlägige Novelle des Landesabfallwirtschaftsgesetzes zur Abfallvermeidung oder zur weiteren Nutzung von Stoffen ist in den geprüften Verkündungen nicht belegt.",
    open: "Eine verkündete und in Kraft getretene Gesetzesänderung, die die neuen Instrumente für Abfallvermeidung, Wiederverwendung oder Verwertung erkennen lässt.",
    relatedSources: [
      ["Justizministerium · Systematische Übersicht des Landesrechts, Abfallrecht", "https://land-mv.de/sites/default/files/2026-11/1-System%20%C3%9Cbersicht%20Stand%2031_2026.pdf#page=115"]
    ]
  }],
  "MV26-10-089-B": [{
    date: "2026-12-11",
    reviewed: "2026-12-11",
    type: "Quellenprüfung",
    text: "Das Land veröffentlicht den Abfallwirtschaftsplan Mecklenburg-Vorpommern 2022 und informiert über Förderangebote zur Abfallvermeidung und zur Verwertung.",
    sourceTitle: "Landesregierung · Abfallwirtschaft und Recycling mit Abfallwirtschaftsplan",
    url: "https://www.land-mv.de/thema/abfallwirtschaft-und-recycling",
    evidence: "Das bestehende Planwerk behandelt Sammlung, Verwertung und Entsorgung. Damit liegt eine fachliche Ausgangsbasis vor.",
    status: "noEvidence",
    reason: "Für die im Vertrag zusätzlich zugesagte Landeskreislaufwirtschaftsstrategie ist in den geprüften Quellen kein eigener Entwurf oder Beschluss belegt.",
    open: "Eine veröffentlichte Landesstrategie, die konkrete Maßnahmen, Zuständigkeiten und betroffene Stoffströme nennt."
  }],
  "MV26-10-090": [{
    date: "2026-12-11",
    reviewed: "2026-12-11",
    type: "Quellenprüfung",
    text: "Der Bund hat mit dem Biomassepaket die Rahmenbedingungen für flexible Bestandsanlagen verändert. Im Landtag wurden Vorschläge zu Biogas- und Biomethanpfaden beraten.",
    sourceTitle: "Bundeswirtschaftsministerium · Biomassepaket und Flexibilisierung von Biogasanlagen",
    url: "https://www.bundeswirtschaftsministerium.de/Redaktion/DE/Dossier/ErneuerbareEnergien/faq-zur-energierechtsnovelle-zur-vermeidung-von-stromspitzen-und-zum-biomassepaket.html?cms_artId=742260",
    evidence: "Die Bundesförderung setzt Anreize für flexible Anlagen. Ein Landtagsänderungsantrag dokumentiert die Diskussion über regionale Optionen.",
    status: "noEvidence",
    reason: "Für die zugesagte Unterstützung des Landes und eine dazu erarbeitete Auswahl von Nutzungskonzepten liegen keine belastbaren Vollzugsbelege vor.",
    open: "Landesunterlagen, die Optionen wie flexible Stromerzeugung, Wärmenutzung oder Biomethan unterscheiden, sowie Förderbescheide und Nachweise über tatsächlich ertüchtigte Anlagen.",
    relatedSources: [
      ["Landtag · Änderungsantrag zur Biogas- und Biomethanstrategie, Drucksache 8/5494", "https://www.dokumentation.landtag-mv.de/parldok/dokument/68384/8_5494_biogas_und_biomethanstrategie_in_mecklenburg_vorpommern_staerken_langfristige_perspektiven_fuer_flexible_und_nachhaltige_bioenergie_sichern#page=1"]
    ]
  }],
  "MV26-10-114": [{
    date: "2026-12-11",
    reviewed: "2026-12-11",
    type: "Dokumentenprüfung",
    text: "Ein Zweckverband hat das Schloss Raben Steinfeld übernommen. Das Land hat für das Sanierungsgutachten eine Sonderbedarfszuweisung von 256.500 Euro angekündigt.",
    sourceTitle: "Landtag · Pläne zur Sanierung und Nutzung des Schlosses Raben Steinfeld",
    url: "https://www.dokumentation.landtag-mv.de/parldok/dokument/64678/plaene_zur_sanierung_und_nutzung_des_schlosses_raben_steinfeld.pdf#page=2",
    evidence: "Die Eigentumsübertragung und die Vorbereitung der Sanierung sind dokumentiert. Die Quellen beschreiben das Kompetenzzentrum als geplante Nutzung.",
    status: "active",
    reason: "Die Standortentwicklung hat begonnen. Ein betriebsbereites Kompetenzzentrum mit geregelter fachlicher Trägerschaft ist noch nicht belegt.",
    open: "Eine verbindliche Regelung zur Trägerschaft des Zentrums, nutzbare Räume und dokumentierte Beratungen, Schulungen oder Fachprojekte des Zentrums.",
    relatedSources: [
      ["Innenministerium · angekündigte Bescheidübergabe für das Sanierungsgutachten", "https://www.presseportal.de/blaulicht/pm/108531/6231781"]
    ]
  }],
  "MV26-10-121": [{
    date: "2026-12-11",
    reviewed: "2026-12-11",
    type: "Dokumentenprüfung",
    text: "Deutschland meldete der EU-Kommission einen günstigen Erhaltungszustand für die kontinentale Region. Der Bund führt den Wolfsmanagementplan Mecklenburg-Vorpommerns mit Stand September 2026 als in Vorbereitung.",
    sourceTitle: "Bundesumweltministerium · Deutsche Meldung zum Erhaltungszustand des Wolfs",
    url: "https://www.bundesumweltministerium.de/pressemitteilung/deutschland-meldet-guenstigen-erhaltungszustand-des-wolfs-an-eu-kommission",
    evidence: "Die nationale Meldung und die Vorbereitung des Landesplans sind belegt. Ende November stimmte sich das Land nach einer Gerichtsentscheidung mit den Jagdbehörden zu Einzelfällen ab.",
    status: "active",
    reason: "Vorarbeiten laufen. Die im Vertrag vorausgesetzte EU-Bestätigung und ein darauf gestütztes veröffentlichtes Konzept des Landes sind in den geprüften Quellen noch nicht belegt.",
    open: "Eine einschlägige Bestätigung auf EU-Ebene und das dokumentierte Landesverfahren für ein aktives Bestandsmanagement.",
    relatedSources: [
      ["Bundestag · Stand der Wolfsmanagementpläne, Drucksache 21/8879", "https://dserver.bundestag.de/btd/21/088/2108879.pdf#page=7"],
      ["Landesregierung · Vorgehen bei schadstiftenden Wölfen vom 27. November 2026", "https://www.land-mv.de/aktuelles/presse/pressemitteilung/backhaus-kein-flickenteppich-bei-der-wolfsentnahme"]
    ]
  }],
  "MV26-10-130": [{
    date: "2026-12-11",
    reviewed: "2026-12-11",
    type: "Dokumentenprüfung",
    text: "Das Land überwacht Robbenvorkommen und Totfunde. Eine Landtagsantwort benennt Themen für einen Robbenplan. Die Fischereibehörde dokumentiert Schutzmaßnahmen für Reusen.",
    sourceTitle: "Landtag · Robbenerfassung und Inhalte eines Robbenplans, Drucksache 8/4362",
    url: "https://www.dokumentation.landtag-mv.de/parldok/dokument/63196/8_4362_totfunde_von_kegelrobben_an_der_kueste_suedoestlich_von_ruegen#page=5",
    evidence: "Wissenschaftliches Monitoring und erste Schutzmaßnahmen im Bereich der Fischerei sind belegt.",
    status: "partial",
    reason: "Ein Teil des Ziels wird bereits praktisch verfolgt. Ein veröffentlichter Robbenmanagementplan des Landes mit dokumentierter Beteiligung von Fischerei und Tourismus fehlt.",
    open: "Ein verabschiedeter Plan mit Monitoring, konkreten Maßnahmen und Zuständigkeiten sowie Unterlagen zur Beteiligung beider Branchen und zum Beginn der Umsetzung.",
    relatedSources: [
      ["Umweltinformationssystem MV · Monitoring von Meeressäugetieren", "https://www.uis-mv.de/Umweltthemen/Natur-und-Landschaft/"],
      ["Landesamt für Landwirtschaft, Lebensmittelsicherheit und Fischerei · Schutzmaßnahmen für Kegelrobben, Jahresbericht", "https://www.lallf.de/fileadmin/media/PDF/Veroeffentlichungen/Broschueren/LALLF_JB_2024.pdf#page=71"]
    ]
  }],
  "MV26-11-006": [{
    date: "2026-12-11",
    reviewed: "2026-12-11",
    type: "Dokumentenprüfung",
    text: "Die Stationen Schweriner Seen, Fledermäuse in Westmecklenburg und Grenzertragsstandorte in der Mecklenburgischen Seenplatte dokumentieren ihre Arbeit. Auf Usedom ist die Einrichtung einer Station vergeben.",
    sourceTitle: "BUND Mecklenburg-Vorpommern · Tätigkeiten der Natura-2000-Station Schweriner Seen",
    url: "https://www.bund-mecklenburg-vorpommern.de/snseen/",
    evidence: "Drei Stationsprojekte mit laufender Arbeit sind anhand der Fundstellen nachvollziehbar. Die Vergabebekanntmachung belegt einen weiteren Schritt an der Ostseeküste.",
    status: "partial",
    reason: "Stationen sind bereits tätig. Fünf gleichzeitig betriebene Stationen einschließlich einer aktiven Küstenstation sind anhand der geprüften Unterlagen noch nicht nachgewiesen.",
    open: "Eine aktuelle Liste von fünf aktiven Stationen und Tätigkeitsberichte sämtlicher Standorte, darunter mindestens eine Station an der Ostseeküste.",
    relatedSources: [
      ["StALU Westmecklenburg · Zwischenbericht zur Fledermausstation", "https://www.stalu-mv.de/wm/Themen/Naturschutz-und-Landschaftspflege/NATURA-2000/FFH-Managementplanung/"],
      ["Natura-2000-Station Mecklenburgische Seenplatte · Gebietsbetreuung", "https://www.natura2000-station-mse.de/"],
      ["Amt Usedom-Süd · Auftragsvergabe zur Küstenstation", "https://www.amtusedom.de/?p=11810"]
    ]
  }],
  "MV26-11-009": [{
    date: "2026-12-11",
    reviewed: "2026-12-11",
    type: "Dokumentenprüfung",
    text: "Eine von der Deutschen Bundesstiftung Umwelt geförderte Bilanz zählt im Müritz-Nationalpark rund 26.850 Hektar Kern- und Entwicklungszone zum Prozessschutz. Die unabhängige Evaluierung des Parks weist auf fortbestehende Eingriffe und Unterschiede zwischen tatsächlicher und rechtskräftiger Zonierung hin.",
    sourceTitle: "Deutsche Bundesstiftung Umwelt · Bilanzierung großflächiger Wildnisgebiete",
    url: "https://www.dbu.de/projektdatenbank/37853-01/",
    evidence: "Die Evaluation dokumentiert unter anderem das Ende der Waldbehandlung 2017. Sie weist auch darauf hin, dass die tatsächlich eingerichtete Naturdynamikzone und die rechtskräftige Zonierung auseinanderfallen.",
    status: "partial",
    reason: "Der erfasste Bestand an Prozessschutzflächen übersteigt 15.000 Hektar. Dauerhafte rechtliche Sicherung und tatsächliche natürliche Entwicklung sind in den geprüften Unterlagen für diese Zielgröße noch nicht gemeinsam belegt.",
    open: "Eine Flächenbilanz, die mindestens 15.000 Hektar konkret abgrenzt und die dauerhafte Sicherung mit dem tatsächlichen Management der jeweiligen Fläche verknüpft.",
    relatedSources: [
      ["Müritz-Nationalpark · Unabhängige Evaluierung, Kapitel zur Nutzung und Zonierung", "https://www.mueritz-nationalpark.de/fileadmin/mueritz/Wissen_Verstehen/Management/Evaluation_Mueritz_bf_NEU.pdf#page=35"],
      ["Rechtsgrundlage · Verordnung zur Festsetzung des Müritz-Nationalparks", "https://www.gesetze-im-internet.de/natpm_ritzv/DDNR514680990.html"]
    ]
  }],
  "MV26-11-024": [{
    date: "2026-12-11",
    reviewed: "2026-12-11",
    type: "Dokumentenprüfung",
    text: "Die Landesregierung berichtete im April 2026, dass auf rund 35.000 Hektar Moorfläche bereits Maßnahmen zur Wiedervernässung umgesetzt wurden. § 15 des Klimaverträglichkeitsgesetzes legt den Rahmen bis 2045 fest.",
    sourceTitle: "GABOT · Meldung mit Angaben des Landwirtschaftsministers zur Moorwiedervernässung im April 2026",
    url: "https://www.gabot.de/mehr/dossiers/torf-und-moor/news-torf-und-moor/backhaus-palu-richtlinie-des-bundes-ist-rueckenwind-fuer-mv-als-moorland-nr-1-440533.html",
    evidence: "In der veröffentlichten Meldung vom 23. April 2026 beziffert das Land die Moorflächen mit bereits umgesetzten Wiedervernässungsmaßnahmen auf rund 35.000 Hektar. Die NABU-Stiftung dokumentiert als Projektbeispiel Arbeiten am Ziemenbach. Die Flächenangabe erfasst Maßnahmen. Sie weist keine dauerhaft erreichten Wasserstände je Fläche aus.",
    status: "partial",
    reason: "Teilflächen sind bearbeitet. Die Gesamtangabe zeigt nicht für jede Fläche, ob die Entwässerung bereits dauerhaft beendet ist.",
    open: "Eine landesweite Flächenbilanz mit Wasserständen und Angaben zu bereits umgestellten und weiter entwässerten Flächen, einschließlich der Berücksichtigung von Siedlungen und Infrastruktur.",
    relatedSources: [
      ["Landesrecht M-V · Klimaverträglichkeitsgesetz", "https://www.landesrecht-mv.de/bsmv/document/jlr-NNLMV0000B5FB"],
      ["NABU-Stiftung Nationales Naturerbe · Arbeiten zur Wiedervernässung am Ziemenbach", "https://naturerbe.nabu.de/wir-ueber-uns/news/es-wird-nass"]
    ]
  }],
  "MV26-11-025-B": [{
    date: "2026-12-11",
    reviewed: "2026-12-11",
    type: "Dokumentenprüfung",
    text: "Das Klimaverträglichkeitsgesetz nennt die Umstellung auf nasse Bewirtschaftung ausdrücklich und regelt, unter welchen Bedingungen eine angepasste forstwirtschaftliche Nutzung nasser Waldmoore möglich ist.",
    sourceTitle: "Klimaverträglichkeitsgesetz M-V · § 15 zu Moorschutz und Moornutzung",
    url: "https://www.klima.mv/sites/default/files/2026-08/Klimavertr%C3%A4glichkeitsgesetz_MV.pdf",
    evidence: "Die Regeln konkretisieren unter anderem Standortbedingungen und den Schutz von Biotopen und Arten im Waldmoor. Für nasse landwirtschaftliche Nutzung gibt es daneben Förderangebote.",
    status: "partial",
    reason: "Ein Teil des rechtlichen Rahmens steht. Weitere wirksame Änderungen, die konkrete Hindernisse für die nasse landwirtschaftliche Bewirtschaftung beseitigen, sind in den geprüften Quellen nicht belegt.",
    open: "Veröffentlichte Rechtsänderungen, aus denen sich die aufgehobenen Hürden und die danach nutzbaren Bewirtschaftungsformen ergeben.",
    relatedSources: [
      ["Landesrecht M-V · Klimaverträglichkeitsgesetz", "https://www.landesrecht-mv.de/bsmv/document/jlr-NNLMV0000B5FB"],
      ["Landwirtschaftliche Rentenbank · Bundesförderung für Moorwiedervernässung und nasse Nutzung", "https://www.landwirtschaftliche-rentenbank.de/zuschussprogramme/ank-palu/"]
    ]
  }],
  "MV26-11-043": [{
    date: "2026-12-11",
    reviewed: "2026-12-11",
    type: "Dokumentenprüfung",
    text: "Das Klimaverträglichkeitsgesetz verlangt einen nach Sektoren gegliederten Klimaschutzplan. Es sieht einen vorläufigen Plan für 2026 und seine Weiterentwicklung bis Ende 2028 vor.",
    sourceTitle: "Klimaverträglichkeitsgesetz M-V · §§ 4 und 5 zu Sektorzielen und Klimaschutzplan",
    url: "https://www.klima.mv/sites/default/files/2026-08/Klimavertr%C3%A4glichkeitsgesetz_MV.pdf",
    evidence: "Das Gesetz benennt Sektoren und Zwischenziele. Das Klimaportal beschreibt den Klimaschutzplan als in Planung.",
    status: "active",
    reason: "Auftrag, Ziele und Vorbereitung sind dokumentiert. Ein beschlossener und dem Landtag zugeleiteter Maßnahmenplan mit den zugesagten Inhalten war in den geprüften Quellen nicht auffindbar.",
    open: "Der verbindliche Plan mit konkreten Maßnahmen und überprüfbaren Zwischenzielen für die einzelnen Sektoren, belegt durch Beschluss und Zuleitung.",
    relatedSources: [
      ["Landesrecht M-V · Klimaverträglichkeitsgesetz", "https://www.landesrecht-mv.de/bsmv/document/jlr-NNLMV0000B5FB"],
      ["Klimaportal des Landes · Klimaanpassungsstrategie und Vorbereitungsstand", "https://klima.mv/seite/gemeinsame-massnahmen-fuer-eine-klimaresiliente-zukunft"]
    ]
  }],
  "MV26-11-049": [{
    date: "2026-12-11",
    reviewed: "2026-12-11",
    type: "Quellenprüfung",
    text: "Die Zusage gilt für Kabinettsvorlagen ab 2027. Die Klimaanpassungsstrategie beschreibt einen ausgearbeiteten Nachhaltigkeitscheck als kurzfristig geplante Maßnahme.",
    sourceTitle: "Landesregierung · Klimaanpassungsstrategie, Handlungsfeld Bildung und Forschung",
    url: "https://land-mv.de/sites/default/files/2026-10/Klimaanpassungstrategie_MV_26_0.pdf#page=87",
    evidence: "Ein Instrument zur Nachhaltigkeitsprüfung ist dokumentiert. Die Fundstelle weist keinen verpflichtenden Klimacheck für jede Kabinettsvorlage nach.",
    status: "noEvidence",
    reason: "Vor Beginn des Bezugsjahrs ist in den geprüften Quellen keine flächendeckende Einführung des zugesagten Verfahrens belegt.",
    open: "Eine verbindliche Regel oder Vorlage für den Klimacheck und ab 2027 eine vollständige Übersicht, aus der die Prüfung jeder Kabinettsvorlage hervorgeht.",
    relatedSources: [
      ["Landesrecht M-V · Klimaverträglichkeitsgesetz", "https://www.landesrecht-mv.de/bsmv/document/jlr-NNLMV0000B5FB"]
    ]
  }],
  "MV26-11-050": [{
    date: "2026-12-11",
    reviewed: "2026-12-11",
    type: "Dokumentenprüfung",
    text: "Das Klimaverträglichkeitsgesetz setzt das Ziel der bilanziellen Netto-Treibhausgasneutralität der Landesverwaltung bis 2030. Es verlangt einen Maßnahmenkatalog und zweijährliche Emissionsbilanzen.",
    sourceTitle: "Klimaverträglichkeitsgesetz M-V · §§ 19 bis 21 zur klimaneutralen Landesverwaltung",
    url: "https://www.klima.mv/sites/default/files/2026-08/Klimavertr%C3%A4glichkeitsgesetz_MV.pdf",
    evidence: "Die rechtlichen Grundlagen für Umsetzung, Bilanzierung und den Umgang mit verbleibenden Emissionen sind in Kraft. Das Klimaportal beschreibt den Aktionsplan als in Vorbereitung.",
    status: "active",
    reason: "Die Vorbereitung ist dokumentiert. Der erreichte Stand der Emissionen lässt sich erst anhand der Bilanz für das Zieljahr vollständig bewerten.",
    open: "Eine nachvollziehbare Treibhausgasbilanz für 2030 mit erfassten Einrichtungen und Emissionen, Berechnungsmethode, verbleibenden Emissionen und ihrem Ausgleich.",
    relatedSources: [
      ["Landesrecht M-V · Klimaverträglichkeitsgesetz", "https://www.landesrecht-mv.de/bsmv/document/jlr-NNLMV0000B5FB"],
      ["Klimaportal des Landes · Klimaanpassungsstrategie und Vorbereitungsstand", "https://klima.mv/seite/gemeinsame-massnahmen-fuer-eine-klimaresiliente-zukunft"]
    ]
  }],
  "MV26-11-051": [{
    date: "2026-12-11",
    reviewed: "2026-12-11",
    type: "Dokumentenprüfung",
    text: "Das Klimaverträglichkeitsgesetz verlangt einen Umsetzungsplan mit Zwischenzielen und finanzieller Bewertung. Bei der Planung von Neubauten und Grundsanierungen sieht es einen CO₂-Schattenpreis vor.",
    sourceTitle: "Klimaverträglichkeitsgesetz M-V · § 20 zum Umsetzungsplan",
    url: "https://www.klima.mv/sites/default/files/2026-08/Klimavertr%C3%A4glichkeitsgesetz_MV.pdf",
    evidence: "Der Energiebericht für die Landesliegenschaften liefert Bestandsdaten. Die Vorbereitung eines Aktionsplans für die Landesverwaltung ist dokumentiert.",
    status: "active",
    reason: "Planungsauftrag und Bestandsgrundlage sind belegt. Ein veröffentlichter Investitions- und Sanierungsplan für die Landesgebäude ist in den geprüften Quellen noch nicht nachweisbar.",
    open: "Ein beschlossener Umsetzungsplan mit konkreten Investitions- und Sanierungsmaßnahmen für Landesliegenschaften, Prioritäten, Zeitplan und Finanzierung.",
    relatedSources: [
      ["Klimaportal des Landes · Klimaanpassungsstrategie und Vorbereitungsstand", "https://klima.mv/seite/gemeinsame-massnahmen-fuer-eine-klimaresiliente-zukunft"],
      ["Staatliche Bau- und Liegenschaftsverwaltung · Energiebericht 2021 für Landesliegenschaften", "https://cdn.sbl-mv.de/bbl-mv/media/download/2022.05.03/1651583826861624.pdf?d=sbl-mv_-_Energiebericht_2021.pdf&dc=1651583828#page=5"]
    ]
  }],
  "MV26-11-065": [{
    date: "2026-12-11",
    reviewed: "2026-12-11",
    type: "Quellenprüfung",
    text: "Das Land arbeitet mit Bund und Küstenländern an der Umsetzung der europäischen Meeresstrategie und beteiligt sich am Ostseeschutz im Rahmen von HELCOM.",
    sourceTitle: "Landesregierung · Meeresumweltschutz und Länderzusammenarbeit",
    url: "https://www.land-mv.de/seite/meeresumweltschutz",
    evidence: "Bestehende Programme und das Meeresmonitoring liefern eine fachliche Grundlage für Maßnahmen in der Ostsee.",
    status: "noEvidence",
    reason: "Für den zugesagten eigenen Aktionsplan Ostseeschutz 2030 des Landes liegt in den geprüften Quellen kein eigener Entwurf oder Beschluss vor.",
    open: "Ein veröffentlichter Landesaktionsplan mit Zielen für Arten und Lebensräume und konkreten Maßnahmen, die Mecklenburg-Vorpommern umsetzt."
  }],
  "MV26-11-066": [{
    date: "2026-12-11",
    reviewed: "2026-12-11",
    type: "Quellenprüfung",
    text: "Das Land veröffentlicht Landschaftsplanungen im Landschaftsplanverzeichnis. Das Landesraumentwicklungsprogramm umfasst auch das Küstenmeer.",
    sourceTitle: "Landesamt für Umwelt, Naturschutz und Geologie · Landschaftsplanverzeichnis",
    url: "https://www.lung.mv-regierung.de/fachinformationen/natur-und-landschaft/landschaftsplanung/landschaftsplanverzeichnis/",
    evidence: "Planungsinstrumente und räumliche Vorgaben für die Küste sind dokumentiert. Das Landesraumentwicklungsprogramm regelt die Raumordnung.",
    status: "noEvidence",
    reason: "Eine umfassende neue Landschaftsplanung für das gesamte Küstenmeer ist unter den geprüften Planunterlagen noch nicht belegt.",
    open: "Eine veröffentlichte Landschaftsplanung mit Karten und Texten für das gesamte Küstenmeer, die Gebiete, Nutzungen und Schutzbelange ausweist.",
    relatedSources: [
      ["Landesregierung · Landesraumentwicklungsprogramm einschließlich Küstenmeer", "https://land-mv.de/landesregierung/WM/lep"]
    ]
  }],
  "MV26-11-067": [{
    date: "2026-12-11",
    reviewed: "2026-12-11",
    type: "Quellenprüfung",
    text: "Die Verordnung zum Nationalpark Vorpommersche Boddenlandschaft nennt Kernzonen mit Wasserflächen. Der Evaluierungsbericht dokumentiert bestehende Nutzungen auch innerhalb des Nationalparks.",
    sourceTitle: "Rechtsgrundlage · Schutzzonen im Nationalpark Vorpommersche Boddenlandschaft",
    url: "https://www.gesetze-im-internet.de/natpvorpblv/__4.html",
    evidence: "Schutzgebiete und Zonengrenzen sind für den Nationalpark beschrieben. Aus einer Kernzone allein lässt sich kein verlässlicher Anteil von Flächen ohne Nutzung für das gesamte Küstenmeer ableiten.",
    status: "noEvidence",
    reason: "Neue, rechtswirksame Ausweisungen als Null-Nutzungszonen und eine Bilanz zum Zehn-Prozent-Ziel sind in den geprüften Unterlagen nicht belegt.",
    open: "Wirksame Ausweisungen, Karten der Zonen und eine Flächenberechnung anhand des gesamten Küstenmeers, die mindestens zehn Prozent nachweist.",
    relatedSources: [
      ["Nationalpark Vorpommersche Boddenlandschaft · Evaluierung zu bestehenden Nutzungen", "https://www.nationalpark-vorpommersche-boddenlandschaft.de/fileadmin/boddenlandschaften/Inhaltsseiten/service/Downloads/Evaluation_Vorpommersche_Boddenlandschaft_bf.pdf#page=43"]
    ]
  }],
  "MV26-11-068": [{
    date: "2026-12-11",
    reviewed: "2026-12-11",
    type: "Dokumentenprüfung",
    text: "Das Landesprojekt „MV SEAGRASS for climate“ erfasst Seegraswiesen und entwickelt Wiederansiedlung und Monitoring an der Ostseeküste. Für den Greifswalder Bodden untersucht ein weiteres Projekt geeignete Renaturierungsmaßnahmen.",
    sourceTitle: "Zukunft – Umwelt – Gesellschaft · Landesprojekt zur Wiederansiedlung von Seegraswiesen",
    url: "https://www.z-u-g.org/ank-meere-und-kuesten/foerderaufruf/projekte/mv-seagrass-for-climate/",
    evidence: "Die Projekte dokumentieren fachliche Vorarbeiten und praktische Ansätze für einzelne Lebensräume und Gebiete.",
    status: "active",
    reason: "Erste Grundlagen für Wiederherstellungsmaßnahmen sind belegt. Ein zusammenhängendes Konzept nach der EU-Verordnung für das gesamte Küstenmeer war in den geprüften Quellen nicht auffindbar.",
    open: "Ein veröffentlichtes Landeskonzept, das Maßnahmen und Standorte für das gesamte Küstenmeer benennt und sie den Vorgaben der EU-Verordnung zuordnet.",
    relatedSources: [
      ["Deutsche Bundesstiftung Umwelt · Wiederherstellung des Greifswalder Boddens", "https://www.dbu.de/projektdatenbank/41150-01/"],
      ["Bundesumweltministerium · EU-Verordnung zur Wiederherstellung der Natur", "https://www.bundesumweltministerium.de/themen/naturschutz/wiederherstellung-von-oekosystemen/fragen-und-antworten-zur-eu-verordnung-zur-wiederherstellung-der-natur"]
    ]
  }],
  "MV26-11-070": [{
    date: "2026-12-11",
    reviewed: "2026-12-11",
    type: "Dokumentenprüfung",
    text: "Das Landesamt veröffentlicht Gefahrenkarten für Küste und Binnengewässer. Für Ostzingst hat das Land den baulichen Abschluss des Komplexvorhabens aus Sturmhochwasserschutz und Renaturierung im Dezember 2026 gemeldet.",
    sourceTitle: "Landesamt für Umwelt, Naturschutz und Geologie · Hochwassergefahren- und Hochwasserrisikokarten",
    url: "https://www.lung.mv-regierung.de/fachinformationen/wasser/hochwasserrisikomanagementrichtlinie/hochwassergefahren-und-hochwasserrisikokarten/",
    evidence: "Die Karten modellieren Hochwasserszenarien. Das Beispiel Ostzingst belegt ausgeführte Schutzmaßnahmen für einen Küstenabschnitt.",
    status: "active",
    reason: "Gefahrenkartierung und regionale Schutzmaßnahmen sind belegt. Die Unterlagen weisen den HW200-Standard für alle zusammenhängend bebauten Gebiete an Küste und Flüssen noch nicht nach.",
    open: "Ein gebietsbezogener Abgleich der gefährdeten Siedlungen mit den fertiggestellten Schutzanlagen und ihrem nachgewiesenen Schutzstandard für ein 200-jährliches Hochwasser.",
    relatedSources: [
      ["Landesregierung · Abschluss des Küstenschutz- und Renaturierungsvorhabens auf Ostzingst", "https://www.land-mv.de/aktuelles/presse/pressemitteilung/55-millionen-euro-fuer-mehr-sicherheit-und-natur"]
    ]
  }],
  "MV26-12-014": [{
    date: "2026-12-11",
    reviewed: "2026-12-11",
    type: "Dokumentenprüfung",
    text: "Das Innenministerium dokumentiert die Vereidigung von 207 Anwärterinnen und Anwärtern der Landespolizei im November 2026.",
    sourceTitle: "Innenministerium · Vereidigung des Polizeinachwuchses am 20. November 2026",
    url: "https://land-mv.de/aktuelles/presse/pressemitteilung/innenminister-christian-pegel-die-polizei-ist-das-fundament",
    evidence: "Die Einstellungen in den Vorbereitungsdienst belegen Nachwuchsgewinnung. Der Landesrechnungshof hat in einer früheren Erhebung Sollstellen und besetzte Stellen getrennt ausgewiesen.",
    status: "active",
    reason: "Nachwuchs wird eingestellt. Die Vereidigung erlaubt keine Aussage darüber, wie viele der rund 6.200 Stellen tatsächlich besetzt sind.",
    open: "Eine aktuelle amtliche Personalübersicht und bis 2031 der Nachweis von rund 6.200 besetzten Stellen. Planstellen, Ausschreibungen und Ausbildungsjahrgänge sind dabei getrennt auszuweisen.",
    relatedSources: [
      ["Landesrechnungshof · Landesfinanzbericht 2024 zur Stellenbesetzung", "https://www.dokumentation.landtag-mv.de/parldok/dokument/61122/jahresbericht_2024_teil_1_landesfinanzbericht_2024.pdf#page=39"]
    ]
  }],
  "MV26-12-015": [{
    date: "2026-12-11",
    reviewed: "2026-12-11",
    type: "Quellenprüfung",
    text: "Das Landeskriminalamt veröffentlicht ein Leitbild für seinen eigenen Aufgabenbereich.",
    sourceTitle: "Landeskriminalamt Mecklenburg-Vorpommern · Bestehendes Leitbild",
    url: "https://www.polizei.mvnet.de/Polizei/LKA/Leitbild/",
    evidence: "Für einen Teil der Landespolizei ist damit ein veröffentlichtes Leitbild vorhanden.",
    status: "noEvidence",
    reason: "Ein gemeinsames Leitbild für die gesamte Landespolizei und ein dokumentierter Dialog mit ihren Beschäftigten sind in den geprüften Quellen noch nicht belegt.",
    open: "Ein veröffentlichtes Leitbild für die gesamte Landespolizei und eine Dokumentation, wie die Beschäftigten an seiner Erarbeitung beteiligt waren."
  }],
  "MV26-12-019-B": [{
    date: "2026-12-11",
    reviewed: "2026-12-11",
    type: "Dokumentenprüfung",
    text: "Der MV-Plan sieht 95 Millionen Euro für sieben neue Polizeidienststellen vor. Für Ueckermünde und Friedland wurden im September 2026 Spatenstiche gemeldet.",
    sourceTitle: "Staatskanzlei · Stand des MV-Plans vom 1. Dezember 2026",
    url: "https://www.land-mv.de/aktuelles/presse/pressemitteilung/mv-plan-2035-rund-30-prozent-der-mittel-bereits-bewilligt",
    evidence: "Die Staatskanzlei nennt alle sieben Standorte und dokumentiert Planungen, Ausschreibungen oder bauvorbereitende Maßnahmen. An zwei Standorten ist der symbolische Baustart öffentlich belegt.",
    status: "active",
    reason: "Das Bauprogramm ist konkret finanziell unterlegt und angelaufen. Sieben fertiggestellte und abgenommene Revierneubauten sind noch nicht belegt.",
    open: "Fortschritts- und Abnahmeberichte für alle sieben Standorte mit Bestätigung, dass die neuen Gebäude nutzbar sind.",
    relatedSources: [
      ["NDR · Spatenstiche in Ueckermünde und Friedland", "https://www.tagesschau.de/inland/regional/mecklenburgvorpommern/spatenstich-fuer-polizeireviere-in-ueckermuende-und-friedland%2Cmvregioneubrandenburg-5014.html"]
    ]
  }],
  "MV26-12-027": [{
    date: "2026-12-11",
    reviewed: "2026-12-11",
    type: "Dokumentenprüfung",
    text: "Das Land hat die Objektplanung für die Grund- und Schadstoffsanierung des Lehrgebäudes 2 der Fachhochschule in Güstrow vergeben. Der Vertrag wurde am 11. November 2026 geschlossen.",
    sourceTitle: "Bekanntmachungsservice des Bundes · Vergabe der Objektplanung zur Grundsanierung",
    url: "https://oeffentlichevergabe.de/ui/de/search/details?noticeId=27bd312c-3ab2-45d8-9880-0e4e11912b3f&noticeVersion=01",
    evidence: "Die am 1. Dezember 2026 veröffentlichte Vergabebekanntmachung belegt den Planungsauftrag und beschreibt drei vorgesehene Bauabschnitte.",
    status: "active",
    reason: "Die Sanierung wird vorbereitet. Projektbezogene Finanzierungsunterlagen zum MV-Plan und Abnahmen fertiggestellter Arbeiten sind in den geprüften Quellen noch nicht belegt.",
    open: "Ein Finanzierungsnachweis, der die Sanierung dem MV-Plan zuordnet, sowie Abnahmeunterlagen zu den fertiggestellten Bauabschnitten.",
    relatedSources: [
      ["Vergabekarte · Lesefassung der Zuschlagsbekanntmachung vom 1. Dezember 2026", "https://vergabekarte.de/vergabe/objektplanung-fuer-gebaeude-und-innenraeume-gem-teil-3-27bd312c-3ab2-45d8-9880-0e4e11912b3f"]
    ]
  }],
  "MV26-12-032": [{
    date: "2026-12-11",
    reviewed: "2026-12-11",
    type: "Dokumentenprüfung",
    text: "Die Polizeilaufbahnverordnung regelt den Zugang für besondere Fachverwendungen. Das Landeskriminalamt beschreibt den Einstieg mit einem Informatikabschluss als Anwendungsbeispiel.",
    sourceTitle: "Polizeilaufbahnverordnung M-V · Befähigung und Zugang zu besonderen Fachverwendungen",
    url: "https://www.landesrecht.online/MV/PolLaufbVO/6",
    evidence: "Für einzelne Fachverwendungen besteht bereits ein geregelter Zugang zum Polizeivollzugsdienst. Die Änderungsverordnung wurde 2026 veröffentlicht und berichtigt.",
    status: "partial",
    reason: "Ein vorhandener Zugangsweg ist belegt. Welche darüber hinausgehenden spezialisierten Laufbahnen neu eingeführt und tatsächlich genutzt werden, bleibt offen.",
    open: "Wirksame Regelungen, die die neuen Spezialisierungen benennen, sowie passende Ausschreibungen und Nachweise über Stellenbesetzungen.",
    relatedSources: [
      ["Landeskriminalamt · Einstieg für Informatikerinnen und Informatiker", "https://karriere-in-mv.de/files/stelle/4580/flyer-lka-it-berufe.pdf#page=1"],
      ["Gesetz- und Verordnungsblatt M-V · Berichtigung der Laufbahnverordnung", "https://land-mv.de/sites/default/files/2026-11/GVOBl.%20Nr.%2031%20v.%206.11.2026.pdf#page=41"]
    ]
  }],
  "MV26-12-036": [{
    date: "2026-12-11",
    reviewed: "2026-12-11",
    type: "Dokumentenprüfung",
    text: "Die Landespolizei veröffentlicht laufende Digitalisierungsprojekte. Der Landesrechnungshof dokumentiert die Projektarbeit für ein neues Vorgangsbearbeitungssystem.",
    sourceTitle: "Landespolizei Mecklenburg-Vorpommern · Digitalisierungsprojekte",
    url: "https://www.polizei.mvnet.de/Polizei/LPBK-MV/Digitalisierung/",
    evidence: "Konkrete IT-Projekte und organisatorische Zuständigkeiten sind belegt. Die Landesregierung hat außerdem eine allgemeine Rahmenstrategie für Digitalisierung und IT veröffentlicht.",
    status: "active",
    reason: "Einzelprojekte werden umgesetzt. Eine abgestimmte Gesamtstrategie für die IT-Infrastruktur der Landespolizei mit einem nachvollziehbaren Umsetzungsstand ist noch nicht belegt.",
    open: "Eine verabschiedete Polizeistrategie mit priorisierten Maßnahmen und Verantwortlichkeiten sowie Projekt- oder Betriebsberichte zu den darin vorgesehenen Schritten.",
    relatedSources: [
      ["Landesrechnungshof · Projekt zur Vorgangsbearbeitung, Landesfinanzbericht 2026", "https://www.dokumentation.landtag-mv.de/parldok/dokument/70775#page=114"],
      ["Landesregierung · Rahmenstrategie Digitalisierung und IT", "https://land-mv.de/sites/default/files/2026-08/Rahmenstrategie.pdf#page=22"]
    ]
  }],
  "MV26-12-048": [{
    date: "2026-12-11",
    reviewed: "2026-12-11",
    type: "Quellenprüfung",
    text: "Die Staatsanwaltschaft Rostock nennt Dezernate für häusliche Gewalt und Straftaten gegen die sexuelle Selbstbestimmung. Die SPD-Landtagsfraktion kündigte Ende November Schwerpunktabteilungen an.",
    sourceTitle: "Staatsanwaltschaft Rostock · Aufgaben und bestehende Geschäftsverteilung",
    url: "https://www.mv-justiz.de/gerichte-und-staatsanwaltschaften/staatsanwaltschaften/staatsanwaltschaft-rostock/Die-Staatsanwaltschaft/Zust%C3%A4ndigkeit/",
    evidence: "Die vorhandene fachliche Spezialisierung in Dezernaten ist dokumentiert. Die Ankündigung belegt einen politischen Auftrag.",
    status: "noEvidence",
    reason: "Die Einrichtung und Arbeitsaufnahme der zugesagten Schwerpunktabteilungen ist anhand der geprüften Quellen noch nicht belegt.",
    open: "Einrichtungsentscheidungen oder Geschäftsverteilungspläne mit Aufgaben der neuen Abteilungen sowie Personal- oder Tätigkeitsnachweise zur Arbeitsaufnahme.",
    relatedSources: [
      ["SPD-Landtagsfraktion · Ankündigung der Schwerpunktabteilungen", "https://www.spd-fraktion-mv.de/aktuelles/pressemitteilungen/gewalt-gegen-frauen-spd-fraktion-will-schutz-und-hilfe-im-land-verbessern"]
    ]
  }],
  "MV26-12-049-A": [{
    date: "2026-12-11",
    reviewed: "2026-12-11",
    type: "Quellenprüfung",
    text: "Im Bund-Länder-Verbund wurde eine souveräne Analyseplattform beraten. Für Mecklenburg-Vorpommern ist die politische Entscheidung für eine europäische Alternative dokumentiert.",
    sourceTitle: "NDR und tagesschau.de · Stand der Bund-Länder-Suche nach einer Alternative",
    url: "https://www.tagesschau.de/investigativ/ndr/palantir-polizei-daten-software-100.html",
    evidence: "Die Quellen beschreiben Debatten zu möglichen Lösungen und den politischen Verzicht auf Palantir im Land.",
    status: "noEvidence",
    reason: "Auswahl und betriebliche Freigabe einer konkreten Lösung für die Landespolizei sind ebenso offen wie ihre dokumentierte rechtliche Bewertung.",
    open: "Eine öffentliche Bestätigung, welche europäische Lösung ausgewählt und in Betrieb genommen wurde, sowie eine veröffentlichte rechtliche und datenschutzrechtliche Bewertung.",
    relatedSources: [
      ["netzpolitik.org · Einordnung der Vereinbarung für Mecklenburg-Vorpommern", "https://netzpolitik.org/2026/analyse-des-koalitionsvertrages-automatisierte-datenanalyse-kommt-auch-in-mecklenburg-vorpommern/"]
    ]
  }],
  "MV26-12-053": [{
    date: "2026-12-11",
    reviewed: "2026-12-11",
    type: "Dokumentenprüfung",
    text: "Die Landesstrategie dokumentiert den bestehenden Erlass zum Schutz vor häuslicher Gewalt vom 5. April 2022. Das Innenministerium hat die neuen gesetzlichen Vorgaben 2026 auf einer Fachtagung vorgestellt.",
    sourceTitle: "Landesregierung · Bestehender Erlass im Handlungsfeld Intervention",
    url: "https://land-mv.de/sites/default/files/2026-10/2026%20JM_Landesstrategie%20zur%20Umsetzung%20der%20Istanbul-Konvention-1.pdf#page=37",
    evidence: "Der bisherige Erlass und die Einführung neuer Regeln im Sicherheits- und Ordnungsgesetz sind dokumentiert.",
    status: "active",
    reason: "Die neue Rechtsgrundlage wird vermittelt. Eine wirksame Fortschreibung des Erlasses und eine Kontrolle seiner Anwendung sind noch nicht belegt.",
    open: "Ein datierter, wirksam fortgeschriebener Erlass mit Bezug zur SOG-Novelle und ein Prüf- oder Tätigkeitsbericht über seine Anwendung.",
    relatedSources: [
      ["Innenministerium · Fachtagung zum neuen Sicherheits- und Ordnungsgesetz", "https://mecklenburg-vorpommern.de/aktuelles/presse/pressemitteilung/fachtagung-guestrow-zum-neuen-sog-moderne-befugnisse-fuer-polizei"]
    ]
  }],
  "MV26-12-054": [{
    date: "2026-12-11",
    reviewed: "2026-12-11",
    type: "Dokumentenprüfung",
    text: "Die SOG-Novelle schafft in § 52e eine Rechtsgrundlage für Fallkonferenzen. Die Landesstrategie dokumentiert, dass solche Konferenzen in Hochrisikofällen bereits stattfinden können und verbindliche Strukturen weiter auszubauen sind.",
    sourceTitle: "Gesetz- und Verordnungsblatt M-V · § 52e SOG zu Fallkonferenzen",
    url: "https://land-mv.de/sites/default/files/2026-05/GVOBl.%20Nr.%2015%20v.%2029.5.2026.pdf#page=7",
    evidence: "Die behördenübergreifende Zusammenarbeit für solche Fälle ist rechtlich geregelt. Das Land hat Lücken bei verlässlichen Vereinbarungen beschrieben.",
    status: "partial",
    reason: "Der rechtliche Rahmen steht. Verbindliche regionale Vereinbarungen und die regelmäßige Nutzung solcher Strukturen sind noch nicht ausreichend nachgewiesen.",
    open: "Vereinbarungen mit Zuständigkeiten und Kooperationsformen sowie anonymisierte Berichte, die den Einsatz dieser Strukturen in Hochrisikofällen belegen.",
    relatedSources: [
      ["Landesregierung · Stand des Hochrisikomanagements", "https://land-mv.de/sites/default/files/2026-10/2026%20JM_Landesstrategie%20zur%20Umsetzung%20der%20Istanbul-Konvention-1.pdf#page=38"]
    ]
  }],
  "MV26-12-058": [{
    date: "2026-12-11",
    reviewed: "2026-12-11",
    type: "Dokumentenprüfung",
    text: "Seit Juni 2026 liegt eine ressortübergreifende Landesstrategie zur Istanbul-Konvention vor. Sie bündelt Maßnahmen gegen häusliche und geschlechtsspezifische Gewalt.",
    sourceTitle: "Landesregierung · Gewaltschutzmaßnahmen und Zusammenarbeit der Ressorts",
    url: "https://land-mv.de/sites/default/files/2026-10/2026%20JM_Landesstrategie%20zur%20Umsetzung%20der%20Istanbul-Konvention-1.pdf#page=18",
    evidence: "Die Strategie benennt Maßnahmen und federführende Stellen sowie Wege zur Zusammenarbeit von Behörden, Fachpraxis und Zivilgesellschaft.",
    status: "partial",
    reason: "Für häusliche und geschlechtsspezifische Gewalt besteht eine gemeinsame Strategie. Die im Kapitel zur öffentlichen Sicherheit angekündigte breitere Gewaltschutzstrategie ist noch nicht belegt.",
    open: "Eine veröffentlichte ressortübergreifende Strategie für den zugesagten breiteren Gewaltschutz, die konkrete Präventionsmaßnahmen, Zuständigkeiten und Zusammenarbeit nachvollziehbar regelt.",
    relatedSources: [
      ["Landesregierung · Ziele und Reichweite der Istanbul-Strategie", "https://land-mv.de/sites/default/files/2026-10/2026%20JM_Landesstrategie%20zur%20Umsetzung%20der%20Istanbul-Konvention-1.pdf#page=13"]
    ]
  }],
  "MV26-12-069": [{
    date: "2026-12-11",
    reviewed: "2026-12-11",
    type: "Quellenprüfung",
    text: "Die Landespolizei dokumentiert die frühere deutsch-polnische Sicherheitskonferenz „Danziger Gespräche“.",
    sourceTitle: "Landespolizei · Geschichte und Zusammenarbeit bei den Danziger Gesprächen",
    url: "https://www.polizei.mvnet.de/Zusammenarbeit/DanzigerG/",
    evidence: "Für gemeinsame Sicherheitskonferenzen gibt es ein erprobtes Vorgängerformat.",
    status: "noEvidence",
    reason: "Ein durchgeführter Termin der neuen „Baltic Sea Talks“ und ein vereinbarter jährlicher Wechsel mit Polen sind noch nicht belegt.",
    open: "Ein gemeinsames Programm und ein Durchführungsbericht zur ersten Ausgabe. Aufeinanderfolgende Berichte aus Mecklenburg-Vorpommern und Polen sollen den jährlichen Wechsel belegen."
  }],
  "MV26-12-071-A": [{
    date: "2026-12-11",
    reviewed: "2026-12-11",
    type: "Quellenprüfung",
    text: "Die Kostenverordnung des Innenministeriums ist im Verkündungsverzeichnis aufgeführt. Eine Landtagsantwort nennt eine Kostenverordnung in der Liste geplanter Rechtsvorschriften für 2026.",
    sourceTitle: "Justizministerium · Verkündungsverzeichnis zur Kostenverordnung des Innenministeriums",
    url: "https://land-mv.de/sites/default/files/2026-10/1-System%20%C3%9Cbersicht%20Stand%2030_2026_0.pdf#page=56",
    evidence: "Die Quellen zeigen den bisherigen Rechtsrahmen und einen geplanten Regelungsvorgang. Sie belegen keine wirksame Anpassung für gemeinwohlorientierte Veranstaltungen.",
    status: "noEvidence",
    reason: "Eine veröffentlichte Verordnungsänderung mit dem zugesagten Inhalt ist in den geprüften Verkündungen nicht belegt.",
    open: "Ein in Kraft getretener Wortlaut, aus dem hervorgeht, wie Gemeinwohl und gestiegene Sicherheitsanforderungen bei der Kostenregelung berücksichtigt werden.",
    relatedSources: [
      ["Landtag · Geplante Rechtsvorschriften für 2026, Drucksache 8/5477", "https://www.dokumentation.landtag-mv.de/parldok/dokument/68103/8_5477_geplante_rechtsvorschriften_im_jahr_2026#page=6"]
    ]
  }],
  "MV26-12-075": [{
    date: "2026-12-11",
    reviewed: "2026-12-11",
    type: "Dokumentenprüfung",
    text: "Im MV-Plan sind 45 Millionen Euro für größere Feuerwehrgerätehäuser vorgesehen. Zum Programmstart im September 2026 waren 38 Projekte benannt. Für den Ersatzneubau in Rostock-Groß Klein sind fünf Millionen Euro Gebäudeförderung dokumentiert.",
    sourceTitle: "Rügenbote · 45 Millionen Euro für 38 Feuerwehrprojekte im MV-Plan 2035",
    url: "https://www.ruegen-und-mee-h-r.com/weitere-38-geraetehaeuser-landesregierung-staerkt-feuerwehren-in-mv/",
    evidence: "Der Bericht nennt den Programmrahmen und die Zahl der Projekte. Die kommunale Projektmeldung dokumentiert einen konkreten Förderbescheid. Die fünf Millionen Euro für Groß Klein sind dem Gebäudebau zugeordnet. Die Quellen weisen keine gesonderten Auszahlungen für die Löschwasserversorgung aus.",
    status: "partial",
    reason: "Ein Teil der Finanzierungszusage ist belegt. Für die eigenen fünf Millionen Euro zur Löschwasserversorgung fehlt ein getrennt nachvollziehbarer Nachweis.",
    open: "Getrennte Haushalts-, Bewilligungs- und Auszahlungsdaten zu 45 Millionen Euro für Gebäude und fünf Millionen Euro für Löschwasser sowie fertiggestellte Projekte.",
    relatedSources: [
      ["Kommunale Objektbewirtschaftung Rostock · Förderung für das Gerätehaus Groß Klein", "https://www.koe-rostock.de/artikel/5-millionen-euro-den-ersatzneubau-ffw-gross-klein-530"]
    ]
  }],
  "MV26-12-076": [{
    date: "2026-12-11",
    reviewed: "2026-12-11",
    type: "Dokumentenprüfung",
    text: "Die Landesrahmenverträge für LF 10 und HLF 10 belegen die laufende zentrale Beschaffung. Für LF 20 und HLF 20 hat das Land weitere dreijährige Rahmenvereinbarungen ausgeschrieben.",
    sourceTitle: "Landesamt für zentrale Aufgaben und Technik · Ausschreibung der Rahmenvereinbarungen für LF 20 und HLF 20",
    url: "https://www.brand-kats-mv.de/Brandschutz/Zentralausschreibung/Information-LF-20-M-V-und-HLF-20-M-V/",
    evidence: "Für die bestehenden Rahmenverträge sind Abrufe und erste Lieferungen seit November 2025 belegt. Für die neu ausgeschriebenen Rahmenvereinbarungen weist das Landesamt noch keine bezuschlagten Anbieter oder abrufbaren Fahrzeuge aus.",
    status: "active",
    reason: "Die zentrale Beschaffung ist im Bestand belegt. Die Ausschreibung zeigt einen konkreten Schritt zu den im Koalitionsvertrag angekündigten künftigen Rahmenverträgen.",
    open: "Ein wirksamer Anschluss- oder weiterer Landesrahmenvertrag für die vorgesehenen Stellen sowie dokumentierte Abrufe und Lieferungen aus diesem Vertrag.",
    relatedSources: [
      ["Landesamt · Bestehende Rahmenvereinbarungen für LF 10 und HLF 10", "https://www.brand-kats-mv.de/Brandschutz/Zentralausschreibung/Informationen-LF-10-und-HLF-10/"],
      ["Landesamt · Erste Fahrzeugübergaben im November 2025", "https://www.brand-kats-mv.de/Service/Meldungen/?id=216779&processor=processor.sa.pressemitteilung"],
      ["Koalitionsvertrag · Künftige Landesrahmenverträge, Absatz 561", "https://uv-mv.de/wp-content/uploads/2026/11/Koalitionsvertrag_2026-2031.pdf#page=95"]
    ]
  }],
  "MV26-12-084": [{
    date: "2026-12-11",
    reviewed: "2026-12-11",
    type: "Dokumentenprüfung",
    text: "Der Landtag hat im Oktober eine Enquete-Kommission zur Krisenvorsorge und zum Bevölkerungsschutz eingesetzt. Die Klimaanpassungsstrategie enthält bereits ein Handlungsfeld zum Bevölkerungsschutz.",
    sourceTitle: "Landtag · Einsetzung der Enquete-Kommission, Plenarprotokoll vom 20. Oktober 2026",
    url: "https://www.dokumentation.landtag-mv.de/parldok/dokument/72331#page=23",
    evidence: "Der parlamentarische Arbeitsauftrag und die sektoralen Vorarbeiten sind belegt. Der Koalitionsvertrag sieht vor, Erkenntnisse der Kommission in das Zukunftspapier einzubeziehen.",
    status: "active",
    reason: "Die Vorbereitung ist angelaufen. Ein landesweit verbindliches Zukunftspapier mit den zugesagten Risikobereichen liegt in den geprüften Quellen noch nicht vor.",
    open: "Ein verbindlich beschlossenes Papier, das ökologische, gesellschaftliche, wirtschaftliche und sicherheitspolitische Risiken in konkrete Aufgaben, Zuständigkeiten und Maßnahmen übersetzt.",
    relatedSources: [
      ["Landesregierung · Klimaanpassungsstrategie, Handlungsfeld Bevölkerungsschutz", "https://land-mv.de/sites/default/files/2026-10/Klimaanpassungstrategie_MV_26_0.pdf#page=78"]
    ]
  }],
  "MV26-12-085-B": [{
    date: "2026-12-11",
    reviewed: "2026-12-11",
    type: "Dokumentenprüfung",
    text: "Das neue Landeskatastrophenschutzgesetz von Juli 2026 ordnet Behörden und ihre Aufgaben. Das zuständige Landesamt beschreibt seine Funktion als obere Katastrophenschutzbehörde.",
    sourceTitle: "Gesetz- und Verordnungsblatt M-V · Landeskatastrophenschutzgesetz",
    url: "https://www.dokumentation.landtag-mv.de/parldok/dokument/72070#page=18",
    evidence: "Die organisatorische Neuordnung ist im Gesetz dokumentiert. Eine Übung im Landkreis Ludwigslust-Parchim zeigt, dass mehrere Stäbe und Ebenen ihre Zusammenarbeit erprobt haben.",
    status: "partial",
    reason: "Wirksame Organisationsregeln und erste Übungspraxis sind belegt. Ein umfassender Nachweis, wie die neuen Schnittstellen und die Finanzierung über die Ebenen hinweg angewandt werden, fehlt.",
    open: "Berichte, die den Vollzug der neuen Zuständigkeits- und Finanzierungsregeln sowie die praktische Anwendung der vorgesehenen Schnittstellen nachvollziehbar machen.",
    relatedSources: [
      ["Landesamt · Aufgaben als obere Katastrophenschutzbehörde", "https://www.brand-kats-mv.de/Katastrophenschutz/Aufgaben/"],
      ["NDR · Katastrophenschutzübung im Landkreis Ludwigslust-Parchim", "https://www.ndr.de/nachrichten/mecklenburg-vorpommern/westmecklenburg/katastrophenschutzuebung-im-landkreis-ludwigslust-parchim%2Cmvregioschwerin-6562.html"]
    ]
  }],
  "MV26-12-N001": [{
    date: "2026-12-11",
    reviewed: "2026-12-11",
    type: "Quellenprüfung",
    text: "Das Landesamt dokumentiert seine Koordinierungs- und Planungsaufgaben im Katastrophenschutz. Der Landtag hat die Krisenvorsorge zum Gegenstand einer Enquete-Kommission gemacht.",
    sourceTitle: "Landesamt · Aufgaben im Katastrophenschutz",
    url: "https://www.brand-kats-mv.de/Katastrophenschutz/Aufgaben/",
    evidence: "Zuständigkeiten und der parlamentarische Arbeitsauftrag sind öffentlich nachvollziehbar.",
    status: "noEvidence",
    reason: "Ein amtlicher Bericht über die Vollständigkeit einer landesweiten Bestandsaufnahme ist in den geprüften Quellen noch nicht belegt.",
    open: "Eine datierte amtliche Bestätigung, welche Ressourcengruppen und Regionen vollständig erfasst wurden. Aggregierte Angaben zur Abdeckung genügen.",
    relatedSources: [
      ["Landtag · Einsetzung der Enquete-Kommission, Plenarprotokoll vom 20. Oktober 2026", "https://www.dokumentation.landtag-mv.de/parldok/dokument/72331#page=23"]
    ]
  }],
  "MV26-12-111": [{
    date: "2026-12-11",
    reviewed: "2026-12-11",
    type: "Dokumentenprüfung",
    text: "Der Hafenbetreiber in Rostock bestätigt bestehende, zertifizierte und regelmäßig aktualisierte Gefahrenabwehrpläne für seine Hafenanlagen.",
    sourceTitle: "Rostock Port · Öffentliche Bestätigung der Gefahrenabwehrpläne",
    url: "https://rostock-port.de/nachhaltigkeit-umwelt/sicherheit",
    evidence: "Für einen Teil der Häfen existieren Schutzpläne und eine Aufsicht durch das Land. Die Gesetzesunterlagen dokumentieren die institutionelle Zusammenarbeit mehrerer Behörden.",
    status: "partial",
    reason: "Die planmäßige Gefahrenabwehr ist an einem Standort belegt. Die zugesagte gemeinsame Weiterentwicklung für Häfen und ihre Verkehrs- und Versorgungsanbindungen ist noch nicht ausreichend dokumentiert.",
    open: "Eine öffentliche Bestätigung zu Auftrag, Beteiligten und Geltungsbereich der abgestimmten Schutz- und Notfallkonzepte, einschließlich der Verkehrs- und Versorgungsanbindungen.",
    relatedSources: [
      ["Landtag · Begründung zur Änderung des Wasserverkehrs- und Hafensicherheitsgesetzes", "https://www.dokumentation.landtag-mv.de/parldok/dokument/63375/8_4372_gesetz_zur_aenderung_des_wasserverkehrs_und_hafensicherheitsgesetzes#page=18"]
    ]
  }],
  "MV26-12-115": [{
    date: "2026-12-11",
    reviewed: "2026-12-11",
    type: "Dokumentenprüfung",
    text: "Die Staatliche Bau- und Liegenschaftsverwaltung dokumentiert den Planungsauftakt für den Neubau der Landesschule in Malchow am 27. August 2026.",
    sourceTitle: "Staatliche Bau- und Liegenschaftsverwaltung · Planungsauftakt für das Kompetenzzentrum Malchow",
    url: "https://www.sbl-mv.de/kompetenzzentrum-malchow%2B2400%2B1063207?r=SBLV",
    evidence: "Standort, Planungsbeginn und Finanzierung aus dem Sondervermögen für Infrastruktur und Klimaneutralität sind dokumentiert.",
    status: "active",
    reason: "Der Neubau ist in der Planung. Abnahmen und nutzbare Unterrichts- oder Übungsbereiche sind noch nicht belegt.",
    open: "Bewilligungen und Baufortschrittsberichte je Bauabschnitt sowie Abnahmen und Nachweise über die Nutzbarkeit von Unterrichts- und Übungsbereichen."
  }],
  "MV26-12-121": [{
    date: "2026-12-11",
    reviewed: "2026-12-11",
    type: "Quellenprüfung",
    text: "Der Haushalt 2026/27 weist Ausgaben für den Katastrophenschutz aus. Das Innenministerium hat konkrete Beschaffungen und Investitionen dokumentiert.",
    sourceTitle: "Finanzministerium · Haushaltsplan Mecklenburg-Vorpommern 2026/2027",
    url: "https://land-mv.de/sites/default/files/2026-09/Haushaltsplan%202026%202027.pdf",
    evidence: "Die Quellen belegen bestehende öffentliche Ausgaben und konkrete Einzelinvestitionen im Katastrophenschutz.",
    status: "noEvidence",
    reason: "Ein neuer regelmäßiger, mit Bundesmitteln abgestimmter Investitionsrahmen, der die bisherige Projektförderung ablöst, ist daraus noch nicht ersichtlich.",
    open: "Ein wirksamer Finanzierungsrahmen mit regelmäßigen Mittelansätzen, dokumentierter Abstimmung mit Bundesmitteln sowie Bewilligungs- und Auszahlungsdaten.",
    relatedSources: [
      ["Innenministerium · Dokumentierte Investitionen in den Katastrophenschutz", "https://www.presseportal.de/blaulicht/pm/108531/6189879"]
    ]
  }],
  "MV26-12-137": [{
    date: "2026-12-11",
    reviewed: "2026-12-11",
    type: "Dokumentenprüfung",
    text: "Das Justizministerium meldete im September 2026 einen Frauenanteil von 34 Prozent in Justizführungspositionen und den Abschluss des zweiten Mentoring-Durchgangs mit 13 Tandems.",
    sourceTitle: "Justizministerium · Abschluss des zweiten Mentoring-Durchgangs und Frauenanteil",
    url: "https://land-mv.de/aktuelles/presse/pressemitteilung/zweites-mentoring-in-der-justiz-erfolgreich-abgeschlossen",
    evidence: "Die Durchführung des Mentorings und ein Zwischenstand für die Besetzung von Führungspositionen sind belegt.",
    status: "active",
    reason: "Das Land setzt gezielte Maßnahmen ein. Die gemeldeten 34 Prozent liegen unter einer paritätischen Besetzung und sind ein zusammengefasster Wert.",
    open: "Vergleichbare und nach Führungsebenen aufgeschlüsselte Zeitreihen, die eine paritätische Besetzung belegen, ergänzt um Angaben zu Mentoring und Führen in Teilzeit.",
    relatedSources: [
      ["Programmträgerin · Mentoring in der Justiz M-V", "https://www.mentoring-mv.de/mentoring-programme/mentoring-in-der-justiz-mv"],
      ["GovData · Nach Geschlecht und Ländern aufgeschlüsselte Führungspositionen", "https://www.govdata.de/suche/daten/anteil-von-frauen-und-maennern-in-fuhrungspositionen-in-der-justiz"]
    ]
  }],
  "MV26-12-141": [{
    date: "2026-12-11",
    reviewed: "2026-12-11",
    type: "Dokumentenprüfung",
    text: "Das Justizministerium dokumentiert Neueinstellungen im richterlichen und staatsanwaltschaftlichen Nachwuchs. Eine frühere Landtagsantwort belegt die Arbeit an einem Nachwuchsgewinnungskonzept.",
    sourceTitle: "Justizministerium · Stand der Einstellungen in der Justiz vom 5. November 2026",
    url: "https://land-mv.de/aktuelles/presse/pressemitteilung/rekordzahl-bei-proberichterinnen-und-proberichter-gehalten",
    evidence: "Es gibt aktuelle Maßnahmen zur Nachwuchsgewinnung und einen dokumentierten früheren Konzeptauftrag.",
    status: "active",
    reason: "Die praktische Nachwuchsgewinnung läuft. Eine datierte Fortschreibung des Konzepts mit Zielgruppen, Maßnahmen und Zuständigkeiten ist noch nicht belegt.",
    open: "Ein veröffentlichtes aktualisiertes Nachwuchsgewinnungskonzept und Berichte dazu, welche der darin vorgesehenen Maßnahmen durchgeführt werden.",
    relatedSources: [
      ["Landtag · Frühere Arbeit am Nachwuchsgewinnungskonzept, Drucksache 7/3882", "https://www.dokumentation.landtag-mv.de/parldok/dokument/44273/pensionierungen_in_der_justiz.pdf#page=2"]
    ]
  }],
  "MV26-12-142": [{
    date: "2026-12-11",
    reviewed: "2026-12-11",
    type: "Quellenprüfung",
    text: "Das Land veröffentlicht Einstellungen in der Justiz. Die Rechtsanwaltskammer stellt Zahlen zur Altersstruktur des anwaltlichen Berufsstands und zum Nachwuchs bereit.",
    sourceTitle: "Rechtsanwaltskammer Mecklenburg-Vorpommern · Anwaltsnachwuchs",
    url: "https://www.rak-mv.de/fuer-anwaelte/mitgliederservice/anwaltsnachwuchs.html",
    evidence: "Die Quellen beschreiben Personalbedarf und Nachwuchsgewinnung aus zwei unterschiedlichen Bereichen juristischer Arbeit.",
    status: "noEvidence",
    reason: "Ein gemeinsamer Strategieprozess zur langfristigen Gewinnung und Bindung juristischer Fachkräfte unter Beteiligung der zugesagten Partner ist noch nicht belegt.",
    open: "Eine abgestimmte Strategie mit Maßnahmen für Gewinnung und Bindung sowie Unterlagen zur Beteiligung von Hochschulen, Kammern und Berufsverbänden.",
    relatedSources: [
      ["Justizministerium · Stand der Einstellungen in der Justiz vom 5. November 2026", "https://land-mv.de/aktuelles/presse/pressemitteilung/rekordzahl-bei-proberichterinnen-und-proberichter-gehalten"]
    ]
  }],
  "MV26-12-N002": [{
    date: "2026-12-11",
    reviewed: "2026-12-11",
    type: "Dokumentenprüfung",
    text: "Veröffentlichungen der Justiz bestätigen Einlasskontrollen an mehreren Dienststellen. Eine Landtagsantwort dokumentiert ein Konzept zur schrittweisen Einführung ständiger Kontrollen.",
    sourceTitle: "Landtag · Stufenweises Konzept für Einlasskontrollen, Drucksache 8/2493",
    url: "https://www.dokumentation.landtag-mv.de/parldok/dokument/57598/technische_ausstattung_der_gerichte.pdf#page=6",
    evidence: "Amtliche Hinweise zeigen, dass Kontrollen an einzelnen Dienststellen tatsächlich stattfinden.",
    status: "partial",
    reason: "Der Betrieb ist für mehrere Dienststellen belegt. Eine aktuelle Bestätigung zur regelmäßigen Anwendung an sämtlichen im Sicherheitskonzept vorgesehenen Dienststellen fehlt.",
    open: "Ein zusammengefasster amtlicher Betriebs- oder Prüfbericht zur Abdeckung der vorgesehenen Dienststellen ohne vertrauliche Sicherheitsdetails.",
    relatedSources: [
      ["Justizportal M-V · Öffentliche Bestätigung von Einlasskontrollen", "https://www.mv-justiz.de/gerichte-und-staatsanwaltschaften/ordentliche-gerichte/landgericht-schwerin"]
    ]
  }],
  "MV26-12-152": [{
    date: "2026-12-11",
    reviewed: "2026-12-11",
    type: "Quellenprüfung",
    text: "In Mecklenburg-Vorpommern ist die elektronische Aktenführung bei Gerichten durch eine Verordnung geregelt. Der Rechtsausschuss hat über die technische Umstellung und den weiteren IT-Bedarf beraten.",
    sourceTitle: "Justizportal M-V · Regelungsgrundlage der elektronischen Aktenführung",
    url: "https://www.mv-justiz.de/gerichte-und-staatsanwaltschaften/fachgerichte/sozialgerichte/landessozialgericht/Service/Elektronische-Akte/",
    evidence: "Veröffentlichte Regelungen betreffen den Einsatz der elektronischen Akte. Die parlamentarische Beratung dokumentiert deren praktische Einführung.",
    status: "noEvidence",
    reason: "Eine verkündete gesetzliche Grundlage eigens für die IT-Kontrollkommission der Justiz Mecklenburg-Vorpommerns ist in den geprüften Quellen nicht belegt.",
    open: "Ein verkündetes und in Kraft getretenes Gesetz, das Auftrag, Zuständigkeiten und Organisation der IT-Kontrollkommission regelt.",
    relatedSources: [
      ["Landtag · Rechtsausschuss zum Betrieb der elektronischen Akte", "https://www.landtag-mv.de/aktuelles/artikel/92-sitzung-des-rechtsausschusses-2"]
    ]
  }],
  "MV26-13-002": [{
    date: "2026-12-11",
    reviewed: "2026-12-11",
    type: "Dokumentenprüfung",
    text: "Land, Städte- und Gemeindetag und Landkreistag arbeiten im kooperativen E-Government zusammen. Die Rahmenstrategie für Digitalisierung nennt eine gemeinsame strategische Steuerung durch Land und Kommunen.",
    sourceTitle: "Landesregierung · Kooperatives E-Government von Land und Kommunen",
    url: "https://land-mv.de/seite/kooperatives-e-government",
    evidence: "Im Bereich Digitalisierung sind gemeinsame Strukturen und die Beteiligung der kommunalen Landesverbände dokumentiert.",
    status: "noEvidence",
    reason: "Die Quellen belegen bereits bestehende Zusammenarbeit bei digitalen Verwaltungsprozessen. Ein Arbeitsauftrag oder eine dokumentierte Beratung zum neuen Strukturkonzept für die Kommunalverwaltungen ist in ihnen nicht ausgewiesen.",
    open: "Ein dokumentierter Auftrag oder eine Beratung zum Strukturkonzept. Für die Erfüllung braucht es ein beschlossenes Konzept mit bewerteten Zuständigkeiten, konkreten Formen gemeinsamer Aufgabenerfüllung und Nachweisen der frühzeitigen Beteiligung der kommunalen Landesverbände.",
    relatedSources: [
      ["Landesregierung · Rolle der Kommunen in der Rahmenstrategie Digitalisierung und IT", "https://land-mv.de/sites/default/files/2026-08/Rahmenstrategie.pdf#page=27"],
      ["Städte- und Gemeindetag · Stellungnahme zur interkommunalen Zusammenarbeit im Koalitionsvertrag", "https://www.stgt-mv.de/Aktuelles/Meldungen/?id=224704&processor=processor.sa.pressemitteilung"]
    ]
  }],
  "MV26-14-017": [{
    date: "2026-12-11",
    reviewed: "2026-12-11",
    type: "Quellenprüfung",
    text: "Die Härtefallkommissionslandesverordnung regelt Aufgaben und Verfahren der Kommission. Die Landesregierung erläutert in einer Landtagsantwort von 2026 ihre Zusammensetzung, das Verfahren und die Tätigkeit in den Jahren 2021 bis 2025.",
    sourceTitle: "Landtag M-V · Antwort zur Tätigkeit der Härtefallkommission 2021–2025, Drucksache 8/6224",
    url: "https://www.dokumentation.landtag-mv.de/parldok/dokument/70199#page=2",
    evidence: "Die Landtagsantwort und der Verordnungstext dokumentieren die bestehende Grundlage und das bisherige Verfahren. Das Verkündungsportal weist die amtlichen Ausgaben für die Prüfung einer Novelle aus.",
    status: "noEvidence",
    reason: "Für die zugesagte Überarbeitung fehlt ein öffentlicher Nachweis. Die veröffentlichten Unterlagen betreffen das bestehende Verfahren.",
    open: "Die verkündete Änderungsverordnung mit Datum des Inkrafttretens und einer Erläuterung, welche Aufgaben oder Verfahrensregeln geändert wurden.",
    relatedSources: [
      ["Härtefallkommissionslandesverordnung M-V · Wortlaut bei Lexaris", "https://www.lexaris.io/book/version/documentflat/head/1353717"],
      ["Justizministerium M-V · Amtliche Gesetz- und Verordnungsblätter", "https://land-mv.de/landeregierung/jm/gesetz-verordnungsblaetter"]
    ]
  }],
  "MV26-14-029": [{
    date: "2026-06-26",
    reviewed: "2026-12-11",
    type: "Modellprojekt",
    text: "In Schwerin erproben Arbeitsagentur und Jobcenter den Job-Turbo U25. Das Vorhaben entstand im Zukunftsbündnis mit Land, Kommunen und Wirtschaft. Zur Zielgruppe gehören auch junge Geflüchtete und Zugewanderte.",
    sourceTitle: "Bundesagentur für Arbeit · Zwischenstand zum Job-Turbo U25 in Schwerin",
    url: "https://www.arbeitsagentur.de/vor-ort/rd-n/presse/2026-20-job-turbo-u25-wirkt-jugendarbeitslosigkeit-in-schwerin-erstmals-seit-fast-drei-jahren-unter-zehn-prozent",
    evidence: "Die Arbeitsagentur dokumentiert das gemeinsame Projektteam, engere Beratung und knapp 25 Prozent mehr Arbeitsaufnahmen bei jungen Menschen als im Vorjahreszeitraum. Diese Zahl gilt für die gesamte U25-Gruppe in Schwerin.",
    status: "active",
    reason: "Ein gemeinsamer Pilot mit einem klaren Ablauf ist belegt. Seine veröffentlichten Ergebnisse geben noch keinen gesonderten Aufschluss über die Vermittlung von Geflüchteten und Zugewanderten in Arbeit und Ausbildung.",
    open: "Abgestimmte Modelle mit Zielgruppen, Abläufen und Zuständigkeiten sowie getrennt ausgewiesene Ergebnisse zu Übergängen in Ausbildung und Arbeit für die vorgesehenen Zielgruppen.",
    relatedSources: [
      ["Landkreis Vorpommern-Rügen · Zusammenarbeit zur Arbeitsmarktintegration internationaler Fach- und Arbeitskräfte", "https://www.lk-vr.de/Willkommen/Aktuelles/ZUSAMMEN-ARBEITEN-Fachtag-zur-Integration-internationaler-Fach-und-Arbeitskr%C3%A4fte-im-Landkreis-Vorpommern-R%C3%BCgen-und-in-der-Hansestadt-Stralsund.php?FID=3034.46681.1&ModID=255"]
    ]
  }],
  "MV26-14-036": [{
    date: "2026-12-11",
    reviewed: "2026-12-11",
    type: "Dokumentenprüfung",
    text: "Vorpommern-Rügen meldet sechs Online-Anträge für Aufenthaltsangelegenheiten. Die Anträge gelangen ins Fachverfahren und werden nach der Bearbeitung in der E-Akte abgelegt.",
    sourceTitle: "Landkreis Vorpommern-Rügen · Online-Anträge und E-Akte im Betrieb",
    url: "https://www.lk-vr.de/Willkommen/Aktuelles/Antr%C3%A4ge-an-die-Ausl%C3%A4nderbeh%C3%B6rde-des-Landkreises-Vorpommern-R%C3%BCgen-k%C3%B6nnen-online-gestellt-werden.php?FID=3034.20603.1&ModID=255",
    evidence: "Für diese Verfahren ist die Nutzung einer E-Akte in einer kommunalen Ausländerbehörde belegt. Vorpommern-Greifswald bietet ebenfalls Online-Anträge für Aufenthaltstitel an.",
    status: "partial",
    reason: "Ein Teil der Digitalisierung ist im Betrieb nachgewiesen. Die vorliegenden Quellen geben keinen Überblick über den E-Akten-Betrieb aller vorgesehenen Behörden und über deren Anwendung gemeinsamer Entscheidungsregeln.",
    open: "Eine Übersicht des Landes zum E-Akten-Betrieb je Behörde, verbindliche landesweite Arbeitshinweise und eine zusammengefasste Prüfung ihrer Anwendung auf vergleichbare Fälle.",
    relatedSources: [
      ["Landkreis Vorpommern-Greifswald · Online-Antrag für Aufenthaltstitel", "https://www.kreis-vg.de/B%C3%BCrgerservice/Ordnungsamt/Ausl%C3%A4nderangelegenheiten/index.php"]
    ]
  }],
  "MV26-14-041": [{
    date: "2026-12-11",
    reviewed: "2026-12-11",
    type: "Quellenprüfung",
    text: "§ 3 der Zuwanderungszuständigkeitslandesverordnung regelt die Zuständigkeiten des Landesamts für innere Verwaltung bei Rückführungen. Die Verordnung unterscheidet organisatorische Aufgaben und die Zuständigkeiten der kommunalen Ausländerbehörden.",
    sourceTitle: "Landesrecht M-V · Zuwanderungszuständigkeitslandesverordnung, § 3",
    url: "https://www.landesrecht-mv.de/bsmv/document/jlr-ZuwuaZustVMVrahmen",
    evidence: "Die geltende Zuständigkeitsregel ist im amtlichen Landesrecht einsehbar. Das Landesamt verweist in seiner Rechtsübersicht auf die Verordnung.",
    status: "noEvidence",
    reason: "Für die zugesagte zusätzliche Möglichkeit, bei besonderem öffentlichem Interesse Aufgaben zentral zu erledigen, liegt in den geprüften Quellen kein eigener Rechtsnachweis vor.",
    open: "Eine wirksame Rechtsregelung, die die zusätzlichen Aufgaben und die Voraussetzungen ihrer Übernahme bestimmt, sowie ein zusammengefasster Bericht zur Anwendung.",
    relatedSources: [
      ["Landesamt für innere Verwaltung · Übersicht der Rechtsgrundlagen", "https://www.laiv-mv.de/Migration/Rechtsvorschriften/"],
      ["Justizministerium M-V · Aktuelle Verkündungen und systematische Übersicht", "https://land-mv.de/landeregierung/jm/gesetz-verordnungsblaetter"]
    ]
  }],
  "MV26-15-027": [{
    date: "2026-12-11",
    reviewed: "2026-12-11",
    type: "Dokumentenprüfung",
    text: "Die Kulturförderrichtlinie verpflichtet Träger geförderter Projekte seit 2023 zur Zahlung der einschlägigen Basishonorare oder wenigstens branchenüblicher Mindesthonorare. Die Änderung vom Dezember 2025 regelt das Bewilligungsverfahren.",
    sourceTitle: "Förderdatenbank des Bundes · Kulturförderrichtlinie des Landes M-V",
    url: "https://www.foerderdatenbank.de/FDB/Content/DE/Foerderprogramm/Land/Mecklenburg-Vorpommern/kulturfoerderrichtlinie-mv.html",
    evidence: "Für geförderte Kulturprojekte gilt bereits eine verbindliche Honoraruntergrenze. Die Richtlinie knüpft die Höhe an Empfehlungen oder branchenübliche Sätze.",
    status: "partial",
    reason: "Die Mindesthonorarregel deckt einen Teil der Zusage ab. Welche einzelnen Empfehlungen der Landeskommission damit erfüllt sind und ob die Honorare tatsächlich gezahlt werden, geht aus der Richtlinie nicht hervor.",
    open: "Eine veröffentlichte Zuordnung der Kommissionsempfehlungen zu den geltenden und geplanten Regeln sowie anonymisierte Abrechnungen oder Prüfberichte über gezahlte Honorare.",
    relatedSources: [
      ["Landesförderinstitut M-V · Geltende Fördergrundlagen und Änderungsdokumente", "https://www.lfi-mv.de/foerderfinder/kulturelle-projektfoerderung/"],
      ["Kulturministerium M-V · Einführung verbindlicher Mindesthonorare, Pressemitteilung beim BBK M-V", "https://www.bbk-mv.de/?file=files%2Ffotos%2Faktuelles_1%2F172%2B-%2BK%C3%BCnstlerhonorare_korrigiert.pdf&id=2036#page=1"]
    ]
  }],
  "MV26-15-037": [{
    date: "2026-12-11",
    reviewed: "2026-12-11",
    type: "Quellenprüfung",
    text: "Museumsverband und Landesfachstelle Museum dokumentieren Projekte zur Herkunft von Sammlungsobjekten. Die Digitale Bibliothek erschließt Bestände aus Archiven, Bibliotheken und Museen.",
    sourceTitle: "Museumsverband M-V · Projekte zur Herkunftsforschung",
    url: "https://museumsverband-mv.de/aktivitaeten/provenienzforschung/",
    evidence: "Herkunftsforschung und digitale Erschließung sind als bestehende Aktivitäten belegt. Aus den geprüften Quellen geht die Einrichtung der zugesagten gemeinsamen Anlaufstelle nicht hervor.",
    status: "noEvidence",
    reason: "Für die benannte Anlaufstelle im Kompetenznetzwerk Bestandserhaltung fehlen ein offizieller Auftrag und ein Nachweis des Betriebs.",
    open: "Eine öffentlich erreichbare Anlaufstelle mit einer Aufgabenbeschreibung und Tätigkeitsnachweisen für Herkunftsforschung, Bestandserfassung, Bestandssicherung und Digitalisierung.",
    relatedSources: [
      ["Landkreis Vorpommern-Greifswald · Betrieb der Digitalen Bibliothek M-V", "https://www.kreis-vg.de/B%C3%BCrgerservice/Dienstleistungen/Digitale-Bibliothek-Mecklenburg-Vorpommern-nutzen-und-Dokumente-und-Daten-ver%C3%B6ffentlichen.php?FID=3079.1619.1&ModID=10"]
    ]
  }],
  "MV26-15-039": [{
    date: "2026-09-28",
    reviewed: "2026-12-11",
    type: "Kommunaler Beschluss",
    text: "Der Kreistag Vorpommern-Greifswald hat sich für eine zehnjährige Verlängerung der Finanzierung der Vorpommerschen Landesbühne ab 2029 ausgesprochen. Wolgast berät über seinen Beitrag.",
    sourceTitle: "Landkreis Vorpommern-Greifswald · Grundsatzbeschluss zur Fortführung des Theaterpakts",
    url: "https://www.kreis-vg.de/Landkreis/PM-Archiv/Kreistag-bekennt-sich-zur-Fortf%C3%BChrung-des-Theaterpaktes-und-zur-Unterst%C3%BCtzung-der-Vorpommerschen-Landesb%C3%BChne.php?FID=3079.47135.1&ModID=255",
    evidence: "Ein kommunaler Grundsatzbeschluss und Beratungen über die weitere Beteiligung sind dokumentiert. Die Landesregierung beschreibt den bestehenden Pakt für den Zeitraum bis 2028.",
    status: "active",
    reason: "Kommunale Partner bereiten die Fortsetzung für eine Bühne vor. Eine verbindliche Folgevereinbarung von Land und kommunalen Partnern für den Theaterpakt ist noch nicht belegt.",
    open: "Die unterzeichnete Folgevereinbarung ab 2029 mit Laufzeit, Finanzierungsbeiträgen, Aufgaben und beteiligten kommunalen Partnern.",
    relatedSources: [
      ["Stadt Wolgast · Beratung zur künftigen finanziellen Beteiligung", "https://sessionnet.wolgast.de/sessionnet/buergerinfo/vo0050.php?__kvonr=9380"],
      ["Landesregierung M-V · Laufzeit und Finanzierung des bestehenden Theaterpakts", "https://land-mv.de/seite/theater-und-orchester"]
    ]
  }],
  "MV26-15-041": [{
    date: "2026-12-02",
    reviewed: "2026-12-11",
    type: "Beratungsangebot angekündigt",
    text: "Das Land kündigte eine Zusammenarbeit mit Dataport an. Sechs Kultureinrichtungen sollen bei der Entwicklung von Digitalstrategien unterstützt werden. Die Landesregierung nennt außerdem Digitalisierungsangebote, die es bereits gibt.",
    sourceTitle: "Kulturministerium M-V · Angekündigtes Beratungsangebot für Kultureinrichtungen",
    url: "https://land-mv.de/aktuelles/presse/pressemitteilung/digitalisierung-eroeffnet-neue-perspektiven-fuer-kunst-und-kultur",
    evidence: "Die Ankündigung betrifft eine neue Beratungsleistung. Das Land fördert die Digitalisierung bestimmter erhaltenswerter Bestände bereits über ein Kultursonderprogramm.",
    status: "noEvidence",
    reason: "Für die zugesagte Öffnung bestehender Digitalförderprogramme fehlt ein Beleg dafür, dass der Kreis der Antragsberechtigten auf Kulturträger erweitert wurde.",
    open: "Geänderte, wirksame Förderbedingungen der betroffenen Programme, die Kulturträger ausdrücklich zulassen, sowie Nachweise eingegangener oder bewilligter Anträge dieser Träger.",
    relatedSources: [
      ["Landesregierung M-V · Bestehende Kultursonderförderung für schriftliches und audiovisuelles Kulturgut", "https://land-mv.de/seite/kulturfoerdersonderprogramme"]
    ]
  }, {
    date: "2026-12-11",
    reviewed: "2026-12-12",
    type: "Bewerbung geöffnet",
    text: "Das Kulturministerium hat die Bewerbung für eine Digitalberatung geöffnet. Bis zum 15. Januar 2027 können sich Kultureinrichtungen in Mecklenburg-Vorpommern um einen von sechs Plätzen bewerben.",
    sourceTitle: "Kulturministerium M-V · Ausschreibung für Digitalstrategien, 11. Dezember 2026",
    url: "https://land-mv.de/aktuelles/presse/pressemitteilung/drese-digitalisierung-eroeffnet-neue-perspektiven-fuer-die-kultur",
    evidence: "Das Land bezahlt Dataport dafür, mit den ausgewählten Einrichtungen eine Digitalstrategie zu entwickeln. Die Ausschreibung belegt ein konkretes Beratungsangebot für Kultureinrichtungen.",
    status: "noEvidence",
    reason: "Das Angebot hat eigene Bewerbungsbedingungen. Ob bestehende Förderprogramme ihren Kreis der Antragsberechtigten auf Kulturträger erweitert haben, geht aus der Ausschreibung und dem Bewerbungsformular nicht hervor.",
    open: "Wirksame Förderrichtlinien oder geänderte Förderbedingungen bestehender Programme, die Kulturträger ausdrücklich als Antragsberechtigte aufnehmen. Eingegangene oder bewilligte Anträge aus diesen Programmen sollen zeigen, dass die Öffnung praktisch genutzt wird.",
    relatedSources: [
      ["Regierungsportal M-V · Ausschreibung und Bewerbungsformular für das Beratungsangebot", "https://land-mv.de/seite/digitalisierung-kunst-und-kultur"]
    ]
  }],
  "MV26-15-043-B": [{
    date: "2026-12-11",
    reviewed: "2026-12-11",
    type: "Quellenprüfung",
    text: "Das bestehende Kulturportal ist mit Kulturmeldungen und Veranstaltungskalender öffentlich erreichbar. Der Betreiber beschreibt seine Geschichte seit 2002. Der deutsche Staatenbericht zur UNESCO-Kulturkonvention dokumentiert eine frühere Neuauflage im Jahr 2016.",
    sourceTitle: "Kulturportal M-V · Betreiberangaben zum bestehenden Portal",
    url: "https://www.kultur-mv.de/ueber-das-portal.html",
    evidence: "Das vorhandene Portal wird redaktionell betrieben. Das Prüfmaterial dokumentiert keine Veröffentlichung oder Inbetriebnahme der im Vertrag zugesagten neuen Fassung.",
    status: "noEvidence",
    reason: "Die laufende Veröffentlichung von Meldungen belegt den Betrieb des vorhandenen Portals. Ein konkreter Schritt zum neuen Portal ist in den geprüften Quellen nicht belegt.",
    open: "Eine öffentliche Freischaltung der überarbeiteten Fassung mit einer Beschreibung der erneuerten Inhalte und Funktionen und dem Nachweis, dass sie regulär nutzbar ist.",
    relatedSources: [
      ["Kulturportal M-V · Aktuelle Startseite", "https://www.kultur-mv.de/"],
      ["Auswärtiges Amt · Staatenbericht zur UNESCO-Kulturkonvention, Portalstart 2016", "https://www.auswaertiges-amt.de/resource/blob/2425672/113ad6feec990fdbfa455b3dfdaac6b3/staatenbericht2020-data.pdf#page=45"]
    ]
  }],
  "MV26-15-058": [{
    date: "2026-12-11",
    reviewed: "2026-12-11",
    type: "Dokumentenprüfung",
    text: "Für die Soziokultur gibt es 2026/27 eine digitale Antragstellung und eine Mikroförderung als Festbetrag. Die Engagementstrategie dokumentiert Fortbildungen der Kulturverbände in Zusammenarbeit mit Kultur Land MV.",
    sourceTitle: "Landesverband Soziokultur M-V · Digitale Anträge und Mikroförderung 2026/27",
    url: "https://lv-soziokultur-mv.de/service/projektfoerderung/",
    evidence: "Ein vereinfachtes Förderformat ist in Betrieb. Der Bericht zum Fachtag Soziokultur 2026 dokumentiert ein durchgeführtes gemeinsames Fachangebot.",
    status: "partial",
    reason: "Für die Soziokultur sind ein einfacheres Förderformat und ein durchgeführtes Fachangebot belegt. Der Umfang der Entlastung in anderen Kulturbereichen und die Reichweite gezielter Fortbildungen für Ehrenamtliche bleiben offen.",
    open: "Ein Vergleich der alten und neuen Anforderungen für ehrenamtliche Kulturträger sowie Programmunterlagen und Teilnehmerzahlen zu tatsächlich durchgeführten Qualifizierungen mit den beteiligten Ehrenamtsstellen.",
    relatedSources: [
      ["Landesregierung M-V · Engagementstrategie, Abschnitt 6.3.6 zum kulturellen Ehrenamt", "https://land-mv.de/sites/default/files/2026-10/SM_Engagementstrategie.pdf#page=52"],
      ["Landesverband Soziokultur M-V · Bericht zum Fachtag Soziokultur 2026", "https://lv-soziokultur-mv.de/fachtag-2026/"]
    ]
  }],
  "MV26-16-024": [{
    date: "2026-11-10",
    reviewed: "2026-12-11",
    type: "Fachberatung",
    text: "Die Landeskommission hat Empfehlungen zum Schutz von Kindern und Jugendlichen in sozialen Medien vorgelegt. Beim Runden Tisch Medienkompetenz in Rostock berieten Fachleute, wie schulische und außerschulische Angebote besser zusammenarbeiten können.",
    sourceTitle: "Medienanstalt M-V · Ergebnisse des Runden Tisches Medienkompetenz vom 10. November 2026",
    url: "https://medienanstalt-mv.de/aktuelles/medieninformation/7750-mehr-kinder-und-jugendmedienschutz-in-der-digitalen-welt-noetig.html",
    evidence: "Die Landeszentrale für politische Bildung und die Medienanstalt organisierten die Beratung. Ein Vertreter des Bildungsministeriums stellte die Empfehlungen des Landes vor. Die Teilnehmenden entwickelten erste Vorschläge für eine landesweite Koordinierungsstelle für Medienbildung.",
    status: "active",
    reason: "Die Empfehlungen und die Beratung zur Koordinierung sind konkrete Vorbereitungsschritte. Eine veröffentlichte Gesamtstrategie, die Bildung, Prävention und Jugendschutz verbindet, ist noch nicht belegt.",
    open: "Eine veröffentlichte Strategie des Landes, die die beteiligten Stellen, ihre Aufgaben und ihre Zusammenarbeit von der frühen Bildung über die Schule bis zur außerschulischen Jugendarbeit beschreibt.",
    relatedSources: [
      ["Universität Rostock · Vorstellung der Ergebnisse der Landeskommission", "https://www.iasp.uni-rostock.de/en/aktuelles/vorlage-aktuelles/detailansicht-der-news/?cHash=0f1b4a08535e8fc31b85679aa4845a30&tx_news_pi1%5Baction%5D=detail&tx_news_pi1%5Bcontroller%5D=News&tx_news_pi1%5Bnews%5D=284081"]
    ]
  }],
  "MV26-16-025": [{
    date: "2026-12-11",
    reviewed: "2026-12-11",
    type: "Quellenprüfung",
    text: "Das bestehende Landesprogramm für Demokratie und Toleranz behandelt Medienkompetenz und digitale Teilhabe. Die Landeszentrale für politische Bildung fördert Projekte zur Medienkompetenz. Das Netzwerk Medienaktiv verbindet Anbieter vor Ort.",
    sourceTitle: "Landeszentrale für politische Bildung M-V · Landesprogramm Demokratie und Toleranz, Abschnitt 3.7",
    url: "https://www.lpb-mv.de/index.php?eID=tx_rsbase&h=86c95e5cb246c9c098033d61ef39f0b285c63618&t=926c7aa4d3aeeb7082903a0cd082d5c5#page=22",
    evidence: "Das Landesprogramm nennt Medienwerkstätten und Bürgermedien als Orte der Medienbildung. Landesregierung und Netzwerk dokumentieren bestehende Zuständigkeiten und Zusammenarbeit.",
    status: "noEvidence",
    reason: "Die geprüften Quellen zeigen die bestehenden Programme und Angebote. Ein eigener Arbeitsauftrag, ein Entwurf oder ein Beschluss zur zugesagten gemeinsamen Strategie war nicht auffindbar.",
    open: "Eine beschlossene und veröffentlichte Strategie, die Demokratiebildung, Medienkompetenz und digitale Teilhabe verbindet. Sie soll festlegen, welche Aufgaben die Ministerien, die Landeszentrale und die Einrichtungen vor Ort übernehmen.",
    relatedSources: [
      ["Landeszentrale für politische Bildung M-V · Förderung außerschulischer Medienkompetenz", "https://www.lpb-mv.de/foerderung/projekte-der-medienkompetenz/"],
      ["Medienaktiv M-V · Ziele und Zusammenarbeit des Landesnetzwerks", "https://www.medienaktiv-mv.de/"]
    ]
  }],
  "MV26-19-005": [{
    date: "2026-12-11",
    reviewed: "2026-12-11",
    type: "Dokumentenprüfung",
    text: "Die Landesregierung hat dem Landtag mitgeteilt, dass sie eine Nachbarschaftsstrategie mit Polen vorbereiten will. Seit 2019 vernetzt die gemeinsame Geschäftsstelle von Mecklenburg-Vorpommern und Brandenburg die Partner in der Metropolregion Stettin. Sie hat eine Arbeitsgruppe mit Westpommern für gemeinsame Projekte initiiert.",
    sourceTitle: "Landtag M-V · Bericht der Landesregierung zu ihren Planungen für die Zusammenarbeit mit Polen, Drucksache 8/5486",
    url: "https://www.dokumentation.landtag-mv.de/parldok/dokument/68360/8_5486_umsetzung_von_beschluessen_des_landtages_und_geplante_rechtsetzungsvorhaben_der_landesregierung_in_der_8_wahlperiode#page=18",
    evidence: "Der Bericht benennt die Vorbereitung der Strategie als geplanten Schritt. Die Geschäftsstelle, die der Koalitionsvertrag als Baustein der Strategie vorsieht, arbeitet bereits. Im Dezember 2026 bewilligte der Interreg-Begleitausschuss weitere grenzüberschreitende Projekte.",
    status: "active",
    reason: "Die Strategie ist in der Arbeitsplanung der Landesregierung benannt, und die beteiligten Regionen arbeiten bereits über gemeinsame Strukturen zusammen. Ein Entwurf oder ein fertiges Strategiepapier ist in den geprüften Quellen noch nicht belegt.",
    open: "Eine vorliegende Nachbarschaftsstrategie, die gemeinsame Ziele, konkrete Maßnahmen und die zuständigen Partner in Mecklenburg-Vorpommern, Brandenburg und auf polnischer Seite benennt.",
    relatedSources: [
      ["Landesregierung M-V · Förderentscheidungen für grenzüberschreitende Projekte im Dezember 2026", "https://land-mv.de/aktuelles/presse/pressemitteilung/mehr-als-sieben-millionen-euro-fuer-deutsch-polnische"],
      ["Koalitionsvertrag · Nachbarschaftsstrategie und Rolle der Geschäftsstelle für die Metropolregion Stettin", "https://spd-mv.de/uploads/bilderpool/2-Mecklenburg-Vorpommern/Wahlen-und-Kandidaturen/2026-Landtagswahlen/Koalitionsvertrag/MV-Koalition_2026_Vertrag_web.pdf#page=135"]
    ]
  }],
  "MV26-19-019": [{
    date: "2026-12-11",
    reviewed: "2026-12-11",
    type: "Quellenprüfung",
    text: "Für 2025 hat die Landesregierung ihre europapolitischen Schwerpunkte als Landtagsdrucksache vorgelegt. Eine Verwaltungsvorschrift vom Januar 2025 regelt die Europabildung in Schulen und die Anerkennung von Europaschulen.",
    sourceTitle: "Landtag M-V · Europapolitische Schwerpunkte des Landes 2025, Drucksache 8/5227",
    url: "https://www.dokumentation.landtag-mv.de/parldok/dokument/65994/8_5227_europapolitische_schwerpunkte_des_landes_mecklenburg_vorpommern_im_jahr_2025_auswertung_des_arbeitsprogramms_2025_der_europaeischen_kommission#page=1",
    evidence: "Die Unterlagen zeigen, wo die Europapolitik und die schulische Europabildung vor Beginn der neuen Wahlperiode standen. Das Land meldete im April 2026 insgesamt 24 Europaschulen und eine seit September 2025 besetzte Landeskoordination.",
    status: "noEvidence",
    reason: "In den geprüften Quellen ist kein Arbeitsauftrag, Entwurf oder Beteiligungsverfahren zur zugesagten Überarbeitung beider Grundlagen belegt.",
    open: "Die überarbeiteten europapolitischen Schwerpunkte und das fortgeschriebene Gesamtkonzept Europabildung. Aus den Unterlagen soll hervorgehen, welche Partner beteiligt waren und wie ihre Beiträge in die Überarbeitung eingeflossen sind.",
    relatedSources: [
      ["Landtag M-V · Unterrichtung zur Verwaltungsvorschrift Europabildung und Europaschulen von 2025, Plenarprotokoll S. 121", "https://www.dokumentation.landtag-mv.de/parldok/dokument/70245#page=121"],
      ["Europaportal M-V · 24 Europaschulen und ihre Landeskoordination", "https://www.europa-mv.de/Service/Presse/?id=219640&processor=processor.sa.pressemitteilung"]
    ]
  }],
  "MV26-19-026": [{
    date: "2026-12-11",
    reviewed: "2026-12-11",
    type: "Quellenprüfung",
    text: "Die EU-Kommission hat ihr Arbeitsprogramm für 2027 am 4. November 2026 veröffentlicht. Für 2025 ist dokumentiert, dass die Landesregierung das Jahresprogramm ausgewertet und dem Landtag schriftlich zugeleitet hat. Das Land stellt zudem regelmäßige Europa-Briefings für seine Ausschüsse bereit.",
    sourceTitle: "Europäische Kommission · Arbeitsprogramm für 2027",
    url: "https://germany.representation.ec.europa.eu/nachrichten-und-veranstaltungen/pressemitteilungen/arbeitsprogramm-fur-2027-und-uberblick-uber-initiativen-zur-vereinfachung-2026-11-04_de",
    evidence: "Das Programm für 2027 liegt vor. Die Drucksache von 2025 dokumentiert die frühere Praxis einer schriftlichen Auswertung. Für das Arbeitsprogramm 2027 war in den geprüften Landtagsunterlagen keine Landesauswertung oder zugehörige Plenardebatte auffindbar.",
    status: "noEvidence",
    reason: "Die aktuelle Bewertung bezieht sich auf das Jahresprogramm 2027. Die früheren Unterrichtungen belegen für dieses Programm noch keinen Schritt des Landes.",
    open: "Eine Landtagsunterrichtung zum EU-Arbeitsprogramm 2027, die relevante Vorhaben, betroffene Finanzmittel und Zuständigkeiten für Mecklenburg-Vorpommern nennt, sowie der Nachweis der europapolitischen Debatte im Plenum. In den Folgejahren ist der Nachweis erneut zu prüfen.",
    relatedSources: [
      ["Landtag M-V · Schriftliche Auswertung des EU-Arbeitsprogramms 2025, Drucksache 8/5227", "https://www.dokumentation.landtag-mv.de/parldok/dokument/65994/8_5227_europapolitische_schwerpunkte_des_landes_mecklenburg_vorpommern_im_jahr_2025_auswertung_des_arbeitsprogramms_2025_der_europaeischen_kommission#page=1"],
      ["Europaportal M-V · Europa-Briefings und Unterrichtung der Ausschüsse", "https://www.europa-mv.de/eu-vertretung/europa-informationen/"]
    ]
  }],
  "MV26-19-043": [{
    date: "2026-12-11",
    reviewed: "2026-12-11",
    type: "Haushalts- und Quellenprüfung",
    text: "Auf den Baltic Sea Business Day 2026 folgt die nächste Ausgabe 2028. Für das Zwischenjahr 2027 veranschlagt der Landeshaushalt 100.000 Euro für Unternehmertage. Das Format wurde 2025 bei einem Wirtschaftstag mit Lettland in Rostock genutzt.",
    sourceTitle: "Finanzministerium M-V · Haushaltsplan 2026/27, Einzelplan 03, Titel 535.61",
    url: "https://land-mv.de/sites/default/files/2026-10/Epl._03_IN01260409.pdf#page=32",
    evidence: "Für 2027 stehen im Haushaltsplan Mittel für Unternehmertage. Das Land beschreibt regionale Unternehmertage mit einzelnen Ländern als Format zwischen den Baltic Sea Business Days. Der Bericht aus dem Jahr 2025 belegt, dass ein solcher Wirtschaftstag mit Lettland stattgefunden hat.",
    status: "active",
    reason: "Das Format ist erprobt, und für das nächste Zwischenjahr sind Mittel eingeplant. Ein Partnerland, ein Termin oder ein Programm für 2027 war in den geprüften Quellen noch nicht veröffentlicht.",
    open: "Für 2027 zunächst eine Ankündigung mit Partnerland, Termin und Programm. Anschließend braucht es einen Durchführungsbericht. Dieser Nachweis ist für jedes weitere Zwischenjahr erforderlich.",
    relatedSources: [
      ["Landesregierung M-V · Regionale Unternehmertage im Zweijahresrhythmus des Baltic Sea Business Day", "https://land-mv.de/thema/aussenwirtschaft-des-landes-mecklenburg-vorpommern"],
      ["Staatskanzlei M-V · Rückblick auf den Deutsch-Lettischen Wirtschaftstag 2025", "https://land-mv.de/seite/deutsch-lettischer-wirtschaftstag"]
    ]
  }],
  "MV26-20-024": [{
    date: "2026-12-11",
    reviewed: "2026-12-11",
    type: "Quellenprüfung",
    text: "Die Beratungsstelle begleitet Betroffene rechter Gewalt und bespricht mit ihnen bei anhaltender Bedrohung mögliche Schutzmaßnahmen.",
    sourceTitle: "LOBBI M-V · Unterstützung bei rechter Gewalt und Bedrohung",
    url: "https://lobbi-mv.de/unterstuetzung/",
    evidence: "Das Landesprogramm nennt LOBBI als bestehende Beratungsstelle. Die Quellen weisen keinen Demokratieschutzfonds mit eigener Antragstellung und Finanzierung nach.",
    status: "noEvidence",
    reason: "Die Beratung ist belegt. Ein antragsfähiger Fonds, der Schutzmaßnahmen auf Grundlage einer Gefährdungseinschätzung des Landeskriminalamts bezahlt, ist bisher nicht belegt.",
    open: "Förderbedingungen, eine erreichbare Antragsstelle und ein Nachweis, dass der Fonds nach einer Gefährdungseinschätzung Schutz- oder Präventionsmaßnahmen finanzieren kann.",
    relatedSources: [
      ["Landesregierung M-V · Landesprogramm und Beratungsangebote", "https://land-mv.de/seite/landesprogramm-demokratie-und-toleranz-gemeinsam-staerken"]
    ]
  }],
  "MV26-20-026": [{
    date: "2026-12-11",
    reviewed: "2026-12-11",
    type: "Dokumentenprüfung",
    text: "Das Landesbeamtengesetz regelt die Abfrage bei Verfassungsschutz und Polizei vor Einstellungen in den Polizeivollzugsdienst.",
    sourceTitle: "Gesetz- und Verordnungsblatt M-V · Zuverlässigkeitsüberprüfung nach § 12a Landesbeamtengesetz",
    url: "https://land-mv.de/sites/default/files/2026-03/GVOBl.%20Nr.%207%20v.%2017.3.2026.pdf#page=6",
    evidence: "Die gesetzliche Regelung für die Polizei ist verkündet. Die Antwort der Landesregierung zu Extremismus im öffentlichen Dienst erläutert den bestehenden Rahmen.",
    status: "partial",
    reason: "Ein Verfahren für einen Teil der Landesbeamten ist belegt. Eine für alle Neueinstellungen geltende Regelung und deren Anwendung fehlen im öffentlichen Nachweis.",
    open: "Eine wirksame Regelung für sämtliche betroffenen Neueinstellungen und eine zusammengefasste Dokumentation der Anwendung durch die Landesbehörden.",
    relatedSources: [
      ["Landtag M-V · Antwort zu Extremismus im öffentlichen Dienst", "https://www.dokumentation.landtag-mv.de/parldok/dokument/60555/faelle_von_extremismus_im_oeffentlichen_dienst_des_landes_mecklenburg_vorpommern.pdf#page=1"]
    ]
  }],
  "MV26-20-029": [{
    date: "2026-12-11",
    reviewed: "2026-12-11",
    type: "Quellenprüfung",
    text: "Das Landesbeamtengesetz regelt Zusammensetzung und Sitzungen des Landesbeamtenausschusses. Seine Aufgaben umfassen die Mitwirkung bei allgemeinen beamtenrechtlichen Regelungen.",
    sourceTitle: "Gesetz- und Verordnungsblatt M-V · Regelungen zum Landesbeamtenausschuss",
    url: "https://land-mv.de/sites/default/files/2026-03/GVOBl.%20Nr.%207%20v.%2017.3.2026.pdf#page=24",
    evidence: "Die vorhandene Organisation des Ausschusses ist dokumentiert. Die geprüften Fundstellen belegen keine eingerichtete Clearingstelle für Zweifelsfälle der Verfassungstreue.",
    status: "noEvidence",
    reason: "Für die verbindliche Entscheidung der zugesagten Clearingstelle fehlt eine wirksame und angewandte Verfahrensgrundlage.",
    open: "Eine wirksame Regelung für Einrichtung und Besetzung sowie ein Verfahrensnachweis zur Vorlage der Erkenntnisse, der Stellungnahme aus der Anhörung und der Einschätzung der Behörde. Die Clearingstelle muss auf dieser Basis verbindlich und verhältnismäßig entscheiden.",
    relatedSources: [
      ["Landesbeamtengesetz M-V · Aufgaben und Unterausschüsse nach § 96", "https://openlex.de/mecklenburg-vorpommern/lbg-m-v/96"]
    ]
  }],
  "MV26-20-030": [{
    date: "2026-12-11",
    reviewed: "2026-12-11",
    type: "Quellenprüfung",
    text: "Im März 2026 wurden Vorschriften des Landesdisziplinarrechts geändert. Das Disziplinargesetz sieht bei einer beabsichtigten Entfernung aus dem Beamtenverhältnis weiterhin eine Disziplinarklage vor.",
    sourceTitle: "Gesetz- und Verordnungsblatt M-V · Änderung des Landesdisziplinargesetzes 2026",
    url: "https://land-mv.de/sites/default/files/2026-03/GVOBl.%20Nr.%207%20v.%2017.3.2026.pdf#page=35",
    evidence: "Das Gesetz- und Verordnungsblatt dokumentiert Änderungen des Landesdisziplinargesetzes im März 2026. § 36 regelt die Disziplinarklage bei einer beabsichtigten Entfernung aus dem Beamtenverhältnis.",
    status: "noEvidence",
    reason: "Für die zugesagte Beschleunigung sind weder eigens eingeführte Abläufe noch vergleichbare Verfahrenszeiten belegt.",
    open: "Wirksame Regelungen für die betroffenen Fälle, dokumentierte Einführung der geänderten Abläufe und anonymisierte, vergleichbar abgegrenzte Verfahrenszeiten vor und nach der Änderung.",
    relatedSources: [
      ["Landesdisziplinargesetz M-V · § 36 zur Disziplinarklage", "https://www.landesrecht.online/MV/LDG/36"]
    ]
  }],
  "MV26-20-036": [{
    date: "2026-12-11",
    reviewed: "2026-12-11",
    type: "Dokumentenprüfung",
    text: "Die Landeszentrale stellt die historischen Karten zu Mecklenburg und Vorpommern als hochauflösende digitale Kopien wieder bereit. Auf ihrer Website verlinkt sie außerdem neue Inhalte aus der politischen Bildung.",
    sourceTitle: "Landeszentrale für politische Bildung M-V · Digitale Publikationen und Angebote",
    url: "https://www.lpb-mv.de/",
    evidence: "Die wieder online verfügbaren Karten sind ein konkret belegtes digitales Angebot. Für die Reichweite in sozialen Medien fehlen vergleichbare Zahlen.",
    status: "partial",
    reason: "Ein Schritt beim Online-Angebot ist sichtbar. Ob mehr Menschen über soziale Medien erreicht werden, bleibt offen.",
    open: "Eine dokumentierte Übersicht der Ausbauschritte und vergleichbare Reichweiten- oder Aufrufzahlen für einen Ausgangszeitraum und einen späteren Zeitraum.",
    relatedSources: [
      ["Landeszentrale für politische Bildung M-V · Digitale Lehrerfortbildung", "https://www.lpb-mv.de/projekte/digitalelehrerfortbildung/"]
    ]
  }],
  "MV26-20-037-B": [{
    date: "2026-12-11",
    reviewed: "2026-12-11",
    type: "Quellenprüfung",
    text: "Das Land veröffentlicht das bestehende Programm. Bei der Sommertagung am 11. Juni 2026 in Greifswald tauschten sich mehr als 100 Menschen aus Projekten der Zivilgesellschaft, Verwaltung und weiteren Einrichtungen aus.",
    sourceTitle: "Landesregierung M-V · Landesprogramm Demokratie und Toleranz",
    url: "https://land-mv.de/seite/landesprogramm-demokratie-und-toleranz-gemeinsam-staerken",
    evidence: "Der Veranstaltungsbericht dokumentiert einen Austausch zur Demokratiearbeit.",
    status: "noEvidence",
    reason: "Ein Verfahren, das die Beiträge aus der Zivilgesellschaft mit der zugesagten Programmüberarbeitung verknüpft, und eine neue Fassung waren nicht auffindbar.",
    open: "Eine aktualisierte Programmfassung und Unterlagen, aus denen Beteiligte, Vorschläge und deren Einfluss auf das Programm hervorgehen.",
    relatedSources: [
      ["Europaportal M-V · Rückblick auf die Sommertagung des Landesprogramms 2026", "https://www.europa-mv.de/Service/veranstaltungsrueckblicke/Sommertagung-2026/"]
    ]
  }],
  "MV26-20-045": [{
    date: "2026-12-11",
    reviewed: "2026-12-11",
    type: "Dokumentenprüfung",
    text: "Ein dokumentiertes Schulprojekt zeigt, wie ein Klassenrat mit Unterstützung der Schulsozialarbeit und externer Partner eingeführt wurde.",
    sourceTitle: "RAA-Regionalzentrum und Schweriner Jugendring · Praxisbeispiel zur Einführung des Klassenrats",
    url: "https://www.demokratie-mv.de/post/klassenrat-selbst-gemacht-demokratie-und-gemeinschaft-leben",
    evidence: "Ein Beispiel für die praktische Einführung liegt vor. Das CJD-Regionalzentrum bietet Schulen Unterstützung beim Klassenrat an.",
    status: "partial",
    reason: "Die Methode wird an einzelnen Schulen eingesetzt oder vermittelt. Die verbindliche Einführung für den gesamten vorgesehenen Schulbereich ist nicht belegt.",
    open: "Eine wirksame landesweite Regelung und schulische Nachweise, dass Klassenräte im vorgesehenen Schulbereich tatsächlich und regelmäßig stattfinden.",
    relatedSources: [
      ["CJD-Regionalzentrum · Angebot für Schulen zum Klassenrat", "https://regionalzentrum-mv.cjd.de/de/regionalzentrum-vg"]
    ]
  }],
  "MV26-20-049": [{
    date: "2026-12-11",
    reviewed: "2026-12-11",
    type: "Dokumentenprüfung",
    text: "Das Bildungsministerium hat einen Modellversuch für die Klassen 5 und 6 mit einem Rahmenplan in Erprobungsfassung eingerichtet. Darin werden unter anderem Geschichte, Geografie und Sozialkunde verbunden.",
    sourceTitle: "Landtag M-V · Antwort der Landesregierung zum Modellversuch Gesellschaftswissenschaften, Drucksache 8/4670",
    url: "https://www.dokumentation.landtag-mv.de/parldok/dokument/64057/8_4670_cornelsen_schulleitungsstudie#page=14",
    evidence: "Die Einführung an Modellschulen ist belegt. Die Unterlagen beschreiben die Erprobung und den dafür vorgesehenen Stundenumfang.",
    status: "partial",
    reason: "Das Fach wird an einem Teil der Schulen erprobt. Eine verbindliche Einführung an allen im Vertrag gemeinten Schulen ist nicht belegt.",
    open: "Ein verbindlicher Rahmenplan, entsprechend geänderte Stundentafeln und eine Übersicht zum tatsächlichen Start für beide Klassenstufen an den vorgesehenen Schulen.",
    relatedSources: [
      ["Universität Rostock · Arbeit zum Modellfach und zum Unterricht", "https://www.ipv.uni-rostock.de/en/lehrstuehle-und-personal/fachdidaktik-politische-bildung/arbeitsstelle-politische-bildung-und-demokratiepaedagogik/seite/4/"]
    ]
  }],
  "MV26-20-050": [{
    date: "2026-12-11",
    reviewed: "2026-12-11",
    type: "Dokumentenprüfung",
    text: "Das Konzept des Modellversuchs beschreibt Fortbildungsinhalte, Auswahl und Freistellung der beteiligten Lehrkräfte. Es sieht mindestens zwei freigestellte Lehrkräfte je Modellschule vor.",
    sourceTitle: "Landtag M-V · Umsetzungsstrategie des Landesprogramms mit Fortbildungen für das Fach, Drucksache 7/5887",
    url: "https://www.dokumentation.landtag-mv.de/parldok/dokument/49925/landesprogramm_demokratie_und_toleranz_gemeinsam_staerken_strategie_der_landesregierung_zur_umsetzung_des_landesprogramms.pdf#page=57",
    evidence: "Die Qualifizierung wurde für den Modellversuch organisatorisch vorgesehen. Das Konzept enthält Vorgaben für die Teilnahme.",
    status: "active",
    reason: "Ein fachbezogenes Fortbildungskonzept ist belegt. Für die verbindliche Einführung fehlen öffentlich dokumentierte Durchführungen und Teilnehmerzahlen.",
    open: "Berichte des Instituts für Qualitätsentwicklung oder der Schulverwaltung mit durchgeführten Terminen, Inhalten und dokumentierten Teilnahmen der Lehrkräfte.",
    relatedSources: [
      ["Landtag M-V · Modellversuch in der fortgeschriebenen Maßnahmenübersicht, Drucksache 8/2658", "https://www.dokumentation.landtag-mv.de/parldok/dokument/58082/aktualisierung_der_strategie_und_des_massnahmenkataloges_zur_umsetzung_des_landesprogrammes_demokratie_und_toleranz_gemeinsam_staerken_ab_2023.pdf#page=78"]
    ]
  }],
  "MV26-20-070": [{
    date: "2026-12-11",
    reviewed: "2026-12-11",
    type: "Dokumentenprüfung",
    text: "Die Rostocker Gedenkstätte zeigt eine neu erarbeitete Interimsausstellung und bietet Gruppenführungen und Studientage an. In Schwerin dokumentiert das Bundesarchiv die bestehende Dauerausstellung am Demmlerplatz.",
    sourceTitle: "Landeszentrale M-V · Ausstellung und Bildungsangebote der Gedenkstätte Rostock",
    url: "https://www.lpb-mv.de/projekte/dug-rostock/",
    evidence: "In Rostock sind eine überarbeitete Zwischenlösung und Vermittlungsangebote belegt. Die Schweriner Fundstelle dokumentiert die vorhandene Ausstellung.",
    status: "partial",
    reason: "Ein Teil der Ausstellungsarbeit in Rostock ist sichtbar. Die Eröffnung der modernisierten Ausstellungen im vorgesehenen Umfang an beiden Orten ist nicht nachgewiesen.",
    open: "Eröffnungsmeldungen und Vermittlungskonzepte für die modernisierten Ausstellungen in Rostock und Schwerin, aus denen die Angebote für junge Menschen hervorgehen.",
    relatedSources: [
      ["Bundesarchiv · Dauerausstellung in Schwerin", "https://www.bundesarchiv.de/themen-entdecken/vor-ort-entdecken/ausstellungen/dauerausstellung-schwerin/"]
    ]
  }],
  "MV26-20-077": [{
    date: "2026-12-11",
    reviewed: "2026-12-11",
    type: "Quellenprüfung",
    text: "Der Fachverband ordnet die landesweiten beratenden Volksbefragungen als geplantes Instrument ein. Ein früherer Landtagsentwurf befasste sich bereits mit einer qualifizierten Volksbefragung.",
    sourceTitle: "Mehr Demokratie M-V · Einordnung der geplanten beratenden Volksbefragungen",
    url: "https://mevo.mehr-demokratie.de/presse/pms-einzelansicht/mehr-demokratie-zu-sondierungsergebnissen-in-mv-ja-zu-mehr-direkter-demokratie-nein-zu-volksbefragungen",
    evidence: "Die politische Diskussion und ein älterer Vorschlag sind dokumentiert.",
    status: "noEvidence",
    reason: "Für das zugesagte Instrument fehlt ein aktueller, wirksamer Verfahrensrahmen. Eine tatsächlich durchgeführte und ausgewertete Befragung ist nicht belegt.",
    open: "Ein wirksamer Rahmen mit Regeln zur Einleitung, Teilnahme und Auswertung sowie Unterlagen zur ersten durchgeführten Volksbefragung.",
    relatedSources: [
      ["Landtag M-V · Früherer Entwurf zur Volksbefragung, Drucksache 7/2575", "https://www.dokumentation.landtag-mv.de/parldok/dokument/41703/entwurf_eines_xx_ten1_gesetzes_zur_aenderung_der_verfassung_des_landes_mecklenburg_vorpommern.pdf#page=4"]
    ]
  }],
  "MV26-20-086": [{
    date: "2026-12-11",
    reviewed: "2026-12-11",
    type: "Dokumentenprüfung",
    text: "Das Kulturministerium organisierte am 2. Dezember mit Kultur Land MV in Ludwigslust eine offene Konferenz zur Digitalisierung in Kunst und Kultur. Das Wirtschaftsministerium dokumentiert zudem die Landesbranchenkonferenz der Kultur- und Kreativwirtschaft.",
    sourceTitle: "Kulturministerium M-V · Öffentliche Landeskulturkonferenz zur Digitalisierung am 2. Dezember 2026",
    url: "https://land-mv.de/aktuelles/presse/pressemitteilung/digitalisierung-eroeffnet-neue-perspektiven-fuer-kunst-und-kultur",
    evidence: "Für die Landeskulturkonferenz am 2. Dezember 2026 sind Thema und Durchführung belegt. Beim Wirtschaftsressort dokumentiert der öffentliche Veranstaltungshinweis Termine, kostenlose Teilnahme und einen offenen Anmeldeweg. Der Abschlussbericht bestätigt den Fachdialog.",
    status: "partial",
    reason: "Für Kultur und Wirtschaft liegen Beispiele mit nachgewiesenem Thema, Termin, öffentlichem Zugang und Durchführung vor. Für die übrigen Ressorts ist der Nachweis noch offen.",
    open: "Für jedes weitere Ministerium ein Veranstaltungsnachweis zu mindestens einem durchgeführten Fachdialog mit Datum und Thema. Eine öffentliche Einladung oder ein anderer Beleg für die Zugänglichkeit soll jeweils mit erfasst werden.",
    relatedSources: [
      ["NDR · Bericht zur Landeskulturkonferenz am Veranstaltungstag", "https://www.ndr.de/radiomv/digitalisierung-in-der-kultur-thema-der-landeskulturkonferenz%2Caudio-3632680.html"],
      ["Wirtschaftsministerium M-V · Öffentliche Einladung zur Landesbranchenkonferenz mit Anmeldung", "https://land-mv.de/aktuelles/presse/pressemitteilung/veranstaltungshinweis-die-landesbranchenkonferenz-der"],
      ["Wirtschaftsministerium M-V · Abschluss der Landesbranchenkonferenz der Kultur- und Kreativwirtschaft", "https://land-mv.de/aktuelles/presse/pressemitteilung/landesbranchenkonferenz-kultur-und-kreativwirtschaft"]
    ]
  }],
  "MV26-20-087": [{
    date: "2026-12-11",
    reviewed: "2026-12-11",
    type: "Quellenprüfung",
    text: "Die Staatskanzlei kündigte ein offenes Bürgerforum in Süderholz an. Das Projekt Bürgerräte für MV unterstützt Kommunen und das Land bei losbasierten Beteiligungsformaten.",
    sourceTitle: "Staatskanzlei M-V · Öffentliches Bürgerforum in Süderholz",
    url: "https://land-mv.de/aktuelles/presse/pressemitteilung/landesregierung-setzt-auf-buergerdialog-erstes-buergerforum",
    evidence: "Es gibt öffentliche Bürgerdialoge und Beratungsangebote für Losverfahren. Ein eingesetzter Rat bei der Ministerpräsidentin ist in diesen Quellen nicht dokumentiert.",
    status: "noEvidence",
    reason: "Für den zugesagten jährlich ausgelosten Bürgerrat fehlen ein Einsetzungsnachweis und ein dokumentiertes Losverfahren.",
    open: "Einsetzungsbeschluss oder veröffentlichte Regeln, anschließend für jedes Jahr Unterlagen zum Losverfahren, Beratungen und Empfehlungen.",
    relatedSources: [
      ["Bürgerräte für MV · Unterstützung für losbasierte Beteiligung", "https://buergerraete-mv.de/"]
    ]
  }],
  "MV26-21-N001": [{
    date: "2026-12-11",
    reviewed: "2026-12-11",
    type: "Quellenprüfung",
    text: "Die Finanzplanung enthält Schätzungen für die Jahre ab 2028. Der beschlossene Doppelhaushalt betrifft 2026 und 2027.",
    sourceTitle: "Finanzministerium M-V · Mittelfristige Finanzplanung 2025–2030, Drucksache 8/5198",
    url: "https://www.landtag-mv.de/fileadmin/1.Abteilung_P/PA4_Finanzausschuss/Dokumente_8.WP/Unterlagen_zum_Haushalt/Hpl_2026_2027/Drs08-5198.pdf#page=46",
    evidence: "Die Planung beschreibt den erwarteten Finanzbedarf. Für das erste zugesagte Haushaltsjahr 2028 liegt damit noch kein Vollzugsnachweis vor.",
    status: "noEvidence",
    reason: "Die Zusage beginnt 2028. Zum Prüfdatum lässt sich noch nicht belegen, wie die jährliche Lücke tatsächlich gedeckt wird.",
    open: "Für jedes Jahr ab 2028 der beschlossene Haushalt und später seine Abrechnung. Dabei sind dauerhafte Mehreinnahmen oder Einsparungen und eine Deckung durch neue Kredite getrennt auszuweisen.",
    relatedSources: [
      ["Finanzministerium M-V · Haushaltsplan 2026/27", "https://land-mv.de/seite/haushaltsplan-20262027"]
    ]
  }],
  "MV26-21-005": [{
    date: "2025-12-30",
    reviewed: "2026-12-11",
    type: "Haushaltsgesetz verkündet",
    text: "Das am 30. Dezember 2025 verkündete Haushaltsgesetz 2026/27 verankert ein zentrales Nachbesetzungsverfahren. Es nennt bestätigte Modernisierungs- und Optimierungskonzepte als Grundlage.",
    sourceTitle: "GVOBl. M-V 2025, Nr. 26 · § 8a Haushaltsgesetz 2026/27",
    url: "https://www.dokumentation.landtag-mv.de/parldok/dokument/69366#page=15",
    evidence: "Die gesetzliche Regelung konkretisiert eine Maßnahme zur Steuerung von Personal und Verwaltungsmodernisierung. Eine Bund-Länder-Vereinbarung vom Juni 2026 sieht weitere Schritte beim Bürokratieabbau vor.",
    status: "active",
    reason: "Einzelmaßnahmen sind belegt. Ein gemeinsames Landesprogramm, das Haushaltskonsolidierung und Modernisierung mit Zuständigkeiten und Fristen verbindet, ist noch nicht nachgewiesen.",
    open: "Ein beschlossenes Programm mit Maßnahmen, verantwortlichen Stellen, Zeitplan und erwarteten Haushaltswirkungen.",
    relatedSources: [
      ["Bundesdigitalministerium · Vereinbarung zur Verwaltungsdigitalisierung und Entbürokratisierung", "https://bmds.bund.de/aktuelles/aktuelle-meldungen/detail/bmds-und-mecklenburg-vorpommern-beschleunigen-verwaltungsdigitalisierung-gemeinsam"]
    ]
  }, {
    date: "2026-12-11",
    reviewed: "2026-12-12",
    type: "Umstellung angekündigt",
    text: "Das Finanzministerium hat den 1. Januar 2027 als Starttermin für das neue Haushalts- und Abrechnungssystem HKR 2.0 genannt. Mehr als 130 Behörden und Dienststellen sollen umstellen.",
    sourceTitle: "Finanzministerium M-V · Starttermin und Umfang der Umstellung auf HKR 2.0, 11. Dezember 2026",
    url: "https://land-mv.de/aktuelles/presse/pressemitteilung/neues-haushalts-und-abrechnungssystem-des-landes-startet-zum",
    evidence: "Die Meldung konkretisiert den Zeitplan und die Zuständigkeit für eine Modernisierungsmaßnahme im Haushaltswesen. Das Finanzministerium und die Kompetenzstelle HKR beim Landesamt für Finanzen koordinieren die Umstellung. Die amtliche Vergabebekanntmachung dokumentiert den Auftrag für das System.",
    status: "active",
    reason: "Das Land hat Einzelmaßnahmen zur Verwaltungsmodernisierung belegt. Aus der Umstellung allein lässt sich kein beschlossenes Gesamtprogramm ableiten, das diese Maßnahmen mit der Haushaltskonsolidierung verbindet.",
    open: "Ein beschlossenes Landesprogramm, das Maßnahmen zur Konsolidierung und Modernisierung, verantwortliche Stellen und einen Zeitplan nennt. Für HKR 2.0 steht der Nachweis aus, dass die angekündigte Umstellung erfolgt ist.",
    relatedSources: [
      ["Amtliche Vergabebekanntmachung · Auftrag und Leistungsumfang für HKR 2.0", "https://oeffentlichevergabe.de/api/notices/7368934e-97a8-4415-ac77-82b42166d660?format=pdf#page=1"]
    ]
  }],
  "MV26-21-014": [{
    date: "2026-12-11",
    reviewed: "2026-12-11",
    type: "Quellenprüfung",
    text: "Das Kommunale Studieninstitut bietet eine modulare Fortbildungsreihe für Führungskräfte an.",
    sourceTitle: "Kommunales Studieninstitut M-V · Fortbildungsreihe für Führungskräfte 2026",
    url: "https://www.studieninstitut-mv.de/seminare/index.php?action=details&kat=h110&mod=suche&seminar=0426H110",
    evidence: "Die Angebote dokumentieren Weiterbildung in Führung. Eine durchgeführte, gezielt auf Fehlerkultur ausgerichtete Fortbildung mit dokumentierter Teilnahme ist damit nicht belegt.",
    status: "noEvidence",
    reason: "Für das zugesagte Programm fehlt ein Nachweis, dass Führungskräfte darin den konstruktiven Umgang mit Fehlern und das Lernen daraus trainieren.",
    open: "Ein veröffentlichtes Programm mit einschlägigen Lerninhalten und Nachweise über durchgeführte Termine und Teilnahmen.",
  }],
  "MV26-21-018": [{
    date: "2026-12-11",
    reviewed: "2026-12-11",
    type: "Dokumentenprüfung",
    text: "Das Haushaltsgesetz 2026/27 regelt die zentrale Steuerung bestimmter Nachbesetzungen. Es verknüpft die Stellen unter anderem mit bestätigten Modernisierungs- und Optimierungskonzepten der Ressorts.",
    sourceTitle: "Finanzministerium M-V · Haushaltsgesetz 2026/27, § 8a zum zentralen Nachbesetzungsverfahren",
    url: "https://land-mv.de/sites/default/files/2026-09/Haushaltsplan%202026%202027.pdf#page=19",
    evidence: "Es gibt ein Verfahren zur Kontrolle von Nachbesetzungen und veröffentlichte Stellenpläne als Ausgangsmaterial.",
    status: "active",
    reason: "Ein Instrument zur Personalsteuerung ist belegt. Wie viele Stellen seit dem Ausgangsstand netto entfallen sind, ist nach der Abgrenzung des Vertrags noch nicht ausgewiesen.",
    open: "Ein veröffentlichter Ausgangsbestand und gleich abgegrenzte Folge-Stellenpläne ohne Polizei und Schule. Der Endvergleich für 2031 muss mindestens 1.000 Stellen weniger zeigen.",
    relatedSources: [
      ["Finanzministerium M-V · Haushaltsplan und Einzelpläne 2026/27", "https://land-mv.de/seite/haushaltsplan-20262027"]
    ]
  }],
  "MV26-21-019": [{
    date: "2026-12-11",
    reviewed: "2026-12-11",
    type: "Quellenprüfung",
    text: "Das Beamtenstatusgesetz erlaubt Verbeamtungen für hoheitsrechtliche Aufgaben und bestimmte Aufgaben zur Sicherung des Staates oder des öffentlichen Lebens. Der Vertrag sieht für das Land eine engere Praxis vor.",
    sourceTitle: "Bundesrecht · § 3 Beamtenstatusgesetz zur Zulässigkeit eines Beamtenverhältnisses",
    url: "https://www.gesetze-im-internet.de/beamtstg/__3.html",
    evidence: "Die bundesrechtlichen Voraussetzungen sind festgelegt. Sie belegen keine neue, ressortübergreifende Eingrenzung im Land.",
    status: "noEvidence",
    reason: "Die zugesagte wirksame Beschränkung neuer Verbeamtungen und die landesweite Anwendung sind bislang nicht öffentlich nachgewiesen.",
    open: "Eine wirksame Landesregelung mit erfassten Aufgaben und eine nach Tätigkeitsbereichen aufgeschlüsselte Übersicht neuer Verbeamtungen in allen Landesressorts.",
  }],
  "MV26-21-021": [{
    date: "2026-12-11",
    reviewed: "2026-12-11",
    type: "Dokumentenprüfung",
    text: "Die Gewerkschaft der Polizei berichtet über laufende Gespräche mit dem Finanzministerium zur amtsangemessenen Alimentation. Das Land hat 2026 außerdem ein Besoldungs- und Versorgungsanpassungsgesetz verkündet.",
    sourceTitle: "Gewerkschaft der Polizei M-V · Austausch mit dem Finanzministerium zur amtsangemessenen Alimentation",
    url: "https://www.gdp.de/mv/de/stories/2026/11/23112026-amtsangemessene-alimentation-und-41-stunden-woche-wir-bleiben-im-gespraech",
    evidence: "Der Gewerkschaftsdialog und eine Besoldungsanpassung sind belegt. Die Gewerkschaft beschreibt die Anpassung und die Reaktion auf die verfassungsrechtlichen Vorgaben als getrennte Arbeitsschritte.",
    status: "active",
    reason: "Für die Zusage ist ein erster Dialogschritt belegt. Eine Dokumentation der Gespräche mit dem Landesrechnungshof und die darauf bezogene Neuregelung fehlen im Nachweis.",
    open: "Dokumentierte Gespräche mit Gewerkschaften und Landesrechnungshof sowie eine wirksame Besoldungsregelung mit nachvollziehbarer Begründung zu den Vorgaben des Bundesverfassungsgerichts.",
    relatedSources: [
      ["Gesetz- und Verordnungsblatt M-V · Besoldungs- und Versorgungsanpassungsgesetz 2026/27/28", "https://land-mv.de/sites/default/files/2026-07/GVOBl.%20Nr.%2021%20v.%2021.7.2026.pdf#page=2"]
    ]
  }],
  "MV26-21-022": [{
    date: "2026-12-11",
    reviewed: "2026-12-11",
    type: "Dokumentenprüfung",
    text: "Die Arbeitszeitverordnung nennt im Regelfall 40 Wochenstunden. Die Gewerkschaft der Polizei dokumentiert den Austausch und ihre Einwände gegen die im Koalitionsvertrag vorgesehene Erhöhung.",
    sourceTitle: "Arbeitszeitverordnung M-V · § 3 zur regelmäßigen Wochenarbeitszeit",
    url: "https://www.landesrecht.online/MV/AZVO/3",
    evidence: "Die Rechtslage mit 40 Stunden ist belegt. Die Änderung auf 41 Stunden steht zur Beratung.",
    status: "active",
    reason: "Der Austausch über die Erhöhung läuft. Eine verkündete und in Kraft getretene Regelung mit grundsätzlich 41 Stunden ist nicht belegt.",
    open: "Eine Änderung der Arbeitszeitregelung mit 41 Stunden als Regelfall und einem Datum des Inkrafttretens.",
    relatedSources: [
      ["Gewerkschaft der Polizei M-V · Stellungnahme zur geplanten 41-Stunden-Woche", "https://www.gdp.de/mv/de/stories/2026/11/23112026-amtsangemessene-alimentation-und-41-stunden-woche-wir-bleiben-im-gespraech"]
    ]
  }],
  "MV26-21-023": [{
    date: "2026-12-11",
    reviewed: "2026-12-11",
    type: "Quellenprüfung",
    text: "Das Landesbeamtengesetz regelt Teilzeit allgemein. Im geltenden Arbeitszeitrahmen sind 40 Stunden weiterhin der Regelfall.",
    sourceTitle: "Landesbeamtengesetz M-V · § 63 zu den allgemeinen Teilzeitregeln",
    url: "https://www.haufe.de/id/norm/landesbeamtengesetz-mecklenburg-vorpommern-63-teilzeitbeschaeftigung-allgemeine-bestimmungen-43-beamtstg-HI2274873_p63.html",
    evidence: "Eine Rechtsgrundlage für Teilzeit besteht. Vollzugsunterlagen zur besonderen 40-Stunden-Option nach Anhebung der Regelarbeitszeit lagen bei der Prüfung nicht vor.",
    status: "noEvidence",
    reason: "Ob 40-Stunden-Anträge nach Einführung einer 41-Stunden-Woche wie zugesagt genehmigt werden, lässt sich anhand der bisherigen Regelung nicht bewerten.",
    open: "Eine landesweite Verfahrensregel und anonymisierte Zahlen zu 40-Stunden-Anträgen und Genehmigungen nach Einführung der neuen Regelarbeitszeit.",
    relatedSources: [
      ["Arbeitszeitverordnung M-V · Bisherige Regelarbeitszeit", "https://www.landesrecht.online/MV/AZVO/3"]
    ]
  }],
  "MV26-21-033": [{
    date: "2026-12-11",
    reviewed: "2026-12-11",
    type: "Quellenprüfung",
    text: "Die Steuerverwaltung hat im November 2026 einen KI-Chatbot gestartet. Die Rahmenstrategie des Landes sieht den Einsatz von KI in Verwaltungsprozessen vor.",
    sourceTitle: "Landesregierung M-V · KI-Chatbot MAXi in der Steuerverwaltung",
    url: "https://land-mv.de/aktuelles/presse/pressemitteilung/finanzaemter-mecklenburg-vorpommerns-starten-mit-ki-chatbot-maxi",
    evidence: "Verwaltungsprojekte zum Einsatz von KI sind belegt. Die Quellen dokumentieren keine eingesetzte, fachübergreifende Regierungskommission.",
    status: "noEvidence",
    reason: "Für die zugesagte Kommission sind Einsetzung, breite Beteiligung und Empfehlungen nicht belegt.",
    open: "Einsetzungsbeschluss mit Auftrag und Zusammensetzung, eine Dokumentation der gesellschaftlichen Beteiligung und veröffentlichte Empfehlungen für das Land.",
    relatedSources: [
      ["Landesregierung M-V · Rahmenstrategie zu Automatisierung und KI", "https://land-mv.de/sites/default/files/2026-08/Rahmenstrategie.pdf#page=22"]
    ]
  }],
  "MV26-21-040": [{
    date: "2026-12-11",
    reviewed: "2026-12-11",
    type: "Dokumentenprüfung",
    text: "Die Rahmenstrategie nennt datenbasierte Entscheidungen als Ziel. Mecklenburg-Vorpommern und Schleswig-Holstein haben zudem eine Zusammenarbeit für eine sichere und datenbasierte Verwaltung vereinbart.",
    sourceTitle: "Landesregierung M-V · Rahmenstrategie Digitalisierung und IT zu datenbasierten Entscheidungen",
    url: "https://land-mv.de/sites/default/files/2026-08/Rahmenstrategie.pdf#page=14",
    evidence: "Die Quellen belegen einen strategischen Rahmen und ressortübergreifende Vorarbeiten zum Umgang mit Daten.",
    status: "active",
    reason: "Vorarbeiten sind belegt. Eine beschlossene Landesdatenstrategie mit einem Verfahren zur Wirkungsmessung und Anwendungen bei der Mittelvergabe fehlt im Nachweis.",
    open: "Eine verabschiedete Datenstrategie mit Datengrundlagen, Zuständigkeiten und Verfahren zur Wirkungsmessung. Konkrete Finanzierungsentscheidungen müssen zeigen, wie die Daten dabei genutzt werden.",
    relatedSources: [
      ["Landesregierungen M-V und Schleswig-Holstein · Vereinbarung zur datenbasierten Verwaltung", "https://www.schleswig-holstein.de/DE/landesregierung/ministerien-behoerden/I/Presse/PI/2025/cds/251021_cds_mv-sh?nn=d8b75672-3360-45cf-8932-d30f610554b7"]
    ]
  }],
  "MV26-21-050": [{
    date: "2026-12-11",
    reviewed: "2026-12-11",
    type: "Dokumentenprüfung",
    text: "Der Staatsvertrag von Bund und Ländern schafft einen gemeinsamen Rahmen zum Austausch von Nachweisen aus Registern. Das Land arbeitet mit dem Bund an der Digitalisierung von Verwaltungsverfahren.",
    sourceTitle: "Bundesrecht · Staatsvertrag über das Nationale Once-Only-Technical-System",
    url: "https://www.gesetze-im-internet.de/nootsstvtr/BJNR1450B0025.html",
    evidence: "Rechtliche und technische Grundlagen für den Austausch zwischen Registern werden auf mehreren Ebenen aufgebaut.",
    status: "active",
    reason: "Ein gemeinsamer Rahmen ist vorhanden. Ein in Kraft getretenes Landesdigitalisierungsgesetz mit der zugesagten landesrechtlichen Regelung war in den geprüften Verkündungen nicht auffindbar.",
    open: "Das verkündete Landesdigitalisierungsgesetz mit einer wirksamen Grundlage für den Datenaustausch und eine Übersicht, welche Landesverfahren Nachweise bereits abrufen.",
    relatedSources: [
      ["Bundesdigitalministerium · Vereinbarung mit Mecklenburg-Vorpommern", "https://bmds.bund.de/aktuelles/aktuelle-meldungen/detail/bmds-und-mecklenburg-vorpommern-beschleunigen-verwaltungsdigitalisierung-gemeinsam"]
    ]
  }],
  "MV26-21-053": [{
    date: "2026-12-11",
    reviewed: "2026-12-11",
    type: "Dokumentenprüfung",
    text: "Der Bund bereitet die staatliche digitale Brieftasche d-you für Anfang 2027 vor. Unter dem Vorsitz Mecklenburg-Vorpommerns hat der IT-Planungsrat die Anbindung der Wallet an öffentliche Verwaltungsverfahren vorbereitet.",
    sourceTitle: "Bundesdigitalministerium · Staatliche EUDI-Wallet und Einführung ab Anfang 2027",
    url: "https://bmds.bund.de/themen/digitaler-staat/digitale-identitaeten/eudi-wallet",
    evidence: "Die Bundeslösung, der geplante Start und die föderale Vorbereitung des Einsatzes für Behördengänge sind dokumentiert.",
    status: "active",
    reason: "Die technische Grundlage wird vorbereitet. Eine bereits nutzbare Identifikation und Freigabe von Daten in einem Verfahren des Landes war noch nicht nachweisbar.",
    open: "Ein freigeschalteter Verwaltungsdienst in Mecklenburg-Vorpommern und ein dokumentierter Test, in dem Identifikation und Datenfreigabe mit der Wallet funktionieren.",
    relatedSources: [
      ["IT-Planungsrat · Jahresbericht zum Vorsitz Mecklenburg-Vorpommerns und zur Vorbereitung der EUDI-Wallet", "https://www.it-planungsrat.de/fileadmin/it-planungsrat/der-it-planungsrat/IT-PLR_Jahresbericht_2025-26_barrierefrei.pdf#page=14"]
    ]
  }],
  "MV26-21-055": [{
    date: "2026-12-11",
    reviewed: "2026-12-11",
    type: "Dokumentenprüfung",
    text: "Die Rahmenstrategie sieht gemeinsame Architekturvorgaben und eine daran ausgerichtete IT-Beschaffung vor. Das Land betreibt eine eigene Nextcloud-Plattform zur Zusammenarbeit.",
    sourceTitle: "Landesregierung M-V · Rahmenstrategie zu IT-Architektur und Beschaffung",
    url: "https://land-mv.de/sites/default/files/2026-08/Rahmenstrategie.pdf#page=25",
    evidence: "Es liegen Leitlinien vor, und ein quelloffener Baustein wird bereits praktisch genutzt.",
    status: "partial",
    reason: "Ein Teil des Ziels ist belegt. Eine abgestimmte Gesamtarchitektur mit gemeinsamen Schnittstellen und überprüfbaren Anforderungen an Ausfallsicherheit und digitale Eigenständigkeit ist noch nicht nachgewiesen.",
    open: "Eine veröffentlichte Architektur mit Bausteinen, Schnittstellen und Anforderungen sowie Beispiele eingeführter Anwendungen, die diese Vorgaben nachweisbar nutzen.",
    relatedSources: [
      ["EU-Kommission · Betrieb einer eigenen Nextcloud-Plattform des Landes", "https://interoperable-europe.ec.europa.eu/collection/open-source-observatory-osor/news/mecklenburg-vorpommern-transitions-open-source"]
    ]
  }],
  "MV26-21-056": [{
    date: "2026-12-11",
    reviewed: "2026-12-11",
    type: "Dokumentenprüfung",
    text: "Im September 2026 hat das Land Vereinbarungen zur Entwicklung einer gemeinsamen hybriden Cloud und eines digitalen Schul-Arbeitsplatzes auf Basis von openDesk unterzeichnet. Mit Nextcloud ist ein quelloffener Dienst bereits in Betrieb.",
    sourceTitle: "Finanzministerium M-V · Vereinbarungen zur MV-Cloud und zu openDesk",
    url: "https://land-mv.de/aktuelles/presse/pressemitteilung/mecklenburg-vorpommern-und-schwarz-digits-treiben-digitale",
    evidence: "Der Aufbau ist vertraglich vorbereitet. Ein Teil der offenen IT-Infrastruktur ist praktisch nutzbar.",
    status: "active",
    reason: "Der Aufbau der gemeinsamen Cloud ist konkret vorbereitet. Für die MV-Plattform fehlt eine Übersicht über überführte Fachverfahren und ihre Nutzung durch Kommunen.",
    open: "Ein Betriebsnachweis der gemeinsamen MV-Cloud auf Open-Source-Basis und eine laufende Übersicht migrierter Fachverfahren mit Nachweisen der Nutzung durch Kommunen.",
    relatedSources: [
      ["DVZ M-V · Open-Source-Arbeitsumgebung mit Nextcloud und openDesk", "https://www.dvz-mv.de/news/souveraenitaet-beginnt-am-arbeitsplatz"]
    ]
  }],
  "MV26-21-057": [{
    date: "2026-12-11",
    reviewed: "2026-12-11",
    type: "Quellenprüfung",
    text: "Die Rahmenstrategie sieht vor, Beschaffungen an Architekturvorgaben auszurichten und die Nachfrage der Verwaltung stärker zu bündeln.",
    sourceTitle: "Landesregierung M-V · Rahmenstrategie zur IT-Beschaffung",
    url: "https://land-mv.de/sites/default/files/2026-08/Rahmenstrategie.pdf#page=25",
    evidence: "Das Land hat Leitlinien für die Beschaffung veröffentlicht. Die geprüften Fundstellen weisen kein umfassendes Zustimmungsrecht des Digitalisierungsressorts aus.",
    status: "noEvidence",
    reason: "Die Leitlinien belegen noch keine verbindliche Zustimmungspflicht für alle IT-Beschaffungen und -Ausschreibungen des Landes.",
    open: "Eine verbindliche Regelung mit Geltungsbereich für Beschaffungen und Ausschreibungen sowie veröffentlichte Verfahrensunterlagen zum Einholen der Zustimmung.",
  }],
  "MV26-21-058": [{
    date: "2026-12-11",
    reviewed: "2026-12-11",
    type: "Dokumentenprüfung",
    text: "Die Mitglieder des kommunalen Zweckverbands eGo-MV stimmten im September 2026 dem Beitritt des Landes zu. Das kooperative E-Government organisiert bereits gemeinsame Aufgaben von Land und Kommunen.",
    sourceTitle: "Städte- und Gemeindetag M-V · Strategie EinMV und Beitritt des Landes zu eGo-MV",
    url: "https://www.stgt-mv.de/Themen/Digitalisierung/",
    evidence: "Der gemeinsame institutionelle Rahmen wird ausgebaut. Die DVZ tritt weiterhin als IT-Dienstleister des Landes auf.",
    status: "active",
    reason: "Der Schritt in eine gemeinsame Organisationsstruktur ist belegt. Eine Zusammenführung der IT-Dienstleister mit neu zugewiesenen Zuständigkeiten und gemeinsam erbrachten Leistungen ist noch nicht dokumentiert.",
    open: "Eine wirksame Organisationsregelung für die beteiligten IT-Dienstleister mit gemeinsamem Leistungskatalog und Nachweisen der tatsächlichen Leistungserbringung.",
    relatedSources: [
      ["Landesregierung M-V · Kooperatives E-Government", "https://www.mecklenburg-vorpommern.de/seite/kooperatives-e-government"],
      ["DVZ M-V · Bestehender Landes-IT-Dienstleister", "https://www.dvz-mv.de/"]
    ]
  }],
  "MV26-21-065": [{
    date: "2026-12-11",
    reviewed: "2026-12-11",
    type: "Dokumentenprüfung",
    text: "Das Land betreibt mit GeoPortal.MV eine gemeinsame Geodateninfrastruktur. Seine Rahmenstrategie sieht den weiteren Ausbau der Informationssicherheit in Landes- und Kommunalverwaltung vor.",
    sourceTitle: "Landesregierung M-V · Rahmenstrategie zu gemeinsamen Daten und Informationssicherheit",
    url: "https://land-mv.de/sites/default/files/2026-08/Rahmenstrategie.pdf#page=26",
    evidence: "Eine gemeinsame Plattform ist im Einsatz. Das Land hat Ziele für die Sicherung der Verwaltung auf beiden Ebenen veröffentlicht.",
    status: "noEvidence",
    reason: "GeoPortal.MV belegt eine bestehende gemeinsame Plattform. Die Quellen weisen keinen konkreten Einführungsschritt für zusätzlich gemeinsam genutzte Funktionen oder für abgestimmte Sicherheitsabläufe von Land und Kommunen aus.",
    open: "Ein dokumentierter Auftrag oder ein Pilot für zusätzliche gemeinsame Funktionen oder für das ebenenübergreifende Sicherheitsmanagement. Für die Erfüllung braucht es Nachweise über die tatsächlich genutzten neuen Funktionen und über angewandte Sicherheitsabläufe samt Zuständigkeiten.",
    relatedSources: [
      ["Geodateninfrastruktur M-V · Zentrale Geodatenplattform", "https://www.geoportal-mv.de/portal/Das_Portal"]
    ]
  }],
  "MV26-21-075": [{
    date: "2026-12-11",
    reviewed: "2026-12-11",
    type: "Dokumentenprüfung",
    text: "Der Landeshaushalt ermöglicht unter Voraussetzungen bis zu sechs zusätzliche Stellen für einheitliche Steuerung, Datenauswertung und die Entwicklung von IT-Fachverfahren insbesondere in der Eingliederungshilfe. Wohngeld kann bereits online beantragt werden.",
    sourceTitle: "Finanzministerium M-V · Haushaltsgesetz 2026/27, § 8 Absatz 24 zur Eingliederungshilfe",
    url: "https://land-mv.de/sites/default/files/2026-09/Haushaltsplan%202026%202027.pdf#page=19",
    evidence: "Ein konkreter rechtlicher Vorbereitungsschritt für IT-Fachverfahren in der Eingliederungshilfe ist belegt. Der Onlinezugang für Wohngeld betrifft die Antragstellung.",
    status: "active",
    reason: "Die Vorbereitung ist im Haushalt verankert. Eine im vorgesehenen Sozialbereich durchgängig eingesetzte Plattform mit einheitlichen Bearbeitungsstandards und Planungsdaten ist noch nicht nachgewiesen.",
    open: "Wirksame landesrechtliche Grundlagen, in Betrieb genommene Plattformen im vorgesehenen Sozialbereich und Nachweise über gemeinsame Bearbeitungsstandards und nutzbare Planungsdaten.",
    relatedSources: [
      ["Landesregierung M-V · Wohngeld und Online-Antrag", "https://land-mv.de/seite/wohngeld"],
      ["Bundesarbeitsministerium · Roadmap zur Digitalisierung der Sozialverwaltung", "https://www.bmas.de/DE/Soziales/Modernisierung-des-Sozialstaats/Digitalisierung-und-Modernisierung-der-Verwaltung/Digitalisierung-der-Sozialverwaltung/digitalisierung-der-sozialverwaltung-roadmap-und-naechste-schritte.html"]
    ]
  }],
  "MV26-21-076": [{
    date: "2026-12-11",
    reviewed: "2026-12-11",
    type: "Quellenprüfung",
    text: "Die Landesinformationen verweisen beim Wohngeld auf die örtlich zuständige Stelle. Beim Unterhaltsvorschuss verweist die Familieninfo des Landes auf die zuständige Unterhaltsvorschussstelle.",
    sourceTitle: "Landesregierung M-V · Zuständige Stellen für Wohngeld",
    url: "https://land-mv.de/seite/wohngeld",
    evidence: "Die bisherigen Anlaufstellen sind veröffentlicht. Ein gemeinsamer Zuständigkeitswechsel für diese Leistungen und die Eingliederungshilfe zum Landesamt ist in den geprüften Unterlagen nicht belegt.",
    status: "noEvidence",
    reason: "Für die Bündelung aller drei Leistungen beim Landesamt für Gesundheit und Soziales fehlt ein wirksamer Übertragungsnachweis.",
    open: "Rechts- oder Organisationsakte zur Übertragung aller drei Leistungen, ein Nachweis der Bearbeitung durch das Landesamt und veröffentlichte Beratungsstellen vor Ort.",
    relatedSources: [
      ["Familieninfo M-V · Beantragung von Unterhaltsvorschuss", "https://www.familieninfo-mv.de/familienleistungenmv/unterhaltsvorschuss/"],
      ["Landesamt für Gesundheit und Soziales · Bestehende Aufgaben in der Abteilung Soziales", "https://www.lagus.mv-regierung.de/Soziales/Versorgungsamt/"]
    ]
  }],
  "MV26-21-080-B": [{
    date: "2026-12-11",
    reviewed: "2026-12-11",
    type: "Quellenprüfung",
    text: "Die Geschäftsstelle veröffentlicht die bestehenden Landesverordnungen und Geschäftsordnungen der Schiedsstellen. Grundlage ist unter anderem die Landesverordnung von 2021.",
    sourceTitle: "Landesamt für Gesundheit und Soziales · Geschäftsstelle und geltende Schiedsstellenregeln",
    url: "https://www.lagus.mv-regierung.de/Service/Schiedsstellen/",
    evidence: "Der bisherige Verfahrensrahmen und die zuständige Geschäftsstelle sind dokumentiert.",
    status: "noEvidence",
    reason: "Eine wirksame Änderung des Verfahrens zur zugesagten Reform und die Umstellung des Betriebs sind in den geprüften Unterlagen nicht belegt.",
    open: "Verkündete neue Verfahrensregeln, aus denen die konkreten Änderungen hervorgehen, und öffentliche Hinweise der Schiedsstellen zur Anwendung des neuen Ablaufs.",
    relatedSources: [
      ["Gesetz- und Verordnungsblatt M-V · Schiedsstellenlandesverordnungen von 2021", "https://www.lagus.mv-regierung.de/serviceassistent/download?id=1637988#page=1"]
    ]
  }],
  "MV26-21-091": [{
    date: "2026-12-11",
    reviewed: "2026-12-11",
    type: "Dokumentenprüfung",
    text: "Die Finanzministerin hat Gespräche mit der NORD/LB angekündigt und einen ersten Gesetzentwurf bis Juni 2027 in Aussicht gestellt. Das LFI beschreibt sich weiterhin als unselbstständigen Geschäftsbereich der NORD/LB.",
    sourceTitle: "NDR · Auskunft der Finanzministerin zum geplanten Förderbank-Gesetzentwurf",
    url: "https://www.tagesschau.de/inland/regional/mecklenburgvorpommern/neue-foerderbank-in-mv-mehr-wunsch-als-wirklichkeit,mvlandtag-138.html",
    evidence: "Das Finanzministerium ist laut seiner Auskunft federführend. Es gibt einen benannten nächsten Gesetzgebungsschritt.",
    status: "active",
    reason: "Die Vorbereitung hat eine benannte Zuständigkeit und einen Zeitplan für den Entwurf. Errichtung, Überführung, Lizenz und Betrieb sind noch offen.",
    open: "Ein wirksamer Errichtungsakt für die Anstalt des öffentlichen Rechts, dokumentierte Überführung des LFI, die eigene Banklizenz und der Betriebsstart.",
    relatedSources: [
      ["Landesförderinstitut M-V · Heutige Rechtsstellung", "https://www.lfi-mv.de/ueber-uns/"]
    ]
  }],
  "MV26-21-092": [{
    date: "2026-12-11",
    reviewed: "2026-12-11",
    type: "Quellenprüfung",
    text: "Das Land bietet über die bisherige Förderstruktur bereits zinsfreie Wohnungsbaudarlehen an. Für Kommunen ist daneben der kommunale Aufbaufonds dokumentiert.",
    sourceTitle: "Landesregierung M-V · Bestehende Darlehen in der Wohnraumförderung",
    url: "https://www.land-mv.de/seite/wohnraumfoerderung",
    evidence: "Förderdarlehen und Förderkonditionen sind in der bestehenden Struktur verfügbar. Die vorgesehenen Produkte der künftigen Förderbank sind noch nicht veröffentlicht.",
    status: "noEvidence",
    reason: "Für die Zusage zählen die Darlehen der neuen Förderbank und ihre tatsächliche Vergabe an die drei Zielgruppen. Solche Produkte und Vergaben fehlen im Nachweis.",
    open: "Veröffentlichte Darlehensprodukte mit Konditionen für Bürgerinnen und Bürger, Unternehmen und Kommunen sowie Vergabedaten der neuen Förderbank.",
    relatedSources: [
      ["Landesregierung M-V · Kommunaler Aufbaufonds und Zinshilfen", "https://land-mv.de/seite/kommunale-investitionsfoerderung"],
      ["Landesförderinstitut M-V · Heutige Rechtsstellung", "https://www.lfi-mv.de/ueber-uns/"]
    ]
  }],
  "MV26-21-093": [{
    date: "2026-12-11",
    reviewed: "2026-12-11",
    type: "Dokumentenprüfung",
    text: "Das LFI bietet einen zentralen Förderfinder und ein Antragsportal. Für fachliche Fragen verweist das Portal auf die zuständigen Personen des jeweiligen Programms.",
    sourceTitle: "Landesförderinstitut M-V · Förderportal und Ansprechpersonen",
    url: "https://www.lfi-mv.de/faq-foerderportal/",
    evidence: "Es gibt einen gemeinsamen Einstieg zur Orientierung sowie Beratung innerhalb der bestehenden Förderstruktur.",
    status: "noEvidence",
    reason: "Der Förderfinder und das Portal zeigen einen bestehenden gemeinsamen Einstieg beim Landesförderinstitut. Die Quellen belegen keinen konkreten Aufbau einer zentralen Beratungsstelle der neuen Förderbank.",
    open: "Ein Einrichtungsauftrag oder eine Organisationsentscheidung zur zentralen Beratungsstelle. Für die Erfüllung müssen Privatpersonen, Unternehmen und Kommunen sie erreichen können. Zusammengefasste Beratungsvorgänge sollen ihre Nutzung belegen.",
    relatedSources: [
      ["Landesförderinstitut M-V · Förderfinder", "https://www.lfi-mv.de/foerderfinder"]
    ]
  }],
  "MV26-21-094": [{
    date: "2026-12-11",
    reviewed: "2026-12-11",
    type: "Quellenprüfung",
    text: "Das LFI bearbeitet bereits Förderungen in mehreren Bereichen. Sein Förderfinder zeigt, welche Angebote es derzeit vermittelt oder abwickelt.",
    sourceTitle: "Landesförderinstitut M-V · Bestehende Programme und Bewilligungsstruktur",
    url: "https://www.lfi-mv.de/ueber-uns/",
    evidence: "Die bestehende Bündelung beim LFI ist dokumentiert. Eine Übertragung weiterer Programme aus den 28 Bewilligungsstellen auf die neue Förderbank ist nicht belegt.",
    status: "noEvidence",
    reason: "Die Gründungsplanung weist noch keine übergegangenen Zuständigkeiten und keine zentrale Bearbeitung durch die neue Bank nach.",
    open: "Ein Verzeichnis der übertragenen Programme mit bisheriger Bewilligungsstelle, Datum des Übergangs und Nachweis der Bearbeitung durch die Förderbank.",
    relatedSources: [
      ["Landesförderinstitut M-V · Aktueller Förderfinder", "https://www.lfi-mv.de/foerderfinder"],
      ["NDR · Stand der Förderbankplanung", "https://www.tagesschau.de/inland/regional/mecklenburgvorpommern/neue-foerderbank-in-mv-mehr-wunsch-als-wirklichkeit,mvlandtag-138.html"]
    ]
  }],
  "MV26-21-095": [{
    date: "2026-12-11",
    reviewed: "2026-12-11",
    type: "Quellenprüfung",
    text: "Der Förderfinder bündelt Förderangebote nach Themen und Zielgruppen. Der Koalitionsvertrag nennt rund 300 Programme als Ausgangsgröße.",
    sourceTitle: "Landesförderinstitut M-V · Förderfinder als Übersicht der vorhandenen Angebote",
    url: "https://www.lfi-mv.de/foerderfinder",
    evidence: "Der Katalog bietet eine Orientierung. Eine landesweite Zählung mit höchstens 200 eigenständigen Programmen geht daraus nicht hervor.",
    status: "noEvidence",
    reason: "Eine nach denselben Kriterien ausgezählte Ausgangs- und Folgeliste mit nachweisbarer Verringerung war nicht auffindbar.",
    open: "Die vollständige Landesinventur mit eindeutiger Definition eines Programms, dokumentiertem Ausgangsbestand und höchstens 200 Programmen im vergleichbaren Folgebestand.",
    relatedSources: [
      ["Koalitionsvertrag · Ausgangsgröße und Zielwert", "https://spd-mv.de/uploads/bilderpool/2-Mecklenburg-Vorpommern/Wahlen-und-Kandidaturen/2026-Landtagswahlen/Koalitionsvertrag/MV-Koalition_2026_Vertrag_web.pdf#page=155"]
    ]
  }],
  "MV26-21-096": [{
    date: "2026-12-11",
    reviewed: "2026-12-11",
    type: "Quellenprüfung",
    text: "Anträge können für freigeschaltete Programme elektronisch gestellt und ihr Stand kann online eingesehen werden.",
    sourceTitle: "Landesförderinstitut M-V · Digitaler Antrag und Bearbeitungsstand im Förderportal",
    url: "https://www.lfi-mv.de/faq-foerderportal/",
    evidence: "Das Portal belegt digitale Bearbeitungsschritte. Es veröffentlicht keinen Vergleich der dafür benötigten Arbeitsstunden oder Stellenanteile.",
    status: "noEvidence",
    reason: "Aus der Digitalisierung allein lässt sich keine Halbierung des Personalaufwands ableiten. Vergleichbare Aufwandserhebungen fehlen.",
    open: "Erhobener Ausgangsaufwand und Folgeaufwand für denselben Förderprozess und einen vergleichbaren Programmumfang. Die Messung muss eine Abnahme um mindestens 50 Prozent zeigen.",
  }],
  "MV26-21-100": [{
    date: "2026-12-11",
    reviewed: "2026-12-11",
    type: "Dokumentenprüfung",
    text: "Der Bericht dokumentiert Anträge und Ergebnisse von Erprobungen zwischen März 2023 und April 2026. Als Beispiel nennt er die mehrfache Erprobung kürzerer Wahlzeiten. Das Gesetz ist weiterhin bis Ende 2028 befristet.",
    sourceTitle: "Landtag M-V · Achter Bericht zum Kommunalen Standarderprobungsgesetz, Drucksache 8/6894",
    url: "https://www.dokumentation.landtag-mv.de/parldok/dokument/72307#page=8",
    evidence: "Die Nutzung ist durch einen amtlichen Bericht belegt. Ein Landesleitfaden erklärt Kommunen das Verfahren.",
    status: "noEvidence",
    reason: "Der Bericht dokumentiert die bisherige Nutzung bis April 2026. In den verlinkten Quellen ist weder ein konkreter Entfristungsschritt noch eine nachweislich stärkere Nutzung gegenüber diesem Stand dokumentiert.",
    open: "Ein dokumentierter Entfristungsentwurf oder ein belegter Schritt zur stärkeren Nutzung. Für die Erfüllung braucht es die wirksame Aufhebung der Befristung sowie eine vergleichbare Auswertung zusätzlicher Erprobungen und ihrer Ergebnisse.",
    relatedSources: [
      ["Landesregierung M-V · Leitfaden für Kommunen", "https://land-mv.de/seite/leitfaden-fuer-kommunen"]
    ]
  }],
  "MV26-21-102": [{
    date: "2026-12-11",
    reviewed: "2026-12-11",
    type: "Dokumentenprüfung",
    text: "Bund und Land vereinbarten im Juni 2026 eine engere Zusammenarbeit bei der digitalen Rechtsetzung und beim Bürokratieabbau. Der Landtag dokumentiert, dass im Kabinett bereits ein Bürokratiecheck durchgeführt wird.",
    sourceTitle: "Bundesdigitalministerium · Digitaler Gesetzgebungskreislauf und Bürokratiecheck in M-V",
    url: "https://bmds.bund.de/aktuelles/aktuelle-meldungen/detail/bmds-und-mecklenburg-vorpommern-beschleunigen-verwaltungsdigitalisierung-gemeinsam",
    evidence: "Der bisherige Check wird genutzt. Die Vereinbarung benennt digitale Rechtsetzung und den bestehenden Check als Ansatzpunkte.",
    status: "active",
    reason: "Die digitale Weiterentwicklung ist vorbereitet. Der Einsatz einer weiterentwickelten digitalen Fassung im verbindlichen Kabinettsverfahren ist noch nicht öffentlich belegt.",
    open: "Ein verfügbares digitales Prüfverfahren für Gesetze und Verordnungen sowie Verfahrensunterlagen oder dokumentierte Fälle, in denen das Kabinett es angewandt hat.",
    relatedSources: [
      ["Landtag M-V · Plenarprotokoll zum bestehenden Bürokratiecheck", "https://www.dokumentation.landtag-mv.de/parldok/dokument/64934/8_109_plenarprotokoll_8_109.pdf#page=53"]
    ]
  }],
  "MV26-21-109": [{
    date: "2026-12-11",
    reviewed: "2026-12-11",
    type: "Dokumentenprüfung",
    text: "Der Bund hat den Bau der 2024 fertiggestellten Anbindungsleitung zum LNG-Terminal Mukran mit einer Finanzgarantie abgesichert. Hafen und Land haben außerdem einen Ausbau für schwere Offshore-Windkomponenten in Mukran angekündigt.",
    sourceTitle: "Deutscher Bundestag · Bau und Betrieb des LNG-Terminals Mukran und Bundeshilfe",
    url: "https://www.bundestag.de/presse/hib/kurzmeldungen-1232536",
    evidence: "Für Mukran sind realisierte Energieinfrastruktur und ein Beitrag des Bundes dokumentiert. Der weitere Ausbau für Offshore-Wind ist als Projekt belegt.",
    status: "partial",
    reason: "Ein Teil des Umbaus ist am Beispiel Mukran belegt. Es fehlt eine Übersicht der vorgesehenen Häfen und der mit dem Bund vereinbarten und betriebsbereiten Maßnahmen.",
    open: "Vereinbarungen mit dem Bund für die vorgesehenen Hafenstandorte und Abnahme- oder Betriebsnachweise der jeweiligen Energieinfrastruktur.",
    relatedSources: [
      ["Mukran Port · Ausbau eines Spezialterminals für die Offshore-Windenergie", "https://www.dev.mukran-port.de/de/presse/lesen/mukran-port-ruestet-sich-fuer-die-energiewende-2.html"]
    ]
  }],
  "MV26-21-120": [{
    date: "2026-12-11",
    reviewed: "2026-12-11",
    type: "Quellenprüfung",
    text: "In Güstrow arbeitet die Fachhochschule für öffentliche Verwaltung, Polizei und Rechtspflege. Der Koalitionsvertrag sieht daraus eine Hochschule für den öffentlichen Dienst mit zwei Standorten vor.",
    sourceTitle: "Landtag M-V · Bestehender Fachhochschulstandort Güstrow",
    url: "https://www.landtag-mv.de/aktuelles/artikel/informationsbesuch-bei-der-fachhochschule-fuer-oeffentliche-verwaltung-polizei-und-rechtspflege-des-landes-mecklenburg-vorpommern-in-guestrow",
    evidence: "Der vorhandene Hochschulbetrieb in Güstrow ist dokumentiert. Ein Organisationsakt für die geplante Hochschule war nicht auffindbar.",
    status: "noEvidence",
    reason: "Für die organisatorische Einrichtung der neuen Hochschule oder den vorgesehenen Betrieb an beiden Standorten fehlt ein Nachweis.",
    open: "Ein Gründungs- oder Umwandlungsakt und veröffentlichte Lehr- und Weiterbildungsprogramme mit tatsächlich aufgenommenem Betrieb in Güstrow und Schwerin.",
  }],
  "MV26-21-121": [{
    date: "2026-12-11",
    reviewed: "2026-12-11",
    type: "Dokumentenprüfung",
    text: "Die fachtheoretische Ausbildung von Finanzwirtinnen und Finanzwirten findet bereits in Güstrow statt. Die Außenstelle gehört organisatorisch zur Norddeutschen Akademie für Finanzen und Steuerrecht Hamburg.",
    sourceTitle: "Finanzverwaltung M-V · Ausbildungsflyer mit Lehrstandort Güstrow",
    url: "https://karriere-in-mv.de/files/studienplatz/149/flyer2026-rz-2.pdf#page=2",
    evidence: "Unterricht in Mecklenburg-Vorpommern ist belegt. Die norddeutsche Akademie ist weiterhin als Träger der Außenstelle benannt.",
    status: "noEvidence",
    reason: "Der Lehrbetrieb in Güstrow ist bereits vorhanden. Die Quellen weisen keinen konkreten Schritt aus, der die Ausbildung organisatorisch von der Norddeutschen Akademie auf Mecklenburg-Vorpommern überträgt.",
    open: "Ein dokumentierter Verhandlungs- oder Beschlussschritt zur organisatorischen Rückübertragung. Für die Erfüllung braucht es den wirksamen Übergang und mindestens einen in Mecklenburg-Vorpommern unter neuer Trägerschaft unterrichteten Ausbildungsjahrgang.",
    relatedSources: [
      ["Finanzbehörde Hamburg · Aufgaben und Organisation der Norddeutschen Akademie", "https://www.hamburg.de/politik-und-verwaltung/behoerden/finanzbehoerde/einrichtungen/norddeutsche-akademie-fuer-finanzen-und-steuerrecht-hamburg-noa"]
    ]
  }],
  "MV26-21-122": [{
    date: "2026-12-11",
    reviewed: "2026-12-11",
    type: "Quellenprüfung",
    text: "Die amtlichen Ausbildungsinformationen nennen Güstrow für die theoretische Steuerausbildung. Der Koalitionsvertrag sieht für Schwerin künftig auch Fortbildungen und Aufstiegsstudiengänge vor.",
    sourceTitle: "Finanzverwaltung M-V · Ausbildungsflyer mit Lehrstandort Güstrow",
    url: "https://karriere-in-mv.de/files/studienplatz/149/flyer2026-rz-2.pdf#page=2",
    evidence: "Die bestehenden Ausbildungsstrukturen sind dokumentiert. Die Quellen belegen keinen Start der drei vorgesehenen Angebote am Standort Schwerin.",
    status: "noEvidence",
    reason: "Für Schwerin fehlen Nachweise über die Aufnahme der Steuerausbildung, der vorgesehenen Fortbildungen und der Aufstiegsstudiengänge.",
    open: "Veröffentlichte Ausbildungs- und Studienpläne sowie Nachweise über Lehrveranstaltungen oder durchgeführte Fortbildungen in allen drei Bereichen am Standort Schwerin.",
    relatedSources: [
      ["Koalitionsvertrag · Geplante Angebote für den Standort Schwerin", "https://spd-mv.de/uploads/bilderpool/2-Mecklenburg-Vorpommern/Wahlen-und-Kandidaturen/2026-Landtagswahlen/Koalitionsvertrag/MV-Koalition_2026_Vertrag_web.pdf#page=157"]
    ]
  }],
  "MV26-21-124": [{
    date: "2026-12-11",
    reviewed: "2026-12-11",
    type: "Quellenprüfung",
    text: "Das Steuerportal führt die bestehenden Finanzämter auf. Der Landesflyer unterscheidet die Finanzämter von ihren Außenstellen.",
    sourceTitle: "Finanzministerium M-V · Finanzämter und Außenstellen",
    url: "https://www.steuerportal-mv.de/Finanzaemter/",
    evidence: "Die Fundstellen dokumentieren den Standortbestand. Für zusätzliche gemeinsame Leitungsstrukturen und eine Einsparung auf der Führungsebene fehlen veröffentlichte Daten.",
    status: "noEvidence",
    reason: "Der Erhalt der Standorte kann als Ausgangsstand erfasst werden. Die zugesagte neue Leitungsstruktur und ihr Einspareffekt sind noch nicht nachgewiesen.",
    open: "Ein wirksamer Organisationsplan für die gemeinsame Leitung, die Bestätigung aller weiter betriebenen Standorte und ein vergleichbarer Vorher-Nachher-Nachweis für Stellen oder Aufwand auf Leitungsebene.",
    relatedSources: [
      ["Karriereportal M-V · Übersicht der Finanzämter und Außenstellen", "https://karriere-in-mv.de/files/studienplatz/149/flyer2026-rz-2.pdf#page=2"]
    ]
  }],
  "MV26-01-001": [{
    date: "2026-12-11",
    reviewed: "2026-12-11",
    type: "Quellenprüfung",
    text: "Das Land hat bereits Konzepte für Industrie und maritime Wirtschaft veröffentlicht. Die Koalition will sie zu einer gemeinsamen Strategie bis 2035 zusammenführen.",
    sourceTitle: "Investorenportal M-V · Strategien und Branchenkonzepte",
    url: "https://www.investorenportal-mv.de/de/aktuelle-broschueren/index.html",
    evidence: "Die vorhandenen Konzepte bilden den Ausgangspunkt. In den geprüften Quellen ist kein Arbeitsschritt zur ressortübergreifenden Zusammenführung dokumentiert.",
    status: "noEvidence",
    reason: "Der gemeinsame Beschluss und die Abdeckung der im Vertrag genannten Branchen und Querschnittsthemen lassen sich noch nicht prüfen.",
    open: "Ein Entwurf oder Auftrag zur Zusammenführung und schließlich der Beschluss mit veröffentlichter Standort- und Industriestrategie 2035.",
    relatedSources: [
      ["SPD Mecklenburg-Vorpommern · Koalitionsvertrag und industriepolitisches Vorhaben", "https://spd-mv.de/koalitionsvertrag-mv-2026-rot-rot-gruen"]
    ]
  }],
  "MV26-01-002": [{
    date: "2026-12-11",
    reviewed: "2026-12-11",
    type: "Quellenprüfung",
    text: "Die Clusterplattform beschreibt bestehende Netzwerke und Unterstützungsstrukturen im Land.",
    sourceTitle: "Clusterplattform Deutschland · Netzwerke in Mecklenburg-Vorpommern",
    url: "https://www.clusterplattform.de/CLUSTER/Redaktion/DE/Standardartikel/Cluster_Laender/mecklenburg-vorpommern_lang.html",
    evidence: "Die Darstellung belegt die Ausgangslage. Ein gemeinsames Organisationskonzept zur Bündelung der Branchennetzwerke ist in den geprüften Quellen nicht dokumentiert.",
    status: "noEvidence",
    reason: "Aus der Übersicht geht keine verbindliche Aufteilung gemeinsamer Aufgaben zwischen den Netzwerken hervor.",
    open: "Ein landesseitig beschlossenes Konzept, das die beteiligten Netzwerke, gemeinsame Aufgaben und Zuständigkeiten benennt."
  }],
  "MV26-01-019": [{
    date: "2026-12-11",
    reviewed: "2026-12-11",
    type: "Quellenprüfung",
    text: "Bund und Land arbeiten an der Verwaltungsdigitalisierung. Der NOOTS-Staatsvertrag schafft eine Grundlage für den behördenübergreifenden Abruf von Nachweisen.",
    sourceTitle: "Bundesdigitalministerium · Digitalisierungsvereinbarung mit Mecklenburg-Vorpommern",
    url: "https://bmds.bund.de/aktuelles/aktuelle-meldungen/detail/bmds-und-mecklenburg-vorpommern-beschleunigen-verwaltungsdigitalisierung-gemeinsam",
    evidence: "Der Staatsvertrag und die Zusammenarbeit sind belegt. Der Jahresbericht des IT-Planungsrats dokumentiert Arbeiten am Nachweisabruf.",
    status: "active",
    reason: "Die Grundlagen für den Datenaustausch sind in Arbeit. Für Unternehmen in Mecklenburg-Vorpommern fehlt ein belegter Anwendungsfall, in dem eine erneute Einreichung entfällt.",
    open: "Eine Liste der eingeführten Landesverfahren und Betriebsnachweise, aus denen hervorgeht, welche Unternehmensdaten Behörden rechtmäßig erneut nutzen.",
    relatedSources: [
      ["Bundesrecht · NOOTS-Staatsvertrag", "https://www.gesetze-im-internet.de/nootsstvtr/BJNR1450B0025.html"],
      ["IT-Planungsrat · Jahresbericht 2025/26", "https://www.it-planungsrat.de/fileadmin/it-planungsrat/der-it-planungsrat/IT-PLR_Jahresbericht_2025-26_barrierefrei.pdf"]
    ]
  }],
  "MV26-01-020": [{
    date: "2026-12-11",
    reviewed: "2026-12-11",
    type: "Quellenprüfung",
    text: "Das MV-Serviceportal bündelt Informationen und Online-Dienste. Baurechtliche Anträge sind ein Beispiel für Leistungen mit digitalem Antragsweg.",
    sourceTitle: "Landesregierung M-V · Neustart des MV-Serviceportals",
    url: "https://land-mv.de/aktuelles/presse/pressemitteilung/mv-serviceportal-startet-mit-neuem-design-moderner",
    evidence: "Der im November gemeldete Neustart und konkrete digitale Antragswege sind belegt.",
    status: "partial",
    reason: "Ein gemeinsamer digitaler Zugang besteht für einen Teil der Leistungen. Eine durchgehende Zuständigkeit derselben Ansprechperson ist bei Verfahren mit mehreren Behörden noch nicht nachgewiesen.",
    open: "Ein Abgleich mit dem vollständigen Leistungsverzeichnis sowie dokumentierte, behördenübergreifende Fälle mit derselben Ansprechperson während des gesamten Vorgangs.",
    relatedSources: [
      ["Landesregierung M-V · Bauformulare und digitale Antragstellung", "https://land-mv.de/seite/bauformulare"]
    ]
  }],
  "MV26-01-028": [{
    date: "2026-12-11",
    reviewed: "2026-12-11",
    type: "Quellenprüfung",
    text: "Die Kammern sammeln Rückmeldungen zum Abbau von Pflichten. Ein erstes Bürokratieentlastungsgesetz wurde im Juli verkündet.",
    sourceTitle: "IHK zu Schwerin · Rückmeldungen zur Reduzierung von Pflichten im Landesrecht",
    url: "https://www.ihk.de/schwerin/recht/aktuelles/bab-rueckmeldung-zur-pflichtenreduzierung-im-landesrecht-7176178",
    evidence: "Die Beteiligung zur weiteren Entlastung ist dokumentiert. Das Juli-Gesetz ist der Bezugspunkt für zusätzliche Streichungen.",
    status: "active",
    reason: "Die Prüfung weiterer Pflichten läuft. Ein zusätzliches in Kraft getretenes Gesetz mit nachweisbarem Abbau der Berichtspflichten ist noch offen.",
    open: "Fundstelle und Inkrafttreten des weiteren Gesetzes sowie ein Vergleich, der die aufgehobenen Berichts-, Dokumentations- und Nachweispflichten einzeln nennt.",
    relatedSources: [
      ["Gesetz- und Verordnungsblatt M-V · Erstes Bürokratieentlastungsgesetz", "https://land-mv.de/sites/default/files/2026-07/GVOBl.%20Nr.%2021%20v.%2021.7.2026.pdf#page=39"]
    ]
  }],
  "MV26-01-032": [{
    date: "2026-12-11",
    reviewed: "2026-12-11",
    type: "Quellenprüfung",
    text: "Die bisherige Bioökonomiestrategie legt Maßnahmen für die Nutzung biologischer Rohstoffe fest.",
    sourceTitle: "Landtag M-V · Bioökonomiestrategie, Drucksache 8/3820",
    url: "https://www.dokumentation.landtag-mv.de/parldok/dokument/60997/biooekonomiestrategie_fuer_mecklenburg_vorpommern.pdf#page=2",
    evidence: "Die vorhandene Strategie und Aktivitäten zur Bioökonomie sind dokumentiert. Daraus geht kein Auftrag für die zugesagte Folgestrategie hervor.",
    status: "noEvidence",
    reason: "Für die Fortentwicklung zur Kohlenstoff- und Kreislaufwirtschaft fehlt ein konkreter öffentlicher Nachweis.",
    open: "Ein Auftrag oder Entwurf zur Fortschreibung und die beschlossene, veröffentlichte Folgestrategie mit konkreten Maßnahmen für beide Bereiche.",
    relatedSources: [
      ["Bioökonomie.de · Länderüberblick Mecklenburg-Vorpommern", "https://biooekonomie.de/beitraege/mecklenburg-vorpommern"]
    ]
  }],
  "MV26-01-035": [{
    date: "2026-12-11",
    reviewed: "2026-12-11",
    type: "Quellenprüfung",
    text: "Das Technologie-Beratungs-Institut dokumentiert die laufende Innovationsstrategie und ihren Transfer in die Praxis.",
    sourceTitle: "Technologie-Beratungs-Institut M-V · Regionale Innovationsstrategie 2021–2027",
    url: "https://www.tbi-mv.de/kommunikationsplattform-und-transfer/regionale-innovationsstrategie.html",
    evidence: "Instrumente für die Umsetzung der laufenden Strategie sind öffentlich beschrieben. Der Bericht zum Umsetzungsstand und eine Nachfolgestrategie für 2028 bis 2034 waren in den geprüften Quellen noch nicht auffindbar.",
    status: "active",
    reason: "Die bestehende Strategie wird bearbeitet. Die beiden für das Prüfkriterium erforderlichen Veröffentlichungen sind noch nicht belegt.",
    open: "Ein Bericht über Maßnahmen und Ergebnisse der laufenden Strategie und die veröffentlichte Fortschreibung für 2028 bis 2034.",
    relatedSources: [
      ["Landesregierung M-V · Innovation und Transfer", "https://land-mv.de/thema/innovation-und-transfer"]
    ]
  }],
  "MV26-01-053": [{
    date: "2026-12-11",
    reviewed: "2026-12-11",
    type: "Quellenprüfung",
    text: "BioCon Valley dokumentiert den bestehenden Masterplan und seine Handlungsfelder für die Gesundheitswirtschaft.",
    sourceTitle: "BioCon Valley · Masterplan Gesundheitswirtschaft M-V 2030",
    url: "https://www.bioconvalley.org/gesundheitsland-mecklenburg-vorpommern/masterplan-gesundheitswirtschaft-mv-2030",
    evidence: "Der bisherige Masterplan ist veröffentlicht. Ein konkretes Verfahren zur angekündigten Fortschreibung ist in den geprüften Quellen nicht dokumentiert.",
    status: "noEvidence",
    reason: "Der vorhandene Plan belegt die Ausgangslage. Ein Beschluss über aktualisierte Schwerpunkte und Maßnahmen fehlt.",
    open: "Ein dokumentierter Fortschreibungsauftrag oder Entwurf und der Beschluss über den aktualisierten Masterplan."
  }],
  "MV26-01-071": [{
    date: "2026-12-11",
    reviewed: "2026-12-11",
    type: "Quellenprüfung",
    text: "Die bisherige energiepolitische Konzeption des Landes ist veröffentlicht. Der Bund arbeitet mit eigenen Szenarien für die künftige Stromversorgung.",
    sourceTitle: "Landtag M-V · Energiepolitische Konzeption des Landes",
    url: "https://www.dokumentation.landtag-mv.de/parldok/dokument/35742/energiepolitische_konzeption_fuer_mecklenburg_vorpommern.pdf#page=1",
    evidence: "Das bisherige Landeskonzept und die bundesweiten Planungsgrundlagen sind dokumentiert.",
    status: "noEvidence",
    reason: "Eine veröffentlichte Arbeit an einer Landesfortschreibung, die die neue bundesweite Bedarfs- und Erzeugungsanalyse übernimmt, ist in den geprüften Quellen nicht belegt.",
    open: "Eine veröffentlichte Fortschreibung, die die zugrunde gelegte Bundesanalyse nennt und ihre Folgen für die Landesplanung erklärt."
  }],
  "MV26-01-077": [{
    date: "2026-12-11",
    reviewed: "2026-12-11",
    type: "Quellenprüfung",
    text: "Die Regionalplanung in Vorpommern dokumentiert den zweiten Entwurf. Das Land stellt öffentliche Beteiligungsverfahren zu Regionalplänen bereit.",
    sourceTitle: "Regionaler Planungsverband Vorpommern · Stand der Regionalplanung",
    url: "https://www.rpv-vorpommern.de/regionalplanung",
    evidence: "Formelle Beteiligung und die zugrunde liegenden Planungsunterlagen sind belegt. Für Bürgerforen vor wesentlichen Entscheidungen fehlen konkrete Nachweise in den geprüften Verfahrensunterlagen.",
    status: "noEvidence",
    reason: "Die laufende Regionalplanung ermöglicht Stellungnahmen. Ein konkreter Schritt zur Einrichtung der zugesagten Bürgerforen ist in den verlinkten Planungsunterlagen nicht dokumentiert.",
    open: "Eine Einladung, Terminankündigung oder ein Auftrag für ein Bürgerforum zur jeweiligen Planfortschreibung. Für die Erfüllung müssen Termine und Protokolle zeigen, dass die Foren vor den wesentlichen Planungsentscheidungen stattgefunden haben.",
    relatedSources: [
      ["Beteiligungsserver M-V · Öffentliche Planungsverfahren", "https://mv.beteiligung-bonline.de/"]
    ]
  }],
  "MV26-01-099": [{
    date: "2026-12-11",
    reviewed: "2026-12-11",
    type: "Quellenprüfung",
    text: "Das Land hat im April die Kriterien für Zielabweichungen bei Freiflächen-Solarvorhaben angepasst. Die Fortschreibung des Landesraumentwicklungsprogramms läuft.",
    sourceTitle: "Investorenportal M-V · Landesweite Kriterien für Freiflächen-Photovoltaik",
    url: "https://www.investorenportal-mv.de/de/aktuelle-meldungen/2026/staerkung-der-solarenergie/index.html",
    evidence: "Landesweit veröffentlichte Kriterien ermöglichen in bestimmten Fällen Abweichungen vom gültigen Programm. Das Land führt weiterhin den geltenden Plan von 2016.",
    status: "partial",
    reason: "Für einen Teil der Solarvorhaben liegen bereits landesweit nutzbare Regeln vor. Der neue Landesplan und ein einheitlicher Solarenergieerlass sind noch nicht belegt.",
    open: "Das wirksame fortgeschriebene Landesraumentwicklungsprogramm und der landesweite Erlass mit den Regeln für die Planung von Solarvorhaben.",
    relatedSources: [
      ["Landesregierung M-V · Landesraumentwicklungsprogramm und Fortschreibung", "https://land-mv.de/landesregierung/WM/lep"]
    ]
  }],
  "MV26-01-101": [{
    date: "2026-12-11",
    reviewed: "2026-12-11",
    type: "Quellenprüfung",
    text: "Die Landesregierung verwies 2025 für Artikel 10 auf den Bund. Das 2026 in Kraft getretene Klimaverträglichkeitsgesetz des Landes gibt Dach- und Gebäudeflächen für Solaranlagen Vorrang.",
    sourceTitle: "Landtag M-V · Photovoltaik auf Landesliegenschaften und Artikel 10, Drucksache 8/4833",
    url: "https://www.dokumentation.landtag-mv.de/parldok/dokument/64360/8_4833_photovoltaik_auf_liegenschaften_des_landes_und_umsetzung_artikel_10_eu_richtlinie_2024_1275#page=2",
    evidence: "Die EU-Vorgaben und die allgemeine Priorität im Landesgesetz sind dokumentiert. Die geprüften Landesunterlagen weisen keine verbindliche Umsetzung der gebäudebezogenen Anforderungen aus Artikel 10 aus.",
    status: "noEvidence",
    reason: "Eine allgemeine Priorität für Dachflächen regelt noch nicht, welche Gebäude ab wann mit Solaranlagen ausgestattet werden müssen.",
    open: "Eine wirksame Umsetzungsregelung oder verbindliche Vollzugsvorgabe mit betroffenen Gebäuden, Fristen, Ausnahmen und zuständigen Stellen.",
    relatedSources: [
      ["EUR-Lex · Richtlinie (EU) 2024/1275, Artikel 10", "https://eur-lex.europa.eu/eli/dir/2024/1275/oj/deu"],
      ["EU-Amtsblatt · Deutsche Originalfassung der Richtlinie als PDF, Kopie bei Wikimedia Commons", "https://upload.wikimedia.org/wikipedia/commons/e/e4/OJ_L_202401275_of_2024_-_DE_German.pdf"],
      ["Landesrecht M-V · § 10 des Klimaverträglichkeitsgesetzes", "https://www.landesrecht-mv.de/bsmv/document/jlr-NNLMV0000B5FB"]
    ]
  }],
  "MV26-01-102": [{
    date: "2026-12-11",
    reviewed: "2026-12-11",
    type: "Quellenprüfung",
    text: "Das Bundesgesetz regelt Lade- und Leitungsinfrastruktur für Stellplätze in oder an Gebäuden. Die EU-Richtlinie sieht auch Solaranlagen auf bestimmten neuen überdachten Parkplätzen vor.",
    sourceTitle: "Bundesrecht · Gebäude-Elektromobilitätsinfrastruktur-Gesetz",
    url: "https://www.gesetze-im-internet.de/geig/GEIG.pdf#page=4",
    evidence: "Für einen Teil der Stellflächen gelten bundesrechtliche Ladeanforderungen. Eine wirksame Regelung im Zuständigkeitsbereich des Landes, die auch den einschlägigen Solarstandard abdeckt, ist in den geprüften Unterlagen nicht belegt.",
    status: "partial",
    reason: "Der Teil zur Ladeinfrastruktur ist für die vom Bundesgesetz erfassten Fälle geregelt. Für den Solarteil und die Verbindung beider Anforderungen fehlt der Nachweis.",
    open: "Eine verbindliche Zuordnung von Solar- und Ladeanforderungen zu den betroffenen großen Parkflächen einschließlich Schwellen, Fristen und Vollzug.",
    relatedSources: [
      ["EUR-Lex · Richtlinie (EU) 2024/1275, Artikel 10 und 14", "https://eur-lex.europa.eu/eli/dir/2024/1275/oj/deu"],
      ["EU-Amtsblatt · Deutsche Originalfassung der Richtlinie als PDF, Kopie bei Wikimedia Commons", "https://upload.wikimedia.org/wikipedia/commons/e/e4/OJ_L_202401275_of_2024_-_DE_German.pdf"]
    ]
  }],
  "MV26-01-105": [{
    date: "2026-12-11",
    reviewed: "2026-12-11",
    type: "Quellenprüfung",
    text: "Die Landesregierung weist für 2021 bis 2025 rund 758 Hektar für neu errichtete Freiflächenanlagen mit gemeldeter Fläche aus. Das Statistische Amt erfasst außerdem landwirtschaftliche Flächen.",
    sourceTitle: "Landtag M-V · Flächenangaben zu errichteten Freiflächenanlagen, Drucksache 8/6223",
    url: "https://www.dokumentation.landtag-mv.de/parldok/dokument/70197#page=6",
    evidence: "Die Landtagsangabe ist eine Teilmenge mit Flächenmeldungen und betrifft Zubauten. Sie weist den vollständigen Bestand auf landwirtschaftlicher Nutzfläche nicht aus.",
    status: "noEvidence",
    reason: "Mit den Daten lässt sich nicht belastbar berechnen, ob der Anteil zum Prüfdatum höchstens 1,5 Prozent beträgt.",
    open: "Eine landesweite Bestandszahl für Freiflächen-Photovoltaik auf landwirtschaftlicher Nutzfläche und die gesamte landwirtschaftliche Nutzfläche mit einheitlichem Bezugsjahr und gleicher Flächendefinition.",
    relatedSources: [
      ["Statistisches Amt M-V · Flächenerhebung nach Art der tatsächlichen Nutzung", "https://www.laiv-mv.de/Statistik/Presse-und-Service/Pressemitteilungen/?id=224991&processor=processor.sa.pressemitteilung"]
    ]
  }],
  "MV26-01-108": [{
    date: "2026-12-11",
    reviewed: "2026-12-11",
    type: "Quellenprüfung",
    text: "Die Förderbank ist Gegenstand politischer Planung. Die Landesenergie- und Klimaschutzagentur berät bereits zur Beteiligung an Energievorhaben.",
    sourceTitle: "NDR · Geplante Landesförderbank und Zeitplan",
    url: "https://www.tagesschau.de/inland/regional/mecklenburgvorpommern/neue-foerderbank-in-mv-mehr-wunsch-als-wirklichkeit,mvlandtag-138.html",
    evidence: "Die Quellen dokumentieren den Aufbau der Bank als Vorhaben und bestehende Beratung. Ein konkretes zinsverbilligtes Darlehen für Bürgerbeteiligungen ist darin nicht beschrieben.",
    status: "noEvidence",
    reason: "Für das zugesagte Darlehensprodukt sind weder veröffentlichte Konditionen noch ein Antragsweg belegt.",
    open: "Ein verfügbares Produkt der Förderbank mit Zinsvergünstigung, förderfähigen Bürgerbeteiligungen, Antragsbedingungen und geöffnetem Antragsweg.",
    relatedSources: [
      ["LEKA M-V · Beratung zu Beteiligung und erneuerbaren Energien", "https://www.leka-mv.de/kommunalberatung/"]
    ]
  }],
  "MV26-01-136": [{
    date: "2026-12-11",
    reviewed: "2026-12-11",
    type: "Quellenprüfung",
    text: "§ 14d EnWG verpflichtet erfasste Verteilernetzbetreiber, Netzausbaupläne vorzulegen. Für das Netz der WEMAG ist ein Plan öffentlich abrufbar.",
    sourceTitle: "Bundesrecht · § 14d Energiewirtschaftsgesetz zu Verteilernetzausbauplänen",
    url: "https://www.gesetze-im-internet.de/enwg_2005/__14d.html",
    evidence: "Planungspflichten und die Veröffentlichung konkreter Pläne sind belegt. Aus der bundesrechtlichen Vorlagepflicht ergibt sich kein Nachweis einer Genehmigung der Pläne durch das Land.",
    status: "noEvidence",
    reason: "Die Pflicht zur Vorlage von Netzausbauplänen und einzelne veröffentlichte Pläne belegen das bestehende Verfahren. Die Quellen weisen keinen konkreten Schritt zu einer verbindlicheren Genehmigung der Pläne durch das Land aus.",
    open: "Ein dokumentierter Vorschlag oder Verfahrensentwurf für die Landesgenehmigung. Für die Erfüllung zählen eine wirksame Regelung mit Anforderungen und Zuständigkeit sowie nach diesem Verfahren genehmigte Pläne.",
    relatedSources: [
      ["VNBdigital · Netzbetreiberprofil und Netzausbauplan WEMAG Netz", "https://www.vnbdigital.de/vnb/719"]
    ]
  }],
  "MV26-01-159": [{
    date: "2026-12-11",
    reviewed: "2026-12-11",
    type: "Quellenprüfung",
    text: "Das Land fördert einen Hafenentwicklungsplan für Rostock und eine Offshore-Studie mit Bezug zu Rostock und Mukran. Daneben gibt es einzelne gemeinsame betriebliche Vereinbarungen.",
    sourceTitle: "Rostock Port · Geförderter Hafenentwicklungsplan 2050 und Offshore-Studie",
    url: "https://www.rostock-port.de/aktuelles/aktuelle-meldungen/news/rostock-land-foerdert-hafenentwicklungsplan-und-studie-zur-offshore-windindustrie",
    evidence: "Die Förderung und die Arbeit an einzelnen Hafenprojekten sind dokumentiert. Für die landesweite Strategie mit Rollen und Zusammenarbeit aller erfassten Häfen fehlt ein eigener Beleg.",
    status: "noEvidence",
    reason: "Die örtlichen und thematischen Vorarbeiten sind sichtbar. Eine daraus abgeleitete Landesstrategie mit gemeinsamen Maßnahmen ist noch nicht belegt.",
    open: "Eine beschlossene Landesstrategie mit Profilen und gemeinsamen Maßnahmen sowie Projektberichte, die erste Schritte aus ihr belegen.",
    relatedSources: [
      ["Koalitionsvertrag · Landeshafenstrategie", "https://spd-mv.de/uploads/bilderpool/2-Mecklenburg-Vorpommern/Wahlen-und-Kandidaturen/2026-Landtagswahlen/Koalitionsvertrag/MV-Koalition_2026_Vertrag_web.pdf#page=25"]
    ]
  }],
  "MV26-01-177-B": [{
    date: "2026-12-11",
    reviewed: "2026-12-11",
    type: "Quellenprüfung",
    text: "Das Breitbandkompetenzzentrum verweist auf das bundesweite Portal für digitale Anträge zur Nutzung öffentlicher Verkehrswege.",
    sourceTitle: "Breitbandkompetenzzentrum M-V · Breitbandportal für Mecklenburg-Vorpommern",
    url: "https://www.breitband-mv.de/breitbandportal-mv",
    evidence: "Der Portalzugang und der elektronische Antragsweg sind dokumentiert. Die FAQ beschreiben Grenzen bei Bearbeitung und Bescheiden im Portal.",
    status: "partial",
    reason: "Ein Teil des vorgesehenen digitalen Ablaufs steht zur Verfügung. Für die landesweite Nutzung und den vollständigen vorgesehenen Anwendungsbereich fehlen dokumentierte Fälle.",
    open: "Eine Übersicht der angeschlossenen Stellen und tatsächlich bearbeitete Fälle für die vorgesehenen Breitband- und Mobilfunkverfahren einschließlich der Genehmigungsschritte.",
    relatedSources: [
      ["Breitband-Portal · FAQ zum Antrag und zur Bearbeitung", "https://www.breitband-portal.de/faqs/"]
    ]
  }],
  "MV26-01-202": [{
    date: "2026-12-11",
    reviewed: "2026-12-11",
    type: "Quellenprüfung",
    text: "Der Tourismusverband veröffentlicht die bestehende Landestourismuskonzeption und dokumentiert ihre Entwicklung.",
    sourceTitle: "Tourismusverband M-V · Landestourismuskonzeption",
    url: "https://strategie.tourismus.mv/landestourismuskonzeption",
    evidence: "Die bisherige Konzeption und ihre Beteiligungsverfahren sind belegt. Ein neuer Fortschreibungsprozess für die aktuelle Zusage ist in den geprüften Quellen nicht dokumentiert.",
    status: "noEvidence",
    reason: "Der Ausgangsstand ist sichtbar. Ein neuer Beschluss mit Beteiligungsnachweisen ist noch offen.",
    open: "Eine verabschiedete Fortschreibung und Dialogunterlagen zur Beteiligung von Tourismuswirtschaft, Sozialpartnern, Verbänden und Kommunen."
  }],
  "MV26-01-206": [{
    date: "2026-12-11",
    reviewed: "2026-12-11",
    type: "Quellenprüfung",
    text: "Die Satzungsunterlagen fassen die beteiligten Orte auf Usedom und Wolgast zu einem gemeinsamen Erhebungsgebiet zusammen. Die Abgabepflicht knüpft dort an den gewöhnlichen Aufenthalt im gesamten Erhebungsgebiet an.",
    sourceTitle: "Gemeinde Koserow · Satzungsunterlagen zur gemeinsamen Kurabgabe, §§ 1–3",
    url: "https://sessionnet.wolgast.de/sessionnet/buergerinfo/getfile.php?id=116572&type=do#page=1",
    evidence: "Wer im erfassten Verbund wohnt, gilt nach dieser Regelung auch in anderen erfassten Orten grundsätzlich als ansässig. Wolgast erläutert die Anwendung der gemeinsamen Abgabe und der UsedomCard.",
    status: "partial",
    reason: "Für den Verbund Usedom und Wolgast ist eine ortsübergreifende Lösung dokumentiert. Außerhalb des Verbunds fehlt ein entsprechender Nachweis.",
    open: "Weitere wirksame kommunale Satzungen und Hinweise zur Anwendung für Einwohner in den übrigen betroffenen Nachbarorten.",
    relatedSources: [
      ["Stadt Wolgast · Einführung und Anwendung der gemeinsamen Kurabgabe", "https://www.wolgast.de/fileadmin/Dateien/Tourismus/Kurabgabe/Einf%C3%BChrung_der_Kurabgabe_2025.pdf#page=1"]
    ]
  }],
  "MV26-01-209": [{
    date: "2026-12-11",
    reviewed: "2026-12-11",
    type: "Quellenprüfung",
    text: "Die Fachkräftestrategie beschreibt mehrere Handlungsfelder. Für die Gewinnung von Fachkräften aus dem Ausland gibt es eine eigene Strategie und eine zentrale Ausländerbehörde.",
    sourceTitle: "Landesregierung M-V · Fachkräftestrategie des Landes",
    url: "https://land-mv.de/seite/fachkraeftestrategie-mecklenburg-vorpommern",
    evidence: "Die Strategien und die zuständige Stelle für das beschleunigte Fachkräfteverfahren sind dokumentiert. Arbeitgebervertreter haben ein Handout zur Zuwanderungsstrategie veröffentlicht.",
    status: "partial",
    reason: "Eine Reihe von Maßnahmen und Partnerbeiträgen ist belegt. Die umfassende Fortschreibung mit einer nachvollziehbaren Bilanz über alle vereinbarten Handlungsfelder fehlt noch.",
    open: "Eine fortgeschriebene Strategie mit Zuwanderung, Ausbildung, Weiterbildung, Berufseinstieg und Erwerbsbeteiligung sowie ein Bericht, der die umgesetzten Maßnahmen und Partner je Handlungsfeld zuordnet.",
    relatedSources: [
      ["Landesamt für innere Verwaltung · Zentrale Ausländerbehörde für Fachkräfteeinwanderung", "https://www.laiv-mv.de/Migration/FKE/"],
      ["Unternehmerverband M-V · Handout zur Fachkräftezuwanderungsstrategie", "https://www.vumv.de/aktuelles/artikel/unternehmenshandout-zur-fachkraeftezuwanderungsstrategie-fuer-das-land-mecklenburg-vorpommern.html"]
    ]
  }],
  "MV26-01-213": [{
    date: "2026-12-11",
    reviewed: "2026-12-11",
    type: "Quellenprüfung",
    text: "In Schwerin hat ein Bauabschnitt der Neuen Mitte begonnen. Das Land nennt für den Bildungsstandort ein Investitionsvolumen von rund 140 Millionen Euro und weist die vorgesehenen Landesmittel gesondert aus.",
    sourceTitle: "Landesregierung M-V · Spatenstich und geplante Investitionen in Schwerin",
    url: "https://land-mv.de/aktuelles/presse/pressemitteilung/140-millionen-euro-fuer-die-zukunft-der-fachkraefteausbildung",
    evidence: "Der Spatenstich und die Projektfinanzierung sind dokumentiert. Die Pressemitteilung weist kein landesweites Abrechnungsergebnis aus.",
    status: "active",
    reason: "Ein einschlägiges Vorhaben läuft. Aus geplanten Projektkosten lässt sich die Summe der tatsächlich getätigten Investitionen noch nicht ableiten.",
    open: "Eine landesweite Liste abgerechneter Investitionen in berufliche Schulen und handwerkliche Bildungszentren, mit Finanzierungsanteilen und einmaliger Zählung je Projekt bis 2037."
  }],
  "MV26-01-215": [{
    date: "2026-12-11",
    reviewed: "2026-12-11",
    type: "Quellenprüfung",
    text: "Die Bundesagentur führt Standorte in Mecklenburg-Vorpommern auf. Eine Landtagsantwort beschreibt die Zusammenarbeit beim Übergang von der Schule in den Beruf.",
    sourceTitle: "Bundesagentur für Arbeit · Standorte der Jugendberufsagenturen im Norden",
    url: "https://www.arbeitsagentur.de/vor-ort/datei/jugendberufsagenturen-rd-nord_ba267688.pdf#page=2",
    evidence: "Die Bundesagentur führt Standorte auf. In der Landtagsantwort 8/4189 beschreibt das Land seine Koordination des Landeskonzepts und den Austausch mit den regionalen Arbeitsbündnissen. Als regionales Beispiel nennt die Antwort das Staatliche Schulamt Greifswald als Partner der Jugendberufsagentur in Vorpommern-Greifswald.",
    status: "partial",
    reason: "Die Koordination durch das Land und ein Beispiel für seine Mitwirkung vor Ort sind dokumentiert. Die Unterstützung bei der Einrichtung ist noch nicht für alle sechs Landkreise und zwei kreisfreien Städte nachvollziehbar.",
    open: "Für jeden Kreis und jede kreisfreie Stadt ein Beleg über Art und Zeitpunkt der Landesunterstützung bei der Einrichtung. Eine aktuelle Standortübersicht soll zusätzlich zeigen, welche Agenturen tatsächlich arbeiten.",
    relatedSources: [
      ["Landtag M-V · Beteiligte Stellen und Unterstützung des Landes, Drucksache 8/4189, S. 2–3", "https://www.dokumentation.landtag-mv.de/parldok/dokument/62733#page=3"]
    ]
  }],
  "MV26-01-216": [{
    date: "2026-12-11",
    reviewed: "2026-12-11",
    type: "Quellenprüfung",
    text: "Das Land informiert über Berufsorientierung an Schulen. Die Arbeitsagentur dokumentiert Angebote wie die betriebliche Einstiegsqualifizierung.",
    sourceTitle: "Landesregierung M-V · Bestehende Angebote zur beruflichen Orientierung",
    url: "https://land-mv.de/seite/berufliche-orientierung",
    evidence: "Angebote für praktische Erfahrungen bestehen bereits. Die geprüften Quellen weisen kein gemeinsam eingerichtetes freiwilliges berufliches Orientierungsjahr aus.",
    status: "noEvidence",
    reason: "Für das eigene Jahresangebot sind noch keine Plätze oder Teilnahmen belegt.",
    open: "Ein mit Handwerk, Kammern, Betrieben und Arbeitsagentur eingerichtetes Angebot sowie dokumentierte Plätze und erste Teilnahmen.",
    relatedSources: [
      ["Bundesagentur für Arbeit · Überblicksheft Mecklenburg-Vorpommern", "https://www.arbeitsagentur.de/bildung/datei/ueberblicksheft-mecklenburg-vorpommern-2025_ba023884.pdf#page=37"]
    ]
  }],
  "MV26-01-217": [{
    date: "2026-12-11",
    reviewed: "2026-12-11",
    type: "Quellenprüfung",
    text: "Die Handwerkskammer bietet die Prämie für freiwillige Ferienpraktika im Handwerk an. Eine Landtagsantwort erklärt die bisherige Eingrenzung.",
    sourceTitle: "Handwerkskammer Ostmecklenburg-Vorpommern · Antrag auf Praktikumsprämie",
    url: "https://www.hwk-omv.de/artikel/ferienpraktikum-18%2C0%2C2529.html",
    evidence: "Für Handwerksberufe gibt es einen Antragsweg und bewilligte Prämien. Die geprüften Förderbedingungen weisen keine Öffnung für andere duale Berufe aus.",
    status: "noEvidence",
    reason: "Der Nachweis zum bestehenden Handwerksprogramm liegt vor. Für die zugesagte Erweiterung fehlen geänderte Förderbedingungen und Fälle.",
    open: "Wirksame Förderbedingungen für weitere duale Ausbildungsberufe sowie erste Anträge oder Bewilligungen in diesen Berufen.",
    relatedSources: [
      ["Landtag M-V · Umsetzung der Handwerksprämie, Drucksache 8/4602", "https://www.dokumentation.landtag-mv.de/parldok/dokument/63835/praktikumspraemie_im_handwerk_einfuehrung_umsetzung_und_akzeptanz.pdf#page=4"]
    ]
  }],
  "MV26-01-218": [{
    date: "2026-12-11",
    reviewed: "2026-12-11",
    type: "Quellenprüfung",
    text: "Das Zukunftsbündnis hat sich mit beruflicher Orientierung und dem Übergang in Ausbildung befasst. Für das Handwerk bestehen Förderbedingungen für Ferienpraktika.",
    sourceTitle: "Landtag M-V · Vereinbarungen des Zukunftsbündnisses zur Berufsorientierung, Drucksache 8/3638",
    url: "https://www.dokumentation.landtag-mv.de/parldok/dokument/60397/vereinbarungen_des_zukunftsbuendnisses_am_5_april_2024.pdf#page=6",
    evidence: "Die bisherigen Vereinbarungen und das Handwerksprogramm bilden die Grundlage. In den geprüften Unterlagen ist kein landesweit einheitliches, mit dem Bündnis erarbeitetes Modell dokumentiert.",
    status: "noEvidence",
    reason: "Eine gemeinsame Regelung der Fördervoraussetzungen für das zugesagte Modell ist noch nicht nachweisbar.",
    open: "Eine öffentliche Vereinbarung oder ein fertiges Modell mit landesweit einheitlichen Fördervoraussetzungen und dokumentierter Mitwirkung des Zukunftsbündnisses.",
    relatedSources: [
      ["Handwerkskammer Ostmecklenburg-Vorpommern · Bedingungen der bestehenden Prämie", "https://www.hwk-omv.de/artikel/ferienpraktikum-18%2C0%2C2529.html"]
    ]
  }],
  "MV26-01-220": [{
    date: "2026-12-11",
    reviewed: "2026-12-11",
    type: "Quellenprüfung",
    text: "Der Koalitionsvertrag kündigt ein zinsloses Darlehen von 1.000 Euro für den Beginn der ersten Ausbildung an.",
    sourceTitle: "Koalitionsvertrag · Starthilfe zum Beginn der ersten Ausbildung",
    url: "https://uv-mv.de/wp-content/uploads/2026/11/Koalitionsvertrag_2026-2031.pdf#page=26",
    evidence: "Die Zusage ist veröffentlicht. Im geprüften Förderangebot des Landes waren keine Konditionen oder Antragsunterlagen für dieses Darlehen auffindbar.",
    status: "noEvidence",
    reason: "Die tatsächliche Verfügbarkeit der Starthilfe ist noch nicht belegt.",
    open: "Ein geöffnetes Antragsangebot mit 1.000 Euro Darlehensbetrag, Zinsfreiheit, Voraussetzungen zur ersten Ausbildung und Rückzahlungsbedingungen.",
    relatedSources: [
      ["Landesförderinstitut M-V · Förderfinder", "https://www.lfi-mv.de/foerderfinder"]
    ]
  }],
  "MV26-01-224": [{
    date: "2026-12-11",
    reviewed: "2026-12-11",
    type: "Quellenprüfung",
    text: "Der Ideenaufruf von MV works dokumentiert Projekte, in denen Betriebe den Einsatz von KI und damit verbundene Lernbedarfe bearbeiten.",
    sourceTitle: "MV works · Projektbeispiele aus dem Ideenaufruf zu KI",
    url: "https://www.mv-works.de/projekte-im-betrieb/ki",
    evidence: "Erste arbeitsbezogene Projekte sind dokumentiert. Die geprüfte Fachkräftestrategie weist die zugesagte Fortschreibung mit systematischen KI-Qualifizierungsmaßnahmen noch nicht aus.",
    status: "noEvidence",
    reason: "Die betrieblichen KI-Projekte zeigen Ansatzpunkte für Qualifizierung. Die Quellen dokumentieren keinen Arbeitsauftrag oder Entwurf, der die systematische KI-Qualifizierung in der Fachkräftestrategie und den Arbeitsmarktkonzepten mit den Sozialpartnern verankert.",
    open: "Ein dokumentierter Arbeitsauftrag oder Entwurf mit Mitwirkung der Sozialpartner. Für die Erfüllung braucht es fortgeschriebene Strategie- und Konzeptfassungen mit konkreten Maßnahmen zur KI-Qualifizierung.",
    relatedSources: [
      ["Landesregierung M-V · Fachkräftestrategie", "https://land-mv.de/seite/fachkraeftestrategie-mecklenburg-vorpommern"]
    ]
  }],
  "MV26-01-226": [{
    date: "2026-12-11",
    reviewed: "2026-12-11",
    type: "Quellenprüfung",
    text: "Das Zentrum ist in Rostock erreichbar. Es veröffentlicht Informationen zu Erstgesprächen, vertiefter Beratung und Projekten, in denen Unternehmen gemeinsam mit Forschenden an ihren Daten arbeiten.",
    sourceTitle: "Zentrum für Künstliche Intelligenz in M-V · Leistungen und Kontakt in Rostock",
    url: "https://www.ki-mv.de/leistungen/",
    evidence: "Leistungsangebot und Kontakt sind veröffentlicht. Rückblicke belegen durchgeführte Workshops mit Betrieben und Branchenpartnern.",
    status: "partial",
    reason: "Der Zugang und ein Teil der praktischen Arbeit sind belegt. Für tatsächlich durchgeführte betriebliche Einzelberatungen oder Projektbegleitungen fehlen in den geprüften Unterlagen belastbare Fallnachweise.",
    open: "Ein Tätigkeitsbericht oder konkrete, bei Bedarf anonymisierte Beispiele durchgeführter Unternehmensberatungen und Begleitungen.",
    relatedSources: [
      ["KI MV · Workshop-Rückblicke und Veranstaltungen", "https://www.ki-mv.de/aktuelles/"],
      ["Universität Rostock · Angekündigte dauerhafte Finanzierung des Zentrums", "https://www.uni-rostock.de/universitaet/kommunikation-und-aktuelles/medieninformationen/detailansicht/n/rostocker-ki-zentrum-bekommt-eine-dauerhafte-perspektive-286723/"]
    ]
  }],
  "MV26-01-255-C": [{
    date: "2026-12-11",
    reviewed: "2026-12-11",
    type: "Quellenprüfung",
    text: "Das Land veröffentlicht die derzeit geltenden Vergaberegeln und Anwendungshilfen. Ein früherer Gesetzentwurf zu höheren Anwendungsgrenzen erreichte keine wirksame Neuregelung.",
    sourceTitle: "Landesregierung M-V · Vergaberecht und aktuelle Anwendungshinweise",
    url: "https://land-mv.de/seite/oeffentliches-auftragswesen",
    evidence: "Aktuelle Vergabeunterlagen und ein älterer Gesetzesvorschlag sind dokumentiert. Ein wirksamer Gesetzeswechsel im Sinne der aktuellen Zusage ist in den geprüften Quellen nicht belegt.",
    status: "noEvidence",
    reason: "Eine Prüfung der Vereinfachungen und des Erhalts der Standards setzt eine geltende Neufassung mit Begründung voraus.",
    open: "Eine verkündete und in Kraft getretene Neuregelung mit Synopse und Begründung, die Änderungen bei Verfahren, Tariftreue und weiteren Standards ausweist.",
    relatedSources: [
      ["Landtag M-V · Früherer Entwurf zur Änderung des Tariftreue- und Vergabegesetzes", "https://www.dokumentation.landtag-mv.de/parldok/dokument/66610#page=3"]
    ]
  }],
  "MV26-01-275": [{
    date: "2026-12-11",
    reviewed: "2026-12-11",
    type: "Quellenprüfung",
    text: "Die Landesregierung beschreibt die laufende Fortschreibung. Der bislang geltende Plan stammt von 2016.",
    sourceTitle: "Landesregierung M-V · Landesraumentwicklungsprogramm und Fortschreibung",
    url: "https://land-mv.de/landesregierung/WM/lep",
    evidence: "Der formale Fortschreibungsprozess ist öffentlich dokumentiert. Das Land hat noch kein verbindliches neues Programm mit abschließender Abwägung veröffentlicht.",
    status: "active",
    reason: "Die Fortschreibung befindet sich im Verfahren. Die Beschlussfassung und der Nachweis, welche Beiträge in das Ergebnis eingegangen sind, stehen noch aus.",
    open: "Das verbindliche neue Landesraumentwicklungsprogramm mit Beteiligungsunterlagen und Abwägung zu eingegangenen Stellungnahmen."
  }],
  "MV26-01-278": [{
    date: "2026-12-11",
    reviewed: "2026-12-11",
    type: "Quellenprüfung",
    text: "Das Land hat Änderungen der Landesbauordnung verkündet. Beteiligungsverfahren und ein Förderportal sind online zugänglich.",
    sourceTitle: "Gesetz- und Verordnungsblatt M-V · Bürokratieentlastung und Änderungen der Landesbauordnung",
    url: "https://land-mv.de/sites/default/files/2026-07/GVOBl.%20Nr.%2021%20v.%2021.7.2026.pdf#page=52",
    evidence: "Rechtsänderungen und genutzte digitale Beteiligungswege sind belegt. Das Förderportal dokumentiert einen digitalen Antragsweg. Eine inhaltliche Anpassung der Förderung an gemeinsame Planungsziele und vergleichbare Zeitdaten gehen daraus noch nicht hervor.",
    status: "partial",
    reason: "Die Modernisierung umfasst bereits rechtliche und digitale Bausteine. Die Veränderung der Förderpraxis und die Beschleunigungswirkung sind noch nicht vollständig belegt.",
    open: "Dokumentierte Änderungen der Förderverfahren mit Bezug zu gemeinsamen Planungszielen, Nutzungsdaten zu digitalen Planungswegen und vergleichbare Bearbeitungszeiten.",
    relatedSources: [
      ["Beteiligungsserver M-V · Digitale Planungsverfahren", "https://mv.beteiligung-bonline.de/"],
      ["Landesförderinstitut M-V · Förderportal und Online-Antrag", "https://www.lfi-mv.de/faq-foerderportal/"],
      ["Landesregierung M-V · Digitale Antragstellung für Bauvorhaben", "https://land-mv.de/seite/bauformulare"]
    ]
  }],
  "MV26-02-001": [{
    date: "2026-12-15",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "Die Beitragsfreiheit wird in den aktuellen Informationen des Landes und des Landkreises als geltende Regelung ausgewiesen.",
    sourceTitle: "Land · FAQ",
    url: "https://www.land-mv.de/thema/kindertagesfoerderung",
    evidence: "Für November bis Mitte Dezember 2026 führen das Land und der Landkreis Nordwestmecklenburg die Freistellung von regulären Elternbeiträgen als laufende Regelung. Eine Stichprobe tatsächlicher Abrechnungen im Berichtszeitraum fehlt. Verpflegungskosten gehören nicht zum Prüfkriterium.",
    status: "partial",
    reason: "Die Beitragsfreiheit wird in den aktuellen Informationen des Landes und des Landkreises als geltende Regelung ausgewiesen.",
    open: "Stichproben zu tatsächlich erhobenen regulären Elternbeiträgen im Zeitraum November bis Mitte Dezember.",
    relatedSources: [
      ["Landkreis · Hortbetreuung", "https://www.nordwestmecklenburg.de/de/kindertagesstaetten-und-kindertagespflege-detail/leistung/343/hortbetreuung.html"]
    ]
  }],
  "MV26-02-008": [{
    date: "2026-12-08",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "Das Ministerium berichtet über regionale Runde Tische zur Kita-Standortplanung.",
    sourceTitle: "Bildungsministerium · Runde Tische",
    url: "https://www.land-mv.de/aktuelles/presse/pressemitteilung/drese-gute-betreuungsangebote-mecklenburg-vorpommern-sichern-und",
    evidence: "Für den 8. Dezember 2026 berichtet die Ministerin von gemeinsamer Arbeit mit Kommunen und Trägern an standortbezogenen Lösungen an regionalen Runden Tischen. Für die Abdeckung fehlen datierte Protokolle oder Beratungsberichte nach Region.",
    status: "partial",
    reason: "Das Ministerium berichtet über regionale Runde Tische zur Kita-Standortplanung.",
    open: "Datierte Beratungsberichte oder Protokolle zeigen, welche Regionen erreicht und welche Standorte beraten wurden."
  }],
  "MV26-02-013": [{
    date: "2026-12-15",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "Landesrahmenvertrag und Arbeitshilfen sind öffentlich zugänglich.",
    sourceTitle: "LAGuS · Landesrahmenvertrag",
    url: "https://www.lagus.mv-regierung.de/LJA/Personaleinsatz-Kita/",
    evidence: "Das LAGuS stellt Vertrag und Arbeitshilfen bereit. Die Auswertung ist als Aufgabe des für 2027 vorgesehenen Kita-Pakts benannt. Es fehlen eine dokumentierte Beauftragung oder Durchführung der zugesagten Evaluation und später ihr Ergebnis.",
    status: "noEvidence",
    reason: "Landesrahmenvertrag und Arbeitshilfen sind öffentlich zugänglich.",
    open: "Dokumentierte Beauftragung oder Durchführung der Evaluation und ein veröffentlichter Ergebnisbericht.",
    relatedSources: [
      ["Paritätischer · Zukunftspakt", "https://www.paritaet-mv.de/fachinformationen/details/landesregierung-und-iniatioren-des-volksbegehrens-verstaendigen-sich-auf-zukunftsplan-kita"]
    ]
  }],
  "MV26-02-014": [{
    date: "2026-07-21",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "Die verkündete KiföG-Novelle ändert unter anderem Fachkraft-Kind-Verhältnisse.",
    sourceTitle: "GVOBl. 2026 Nr. 21, S. 760",
    url: "https://land-mv.de/sites/default/files/2026-07/GVOBl.%20Nr.%2021%20v.%2021.7.2026.pdf#page=80",
    evidence: "Die veröffentlichte KiföG-Novelle regelt unter anderem Fachkraft-Kind-Verhältnisse. Die im Vertrag gesondert genannte Prüfung eines gesetzlichen Mindestpersonalschlüssels ist im Quellenstand nur als Aufgabe benannt. Ein Prüfauftrag mit Arbeitsstand oder ein Ergebnisbericht zu dieser Option fehlt.",
    status: "noEvidence",
    reason: "Die verkündete KiföG-Novelle ändert unter anderem Fachkraft-Kind-Verhältnisse.",
    open: "Ein gesonderter Arbeitsstand oder Ergebnisbericht zur Prüfung eines gesetzlichen Mindestpersonalschlüssels.",
    relatedSources: [
      ["Koalitionsvertrag · Prüfauftrag, PDF-S. 36", "https://spd-mv.de/uploads/bilderpool/2-Mecklenburg-Vorpommern/Wahlen-und-Kandidaturen/2026-Landtagswahlen/Koalitionsvertrag/MV-Koalition_2026_Vertrag_web.pdf#page=36"]
    ]
  }],
  "MV26-02-015": [{
    date: "2026-12-08",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "Für die Standortplanung nutzt das Land eine Bevölkerungsprognose und arbeitet mit Kommunen und Trägern.",
    sourceTitle: "Bildungsministerium · Prognose und Planung",
    url: "https://www.land-mv.de/aktuelles/presse/pressemitteilung/drese-gute-betreuungsangebote-mecklenburg-vorpommern-sichern-und",
    evidence: "Das Ministerium berichtet am 8. Dezember über die landesweite Prognose bis 2040 und die Arbeit mit Kommunen und Trägern an Standortlösungen. Vergleichbare regionale Personalprognosen, beschlossene Maßnahmen und Berichte zur Beschäftigungswirkung bleiben offen.",
    status: "active",
    reason: "Für die Standortplanung nutzt das Land eine Bevölkerungsprognose und arbeitet mit Kommunen und Trägern.",
    open: "Regionale Personalprognosen, beschlossene Maßnahmen und Nachweise über ihre Beschäftigungswirkung."
  }],
  "MV26-02-017": [{
    date: "2026-07-21",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "Die Novelle regelt die digitale Erfassung der tatsächlichen An- und Abwesenheiten ab 2027.",
    sourceTitle: "GVOBl. 2026 Nr. 21, S. 762",
    url: "https://land-mv.de/sites/default/files/2026-07/GVOBl.%20Nr.%2021%20v.%2021.7.2026.pdf#page=82",
    evidence: "Die Novelle schreibt die digitale Erfassung der tatsächlichen An- und Abwesenheiten ab 2027 vor. Der Erhebungsrahmen ist damit gesetzlich festgelegt. Eine Auswertung der erhobenen Daten, die möglichen Anpassungsbedarf ableitet, steht aus.",
    status: "active",
    reason: "Die Novelle regelt die digitale Erfassung der tatsächlichen An- und Abwesenheiten ab 2027.",
    open: "Eine Auswertung tatsächlich erhobener Daten und ein daraus abgeleitetes Ergebnis zum Anpassungsbedarf.",
    relatedSources: [
      ["Landtag · Drucksache 8/6314, Begründung zur Erhebung", "https://www.dokumentation.landtag-mv.de/parldok/dokument/70614#page=41"]
    ],
    checklist: [
      { title: "Erfassung der tatsächlichen Betreuungszeiten gesetzlich geregelt", detail: "Die Änderung legt den Beginn der digitalen Erfassung ab 2027 fest.", source: 0 },
      { title: "Erfasste Betreuungszeiten ausgewertet", detail: "Eine Veröffentlichung legt die Ergebnisse der Auswertung vor." },
      { title: "Änderungsbedarf dokumentiert", detail: "Aus dem Bericht geht hervor, ob und welche Änderungen nötig sind." }
    ]
  }],
  "MV26-02-020": [{
    date: "2026-12-15",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "Das Land stellt die verbindliche Bildungskonzeption bereit.",
    sourceTitle: "Land · Frühkindliche Bildung",
    url: "https://land-mv.de/seite/fruehkindliche-bildung",
    evidence: "Das Land veröffentlicht die verbindliche Bildungskonzeption und erläutert ihre Anwendung. Eine beauftragte oder laufende Evaluation dieser Konzeption und das zugesagte Ergebnis waren in den geprüften Materialien nicht dokumentiert.",
    status: "noEvidence",
    reason: "Das Land stellt die verbindliche Bildungskonzeption bereit.",
    open: "Ein dokumentierter Auftrag oder Arbeitsstand der Evaluation und ein veröffentlichtes Ergebnis."
  }],
  "MV26-02-021": [{
    date: "2026-12-15",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "Die Quellen dokumentieren einzelne Übergangsformate und fachlichen Austausch.",
    sourceTitle: "Schwerin · Vorlesetag",
    url: "https://mobil.schwerin.de/news/vorlesetag-2026/",
    evidence: "Die Grundschule Nord in Neubrandenburg dokumentiert ein Übergangsprojekt mit Kita-Kindern als Ausgangsstand. Schwerin kündigte für den 20. November 2026 ein gemeinsames Vorleseangebot an. Der Grundschulverband hatte für den 3. Dezember einen Fachaustausch zu Übergangsmodellen angesetzt. Durchführung, Reichweite und gegenüber dem Bestand verstetigte Kooperationen bleiben zu belegen.",
    status: "active",
    reason: "Die Quellen dokumentieren einzelne Übergangsformate und fachlichen Austausch.",
    open: "Nachweise zur Durchführung der angekündigten Formate, zur Reichweite und zu dauerhaft ausgebauten Kooperationen.",
    relatedSources: [
      ["Grundschulverband · Fachaustausch", "https://grundschulverband.de/termine/kloenschnack-im-norden-schulvorbereitung-ist-teamsache-aber-spielen-kita-und-grundschule-im-selben-team/"],
      ["Service-Learning · Praxisbeispiel Neubrandenburg", "https://www.servicelearning.de/mut-mach-aktionen"]
    ]
  }],
  "MV26-02-022": [{
    date: "2026-11-20",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "Die Lesereise MV belegt ein landesweites Angebot zur frühen Sprach- und Leseförderung.",
    sourceTitle: "Bildungsministerium · Lesereise MV",
    url: "https://land-mv.de/aktuelles/presse/pressemitteilung/drese-lesefoerderung-beginnt-lange-vor-der-einschulung",
    evidence: "Am 20. November nennt das Ministerium die „Lesereise MV“ als landesweites Angebot für Vier- bis Fünfjährige mit Lernplattform und Fortbildungen. Belegt ist der Teil zur frühen Sprach- und Leseförderung. Für frühe Mathematik und Medienkompetenz fehlen gesonderte Angebote mit Reichweitenangaben.",
    status: "partial",
    reason: "Die Lesereise MV belegt ein landesweites Angebot zur frühen Sprach- und Leseförderung.",
    open: "Konkrete Angebote zur frühen Mathematik und Medienbildung samt Angaben zu ihrer Reichweite.",
    checklist: [
      { title: "Landesweites Angebot zur frühen Sprach- und Leseförderung dokumentiert", detail: "Die Lesereise MV richtet sich an Vier- bis Fünfjährige.", source: 0 },
      { title: "Frühe Mathematikangebote samt Reichweite belegt", detail: "Unterlagen zeigen die teilnehmenden Einrichtungen oder Kinder." },
      { title: "Angebote zur frühen Medienbildung samt Reichweite belegt", detail: "Unterlagen zeigen die teilnehmenden Einrichtungen oder Kinder." }
    ]
  }],
  "MV26-02-026": [{
    date: "2026-12-15",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "Das Land dokumentiert einen Sprachpilot und beschreibt bestehende Einschulungsuntersuchungen.",
    sourceTitle: "Land · Spracherprobung",
    url: "https://www.regierung-mv.de/Landesregierung/em/Aktuell/?id=222666&processor=processor.sa.pressemitteilung",
    evidence: "In Sprach-Kitas wird ein Instrument zur Sprachstandserfassung erprobt. Die Hinweise zur Einschulung beschreiben die Nutzung von Beobachtungen und schulärztlichen Ergebnissen. Ein auf die zugesagte Verknüpfung bezogenes Prüfverfahren oder Ergebnis ist daraus nicht ersichtlich.",
    status: "noEvidence",
    reason: "Das Land dokumentiert einen Sprachpilot und beschreibt bestehende Einschulungsuntersuchungen.",
    open: "Ein Arbeitsstand oder Ergebnis, das ausdrücklich die Verknüpfung von Spracherfassung und ärztlichen Untersuchungen prüft.",
    relatedSources: [
      ["Land · Übergang in die Schule", "https://mecklenburg-vorpommern.de/seite/mein-kind-kommt-die-schule"]
    ]
  }],
  "MV26-02-028": [{
    date: "2026-11-02",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "Die Prüfung einer Kita-Pflicht bei Förderbedarf wurde öffentlich angekündigt.",
    sourceTitle: "Landtagsportal · dpa vom 2. November",
    url: "https://www.landtag-mv.de/dpa-ticker/dpa-mitteilung?cHash=de9aa87f1157cf62ef3f851acfb5b1ac&tx_w3dpa_dpalist%5Baction%5D=detail&tx_w3dpa_dpalist%5Bcontroller%5D=Dpa&tx_w3dpa_dpalist%5Buid%5D=8256",
    evidence: "Am 2. November wurde die Prüfung öffentlich angekündigt. Die Ankündigung und die separate Erprobung der Sprachstandserfassung belegen kein dokumentiertes Verfahren zur Prüfung einer Pflicht. Es fehlen Beauftragung, Arbeitsstand oder ein Ergebnis für die betroffene Gruppe.",
    status: "noEvidence",
    reason: "Die Prüfung einer Kita-Pflicht bei Förderbedarf wurde öffentlich angekündigt.",
    open: "Eine Beauftragung, ein dokumentierter Arbeitsstand oder ein Prüfergebnis für die betroffene Gruppe.",
    relatedSources: [
      ["Land · Spracherprobung", "https://www.regierung-mv.de/Landesregierung/em/Aktuell/?id=222666&processor=processor.sa.pressemitteilung"]
    ]
  }],
  "MV26-02-029-A": [{
    date: "2026-12-15",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "Für 2026 sind 118 Sprach-Kitas und 140 Sprachfachkräfte dokumentiert.",
    sourceTitle: "Land · Sprach-Kitas und Fachkräfte",
    url: "https://www.regierung-mv.de/Landesregierung/em/Aktuell/?id=222666&processor=processor.sa.pressemitteilung",
    evidence: "Das Land dokumentiert für 2026 die Weiterführung von 118 Sprach-Kitas mit 140 Sprachfachkräften. Für den Übergang in die laufende Wahlperiode fehlen aktuelle Stellenübersichten, Förderbescheide oder Trägerberichte, die den Fortbestand der vorgesehenen Stellen bestätigen.",
    status: "partial",
    reason: "Für 2026 sind 118 Sprach-Kitas und 140 Sprachfachkräfte dokumentiert.",
    open: "Aktuelle Stellenübersichten, Förderbescheide oder Trägerberichte bestätigen den Fortbestand der vorgesehenen Stellen."
  }],
  "MV26-02-030": [{
    date: "2026-12-15",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "Förderrichtlinie und Trägerinformationen belegen die Grundlage und ein fortgeführtes Zentrum vor Ort.",
    sourceTitle: "Träger · KiFaZ Gipfelstürmer",
    url: "https://ill-ev.de/kita/landkreis-rostock/kita-gipfelstuermer",
    evidence: "Die Landesrichtlinie ermöglicht die Unterstützung bestehender Kinder- und Familienzentren. Für November und Dezember 2026 dokumentiert ein Träger in Neubukow laufende Arbeit und geplante Angebote. Eine vollständige Liste der im Zeitraum weiter betriebenen und finanzierten Zentren samt Angeboten fehlt.",
    status: "partial",
    reason: "Förderrichtlinie und Trägerinformationen belegen die Grundlage und ein fortgeführtes Zentrum vor Ort.",
    open: "Eine landesweite Übersicht der im Prüfzeitraum weiter betriebenen und finanzierten Zentren samt Angeboten.",
    relatedSources: [
      ["Amtsblatt · KiFaZ-Richtlinie ab S. 15 der PDF", "https://www.regierung-mv.de/static/Regierungsportal/Justizministerium/Inhalte/Rechtliches/AmtsBl.M-V/Amtsblatt%20M-V%20Nr.%2021%20v.%2026.5.2025.pdf#page=15"]
    ]
  }],
  "MV26-02-031-B": [{
    date: "2026-12-15",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "Ein Landkreis dokumentiert das Verfahren zur Feststellung individueller Unterstützungsbedarfe.",
    sourceTitle: "Landkreis · Teilhabe- oder Gesamtplanverfahren",
    url: "https://service.kreis-lup.de/dienstleistungen/-/egov-bis-detail/dienstleistung/496940/show",
    evidence: "Der Landkreis Ludwigslust-Parchim beschreibt im aktuellen Leistungsangebot, wie er den individuellen Bedarf auch für Kita-Unterstützung ermittelt. Für November bis Mitte Dezember fehlen anonymisierte Praxisberichte aus mehreren Regionen, insbesondere bei gruppenbezogener Unterstützung.",
    status: "partial",
    reason: "Ein Landkreis dokumentiert das Verfahren zur Feststellung individueller Unterstützungsbedarfe.",
    open: "Anonymisierte Praxisberichte aus mehreren Regionen, auch zur Bedarfsermittlung bei gruppenbezogener Unterstützung."
  }],
  "MV26-02-034": [{
    date: "2026-12-15",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "Eine Rostocker Handreichung und ein für Schwerin angekündigtes Angebot dokumentieren Übergangsformate.",
    sourceTitle: "Universität Rostock · Handreichung, PDF-S. 16",
    url: "https://www.sopaed.uni-rostock.de/storages/uni-rostock/Alle_PHF/ISER/Bilder/KIT/Dateien/KIT_Handreichung_UEbergang.pdf#page=16",
    evidence: "Die Rostocker Handreichung dokumentiert ein gemeinsames Verfahren von Kita, Grundschule und Hort als Ausgangsstand. Für November bis Mitte Dezember kündigte Schwerin eine Zusammenarbeit zwischen Kita und Grundschule beim Vorlesetag an. Aktuelle Vor-Ort-Nachweise, die die Hortbeteiligung mit abdecken, fehlen.",
    status: "partial",
    reason: "Eine Rostocker Handreichung und ein für Schwerin angekündigtes Angebot dokumentieren Übergangsformate.",
    open: "Aktuelle Praxisnachweise, dass Kita, Grundschule und Hort den Übergang gemeinsam gestalten.",
    relatedSources: [
      ["Schwerin · Vorlesetag", "https://mobil.schwerin.de/news/vorlesetag-2026/"]
    ]
  }],
  "MV26-02-036": [{
    date: "2026-07-21",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "Die wissenschaftlichen Evaluationen sind für 2027 und 2031 gesetzlich vorgesehen.",
    sourceTitle: "GVOBl. 2026 Nr. 21, § 36 KiföG",
    url: "https://land-mv.de/sites/default/files/2026-07/GVOBl.%20Nr.%2021%20v.%2021.7.2026.pdf#page=83",
    evidence: "Die KiföG-Novelle legt wissenschaftliche Evaluationen der Betreuungsbedarfe und der Regelungen zum Ganztagsanspruch für 2027 und 2031 fest. Das ist ein verbindlicher Vorlauf. Die Ergebnisse der Evaluation und daraus abgeleitete Folgemaßnahmen fehlen.",
    status: "active",
    reason: "Die wissenschaftlichen Evaluationen sind für 2027 und 2031 gesetzlich vorgesehen.",
    open: "Veröffentlichte Ergebnisse für beide vorgesehenen Evaluationen und dokumentierte Folgemaßnahmen.",
    checklist: [
      { title: "Evaluationen für 2027 und 2031 gesetzlich vorgesehen", detail: "§ 36 KiföG nennt beide Jahre für die wissenschaftliche Evaluation.", source: 0 },
      { title: "Ergebnisse zur Einführung des Ganztags veröffentlicht", detail: "Die Untersuchungen legen Befunde zum Bedarf und zur Umsetzung vor." },
      { title: "Folgemaßnahmen aus den Ergebnissen dokumentiert", detail: "Ein Beschluss oder Bericht legt dar, welche Schritte aus den Ergebnissen folgen." }
    ]
  }],
  "MV26-02-038": [{
    date: "2026-12-15",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "Gesetz und Handreichung legen Zusammenarbeit und Koordination verbindlich an.",
    sourceTitle: "GVOBl. 2026 Nr. 21, § 7a KiföG",
    url: "https://land-mv.de/sites/default/files/2026-07/GVOBl.%20Nr.%2021%20v.%2021.7.2026.pdf#page=80",
    evidence: "Für das Schuljahr 2026/27 sind Vereinbarungen und Ganztagskoordination zwischen Hort und Schule vorgeschrieben. Die Handreichung beschreibt die Einbeziehung weiterer Akteure. Für den Zeitraum November bis Mitte Dezember fehlen tatsächliche Vereinbarungen und Praxisberichte darüber, wie externe Partner und Kinder beteiligt wurden.",
    status: "active",
    reason: "Gesetz und Handreichung legen Zusammenarbeit und Koordination verbindlich an.",
    open: "Tatsächliche Vereinbarungen und Praxisberichte über die Beteiligung von Hort, Schule, externen Partnern und Kindern.",
    relatedSources: [
      ["Land · Handreichung zum Ganztag, S. 17", "https://land-mv.de/sites/default/files/2026-09/1%29%20NEU%21%20Handreichung%20Umsetzung%20Rechtsanspruch%20Ganztagsf%C3%B6rderung_b.pdf#page=17"]
    ]
  }],
  "MV26-02-N001": [{
    date: "2026-12-15",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "Zwei Träger veröffentlichten als Ausgangsstand konkrete Programme für die Herbstferien 2026.",
    sourceTitle: "Hort in Rostock · Termine",
    url: "https://www.michaelshof.de/michaelschule/hort/termine.html",
    evidence: "Träger in Rostock und Greifswald veröffentlichten für die Herbstferien 2026 konkrete Betreuungsangebote. Es fehlen flächendeckendere Angaben über Standorte und Schließzeiten für die Weihnachtsferien vom 21. Dezember bis 2. Januar.",
    status: "partial",
    reason: "Zwei Träger veröffentlichten als Ausgangsstand konkrete Programme für die Herbstferien 2026.",
    open: "Angaben zu Standorten und Schließzeiten in den Weihnachtsferien sowie Belege zur tatsächlichen Verfügbarkeit.",
    relatedSources: [
      ["Hort in Greifswald · Herbstferienplan", "https://www.montessori-schule-greifswald.de/beitrag/allgemein/herbstferien-im-hort-helsinkiring-kl-1-3/"],
      ["Land · Ferientermine", "https://www.land-mv.de/seite/ferientermine"]
    ]
  }],
  "MV26-02-N002": [{
    date: "2026-07-21",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "Reguläre Elternbeiträge für die Ferienhortbetreuung sind gesetzlich ausgeschlossen.",
    sourceTitle: "GVOBl. 2026 Nr. 21, S. 759",
    url: "https://land-mv.de/sites/default/files/2026-07/GVOBl.%20Nr.%2021%20v.%2021.7.2026.pdf#page=79",
    evidence: "Der beitragsfreie Ferienhort ist gesetzlich verankert. Für die Herbstferien 2026 und die bevorstehenden Weihnachtsferien fehlen tatsächliche Abrechnungs- oder Trägernachweise zum Ausbleiben regulärer Elternbeiträge.",
    status: "partial",
    reason: "Reguläre Elternbeiträge für die Ferienhortbetreuung sind gesetzlich ausgeschlossen.",
    open: "Abrechnungen oder Trägernachweise bestätigen die Beitragsfreiheit im jeweils geprüften Ferienzeitraum.",
    relatedSources: [
      ["Bildungsministerium · Hortbetreuung", "https://www.regierung-mv.de/Landesregierung/bm/Kindertagesfoerderung/Hortbetreuung/"]
    ],
    checklist: [
      { title: "Beitragsfreiheit gesetzlich verankert", detail: "Das Gesetz belegt die Regelung für reguläre Elternbeiträge.", source: 0 },
      { title: "Beitragsfreiheit in der Abrechnung bestätigt", detail: "Trägerberichte oder Stichproben belegen die tatsächliche Abrechnung im geprüften Ferienzeitraum." }
    ]
  }],
  "MV26-02-042": [{
    date: "2026-12-15",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "Das LAGuS dokumentiert die für 2026 ausgewählten Niederdeutsch-Kitas.",
    sourceTitle: "LAGuS · Vorhaben Niederdeutsch-Kitas",
    url: "https://www.lagus.mv-regierung.de/Foerderungen/MV/",
    evidence: "Das LAGuS bestätigt, dass die geförderten Niederdeutsch-Kitas des Haushaltsjahres 2026 feststehen. Für den laufenden Zeitraum fehlen ein vergleichbarer Nachweis für Schwimmstarter-Kitas und Trägerberichte zur tatsächlichen Fortführung der geförderten Angebote.",
    status: "partial",
    reason: "Das LAGuS dokumentiert die für 2026 ausgewählten Niederdeutsch-Kitas.",
    open: "Vergleichbare Nachweise zu Schwimmstarter-Kitas sowie Trägerberichte zur tatsächlichen Fortführung der Profile."
  }],
  "MV26-03-002": [{
    date: "2026-12-15",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "Die Rechtslage und die aktuellen Landesinformationen stützen die Gebührenfreiheit an öffentlichen Schulen.",
    sourceTitle: "§ 54 SchulG",
    url: "https://par.onl/MV/SchulG/54",
    evidence: "§ 54 SchulG sichert unentgeltlichen Unterricht und Prüfungen an öffentlichen Schulen. Die aktuelle Landesinformation erläutert die kostenlose Schulbuchausleihe. Für die tatsächliche Gebührenpraxis im Prüfzeitraum fehlt eine Stichprobe aus Schulen.",
    status: "partial",
    reason: "Die Rechtslage und die aktuellen Landesinformationen stützen die Gebührenfreiheit an öffentlichen Schulen.",
    open: "Stichproben an öffentlichen Schulen zeigen, ob Unterricht und Prüfungen im Berichtszeitraum gebührenfrei waren.",
    relatedSources: [
      ["Land · Einschulung und Lernmittel", "https://www.land-mv.de/seite/mein-kind-kommt-die-schule"]
    ]
  }],
  "MV26-03-004": [{
    date: "2026-12-15",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "Ein dokumentierter Schulentwicklungsprozess und örtliche Unterstützungsmaßnahmen zeigen Arbeiten an Unterrichtsqualität und -versorgung.",
    sourceTitle: "Land · Evaluation Hagenow",
    url: "https://www.land-mv.de/aktuelles/presse/pressemitteilung/ergebnisse-der-evaluation-am-robert-stock-gymnasium-hagenow",
    evidence: "Das Land dokumentiert einen Schulentwicklungsprozess am Hagenower Gymnasium auf Grundlage einer Evaluation im September. Der NDR berichtet im Dezember über kurzfristige Maßnahmen zur Unterrichtsversorgung in Warnemünde und nennt ältere Landeszahlen als Vergleich. Für die zugesagte Verbesserung fehlen vergleichbare Landesdaten zu Unterrichtsausfall, Unterrichtsqualität und Lern- oder Abschlussergebnissen.",
    status: "active",
    reason: "Ein dokumentierter Schulentwicklungsprozess und örtliche Unterstützungsmaßnahmen zeigen Arbeiten an Unterrichtsqualität und -versorgung.",
    open: "Vergleichbare Landesdaten zu Unterrichtsausfall, Unterrichtsqualität und Lern- oder Abschlussergebnissen.",
    relatedSources: [
      ["NDR · Unterrichtsausfall im Dezember", "https://www.ndr.de/nachrichten/mecklenburg-vorpommern/aktuelle-krankheitswelle-fegt-die-lehrerzimmer-leer%2Cschulen-154.html"]
    ]
  }],
  "MV26-03-013": [{
    date: "2026-11-28",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "Die Teilnahme der Ministerin an der Herbsttagung des Landeselternrats belegt aktuellen Austausch.",
    sourceTitle: "Land · Herbstplenartagung",
    url: "https://www.land-mv.de/aktuelles/presse/pressemitteilung/drese-elternmitwirkung-ist-gelebte-demokratie",
    evidence: "Die Bildungsministerin nahm am 28. November an der Tagung des Schul-Landeselternrats teil und bekräftigte die Mitsprache der Eltern. Das belegt einen aktuellen Austausch. Offen sind neue oder ausgeweitete Unterstützung an Schulen sowie Rückmeldungen der Eltern zu ihrer Wirkung.",
    status: "active",
    reason: "Die Teilnahme der Ministerin an der Herbsttagung des Landeselternrats belegt aktuellen Austausch.",
    open: "Schulberichte zu neuer oder ausgeweiteter Unterstützung und Rückmeldungen von Eltern zur praktischen Wirkung."
  }],
  "MV26-03-015": [{
    date: "2026-12-15",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "Amtliche Verzeichnisse für 2026/27 und die Darstellung des Landes belegen den Fortbestand eines Förderschulnetzes.",
    sourceTitle: "Land · Inklusion und Förderschulen",
    url: "https://land-mv.de/seite/inklusion-der-schule",
    evidence: "Das Land beschreibt die geltende Übergangsregel für den Förderschwerpunkt Lernen und ein fortbestehendes Förderschulnetz. Das amtliche Schulverzeichnis 2026/27 und das Verzeichnis des Landkreises Vorpommern-Greifswald ermöglichen die Standortkontrolle. Für die vollständige Prüfung fehlen ein landesweiter Abgleich der zugesagten Struktur und die Folgeverzeichnisse samt Entscheidungen bis 2035.",
    status: "partial",
    reason: "Amtliche Verzeichnisse für 2026/27 und die Darstellung des Landes belegen den Fortbestand eines Förderschulnetzes.",
    open: "Landesweiter Abgleich der zugesagten Struktur und Folgeverzeichnisse samt amtlichen Entscheidungen bis 2035.",
    relatedSources: [
      ["Statistisches Amt · V034", "https://www.laiv-mv.de/Statistik/Ver%C3%B6ffentlichungen/Verzeichnisse/"],
      ["Landkreis · Schulverzeichnis", "https://www.kreis-vg.de/leben/bildung-kultur/schulverzeichnis"]
    ],
    checklist: [
      { title: "Fortbestehendes Förderschulnetz für 2026/27 dokumentiert", detail: "Das Land beschreibt das weiter bestehende Netz und die Übergangsregel für den Förderschwerpunkt Lernen.", source: 0 },
      { title: "Zugesagte Struktur landesweit abgeglichen", detail: "Die amtlichen Standortlisten zeigen, welche Teile der zugesagten Struktur fortbestehen." },
      { title: "Fortbestand bis 2035 geprüft", detail: "Folgeverzeichnisse und amtliche Entscheidungen decken den Zeitraum bis 2035 ab." }
    ]
  }],
  "MV26-03-017": [{
    date: "2026-12-15",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "Die Baltic-Schule Rostock dokumentiert eine Schulwerkstatt für die Klassen 6 und 7.",
    sourceTitle: "Baltic-Schule · Schulwerkstatt",
    url: "https://www.balticschule-rostock.de/schulwerkstatt",
    evidence: "Die Baltic-Schule Rostock führt eine Schulwerkstatt für die Klassen 6 und 7 und beschreibt deren Nutzung im Schulalltag. Der Bildungsserver nennt weitere Angebotsformen. Offen sind aktuelle Schul- und Trägerberichte zu Bestand, Zugang und Nutzung in weiteren Regionen.",
    status: "partial",
    reason: "Die Baltic-Schule Rostock dokumentiert eine Schulwerkstatt für die Klassen 6 und 7.",
    open: "Aktuelle Schul- und Trägerberichte zu Bestand, Zugang und Nutzung in weiteren Regionen und zu den anderen zugesagten Lernangeboten.",
    relatedSources: [
      ["Bildungsserver · Förderschule und Lerngruppen", "https://www.bildung-mv.de/schule/schularten/foerderschule/index.html"]
    ]
  }],
  "MV26-03-020": [{
    date: "2026-12-15",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "Bestehende Anerkennungswege beantworten die Frage nach einer gemeinsamen Länderregelung für die betreffenden Förderabschlüsse nicht.",
    sourceTitle: "Koalitionsvertrag · PDF-S. 40",
    url: "https://spd-mv.de/uploads/bilderpool/2-Mecklenburg-Vorpommern/Wahlen-und-Kandidaturen/2026-Landtagswahlen/Koalitionsvertrag/MV-Koalition_2026_Vertrag_web.pdf#page=40",
    evidence: "Das Land beschreibt bestehende Anerkennungswege. Öffentlich auffindbar war im Prüfzeitraum keine Stellungnahme, Initiative oder dokumentierte Länderberatung von MV zur gemeinsamen Anerkennung der hier gemeinten Förderabschlüsse. Eine spätere gemeinsame Regelung wäre gesondert zu erfassen.",
    status: "noEvidence",
    reason: "Bestehende Anerkennungswege beantworten die Frage nach einer gemeinsamen Länderregelung für die betreffenden Förderabschlüsse nicht.",
    open: "Eine Stellungnahme, Initiative oder dokumentierte Länderberatung unter Beteiligung von MV zu diesen Förderabschlüssen.",
    relatedSources: [
      ["Bildungsserver · bestehende Anerkennungswege", "https://www6.d11004.bildung-mv.de/erwachsenenbildung/anerkennung-von-abschluessen/"]
    ]
  }],
  "MV26-03-026": [{
    date: "2026-12-15",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "Die Öffnung gegenüber dem Umfeld ist bereits schulgesetzlich angelegt. Eine gesonderte Prüfung der Raumnutzung ist öffentlich nicht dokumentiert.",
    sourceTitle: "Land · Schulrecht",
    url: "https://land-mv.de/seite/schulrecht",
    evidence: "§ 40 SchulG dokumentiert den bestehenden Auftrag zur Öffnung der Schulen gegenüber dem Umfeld. In den gesichteten Unterlagen fehlt ein dokumentierter Prüfauftrag oder Arbeitsstand für die kulturelle und sozialräumliche Nutzung von Kita- und Schulräumen. Das Prüfergebnis muss geeignete Nutzungen, Voraussetzungen und Grenzen benennen.",
    status: "noEvidence",
    reason: "Die Öffnung gegenüber dem Umfeld ist bereits schulgesetzlich angelegt. Eine gesonderte Prüfung der Raumnutzung ist öffentlich nicht dokumentiert.",
    open: "Ein dokumentierter Arbeitsstand und ein Prüfergebnis, das geeignete Nutzungen, Voraussetzungen und Grenzen für Kitas und Schulen nennt.",
    relatedSources: [
      ["Koalitionsvertrag · PDF-S. 40", "https://spd-mv.de/uploads/bilderpool/2-Mecklenburg-Vorpommern/Wahlen-und-Kandidaturen/2026-Landtagswahlen/Koalitionsvertrag/MV-Koalition_2026_Vertrag_web.pdf#page=40"]
    ]
  }],
  "MV26-03-028": [{
    date: "2026-11-13",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "Fortbildungsangebote in Inklusion und Medienarbeit sind im laufenden Programm belegt.",
    sourceTitle: "IQ M-V · Fortbildung",
    url: "https://www.bildung-mv.de/iq-m-v/fortbildung-weiterbildung-beratung/",
    evidence: "Der Katalog des IQ M-V belegt ein laufendes Fortbildungsangebot. Inklusion und Medienarbeit sind als Angebotsbereiche greifbar. Für nachhaltige Entwicklung und Berufsorientierung sowie für die Durchführung in allen vier Bereichen sind noch datierte Kurs- oder Teilnahmebelege nötig.",
    status: "partial",
    reason: "Fortbildungsangebote in Inklusion und Medienarbeit sind im laufenden Programm belegt.",
    open: "Datierte Kursangebote für nachhaltige Entwicklung und Berufsorientierung sowie Durchführungsnachweise für alle vier Themenfelder.",
    relatedSources: [
      ["Begabungslotse · Themenfelder des IQ M-V", "https://www.begabungslotse.de/veranstaltungen/fort-weiterbildung-institut-fuer-qualitaetsentwicklung-mecklenburg-vorpommern-iq-m"]
    ]
  }],
  "MV26-03-030": [{
    date: "2026-11-20",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "Lesereise und Leseband belegen Angebote zur Sprach- und Leseförderung in Kita und Grundschule.",
    sourceTitle: "Land · Lesereise und Leseband",
    url: "https://land-mv.de/aktuelles/presse/pressemitteilung/drese-lesefoerderung-beginnt-lange-vor-der-einschulung",
    evidence: "Das Ministerium dokumentiert im November die Lesereise MV für Vier- bis Fünfjährige und das Leseband in öffentlichen Grundschulen. Das Buchprojekt ist ausdrücklich auf den Übergang ausgerichtet. Offen sind Praxisberichte dazu, wie Einrichtungen Lesereise und Leseband verbinden, sowie neue oder erweiterte Angebote für Mathematik und Medien einschließlich Reichweite.",
    status: "partial",
    reason: "Lesereise und Leseband belegen Angebote zur Sprach- und Leseförderung in Kita und Grundschule.",
    open: "Praxisberichte zum Anschluss beim Übergang sowie Nachweise über neue oder erweiterte Angebote für Mathematik und Medien und deren Reichweite.",
    checklist: [
      { title: "Angebote für Lese- und Sprachförderung in Kita und Grundschule dokumentiert", detail: "Das Land nennt die Lesereise MV für Vier- bis Fünfjährige und das Leseband an öffentlichen Grundschulen.", source: 0 },
      { title: "Übergang und Ausbau der Sprachförderung belegt", detail: "Praxisberichte zeigen, wie Einrichtungen Lesereise und Leseband beim Übergang verbinden und weiterentwickeln." },
      { title: "Verknüpfte Mathematikangebote samt Reichweite belegt", detail: "Angebotsübersichten zeigen die Verbindung von Kita und Schule und die erreichten Einrichtungen oder Kinder." },
      { title: "Verknüpfte Medienangebote samt Reichweite belegt", detail: "Angebotsübersichten zeigen die Verbindung von Kita und Schule und die erreichten Einrichtungen oder Kinder." }
    ]
  }],
  "MV26-03-040": [{
    date: "2026-12-15",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "Ein KI-Leitfaden und Fortbildungsangebote für Lehrkräfte sind verfügbar.",
    sourceTitle: "Land · Digitalisierung der Schule",
    url: "https://www.land-mv.de/seite/digitalisierung-der-schule",
    evidence: "Der weiterhin bereitgestellte Leitfaden bietet Orientierung für Bildungseinrichtungen. Die Landeslizenz umfasst Fortbildungen und Werkzeuge für Lehrkräfte. Es fehlen verbindlich veröffentlichte Regeln und freigegebene Verfahren für die Bildungsverwaltung sowie ein Nachweis zum jeweiligen Geltungsbereich für allgemeinbildende und berufliche Schulen.",
    status: "partial",
    reason: "Ein KI-Leitfaden und Fortbildungsangebote für Lehrkräfte sind verfügbar.",
    open: "Verbindliche Regeln und freigegebene Verfahren samt Geltungsbereichen für allgemeinbildende und berufliche Schulen sowie die Bildungsverwaltung.",
    relatedSources: [
      ["Bildungsserver · KI-Leitfaden", "https://www.bildung-mv.de/export/sites/bildungsserver/.galleries/dokumente/schule/Handreichung_KI.pdf#page=3"],
      ["fobizz · Landeslizenz", "https://fobizz.com/de/lehrerfortbildung-mecklenburg-vorpommern/"]
    ],
    checklist: [
      { title: "Orientierungshilfe für Bildungseinrichtungen veröffentlicht", detail: "Der KI-Leitfaden des Landes erläutert den verantwortungsvollen Einsatz.", source: 1 },
      { title: "Fortbildungen für Lehrkräfte angeboten", detail: "Die Landeslizenz umfasst Fortbildungen und Werkzeuge für Lehrkräfte.", source: 2 },
      { title: "Verbindliche Verfahren und Geltungsbereiche dokumentiert", detail: "Veröffentlichte Regeln zeigen für allgemeinbildende und berufliche Schulen sowie die Bildungsverwaltung, welche Verfahren datenschutz- und urheberrechtskonform freigegeben sind." }
    ]
  }],
  "MV26-03-041": [{
    date: "2026-12-15",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "Der Koalitionsvertrag kündigt die Befassung der Regierungskommission an. Eine öffentliche Unterlage zur Behandlung einer Bildungsfrage fehlt.",
    sourceTitle: "Koalitionsvertrag · PDF-S. 41",
    url: "https://spd-mv.de/uploads/bilderpool/2-Mecklenburg-Vorpommern/Wahlen-und-Kandidaturen/2026-Landtagswahlen/Koalitionsvertrag/MV-Koalition_2026_Vertrag_web.pdf#page=41",
    evidence: "Der Vertrag kündigt die Befassung an. Für den Prüfzeitraum war öffentlich keine Tagesordnung, kein Protokoll und keine Empfehlung der Kommission zu einer Bildungsfrage auffindbar. Angebote zur KI-Nutzung an Schulen dokumentieren die Arbeit einzelner Einrichtungen.",
    status: "noEvidence",
    reason: "Der Koalitionsvertrag kündigt die Befassung der Regierungskommission an. Eine öffentliche Unterlage zur Behandlung einer Bildungsfrage fehlt.",
    open: "Eine Tagesordnung, ein Protokoll oder eine Empfehlung der Regierungskommission zu einer konkreten Bildungsfrage rund um KI.",
    relatedSources: [
      ["Land · Digitalisierung der Schule", "https://www.land-mv.de/seite/digitalisierung-der-schule"]
    ]
  }],
  "MV26-03-042": [{
    date: "2026-12-15",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "Schulische Rahmenpläne und KI-Materialien liegen vor. Der VHS-Verband hat einen Kursleitertag angesetzt.",
    sourceTitle: "Bildungsserver · Informatik und Medienbildung",
    url: "https://www.bildung-mv.de/unterricht/rahmenplaene/rahmenplaene-fuer-die-allgemein-bildenden-faecher/informatik-und-medienbildung/",
    evidence: "Der Bildungsserver stellt schulische Rahmenpläne und KI-Materialien bereit. Der VHS-Verband setzte für den 3. Dezember einen KI-Kursleitertag in Greifswald an. Offen sind dessen Durchführung sowie konkrete, auf Dauer angelegte Angebote für Lernende in Ausbildung, Studium und Weiterbildung und ein Vergleich zum bisherigen Angebot in Schulen.",
    status: "active",
    reason: "Schulische Rahmenpläne und KI-Materialien liegen vor. Der VHS-Verband hat einen Kursleitertag angesetzt.",
    open: "Ein Nachweis zum Kursleitertag und dauerhaft angelegte Angebote für Lernende in Ausbildung, Studium und Weiterbildung sowie ein Schulvergleich zum bisherigen Angebot.",
    relatedSources: [
      ["VHS-Verband · Kursleitertag", "https://www.vhs-verband-mv.de/kurssuche/kurs/KI-Kursleiter-Tag-Greifswald/26-2-818"]
    ]
  }],
  "MV26-03-046": [{
    date: "2026-12-15",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "Der erste DigitalPakt erreichte nach Angaben des Landes alle öffentlichen und freien Schulen. Schwerin dokumentiert die kommunale Umsetzung.",
    sourceTitle: "Land · DigitalPakt Schule",
    url: "https://land-mv.de/seite/digitalpakt",
    evidence: "Das Land meldet eine Förderung aller öffentlichen und freien Schulen durch den ersten DigitalPakt und nennt Netze, digitale Arbeitsgeräte und Lernmedien als Schwerpunkte der zweiten Runde. Schwerin dokumentiert die Umsetzung seines Medienentwicklungsplans für 24 städtische Schulen. Offen sind landesweit vergleichbare Daten zu Anschlüssen, verfügbarer Ausstattung und ihrer tatsächlichen Nutzung.",
    status: "partial",
    reason: "Der erste DigitalPakt erreichte nach Angaben des Landes alle öffentlichen und freien Schulen. Schwerin dokumentiert die kommunale Umsetzung.",
    open: "Landesweit vergleichbare Daten nach Schulträgern zu Anschlüssen, verfügbarer Ausstattung und ihrer tatsächlichen Nutzung im Unterricht.",
    relatedSources: [
      ["Land · Schwerpunkte des DigitalPakts 2.0", "https://www.regierung-mv.de/Aktuell/?id=223079&processor=processor.sa.pressemitteilung"],
      ["Stadt Schwerin · Digitalisierung der Schulen", "https://neu.schwerin.de/mein-schwerin/lernen/schulen/digitalisierung-der-schulen/"]
    ],
    checklist: [
      { title: "Landesweite Förderung und kommunales Umsetzungsbeispiel dokumentiert", detail: "Das Land meldet die Förderung aller Schulen. Schwerin dokumentiert seinen Medienentwicklungsplan und die Umsetzung.", source: 0 },
      { title: "Anschlüsse und verfügbare Ausstattung je Schulträger erfasst", detail: "Vergleichbare Daten zeigen, welche Schulen angeschlossen sind und welche Ausstattung sie tatsächlich nutzen können." },
      { title: "Regelmäßiger Einsatz nach Schulart belegt", detail: "Unterrichtsberichte oder Nutzungsdaten zeigen den tatsächlichen Einsatz an den verschiedenen Schularten." }
    ]
  }],
  "MV26-03-048": [{
    date: "2026-12-15",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "Landesgeförderte Anlaufstellen sind verfügbar. Die RAA und das IQ M-V haben eine Fallberatung für Lehrkräfte angeboten.",
    sourceTitle: "Beratungsnetzwerk · Angebote für Schulen",
    url: "https://www.beratungsnetzwerk-mv.de/beratungsangebote/fuer-schulen-kitas-und-andere-paedagogische-einrichtungen",
    evidence: "Das Beratungsnetzwerk nennt landesgeförderte Anlaufstellen. Die RAA bot mit dem IQ M-V für den 1. Dezember eine Fallberatung zu Extremismus für Lehrkräfte im Schulamtsbereich Schwerin an. Offen sind Durchführung und Reichweite der Beratung, anonymisierte Beispiele konkreter Unterstützung sowie Schutz- und Eskalationswege auch für weiteres Schulpersonal.",
    status: "partial",
    reason: "Landesgeförderte Anlaufstellen sind verfügbar. Die RAA und das IQ M-V haben eine Fallberatung für Lehrkräfte angeboten.",
    open: "Nachweise zu Durchführung und Reichweite, anonymisierte Beispiele konkreter Unterstützung sowie Schutz- und Eskalationswege auch für weiteres Schulpersonal.",
    relatedSources: [
      ["RAA · Fallberatung", "https://www.raa-mv.de/termine/extremismusphaenomene-an-schule-handlungsoptionen-und-hilfsangebote-fuer-lehrkraefte-schulamtsbereich-schwerin-4/"]
    ]
  }],
  "MV26-03-052": [{
    date: "2026-12-15",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "Das Müritzeum und der Ökologische Schulort Wismar dokumentieren weiter zugängliche Angebote.",
    sourceTitle: "Müritzeum · Schulklassenangebote",
    url: "https://www.mueritzeum.de/ihr-besuch/angebote-fuer-kinder-und-schueler/",
    evidence: "Das Müritzeum führt weiterhin Angebote für Schulklassen. Die Stadt Wismar beschreibt den Ökologischen Schulort als zugänglichen Lernort mit Winterbetrieb. Offen sind ein Vergleich mit dem bisherigen Gesamtangebot und Angaben zu aktueller Buchbarkeit oder Fortführung an weiteren Lernorten.",
    status: "partial",
    reason: "Das Müritzeum und der Ökologische Schulort Wismar dokumentieren weiter zugängliche Angebote.",
    open: "Ein Vergleich mit dem bisherigen Gesamtangebot und aktuelle Buchbarkeits- oder Durchführungsnachweise für weitere Lernorte.",
    relatedSources: [
      ["Stadt Wismar · Ökologischer Schulort", "https://www.wismar.de/B%C3%BCrgerservice/Adressen-Kontakte/%C3%96SW-%C3%96kologischer-Schulort-Wismar.php?FID=136.240.1"]
    ]
  }],
  "MV26-03-054": [{
    date: "2026-12-15",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "Das MINTforum dokumentiert die Unterstützung im Ausgangsstand sowie laufende Netzwerkarbeit im November.",
    sourceTitle: "MINTforum · Herbsttreffen",
    url: "https://www.mintforum-mv.de/gemeinsam-mint-bildung-gestalten-erstes-von-drei-regionalen-herbsttreffen-in-warnemuende/",
    evidence: "Die Projektträger dokumentieren die Unterstützung des Bildungsministeriums für das Schülerforschungsnetzwerk seit 2020 und die Mitgründung des MINTforums durch das Ministerium. Das Herbsttreffen in Warnemünde belegt laufende Netzwerkarbeit. Offen sind aktuelle Förderentscheidungen für Lernangebote und die Unterstützung des Forums im neuen Berichtszeitraum.",
    status: "partial",
    reason: "Das MINTforum dokumentiert die Unterstützung im Ausgangsstand sowie laufende Netzwerkarbeit im November.",
    open: "Aktuelle Förderentscheidungen für Lernangebote und Nachweise über die fortgesetzte Unterstützung des Forums im neuen Berichtszeitraum.",
    relatedSources: [
      ["MINTforum · Träger und Partner", "https://www.mintforum-mv.de/ueber-uns/"],
      ["MINTforum · Schülerforschungsnetzwerk", "https://www.mintforum-mv.de/angebot/mint-schuelerforschungsnetzwerk/"]
    ]
  }],
  "MV26-03-055": [{
    date: "2026-12-15",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "Die Kooperationsvereinbarung und der Beginn der Arbeit in drei Gruppen sind dokumentiert. Eine dritte Runde war für November angesetzt.",
    sourceTitle: "MINTforum · Kooperationsvereinbarung",
    url: "https://www.mintforum-mv.de/mitmachen-beim-schuelerwettbewerb-wer-zuechtet-den-schoensten-kristall/",
    evidence: "Das MINTforum dokumentiert die Kooperationsvereinbarung mit Landesministerien und den Start dreier Arbeitsgruppen im September. Für den 25. November war das dritte Treffen zur weiteren Ausarbeitung angesetzt. Offen sind ein datierter Arbeitsstand aus dieser Runde und daraus hervorgegangene Maßnahmen mit Zuständigkeiten.",
    status: "active",
    reason: "Die Kooperationsvereinbarung und der Beginn der Arbeit in drei Gruppen sind dokumentiert. Eine dritte Runde war für November angesetzt.",
    open: "Ein datierter neuer Arbeitsstand mit priorisierten Handlungsfeldern sowie Folgemaßnahmen und deren Zuständigkeiten.",
    relatedSources: [
      ["MINTforum · Arbeitsgruppen und Termin", "https://www.mintforum-mv.de/termine/mehr-mint-wagen-3-treffen-der-arbeitsgruppen/"]
    ],
    checklist: [
      { title: "Kooperationsvereinbarung und begonnene Arbeit der drei Gruppen dokumentiert", detail: "An der Vereinbarung sind Landesministerien beteiligt. Das MINTforum berichtet über laufende Arbeitsgruppen.", source: 0 },
      { title: "Datierter Arbeitsstand mit priorisierten Handlungsfeldern vorgelegt", detail: "Ein dokumentierter Zwischenstand zeigt die priorisierten Ziele für die Landesstrategie." },
      { title: "Folgemaßnahmen und Zuständigkeiten dokumentiert", detail: "Aus dem Arbeitsstand abgeleitete Schritte und die jeweils Verantwortlichen sind nachvollziehbar." }
    ]
  }],
  "MV26-03-056": [{
    date: "2026-10-29",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "Das Land dokumentiert Genehmigungen für Klassenfahrten im Jahr 2027 und erhöhte Mittel für Reisekosten von Lehrkräften.",
    sourceTitle: "Land · Genehmigungen und Mittel",
    url: "https://land-mv.de/aktuelles/presse/pressemitteilung/land-hat-anzahl-klassenfahrten-erhoeht",
    evidence: "Das Land meldete Ende Oktober die Genehmigung der rund 1.500 Klassenfahrten für 2027, die die Voraussetzungen erfüllen, und ein höheres Reisekostenbudget für Lehrkräfte. Der Bildungsserver beschreibt weiterhin Studienfahrten. Offen sind Belege zur konkreten Förderung von Studienfahrten und zur Nutzung der bewilligten Unterstützung bei Klassenfahrten 2027.",
    status: "partial",
    reason: "Das Land dokumentiert Genehmigungen für Klassenfahrten im Jahr 2027 und erhöhte Mittel für Reisekosten von Lehrkräften.",
    open: "Belege für die konkrete Förderung von Studienfahrten und für die Nutzung der bewilligten Unterstützung bei Klassenfahrten 2027.",
    relatedSources: [
      ["Bildungsserver · Schulfahrten", "https://bildung-mv.de/schule/schulwanderungen-und-klassenfahrten/"]
    ]
  }],
  "MV26-03-058": [{
    date: "2026-12-15",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "Sechs Modellschulen erprobten das Angebot „Lebenspraxis“. Das Land hat Materialien für die Einführung an Grundschulen veröffentlicht.",
    sourceTitle: "Land · Erprobung und Start",
    url: "https://www.regierung-mv.de/Aktuell/?id=220197&processor=processor.sa.pressemitteilung",
    evidence: "Das Ministerium dokumentiert sechs Modellschulen für „Lebenspraxis“ und stellte eine Handreichung für die Einführung an Grundschulen ab 2026/27 bereit. Damit sind Unterrichtsinhalte und eine praktische Erprobung belegt. Offen sind Berichte über die tatsächliche Durchführung seit dem Übergang in den Regelbetrieb und über Angebote an weiterführenden Schulen.",
    status: "partial",
    reason: "Sechs Modellschulen erprobten das Angebot „Lebenspraxis“. Das Land hat Materialien für die Einführung an Grundschulen veröffentlicht.",
    open: "Berichte über die Durchführung im Regelbetrieb an Grundschulen und über neu eingeführte oder ausgebaute Angebote an weiterführenden Schulen.",
    relatedSources: [
      ["Land · Handreichung, PDF-S. 9", "https://land-mv.de/sites/default/files/2026-10/Handreichung%20Lebenspraxis.pdf#page=9"]
    ]
  }],
  "MV26-03-060": [{
    date: "2026-12-15",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "Der Kreis dokumentiert behördenübergreifende Abstimmung zur Prävention. Ein Gymnasium hat eine Maßnahme mit der Polizei in seinen Schuljahresplan aufgenommen.",
    sourceTitle: "Landkreis · Aktivitäten des Präventionsrats 2026",
    url: "https://www.kreis-vg.de/Landkreis/Kommunaler-Pr%C3%A4ventionsrat/",
    evidence: "Der Kreis Vorpommern-Greifswald dokumentiert im November eine Fachtagung und die weitere Abstimmung mit der Polizei. Der Schuljahresplan des Gymnasiums Kühlungsborn sieht für November polizeiliche Gewaltprävention in einer Klasse vor. Offen sind Durchführung und Reichweite der Maßnahmen an Schulen sowie dokumentierte Zuständigkeiten und der Vergleich zum bisherigen Angebot.",
    status: "active",
    reason: "Der Kreis dokumentiert behördenübergreifende Abstimmung zur Prävention. Ein Gymnasium hat eine Maßnahme mit der Polizei in seinen Schuljahresplan aufgenommen.",
    open: "Nachweise für die Durchführung und Reichweite an Schulen, dokumentierte Zuständigkeiten und ein Vergleich mit dem bisherigen Angebot.",
    relatedSources: [
      ["Gymnasium Kühlungsborn · Schuljahresplan, PDF-S. 5", "https://gykl.de/wp-content/uploads/2026/09/Schuljahresarbeitsplan_2026_2027-4.pdf#page=5"]
    ]
  }],
  "MV26-03-063": [{
    date: "2026-12-15",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "Das Land nennt das Schwimmkonzept als geltende Grundlage. Eine Rostocker Grundschule dokumentiert ihr örtliches Schwimmangebot.",
    sourceTitle: "Bildungsserver · Schulsport",
    url: "https://www.bildung-mv.de/unterricht/schulsport/",
    evidence: "Der Bildungsserver führt das Schwimmkonzept weiterhin als Grundlage des Schulsports und stellt Material zur Leistungsbewertung bereit. Die Grundschule am Margaretenplatz dokumentiert ein örtliches Unterrichtsangebot. Für eine weitergehende Bewertung fehlen aktuelle Berichte der Schulämter über die Anwendung des Konzepts und die erreichten Schulen.",
    status: "partial",
    reason: "Das Land nennt das Schwimmkonzept als geltende Grundlage. Eine Rostocker Grundschule dokumentiert ihr örtliches Schwimmangebot.",
    open: "Aktuelle Berichte der Schulämter über die Anwendung des Konzepts und die erreichten Schulen.",
    relatedSources: [
      ["Rostocker Grundschule · Schuljahr", "https://www.grundschule-am-margaretenplatz.de/schuljahr/"]
    ]
  }],
  "MV26-03-064": [{
    date: "2026-12-15",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "Teilnahmebedingungen der DLRG belegen den vorgesehenen Vermittlungsweg über die Schulen.",
    sourceTitle: "Land · Programm",
    url: "https://www.land-mv.de/seite/landesprogramm-mv-kann-schwimmen",
    evidence: "Land und DLRG dokumentieren ein laufendes Zusatzprogramm bis Ende 2026. Bei den DLRG-Kursen ist ein Elternbrief der Schule Teilnahmevoraussetzung. Damit ist der vorgesehene Vermittlungsweg belegt. Offen sind Angaben dazu, welche Schulen tatsächlich vermittelt oder bei der Durchführung mitgewirkt haben.",
    status: "partial",
    reason: "Teilnahmebedingungen der DLRG belegen den vorgesehenen Vermittlungsweg über die Schulen.",
    open: "Kurs- oder Kooperationsberichte zeigen, welche Schulen tatsächlich vermittelt und gegebenenfalls bei der Durchführung mitgewirkt haben.",
    relatedSources: [
      ["DLRG · Teilnahme und Elternbrief", "https://mv.dlrg.de/lehrgaenge/schwimmausbildung/mv-kann-schwimmen/"]
    ],
    checklist: [
      { title: "Vermittlungsweg über den Elternbrief dokumentiert", detail: "Für die Teilnahme an den DLRG-Kursen ist ein Elternbrief der Schule vorgesehen.", source: 1 },
      { title: "Beteiligte Schulen und tatsächliche Vermittlungen belegt", detail: "Kursberichte zeigen, welche Schulen Kinder vermittelt haben." },
      { title: "Beiträge zur Kursdurchführung dokumentiert", detail: "Soweit Schulen bei der Durchführung mitwirken, zeigen Kurs- oder Kooperationsberichte ihre konkrete Beteiligung." }
    ]
  }],
  "MV26-03-068": [{
    date: "2026-12-15",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "Das Land dokumentiert Aktivitäten in Kitas und Schulen. In Greifswald ist im Wintersemester 2026/27 ein Hochschulangebot ausgewiesen.",
    sourceTitle: "Land · Schülerwort",
    url: "https://land-mv.de/aktuelles/presse/pressemitteilung/abstimmung-ueber-das-niederdeutsche-schuelerwort",
    evidence: "Das Land nennt Niederdeutsch-Aktivitäten in Kitas und Schulen und dokumentiert den Schülerwort-Wettbewerb im November. Für das Wintersemester 2026/27 weist die Universität Greifswald eine Lehrveranstaltung zur Vermittlung aus. Offen sind Reichweite und Förderentscheidungen je Bildungsstufe, insbesondere in Ausbildung und Erwachsenenbildung, sowie ein nachvollziehbarer Vergleich zum Ausgangsstand.",
    status: "partial",
    reason: "Das Land dokumentiert Aktivitäten in Kitas und Schulen. In Greifswald ist im Wintersemester 2026/27 ein Hochschulangebot ausgewiesen.",
    open: "Reichweite und Förderentscheidungen je Bildungsstufe, insbesondere in Ausbildung und Erwachsenenbildung, sowie ein Vergleich zum bisherigen Angebot.",
    relatedSources: [
      ["Universität Greifswald · Plattdeutsch in der Praxis", "https://his.uni-greifswald.de/qisserver/rds?menuid=editlectures&moduleCall=webInfo&publishConfFile=webInfo&publishSubDir=veranstaltung&publishid=77924&state=verpublish&status=init&vmfile=no&xmlheader="]
    ]
  }],
  "MV26-03-070": [{
    date: "2026-12-15",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "Ein Europaschulnetz und zentrale Unterstützung sind dokumentiert. Eine Schule hat einen Erasmus-Austausch für November ausgewiesen.",
    sourceTitle: "Land · 24 Europaschulen",
    url: "https://www.europa-mv.de/Service/Presse/?id=219640&processor=processor.sa.pressemitteilung",
    evidence: "Das Land beziffert den Ausgangsstand auf 24 Europaschulen. Die Landeskoordinierung beschreibt Unterstützung für europäische Projekte. Eine Schule in Hagenow führt einen Erasmus-Austausch mit Griechenland im November im Kalender. Offen sind ein Durchführungsbericht und vergleichbare aktuelle Zahlen zu Erasmus+-Projekten, beteiligten Schulen und dem Europaschulnetz.",
    status: "partial",
    reason: "Ein Europaschulnetz und zentrale Unterstützung sind dokumentiert. Eine Schule hat einen Erasmus-Austausch für November ausgewiesen.",
    open: "Ein Durchführungsbericht zum Austausch und vergleichbare aktuelle Zahlen zum Europaschulnetz, zu Erasmus+-Projekten und zu beteiligten Schulen.",
    relatedSources: [
      ["Europe Direct · Koordinierung", "https://www.eiz-rostock.de/europe-direct/unterwegs-in-mecklenburg-vorpommern/"],
      ["Schule in Hagenow · Kalender", "https://www.evangelische-schule-hagenow.de/"]
    ]
  }],
  "MV26-03-072": [{
    date: "2026-12-15",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "Die Schule Karlshagen dokumentiert einen Schüleraustausch. In Torgelow entwickelten Berufsschulen gemeinsame Ausbildungsinhalte weiter.",
    sourceTitle: "Landkreis · Lehrkräftetreffen in Torgelow",
    url: "https://www.kreis-vg.de/Landkreis/Grenz%C3%BCberschreitende-Ausbildung-im-Fokus-Deutsch-polnisches-Lehrkr%C3%A4ftetreffen-in-Torgelow-Kolejne-spotkanie-nauczycieli-szk%C3%B3-322-zawodowych-z-Polski-i-z-Niemiec-w-Torgelow.php?object=tx,3079.47782.1",
    evidence: "Das Amtsblatt Usedom-Nord dokumentiert einen durchgeführten Schüleraustausch der Schule Karlshagen mit ihrer Partnerschule in Stettin. Der Kreis Vorpommern-Greifswald berichtet über gemeinsam weiterentwickelte Ausbildungsinhalte beim Lehrkräftetreffen in Torgelow vom 16. bis 18. November. Offen sind ein landesweiter Vergleich der Partnerschaften und Belege für den Umfang des Ausbaus.",
    status: "partial",
    reason: "Die Schule Karlshagen dokumentiert einen Schüleraustausch. In Torgelow entwickelten Berufsschulen gemeinsame Ausbildungsinhalte weiter.",
    open: "Ein landesweiter Vergleich der Partnerschaften und ein Nachweis dazu, in welchem Umfang gemeinsame Aktivitäten ausgebaut wurden.",
    relatedSources: [
      ["Amt Usedom-Nord · Schüleraustausch, PDF-S. 23", "https://amtusedomnord.de/wp-content/uploads/2026/11/Amtsblatt-November-2026.pdf#page=23"]
    ]
  }],
  "MV26-03-076": [{
    date: "2026-12-15",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "Das Schulgesetz ermöglicht Verwaltungspersonal. Eine gesonderte Bedarfserhebung für Schulleitungen ist öffentlich bislang nicht belegt.",
    sourceTitle: "Koalitionsvertrag · PDF-S. 43",
    url: "https://spd-mv.de/uploads/bilderpool/2-Mecklenburg-Vorpommern/Wahlen-und-Kandidaturen/2026-Landtagswahlen/Koalitionsvertrag/MV-Koalition_2026_Vertrag_web.pdf#page=43",
    evidence: "Das Schulgesetz eröffnet den Einsatz von Verwaltungspersonal. In den gesichteten Unterlagen fehlt eine dokumentierte Prüfung, die den Bedarf der Schulleitungen an Personal, Zeit oder anderen Mitteln erhebt und Bereitstellungsoptionen bewertet. Offen sind Prüfauftrag oder Arbeitsstand und später das Ergebnis.",
    status: "noEvidence",
    reason: "Das Schulgesetz ermöglicht Verwaltungspersonal. Eine gesonderte Bedarfserhebung für Schulleitungen ist öffentlich bislang nicht belegt.",
    open: "Ein dokumentierter Prüfauftrag oder Arbeitsstand sowie ein Ergebnis zu Personal-, Zeit- und Sachmittelbedarf und möglichen Bereitstellungswegen.",
    relatedSources: [
      ["§ 100 SchulG", "https://www.landesrecht.online/MV/SchulG/100"]
    ]
  }],
  "MV26-03-078": [{
    date: "2026-12-15",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "Die GEW kommentiert die angekündigte Absenkung. Für weitere Schularten fehlt ein belegter Prüfstand.",
    sourceTitle: "Koalitionsvertrag · PDF-S. 43",
    url: "https://spd-mv.de/uploads/bilderpool/2-Mecklenburg-Vorpommern/Wahlen-und-Kandidaturen/2026-Landtagswahlen/Koalitionsvertrag/MV-Koalition_2026_Vertrag_web.pdf#page=43",
    evidence: "Der Vertrag sieht eine erste Absenkung zum Schuljahr 2031/32 vor und setzt für die Prüfung weiterer Schularten das Ende der Wahlperiode als Frist. Die GEW kommentiert die Ankündigung. In den gesichteten Unterlagen fehlt ein dokumentierter Beginn der gesonderten Prüfung, etwa eine Beauftragung oder ein Vergleich der Schularten. Das Prüfergebnis und eine spätere Senkung sind gesonderte Schritte.",
    status: "noEvidence",
    reason: "Die GEW kommentiert die angekündigte Absenkung. Für weitere Schularten fehlt ein belegter Prüfstand.",
    open: "Ein Prüfauftrag oder Arbeitsstand zum Vergleich weiterer Schularten und das bis Ende der Wahlperiode erwartete Ergebnis.",
    relatedSources: [
      ["GEW · Stellungnahme vom 11. November", "https://www.gew-mv.de/presse/detailseite/bildung-im-koalitionsvertrag-gew-im-wesentlichen-zufrieden-kritik-an-geplanter-erhoehung-der-wochenarbeitszeit"]
    ]
  }],
  "MV26-03-083": [{
    date: "2026-12-15",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "Eine Studie gibt Empfehlungen zum Arbeitszeitmanagement. Die zugesagte gemeinsame Landesprüfung ist noch nicht öffentlich dokumentiert.",
    sourceTitle: "Universität Göttingen · Studie und Empfehlungen",
    url: "https://kooperationsstelle.uni-goettingen.de/termine?cHash=218b1c72029906543e92e511d4a258ff&tx_news_pi1%5Baction%5D=detail&tx_news_pi1%5Bcontroller%5D=News&tx_news_pi1%5Bnews%5D=102",
    evidence: "Die Universität Göttingen hat im Oktober eine Studie zur Attraktivität des Lehrberufs in MV und Empfehlungen zum Arbeitszeitmanagement vorgestellt. In den gesichteten Unterlagen fehlt ein Arbeitsstand der zugesagten Landesprüfung beider Fragen mit Vertretungen der Lehrkräfte und Schulleitungen. Später zählt das gemeinsame dokumentierte Ergebnis.",
    status: "noEvidence",
    reason: "Eine Studie gibt Empfehlungen zum Arbeitszeitmanagement. Die zugesagte gemeinsame Landesprüfung ist noch nicht öffentlich dokumentiert.",
    open: "Ein Arbeitsstand und später ein Prüfergebnis zu Arbeitszeiterfassung und Aufgabenprofilen unter Beteiligung der Vertretungen der Lehrkräfte und Schulleitungen.",
    relatedSources: [
      ["Koalitionsvertrag · PDF-S. 43", "https://spd-mv.de/uploads/bilderpool/2-Mecklenburg-Vorpommern/Wahlen-und-Kandidaturen/2026-Landtagswahlen/Koalitionsvertrag/MV-Koalition_2026_Vertrag_web.pdf#page=43"]
    ]
  }],
  "MV26-03-085": [{
    date: "2026-12-15",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "Das Land führt die Stellenwerbung weiter und hat Schulmessen für den ländlichen Raum angekündigt.",
    sourceTitle: "Land · landesweite Schulmessen",
    url: "https://www.lehrer-in-mv.de/lehramt-studieren/schulmessen",
    evidence: "Das Karriereportal des Landes führt die Stellenwerbung weiter und dokumentiert für November Schulmessen für Studierende mit Schwerpunkt auf Schulen im ländlichen Raum. Offen sind Durchführungs- oder Reichweitenzahlen und konkrete Nachweise zur Ansprache besonders benachteiligter Schulen. Die getrennte Danke-Aktion richtet sich an bereits beschäftigte Lehrkräfte.",
    status: "partial",
    reason: "Das Land führt die Stellenwerbung weiter und hat Schulmessen für den ländlichen Raum angekündigt.",
    open: "Durchführungs- oder Reichweitenzahlen der Aktionen und Nachweise über die Ansprache besonders benachteiligter Schulen.",
    relatedSources: [
      ["Land · Stellenwerbung und Danke-Aktion", "https://www.lehrer-in-mv.de/"]
    ]
  }],
  "MV26-03-090": [{
    date: "2026-12-15",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "Ein Schulkonzept zur beruflichen Orientierung ist vorhanden. Eine gesonderte Prüfung im Rahmen der Lehrkräftebildung ist öffentlich nicht dokumentiert.",
    sourceTitle: "Land · berufliche Orientierung",
    url: "https://www.land-mv.de/seite/berufliche-orientierung",
    evidence: "Das Land dokumentiert ein bestehendes Schulkonzept mit beauftragten Lehrkräften. In den gesichteten Unterlagen fehlt ein dokumentierter Beginn der im Vertrag genannten Prüfung im Rahmen der Weiterentwicklung der Lehrkräftebildung. Das erwartete Ergebnis sollte untersuchte Möglichkeiten benennen und zeigen, wie die Aufgabe über Fächer und Ausbildungsphasen hinweg gestärkt werden kann.",
    status: "noEvidence",
    reason: "Ein Schulkonzept zur beruflichen Orientierung ist vorhanden. Eine gesonderte Prüfung im Rahmen der Lehrkräftebildung ist öffentlich nicht dokumentiert.",
    open: "Ein Arbeitsstand und später ein Ergebnis zu den Möglichkeiten, berufliche Orientierung als gemeinsame Aufgabe über Fächer und Ausbildungsphasen hinweg zu stärken.",
    relatedSources: [
      ["Koalitionsvertrag · PDF-S. 44", "https://spd-mv.de/uploads/bilderpool/2-Mecklenburg-Vorpommern/Wahlen-und-Kandidaturen/2026-Landtagswahlen/Koalitionsvertrag/MV-Koalition_2026_Vertrag_web.pdf#page=44"]
    ]
  }],
  "MV26-03-091": [{
    date: "2026-12-15",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "Eine Seiteneinstiegsqualifizierung ist ausgeschrieben und die Studienordnung für den Mathematik-Quereinstieg liegt vor.",
    sourceTitle: "Berufsakademie Nord · Seiteneinstiegsqualifizierung",
    url: "https://ba-nord.de/kurse/seiteneinstieg-lehrberuf-seq/",
    evidence: "Eine akkreditierte Seiteneinstiegsqualifizierung für Schul- und Fachpraxispädagogik ist für 2026/27 ausgeschrieben. Für den Mathematik-Quereinstieg liegt eine Studienordnung vor. Die Universität Greifswald nennt für die Einschreibung aktuell das Wintersemester 2027/28. Offen sind tatsächliche Teilnahme, weitere Angebote nach Mangelfach und Region sowie der Übergang in den Schuldienst.",
    status: "partial",
    reason: "Eine Seiteneinstiegsqualifizierung ist ausgeschrieben und die Studienordnung für den Mathematik-Quereinstieg liegt vor.",
    open: "Durchführung und Teilnahme der neuen Angebote, weitere Angebote nach Mangelfach und Region sowie der Übergang in den Schuldienst.",
    relatedSources: [
      ["Universität Greifswald · Studienordnung", "https://www.uni-greifswald.de/storages/uni-greifswald/2_Studium/2.4_Rund_um_die_Pruefungen/2.4.1_Pruefungs_und_Studienordnungen/Master/Master_of_Education/PSO-MEd-Mathematik_Quereinstieg-LA-2026.pdf#page=2"],
      ["Universität Greifswald · aktueller Studienstart", "https://www.uni-greifswald.de/studium/vor-dem-studium/lehramt-studieren/"]
    ],
    checklist: [
      { title: "Seiteneinstiegskurs ausgeschrieben", detail: "Die Berufsakademie Nord dokumentiert die akkreditierte Qualifizierung.", source: 0 },
      { title: "Studienordnung für Mathematik-Quereinstieg veröffentlicht", detail: "Die Universität Greifswald regelt den Zugang und den Studienablauf.", source: 1 },
      { title: "Durchführung und Teilnahme belegt", detail: "Kurs- oder Hochschulberichte zeigen, dass die Angebote genutzt werden." },
      { title: "Einsatz nach Fach- und Personalbedarf belegt", detail: "Einstellungsdaten zeigen, in welchen Fächern und Regionen Absolventinnen und Absolventen unterrichten." }
    ]
  }],
  "MV26-03-093": [{
    date: "2026-12-15",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "Das Karriereportal weist Beförderungsstellen aus. Eine gesonderte Prüfung der Entwicklungsperspektiven nach Schularten ist öffentlich nicht belegt.",
    sourceTitle: "Land · bestehende Beförderungsstellen",
    url: "https://www.lehrer-in-mv.de/perspektiven-und-karriere/befoerderungsstellen",
    evidence: "Das Karriereportal dokumentiert bestehende Beförderungsstellen. Ein gesonderter Arbeitsstand, in dem das Land die Entwicklungsperspektiven verschiedener Schularten und mögliche Änderungen vergleicht, war öffentlich nicht auffindbar. Offen sind Prüfauftrag oder Arbeitsstand und später das Ergebnis.",
    status: "noEvidence",
    reason: "Das Karriereportal weist Beförderungsstellen aus. Eine gesonderte Prüfung der Entwicklungsperspektiven nach Schularten ist öffentlich nicht belegt.",
    open: "Ein Prüfauftrag oder Arbeitsstand und ein Vergleich der Schularten mit möglichen Änderungen bei Entwicklung und Beförderung.",
    relatedSources: [
      ["Koalitionsvertrag · PDF-S. 44", "https://spd-mv.de/uploads/bilderpool/2-Mecklenburg-Vorpommern/Wahlen-und-Kandidaturen/2026-Landtagswahlen/Koalitionsvertrag/MV-Koalition_2026_Vertrag_web.pdf#page=44"]
    ]
  }],
  "MV26-03-094": [{
    date: "2026-12-15",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "Die Digitale Landesschule dokumentiert die vorhandenen Fächer und hat ein neues Buchungssystem bereitgestellt.",
    sourceTitle: "Bildungsserver · Angebote und Buchung",
    url: "https://www.bildung-mv.de/unterricht/digitalisierung/digitale-landesschule/",
    evidence: "Das Land dokumentiert bereits hinzugekommene Fächer im Schuljahr 2025/26. Seit 26. Oktober 2026 steht ein Buchungssystem für Vertretungsunterricht und Deutsch als Zweitsprache bereit. Offen sind eine nach Fächern und Schularten aufgeschlüsselte Liste der neuen Angebote 2026/27, Angebote zur beruflichen Orientierung und aktuelle Nutzungszahlen.",
    status: "active",
    reason: "Die Digitale Landesschule dokumentiert die vorhandenen Fächer und hat ein neues Buchungssystem bereitgestellt.",
    open: "Ein Vergleich der neuen Fachangebote nach Jahrgang und Schulart, Angebote zur beruflichen Orientierung und aktuelle Nutzungszahlen.",
    relatedSources: [
      ["Land · Ausbau und Nutzung im Ausgangsstand", "https://www.regierung-mv.de/Landesregierung/bm/Presse/Aktuelle-Pressemitteilungen/?id=222533&processor=processor.sa.pressemitteilung"]
    ],
    checklist: [
      { title: "Bestehende Fächer und neues Buchungssystem dokumentiert", detail: "Der Bildungsserver nennt die verfügbaren Fächer und den Start des Buchungssystems am 26. Oktober 2026.", source: 0 },
      { title: "Neue Fächer nach Schulart und Jahrgang veröffentlicht", detail: "Ein Angebotsvergleich zeigt die Ergänzungen für Schulen." },
      { title: "Berufliche Orientierung und Nutzung belegt", detail: "Angebots- und Nutzungsdaten zeigen, welche Leistungen tatsächlich genutzt werden." }
    ]
  }],
  "MV26-03-096": [{
    date: "2026-12-15",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "Die Eigenverantwortung der Schulen ist gesetzlich verankert. Ein Start der Prüfung weiterer Spielräume ist öffentlich nicht dokumentiert.",
    sourceTitle: "§ 39a SchulG",
    url: "https://www.landesrecht.online/MV/SchulG/39a",
    evidence: "§ 39a SchulG regelt bereits die schulische Eigenverantwortung. Für die neu zugesagte Prüfung waren im Zeitraum keine Beauftragung, keine untersuchten Optionen und kein Ergebnis öffentlich dokumentiert. Offen ist, welche zusätzlichen Entscheidungen Schulen selbst treffen könnten und unter welchen Voraussetzungen.",
    status: "noEvidence",
    reason: "Die Eigenverantwortung der Schulen ist gesetzlich verankert. Ein Start der Prüfung weiterer Spielräume ist öffentlich nicht dokumentiert.",
    open: "Ein Prüfbericht, der zusätzliche Spielräume und ihre Voraussetzungen nennt, sowie ein dokumentierter Prüfauftrag oder Arbeitsstand.",
    relatedSources: [
      ["Koalitionsvertrag · PDF-S. 44", "https://spd-mv.de/uploads/bilderpool/2-Mecklenburg-Vorpommern/Wahlen-und-Kandidaturen/2026-Landtagswahlen/Koalitionsvertrag/MV-Koalition_2026_Vertrag_web.pdf#page=44"]
    ]
  }],
  "MV26-03-098": [{
    date: "2026-12-15",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "Das Land meldet den Beginn eines Piloten zur datengestützten Entwicklung. Der Haushaltsentwurf sieht dafür ein Fortbildungsangebot des IQ M-V vor.",
    sourceTitle: "Land · Start des Pilots",
    url: "https://www.regierung-mv.de/Aktuell/?id=223610&processor=processor.sa.pressemitteilung",
    evidence: "Das Land dokumentiert den Start eines Piloten zur datengestützten Schul- und Unterrichtsentwicklung zum Schuljahr 2026/27. Das IQ M-V verantwortet das Verfahren der externen Schulevaluation. Der Haushaltsentwurf beschreibt ein darauf zugeschnittenes Fortbildungsangebot des Instituts. Offen sind die konkret hinzugekommenen Leistungen, dauerhaft veränderte Zuständigkeiten und ein Bericht zur Nutzung durch Schulen.",
    status: "active",
    reason: "Das Land meldet den Beginn eines Piloten zur datengestützten Entwicklung. Der Haushaltsentwurf sieht dafür ein Fortbildungsangebot des IQ M-V vor.",
    open: "Nachweise über neue Leistungen, dauerhaft veränderte Zuständigkeiten und einen Bericht zur Nutzung durch Schulen.",
    relatedSources: [
      ["Bildungsserver · externe Evaluation", "https://www.bildung-mv.de/schule/schulentwicklung/daten-und-evaluation/evaluation/"],
      ["Landtag · Aufgabenplanung im Haushaltsentwurf", "https://www.landtag-mv.de/fileadmin/1.Abteilung_P/PA4_Finanzausschuss/Dokumente_8.WP/Unterlagen_zum_Haushalt/Hpl_2026_2027/Drs08-5200.pdf#page=82"]
    ]
  }],
  "MV26-03-103": [{
    date: "2026-12-15",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "Grevesmühlen dokumentiert Förderung und den ersten genutzten Bauabschnitt. Die Ausschreibung im November belegt die Fortführung.",
    sourceTitle: "Land · Schulbauförderung",
    url: "https://land-mv.de/seite/schulbaufoerderung",
    evidence: "Das Land führt den Schulcampus Grevesmühlen als gefördertes Schulbauvorhaben. Die Stadt dokumentiert abgerechnete Förderung und die Inbetriebnahme der Regionalen Schule im ersten Bauabschnitt. Die Ausschreibung eines Loses im November belegt die Fortführung des Projekts. Offen sind Förderkriterien und Bewilligungen, aus denen sich eine landesweite Priorität für ländliche Campusmodelle ergibt.",
    status: "partial",
    reason: "Grevesmühlen dokumentiert Förderung und den ersten genutzten Bauabschnitt. Die Ausschreibung im November belegt die Fortführung.",
    open: "Förderkriterien und Bewilligungen, die eine landesweite Priorität für ländliche Campusmodelle erkennen lassen.",
    relatedSources: [
      ["Stadt Grevesmühlen · Jahresbericht, PDF-S. 69", "https://www.grevesmuehlen.de/files/bilder/Neuigkeiten/2025%20Neuigkeiten%20allgemein/2025-04/Jahresbericht%20der%20Stadt%20Grevesm%C3%BChlen%202024.pdf#page=69"],
      ["Vergabebekanntmachung · Bauabschnitt 2", "https://tendigo.de/ausschreibung/stadt-grevesmuehlen-schulcampus-2-ba-neubau-grundschule-25f426ef85"]
    ]
  }],
  "MV26-03-106": [{
    date: "2026-12-15",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "Landesempfehlungen, örtliche Schulregeln und die Umsetzung an einem Gymnasium sind dokumentiert.",
    sourceTitle: "Bildungsserver · Empfehlungen",
    url: "https://www.bildung-mv.de/unterricht/digitalisierung/nutzungsempfehlung-digitale-geraete/",
    evidence: "Das Land hat altersabhängige Empfehlungen veröffentlicht. Rostocker und Wismarer Schulen veröffentlichen eigene Regeln. Der NDR dokumentiert im Dezember die tatsächliche Umsetzung am Gymnasium in Lübz. Offen sind landesweit vergleichbare Nachweise zur Anwendung in verschiedenen Schularten und Jahrgangsstufen.",
    status: "partial",
    reason: "Landesempfehlungen, örtliche Schulregeln und die Umsetzung an einem Gymnasium sind dokumentiert.",
    open: "Vergleichbare Nachweise zur tatsächlichen Anwendung in verschiedenen Schularten und Jahrgangsstufen.",
    relatedSources: [
      ["St. Georg Schule Rostock · Nutzungsordnung", "https://www.stgeorg-schule.de/service/downloadbereich"],
      ["Gerhart-Hauptmann-Gymnasium Wismar · Schulordnung", "https://www.ghg-wismar.com/index.php/schule/schulordnung"],
      ["NDR · Schulalltag in Lübz", "https://www.tagesschau.de/inland/regional/mecklenburgvorpommern/schule-ohne-handy-erste-bilanz-nach-drei-monaten,handy-248.html"]
    ]
  }],
  "MV26-03-107": [{
    date: "2026-12-15",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "Einzelne Schulregeln sind veröffentlicht. Der Stichtag 31. Dezember 2026 steht noch bevor.",
    sourceTitle: "Koalitionsvertrag · PDF-S. 45",
    url: "https://spd-mv.de/uploads/bilderpool/2-Mecklenburg-Vorpommern/Wahlen-und-Kandidaturen/2026-Landtagswahlen/Koalitionsvertrag/MV-Koalition_2026_Vertrag_web.pdf#page=45",
    evidence: "Die Empfehlungen des Landes liegen vor und einzelne Schulen haben eigene Regeln veröffentlicht. Die Frist am 31. Dezember liegt nach dem Prüfdatum. Offen ist zum Stichtag eine Übersicht pro Schule über den gültigen Beschluss oder die verbindliche Anwendung der Landesregeln, einschließlich der Grundlage für Schulen ohne eigenen Beschluss.",
    status: "active",
    reason: "Einzelne Schulregeln sind veröffentlicht. Der Stichtag 31. Dezember 2026 steht noch bevor.",
    open: "Je Schule ein gültiger Beschluss zum Stichtag oder ein Nachweis zur verbindlichen Anwendung der Landesregeln samt Grundlage.",
    relatedSources: [
      ["Bildungsserver · Regelungsweg", "https://www.bildung-mv.de/unterricht/digitalisierung/nutzungsempfehlung-digitale-geraete/"],
      ["St. Georg Schule Rostock · Nutzungsordnung", "https://www.stgeorg-schule.de/service/downloadbereich"]
    ],
    checklist: [
      { title: "Empfehlungen und einzelne veröffentlichte Schulregeln dokumentiert", detail: "Der Bildungsserver erläutert das Verfahren. Die St. Georg Schule in Rostock veröffentlicht eigene Regeln.", source: 2 },
      { title: "Gültige Beschlüsse zum 31. Dezember 2026 pro Schule erfasst", detail: "Ein Abgleich nach Standorten zeigt, welche Schulkonferenzen beschlossen haben." },
      { title: "Verbindliche Landesregeln ohne eigenen Beschluss nachgewiesen", detail: "Nachweise zeigen, an welchen Schulen die Landesregeln verbindlich gelten und worauf das beruht." }
    ]
  }],
  "MV26-03-108": [{
    date: "2026-12-15",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "Das Land hat eine Evaluation für 2027/28 angekündigt. Der NDR berichtet über erste Erfahrungen an einer Schule.",
    sourceTitle: "Bildungsserver · geplanter Evaluationszeitpunkt",
    url: "https://www.bildung-mv.de/unterricht/digitalisierung/nutzungsempfehlung-digitale-geraete/",
    evidence: "Der Bildungsserver nennt 2027/28 als geplantes Evaluationsjahr. Der NDR dokumentiert erste Erfahrungen an einer Schule. In den geprüften Unterlagen fehlen ein landesweiter Evaluationsauftrag, eine dokumentierte Datenerhebung und der Ergebnisbericht zur Umsetzung und zu den Wirkungen.",
    status: "noEvidence",
    reason: "Das Land hat eine Evaluation für 2027/28 angekündigt. Der NDR berichtet über erste Erfahrungen an einer Schule.",
    open: "Ein dokumentierter Evaluationsauftrag oder Arbeitsstand und ein Bericht, der die Anwendung und beobachteten Wirkungen untersucht.",
    relatedSources: [
      ["NDR · Erfahrungen in Lübz", "https://www.tagesschau.de/inland/regional/mecklenburgvorpommern/schule-ohne-handy-erste-bilanz-nach-drei-monaten,handy-248.html"]
    ]
  }],
  "MV26-03-112-A": [{
    date: "2026-12-15",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "Die Planungsverordnung und Standortverzeichnisse für berufliche Schulen dokumentieren die Grundlage und die aktuelle Verteilung.",
    sourceTitle: "Mitteilungsblatt · Planungsverordnung, PDF-S. 43",
    url: "https://land-mv.de/sites/default/files/2026-10/2.AK_Mitteilungsblatt_5_2026.pdf#page=43",
    evidence: "Das Land hat im Juni die Planung für 2026/27 bis 2035/36 geregelt. Das Zuständigkeitsverzeichnis 2026/27 und die Übersicht der Arbeitsagentur zeigen aktuelle Schulstandorte und Einzugsbereiche. Offen sind ein landesweiter Vergleich der Standorte und Bildungsgänge über mehrere Schuljahre und aktuelle Standortentscheidungen, die die regionale Abdeckung nachvollziehbar sichern.",
    status: "partial",
    reason: "Die Planungsverordnung und Standortverzeichnisse für berufliche Schulen dokumentieren die Grundlage und die aktuelle Verteilung.",
    open: "Ein landesweiter Zeitvergleich der Standorte und Bildungsgänge sowie aktuelle Entscheidungen zur Sicherung der regionalen Abdeckung.",
    relatedSources: [
      ["Mitteilungsblatt · Verzeichnis 2026/27, PDF-S. 28", "https://land-mv.de/sites/default/files/2026-10/2.AK_Mitteilungsblatt_5_2026.pdf#page=28"],
      ["Arbeitsagentur · regionale Ausbildungsangebote, PDF-S. 39", "https://www.arbeitsagentur.de/vor-ort/datei/wegweiser_2026_2027_ba285139.pdf#page=39"]
    ]
  }],
  "MV26-04-002": [{
    date: "2026-12-15",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "Hochschulrecht und Zielvereinbarungen decken alle fünf Orte ab.",
    sourceTitle: "Landeshochschulgesetz · § 1",
    url: "https://www.umwelt-online.de/regelwerk/allgemei/laender/mv/hschg26.htm",
    evidence: "Das Hochschulgesetz und die Zielvereinbarungen 2026–2030 decken Rostock, Greifswald, Wismar, Stralsund und Neubrandenburg ab. Der Planungsrahmen umfasst alle fünf Orte. Offen ist ein aktueller Abgleich von Fortbestand und tatsächlich umgesetzten Entwicklungsmaßnahmen an jedem Standort.",
    status: "partial",
    reason: "Hochschulrecht und Zielvereinbarungen decken alle fünf Orte ab.",
    open: "Amtliche Angaben zum Fortbestand im Prüfzeitraum und Berichte über umgesetzte Entwicklungsschritte je Ort.",
    relatedSources: [
      ["Landtag · Zustimmung zu den Zielvereinbarungen", "https://www.dokumentation.landtag-mv.de/parldok/dokument/70228/8_124_beschlussprotokoll_8_124#page=8"]
    ],
    checklist: [
      { title: "Alle fünf Standorte vom Planungsrahmen erfasst", detail: "Die Zielvereinbarungen des Landes umfassen die Hochschulen an allen fünf Standorten.", source: 1 },
      { title: "Fortbestand im Berichtszeitraum je Ort belegt", detail: "Amtliche Standort- und Haushaltsdaten zeigen den Fortbestand." },
      { title: "Entwicklungsschritte je Standort dokumentiert", detail: "Hochschulberichte zeigen, was an jedem Standort tatsächlich weiterentwickelt wurde." }
    ]
  }],
  "MV26-04-003-A": [{
    date: "2026-12-15",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "Im Arbeitsprogramm des Wissenschaftsrats ist eine bundesweite Betrachtung dokumentiert. Ein eigenständiger Landesauftrag ist öffentlich nicht belegt.",
    sourceTitle: "Wissenschaftsrat · Arbeitsprogramm, PDF-S. 15",
    url: "https://www.wissenschaftsrat.de/download/2026/Arbeitsprogramm.pdf?__blob=publicationFile&v=10#page=15",
    evidence: "Das Arbeitsprogramm des Wissenschaftsrats bis Januar 2027 enthält eine bundesweite Betrachtung des staatlichen Hochschulsystems. Ein eigener Auftrag des Landes zur Hochschulstruktur in MV und zu den Folgen von KI war öffentlich nicht auffindbar. Maßgeblicher nächster Nachweis ist der Auftrag mit dem Prüfgegenstand. Das Gutachten folgt gesondert.",
    status: "noEvidence",
    reason: "Im Arbeitsprogramm des Wissenschaftsrats ist eine bundesweite Betrachtung dokumentiert. Ein eigenständiger Landesauftrag ist öffentlich nicht belegt.",
    open: "Ein offizieller Auftrag des Landes zur Hochschulstruktur und zu KI-Folgen. Das spätere Gutachten ist ein eigener Meilenstein.",
    relatedSources: [
      ["Koalitionsvertrag · PDF-S. 49", "https://spd-mv.de/uploads/bilderpool/2-Mecklenburg-Vorpommern/Wahlen-und-Kandidaturen/2026-Landtagswahlen/Koalitionsvertrag/MV-Koalition_2026_Vertrag_web.pdf#page=49"]
    ]
  }],
  "MV26-04-004": [{
    date: "2026-12-15",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "Die Zielvereinbarungen geben Entwicklungsziele und finanzielle Planungsgrößen vor.",
    sourceTitle: "Land · Hochschulentwicklung und Vereinbarungen",
    url: "https://land-mv.de/seite/hochschulentwicklung",
    evidence: "Die Zielvereinbarungen 2026–2030 geben den Hochschulen Entwicklungsziele und finanzielle Planungsgrößen vor. Der Landtag stimmte ihnen im Januar 2026 zu. Offen bleibt, welche weitergehende Beratung oder Unterstützung einzelne Hochschulen bei konkreten Strategie- oder Haushaltsentscheidungen in der neuen Wahlperiode erhalten.",
    status: "partial",
    reason: "Die Zielvereinbarungen geben Entwicklungsziele und finanzielle Planungsgrößen vor.",
    open: "Nachweise, welche Hochschulen im jeweiligen Strategie- oder Haushaltsprozess weitergehende Unterstützung erhalten.",
    relatedSources: [
      ["Landtag · Beschluss", "https://www.dokumentation.landtag-mv.de/parldok/dokument/70228/8_124_beschlussprotokoll_8_124#page=8"]
    ]
  }],
  "MV26-04-005": [{
    date: "2026-12-15",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "Doppelhaushalt und Zielvereinbarungen dokumentieren Landesmittel und finanzielle Planungsgrößen.",
    sourceTitle: "Land · Haushaltsplan 2026/27",
    url: "https://land-mv.de/seite/haushaltsplan-20262027",
    evidence: "Der Doppelhaushalt 2026/27 und die Zielvereinbarungen dokumentieren Landesmittel und finanzielle Planungsgrößen. Für die Beurteilung der auskömmlichen Finanzierung fehlen je Hochschule die tatsächlichen Grundmittel und laufenden Kosten im Zeitvergleich. Die Bund-Länder-Einigung zum Zukunftsvertrag im Dezember betrifft einen gesonderten Finanzierungsbaustein.",
    status: "partial",
    reason: "Doppelhaushalt und Zielvereinbarungen dokumentieren Landesmittel und finanzielle Planungsgrößen.",
    open: "Vergleichbare Angaben zu tatsächlich verfügbaren Grundmitteln und laufenden Kosten nach Hochschulen.",
    relatedSources: [
      ["Land · Hochschulentwicklung", "https://land-mv.de/seite/hochschulentwicklung"],
      ["Land · Beschluss zur Bund-Länder-Finanzierung", "https://www.land-mv.de/aktuelles/presse/pressemitteilung/wissenschaft-bund-und-laender-einigen-sich-auf-langfristige"]
    ]
  }],
  "MV26-04-007": [{
    date: "2026-12-15",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "Die Selbstverwaltung ist rechtlich geregelt. Der Greifswalder Senat dokumentiert aktuelle Beschlüsse.",
    sourceTitle: "Land · Landeshochschulgesetz",
    url: "https://www.land-mv.de/seite/neues-landeshochschulgesetz",
    evidence: "Das Landeshochschulgesetz regelt die Selbstverwaltung und die hochschulinternen Gremien. Der Greifswalder Senat dokumentiert Beschlüsse vom 18. November. Damit ist die Arbeit eines gewählten Gremiums im Prüfzeitraum greifbar. Offen bleiben vergleichbare aktuelle Nachweise weiterer Hochschulen.",
    status: "partial",
    reason: "Die Selbstverwaltung ist rechtlich geregelt. Der Greifswalder Senat dokumentiert aktuelle Beschlüsse.",
    open: "Berichte über die Tätigkeit oder Wahlen demokratischer Gremien an weiteren Hochschulen im Berichtszeitraum.",
    relatedSources: [
      ["Universität Greifswald · Senatsbeschlüsse", "https://www.uni-greifswald.de/universitaet/organisation/leitung-gremien/senat/senatssitzung-ticker/"]
    ]
  }],
  "MV26-04-010": [{
    date: "2026-12-15",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "Rostock stellt Betreuungsmuster und Qualifizierung bereit und hat die erstmalige Wahl eines Graduiertenrats angekündigt.",
    sourceTitle: "Universität Rostock · Betreuungsvereinbarung",
    url: "https://www.uni-rostock.de/forschung/nachwuchsfoerderung/karrierewege/promotion/wege-zur-promotion/",
    evidence: "Rostock stellt Muster für Betreuungsvereinbarungen bereit und bietet Qualifizierung an. Am 19. November kündigte die Universität die erstmalige Wahl eines eigenen Graduiertenrats an, auch für Promovierende der Universitätsmedizin. Offen sind Wahlergebnis und Arbeitsaufnahme sowie Befragungen oder Berichte zu konkreten Verbesserungen bei Betreuung und Arbeitsbedingungen.",
    status: "partial",
    reason: "Rostock stellt Betreuungsmuster und Qualifizierung bereit und hat die erstmalige Wahl eines Graduiertenrats angekündigt.",
    open: "Wahlergebnis und Arbeitsaufnahme des Graduiertenrats sowie belegte Verbesserungen bei Betreuung und Arbeitsbedingungen.",
    relatedSources: [
      ["Universität Rostock · Wahl zum Graduiertenrat", "https://www.ief.uni-rostock.de/fakultaet/ueber-uns/news/detailansicht-der-news/n/universitaet-rostock-waehlt-erstmals-graduiertenrat-19112026-295049/"]
    ]
  }],
  "MV26-04-011": [{
    date: "2026-12-15",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "Die Eckwerte benennen Diversity-Management. Rostock und Greifswald haben konkrete Angebote zu Integration und inklusiver Lehre angekündigt.",
    sourceTitle: "Landtag · Eckwerte, PDF-S. 37",
    url: "https://www.dokumentation.landtag-mv.de/parldok/dokument/63534/8_4471_eckwerte_der_hochschulentwicklung_2026_bis_2030#page=37",
    evidence: "Die Eckwerte enthalten einen Auftrag zum Diversity-Management. Rostock betreibt ein International Welcome Center und kündigte im November einen Willkommenstag mit Beratungseinrichtungen an. Greifswald setzte für den Monatswechsel November/Dezember ein internationales Format zu Inklusion und Hochschuldidaktik an. Offen sind Teilnahme und Rückmeldungen der Betroffenen sowie dokumentierte Verbesserungen beim Zugang an mehreren Hochschulen.",
    status: "partial",
    reason: "Die Eckwerte benennen Diversity-Management. Rostock und Greifswald haben konkrete Angebote zu Integration und inklusiver Lehre angekündigt.",
    open: "Teilnahme und Rückmeldungen der Betroffenen sowie dokumentierte Verbesserungen beim Zugang an mehreren Hochschulen.",
    relatedSources: [
      ["Universität Rostock · Willkommenstag", "https://www.uni-rostock.de/en/universitaet/vielfalt-und-gleichstellung/stabsstelle-talententwicklung-und-diversitaet/vielfalt/veranstaltungen/events-details/n/willkommenstag-fuer-neue-beschaeftigte-283546/"],
      ["Universität Greifswald · Austauschformat", "https://www.uni-greifswald.de/international/internationales-profil/kreativeu/kalender-detailansicht/n/blended-intensive-programme-european-dialogue-in-inclusion-and-university-didactics-285146/"]
    ]
  }],
  "MV26-04-012": [{
    date: "2026-12-15",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "In Rostock und Greifswald sind Mentoringangebote für Doktorandinnen ausgeschrieben, die auch auf Aufgaben in der Wirtschaft vorbereiten.",
    sourceTitle: "Universität Rostock · Mentoring-Ausschreibung",
    url: "https://www.uni-rostock.de/universitaet/vielfalt-und-gleichstellung/karrierewegementoring/neue-ausschreibungen-im-karrierewegementoring-wissenschaft-rostock/",
    evidence: "Rostock und Greifswald haben für Doktorandinnen Mentoring ausgeschrieben, das auch auf Führungsaufgaben in der Wirtschaft vorbereitet. Offen sind dokumentierte Kooperationen mit Unternehmen und Nachweise darüber, wie viele Teilnehmerinnen den Übergang in die Wirtschaft tatsächlich vollziehen.",
    status: "partial",
    reason: "In Rostock und Greifswald sind Mentoringangebote für Doktorandinnen ausgeschrieben, die auch auf Aufgaben in der Wirtschaft vorbereiten.",
    open: "Dokumentierte Kooperationen mit Unternehmen und Nachweise über tatsächliche Übergänge von Teilnehmerinnen in die Wirtschaft.",
    relatedSources: [
      ["Universität Greifswald · Mentoring für Doktorandinnen", "https://www.uni-greifswald.de/universitaet/organisation/gleichstellung/mentoring/doktorandinnen/aktuelle-ausschreibung-2026/"]
    ]
  }],
  "MV26-04-013": [{
    date: "2026-12-15",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "Rostock veröffentlicht Zielwerte und Daten zu Neuberufungen auf W2- und W3-Professuren.",
    sourceTitle: "Universität Rostock · Zielwerte und Berufungen, PDF-S. 6",
    url: "https://www.uni-rostock.de/storages/uni-rostock/UniHome/Verwaltung/Extranet/Gleichstellungsbeauftragte/Kachel_Kaskadenmodell/2026-09-01_GBA_Kaskadenmodell_zum_01.12.2025_Webseite.pdf#page=6",
    evidence: "Die Universität Rostock veröffentlicht Zielwerte für 2026–2030 und Zahlen zu neu berufenen Frauen auf W2- und W3-Professuren. Offen sind ein vergleichbarer Zeitverlauf für mehrere Karrierestufen und Nachweise weiterer Hochschulen.",
    status: "partial",
    reason: "Rostock veröffentlicht Zielwerte und Daten zu Neuberufungen auf W2- und W3-Professuren.",
    open: "Vergleichbare Daten zu mehreren Karrierestufen im Zeitverlauf und Nachweise weiterer Hochschulen."
  }],
  "MV26-04-014": [{
    date: "2026-12-15",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "Greifswald dokumentiert einen Zuwendungsbescheid bis Juni 2028 und eine Ausschreibung für eine über 2027 hinausreichende Mentoringrunde.",
    sourceTitle: "Universität Greifswald · Förderzusage",
    url: "https://www.uni-greifswald.de/universitaet/organisation/gleichstellung/mentoring/news-archiv/news-details/n/abschlussveranstaltung-und-foerderzusage-mentoring-staerkt-frauenkarrieren-in-der-wissenschaft-242665/",
    evidence: "Greifswald dokumentiert einen Zuwendungsbescheid bis Juni 2028 und eine Ausschreibung für eine 16-monatige Runde ab Februar 2027. Damit sind Finanzierung und ein angekündigtes Angebot über den Jahreswechsel 2027/28 hinaus belegt. Offen bleiben die tatsächliche Durchführung 2028 und entsprechende Nachweise für weitere Programme.",
    status: "partial",
    reason: "Greifswald dokumentiert einen Zuwendungsbescheid bis Juni 2028 und eine Ausschreibung für eine über 2027 hinausreichende Mentoringrunde.",
    open: "Nachweise über die tatsächliche Durchführung 2028 und die Fortführung weiterer Programme.",
    relatedSources: [
      ["Universität Greifswald · Ausschreibung", "https://www.uni-greifswald.de/universitaet/organisation/gleichstellung/mentoring/doktorandinnen/aktuelle-ausschreibung-2026/"]
    ],
    checklist: [
      { title: "Förderbescheid bis Juni 2028 dokumentiert", detail: "Die Universität Greifswald nennt Laufzeit und Zuwendung.", source: 0 },
      { title: "Mentoringrunde über Ende 2027 hinaus ausgeschrieben", detail: "Die ausgeschriebene 16-monatige Runde soll im Februar 2027 beginnen.", source: 1 },
      { title: "Durchführung 2028 nachgewiesen", detail: "Berichte bestätigen die laufenden Programme und ihre Durchführung im neuen Förderzeitraum." }
    ]
  }],
  "MV26-04-016": [{
    date: "2026-12-15",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "Greifswald hat zwei konkrete Weiterbildungsformate zu Inklusion und Hochschullehre angeboten.",
    sourceTitle: "Universität Greifswald · Workshop unterstützte Kommunikation",
    url: "https://www.uni-greifswald.de/studium/ansprechpartner/qualitaet-in-studium-und-lehre/hochschuldidaktik/veranstaltung-detailansicht/n/unterstuetzte-kommunikation-uk-reden-ohne-worte-287818/",
    evidence: "Greifswald hat im November ein hochschuldidaktisches Angebot zur unterstützten Kommunikation und Ende November ein länderübergreifendes Format zur inklusiven Lehre angeboten. Offen sind Durchführungs- und Nutzungsberichte sowie konkrete Verbesserungen in Studiengängen, bei der Barrierefreiheit und beim Nachteilsausgleich.",
    status: "partial",
    reason: "Greifswald hat zwei konkrete Weiterbildungsformate zu Inklusion und Hochschullehre angeboten.",
    open: "Durchführung und Nutzung sowie konkrete Verbesserungen in Studiengängen, bei Barrierefreiheit und Nachteilsausgleich.",
    relatedSources: [
      ["Universität Greifswald · Inklusion und Hochschuldidaktik", "https://www.uni-greifswald.de/international/internationales-profil/kreativeu/kalender-detailansicht/n/blended-intensive-programme-european-dialogue-in-inclusion-and-university-didactics-285146/"]
    ]
  }],
  "MV26-04-017-B": [{
    date: "2026-12-15",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "Der Landesrechnungshof hat das Instrument früher behandelt. Eine neue Wirksamkeitsprüfung ist öffentlich nicht dokumentiert.",
    sourceTitle: "Landesrechnungshof · Hochschulsteuerung, PDF-S. 98",
    url: "https://www.landtag-mv.de/fileadmin/media/Dokumente/Parlamentsdokumente/Drucksachen/6_Wahlperiode/D06-3000/Drs06-3609.pdf#page=98",
    evidence: "Der Landesrechnungshof hat die Wohnsitzprämie früher im Rahmen einer breiteren Untersuchung behandelt. Für die jetzt zugesagte Wirksamkeitsprüfung waren öffentlich weder ein Auftrag noch ein Arbeitsstand auffindbar. Das neue Prüfergebnis sollte beobachtete Wirkungen und Änderungsmöglichkeiten ausweisen.",
    status: "noEvidence",
    reason: "Der Landesrechnungshof hat das Instrument früher behandelt. Eine neue Wirksamkeitsprüfung ist öffentlich nicht dokumentiert.",
    open: "Ein Arbeitsstand der zugesagten Evaluation und ein Ergebnis zur beobachteten Wirkung und zu möglichen Verbesserungen.",
    relatedSources: [
      ["Koalitionsvertrag · PDF-S. 50", "https://spd-mv.de/uploads/bilderpool/2-Mecklenburg-Vorpommern/Wahlen-und-Kandidaturen/2026-Landtagswahlen/Koalitionsvertrag/MV-Koalition_2026_Vertrag_web.pdf#page=50"]
    ]
  }],
  "MV26-04-018": [{
    date: "2026-12-15",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "Die Gebührenfreiheit bis zum anschließenden Master ist gesetzlich geregelt. Hochschulen veröffentlichen die getrennt anfallenden Beiträge.",
    sourceTitle: "Landeshochschulgesetz · § 6",
    url: "https://www.umwelt-online.de/regelwerk/allgemei/laender/mv/hschg26.htm",
    evidence: "§ 6 LHG sichert die Studiengebührenfreiheit bis zum ersten und bei gestuften Studiengängen bis zum zweiten berufsqualifizierenden Abschluss. Die Hochschulen veröffentlichen die getrennt anfallenden Beiträge und Verwaltungsgebühren. Offen sind Stichproben der tatsächlichen Abrechnung in Bachelor- und konsekutiven Masterstudiengängen.",
    status: "partial",
    reason: "Die Gebührenfreiheit bis zum anschließenden Master ist gesetzlich geregelt. Hochschulen veröffentlichen die getrennt anfallenden Beiträge.",
    open: "Stichproben der tatsächlichen Abrechnung in Bachelor- und konsekutiven Masterstudiengängen.",
    relatedSources: [
      ["Universität Greifswald · Beiträge und Gebühren", "https://www.uni-greifswald.de/studium/vor-dem-studium/kosten-finanzierung/beitraege-gebuehren/"],
      ["Hochschule Wismar · Studienkosten", "https://www.hs-wismar.de/studium/vor-dem-studium/faqs-fuer-studieninteressierte/"]
    ]
  }],
  "MV26-04-019": [{
    date: "2026-12-15",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "Die Universität Rostock hat reformierte Lehramtsstudiengänge eingeführt und dokumentiert wählbare Profilbildung im Lehramt Informatik.",
    sourceTitle: "Universität Rostock · Start der neuen Studiengänge",
    url: "https://www.uni-rostock.de/universitaet/kommunikation-und-aktuelles/medieninformationen/detailansicht/n/neue-wege-in-der-lehrkraeftebildung-560-erstsemester-starten-an-der-universitaet-rostock-291445/",
    evidence: "Die Universität Rostock führte zum Wintersemester 2026/27 reformierte Lehramtsstudiengänge ein. Die Prüfungs- und Studienstruktur im Lehramt Informatik sieht unter anderem einen Bereich zur wählbaren Profilbildung vor. Offen sind Vergleiche der tatsächlich angebotenen und belegten Wahlmodule mit dem früheren Angebot und Nachweise aus weiteren Fächern.",
    status: "partial",
    reason: "Die Universität Rostock hat reformierte Lehramtsstudiengänge eingeführt und dokumentiert wählbare Profilbildung im Lehramt Informatik.",
    open: "Vergleiche der angebotenen und belegten Wahlmodule mit dem früheren Angebot und Nachweise aus weiteren Fächern.",
    relatedSources: [
      ["Universität Rostock · Studienstruktur Informatik", "https://www.ief.uni-rostock.de/studiengaenge/staatsexamen-lehramt/informatik-fuer-lehramt-an-gymnasien-regionalen-schulen-gesamtschulen/la-in-grg-spso-2026/"]
    ]
  }],
  "MV26-04-021": [{
    date: "2026-12-15",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "Neubrandenburg eröffnet beruflich Qualifizierten das Probestudium. Vier Personen begannen im ersten Durchgang.",
    sourceTitle: "Hochschule Neubrandenburg · Probestudium",
    url: "https://www.hs-nb.de/studium-weiterbildung/vor-dem-studium/bewerbung/probestudium/",
    evidence: "Die Hochschule Neubrandenburg bietet ein Probestudium mit befristeter Einschreibung für beruflich Qualifizierte an. Das Institut für Weiterbildung dokumentiert vier Studienanfängerinnen und Studienanfänger zum Start im Wintersemester 2026/27. Offen sind vergleichbare Zulassungszahlen im Zeitverlauf, Übergänge in reguläre Studienverläufe und Nachweise aus anderen Hochschulen.",
    status: "partial",
    reason: "Neubrandenburg eröffnet beruflich Qualifizierten das Probestudium. Vier Personen begannen im ersten Durchgang.",
    open: "Vergleichbare Zulassungszahlen, Übergänge ins reguläre Studium und Nachweise über erleichterten Zugang an weiteren Hochschulen.",
    relatedSources: [
      ["Institut für Weiterbildung · Immatrikulation und Probestudium", "https://www.ifw-neubrandenburg.de/aktuelles/"]
    ],
    checklist: [
      { title: "Zugangsvoraussetzungen veröffentlicht", detail: "Neubrandenburg erläutert Voraussetzungen und befristete Einschreibung für das Probestudium.", source: 0 },
      { title: "Zulassungen und Übergänge belegt", detail: "Vergleichbare Angaben zeigen, wer zugelassen wurde und wer ins reguläre Studium übergeht." },
      { title: "Nutzung an weiteren Hochschulen dokumentiert", detail: "Weitere Hochschulen veröffentlichen Erleichterungen und deren Nutzung." }
    ]
  }],
  "MV26-04-023": [{
    date: "2026-12-15",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "Die Zielvereinbarung nennt die Abstimmung beider juristischer Fakultäten. Greifswald hat seine Satzung zum integrierten Bachelor veröffentlicht.",
    sourceTitle: "Rostock · Zielvereinbarung, PDF-S. 4",
    url: "https://www.dienstleistungsportal.uni-rostock.de/storages/uni-rostock/UniHome/Verwaltung/Intranet/Informationen/Hochschulorganisation/ZV_2026_-_2030_UR__unterzeichnet_am_16_12_2025_.pdf#page=4",
    evidence: "Die Zielvereinbarung des Landes mit der Universität Rostock benennt die Zusammenarbeit beider Fakultäten und ausdrücklich die Anerkennung von Leistungen aus dem Rostocker Studiengang Good Governance. Greifswald hat im September 2026 eine Satzung zum integrierten Bachelor veröffentlicht. Offen sind konkret abgestimmte Übergangs- oder Anerkennungsregeln für beide Standorte und dokumentierte Wechsel.",
    status: "active",
    reason: "Die Zielvereinbarung nennt die Abstimmung beider juristischer Fakultäten. Greifswald hat seine Satzung zum integrierten Bachelor veröffentlicht.",
    open: "Abgestimmte Übergangs- oder Anerkennungsregeln für beide Standorte und dokumentierte Wechsel zwischen Rostock und Greifswald.",
    relatedSources: [
      ["Greifswald · integrierter Bachelor", "https://rsf.uni-greifswald.de/studium/rechtswissenschaften-studieren/rechtswissenschaften-staatsexamen/integrierter-bachelor-llb/"]
    ]
  }],
  "MV26-04-024": [{
    date: "2026-12-15",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "Landeszuschüsse für das Studierendenwerk Greifswald und laufende Leistungen von Rostock-Wismar sind dokumentiert.",
    sourceTitle: "Greifswald · Finanzierung",
    url: "https://www.stw-greifswald.de/ueber-uns/finanzen",
    evidence: "Greifswald weist Landeszuschüsse für Verpflegung, BAföG-Verwaltung und Bauunterhalt aus und beschreibt die laufende Finanzierung. Rostock-Wismar dokumentiert im Dezember den Betrieb von Mensen und Wohnheimen sowie die Studienfinanzierungsberatung. Für den Prüfzeitraum fehlen vergleichbare Abrechnungen beider Werke, die laufende Landeszuschüsse den Leistungen zuordnen.",
    status: "partial",
    reason: "Landeszuschüsse für das Studierendenwerk Greifswald und laufende Leistungen von Rostock-Wismar sind dokumentiert.",
    open: "Vergleichbare Abrechnungen beider Werke, die die Landeszuschüsse den Leistungen im Prüfzeitraum zuordnen.",
    relatedSources: [
      ["Greifswald · Geschäftsbericht, PDF-S. 21", "https://www.stw-greifswald.de/fileadmin/Downloads/Ueber_uns/Studierendenwerk_Greifswald_Geschaeftsbericht_2024.pdf#page=21"],
      ["Rostock-Wismar · Betriebsinformation vom 14. Dezember", "https://www.stw-rw.de/de/studierendenwerk/aktuelles/winterpause-im-studierendenwerk-rostock-wismar.html"]
    ]
  }],
  "MV26-04-N001": [{
    date: "2026-12-15",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "Stabile studentische Essenspreise im Bereich Greifswald und der dortige Studierendenwerksbeitrag sind dokumentiert.",
    sourceTitle: "NDR · Mensapreise",
    url: "https://www.tagesschau.de/inland/regional/mecklenburgvorpommern/essen-fuer-studierende-mensa-preise-in-mv-bleiben-stabil,mensa-104.html",
    evidence: "Der NDR berichtet im November über stabile studentische Essenspreise im Bereich Greifswald. Die Beitragsordnung setzt den Beitrag allein für das Studierendenwerk Greifswald ab Wintersemester 2026/27 auf 110 Euro fest. Der „RegioTeller“ in Neubrandenburg dokumentiert ein regional ausgerichtetes Angebot. Offen sind vergleichbare Menüpreise und gesamte Semesterbeiträge im Bereich beider Studierendenwerke, Kriterien zur Bezahlbarkeit sowie aktuelle Nachweise über Erhalt und Instandsetzung der Mensen.",
    status: "partial",
    reason: "Stabile studentische Essenspreise im Bereich Greifswald und der dortige Studierendenwerksbeitrag sind dokumentiert.",
    open: "Vergleichbare Mensapreise und gesamte Semesterbeiträge für beide Studierendenwerke, ein Maßstab für Bezahlbarkeit und aktuelle Nachweise zu Erhalt und Instandsetzung der Mensen.",
    relatedSources: [
      ["Amtsblatt · Beitragsordnung, PDF-S. 15", "https://www.regierung-mv.de/static/Regierungsportal/Justizministerium/Inhalte/Rechtliches/AmtsBl.M-V/Amtsblatt%20M-V_52_2025-1.pdf#page=15"],
      ["Studierendenwerk Greifswald · „RegioTeller“", "https://www.stw-greifswald.de/ueber-uns/presse"]
    ]
  }],
  "MV26-04-027": [{
    date: "2026-12-15",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "Bestehende Azubi-Unterkünfte und der Bewerberkreis für studentisches Wohnen sind dokumentiert. Ein Prüfauftrag zur Trägerschaft durch Studierendenwerke ist noch nicht öffentlich belegt.",
    sourceTitle: "Arbeitsagentur · Unterkunftsangebote, PDF-S. 51",
    url: "https://www.arbeitsagentur.de/vor-ort/datei/wegweiser_2026_2027_ba285139.pdf#page=51",
    evidence: "Die Arbeitsagentur dokumentiert bestehende Azubi-Unterkünfte anderer Träger. Das Studierendenwerk Rostock-Wismar beschreibt sein eigenes Angebot und den Bewerberkreis für studentisches Wohnen. Ein Prüfauftrag oder Arbeitsstand für eine Trägerschaft durch die Studierendenwerke war nicht auffindbar. Das Prüfergebnis soll Zuständigkeit, Organisation und Finanzierung klären.",
    status: "noEvidence",
    reason: "Bestehende Azubi-Unterkünfte und der Bewerberkreis für studentisches Wohnen sind dokumentiert. Ein Prüfauftrag zur Trägerschaft durch Studierendenwerke ist noch nicht öffentlich belegt.",
    open: "Ein Prüfauftrag oder Arbeitsstand und später ein Prüfergebnis zu Zuständigkeit, Organisation und Finanzierung.",
    relatedSources: [
      ["Studierendenwerk Rostock-Wismar · Bewerberkreis", "https://www.stw-rw.de/de/studentisches-wohnen/wohnheimplatz/antrag-auf-einen-wohnheimplatz.html"]
    ]
  }],
  "MV26-04-029": [{
    date: "2026-12-15",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "Eine Bundesratsinitiative von MV und Niedersachsen ist aus der vorigen Wahlperiode belegt.",
    sourceTitle: "Bundesrat · ursprünglicher Antrag",
    url: "https://dserver.bundestag.de/brd/2026/0025-26.pdf",
    evidence: "Die Drucksache 25/26 dokumentiert eine entsprechende Initiative von MV und Niedersachsen aus der vorigen Wahlperiode. Der Bundesrat beschloss die Entschließung im März 2026. Für die neu vereinbarte Initiative fehlt eine eigene aktuelle Einbringung mit Bundesratsdrucksache. Der Verlauf der Bundesreform ist gesondert zu erfassen.",
    status: "noEvidence",
    reason: "Eine Bundesratsinitiative von MV und Niedersachsen ist aus der vorigen Wahlperiode belegt.",
    open: "Eine Bundesratsdrucksache belegt die Einbringung der in dieser Wahlperiode zugesagten Landesinitiative.",
    relatedSources: [
      ["Bundesratsprotokoll · Beschluss vom 6. März", "https://plenarprotokolle.digital/br_protokoll.php?id=BR-1062&top=13"],
      ["Koalitionsvertrag · PDF-S. 51", "https://spd-mv.de/uploads/bilderpool/2-Mecklenburg-Vorpommern/Wahlen-und-Kandidaturen/2026-Landtagswahlen/Koalitionsvertrag/MV-Koalition_2026_Vertrag_web.pdf#page=51"]
    ]
  }],
  "MV26-04-034": [{
    date: "2026-12-15",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "Rostock dokumentiert gemeinsame Kurse der Allianz EU-CONEXUS. Drei KreativEU-Partner haben ein gemeinsames Lehrformat angesetzt.",
    sourceTitle: "Rostock · gemeinsame EU-CONEXUS-Kurse",
    url: "https://www.uni-rostock.de/internationales/internationales-profil/eu-conexus-europaeische-hochschule/fuer-studierende/minor-programme/",
    evidence: "Rostock dokumentiert gemeinsam angebotene Kurse der Allianz EU-CONEXUS mit Anerkennungsmöglichkeit. Drei KreativEU-Partnerhochschulen setzten für November und Dezember ein gemeinsames Lehrformat zur Inklusion an. Offen sind Durchführung des angekündigten Formats, neue oder vertiefte Kooperationsvereinbarungen und dafür bereitgestellte Landesunterstützung.",
    status: "partial",
    reason: "Rostock dokumentiert gemeinsame Kurse der Allianz EU-CONEXUS. Drei KreativEU-Partner haben ein gemeinsames Lehrformat angesetzt.",
    open: "Durchführung des angekündigten Formats, neue oder vertiefte Kooperationsvereinbarungen und dafür bereitgestellte Landesunterstützung.",
    relatedSources: [
      ["Greifswald · gemeinsames KreativEU-Programm", "https://www.uni-greifswald.de/international/internationales-profil/kreativeu/kalender-detailansicht/n/blended-intensive-programme-european-dialogue-in-inclusion-and-university-didactics-285146/"]
    ]
  }],
  "MV26-04-035": [{
    date: "2026-12-15",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "Ein gefördertes internationales Graduiertenkolleg und ein bestehender Ostseeraum-Master sind dokumentiert.",
    sourceTitle: "DFG · Förderzeitraum und Verbund",
    url: "https://gepris.dfg.de/project/413881800",
    evidence: "Die DFG fördert das internationale Graduiertenkolleg Baltic Peripeties mit Greifswald, Tartu und Trondheim bis 2030. Greifswald führt einen interdisziplinären Ostseeraum-Master. Offen sind zusätzliche bewilligte Kooperationen und neu gemeinsam angebotene Studiengänge mit Partnern im Ostseeraum.",
    status: "partial",
    reason: "Ein gefördertes internationales Graduiertenkolleg und ein bestehender Ostseeraum-Master sind dokumentiert.",
    open: "Weitere bewilligte Verbundprojekte und neu gemeinsam angebotene Studiengänge mit Partnern im Ostseeraum.",
    relatedSources: [
      ["Greifswald · Ostseeraum-Master", "https://www.uni-greifswald.de/studium/vor-dem-studium/studienangebot/studienfaecher/h/history-and-culture-of-the-baltic-sea-region/"]
    ]
  }],
  "MV26-04-036": [{
    date: "2026-12-15",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "Rostock bietet Beratung an und veröffentlichte für das Wintersemester 397 internationale Neuimmatrikulationen.",
    sourceTitle: "Rostock · International Welcome Center",
    url: "https://www.welcome-center.uni-rostock.de/",
    evidence: "Rostock dokumentiert ein Beratungsangebot für internationale Hochschulangehörige und meldete für das Wintersemester im Oktober 397 internationale Neuimmatrikulationen. Offen sind Daten aus weiteren Hochschulen, zur Gewinnung internationaler Forschender und zur Reichweite der konkreten Angebote.",
    status: "partial",
    reason: "Rostock bietet Beratung an und veröffentlichte für das Wintersemester 397 internationale Neuimmatrikulationen.",
    open: "Daten aus weiteren Hochschulen, zur Gewinnung internationaler Forschender und zur Nutzung der Angebote.",
    relatedSources: [
      ["Rostock · Einschreibezahlen vom 9. Oktober", "https://www.uni-rostock.de/universitaet/kommunikation-und-aktuelles/presse-und-kommunikationsstelle/medieninformationen/detailansicht/n/universitaet-rostock-bleibt-attraktiver-studienort-mehr-neue-studierende-begruesst-289802/"]
    ],
    checklist: [
      { title: "Beratung für internationale Hochschulangehörige verfügbar", detail: "Das Welcome Center in Rostock weist sein Beratungsangebot aus.", source: 0 },
      { title: "Einschreibezahlen für Rostock veröffentlicht", detail: "Die Universität meldet 397 internationale Neuimmatrikulationen zum Wintersemester.", source: 1 },
      { title: "Nutzung an weiteren Hochschulen und Gewinnung Forschender belegt", detail: "Vergleichbare Zahlen weisen die Reichweite und die Gewinnung internationaler Forschender aus." }
    ]
  }],
  "MV26-04-039": [{
    date: "2026-12-15",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "Die Rechtslage zur Mitbestimmung ist dokumentiert. Eine gesonderte Evaluation war öffentlich nicht auffindbar.",
    sourceTitle: "Gesetz- und Verordnungsblatt · Personalvertretungsrecht, PDF-S. 54",
    url: "https://www.dokumentation.landtag-mv.de/parldok/dokument/72070#page=54",
    evidence: "Das verkündete Personalvertretungsgesetz und die Erläuterungen des Landes dokumentieren die Rechtslage für wissenschaftliche Beschäftigte und Hilfskräfte. Eine öffentlich dokumentierte Beauftragung oder Durchführung der zugesagten Evaluation war nicht auffindbar. Offen ist ein Bericht zu den betroffenen Gruppen und zum praktischen Verbesserungsbedarf.",
    status: "noEvidence",
    reason: "Die Rechtslage zur Mitbestimmung ist dokumentiert. Eine gesonderte Evaluation war öffentlich nicht auffindbar.",
    open: "Ein dokumentierter Evaluationsauftrag oder Arbeitsstand und ein Bericht zur Praxis und zu Verbesserungsbedarf für die beteiligten Gruppen.",
    relatedSources: [
      ["Land · Erläuterungen zur Novelle", "https://land-mv.de/aktuelles/presse/pressemitteilung/neues-personalvertretungsgesetz-staerkt-beteiligung-und"]
    ]
  }],
  "MV26-04-041": [{
    date: "2026-12-15",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "Landeshaushalt und Einzelplanentwurf weisen Ausgaben und Finanzierungsschlüssel für außeruniversitäre Forschung aus.",
    sourceTitle: "Land · beschlossener Haushalt, PDF-S. 123",
    url: "https://land-mv.de/sites/default/files/2026-09/Haushaltsplan%202026%202027.pdf#page=123",
    evidence: "Der Landeshaushalt weist Ausgaben für Forschung außerhalb der Hochschulen und einen gesonderten Ansatz für gemeinsame Forschungsförderung aus. Der Einzelplanentwurf dokumentiert unterschiedliche Finanzierungsschlüssel, etwa für das IPP Greifswald. Offen sind tatsächliche Investitionsausgaben im Prüfzeitraum und ein Vorhabenabgleich, der beantragte von bewilligten Bundesmitteln trennt.",
    status: "partial",
    reason: "Landeshaushalt und Einzelplanentwurf weisen Ausgaben und Finanzierungsschlüssel für außeruniversitäre Forschung aus.",
    open: "Tatsächliche Investitionsausgaben im Prüfzeitraum und je Vorhaben der Abgleich zwischen beantragten und bewilligten Bundesmitteln.",
    relatedSources: [
      ["Landtag · Einzelplanentwurf, PDF-S. 195", "https://www.landtag-mv.de/fileadmin/1.Abteilung_P/PA4_Finanzausschuss/Dokumente_8.WP/Unterlagen_zum_Haushalt/Hpl_2026_2027/EP13-Wissenschaft.pdf#page=195"]
    ]
  }],
  "MV26-04-045": [{
    date: "2026-12-15",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "Förderbescheide für die Moorforschung und PaludiTrace sowie die Unterstützung des Landes für die institutionelle Entwicklung sind dokumentiert.",
    sourceTitle: "Bundesumweltministerium · Förderbescheid",
    url: "https://www.bundesumweltministerium.de/pressemitteilung/bundesumweltminister-carsten-schneider-gibt-startschuss-fuer-ausbau-der-moorforschung-in-greifswald",
    evidence: "Der Bund fördert ab Juli 2026 den Ausbau der Greifswalder Moorforschung mit rund 14 Mio. Euro. Im November dokumentierte das Centrum außerdem die zweite Phase der PaludiAllianz und einen weiteren Bundesförderbescheid für PaludiTrace. Das Land unterstützt laut Zielvereinbarung die angestrebte institutionelle Entwicklung. Offen sind der dauerhafte Ausbau von Beratung und Forschung sowie ein Nachweis über Antrag, Auswahlverfahren und Entscheidung bei Leibniz oder Helmholtz.",
    status: "partial",
    reason: "Förderbescheide für die Moorforschung und PaludiTrace sowie die Unterstützung des Landes für die institutionelle Entwicklung sind dokumentiert.",
    open: "Nachweise über dauerhaft ausgebaute Beratungs- und Forschungsstrukturen und über Antrag, Auswahlverfahren und Entscheidung zur Aufnahme bei Leibniz oder Helmholtz.",
    relatedSources: [
      ["Greifswald Moor Centrum · Meldung vom 25. November", "https://www.greifswaldmoor.de/aktuelles.html"],
      ["Universität Greifswald · Zielvereinbarung, PDF-S. 8", "https://www.uni-greifswald.de/storages/uni-greifswald/1_Universitaet/1.1_Information/1.1.6_Zahlen_und_Fakten/Zielvereinbarung/Zielvereinbarung-LMV-UG-2026-2030-ohneU.pdf#page=8"]
    ],
    checklist: [
      { title: "Förderbescheid zum Ausbau der Moorforschung dokumentiert", detail: "Das Bundesumweltministerium dokumentiert rund 14 Millionen Euro Förderung.", source: 0 },
      { title: "Weiteres gefördertes Verbundprojekt dokumentiert", detail: "Das Greifswald Moor Centrum berichtet über den Förderbescheid für PaludiTrace.", source: 1 },
      { title: "Ausgebaute Forschungs- und Beratungsstrukturen dauerhaft im Betrieb belegt", detail: "Tätigkeitsberichte zeigen Umfang und Nutzung der ausgebauten Angebote." },
      { title: "Antrag und Verfahrensstand zur Aufnahme dokumentiert", detail: "Unterlagen belegen für Leibniz oder Helmholtz den Antrag und den Stand des Verfahrens." }
    ]
  }],
  "MV26-04-046": [{
    date: "2026-12-15",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "MV gehört zu den Gründungsländern der Allianz. Das IPP dokumentiert den Beitrag der Greifswalder Forschung zur geplanten Weiterentwicklung.",
    sourceTitle: "Sachsen · gemeinsame Gründungsmitteilung, PDF",
    url: "https://www.medienservice.sachsen.de/medien/medienobjekte/606499/download#page=1",
    evidence: "MV gehört zu den Gründungsländern der Allianz. Das IPP dokumentiert, dass Erkenntnisse aus Wendelstein 7-X in die geplante Weiterentwicklung der Technik einfließen. Das Land kündigte für September eine eigene Absichtserklärung zur Kooperation in Greifswald an. Offen sind neue bewilligte Allianzprojekte und dokumentierte Beiträge von MV und den beteiligten Einrichtungen über den Ausgangsstand hinaus.",
    status: "partial",
    reason: "MV gehört zu den Gründungsländern der Allianz. Das IPP dokumentiert den Beitrag der Greifswalder Forschung zur geplanten Weiterentwicklung.",
    open: "Neue bewilligte Vorhaben der Allianz sowie dokumentierte Beiträge von Land und Einrichtungen über den Ausgangsstand hinaus.",
    relatedSources: [
      ["IPP · Beitrag der Greifswalder Forschung", "https://www.ipp.mpg.de/mou26en?c=5594164"],
      ["Land · angekündigter Termin", "https://www.regierung-mv.de/Termine/?id=55399&processor=processor.sa.termin"]
    ]
  }],
  "MV26-04-050": [{
    date: "2026-12-15",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "BioCon Valley dokumentiert die Gründung eines regionalen Netzwerks und seine ersten Partner.",
    sourceTitle: "BioCon Valley · Gründungsbericht",
    url: "https://www.bioconvalley.org/aktuelles/details/news/gemeinsam-ki-in-die-praxis-bringen/?cHash=d26417befc42aedd4adfd91d04c2a2a0&tx_news_pi1%5Baction%5D=detail&tx_news_pi1%5Bcontroller%5D=News",
    evidence: "BioCon Valley dokumentiert die Gründung eines Netzwerks für digitale Anwendungen in der Gesundheitswirtschaft am 6. November einschließlich erster Unterzeichnender. Das Land bietet parallel eine Förderung für Forschungs- und Entwicklungsverbünde an. Offen sind bewilligte Vorhaben des konkreten Netzwerks, die tatsächliche Beteiligung weiterer Partner und veröffentlichte Arbeitsergebnisse.",
    status: "active",
    reason: "BioCon Valley dokumentiert die Gründung eines regionalen Netzwerks und seine ersten Partner.",
    open: "Bewilligte Verbundprojekte des konkreten Netzwerks, die tatsächliche Mitwirkung weiterer Partner und veröffentlichte Ergebnisse.",
    relatedSources: [
      ["Projektträger TBI · Verbundförderung", "https://www.tbi-mv.de/technologiefoerderung/foerderprogramme/fue-vorhaben.html"]
    ]
  }],
  "MV26-04-053": [{
    date: "2026-12-15",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "Das Land dokumentiert frühere Förderrunden und ausgewählte Verbünde. Die Abrechnungsinformationen umfassen 2026.",
    sourceTitle: "Land · Exzellenzforschung",
    url: "https://www.land-mv.de/seite/exzellenzforschung",
    evidence: "Das Land dokumentiert die Förderbescheide aus der ersten Runde im März 2025 und später drei zusätzliche Verbünde mit rund 10,44 Mio. Euro. Die Abrechnungsinformationen des Förderinstituts gelten auch für 2026. Offen sind eine neue Förderrunde oder Umfangsänderungen in der laufenden Wahlperiode und ein Vergleich der Mittel und der Zahl geförderter Projekte.",
    status: "partial",
    reason: "Das Land dokumentiert frühere Förderrunden und ausgewählte Verbünde. Die Abrechnungsinformationen umfassen 2026.",
    open: "Eine neue Förderrunde oder ein belegter Ausbau und ein Vergleich der Mittel und der Zahl geförderter Projekte.",
    relatedSources: [
      ["Wissenschaftsministerium · drei weitere Verbünde", "https://www.europa-mv.de/serviceassistent/_php/download.php?datei_id=1684838#page=1"],
      ["Landesförderinstitut · Programminformationen", "https://www.lfi-mv.de/foerderfinder/anwendungsorientierte-exzellenzforschungsprojekte/"]
    ],
    checklist: [
      { title: "Bisherige Förderrunden, Mittel und Projekte dokumentiert", detail: "Das Land veröffentlicht Förderbescheide und ausgewählte Forschungsverbünde.", source: 0 },
      { title: "Neue Förderrunde oder Ausweitung belegt", detail: "Eine Ausschreibung oder ein offizieller Zuwendungsbescheid dokumentiert die weitere Entwicklung." },
      { title: "Zusätzliche Mittel und Vorhaben mit früheren Runden verglichen", detail: "Förderentscheidungen zeigen, wie sich Mittel und Zahl der Projekte entwickeln." }
    ]
  }],
  "MV26-04-054": [{
    date: "2026-12-15",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "Greifswald dokumentiert Beratung, Anschubfinanzierung und Unterstützung bei Anträgen.",
    sourceTitle: "Universität Greifswald · Drittmittelberatung",
    url: "https://www.uni-greifswald.de/universitaet/organisation/verwaltung/dezernat-finanzen/referat-drittmittel/antragstellung/",
    evidence: "Greifswald veröffentlicht Antragsberatung und eine eigene Anschubfinanzierung für Forschungsverbünde und -kollegs. Die Universitätsmedizin dokumentiert weitere Beratung und Antragsunterstützung. Offen sind aktuelle Angaben zu unterstützten und eingereichten Anträgen an mehreren Hochschulen sowie dazu, welche Angebote das Land zusätzlich ermöglicht hat. Externe Bewilligungen werden getrennt erfasst.",
    status: "partial",
    reason: "Greifswald dokumentiert Beratung, Anschubfinanzierung und Unterstützung bei Anträgen.",
    open: "Zahlen zu unterstützten und eingereichten Anträgen an mehreren Hochschulen und Nachweise über zusätzlich vom Land ermöglichte Angebote.",
    relatedSources: [
      ["Universität Greifswald · Anschubfinanzierung", "https://www.uni-greifswald.de/universitaet/organisation/verwaltung/dezernat-finanzen/referat-drittmittel/interne-foerderungen-/-anschubfinanzierungen/forschungsverbuende/-kollegs/"],
      ["Universitätsmedizin Greifswald · Forschungsservice", "https://www.unimedizin-greifswald.de/de/forschung/forschungsservice/"]
    ]
  }],
  "MV26-04-055": [{
    date: "2026-12-15",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "Hochschulen dokumentieren Ausschreibungen und landesgeförderte Promotionsmöglichkeiten.",
    sourceTitle: "Greifswald · Ausschreibung 2026",
    url: "https://www.uni-greifswald.de/universitaet/information/aktuelles/detail/n/promotionsstipendien-2026-jetzt-bewerben-278773/",
    evidence: "Greifswald schrieb für das Wintersemester Promotionsstipendien aus. Rostock nimmt Bewerbungen für die nächste Runde bis 18. Dezember entgegen. Die Hochschule Wismar beschreibt die landesgeförderte Promotionsmöglichkeit für solitäre Fächer. Offen sind tatsächlich bewilligte Stipendien und Teilnahmedaten nach Standort für den Berichtszeitraum.",
    status: "partial",
    reason: "Hochschulen dokumentieren Ausschreibungen und landesgeförderte Promotionsmöglichkeiten.",
    open: "Angaben zu tatsächlich bewilligten Stipendien und Teilnahme nach Standort im Berichtszeitraum.",
    relatedSources: [
      ["Rostock · Landesgraduiertenförderung", "https://www.uni-rostock.de/forschung/nachwuchsfoerderung/landesgraduiertenfoerderung/"],
      ["Wismar · Promotionsstipendien", "https://www.hs-wismar.de/forschung/wissenschaftlicher-nachwuchs/promotionsstipendien/"]
    ]
  }],
  "MV26-04-056": [{
    date: "2026-12-15",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "Die Gemeinsame Wissenschaftskonferenz (GWK) weist für den Zukunftsvertrag 2026 rund 30,59 Mio. Euro als Landesanteil für MV aus. Der Landeshaushalt führt einen Ansatz für gemeinsame Forschungsförderung.",
    sourceTitle: "GWK · Mittelverteilung 2026",
    url: "https://www.gwk-bonn.de/fileadmin/Redaktion/Dokumente/Papers/Zukunftsvertrag_Mittelverteilung_2026.pdf#page=1",
    evidence: "Die Gemeinsame Wissenschaftskonferenz (GWK) weist für den Zukunftsvertrag 2026 rund 30,59 Mio. Euro als Landesanteil für MV aus. Der Landeshaushalt führt einen Ansatz für gemeinsame Forschungsförderung. Offen sind der tatsächliche Mittelabfluss und die notwendigen und bereitgestellten Landesanteile je Bundes-, Länder- und EU-Programm.",
    status: "partial",
    reason: "Die Gemeinsame Wissenschaftskonferenz (GWK) weist für den Zukunftsvertrag 2026 rund 30,59 Mio. Euro als Landesanteil für MV aus. Der Landeshaushalt führt einen Ansatz für gemeinsame Forschungsförderung.",
    open: "Der tatsächliche Mittelabfluss und die notwendigen und bereitgestellten Landesanteile je Bundes-, Länder- und EU-Programm.",
    relatedSources: [
      ["Land · Haushaltsplan, PDF-S. 123", "https://land-mv.de/sites/default/files/2026-09/Haushaltsplan%202026%202027.pdf#page=123"]
    ]
  }],
  "MV26-04-057": [{
    date: "2026-12-15",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "Wissenschaftsminister Wolfgang Blank begrüßte am 4. Dezember im Namen des Landes die Fortführung und den Mittelaufwuchs beim Zukunftsvertrag Studium und Lehre und beim Pakt für Forschung und Innovation. Damit ist die geforderte öffentliche Position des Landes zu beiden Programmen dokumentiert. Die am selben Tag veröffentlichte GWK-Einigung belegt gesondert die Verständigung.",
    sourceTitle: "Land · Stellungnahme vom 4. Dezember",
    url: "https://www.land-mv.de/aktuelles/presse/pressemitteilung/wissenschaft-bund-und-laender-einigen-sich-auf-langfristige",
    evidence: "Wissenschaftsminister Wolfgang Blank begrüßte am 4. Dezember im Namen des Landes die Fortführung und den Mittelaufwuchs beim Zukunftsvertrag Studium und Lehre und beim Pakt für Forschung und Innovation. Damit ist die geforderte öffentliche Position des Landes zu beiden Programmen dokumentiert. Die am selben Tag veröffentlichte GWK-Einigung belegt gesondert die Verständigung. Offen bleibt die spätere Bereitstellung der vereinbarten Mittel.",
    status: "done",
    reason: "Wissenschaftsminister Wolfgang Blank begrüßte am 4. Dezember im Namen des Landes die Fortführung und den Mittelaufwuchs beim Zukunftsvertrag Studium und Lehre und beim Pakt für Forschung und Innovation. Damit ist die geforderte öffentliche Position des Landes zu beiden Programmen dokumentiert. Die am selben Tag veröffentlichte GWK-Einigung belegt gesondert die Verständigung.",
    open: "Für das Eintreten des Landes ist kein weiterer Nachweis offen. Die spätere Bereitstellung der vereinbarten Mittel ist gesondert zu prüfen.",
    relatedSources: [
      ["GWK · Rahmenvereinbarung", "https://www.gwk-bonn.de/fileadmin/Redaktion/Dokumente/Pressemitteilungen/PM_17_26.pdf#page=1"]
    ],
    checklist: [
      { title: "Positive öffentliche Landesposition zur Fortführung und Dynamisierung beider Programme dokumentiert", detail: "Der Wissenschaftsminister sprach sich am 4. Dezember für Fortführung und höhere Mittel in beiden Programmen aus.", source: 0 },
      { title: "Bund-Länder-Verständigung vom 4. Dezember dokumentiert", detail: "Die Gemeinsame Wissenschaftskonferenz veröffentlichte die Einigung am 4. Dezember.", source: 1 }
    ]
  }],
  "MV26-04-059": [{
    date: "2026-12-15",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "Die Begründung zur Hochschulgesetznovelle behandelt die Umsatzsteuer und die Zusammenarbeit öffentlich-rechtlicher Einrichtungen im Landesrecht.",
    sourceTitle: "Landtag · Entwurf zur Hochschulgesetznovelle",
    url: "https://www.dokumentation.landtag-mv.de/parldok/dokument/70116/8_6163_siebtes_gesetz_zur_aenderung_des_landeshochschulgesetzes",
    evidence: "Die Begründung zur Hochschulgesetznovelle behandelt die Umsatzsteuer und die Zusammenarbeit öffentlich-rechtlicher Einrichtungen im Landesrecht. Für den Prüfzeitraum fehlt eine an den Bund oder die EU gerichtete Landesposition oder ein dokumentierter Verhandlungsschritt zur zugesagten Befreiung. Eine Änderung der Steuerregeln wäre ein eigener Nachweis.",
    status: "noEvidence",
    reason: "Die Begründung zur Hochschulgesetznovelle behandelt die Umsatzsteuer und die Zusammenarbeit öffentlich-rechtlicher Einrichtungen im Landesrecht.",
    open: "Für den Prüfzeitraum fehlt eine an den Bund oder die EU gerichtete Landesposition oder ein dokumentierter Verhandlungsschritt zur zugesagten Befreiung. Eine Änderung der Steuerregeln wäre ein eigener Nachweis.",
    relatedSources: [
      ["Land · Entwurfsbegründung, PDF-S. 36", "https://www.regierung-mv.de/static/Regierungsportal/Ministerium%20f%C3%BCr%20Wissenschaft%2C%20Kultur%2C%20Bundes-%20und%20Europaangelegenheiten/Neuer%20Entwurf%20eines%20Siebten%20Gesetzes%20zur%20%C3%84nderung%20des%20Landeshochschulgesetzes.pdf#page=36"]
    ]
  }],
  "MV26-04-060": [{
    date: "2026-12-15",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "Die Universitätsbibliotheken Rostock und Greifswald betreiben mit Landesunterstützung die Digitale Bibliothek MV. Das Landesarchiv betreibt seit 2026 mit Schleswig-Holstein das gemeinsame Archivinformationssystem Arcinsys.",
    sourceTitle: "Universitätsbibliothek Rostock · Digitale Bibliothek",
    url: "https://www.ub.uni-rostock.de/wissenschaftliche-services/digitalisierung/unterstuetzung-bei-projekten/",
    evidence: "Die Universitätsbibliotheken Rostock und Greifswald betreiben mit Landesunterstützung die Digitale Bibliothek MV. Das Landesarchiv betreibt seit 2026 mit Schleswig-Holstein das gemeinsame Archivinformationssystem Arcinsys. Offen sind Angaben zu Landesmitteln, Betrieb und Nutzung der Einrichtungen im aktuellen Berichtszeitraum.",
    status: "partial",
    reason: "Die Universitätsbibliotheken Rostock und Greifswald betreiben mit Landesunterstützung die Digitale Bibliothek MV. Das Landesarchiv betreibt seit 2026 mit Schleswig-Holstein das gemeinsame Archivinformationssystem Arcinsys.",
    open: "Angaben zu Landesmitteln, Betrieb und Nutzung der Einrichtungen im aktuellen Berichtszeitraum.",
    relatedSources: [
      ["Land · Gemeinsames Archivinformationssystem", "https://www.regierung-mv.de/Aktuell/?id=218727&processor=processor.sa.pressemitteilung"]
    ]
  }],
  "MV26-04-063": [{
    date: "2026-12-15",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "Das Land dokumentiert den Aufbau der gemeinsamen Servicestelle Digitale Wissenschaft MV an den Universitätsbibliotheken Rostock und Greifswald. Die Bibliothek Greifswald beschreibt konkrete Beratungsangebote zum Datenmanagement.",
    sourceTitle: "Land · Servicestelle und Datenkompass",
    url: "https://mecklenburg-vorpommern.de/aktuelles/presse/pressemitteilung/land-und-universitaeten-treiben-digitalisierung-der-wissenschaft",
    evidence: "Das Land dokumentiert den Aufbau der gemeinsamen Servicestelle Digitale Wissenschaft MV an den Universitätsbibliotheken Rostock und Greifswald. Die Bibliothek Greifswald beschreibt konkrete Beratungsangebote zum Datenmanagement. Offen sind Berichte über hochschulübergreifend genutzte Dienste, Schulungen und die erreichten Einrichtungen.",
    status: "partial",
    reason: "Das Land dokumentiert den Aufbau der gemeinsamen Servicestelle Digitale Wissenschaft MV an den Universitätsbibliotheken Rostock und Greifswald. Die Bibliothek Greifswald beschreibt konkrete Beratungsangebote zum Datenmanagement.",
    open: "Berichte über hochschulübergreifend genutzte Dienste, Schulungen und die erreichten Einrichtungen.",
    relatedSources: [
      ["Universitätsbibliothek Greifswald · Forschungsdatenberatung", "https://ub.uni-greifswald.de/serviceangebote/fuer-wissenschaftlerinnen/forschungsdatenmanagement"]
    ]
  }],
  "MV26-04-064": [{
    date: "2026-12-15",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "Greifswald eröffnete im Juli das Forschungszentrum CEDAR. Das Land führt die Förderung des Rostocker KI-Zentrums auf. Das hochschulübergreifende Netzwerk bietet seit November ein KI-Qualifizierungsprogramm für die Hochschullehre an.",
    sourceTitle: "Greifswald · Eröffnung CEDAR",
    url: "https://www.uni-greifswald.de/universitaet/information/aktuelles/detail/n/universitaet-greifswald-buendelt-ki-kompetenz-im-neuen-center-for-data-and-ai-research-cedar-281825/",
    evidence: "Greifswald eröffnete im Juli das Forschungszentrum CEDAR. Das Land führt die Förderung des Rostocker KI-Zentrums auf. Das hochschulübergreifende Netzwerk bietet seit November ein KI-Qualifizierungsprogramm für die Hochschullehre an. Offen sind Finanzierungs- und Nutzungsdaten je Vorhaben sowie Belege über bereitgestellte Infrastruktur und durchgeführte Qualifizierungen.",
    status: "partial",
    reason: "Greifswald eröffnete im Juli das Forschungszentrum CEDAR. Das Land führt die Förderung des Rostocker KI-Zentrums auf. Das hochschulübergreifende Netzwerk bietet seit November ein KI-Qualifizierungsprogramm für die Hochschullehre an.",
    open: "Finanzierungs- und Nutzungsdaten je Vorhaben sowie Belege über bereitgestellte Infrastruktur und durchgeführte Qualifizierungen.",
    relatedSources: [
      ["Land · Digitalisierung und KI", "https://mecklenburg-vorpommern.de/thema/digitalisierung-und-ki"],
      ["Hochschulnetzwerk · KI in der Lehre", "https://www.uni-greifswald.de/ki-in-der-hochschullehre-mv"]
    ]
  }],
  "MV26-04-065": [{
    date: "2026-12-15",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "Es gibt eine gemeinsame Servicestelle für digitale Wissenschaft und ein hochschulübergreifendes Mediendidaktik-Netzwerk. Ein Prüfauftrag oder Arbeitsstand für die im Vertrag genannte Zusammenführung wurde in den öffentlichen Unterlagen nicht gefunden.",
    sourceTitle: "Land · bestehende Servicestelle",
    url: "https://mecklenburg-vorpommern.de/aktuelles/presse/pressemitteilung/land-und-universitaeten-treiben-digitalisierung-der-wissenschaft",
    evidence: "Es gibt eine gemeinsame Servicestelle für digitale Wissenschaft und ein hochschulübergreifendes Mediendidaktik-Netzwerk. Ein Prüfauftrag oder Arbeitsstand für die im Vertrag genannte Zusammenführung wurde in den öffentlichen Unterlagen nicht gefunden. Offen ist ein Ergebnis zu Aufgaben, Organisation, Aufwand und den einbezogenen Strukturen.",
    status: "noEvidence",
    reason: "Es gibt eine gemeinsame Servicestelle für digitale Wissenschaft und ein hochschulübergreifendes Mediendidaktik-Netzwerk. Ein Prüfauftrag oder Arbeitsstand für die im Vertrag genannte Zusammenführung wurde in den öffentlichen Unterlagen nicht gefunden.",
    open: "Ein Ergebnis zu Aufgaben, Organisation, Aufwand und den einbezogenen Strukturen.",
    relatedSources: [
      ["Hochschulnetzwerk · bestehende Kooperation", "https://www.uni-greifswald.de/ki-in-der-hochschullehre-mv"],
      ["Koalitionsvertrag · PDF-S. 53", "https://spd-mv.de/uploads/bilderpool/2-Mecklenburg-Vorpommern/Wahlen-und-Kandidaturen/2026-Landtagswahlen/Koalitionsvertrag/MV-Koalition_2026_Vertrag_web.pdf#page=53"]
    ]
  }],
  "MV26-04-067": [{
    date: "2026-12-15",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "Die Landtagseckwerte beschreiben den bestehenden Hochschulbaukorridor bis 2030. Im September erteilte das Land den Planungsauftrag für das Sustainable Engineering Center in Rostock.",
    sourceTitle: "Landtag · Hochschulbaukorridor, PDF-S. 9",
    url: "https://www.dokumentation.landtag-mv.de/parldok/dokument/63534/8_4471_eckwerte_der_hochschulentwicklung_2026_bis_2030#page=9",
    evidence: "Die Landtagseckwerte beschreiben den bestehenden Hochschulbaukorridor bis 2030. Im September erteilte das Land den Planungsauftrag für das Sustainable Engineering Center in Rostock. Offen sind ein ausgewiesener Korridor bis 2035, seine jährlichen Haushaltsansätze und ein mit Mittelabfluss und Baufortschritt abgeglichener Projektplan.",
    status: "partial",
    reason: "Die Landtagseckwerte beschreiben den bestehenden Hochschulbaukorridor bis 2030. Im September erteilte das Land den Planungsauftrag für das Sustainable Engineering Center in Rostock.",
    open: "Ein ausgewiesener Korridor bis 2035, seine jährlichen Haushaltsansätze und ein mit Mittelabfluss und Baufortschritt abgeglichener Projektplan.",
    relatedSources: [
      ["Finanzministerium · Planungsauftrag vom 14. September", "https://www.regierung-mv.de/Landesregierung/fm/Aktuell/?id=223483&processor=processor.sa.pressemitteilung"]
    ],
    checklist: [
      { title: "Bestehende mehrjährige Hochschulbauplanung bis 2030 dokumentiert", detail: "Die Landtagseckwerte beschreiben den bisherigen Baukorridor bis 2030.", source: 0 },
      { title: "Finanzierungskorridor mit Jahren, Vorhaben und Ansätzen bis 2035 veröffentlicht", detail: "Ein veröffentlichter Plan müsste die Jahre, Vorhaben und Haushaltsansätze bis 2035 ausweisen." },
      { title: "Mittelabfluss und Baufortschritt je Vorhaben dokumentiert", detail: "Projektbezogene Berichte müssten Ausgaben und Baufortschritt ausweisen." }
    ]
  }],
  "MV26-04-069": [{
    date: "2026-12-15",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "Die Landtagseckwerte dokumentieren die Ziele der Hochschulen. Greifswald legt Emissionsdaten bis 2024 und umgesetzte Energiemaßnahmen vor, darunter Photovoltaik und Gebäudeoptimierung.",
    sourceTitle: "Landtag · Klimaziele, PDF-S. 11",
    url: "https://www.dokumentation.landtag-mv.de/parldok/dokument/63534/8_4471_eckwerte_der_hochschulentwicklung_2026_bis_2030#page=11",
    evidence: "Die Landtagseckwerte dokumentieren die Ziele der Hochschulen. Greifswald legt Emissionsdaten bis 2024 und umgesetzte Energiemaßnahmen vor, darunter Photovoltaik und Gebäudeoptimierung. Offen sind aktuelle Förderbescheide, Fortschrittsberichte nach Standort und fortgeschriebene vergleichbare Energie- und Emissionsbilanzen.",
    status: "partial",
    reason: "Die Landtagseckwerte dokumentieren die Ziele der Hochschulen. Greifswald legt Emissionsdaten bis 2024 und umgesetzte Energiemaßnahmen vor, darunter Photovoltaik und Gebäudeoptimierung.",
    open: "Aktuelle Förderbescheide, Fortschrittsberichte nach Standort und fortgeschriebene vergleichbare Energie- und Emissionsbilanzen.",
    relatedSources: [
      ["Universität Greifswald · Klimabericht 2022–2024", "https://www.uni-greifswald.de/storages/uni-greifswald/1_Universitaet/1.1_Information/1.1.7_Projekte/Umweltfreundliche-Universitaet/Dokumente/Klimabericht_2022-24_FINAL_Dez25_red.pdf"]
    ]
  }],
  "MV26-04-070": [{
    date: "2026-12-15",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "Die Hochschulgesetznovelle vom Juni 2026 erweitert nach Landesangaben die akademische Selbstverwaltung und eröffnet Hochschulen für angewandte Wissenschaften die Möglichkeit eines Antrags auf eigenes Promotionsrecht.",
    sourceTitle: "Land · Hochschulgesetznovelle",
    url: "https://www.land-mv.de/seite/neues-landeshochschulgesetz",
    evidence: "Die Hochschulgesetznovelle vom Juni 2026 erweitert nach Landesangaben die akademische Selbstverwaltung und eröffnet Hochschulen für angewandte Wissenschaften die Möglichkeit eines Antrags auf eigenes Promotionsrecht. Offen sind nachweisbar vereinfachte Verfahren bei Berufungen und Berichtspflichten, größere Spielräume bei der Mittelverwendung und die praktische Nutzung.",
    status: "partial",
    reason: "Die Hochschulgesetznovelle vom Juni 2026 erweitert nach Landesangaben die akademische Selbstverwaltung und eröffnet Hochschulen für angewandte Wissenschaften die Möglichkeit eines Antrags auf eigenes Promotionsrecht.",
    open: "Nachweisbar vereinfachte Verfahren bei Berufungen und Berichtspflichten, größere Spielräume bei der Mittelverwendung und die praktische Nutzung.",
    relatedSources: [
      ["Landeshochschulgesetz · Zuständigkeiten und Aufsicht", "https://www.landesrecht.online/MV/LHG/13"]
    ]
  }],
  "MV26-04-072-A": [{
    date: "2026-12-15",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "Die Universität Greifswald führt die Station als Tagungsstätte und bot dort im Herbst 2026 eine Schreibwerkstatt an. Das belegt die Verfügbarkeit für ein aktuelles Angebot.",
    sourceTitle: "Universität Greifswald · Tagungsstätte",
    url: "https://www.uni-greifswald.de/universitaet/einrichtungen/tagungsstaette-hiddensee/",
    evidence: "Die Universität Greifswald führt die Station als Tagungsstätte und bot dort im Herbst 2026 eine Schreibwerkstatt an. Das belegt die Verfügbarkeit für ein aktuelles Angebot. Für die dauerhafte Sicherung fehlen eine Liegenschaftsentscheidung oder eine belastbare langfristige Nutzungsvereinbarung.",
    status: "partial",
    reason: "Die Universität Greifswald führt die Station als Tagungsstätte und bot dort im Herbst 2026 eine Schreibwerkstatt an. Das belegt die Verfügbarkeit für ein aktuelles Angebot.",
    open: "Für die dauerhafte Sicherung fehlen eine Liegenschaftsentscheidung oder eine belastbare langfristige Nutzungsvereinbarung.",
    relatedSources: [
      ["Universität Greifswald · Schreibwerkstatt", "https://www.uni-greifswald.de/universitaet/organisation/gleichstellung/mentoring/kalender-unterseiten/n/mentees-alumnae-schreibwerkstatt-auf-hiddensee-new65bcbf36cbe62198499448-1/"]
    ]
  }],
  "MV26-04-074": [{
    date: "2026-12-15",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "In Greifswald ist das Krankenhausinformationssystem M-KIS bereits im Einsatz. Im November wurde eine Vereinbarung über seinen weiteren Ausbau gemeldet. Rostock betreibt ein medizinisches Datenintegrationszentrum und hat zuletzt die Einführung digitaler OP-Planung dokumentiert.",
    sourceTitle: "Krankenhaus-IT Journal · Ausbau in Greifswald",
    url: "https://www.krankenhaus-it.de/item.6209/universitaetsmedizin-greifswald-staerkt-partnerschaft-mit-meierhofer.html",
    evidence: "In Greifswald ist das Krankenhausinformationssystem M-KIS bereits im Einsatz. Im November wurde eine Vereinbarung über seinen weiteren Ausbau gemeldet. Rostock betreibt ein medizinisches Datenintegrationszentrum und hat zuletzt die Einführung digitaler OP-Planung dokumentiert. Offen sind Finanzierung und Inbetriebnahme der zusätzlichen klinischen Systeme getrennt nach Standort.",
    status: "partial",
    reason: "In Greifswald ist das Krankenhausinformationssystem M-KIS bereits im Einsatz. Im November wurde eine Vereinbarung über seinen weiteren Ausbau gemeldet. Rostock betreibt ein medizinisches Datenintegrationszentrum und hat zuletzt die Einführung digitaler OP-Planung dokumentiert.",
    open: "Finanzierung und Inbetriebnahme der zusätzlichen klinischen Systeme getrennt nach Standort.",
    relatedSources: [
      ["Universitätsmedizin Rostock · Datenintegrationszentrum", "https://diz.med.uni-rostock.de/"],
      ["Universitätsmedizin Rostock · digitale OP-Planung", "https://www.med.uni-rostock.de/medien/pressemitteilungen/aktuelles/news/universitaetsmedizin-rostock-eroeffnet-hochmodernen-hybrid-op-fuer-komplexe-eingriffe"]
    ]
  }],
  "MV26-04-075": [{
    date: "2026-12-15",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "Das Land dokumentiert die Bauvorbereitung für einen Greifswalder Ersatzneubau. Rostock meldete die Eröffnung des neuen Hybrid-OP im November 2025.",
    sourceTitle: "Finanzministerium · Ersatzneubau Greifswald",
    url: "https://www.regierung-mv.de/Aktuell/?id=222371&processor=processor.sa.pressemitteilung",
    evidence: "Das Land dokumentiert die Bauvorbereitung für einen Greifswalder Ersatzneubau. Rostock meldete die Eröffnung des neuen Hybrid-OP im November 2025. Offen sind aktuelle Bau- und Geräteinvestitionen sowie Inbetriebnahmen an beiden Standorten in der laufenden Wahlperiode.",
    status: "partial",
    reason: "Das Land dokumentiert die Bauvorbereitung für einen Greifswalder Ersatzneubau. Rostock meldete die Eröffnung des neuen Hybrid-OP im November 2025.",
    open: "Aktuelle Bau- und Geräteinvestitionen sowie Inbetriebnahmen an beiden Standorten in der laufenden Wahlperiode.",
    relatedSources: [
      ["Universitätsmedizin Rostock · Hybrid-OP", "https://www.med.uni-rostock.de/medien/pressemitteilungen/aktuelles/news/universitaetsmedizin-rostock-eroeffnet-hochmodernen-hybrid-op-fuer-komplexe-eingriffe"]
    ]
  }],
  "MV26-04-077-A": [{
    date: "2026-12-15",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "Rostock hat die Absichtserklärung für das Telemedizin-Netz Nord-Ost mitunterzeichnet. Für Greifswald dokumentieren die Klinik und die Deutsche Hirnstiftung die Beteiligung an teleneurologischen Angeboten.",
    sourceTitle: "Schleswig-Holstein · unterzeichnete Absichtserklärung",
    url: "https://www.schleswig-holstein.de/DE/landesregierung/ministerien-behoerden/II/Presse/PI/2026/Gesundheit/260915_Telemedizin?nn=b86b3c25-ebd5-4bef-8d38-a1683afc9c00",
    evidence: "Rostock hat die Absichtserklärung für das Telemedizin-Netz Nord-Ost mitunterzeichnet. Für Greifswald dokumentieren die Klinik und die Deutsche Hirnstiftung die Beteiligung an teleneurologischen Angeboten. Offen sind Bewilligung und Betrieb des neuen Netzes sowie vergleichbare Angaben zu zusätzlich angeschlossenen Partnern, Leistungen und Nutzung an beiden Standorten.",
    status: "partial",
    reason: "Rostock hat die Absichtserklärung für das Telemedizin-Netz Nord-Ost mitunterzeichnet. Für Greifswald dokumentieren die Klinik und die Deutsche Hirnstiftung die Beteiligung an teleneurologischen Angeboten.",
    open: "Bewilligung und Betrieb des neuen Netzes sowie vergleichbare Angaben zu zusätzlich angeschlossenen Partnern, Leistungen und Nutzung an beiden Standorten.",
    relatedSources: [
      ["Universitätsmedizin Greifswald · Telemedizin", "https://www2.unimedizin-greifswald.de/neurolog/klinik/schwerpunkte/telemedizin/"],
      ["Deutsche Hirnstiftung · TENEAM", "https://hirnstiftung.org/teneam-telemedizin/"]
    ]
  }],
  "MV26-04-078": [{
    date: "2026-12-15",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "Für Forschungszugänge bestehen gesetzliche Grundlagen und geregelte Verfahren an beiden Universitätsmedizinen. Rostock dokumentiert den gestarteten Anwendungsfall Open Medical Inference. Greifswald veröffentlicht sein Prüfverfahren und verweist auf unterstützte Projekte.",
    sourceTitle: "Gesetz- und Verordnungsblatt · Gesundheitsforschung",
    url: "https://www.dokumentation.landtag-mv.de/parldok/dokument/61285/gesetz_und_verordnungsblatt_16_2024.pdf#page=11",
    evidence: "Für Forschungszugänge bestehen gesetzliche Grundlagen und geregelte Verfahren an beiden Universitätsmedizinen. Rostock dokumentiert den gestarteten Anwendungsfall Open Medical Inference. Greifswald veröffentlicht sein Prüfverfahren und verweist auf unterstützte Projekte. Offen sind die Ausweitung über die beiden Standorte hinaus und dokumentierte landesweite Zugangs- und Nutzungszahlen.",
    status: "partial",
    reason: "Für Forschungszugänge bestehen gesetzliche Grundlagen und geregelte Verfahren an beiden Universitätsmedizinen. Rostock dokumentiert den gestarteten Anwendungsfall Open Medical Inference. Greifswald veröffentlicht sein Prüfverfahren und verweist auf unterstützte Projekte.",
    open: "Die Ausweitung über die beiden Standorte hinaus und dokumentierte landesweite Zugangs- und Nutzungszahlen.",
    relatedSources: [
      ["Rostock · Zugang und Anwendungsfall", "https://diz.med.uni-rostock.de/"],
      ["Greifswald · Prüfgremium", "https://www.unimedizin-greifswald.de/diz/informationen-fuer-forschende/uac/"],
      ["Greifswald · Projekte", "https://www.unimedizin-greifswald.de/diz/"]
    ]
  }],
  "MV26-04-079": [{
    date: "2026-12-15",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "BioCon Valley dokumentiert die Gründung eines Netzwerks für digitale Gesundheitsanwendungen am 6. November. Die Universitätsmedizin Greifswald gehörte zu den Unterzeichnenden. Das ist ein belegter gemeinsamer Schritt von Gesundheitswirtschaft und Forschung.",
    sourceTitle: "BioCon Valley · Gründungsbericht und Beteiligte",
    url: "https://www.bioconvalley.org/aktuelles/details/news/gemeinsam-ki-in-die-praxis-bringen/?cHash=d26417befc42aedd4adfd91d04c2a2a0&tx_news_pi1%5Baction%5D=detail&tx_news_pi1%5Bcontroller%5D=News",
    evidence: "BioCon Valley dokumentiert die Gründung eines Netzwerks für digitale Gesundheitsanwendungen am 6. November. Die Universitätsmedizin Greifswald gehörte zu den Unterzeichnenden. Das ist ein belegter gemeinsamer Schritt von Gesundheitswirtschaft und Forschung. Offen sind verbindliche Beiträge weiterer Partner und tatsächlich gestartete gemeinsame Projekte mit Ergebnissen.",
    status: "active",
    reason: "BioCon Valley dokumentiert die Gründung eines Netzwerks für digitale Gesundheitsanwendungen am 6. November. Die Universitätsmedizin Greifswald gehörte zu den Unterzeichnenden. Das ist ein belegter gemeinsamer Schritt von Gesundheitswirtschaft und Forschung.",
    open: "Verbindliche Beiträge weiterer Partner und tatsächlich gestartete gemeinsame Projekte mit Ergebnissen."
  }],
  "MV26-04-082": [{
    date: "2026-12-15",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "Das Land fördert das gemeinsame CCC-MV. Rostocks Forschungsstrategie führt das Förderziel der Deutschen Krebshilfe. Die Krebshilfe nennt MV in der aktuellen Liste ihrer geförderten Spitzenzentren nicht.",
    sourceTitle: "CCC-MV · Landesförderung und Standorte",
    url: "https://ccc-mv.de/",
    evidence: "Das Land fördert das gemeinsame CCC-MV. Rostocks Forschungsstrategie führt das Förderziel der Deutschen Krebshilfe. Die Krebshilfe nennt MV in der aktuellen Liste ihrer geförderten Spitzenzentren nicht. Offen sind aktuelle Fördervoraussetzungen, ihre belegte Erfüllung oder ein eingereichter Antrag sowie gegebenenfalls die Förderentscheidung.",
    status: "partial",
    reason: "Das Land fördert das gemeinsame CCC-MV. Rostocks Forschungsstrategie führt das Förderziel der Deutschen Krebshilfe. Die Krebshilfe nennt MV in der aktuellen Liste ihrer geförderten Spitzenzentren nicht.",
    open: "Aktuelle Fördervoraussetzungen, ihre belegte Erfüllung oder ein eingereichter Antrag sowie gegebenenfalls die Förderentscheidung.",
    relatedSources: [
      ["Rostock · Forschungsstrategie, PDF-S. 25", "https://www.med.uni-rostock.de/fileadmin/Ueber_uns/UMR_Strategie_2030/Strategie_in_Forschung_und_Lehre_2030/UMR_Strategiebericht_FuL_2024_final_Signatur_barrierefrei.pdf#page=25"],
      ["Deutsche Krebshilfe · geförderte Zentren", "https://www.krebshilfe.de/helfen/rat-hilfe/onkologische-spitzenzentren/"]
    ]
  }],
  "MV26-04-083": [{
    date: "2026-12-15",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "Fünf norddeutsche Länder verständigten sich im September in Rostock auf engere Zusammenarbeit in der Krebsforschung und -versorgung.",
    sourceTitle: "Land · Norddeutsche Wissenschaftskonferenz vom 3. September",
    url: "https://www.regierung-mv.de/Landesregierung/wkm/Presse/Pressemitteilungen/?id=223159&processor=processor.sa.pressemitteilung",
    evidence: "Fünf norddeutsche Länder verständigten sich im September in Rostock auf engere Zusammenarbeit in der Krebsforschung und -versorgung. Offen sind eine Vereinbarung, die Aufgaben und Organisation des angestrebten gemeinsamen Zentrums festlegt, und finanziell unterlegte Projekte. Die bereits bestehenden Zentren sind einzeln dokumentiert.",
    status: "active",
    reason: "Fünf norddeutsche Länder verständigten sich im September in Rostock auf engere Zusammenarbeit in der Krebsforschung und -versorgung.",
    open: "Eine Vereinbarung, die Aufgaben und Organisation des angestrebten gemeinsamen Zentrums festlegt, und finanziell unterlegte Projekte. Die bereits bestehenden Zentren sind einzeln dokumentiert.",
    relatedSources: [
      ["Niedersachsen · Ergebnisse der Konferenz", "https://www.mwk.niedersachsen.de/startseite/service/social_media/social_media_spiegel/2026/social_media_spiegel_september_2026/social-media-spiegel-september-2026-254175.html"]
    ]
  }],
  "MV26-04-084": [{
    date: "2026-12-15",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "Das geförderte Forschungsprojekt InkE dokumentiert Formate zur geschlechtersensiblen Forschung und Lehre. Der Arbeitskreis Gender und Gesundheit berichtet über einen durchgeführten Workshop vom 27. November.",
    sourceTitle: "InkE · Forschungs- und Lehrformate",
    url: "https://www.inke-projekt.de/veranstaltungen.html",
    evidence: "Das geförderte Forschungsprojekt InkE dokumentiert Formate zur geschlechtersensiblen Forschung und Lehre. Der Arbeitskreis Gender und Gesundheit berichtet über einen durchgeführten Workshop vom 27. November. Offen sind die dauerhafte Verankerung in Lehrplänen und Belege für ausgebaute spezialisierte Versorgungsangebote, insbesondere deren Nutzung.",
    status: "partial",
    reason: "Das geförderte Forschungsprojekt InkE dokumentiert Formate zur geschlechtersensiblen Forschung und Lehre. Der Arbeitskreis Gender und Gesundheit berichtet über einen durchgeführten Workshop vom 27. November.",
    open: "Die dauerhafte Verankerung in Lehrplänen und Belege für ausgebaute spezialisierte Versorgungsangebote, insbesondere deren Nutzung.",
    relatedSources: [
      ["Arbeitskreis Gender und Gesundheit · Workshop", "https://akgg-mv.de/aktuelles"]
    ]
  }],
  "MV26-04-085": [{
    date: "2026-12-15",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "Greifswald führt den Studiengang im Angebot und dokumentiert einen Studienbeginn mit Rostocker Beteiligung im Wintersemester 2025/26. Die Zielvereinbarung sieht Unterstützung nach Anlage 4.1 vor und strebt die Verstetigung ab 2028 an.",
    sourceTitle: "Universität Greifswald · Studienangebot",
    url: "https://www.uni-greifswald.de/studium/vor-dem-studium/studienangebot/studienfaecher/k/klinische-pflegewissenschaft-bachelor-of-science/",
    evidence: "Greifswald führt den Studiengang im Angebot und dokumentiert einen Studienbeginn mit Rostocker Beteiligung im Wintersemester 2025/26. Die Zielvereinbarung sieht Unterstützung nach Anlage 4.1 vor und strebt die Verstetigung ab 2028 an. Offen sind der verbindliche Beschluss zur dauerhaften Finanzierung und die Zahl der angebotenen und besetzten Plätze im aktuellen Jahrgang.",
    status: "partial",
    reason: "Greifswald führt den Studiengang im Angebot und dokumentiert einen Studienbeginn mit Rostocker Beteiligung im Wintersemester 2025/26. Die Zielvereinbarung sieht Unterstützung nach Anlage 4.1 vor und strebt die Verstetigung ab 2028 an.",
    open: "Der verbindliche Beschluss zur dauerhaften Finanzierung und die Zahl der angebotenen und besetzten Plätze im aktuellen Jahrgang.",
    relatedSources: [
      ["Universitätsmedizin · Jahrgang und Finanzierung 2025", "https://www.medizin.uni-greifswald.de/fileadmin/user_upload/Marketing/Pressemitteilungen/PM_Klinische_Pflegewissenschaft_mit_Rostock.pdf#page=1"],
      ["Land und Universität · Zielvereinbarung, PDF-S. 13", "https://www.uni-greifswald.de/storages/uni-greifswald/1_Universitaet/1.1_Information/1.1.6_Zahlen_und_Fakten/Zielvereinbarung/Zielvereinbarung-LMV-UG-2026-2030-ohneU.pdf#page=13"]
    ],
    checklist: [
      { title: "Studienangebot und belegter Jahrgang dokumentiert", detail: "Die Universitätsmedizin dokumentiert den Studienbeginn im Wintersemester 2025/26.", source: 1 },
      { title: "Unterstützung und Ziel der Verstetigung in der Zielvereinbarung festgehalten", detail: "Die Zielvereinbarung nennt die Unterstützung und strebt die Verstetigung ab 2028 an.", source: 2 },
      { title: "Dauerhafte Finanzierung oder institutionelle Verankerung beschlossen und laufende Plätze belegt", detail: "Benötigt werden eine verbindliche Regelung zur Verstetigung und Angaben zum aktuellen Jahrgang." }
    ]
  }],
  "MV26-04-087-A": [{
    date: "2026-12-15",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "Das Gesundheitsversorgungsunterstützungsgesetz regelt die erweiterte Quote, das Ministerium dokumentiert die erste Bewerbungsrunde. Der NDR nennt auf Grundlage von Ministeriumszahlen 13 vergebene Humanmedizinplätze bei 42 verfügbaren in der Runde 2026.",
    sourceTitle: "Gesetz- und Verordnungsblatt · Vorabquote",
    url: "https://www.dokumentation.landtag-mv.de/parldok/dokument/70364#page=2",
    evidence: "Das Gesundheitsversorgungsunterstützungsgesetz regelt die erweiterte Quote, das Ministerium dokumentiert die erste Bewerbungsrunde. Der NDR nennt auf Grundlage von Ministeriumszahlen 13 vergebene Humanmedizinplätze bei 42 verfügbaren in der Runde 2026. Offen sind die amtliche Gesamtabrechnung der Runde und veröffentlichte Vergabezahlen der nächsten Runde.",
    status: "partial",
    reason: "Das Gesundheitsversorgungsunterstützungsgesetz regelt die erweiterte Quote, das Ministerium dokumentiert die erste Bewerbungsrunde. Der NDR nennt auf Grundlage von Ministeriumszahlen 13 vergebene Humanmedizinplätze bei 42 verfügbaren in der Runde 2026.",
    open: "Die amtliche Gesamtabrechnung der Runde und veröffentlichte Vergabezahlen der nächsten Runde.",
    relatedSources: [
      ["Land · Bewerbungsrunde", "https://www.regierung-mv.de/Landesregierung/sm/Aktuell/?id=218834&processor=processor.sa.pressemitteilung"],
      ["NDR · vergebene Plätze", "https://www.ndr.de/nachrichten/info/jetzt-live-blog-mit-faktencheck-zur-wahl-debatte-in-mv,liveblogdienstag-100.html"]
    ]
  }],
  "MV26-04-087-B": [{
    date: "2026-12-15",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "§ 8 GVUG schreibt eine Evaluation mindestens alle fünf Jahre vor. Die Kassenärztliche Vereinigung hat Bewerbungen und Auswahl für 2021 bis 2025 bilanziert.",
    sourceTitle: "Gesetz- und Verordnungsblatt · § 8, PDF-S. 3–4",
    url: "https://www.dokumentation.landtag-mv.de/parldok/dokument/70364#page=3",
    evidence: "§ 8 GVUG schreibt eine Evaluation mindestens alle fünf Jahre vor. Die Kassenärztliche Vereinigung hat Bewerbungen und Auswahl für 2021 bis 2025 bilanziert. Offen sind die Auswertung des erweiterten Verfahrens und die Entwicklung der Kohorten in Studium, Weiterbildung und späterer Versorgung, sobald das beobachtbar ist.",
    status: "active",
    reason: "§ 8 GVUG schreibt eine Evaluation mindestens alle fünf Jahre vor. Die Kassenärztliche Vereinigung hat Bewerbungen und Auswahl für 2021 bis 2025 bilanziert.",
    open: "Die Auswertung des erweiterten Verfahrens und die Entwicklung der Kohorten in Studium, Weiterbildung und späterer Versorgung, sobald das beobachtbar ist.",
    relatedSources: [
      ["Kassenärztliche Vereinigung · Fünfjahresbilanz", "https://www.kvmv.de/export/sites/default/.galleries/downloadgalerie_kvmv/presse/pressemitteilungen_pdfs/2026/PM_KVMV_LAQ-Bilanz_25022026.pdf#page=1"]
    ],
    checklist: [
      { title: "Gesetzlicher Auftrag und regelmäßiger Prüfturnus dokumentiert", detail: "§ 8 GVUG schreibt eine Evaluation mindestens alle fünf Jahre vor.", source: 0 },
      { title: "Frühe Bilanz der bisherigen Auswahlrunden veröffentlicht", detail: "Die Kassenärztliche Vereinigung bilanziert die Bewerbungen und Auswahlrunden 2021 bis 2025.", source: 1 },
      { title: "Vergabe und Entwicklung der Teilnehmenden im erweiterten Verfahren ausgewertet", detail: "Benötigt werden Ergebnisse zur Platzvergabe und zum Studienverlauf nach der Erweiterung der Quote." },
      { title: "Beitrag zur späteren Versorgung anhand tatsächlicher Tätigkeiten ausgewertet, sobald Kohorten dafür weit genug sind", detail: "Spätere Tätigkeitsdaten zeigen, wie viele Absolventinnen und Absolventen in den vorgesehenen Regionen arbeiten." }
    ]
  }],
  "MV26-04-091": [{
    date: "2026-12-15",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "ArbeiterKind.de dokumentiert lokale Gruppen und eine seit 2026 privat geförderte Koordinierungsstelle für MV und Brandenburg. Die Hochschule Neubrandenburg kündigte ein lokales Auftakttreffen an.",
    sourceTitle: "ArbeiterKind.de · lokale Gruppen",
    url: "https://arbeiterkind.de/mitmachen/lokale-gruppen?land=MV",
    evidence: "ArbeiterKind.de dokumentiert lokale Gruppen und eine seit 2026 privat geförderte Koordinierungsstelle für MV und Brandenburg. Die Hochschule Neubrandenburg kündigte ein lokales Auftakttreffen an. Offen sind Teilnahme- und Förderzahlen für die Zielgruppe und Nachweise darüber, welche Schulen, Hochschulen und Ausbildungsstellen dauerhaft mitarbeiten.",
    status: "partial",
    reason: "ArbeiterKind.de dokumentiert lokale Gruppen und eine seit 2026 privat geförderte Koordinierungsstelle für MV und Brandenburg. Die Hochschule Neubrandenburg kündigte ein lokales Auftakttreffen an.",
    open: "Teilnahme- und Förderzahlen für die Zielgruppe und Nachweise darüber, welche Schulen, Hochschulen und Ausbildungsstellen dauerhaft mitarbeiten.",
    relatedSources: [
      ["ArbeiterKind.de · Regionalförderung", "https://arbeiterkind.de/partner/foerderer"],
      ["Hochschule Neubrandenburg · Auftakt", "https://www.hs-nb.de/hochschule/aktuelles/termine-und-veranstaltungen/detail/n/kick-off-treffen-von-arbeiterkindde-286642/"]
    ]
  }],
  "MV26-04-092": [{
    date: "2026-12-15",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "Der Kommissionsbericht und der Lobbyregistereintrag der Initiative Studienstiftung des Ostens dokumentieren den Vorschlag. Ein von mehreren Ländern gemeinsam beauftragter oder dokumentierter Prüfprozess war nicht öffentlich auffindbar.",
    sourceTitle: "Bundestag · Abschlussbericht der Einheitskommission",
    url: "https://dserver.bundestag.de/btd/19/262/1926215.pdf#page=17",
    evidence: "Der Kommissionsbericht und der Lobbyregistereintrag der Initiative Studienstiftung des Ostens dokumentieren den Vorschlag. Ein von mehreren Ländern gemeinsam beauftragter oder dokumentierter Prüfprozess war nicht öffentlich auffindbar. Offen ist ein länderübergreifendes Ergebnis zu Aufgabe, Trägerschaft und Finanzierung.",
    status: "noEvidence",
    reason: "Der Kommissionsbericht und der Lobbyregistereintrag der Initiative Studienstiftung des Ostens dokumentieren den Vorschlag. Ein von mehreren Ländern gemeinsam beauftragter oder dokumentierter Prüfprozess war nicht öffentlich auffindbar.",
    open: "Ein länderübergreifendes Ergebnis zu Aufgabe, Trägerschaft und Finanzierung.",
    relatedSources: [
      ["Bundestag · Eintrag der Initiative im Lobbyregister", "https://www.lobbyregister.bundestag.de/inhalte-der-interessenvertretung/regelungsvorhabensuche/RV0025156"]
    ]
  }],
  "MV26-05-003": [{
    date: "2026-12-15",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "BioCon Valley dokumentiert für den 6. November die Gründung eines Netzwerks für digitale Gesundheitsanwendungen mit Universitätsmedizin und Unternehmen. Die vom Land beauftragte Branchenkonferenz im Juni ist ein weiterer Nachweis für den Austausch.",
    sourceTitle: "BioCon Valley · Netzwerkgründung",
    url: "https://www.bioconvalley.org/aktuelles/details/news/gemeinsam-ki-in-die-praxis-bringen/?cHash=d26417befc42aedd4adfd91d04c2a2a0&tx_news_pi1%5Baction%5D=detail&tx_news_pi1%5Bcontroller%5D=News",
    evidence: "BioCon Valley dokumentiert für den 6. November die Gründung eines Netzwerks für digitale Gesundheitsanwendungen mit Universitätsmedizin und Unternehmen. Die vom Land beauftragte Branchenkonferenz im Juni ist ein weiterer Nachweis für den Austausch. Offen sind gemeinsam umgesetzte Vorhaben mit Tourismuspartnern sowie Berichte über Ergebnisse und Fortführung der Kooperation.",
    status: "partial",
    reason: "BioCon Valley dokumentiert für den 6. November die Gründung eines Netzwerks für digitale Gesundheitsanwendungen mit Universitätsmedizin und Unternehmen. Die vom Land beauftragte Branchenkonferenz im Juni ist ein weiterer Nachweis für den Austausch.",
    open: "Gemeinsam umgesetzte Vorhaben mit Tourismuspartnern sowie Berichte über Ergebnisse und Fortführung der Kooperation.",
    relatedSources: [
      ["BioCon Valley · Branchenkonferenz", "https://www.bioconvalley.org/gesundheitsland-mecklenburg-vorpommern/nationale-branchenkonferenz-gesundheitswirtschaft/"]
    ]
  }],
  "MV26-05-007": [{
    date: "2026-12-15",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "Krankenhausplan und bestehendes Versorgungsnetz bilden den Ausgangsstand. Am 15. Dezember wurden die neuen Leistungsgruppen zugewiesen. Das Ministerium hat dabei nach eigenen Angaben die Erreichbarkeit der Grund- und Notfallversorgung berücksichtigt.",
    sourceTitle: "Land · Planungsgrundsätze",
    url: "https://land-mv.de/aktuelles/presse/pressemitteilung/krankenhausreform-mv-versorgung-der-flaeche-sichern-qualitaet",
    evidence: "Krankenhausplan und bestehendes Versorgungsnetz bilden den Ausgangsstand. Am 15. Dezember wurden die neuen Leistungsgruppen zugewiesen. Das Ministerium hat dabei nach eigenen Angaben die Erreichbarkeit der Grund- und Notfallversorgung berücksichtigt. Offen sind regionale Fahrzeiten, tatsächlich verfügbare rund um die Uhr besetzte Angebote und Veränderungen der Kapazität ab Januar 2027.",
    status: "partial",
    reason: "Krankenhausplan und bestehendes Versorgungsnetz bilden den Ausgangsstand. Am 15. Dezember wurden die neuen Leistungsgruppen zugewiesen. Das Ministerium hat dabei nach eigenen Angaben die Erreichbarkeit der Grund- und Notfallversorgung berücksichtigt.",
    open: "Regionale Fahrzeiten, tatsächlich verfügbare rund um die Uhr besetzte Angebote und Veränderungen der Kapazität ab Januar 2027.",
    relatedSources: [
      ["NDR · Zuweisung vom 15. Dezember", "https://www.ndr.de/nachrichten/mecklenburg-vorpommern/krankenhausreform-kliniken-in-mv-bekommen-post%2Ckrankenhausreform-170.html"]
    ],
    checklist: [
      { title: "Zuweisung der Leistungsgruppen ab Januar 2027 dokumentiert", detail: "Das Land hat nach NDR-Angaben die Bescheide für die neuen Leistungsgruppen am 15. Dezember versandt.", source: 1 },
      { title: "Grund-, Regel- und Notfallangebote je Region im Betrieb nachgewiesen", detail: "Standortdaten sollen zeigen, welche Leistungen tatsächlich angeboten und besetzt werden." },
      { title: "Fahrzeiten und verfügbare Kapazitäten mit dem Ausgangsstand verglichen", detail: "Vergleichbare regionale Daten sollen Veränderungen gegenüber 2026 zeigen." }
    ]
  }],
  "MV26-05-008": [{
    date: "2026-12-15",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "Der Erhalt aller 37 vom Ministerium so bezeichneten Klinikstandorte ist das erklärte Planungsziel. Der Versand der Bescheide ist dokumentiert. Die Stadt Parchim und weitere Beteiligte fordern für ihren Standort eine langfristige Perspektive für die Endoprothetik.",
    sourceTitle: "Land · Ziel des Standorterhalts",
    url: "https://land-mv.de/aktuelles/presse/pressemitteilung/krankenhausreform-mv-versorgung-der-flaeche-sichern-qualitaet",
    evidence: "Der Erhalt aller 37 vom Ministerium so bezeichneten Klinikstandorte ist das erklärte Planungsziel. Der Versand der Bescheide ist dokumentiert. Die Stadt Parchim und weitere Beteiligte fordern für ihren Standort eine langfristige Perspektive für die Endoprothetik. Offen sind eine standortbezogene Übersicht der dauerhaften und befristeten Leistungen sowie Investitionen und Betriebsnachweise.",
    status: "partial",
    reason: "Der Erhalt aller 37 vom Ministerium so bezeichneten Klinikstandorte ist das erklärte Planungsziel. Der Versand der Bescheide ist dokumentiert. Die Stadt Parchim und weitere Beteiligte fordern für ihren Standort eine langfristige Perspektive für die Endoprothetik.",
    open: "Eine standortbezogene Übersicht der dauerhaften und befristeten Leistungen sowie Investitionen und Betriebsnachweise.",
    relatedSources: [
      ["NDR · Bescheide", "https://www.ndr.de/nachrichten/mecklenburg-vorpommern/krankenhausreform-kliniken-in-mv-bekommen-post%2Ckrankenhausreform-170.html"],
      ["Stadt Parchim · gemeinsame Erklärung vom 10. Dezember", "https://www.parchim.de/de/news/news-2026/asklepios-klinik/"]
    ]
  }],
  "MV26-05-010": [{
    date: "2026-12-15",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "Das Land unterscheidet Grund- und Regelversorgung von spezialisierten Leistungsgruppen. Die Zuweisungsbescheide setzen die standortbezogene Planung um. Für Hagenow wurde etwa die Endoprothetik neu zugewiesen.",
    sourceTitle: "Land · Leistungsgruppen",
    url: "https://land-mv.de/aktuelles/presse/pressemitteilung/krankenhausreform-mv-versorgung-der-flaeche-sichern-qualitaet",
    evidence: "Das Land unterscheidet Grund- und Regelversorgung von spezialisierten Leistungsgruppen. Die Zuweisungsbescheide setzen die standortbezogene Planung um. Für Hagenow wurde etwa die Endoprothetik neu zugewiesen. Offen sind die tatsächlich erbrachten spezialisierten Leistungen ab 2027 und vergleichbare Daten zu Qualität, Wartezeiten und Erreichbarkeit.",
    status: "partial",
    reason: "Das Land unterscheidet Grund- und Regelversorgung von spezialisierten Leistungsgruppen. Die Zuweisungsbescheide setzen die standortbezogene Planung um. Für Hagenow wurde etwa die Endoprothetik neu zugewiesen.",
    open: "Die tatsächlich erbrachten spezialisierten Leistungen ab 2027 und vergleichbare Daten zu Qualität, Wartezeiten und Erreichbarkeit.",
    relatedSources: [
      ["dpa · Beispiele aus den Dezemberbescheiden", "https://www.n-tv.de/regionales/mecklenburg-vorpommern/Klarheit-bei-Krankenhausreform-Das-aendert-sich-in-MV-id31648956.html"]
    ]
  }],
  "MV26-05-012": [{
    date: "2026-12-15",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "Im März kritisierte MV im Bundesrat Einschränkungen bei der Umwandlung von Kliniken in sektorenübergreifende Einrichtungen. Im November unterstützte das Land eine stärkere Verbindung ambulanter und stationärer Notfallversorgung und forderte Mitsprache der Länder bei Notfallzentren. Damit ist der Einsatz für konkrete Teilbereiche dokumentiert.",
    sourceTitle: "Land · Bundesrat im März",
    url: "https://www.regierung-mv.de/Landesregierung/wm/Aktuell/?id=218824&processor=processor.sa.pressemitteilung",
    evidence: "Im März kritisierte MV im Bundesrat Einschränkungen bei der Umwandlung von Kliniken in sektorenübergreifende Einrichtungen. Im November unterstützte das Land eine stärkere Verbindung ambulanter und stationärer Notfallversorgung und forderte Mitsprache der Länder bei Notfallzentren. Damit ist der Einsatz für konkrete Teilbereiche dokumentiert. Offen ist eine aktuelle Bundesinitiative zur weitergehenden regulären ambulanten Öffnung der Krankenhäuser.",
    status: "partial",
    reason: "Im März kritisierte MV im Bundesrat Einschränkungen bei der Umwandlung von Kliniken in sektorenübergreifende Einrichtungen. Im November unterstützte das Land eine stärkere Verbindung ambulanter und stationärer Notfallversorgung und forderte Mitsprache der Länder bei Notfallzentren. Damit ist der Einsatz für konkrete Teilbereiche dokumentiert.",
    open: "Eine aktuelle Bundesinitiative zur weitergehenden regulären ambulanten Öffnung der Krankenhäuser.",
    relatedSources: [
      ["Land · Bundesrat zur Notfallreform am 20. November", "https://land-mv.de/aktuelles/presse/pressemitteilung/gute-notfallversorgung-braucht-verlaessliche-strukturen"]
    ]
  }],
  "MV26-05-013": [{
    date: "2026-12-15",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "Das Land dokumentiert in der Notfallversorgung bereits praktizierte Zusammenarbeit zwischen Leistungserbringern und beschreibt den Ausbau. TENNO bringt mit einer unterschriebenen Vereinbarung weitere Partner zusammen.",
    sourceTitle: "Land · Zusammenarbeit in der Notfallversorgung",
    url: "https://land-mv.de/aktuelles/presse/pressemitteilung/gute-notfallversorgung-braucht-verlaessliche-strukturen",
    evidence: "Das Land dokumentiert in der Notfallversorgung bereits praktizierte Zusammenarbeit zwischen Leistungserbringern und beschreibt den Ausbau. TENNO bringt mit einer unterschriebenen Vereinbarung weitere Partner zusammen. Offen sind der Einbezug von Reha und Pflege in laufende Projekte, ihre Nutzung sowie ein Modell oder eine Entscheidung über regionale Versorgungsbudgets. Der Vertrag nennt diese Budgets als Option.",
    status: "partial",
    reason: "Das Land dokumentiert in der Notfallversorgung bereits praktizierte Zusammenarbeit zwischen Leistungserbringern und beschreibt den Ausbau. TENNO bringt mit einer unterschriebenen Vereinbarung weitere Partner zusammen.",
    open: "Der Einbezug von Reha und Pflege in laufende Projekte, ihre Nutzung sowie ein Modell oder eine Entscheidung über regionale Versorgungsbudgets. Der Vertrag nennt diese Budgets als Option.",
    relatedSources: [
      ["Schleswig-Holstein · TENNO", "https://www.schleswig-holstein.de/DE/landesregierung/ministerien-behoerden/II/Presse/PI/2026/Gesundheit/260915_Telemedizin?nn=b86b3c25-ebd5-4bef-8d38-a1683afc9c00"]
    ]
  }],
  "MV26-05-015": [{
    date: "2026-12-15",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "Mecklenburg-Vorpommern und sieben weitere Länder verlangten im März im Bundesrat Nachbesserungen an der Krankenhausreform. MV begründete sie mit den Bedingungen dünn besiedelter Regionen.",
    sourceTitle: "Land · Bundesrat zum Krankenhausreformanpassungsgesetz",
    url: "https://www.regierung-mv.de/Landesregierung/wm/Aktuell/?id=218824&processor=processor.sa.pressemitteilung",
    evidence: "Mecklenburg-Vorpommern und sieben weitere Länder verlangten im März im Bundesrat Nachbesserungen an der Krankenhausreform. MV begründete sie mit den Bedingungen dünn besiedelter Regionen. Offen ist eine konkrete Forderung des Landes an den Bund zur verlässlichen Refinanzierung tariflicher Personalkosten der Krankenhäuser. Die Novemberforderung zur Tarifrefinanzierung betrifft ausdrücklich den Rettungsdienst.",
    status: "partial",
    reason: "Mecklenburg-Vorpommern und sieben weitere Länder verlangten im März im Bundesrat Nachbesserungen an der Krankenhausreform. MV begründete sie mit den Bedingungen dünn besiedelter Regionen.",
    open: "Eine konkrete Forderung des Landes an den Bund zur verlässlichen Refinanzierung tariflicher Personalkosten der Krankenhäuser. Die Novemberforderung zur Tarifrefinanzierung betrifft ausdrücklich den Rettungsdienst.",
    relatedSources: [
      ["Land · Tarifkosten des Rettungsdienstes", "https://land-mv.de/aktuelles/presse/pressemitteilung/gute-notfallversorgung-braucht-verlaessliche-strukturen"]
    ],
    checklist: [
      { title: "Anliegen dünn besiedelter Regionen bei der Krankenhausreform beim Bund vorgebracht", detail: "MV und sieben weitere Länder verlangten im März Nachbesserungen an der Krankenhausreform.", source: 0 },
      { title: "Forderung des Landes zur Refinanzierung tariflicher Personalkosten in Krankenhäusern beim Bund dokumentiert", detail: "Benötigt wird eine an den Bund gerichtete Forderung für die tariflichen Personalkosten der Kliniken." }
    ]
  }],
  "MV26-05-016": [{
    date: "2026-12-15",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "Die Kassenärztliche Vereinigung nennt im November konkrete Regionen mit Zuschüssen für Hausarztzulassungen und Anstellungen. Das Land hat die Vorabquote auf Pharmazie ausgeweitet. Auf Bundesebene gelten neue Apothekenregeln.",
    sourceTitle: "KVMV · Förderregionen im November, PDF-S. 19",
    url: "https://www.kvmv.de/export/sites/default/.galleries/downloadgalerie_kvmv/presse/publikationen_pdfs/journal_pdfs/2026/Journal_November_2026.pdf#page=19",
    evidence: "Die Kassenärztliche Vereinigung nennt im November konkrete Regionen mit Zuschüssen für Hausarztzulassungen und Anstellungen. Das Land hat die Vorabquote auf Pharmazie ausgeweitet. Auf Bundesebene gelten neue Apothekenregeln. Offen sind bewilligte Förderfälle, gesicherte Standorte und Veränderungen der Erreichbarkeit von Praxen und Apotheken in MV.",
    status: "partial",
    reason: "Die Kassenärztliche Vereinigung nennt im November konkrete Regionen mit Zuschüssen für Hausarztzulassungen und Anstellungen. Das Land hat die Vorabquote auf Pharmazie ausgeweitet. Auf Bundesebene gelten neue Apothekenregeln.",
    open: "Bewilligte Förderfälle, gesicherte Standorte und Veränderungen der Erreichbarkeit von Praxen und Apotheken in MV.",
    relatedSources: [
      ["Land · Erweiterte Landarztquote", "https://land-mv.de/seite/landarztquote"],
      ["BMG · Apothekenreform", "https://www.bundesgesundheitsministerium.de/ministerium/meldungen/bundesgesundheitsministerium-modernisiert-apothekenversorgung"]
    ]
  }],
  "MV26-05-017": [{
    date: "2026-12-15",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "Das geltende Bundesrecht gibt dem Land bei bestimmten Entscheidungen ein Mitberatungsrecht und sieht Ermächtigungen vor.",
    sourceTitle: "Bund · § 96 SGB V",
    url: "https://www.gesetze-im-internet.de/sgb_5/__96.html",
    evidence: "Das geltende Bundesrecht gibt dem Land bei bestimmten Entscheidungen ein Mitberatungsrecht und sieht Ermächtigungen vor. In den geprüften Fundstellen fehlt ein vom Land gegenüber dem Bund vertretener Vorschlag für einen Sitz und für die konkrete Kombination aus zwei Jahren, sechsmonatiger Vakanz und 35 Kilometern.",
    status: "noEvidence",
    reason: "Das geltende Bundesrecht gibt dem Land bei bestimmten Entscheidungen ein Mitberatungsrecht und sieht Ermächtigungen vor.",
    open: "In den geprüften Fundstellen fehlt ein vom Land gegenüber dem Bund vertretener Vorschlag für einen Sitz und für die konkrete Kombination aus zwei Jahren, sechsmonatiger Vakanz und 35 Kilometern.",
    relatedSources: [
      ["Bund · Ärzte-Zulassungsverordnung", "https://www.gesetze-im-internet.de/zo-_rzte/BJNR005720957.html"],
      ["Land · Bundesratsabstimmungen", "https://www.land-mv.de/seite/abstimmungsverhalten-von-mv-im-bundesrat"]
    ]
  }],
  "MV26-05-019": [{
    date: "2026-12-15",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "Das Bundesratsprotokoll vom Juni hält fest, dass MV drei Änderungsanträge eingebracht hat. Die Ministerin begründete diese Arbeit mit der Sicherung von Vor-Ort-Apotheken und kurzen Wegen. Das belegt den Einsatz im Vorlauf der Wahlperiode.",
    sourceTitle: "Bundesrat · Rede Drese, PDF-S. 30–31",
    url: "https://dserver.bundestag.de/brp/1066.pdf#page=30",
    evidence: "Das Bundesratsprotokoll vom Juni hält fest, dass MV drei Änderungsanträge eingebracht hat. Die Ministerin begründete diese Arbeit mit der Sicherung von Vor-Ort-Apotheken und kurzen Wegen. Das belegt den Einsatz im Vorlauf der Wahlperiode. Offen sind eine aktuelle Landesposition zur wirtschaftlichen Tragfähigkeit und zum Wettbewerb mit dem Versandhandel sowie die beobachtbare Wirkung der Bundesreform in MV.",
    status: "partial",
    reason: "Das Bundesratsprotokoll vom Juni hält fest, dass MV drei Änderungsanträge eingebracht hat. Die Ministerin begründete diese Arbeit mit der Sicherung von Vor-Ort-Apotheken und kurzen Wegen. Das belegt den Einsatz im Vorlauf der Wahlperiode.",
    open: "Eine aktuelle Landesposition zur wirtschaftlichen Tragfähigkeit und zum Wettbewerb mit dem Versandhandel sowie die beobachtbare Wirkung der Bundesreform in MV.",
    relatedSources: [
      ["BMG · Bundesreform", "https://www.bundesgesundheitsministerium.de/presse/pressemitteilungen/bundestag-beschliesst-apothekenreform-pm-22-05-2026"]
    ]
  }],
  "MV26-05-020": [{
    date: "2026-12-15",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "MV und Schleswig-Holstein haben mit Klinikpartnern eine Absichtserklärung für TENNO unterzeichnet. Der Krankenhausplan sieht den Beitritt zur Netzvereinbarung bei der Zuweisung des Versorgungsauftrags vor. Ein bereits bestehendes Telenotarzt-Netz ist als Ausgangsstand dokumentiert.",
    sourceTitle: "Schleswig-Holstein · Absichtserklärung",
    url: "https://www.schleswig-holstein.de/DE/landesregierung/ministerien-behoerden/II/Presse/PI/2026/Gesundheit/260915_Telemedizin?nn=b86b3c25-ebd5-4bef-8d38-a1683afc9c00",
    evidence: "MV und Schleswig-Holstein haben mit Klinikpartnern eine Absichtserklärung für TENNO unterzeichnet. Der Krankenhausplan sieht den Beitritt zur Netzvereinbarung bei der Zuweisung des Versorgungsauftrags vor. Ein bereits bestehendes Telenotarzt-Netz ist als Ausgangsstand dokumentiert. Offen sind TENNO-Förderantrag, Bewilligung, angeschlossene Partner, Nutzung und konkrete Unterstützung für Gemeindeschwestern.",
    status: "active",
    reason: "MV und Schleswig-Holstein haben mit Klinikpartnern eine Absichtserklärung für TENNO unterzeichnet. Der Krankenhausplan sieht den Beitritt zur Netzvereinbarung bei der Zuweisung des Versorgungsauftrags vor. Ein bereits bestehendes Telenotarzt-Netz ist als Ausgangsstand dokumentiert.",
    open: "TENNO-Förderantrag, Bewilligung, angeschlossene Partner, Nutzung und konkrete Unterstützung für Gemeindeschwestern.",
    relatedSources: [
      ["Land · Krankenhausplan, PDF-S. 73", "https://land-mv.de/sites/default/files/2026-10/Krankenhausplan%20Mecklenburg-Vorpommern%202026.pdf#page=73"],
      ["Landkreis Vorpommern-Greifswald · Telenotarzt-Netz", "https://www.kreis-vg.de/media/custom/3079_9903_1.PDF?1767796151=#page=5"]
    ],
    checklist: [
      { title: "Länder und Klinikpartner haben die gemeinsame Absichtserklärung für TENNO unterzeichnet", detail: "Beide Länder, Klinikpartner und Krankenhausgesellschaften haben im September unterschrieben.", source: 0 },
      { title: "TENNO-Finanzierung und Beginn des Regelbetriebs dokumentiert", detail: "Förderentscheidung und Betriebsaufnahme müssen dokumentiert sein." },
      { title: "Anbindung weiterer Versorgungsbereiche und tatsächliche Nutzung belegt", detail: "Benötigt werden Angaben zu angeschlossenen Einrichtungen und zur Nutzung." },
      { title: "Unterstützte Gemeindeschwestern-Standorte und ihre Einbindung belegt", detail: "Benötigt werden benannte Standorte und Vereinbarungen über die Einbindung der Gemeindeschwestern." }
    ]
  }],
  "MV26-05-022-A": [{
    date: "2026-12-15",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "KVMV und Land finanzieren gemeinsam Abschnitte des Praktischen Jahres in Hausarztpraxen. Die KVMV dokumentiert regionale Niederlassungsförderung. Über das erweiterte GVUG hat das Land auch einen Zugangsweg für Zahnmedizin und Pharmazie eingerichtet.",
    sourceTitle: "KVMV · Gemeinsame Nachwuchsförderung",
    url: "https://www.kvmv.de/nachwuchs/studium/",
    evidence: "KVMV und Land finanzieren gemeinsam Abschnitte des Praktischen Jahres in Hausarztpraxen. Die KVMV dokumentiert regionale Niederlassungsförderung. Über das erweiterte GVUG hat das Land auch einen Zugangsweg für Zahnmedizin und Pharmazie eingerichtet. Offen sind konkret gemeinsam mit den zuständigen Kammern umgesetzte Hilfen zur Ansiedlung sowie Förder- und Teilnehmendenzahlen für alle Berufsgruppen.",
    status: "partial",
    reason: "KVMV und Land finanzieren gemeinsam Abschnitte des Praktischen Jahres in Hausarztpraxen. Die KVMV dokumentiert regionale Niederlassungsförderung. Über das erweiterte GVUG hat das Land auch einen Zugangsweg für Zahnmedizin und Pharmazie eingerichtet.",
    open: "Konkret gemeinsam mit den zuständigen Kammern umgesetzte Hilfen zur Ansiedlung sowie Förder- und Teilnehmendenzahlen für alle Berufsgruppen.",
    relatedSources: [
      ["KVMV · Niederlassungsförderung", "https://www.kvmv.de/mitglieder/niederlassung-anstellung/beratung-foerderung/"],
      ["Land · Vorabquoten", "https://land-mv.de/seite/landarztquote"]
    ]
  }],
  "MV26-05-022-B": [{
    date: "2026-12-15",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "Das allgemeine Landesprogramm für Mikrodarlehen schließt Arzt- und Zahnarztpraxen sowie Apotheken aus. Eine Landtagsantwort dokumentiert die frühere Abwicklung einer Vorgängerrichtlinie durch das Landesförderinstitut.",
    sourceTitle: "Förderdatenbank des Bundes · Richtlinie und Ausschlüsse",
    url: "https://www.foerderdatenbank.de/FDB/Content/DE/Foerderprogramm/Land/Mecklenburg-Vorpommern/mikrodarlehen-fuer-existenzgruender.html",
    evidence: "Das allgemeine Landesprogramm für Mikrodarlehen schließt Arzt- und Zahnarztpraxen sowie Apotheken aus. Eine Landtagsantwort dokumentiert die frühere Abwicklung einer Vorgängerrichtlinie durch das Landesförderinstitut. Für die neu zugesagte Prüfung fehlt ein Auftrag oder öffentlich dokumentierter Arbeitsstand. Offen ist ein Ergebnis zu Förderinstrument, Zielgruppen und Konditionen.",
    status: "noEvidence",
    reason: "Das allgemeine Landesprogramm für Mikrodarlehen schließt Arzt- und Zahnarztpraxen sowie Apotheken aus. Eine Landtagsantwort dokumentiert die frühere Abwicklung einer Vorgängerrichtlinie durch das Landesförderinstitut.",
    open: "Für die neu zugesagte Prüfung fehlt ein Auftrag oder öffentlich dokumentierter Arbeitsstand. Offen ist ein Ergebnis zu Förderinstrument, Zielgruppen und Konditionen.",
    relatedSources: [
      ["Landtag · Frühere Rolle des LFI", "https://www.dokumentation.landtag-mv.de/parldok/dokument/63088/mikrodarlehen_durch_das_landesfoerderinstitut.pdf#page=1"]
    ]
  }],
  "MV26-05-023-B": [{
    date: "2026-12-15",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "Das Gesundheitsversorgungsunterstützungsgesetz hat die frühere Landarztquote bereits 2026 auf zusätzliche Fachrichtungen, Zahnmedizin und Pharmazie erweitert. Das Land dokumentiert das Bewerbungsverfahren.",
    sourceTitle: "Land · Erweiterte Landarztquote",
    url: "https://land-mv.de/seite/landarztquote",
    evidence: "Das Gesundheitsversorgungsunterstützungsgesetz hat die frühere Landarztquote bereits 2026 auf zusätzliche Fachrichtungen, Zahnmedizin und Pharmazie erweitert. Das Land dokumentiert das Bewerbungsverfahren. Offen sind die angebotenen und besetzten Plätze je Quote und Runde, zusätzliche Änderungen in dieser Wahlperiode und später die Tätigkeit der Absolventinnen und Absolventen in den vorgesehenen Regionen.",
    status: "partial",
    reason: "Das Gesundheitsversorgungsunterstützungsgesetz hat die frühere Landarztquote bereits 2026 auf zusätzliche Fachrichtungen, Zahnmedizin und Pharmazie erweitert. Das Land dokumentiert das Bewerbungsverfahren.",
    open: "Die angebotenen und besetzten Plätze je Quote und Runde, zusätzliche Änderungen in dieser Wahlperiode und später die Tätigkeit der Absolventinnen und Absolventen in den vorgesehenen Regionen.",
    relatedSources: [
      ["Gesetz- und Verordnungsblatt · Vorabquoten", "https://www.dokumentation.landtag-mv.de/parldok/dokument/70364#page=2"]
    ]
  }],
  "MV26-05-026": [{
    date: "2026-12-15",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "Das Land finanziert eine kostenlose Kommunalberatung zur Gesundheitsversorgung und hat das Programm bis Juni 2028 verlängert. Der Bürgermeisterbericht aus Röbel dokumentiert das Gespräch mit dem Land über Fördermöglichkeiten für ein geplantes kommunales MVZ.",
    sourceTitle: "Land · Laufende Kommunalberatung",
    url: "https://land-mv.de/thema/gesundheitsversorgung-2030",
    evidence: "Das Land finanziert eine kostenlose Kommunalberatung zur Gesundheitsversorgung und hat das Programm bis Juni 2028 verlängert. Der Bürgermeisterbericht aus Röbel dokumentiert das Gespräch mit dem Land über Fördermöglichkeiten für ein geplantes kommunales MVZ. Offen sind bewilligte Gründungsförderung, vereinfachte Verfahren und die Eröffnung weiterer Zentren im ländlichen Raum.",
    status: "partial",
    reason: "Das Land finanziert eine kostenlose Kommunalberatung zur Gesundheitsversorgung und hat das Programm bis Juni 2028 verlängert. Der Bürgermeisterbericht aus Röbel dokumentiert das Gespräch mit dem Land über Fördermöglichkeiten für ein geplantes kommunales MVZ.",
    open: "Bewilligte Gründungsförderung, vereinfachte Verfahren und die Eröffnung weiterer Zentren im ländlichen Raum.",
    relatedSources: [
      ["Land · Verlängerung bis 2028", "https://www.regierung-mv.de/Landesregierung/sm/Aktuell/?id=210177&processor=processor.sa.pressemitteilung"],
      ["Röbel · Bürgermeisterbericht vom 15. September", "https://ol.wittich.de/titel/3459/ausgabe/20/2026/artikel/00000000000054922815-OL-3459-2026-39-20-0"]
    ],
    checklist: [
      { title: "Landesgeförderte Hilfe für Kommunen bei der Sicherung der ambulanten Versorgung verfügbar", detail: "Das Land fördert ein kostenloses Beratungsangebot für Kommunen mit Fragen zur medizinischen Versorgung.", source: 0 },
      { title: "Konkrete Förderberatung für ein geplantes kommunales MVZ dokumentiert", detail: "Im September berichtete Röbel über Gespräche mit dem Land zur Förderung seines geplanten Versorgungszentrums.", source: 2 },
      { title: "Vereinfachte Gründungsverfahren oder bewilligte Gründungsförderung belegt", detail: "Benötigt werden dokumentierte Verfahrensänderungen oder konkrete Förderentscheidungen." },
      { title: "Betrieb zusätzlicher kommunaler oder gemeinwohlorientierter Zentren im ländlichen Raum nachgewiesen", detail: "Benötigt werden Standort, Trägerschaft und Betriebsaufnahme weiterer Zentren." }
    ]
  }],
  "MV26-05-028": [{
    date: "2026-12-15",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "Die Gesundheitsministerkonferenz forderte einstimmig im Juni, die Bedarfsplanung für Erwachsene sowie für Kinder und Jugendliche in der Psychotherapie zu trennen. MV hat damit einen Teil des Anliegens mitgetragen.",
    sourceTitle: "Gesundheitsministerkonferenz · TOP 15.3, insbesondere Nr. 5",
    url: "https://www.gmkonline.de/beschluesse.html?id=1883&jahr=2026",
    evidence: "Die Gesundheitsministerkonferenz forderte einstimmig im Juni, die Bedarfsplanung für Erwachsene sowie für Kinder und Jugendliche in der Psychotherapie zu trennen. MV hat damit einen Teil des Anliegens mitgetragen. Offen sind ein landesspezifisch dokumentierter Vorstoß zur ärztlichen Bedarfsplanung und weitere Schritte gegenüber dem Bund in der laufenden Wahlperiode.",
    status: "partial",
    reason: "Die Gesundheitsministerkonferenz forderte einstimmig im Juni, die Bedarfsplanung für Erwachsene sowie für Kinder und Jugendliche in der Psychotherapie zu trennen. MV hat damit einen Teil des Anliegens mitgetragen.",
    open: "Ein landesspezifisch dokumentierter Vorstoß zur ärztlichen Bedarfsplanung und weitere Schritte gegenüber dem Bund in der laufenden Wahlperiode."
  }],
  "MV26-05-037": [{
    date: "2026-12-15",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "MV hat im Juni einen Bundesratsantrag unter anderem zu Bundesmitteln für die Versorgung von Menschen in der Grundsicherung und zum Schutz wohnortnaher Versorgung mit eingebracht. Im Juli hat das Land auf mögliche Zugangshürden für ländliche Regionen und in der Psychotherapie hingewiesen.",
    sourceTitle: "Bundesrat · Länderantrag 256/4/26",
    url: "https://dserver.bundestag.de/brd/2026/0256-4-26.pdf#page=1",
    evidence: "MV hat im Juni einen Bundesratsantrag unter anderem zu Bundesmitteln für die Versorgung von Menschen in der Grundsicherung und zum Schutz wohnortnaher Versorgung mit eingebracht. Im Juli hat das Land auf mögliche Zugangshürden für ländliche Regionen und in der Psychotherapie hingewiesen. Offen ist eine aktuelle Landesposition in dieser Wahlperiode, die beide Anliegen konkret verbindet. Die Bundesentscheidung ist gesondert nachvollziehbar.",
    status: "partial",
    reason: "MV hat im Juni einen Bundesratsantrag unter anderem zu Bundesmitteln für die Versorgung von Menschen in der Grundsicherung und zum Schutz wohnortnaher Versorgung mit eingebracht. Im Juli hat das Land auf mögliche Zugangshürden für ländliche Regionen und in der Psychotherapie hingewiesen.",
    open: "Eine aktuelle Landesposition in dieser Wahlperiode, die beide Anliegen konkret verbindet. Die Bundesentscheidung ist gesondert nachvollziehbar.",
    relatedSources: [
      ["Land · Stellungnahme vom 10. Juli", "https://www.regierung-mv.de/Landesregierung/sm/Service/Presse/?id=221781&processor=processor.sa.pressemitteilung"],
      ["BMG · Bundesentscheidung", "https://www.bundesgesundheitsministerium.de/presse/pressemitteilungen/bundestag-beschliesst-gkv-beitragssatzstabilisierunggesetz-pm-10-07-2026"]
    ]
  }],
  "MV26-05-039": [{
    date: "2026-12-15",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "MV hat 2024 eine Bundesratsinitiative für eine tragfähige Pflegereform eingebracht. Im September 2026 verlangte die Landesministerin die Begrenzung der Eigenanteile, Unterstützung für Angehörige und eine faire Finanzierung. Der Bundesrat hat am 20. November eine begrenzte Eigenbeteiligung mit Schutz in allen Pflegeformen gefordert.",
    sourceTitle: "Bundesrat · Antrag des Landes 446/24",
    url: "https://dserver.bundestag.de/brd/2024/0446-24.pdf#page=1",
    evidence: "MV hat 2024 eine Bundesratsinitiative für eine tragfähige Pflegereform eingebracht. Im September 2026 verlangte die Landesministerin die Begrenzung der Eigenanteile, Unterstützung für Angehörige und eine faire Finanzierung. Der Bundesrat hat am 20. November eine begrenzte Eigenbeteiligung mit Schutz in allen Pflegeformen gefordert. Offen ist, welche konkreten Vorschläge die jetzige Landesregierung im weiteren Bundesverfahren selbst einbringt. Der Bundestagsbeschluss vom 11. Dezember ist ein eigener Verfahrensschritt.",
    status: "partial",
    reason: "MV hat 2024 eine Bundesratsinitiative für eine tragfähige Pflegereform eingebracht. Im September 2026 verlangte die Landesministerin die Begrenzung der Eigenanteile, Unterstützung für Angehörige und eine faire Finanzierung. Der Bundesrat hat am 20. November eine begrenzte Eigenbeteiligung mit Schutz in allen Pflegeformen gefordert.",
    open: "Offen ist, welche konkreten Vorschläge die jetzige Landesregierung im weiteren Bundesverfahren selbst einbringt. Der Bundestagsbeschluss vom 11. Dezember ist ein eigener Verfahrensschritt.",
    relatedSources: [
      ["Land · Forderungen vom 9. September", "https://www.regierung-mv.de/Landesregierung/em/Aktuell/?id=223320&processor=processor.sa.pressemitteilung"],
      ["Bundesrat · Stellungnahme, PDF-S. 47", "https://dserver.bundestag.de/brd/2026/0587-26B.pdf#page=47"],
      ["Bundestag · Beschluss vom 11. Dezember", "https://www.bundestag.de/dokumente/textarchiv/2026/kw50-de-pflegeneuordnung-1243524"]
    ],
    checklist: [
      { title: "Eigener Bundesratsvorstoß für eine strukturelle Reform dokumentiert", detail: "Mecklenburg-Vorpommern brachte die Entschließung im September 2024 ein.", source: 0 },
      { title: "Forderungen zu Eigenanteilen, Unterstützung der Angehörigen und Finanzierung öffentlich vertreten", detail: "Die Ministerin nannte im September 2026 die drei Anliegen aus Sicht des Landes.", source: 1 },
      { title: "Konkreter Verhandlungsbeitrag der jetzigen Landesregierung für alle Pflegeformen dokumentiert", detail: "Benötigt wird ein eigener dokumentierter Beitrag des Landes im laufenden Bundesverfahren." }
    ]
  }],
  "MV26-05-046": [{
    date: "2026-12-15",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "Das Land bewilligte im Mai Mittel für eine digitale Plattform zur Pflegekoordination. Die Diakonie erprobt in einem anderen Projekt KI-Unterstützung für Pflegepersonal.",
    sourceTitle: "Land · Förderbescheid für eine Pflegeplattform",
    url: "https://www.regierung-mv.de/serviceassistent/_php/download.php?datei_id=1689181#page=1",
    evidence: "Das Land bewilligte im Mai Mittel für eine digitale Plattform zur Pflegekoordination. Die Diakonie erprobt in einem anderen Projekt KI-Unterstützung für Pflegepersonal. Für eine KI-Erstberatung, die sich direkt an Pflegebedürftige und Angehörige richtet, wurde kein Projektauftrag und kein Angebot gefunden. Offen sind ein entsprechender Pilot, Zugang für die Zielgruppe und dokumentierte Nutzung.",
    status: "noEvidence",
    reason: "Das Land bewilligte im Mai Mittel für eine digitale Plattform zur Pflegekoordination. Die Diakonie erprobt in einem anderen Projekt KI-Unterstützung für Pflegepersonal.",
    open: "Für eine KI-Erstberatung, die sich direkt an Pflegebedürftige und Angehörige richtet, wurde kein Projektauftrag und kein Angebot gefunden. Offen sind ein entsprechender Pilot, Zugang für die Zielgruppe und dokumentierte Nutzung.",
    relatedSources: [
      ["Diakonie · KI für die Qualitätssicherung in der Pflege", "https://www.diakonie-mse.de/qm-on-tour-ki-basierte-unterstuetzung-zur-qualitaetssicherung-in-der-pflege-in-arbeit/"],
      ["Pflegestützpunkte · Aktuelle Beratung", "https://www.pflegestuetzpunktemv.de/"]
    ]
  }],
  "MV26-05-049-A": [{
    date: "2026-12-15",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "Nachbarschaftshilfe wird über Pflegestützpunkte vermittelt und geschult. Für November ist ein konkreter Grundkurstermin dokumentiert. Das Land nennt lokale Netzwerke unter anderem im erstmals im August aufgelegten Demenzplan.",
    sourceTitle: "Land · Nachbarschaftshilfe",
    url: "https://www.land-mv.de/seite/nachbarschaftshilfe",
    evidence: "Nachbarschaftshilfe wird über Pflegestützpunkte vermittelt und geschult. Für November ist ein konkreter Grundkurstermin dokumentiert. Das Land nennt lokale Netzwerke unter anderem im erstmals im August aufgelegten Demenzplan. Offen sind belegte Zuwächse bei Tagespflegeplätzen, registrierten Helfenden und tatsächlich erreichten Haushalten nach Region.",
    status: "partial",
    reason: "Nachbarschaftshilfe wird über Pflegestützpunkte vermittelt und geschult. Für November ist ein konkreter Grundkurstermin dokumentiert. Das Land nennt lokale Netzwerke unter anderem im erstmals im August aufgelegten Demenzplan.",
    open: "Belegte Zuwächse bei Tagespflegeplätzen, registrierten Helfenden und tatsächlich erreichten Haushalten nach Region.",
    relatedSources: [
      ["VHS-Verband · Kurs im November", "https://www.vhs-verband-mv.de/kurssuche/kurs/Ausbildung_ehrenamtlicher_Nachbarschaftshelfer_-_Grundkurs/26-2-909"],
      ["Land · Pflege und Demenzplan", "https://www.land-mv.de/thema/pflege-und-unterstuetzung"]
    ]
  }],
  "MV26-05-059": [{
    date: "2026-12-15",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "Das Land betreibt eine Koordinierungsstelle für die Zusammenarbeit in der Pflegeausbildung. Das LAGuS nimmt Meldungen zum Ausbildungsfonds über das Pflegeportal entgegen und hat Pauschalen für 2026 und 2027 veröffentlicht.",
    sourceTitle: "Land · Koordinierungsstelle",
    url: "https://land-mv.de/seite/generalistische-pflegeausbildung",
    evidence: "Das Land betreibt eine Koordinierungsstelle für die Zusammenarbeit in der Pflegeausbildung. Das LAGuS nimmt Meldungen zum Ausbildungsfonds über das Pflegeportal entgegen und hat Pauschalen für 2026 und 2027 veröffentlicht. Offen sind neue Vereinfachungen der Umlage, etwa entfallene Doppelmeldungen, sowie Vergleichsdaten zu Bearbeitungsaufwand und Reichweite der Ausbildungsverbünde.",
    status: "partial",
    reason: "Das Land betreibt eine Koordinierungsstelle für die Zusammenarbeit in der Pflegeausbildung. Das LAGuS nimmt Meldungen zum Ausbildungsfonds über das Pflegeportal entgegen und hat Pauschalen für 2026 und 2027 veröffentlicht.",
    open: "Neue Vereinfachungen der Umlage, etwa entfallene Doppelmeldungen, sowie Vergleichsdaten zu Bearbeitungsaufwand und Reichweite der Ausbildungsverbünde.",
    relatedSources: [
      ["LAGuS · Pflegeausbildungsfonds und Meldungen", "https://www.lagus.mv-regierung.de/Foerderungen/Pflegeausbildungsfonds-M%E2%80%93V/"]
    ],
    checklist: [
      { title: "Koordinierungsstelle für die Zusammenarbeit in der Pflegeausbildung eingerichtet", detail: "Die Koordinierungsstelle unterstützt die Zusammenarbeit von Pflegeschulen und Praxiseinrichtungen.", source: 0 },
      { title: "Meldungen an den Pflegeausbildungsfonds laufen über das Pflegeportal", detail: "Das Landesamt nimmt die Datenmeldungen über das Pflegeportal entgegen.", source: 1 },
      { title: "Entfallene oder vereinfachte Melde- und Abrechnungsschritte mit ihrem Zeitaufwand im Vergleich dokumentiert", detail: "Benötigt werden Angaben, welche Schritte vereinfacht wurden und wie sich der Aufwand verändert hat." }
    ]
  }],
  "MV26-05-061": [{
    date: "2026-12-15",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "Das Landesrecht sieht Gewaltschutzkonzepte für betroffene Wohnformen vor. Der Landespräventionstag 2025 brachte Pflege, Selbsthilfe, Wissenschaft und staatliche Stellen zusammen.",
    sourceTitle: "Land · Landesstrategie zur Istanbul-Konvention, Maßnahme 88",
    url: "https://land-mv.de/sites/default/files/2026-10/2026%20JM_Landesstrategie%20zur%20Umsetzung%20der%20Istanbul-Konvention-1.pdf#page=36",
    evidence: "Das Landesrecht sieht Gewaltschutzkonzepte für betroffene Wohnformen vor. Der Landespräventionstag 2025 brachte Pflege, Selbsthilfe, Wissenschaft und staatliche Stellen zusammen. Offen sind Auftrag, Trägerkreis und regelmäßige Aktivitäten eines eigenen unterstützten Netzwerks sowie Nachweise zur Teilnahme von Einrichtungen und zur Anwendung der Schutzkonzepte.",
    status: "partial",
    reason: "Das Landesrecht sieht Gewaltschutzkonzepte für betroffene Wohnformen vor. Der Landespräventionstag 2025 brachte Pflege, Selbsthilfe, Wissenschaft und staatliche Stellen zusammen.",
    open: "Auftrag, Trägerkreis und regelmäßige Aktivitäten eines eigenen unterstützten Netzwerks sowie Nachweise zur Teilnahme von Einrichtungen und zur Anwendung der Schutzkonzepte.",
    relatedSources: [
      ["Landesrat für Kriminalitätsvorbeugung · Landespräventionstag", "https://www.kriminalpraevention-mv.de/Veranstaltungen/"]
    ]
  }],
  "MV26-05-066": [{
    date: "2026-12-15",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "Die bestehenden integrierten Leitstellen und die zentrale Koordination für Intensivverlegungen sind dokumentiert.",
    sourceTitle: "Rettungsdienstgesetz MV · §§ 8 und 9",
    url: "https://www.umwelt-online.de/regelwerk/anlasi/sicher/mv/rettg.htm",
    evidence: "Die bestehenden integrierten Leitstellen und die zentrale Koordination für Intensivverlegungen sind dokumentiert. In den geprüften Unterlagen fehlt ein Auftrag zur zugesagten Prüfung für außergewöhnliche Gefahrenlagen. Offen sind ein Vergleich geeigneter bestehender Leitstellen, Zuständigkeiten und ein dokumentiertes Ergebnis.",
    status: "noEvidence",
    reason: "Die bestehenden integrierten Leitstellen und die zentrale Koordination für Intensivverlegungen sind dokumentiert.",
    open: "In den geprüften Unterlagen fehlt ein Auftrag zur zugesagten Prüfung für außergewöhnliche Gefahrenlagen. Offen sind ein Vergleich geeigneter bestehender Leitstellen, Zuständigkeiten und ein dokumentiertes Ergebnis.",
    relatedSources: [
      ["vdek · Öffentlicher Rettungsdienst in MV", "https://www.vdek.com/LVen/MVP/Vertragspartner/Rettungsdienst_und_Krankentransport_in_Mecklenburg-Vorpommern/Oeffentlicher_Rettungsdienst_Mecklenburg-Vorpommern.html"]
    ]
  }],
  "MV26-05-067-B": [{
    date: "2026-12-15",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "Das Land finanziert Schulgeldfreiheit für Gesundheitsfachberufe und hat das Angebot 2026 auf die PTA-Ausbildung ausgedehnt.",
    sourceTitle: "Land · Schulgeldfreiheit",
    url: "https://land-mv.de/thema/gesundheitsversorgung-2030",
    evidence: "Das Land finanziert Schulgeldfreiheit für Gesundheitsfachberufe und hat das Angebot 2026 auf die PTA-Ausbildung ausgedehnt. Im veröffentlichten Verzeichnis der Länderinitiativen wurde keine entsprechende Initiative von MV für eine dauerhafte Bundesfinanzierung gefunden. Offen ist eine offiziell eingebrachte Bundesratsdrucksache oder ein gleichwertiger Beleg zur Einbringung.",
    status: "noEvidence",
    reason: "Das Land finanziert Schulgeldfreiheit für Gesundheitsfachberufe und hat das Angebot 2026 auf die PTA-Ausbildung ausgedehnt.",
    open: "Im veröffentlichten Verzeichnis der Länderinitiativen wurde keine entsprechende Initiative von MV für eine dauerhafte Bundesfinanzierung gefunden. Offen ist eine offiziell eingebrachte Bundesratsdrucksache oder ein gleichwertiger Beleg zur Einbringung.",
    relatedSources: [
      ["Land · Bundesratsinitiativen", "https://land-mv.de/seite/antraege-und-laenderinitiativen-mv-im-bundesrat"]
    ]
  }],
  "MV26-05-068": [{
    date: "2026-12-15",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "Weiterbildungsverbünde bestehen, und das Land dokumentiert Zuständigkeiten und Abläufe für die Anerkennung ausländischer Berufsabschlüsse. Das Landesprüfungsamt bietet eine Online-Terminbuchung.",
    sourceTitle: "vdek · Bestehende Weiterbildungsverbünde in MV",
    url: "https://www.vdek.com/LVen/MVP/fokus/vdek-Positionen_zur_Landtagswahl_MV_2026.html",
    evidence: "Weiterbildungsverbünde bestehen, und das Land dokumentiert Zuständigkeiten und Abläufe für die Anerkennung ausländischer Berufsabschlüsse. Das Landesprüfungsamt bietet eine Online-Terminbuchung. Offen sind vollständig digitale Anerkennungsverfahren, kürzere Bearbeitungszeiten im Vergleich, die Reichweite der Weiterbildungsverbünde und dokumentierte Maßnahmen zur qualifikationsgerechten Aufgabenübertragung.",
    status: "partial",
    reason: "Weiterbildungsverbünde bestehen, und das Land dokumentiert Zuständigkeiten und Abläufe für die Anerkennung ausländischer Berufsabschlüsse. Das Landesprüfungsamt bietet eine Online-Terminbuchung.",
    open: "Vollständig digitale Anerkennungsverfahren, kürzere Bearbeitungszeiten im Vergleich, die Reichweite der Weiterbildungsverbünde und dokumentierte Maßnahmen zur qualifikationsgerechten Aufgabenübertragung.",
    relatedSources: [
      ["Land · Fachkräftezuwanderungsstrategie, PDF-S. 35", "https://land-mv.de/sites/default/files/2026-10/FKZS_Endversion.pdf#page=35"],
      ["LAGuS · Anerkennung und Terminbuchung", "https://www.lagus.mv-regierung.de/LPH"]
    ]
  }],
  "MV26-05-069": [{
    date: "2026-12-15",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "Die Landesstrategie dokumentiert eine 2025 unterzeichnete Vereinbarung mit Kirgisistan zur Gewinnung von Auszubildenden. Dazu kommt eine 2026 eingeführte Anwerbeförderung, die qualifizierte Ausbildung einschließt.",
    sourceTitle: "Land · Zusammenarbeit mit Drittstaaten, PDF-S. 24",
    url: "https://land-mv.de/sites/default/files/2026-10/FKZS_Endversion.pdf#page=24",
    evidence: "Die Landesstrategie dokumentiert eine 2025 unterzeichnete Vereinbarung mit Kirgisistan zur Gewinnung von Auszubildenden. Dazu kommt eine 2026 eingeführte Anwerbeförderung, die qualifizierte Ausbildung einschließt. Offen ist, welchen konkreten Vorschlag das Land gegenüber den zuständigen externen Stellen für einfachere Zugangsregeln oder Verfahren vertreten hat.",
    status: "partial",
    reason: "Die Landesstrategie dokumentiert eine 2025 unterzeichnete Vereinbarung mit Kirgisistan zur Gewinnung von Auszubildenden. Dazu kommt eine 2026 eingeführte Anwerbeförderung, die qualifizierte Ausbildung einschließt.",
    open: "Offen ist, welchen konkreten Vorschlag das Land gegenüber den zuständigen externen Stellen für einfachere Zugangsregeln oder Verfahren vertreten hat.",
    relatedSources: [
      ["LAGuS · Richtlinie zur Anwerbeförderung", "https://www.lagus.mv-regierung.de/Foerderungen/MV"],
      ["IHK Rostock · Anwendung der Richtlinie im Dezember", "https://www.ihk.de/rostock/servicemarken/ihk-zeitschrift-wir/fachkraeftesicherung-mit-ofim-7252180"]
    ]
  }],
  "MV26-05-073": [{
    date: "2026-12-15",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "Das Land hat mit dem Zielbild Geburtshilfe und Pädiatrie einen Planungsrahmen. Anklam weist ein konkretes geburtshilfliches Angebot mit Hebammen aus. Die neuen Krankenhausbescheide wurden am 15. Dezember versandt.",
    sourceTitle: "Land · Zielbild und Maßnahmen",
    url: "https://land-mv.de/sites/default/files/2026-10/Zielbild%20Geburtshilfe%20und%20P%C3%A4diatrie%202030.pdf#page=15",
    evidence: "Das Land hat mit dem Zielbild Geburtshilfe und Pädiatrie einen Planungsrahmen. Anklam weist ein konkretes geburtshilfliches Angebot mit Hebammen aus. Die neuen Krankenhausbescheide wurden am 15. Dezember versandt. Offen sind die dauerhaft gesicherten Geburtsstandorte nach der Neuplanung, regionale Fahrzeiten sowie verfügbare Hebammenkapazitäten vor und nach der Geburt.",
    status: "partial",
    reason: "Das Land hat mit dem Zielbild Geburtshilfe und Pädiatrie einen Planungsrahmen. Anklam weist ein konkretes geburtshilfliches Angebot mit Hebammen aus. Die neuen Krankenhausbescheide wurden am 15. Dezember versandt.",
    open: "Die dauerhaft gesicherten Geburtsstandorte nach der Neuplanung, regionale Fahrzeiten sowie verfügbare Hebammenkapazitäten vor und nach der Geburt.",
    relatedSources: [
      ["Klinikum Anklam · Geburtshilfe", "https://www.ameos.de/ameos-hanse-klinikum-anklam/leistungen/medizinische-fachbereiche/geburtshilfe/"],
      ["NDR · Krankenhausbescheide vom Dezember", "https://www.ndr.de/nachrichten/mecklenburg-vorpommern/krankenhausreform-kliniken-in-mv-bekommen-post%2Ckrankenhausreform-170.html"]
    ]
  }],
  "MV26-05-074": [{
    date: "2026-12-15",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "Das Land führt die Familienhebammen als Kernangebot der Frühen Hilfen. Das LAGuS berichtet für 2025 über 30 eingesetzte Familienhebammen und zwölf Familien-Gesundheits- und Kinderkrankenpflegerinnen. Die Fachstelle kündigt eine neue Qualifizierungsrunde ab Oktober 2027 an.",
    sourceTitle: "Land · Frühe Hilfen",
    url: "https://www.land-mv.de/seite/fruehe-hilfen",
    evidence: "Das Land führt die Familienhebammen als Kernangebot der Frühen Hilfen. Das LAGuS berichtet für 2025 über 30 eingesetzte Familienhebammen und zwölf Familien-Gesundheits- und Kinderkrankenpflegerinnen. Die Fachstelle kündigt eine neue Qualifizierungsrunde ab Oktober 2027 an. Offen ist, welche Arbeits-, Vergütungs- oder Qualifizierungsbedingungen verbessert werden und wie sich Einsatz und Reichweite regional verändern.",
    status: "partial",
    reason: "Das Land führt die Familienhebammen als Kernangebot der Frühen Hilfen. Das LAGuS berichtet für 2025 über 30 eingesetzte Familienhebammen und zwölf Familien-Gesundheits- und Kinderkrankenpflegerinnen. Die Fachstelle kündigt eine neue Qualifizierungsrunde ab Oktober 2027 an.",
    open: "Offen ist, welche Arbeits-, Vergütungs- oder Qualifizierungsbedingungen verbessert werden und wie sich Einsatz und Reichweite regional verändern.",
    relatedSources: [
      ["LAGuS · Jahresbericht 2025, PDF-S. 9", "https://karriere-in-mv.de/files/stelle/17641/lagus-jahresbericht-2025.pdf#page=9"],
      ["Landesfachstelle · Neue Qualifizierungsrunde", "https://www.familienhebammen-in-mv.de/"]
    ],
    checklist: [
      { title: "Einsatz von Familienhebammen als Teil der Frühen Hilfen und Zahlen für 2025 belegt", detail: "Das LAGuS weist für 2025 die Zahl der eingesetzten Fachkräfte aus.", source: 1 },
      { title: "Neuer Qualifizierungsdurchgang öffentlich angekündigt", detail: "Die Landesfachstelle kündigt den nächsten Durchgang ab Oktober 2027 an.", source: 2 },
      { title: "Verbesserte Bedingungen, absolvierte Qualifizierungen und Veränderungen der regionalen Versorgung dokumentiert", detail: "Benötigt werden Nachweise zu den Bedingungen, zur tatsächlichen Teilnahme und zur regionalen Reichweite." }
    ]
  }],
  "MV26-05-079": [{
    date: "2026-12-15",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "Das Land übergab im Januar einen ersten Förderbescheid über 30 Millionen Euro. Beide Kliniken planen gemeinsam, und die Ostsee-Zeitung berichtete im Dezember über die laufende Prüfung der Baupläne durch das Land und den auf 2028 verschobenen Baubeginn.",
    sourceTitle: "Universitätsmedizin Rostock · Förderbescheid",
    url: "https://www.med.uni-rostock.de/medien/pressemitteilungen/aktuelles/news/30-millionen-euro-als-startschuss-fuer-das-gemeinsame-eltern-kind-zentrum-rostock",
    evidence: "Das Land übergab im Januar einen ersten Förderbescheid über 30 Millionen Euro. Beide Kliniken planen gemeinsam, und die Ostsee-Zeitung berichtete im Dezember über die laufende Prüfung der Baupläne durch das Land und den auf 2028 verschobenen Baubeginn. Offen sind die Entscheidungen zu beiden Bauplänen, die weitere Finanzierung und nachweisbar gemeinsam betriebene Angebote.",
    status: "partial",
    reason: "Das Land übergab im Januar einen ersten Förderbescheid über 30 Millionen Euro. Beide Kliniken planen gemeinsam, und die Ostsee-Zeitung berichtete im Dezember über die laufende Prüfung der Baupläne durch das Land und den auf 2028 verschobenen Baubeginn.",
    open: "Die Entscheidungen zu beiden Bauplänen, die weitere Finanzierung und nachweisbar gemeinsam betriebene Angebote.",
    relatedSources: [
      ["Universitätsmedizin Rostock · Gemeinsame Projektplanung", "https://www.med.uni-rostock.de/medien/pressemitteilungen/aktuelles/news/informationsabend-zum-eltern-kind-zentrum-rostock-foerdert-austausch-mit-anwohnerinnen-und-anwohnern"],
      ["Ostsee-Zeitung · Planungsstand vom 7. Dezember", "https://www.ostsee-zeitung.de/lokales/rostock/baubeginn-fuer-eltern-kind-zentrum-verschoben-gluehwein-verkaeufer-schaltet-anwalt-ein-grosser-7EUC4BDYIVFCBCMYQO3FI2UXBA.html"]
    ],
    checklist: [
      { title: "Erster Förderbescheid des Landes zugunsten des gemeinsamen Vorhabens dokumentiert", detail: "Im Januar 2026 übergab das Land den ersten Förderbescheid über 30 Millionen Euro.", source: 0 },
      { title: "Laufende Prüfung der Baupläne durch das Land im Dezember berichtet", detail: "Die Ostsee-Zeitung meldete am 7. Dezember, dass das Land die Pläne für beide Standorte prüft.", source: 2 },
      { title: "Entscheidungen und Finanzierung beider Teilprojekte belegt", detail: "Benötigt werden die Entscheidungen zu den Bauplänen sowie gesicherte Mittel für beide Standorte." },
      { title: "Gemeinsame Angebote im Betrieb dokumentiert", detail: "Benötigt werden Nachweise zu gemeinsam betriebenen Versorgungsangeboten." }
    ]
  }],
  "MV26-05-080": [{
    date: "2026-12-15",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "Das Landesfamilienportal weist Beratungsstellen in mehreren Regionen aus. Die Bundesärztekammer veröffentlicht eine freiwillige Anbieterliste. Destatis nennt für MV gerundet 50 Meldestellen in beiden ersten Quartalen 2026. Das zeigt, dass Angebote erfasst werden.",
    sourceTitle: "Familieninfo MV · Beratungsstellen",
    url: "https://www.familieninfo-mv.de/familienleistungenmv/hilfen-fuer-frauen-und-familien/",
    evidence: "Das Landesfamilienportal weist Beratungsstellen in mehreren Regionen aus. Die Bundesärztekammer veröffentlicht eine freiwillige Anbieterliste. Destatis nennt für MV gerundet 50 Meldestellen in beiden ersten Quartalen 2026. Das zeigt, dass Angebote erfasst werden. Offen sind eine vollständige regionale Übersicht über ambulante und stationäre Versorgung, Wege und Terminverfügbarkeit sowie dokumentierte Verbesserungen bei regionalen Lücken.",
    status: "partial",
    reason: "Das Landesfamilienportal weist Beratungsstellen in mehreren Regionen aus. Die Bundesärztekammer veröffentlicht eine freiwillige Anbieterliste. Destatis nennt für MV gerundet 50 Meldestellen in beiden ersten Quartalen 2026. Das zeigt, dass Angebote erfasst werden.",
    open: "Eine vollständige regionale Übersicht über ambulante und stationäre Versorgung, Wege und Terminverfügbarkeit sowie dokumentierte Verbesserungen bei regionalen Lücken.",
    relatedSources: [
      ["Bundesärztekammer · Freiwilliges Verzeichnis", "https://www.bundesaerztekammer.de/themen/aerzte/schwangerschaftsabbruch"],
      ["Destatis · Meldestellen 2026", "https://www.destatis.de/DE/Themen/Gesellschaft-Umwelt/Gesundheit/Schwangerschaftsabbrueche/Tabellen/meldestellen-2026.html"]
    ]
  }],
  "MV26-05-085": [{
    date: "2026-12-15",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "Das Land verknüpft das EU-Schulprogramm mit Ernährungsbildung. Für 2026/27 meldet es Bewerbungen von 155 Schulen mit 22.953 Kindern. Für die Kita-Verpflegung nennt das Land Qualitätsstandards und eine Vernetzungsstelle.",
    sourceTitle: "Land · EU-Schulprogramm und Bewerbungen",
    url: "https://land-mv.de/seite/eu-schulprogramm",
    evidence: "Das Land verknüpft das EU-Schulprogramm mit Ernährungsbildung. Für 2026/27 meldet es Bewerbungen von 155 Schulen mit 22.953 Kindern. Für die Kita-Verpflegung nennt das Land Qualitätsstandards und eine Vernetzungsstelle. Offen sind tatsächliche Teilnahme, durchgeführte Ernährungsangebote und ihre Reichweite in Kitas und Schulen, einschließlich ausgewiesener Präventionsangebote.",
    status: "partial",
    reason: "Das Land verknüpft das EU-Schulprogramm mit Ernährungsbildung. Für 2026/27 meldet es Bewerbungen von 155 Schulen mit 22.953 Kindern. Für die Kita-Verpflegung nennt das Land Qualitätsstandards und eine Vernetzungsstelle.",
    open: "Tatsächliche Teilnahme, durchgeführte Ernährungsangebote und ihre Reichweite in Kitas und Schulen, einschließlich ausgewiesener Präventionsangebote.",
    relatedSources: [
      ["Land · Kita-Verpflegung", "https://land-mv.de/seite/verpflegung"],
      ["Land · Ganztagshandreichung, PDF-S. 25", "https://land-mv.de/sites/default/files/2026-09/1%29%20NEU%21%20Handreichung%20Umsetzung%20Rechtsanspruch%20Ganztagsf%C3%B6rderung_b.pdf#page=25"]
    ]
  }],
  "MV26-05-090": [{
    date: "2026-12-15",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "Die Landesfachstelle KipsFam dokumentiert das seit Juli laufende Präventionsprojekt Familie Löwenmut MV und eine erstmals angebotene Qualifizierung zum Mit-Eltern-Ansatz. Der Landkreis Vorpommern-Greifswald weist ein regionales Fortbildungsangebot aus.",
    sourceTitle: "Landesfachstelle · Projekt und Vernetzung",
    url: "https://blickauf-kipsfam.de/newsletter/blickpost-oktober-2026",
    evidence: "Die Landesfachstelle KipsFam dokumentiert das seit Juli laufende Präventionsprojekt Familie Löwenmut MV und eine erstmals angebotene Qualifizierung zum Mit-Eltern-Ansatz. Der Landkreis Vorpommern-Greifswald weist ein regionales Fortbildungsangebot aus. Offen sind Zahlen zu erreichten Familien, Abdeckung im ländlichen Raum und Nachweise über dauerhaft finanzierte direkte Hilfen.",
    status: "partial",
    reason: "Die Landesfachstelle KipsFam dokumentiert das seit Juli laufende Präventionsprojekt Familie Löwenmut MV und eine erstmals angebotene Qualifizierung zum Mit-Eltern-Ansatz. Der Landkreis Vorpommern-Greifswald weist ein regionales Fortbildungsangebot aus.",
    open: "Zahlen zu erreichten Familien, Abdeckung im ländlichen Raum und Nachweise über dauerhaft finanzierte direkte Hilfen.",
    relatedSources: [
      ["Landesfachstelle · Qualifizierung vom Oktober", "https://blickauf-kipsfam.de/mit-eltern-qualifizierung-mv"],
      ["Landkreis · Regionale Fortbildung", "https://www.kreis-vg.de/B%C3%BCrgerservice/Dienstleistungen/Suchtpr%C3%A4vention.php?FID=3079.1783.1&ModID=10"]
    ]
  }],
  "MV26-05-091-B": [{
    date: "2026-12-15",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "Die Fachstelle beschreibt Aufgaben und die frühere Modellphase, in der auch Hilfesysteme evaluiert wurden. Die neue Förderperiode begann 2026.",
    sourceTitle: "KipsFam · Fachstelle und Vorgängerprojekt",
    url: "https://blickauf-kipsfam.de/faq-kipsfam",
    evidence: "Die Fachstelle beschreibt Aufgaben und die frühere Modellphase, in der auch Hilfesysteme evaluiert wurden. Die neue Förderperiode begann 2026. Eine Beauftragung oder Durchführung der zugesagten Evaluation der seit 2023 bestehenden Landesfachstelle war öffentlich nicht auffindbar. Offen sind Auftrag, Fragestellung, Durchführung und veröffentlichte Ergebnisse zur Arbeit der Fachstelle.",
    status: "noEvidence",
    reason: "Die Fachstelle beschreibt Aufgaben und die frühere Modellphase, in der auch Hilfesysteme evaluiert wurden. Die neue Förderperiode begann 2026.",
    open: "Eine Beauftragung oder Durchführung der zugesagten Evaluation der seit 2023 bestehenden Landesfachstelle war öffentlich nicht auffindbar. Offen sind Auftrag, Fragestellung, Durchführung und veröffentlichte Ergebnisse zur Arbeit der Fachstelle.",
    relatedSources: [
      ["KipsFam · Beginn der neuen Förderperiode", "https://blickauf-kipsfam.de/media/407/download?inline=#page=1"]
    ]
  }],
  "MV26-05-093": [{
    date: "2026-12-15",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "Das Land unterstützt mit der Landeskoordinierungsstelle und neu ausgebildeten Präventionskräften Angebote an Schulen. In Schwerin arbeiten Gesundheitsamt, Schulen, Polizei und ein Jugendhilfeträger nachweislich zusammen.",
    sourceTitle: "Land · Landesstrategie und Präventionskräfte",
    url: "https://www.land-mv.de/thema/gesundheitsfoerderung-und-sucht-praevention",
    evidence: "Das Land unterstützt mit der Landeskoordinierungsstelle und neu ausgebildeten Präventionskräften Angebote an Schulen. In Schwerin arbeiten Gesundheitsamt, Schulen, Polizei und ein Jugendhilfeträger nachweislich zusammen. Offen sind die regelmäßige Beteiligung der Beratungsstellen und vergleichbare Nachweise zur Reichweite solcher Kooperationen in weiteren Regionen.",
    status: "partial",
    reason: "Das Land unterstützt mit der Landeskoordinierungsstelle und neu ausgebildeten Präventionskräften Angebote an Schulen. In Schwerin arbeiten Gesundheitsamt, Schulen, Polizei und ein Jugendhilfeträger nachweislich zusammen.",
    open: "Die regelmäßige Beteiligung der Beratungsstellen und vergleichbare Nachweise zur Reichweite solcher Kooperationen in weiteren Regionen.",
    relatedSources: [
      ["NDR · Kooperation in Schwerin", "https://www.tagesschau.de/inland/regional/mecklenburgvorpommern/drogen-medien-spiele-schwerin-verstaerkt-suchtpraevention-an-schulen%2Cmvregioschwerin-5990.html"]
    ]
  }],
  "MV26-05-094": [{
    date: "2026-12-15",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "Die SPD-Landtagsfraktion wandte sich am 13. Oktober öffentlich an den Sucht- und Drogenbeauftragten des Bundes und verlangte eine Aktualisierung der nationalen Strategie mit Schwerpunkt Jugendschutz. MV hatte zuvor mit Bayern einen Bundesratsantrag zum Schutz Jugendlicher vor Alkohol unterstützt.",
    sourceTitle: "SPD-Landtagsfraktion · Forderung vom 13. Oktober",
    url: "https://www.spd-fraktion-mv.de/aktuelles/pressemitteilungen/neue-nikotinprodukte-im-trend-spd-fraktion-mv-fordert-von-bundesregierung-neue-strategie-zur-drogen-und-suchtpolitik",
    evidence: "Die SPD-Landtagsfraktion wandte sich am 13. Oktober öffentlich an den Sucht- und Drogenbeauftragten des Bundes und verlangte eine Aktualisierung der nationalen Strategie mit Schwerpunkt Jugendschutz. MV hatte zuvor mit Bayern einen Bundesratsantrag zum Schutz Jugendlicher vor Alkohol unterstützt. Offen ist ein aktueller, gemeinsam getragener Vorstoß der neuen Koalition oder der Landesregierung, der auch Behandlung, Schadensminderung und Ausstiegshilfen abdeckt.",
    status: "partial",
    reason: "Die SPD-Landtagsfraktion wandte sich am 13. Oktober öffentlich an den Sucht- und Drogenbeauftragten des Bundes und verlangte eine Aktualisierung der nationalen Strategie mit Schwerpunkt Jugendschutz. MV hatte zuvor mit Bayern einen Bundesratsantrag zum Schutz Jugendlicher vor Alkohol unterstützt.",
    open: "Ein aktueller, gemeinsam getragener Vorstoß der neuen Koalition oder der Landesregierung, der auch Behandlung, Schadensminderung und Ausstiegshilfen abdeckt.",
    relatedSources: [
      ["Bundesrat · Länderantrag 325/1/25", "https://dserver.bundestag.de/brd/2025/0325-1-25.pdf#page=1"]
    ]
  }],
  "MV26-05-102-A": [{
    date: "2026-12-15",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "Land und Kommunen haben im November die Finanzierung wichtiger Personalmaßnahmen für 2027 abgesichert. Das LAGuS veröffentlicht regelmäßig Meldeberichte, und das Gesundheitsamt Vorpommern-Greifswald leitete im November eine Infektionsschutzübung.",
    sourceTitle: "Land · Finanzierung bis Ende 2027",
    url: "https://land-mv.de/aktuelles/presse/pressemitteilung/land-und-kommunen-sichern-zukunft-der-gesundheitsaemter",
    evidence: "Land und Kommunen haben im November die Finanzierung wichtiger Personalmaßnahmen für 2027 abgesichert. Das LAGuS veröffentlicht regelmäßig Meldeberichte, und das Gesundheitsamt Vorpommern-Greifswald leitete im November eine Infektionsschutzübung. Offen sind die Entwicklung der besetzten Stellen und Kapazitäten in Prävention und Berichterstattung je Region sowie Abschluss und Auswertung weiterer Übungen.",
    status: "partial",
    reason: "Land und Kommunen haben im November die Finanzierung wichtiger Personalmaßnahmen für 2027 abgesichert. Das LAGuS veröffentlicht regelmäßig Meldeberichte, und das Gesundheitsamt Vorpommern-Greifswald leitete im November eine Infektionsschutzübung.",
    open: "Die Entwicklung der besetzten Stellen und Kapazitäten in Prävention und Berichterstattung je Region sowie Abschluss und Auswertung weiterer Übungen.",
    relatedSources: [
      ["LAGuS · Meldeberichte", "https://www.lagus.mv-regierung.de/Gesundheit/InfektionsschutzPraevention/Meldedaten"],
      ["Kreis · Infektionsschutzübung", "https://www.kreis-vg.de/Landkreis/PM-Archiv/Verdacht-auf-hochgef%C3%A4hrliche-Infektion-Notfall%C3%BCbung-in-Greifswald.php?FID=3079.47552.1&ModID=255"]
    ],
    checklist: [
      { title: "Finanzierung wichtiger Personalmaßnahmen bis Ende 2027 abgesichert", detail: "Land und Kommunen haben im November die Finanzierung wichtiger Personalmaßnahmen für 2027 abgesichert.", source: 0 },
      { title: "Laufende Meldeberichte dokumentiert", detail: "Das LAGuS veröffentlicht regelmäßig Berichte zu meldepflichtigen Infektionskrankheiten.", source: 1 },
      { title: "Krisentest unter Leitung eines Gesundheitsamts dokumentiert", detail: "Das Gesundheitsamt Vorpommern-Greifswald leitete im November eine Infektionsschutzübung.", source: 2 },
      { title: "Besetzte Stellen, Angebotsreichweite und Übungsergebnisse im regionalen Vergleich belegt", detail: "Benötigt werden vergleichbare Daten der Regionen zu Personal, Präventionsangeboten und Übungsergebnissen." }
    ]
  }],
  "MV26-05-102-B": [{
    date: "2026-12-15",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "Das Land änderte im April 2026 einzelne Vorschriften des ÖGD-Gesetzes, unter anderem zu Untersuchungen und Datenverarbeitung.",
    sourceTitle: "Landtag · Frühere öffentliche Anhörung",
    url: "https://www.landtag-mv.de/plenum-und-ausschuesse/staendige-ausschuesse/sozialausschuss/anhoerungen",
    evidence: "Das Land änderte im April 2026 einzelne Vorschriften des ÖGD-Gesetzes, unter anderem zu Untersuchungen und Datenverarbeitung. Seit der neuen Zusage wurde in den geprüften Unterlagen kein eigenständiger Prüfauftrag zur weiteren Novelle gefunden. Offen sind der Gegenstand einer solchen Prüfung, die Beteiligung von Gesundheitsämtern und Kommunen sowie das dokumentierte Ergebnis.",
    status: "noEvidence",
    reason: "Das Land änderte im April 2026 einzelne Vorschriften des ÖGD-Gesetzes, unter anderem zu Untersuchungen und Datenverarbeitung.",
    open: "Seit der neuen Zusage wurde in den geprüften Unterlagen kein eigenständiger Prüfauftrag zur weiteren Novelle gefunden. Offen sind der Gegenstand einer solchen Prüfung, die Beteiligung von Gesundheitsämtern und Kommunen sowie das dokumentierte Ergebnis.",
    relatedSources: [
      ["Änderungsgesetz vom 7. April · Art. 3", "https://www.umwelt-online.de/regelwerk/gefstoff/gen_tech/mv/z26_0305.htm"]
    ]
  }],
  "MV26-05-104": [{
    date: "2026-12-15",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "Die Gesundheitsministerkonferenz forderte im Juni einstimmig ein langfristiges Bundesprogramm zur Digitalisierung des Öffentlichen Gesundheitsdienstes. Der November-Beschluss zur Finanzierung wichtiger Personalmaßnahmen in MV stützt sich auf Land und Kommunen.",
    sourceTitle: "Gesundheitsministerkonferenz · TOP 13.1",
    url: "https://www.gmkonline.de/beschluesse.html?id=1875&jahr=2026",
    evidence: "Die Gesundheitsministerkonferenz forderte im Juni einstimmig ein langfristiges Bundesprogramm zur Digitalisierung des Öffentlichen Gesundheitsdienstes. Der November-Beschluss zur Finanzierung wichtiger Personalmaßnahmen in MV stützt sich auf Land und Kommunen. Offen ist ein dokumentierter Vorstoß von MV für eine auskömmliche Bundesfinanzierung konkret vom Bund übertragener Aufgaben, etwa für den Aufwand aus dem Masernschutzgesetz.",
    status: "partial",
    reason: "Die Gesundheitsministerkonferenz forderte im Juni einstimmig ein langfristiges Bundesprogramm zur Digitalisierung des Öffentlichen Gesundheitsdienstes. Der November-Beschluss zur Finanzierung wichtiger Personalmaßnahmen in MV stützt sich auf Land und Kommunen.",
    open: "Ein dokumentierter Vorstoß von MV für eine auskömmliche Bundesfinanzierung konkret vom Bund übertragener Aufgaben, etwa für den Aufwand aus dem Masernschutzgesetz.",
    relatedSources: [
      ["Land · Finanzierung für 2027", "https://land-mv.de/aktuelles/presse/pressemitteilung/land-und-kommunen-sichern-zukunft-der-gesundheitsaemter"],
      ["Bund · Aufgaben aus dem Masernschutzgesetz", "https://www.bundesgesundheitsministerium.de/impfpflicht/faq-masernschutzgesetz"]
    ]
  }],
  "MV26-05-106": [{
    date: "2026-12-15",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "MV hat die einstimmige Forderung der Arbeits- und Sozialministerkonferenz nach einer einheitlichen Hitzeaktionsplanung und verstetigter Bund-Länder-Zusammenarbeit 2020 mitgetragen. Das Land hat einen eigenen gesundheitsbezogenen Hitzeschutzplan. Der Bund kündigte 2026 eine Bestandsaufnahme mit den Ländern an.",
    sourceTitle: "Arbeits- und Sozialministerkonferenz · TOP 5.2, PDF-S. 27",
    url: "https://www.hamburg.de/resource/blob/30584/edf7b6747997ee137c57c82b57cd3cae/ergebnisprotokoll-asmk-97-2020-data.pdf#page=27",
    evidence: "MV hat die einstimmige Forderung der Arbeits- und Sozialministerkonferenz nach einer einheitlichen Hitzeaktionsplanung und verstetigter Bund-Länder-Zusammenarbeit 2020 mitgetragen. Das Land hat einen eigenen gesundheitsbezogenen Hitzeschutzplan. Der Bund kündigte 2026 eine Bestandsaufnahme mit den Ländern an. Offen ist ein aktueller, öffentlich dokumentierter Beitrag von MV zur gemeinsamen Umsetzung, etwa mit Vorschlägen für konkrete Zuständigkeiten und Maßnahmen.",
    status: "partial",
    reason: "MV hat die einstimmige Forderung der Arbeits- und Sozialministerkonferenz nach einer einheitlichen Hitzeaktionsplanung und verstetigter Bund-Länder-Zusammenarbeit 2020 mitgetragen. Das Land hat einen eigenen gesundheitsbezogenen Hitzeschutzplan. Der Bund kündigte 2026 eine Bestandsaufnahme mit den Ländern an.",
    open: "Ein aktueller, öffentlich dokumentierter Beitrag von MV zur gemeinsamen Umsetzung, etwa mit Vorschlägen für konkrete Zuständigkeiten und Maßnahmen.",
    relatedSources: [
      ["Land · Hitzeschutzplan", "https://land-mv.de/seite/hitzeschutz"],
      ["Bundestag · Antwort zur Bund-Länder-Koordination", "https://dserver.bundestag.de/btd/21/086/2108645.pdf#page=12"]
    ]
  }],
  "MV26-05-108": [{
    date: "2026-12-15",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "Das Landeskrankenhausgesetz verlangt abgestimmte und erprobte Alarmpläne. In Rostock übten Klinik und Rettungsorganisationen im Oktober den Umgang mit einem Massenanfall von Verletzten. In Greifswald leitete das Gesundheitsamt im November eine Infektionsschutzübung. Das Land zeichnete zudem ein Stralsunder Pflegeprojekt zur Krisenvorsorge aus.",
    sourceTitle: "Landeskrankenhausgesetz · Alarmplanung und Übungen",
    url: "https://www.unimedizin-greifswald.de/ethik/fileadmin/user_upload/gesetze/LKHG_MV_2025_aktuell.pdf#page=38",
    evidence: "Das Landeskrankenhausgesetz verlangt abgestimmte und erprobte Alarmpläne. In Rostock übten Klinik und Rettungsorganisationen im Oktober den Umgang mit einem Massenanfall von Verletzten. In Greifswald leitete das Gesundheitsamt im November eine Infektionsschutzübung. Das Land zeichnete zudem ein Stralsunder Pflegeprojekt zur Krisenvorsorge aus. Offen sind gemeinsame Übungs- und Auswertungsberichte unter Beteiligung von Pflegeeinrichtungen und Gesundheitsbehörden sowie Nachweise über Vorbereitungen in weiteren Regionen.",
    status: "partial",
    reason: "Das Landeskrankenhausgesetz verlangt abgestimmte und erprobte Alarmpläne. In Rostock übten Klinik und Rettungsorganisationen im Oktober den Umgang mit einem Massenanfall von Verletzten. In Greifswald leitete das Gesundheitsamt im November eine Infektionsschutzübung. Das Land zeichnete zudem ein Stralsunder Pflegeprojekt zur Krisenvorsorge aus.",
    open: "Gemeinsame Übungs- und Auswertungsberichte unter Beteiligung von Pflegeeinrichtungen und Gesundheitsbehörden sowie Nachweise über Vorbereitungen in weiteren Regionen.",
    relatedSources: [
      ["Universitätsmedizin Rostock · Übung im Oktober", "https://www.med.uni-rostock.de/medien/pressemitteilungen/aktuelles/news/zur-uebung-drohnenabsturz-fordert-versorgung-von-70-verletzten-in-rostock"],
      ["Kreis · Gesundheitsamt bei Übung im November", "https://www.kreis-vg.de/Landkreis/PM-Archiv/Verdacht-auf-hochgef%C3%A4hrliche-Infektion-Notfall%C3%BCbung-in-Greifswald.php?FID=3079.47552.1&ModID=255"],
      ["Land · Altenpflegepreis und Krisenvorsorge", "https://land-mv.de/thema/pflege-und-unterstuetzung"]
    ],
    checklist: [
      { title: "Abgestimmte Krankenhaus-Alarmpläne und regelmäßige Übungen gesetzlich vorgesehen", detail: "Das Landeskrankenhausgesetz verlangt erprobte Alarm- und Einsatzpläne.", source: 0 },
      { title: "Durchgeführte Übungen unter Beteiligung von Klinik oder Gesundheitsamt dokumentiert", detail: "Die Universitätsmedizin Rostock dokumentiert die Übung im Oktober 2026.", source: 1 },
      { title: "Gemeinsame Vorsorge und erprobte Abläufe einschließlich Pflegeeinrichtungen dokumentiert", detail: "Benötigt werden Nachweise über Übungen, in die auch Pflegeeinrichtungen eingebunden sind." },
      { title: "Auswertungen und daraus umgesetzte Verbesserungen veröffentlicht", detail: "Benötigt werden Ergebnisse und Nachweise über die Umsetzung der daraus abgeleiteten Maßnahmen." }
    ]
  }],
  "MV26-05-114": [{
    date: "2026-12-15",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "Der Landtag setzte die Kommission am 20. Oktober ein. Ihr Auftrag nennt das Krisenmanagement seit 2020 und die daraus abgeleiteten Vorsorgemaßnahmen ausdrücklich. Die Wahl des Vorsitzes stand zum Prüfdatum für den 17. Dezember auf der Tagesordnung.",
    sourceTitle: "Landtag · Einsetzungsbeschluss, PDF-S. 33",
    url: "https://www.dokumentation.landtag-mv.de/parldok/dokument/72331#page=33",
    evidence: "Der Landtag setzte die Kommission am 20. Oktober ein. Ihr Auftrag nennt das Krisenmanagement seit 2020 und die daraus abgeleiteten Vorsorgemaßnahmen ausdrücklich. Die Wahl des Vorsitzes stand zum Prüfdatum für den 17. Dezember auf der Tagesordnung. Offen sind Arbeitsprogramm, ausgewählte Pandemiephasen, Anhörungen und veröffentlichte Ergebnisse zu den untersuchten Vorsorgemaßnahmen.",
    status: "active",
    reason: "Der Landtag setzte die Kommission am 20. Oktober ein. Ihr Auftrag nennt das Krisenmanagement seit 2020 und die daraus abgeleiteten Vorsorgemaßnahmen ausdrücklich. Die Wahl des Vorsitzes stand zum Prüfdatum für den 17. Dezember auf der Tagesordnung.",
    open: "Arbeitsprogramm, ausgewählte Pandemiephasen, Anhörungen und veröffentlichte Ergebnisse zu den untersuchten Vorsorgemaßnahmen.",
    relatedSources: [
      ["Landtag · Prüfauftrag, PDF-S. 5–6", "https://www.dokumentation.landtag-mv.de/parldok/dokument/72320#page=5"],
      ["Landtag · Tagesordnung vom 17. Dezember", "https://www.landtag-mv.de/fileadmin/1.Abteilung_P/PD1_Parlamentssekretariat_Aeltestenrat/Tagesordnungen_9._WP/TO-3-4-Sitzung.pdf#page=4"]
    ],
    checklist: [
      { title: "Landtag hat die Kommission eingesetzt", detail: "Der Landtag beschloss am 20. Oktober die Einsetzung der Kommission.", source: 0 },
      { title: "Krisenmanagement seit 2020 ausdrücklich in den Auftrag aufgenommen", detail: "Der Einsetzungsauftrag nennt als Fallbeispiel das Corona-Krisenmanagement und die daraus folgenden Vorsorgemaßnahmen.", source: 1 },
      { title: "Arbeitsprogramm mit Fallauswahl, Versorgungsbereichen und Anhörungen beschlossen", detail: "Benötigt wird ein beschlossenes Arbeitsprogramm, das die Untersuchung konkretisiert." },
      { title: "Untersuchung und Befunde zu inzwischen umgesetzten Vorsorgemaßnahmen veröffentlicht", detail: "Offen sind die veröffentlichten Befunde zu Krisenmanagement und Vorsorge." }
    ]
  }],
  "MV26-05-115": [{
    date: "2026-12-15",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "Beide Universitätsmedizinen dokumentieren spezialisierte Anlaufstellen. Rostock hat seine Sprechstunde schrittweise ausgebaut. Greifswald beschreibt im CLOCC fachübergreifende Versorgung. Diese Angebote und die Bundesförderung für COVICare bilden den bisherigen Stand.",
    sourceTitle: "Rostock · Spezialsprechstunde",
    url: "https://tropen.med.uni-rostock.de/patienten-besucher/sprechstunden/spezialsprechstunde-long-covid-fuer-erwachsene",
    evidence: "Beide Universitätsmedizinen dokumentieren spezialisierte Anlaufstellen. Rostock hat seine Sprechstunde schrittweise ausgebaut. Greifswald beschreibt im CLOCC fachübergreifende Versorgung. Diese Angebote und die Bundesförderung für COVICare bilden den bisherigen Stand. Offen sind vergleichbare Kapazitäts-, Wartezeit- und Nutzungsdaten nach Region und Patientengruppe, insbesondere für schwer Erkrankte und Personen, die ihre Wohnung kaum oder gar nicht verlassen können.",
    status: "partial",
    reason: "Beide Universitätsmedizinen dokumentieren spezialisierte Anlaufstellen. Rostock hat seine Sprechstunde schrittweise ausgebaut. Greifswald beschreibt im CLOCC fachübergreifende Versorgung. Diese Angebote und die Bundesförderung für COVICare bilden den bisherigen Stand.",
    open: "Vergleichbare Kapazitäts-, Wartezeit- und Nutzungsdaten nach Region und Patientengruppe, insbesondere für schwer Erkrankte und Personen, die ihre Wohnung kaum oder gar nicht verlassen können.",
    relatedSources: [
      ["Greifswald · CLOCC", "https://www2.unimedizin-greifswald.de/physmed/struktur/comprehensive-long-covid-center-clocc/"],
      ["Bund · COVICare M-V", "https://www.bundesgesundheitsministerium.de/ministerium/ressortforschung/suche-projektsteckbriefe/handlungsfelder/forschungsschwerpunkte/strukturelle-staerkung-oegd/covicare-m-v"]
    ]
  }],
  "MV26-05-117": [{
    date: "2026-12-15",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "Greifswald nennt beide Universitätsmedizinen als Standorte der Long-COVID-Versorgung. COVICare beschreibt den strukturierten Austausch zwischen Rostock und Hausarztpraxen. Beim Fachtag im März wirkten Vertreterinnen und Vertreter der Versorgung und die Betroffeneninitiative NichtGenesen mit.",
    sourceTitle: "Greifswald · Versorgungsstruktur",
    url: "https://www2.unimedizin-greifswald.de/physmed/struktur/comprehensive-long-covid-center-clocc/",
    evidence: "Greifswald nennt beide Universitätsmedizinen als Standorte der Long-COVID-Versorgung. COVICare beschreibt den strukturierten Austausch zwischen Rostock und Hausarztpraxen. Beim Fachtag im März wirkten Vertreterinnen und Vertreter der Versorgung und die Betroffeneninitiative NichtGenesen mit. Offen sind eine verbindliche standort- und sektorenübergreifende Vereinbarung mit geregelter Beteiligung der Betroffenen und Nachweise über regelmäßig genutzte gemeinsame Abläufe.",
    status: "partial",
    reason: "Greifswald nennt beide Universitätsmedizinen als Standorte der Long-COVID-Versorgung. COVICare beschreibt den strukturierten Austausch zwischen Rostock und Hausarztpraxen. Beim Fachtag im März wirkten Vertreterinnen und Vertreter der Versorgung und die Betroffeneninitiative NichtGenesen mit.",
    open: "Eine verbindliche standort- und sektorenübergreifende Vereinbarung mit geregelter Beteiligung der Betroffenen und Nachweise über regelmäßig genutzte gemeinsame Abläufe.",
    relatedSources: [
      ["Rostock · Projekt COVICare", "https://allgemeinmedizin.med.uni-rostock.de/forschung/forschungsprojekte/aktuelle-projekte"],
      ["KVMV · Fachtagsprogramm", "https://www.kvmv.de/export/sites/default/.galleries/downloadgalerie_kvmv/mitglieder/termine_pdfs/Fachtag_Long-Covid_25-03-2026_Einladung_06032026.pdf#page=2"]
    ]
  }],
  "MV26-05-118-A": [{
    date: "2026-12-15",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "Der Rostocker Patientenbeirat COVICare bringt seit 2025 die Perspektiven von Betroffenen in Forschung und Versorgung ein. Greifswald stellt Hinweise zu den beiden Standorten bereit. Der Gemeinsame Bundesausschuss beschreibt den bundesweiten Versorgungsweg.",
    sourceTitle: "Rostock · Patientenbeirat",
    url: "https://allgemeinmedizin.med.uni-rostock.de/forschung/part-beirat-covicare",
    evidence: "Der Rostocker Patientenbeirat COVICare bringt seit 2025 die Perspektiven von Betroffenen in Forschung und Versorgung ein. Greifswald stellt Hinweise zu den beiden Standorten bereit. Der Gemeinsame Bundesausschuss beschreibt den bundesweiten Versorgungsweg. Offen sind in MV gemeinsam mit Patientenorganisationen abgestimmte regionale Informations- und Überweisungswege sowie Angaben dazu, wie viele Menschen sie nutzen.",
    status: "partial",
    reason: "Der Rostocker Patientenbeirat COVICare bringt seit 2025 die Perspektiven von Betroffenen in Forschung und Versorgung ein. Greifswald stellt Hinweise zu den beiden Standorten bereit. Der Gemeinsame Bundesausschuss beschreibt den bundesweiten Versorgungsweg.",
    open: "In MV gemeinsam mit Patientenorganisationen abgestimmte regionale Informations- und Überweisungswege sowie Angaben dazu, wie viele Menschen sie nutzen.",
    relatedSources: [
      ["Greifswald · Versorgungsinformationen", "https://www2.unimedizin-greifswald.de/physmed/struktur/comprehensive-long-covid-center-clocc/"],
      ["G-BA · Richtlinie und Versorgungsweg", "https://www.g-ba.de/themen/long-covid/"]
    ]
  }],
  "MV26-05-118-B": [{
    date: "2026-12-15",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "Das Rostocker Modellprojekt COVICare prüft fachübergreifende Betreuung und erprobt Telekonsultationen mit Beteiligung von Hausarztpraxen. Damit sind zwei Teile als laufendes Modell belegt.",
    sourceTitle: "Bund · Projektauftrag COVICare",
    url: "https://www.bundesgesundheitsministerium.de/ministerium/ressortforschung/suche-projektsteckbriefe/handlungsfelder/forschungsschwerpunkte/strukturelle-staerkung-oegd/covicare-m-v",
    evidence: "Das Rostocker Modellprojekt COVICare prüft fachübergreifende Betreuung und erprobt Telekonsultationen mit Beteiligung von Hausarztpraxen. Damit sind zwei Teile als laufendes Modell belegt. Offen sind eine dokumentierte Prüfung aufsuchender Versorgung in MV für Menschen, die ihre Wohnung kaum oder gar nicht verlassen können, sowie Ergebnisse zu Zugang, Umsetzbarkeit und Finanzierung der verschiedenen Angebotsformen.",
    status: "active",
    reason: "Das Rostocker Modellprojekt COVICare prüft fachübergreifende Betreuung und erprobt Telekonsultationen mit Beteiligung von Hausarztpraxen. Damit sind zwei Teile als laufendes Modell belegt.",
    open: "Eine dokumentierte Prüfung aufsuchender Versorgung in MV für Menschen, die ihre Wohnung kaum oder gar nicht verlassen können, sowie Ergebnisse zu Zugang, Umsetzbarkeit und Finanzierung der verschiedenen Angebotsformen.",
    relatedSources: [
      ["Rostock · Ablauf der Telekonsultation", "https://allgemeinmedizin.med.uni-rostock.de/forschung/forschungsprojekte/aktuelle-projekte"]
    ],
    checklist: [
      { title: "Fachübergreifende Versorgung und Telekonsultation werden im Rostocker Modellprojekt untersucht", detail: "COVICare untersucht die Zusammenarbeit von Fachrichtungen und den Einsatz von Telekonsultationen mit Hausarztpraxen.", source: 1 },
      { title: "Prüfung aufsuchender Angebote in MV für besonders schwer und zu Hause erkrankte Menschen dokumentiert", detail: "Benötigt wird eine dokumentierte Prüfung von Hilfen, die besonders schwer Erkrankte zu Hause erreichen." },
      { title: "Ergebnisse zu Zugang, Finanzierung und gesundheitlicher Versorgung veröffentlicht", detail: "Offen ist die Auswertung der untersuchten Angebotsformen." }
    ]
  }],
  "MV26-05-120": [{
    date: "2026-12-15",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "Die Gesundheitsministerkonferenz forderte bereits 2023 einstimmig, den Aufbau eines bundesweiten Versorgungsnetzes voranzutreiben. 2026 bat eine Mehrheit der Länder den Bund um weitere Schritte für Schwersterkrankte. Wie MV 2026 einzeln votierte, geht aus diesem Beschluss nicht hervor. Die Bundesforschungsallianz und Förderprogramme sind dokumentiert.",
    sourceTitle: "Gesundheitsministerkonferenz · Beschluss 2023, PDF-S. 26",
    url: "https://www.gmkonline.de/documents/96-gmk_ergebnisprotokoll_oeffentlich.pdf#page=26",
    evidence: "Die Gesundheitsministerkonferenz forderte bereits 2023 einstimmig, den Aufbau eines bundesweiten Versorgungsnetzes voranzutreiben. 2026 bat eine Mehrheit der Länder den Bund um weitere Schritte für Schwersterkrankte. Wie MV 2026 einzeln votierte, geht aus diesem Beschluss nicht hervor. Die Bundesforschungsallianz und Förderprogramme sind dokumentiert. Offen ist ein eigener, aktueller Landesbeitrag, der Forschung, Versorgung und sozialrechtliche Anerkennung gegenüber den zuständigen Bundesstellen abdeckt.",
    status: "partial",
    reason: "Die Gesundheitsministerkonferenz forderte bereits 2023 einstimmig, den Aufbau eines bundesweiten Versorgungsnetzes voranzutreiben. 2026 bat eine Mehrheit der Länder den Bund um weitere Schritte für Schwersterkrankte. Wie MV 2026 einzeln votierte, geht aus diesem Beschluss nicht hervor. Die Bundesforschungsallianz und Förderprogramme sind dokumentiert.",
    open: "Ein eigener, aktueller Landesbeitrag, der Forschung, Versorgung und sozialrechtliche Anerkennung gegenüber den zuständigen Bundesstellen abdeckt.",
    relatedSources: [
      ["Gesundheitsministerkonferenz · TOP 16.2 im Juni 2026", "https://www.gmkonline.de/beschluesse.html?id=1892&jahr=2026"],
      ["Bund · Forschungsallianz", "https://www.bundesgesundheitsministerium.de/ministerium/meldungen/allianz-postinfektioese-erkrankungen-long-covid-und-mecfs"]
    ]
  }],
  "MV26-05-121": [{
    date: "2026-12-15",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "Das geltende Bundesrecht nennt CFS in Teil B Nr. 18.4 und sieht eine Bewertung der funktionellen Auswirkungen im Einzelfall vor. In den geprüften Unterlagen war kein Auftrag des Landes zur zugesagten Prüfung einer eigenen Bundesratsinitiative auffindbar.",
    sourceTitle: "Bund · Anlage zur Versorgungsmedizin-Verordnung, Nr. 18.4",
    url: "https://www.gesetze-im-internet.de/versmedv/VersMedV.pdf#page=75",
    evidence: "Das geltende Bundesrecht nennt CFS in Teil B Nr. 18.4 und sieht eine Bewertung der funktionellen Auswirkungen im Einzelfall vor. In den geprüften Unterlagen war kein Auftrag des Landes zur zugesagten Prüfung einer eigenen Bundesratsinitiative auffindbar. Offen sind der Prüfauftrag, die Beteiligung medizinischer Fachleute und Patientenorganisationen, Vorschläge zur Berücksichtigung von Belastungsverschlechterung und Schweregraden sowie das dokumentierte Ergebnis.",
    status: "noEvidence",
    reason: "Das geltende Bundesrecht nennt CFS in Teil B Nr. 18.4 und sieht eine Bewertung der funktionellen Auswirkungen im Einzelfall vor. In den geprüften Unterlagen war kein Auftrag des Landes zur zugesagten Prüfung einer eigenen Bundesratsinitiative auffindbar.",
    open: "Der Prüfauftrag, die Beteiligung medizinischer Fachleute und Patientenorganisationen, Vorschläge zur Berücksichtigung von Belastungsverschlechterung und Schweregraden sowie das dokumentierte Ergebnis.",
    relatedSources: [
      ["Land · Verzeichnis der Bundesratsinitiativen", "https://land-mv.de/seite/antraege-und-laenderinitiativen-mv-im-bundesrat"]
    ]
  }],
  "MV26-06-015": [{
    date: "2026-12-15",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "Das Haushaltsbegleitgesetz sieht gemeinsame, zeitlich gestraffte Verhandlungen von Leistungsträgern und zentraler Stelle sowie regelmäßigen fachlichen Austausch vor. Das verändert konkrete Abläufe in der Sozial- und Eingliederungshilfe.",
    sourceTitle: "Land · Haushaltsplan mit Haushaltsbegleitgesetz, PDF-S. 60",
    url: "https://land-mv.de/sites/default/files/2026-09/Haushaltsplan%202026%202027.pdf#page=60",
    evidence: "Das Haushaltsbegleitgesetz sieht gemeinsame, zeitlich gestraffte Verhandlungen von Leistungsträgern und zentraler Stelle sowie regelmäßigen fachlichen Austausch vor. Das verändert konkrete Abläufe in der Sozial- und Eingliederungshilfe. Offen sind Vergleichsdaten zu Verfahrensdauer, Aufwand und Kosten sowie die Wirkung für Leistungsberechtigte.",
    status: "partial",
    reason: "Das Haushaltsbegleitgesetz sieht gemeinsame, zeitlich gestraffte Verhandlungen von Leistungsträgern und zentraler Stelle sowie regelmäßigen fachlichen Austausch vor. Das verändert konkrete Abläufe in der Sozial- und Eingliederungshilfe.",
    open: "Vergleichsdaten zu Verfahrensdauer, Aufwand und Kosten sowie die Wirkung für Leistungsberechtigte.",
    relatedSources: [
      ["Landtag · Gesetzgebung, PDF-S. 10", "https://www.dokumentation.landtag-mv.de/parldok/dokument/66115/haushaltsbegleitgesetz_2026_2027.pdf#page=10"]
    ]
  }],
  "MV26-06-016": [{
    date: "2026-12-15",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "Für Unterhaltsvorschuss dokumentiert das Land den Onlineantrag und weiterhin örtliche Anlaufstellen. Seit Juni bietet MV mit DigiSucht auch Beratung per Video, Chat oder E-Mail an.",
    sourceTitle: "Land · Unterhaltsvorschuss und Anlaufstellen",
    url: "https://land-mv.de/seite/hilfen-leistungen-und-zuschuesse-fuer-familien-und-alleinerziehende-unterhaltsvorschuss",
    evidence: "Für Unterhaltsvorschuss dokumentiert das Land den Onlineantrag und weiterhin örtliche Anlaufstellen. Seit Juni bietet MV mit DigiSucht auch Beratung per Video, Chat oder E-Mail an. Offen sind vergleichbare Angaben darüber, ob Wege und Wartezeiten für Ratsuchende kürzer wurden und sich der Arbeitsaufwand für Beschäftigte verringert hat.",
    status: "partial",
    reason: "Für Unterhaltsvorschuss dokumentiert das Land den Onlineantrag und weiterhin örtliche Anlaufstellen. Seit Juni bietet MV mit DigiSucht auch Beratung per Video, Chat oder E-Mail an.",
    open: "Vergleichbare Angaben darüber, ob Wege und Wartezeiten für Ratsuchende kürzer wurden und sich der Arbeitsaufwand für Beschäftigte verringert hat.",
    relatedSources: [
      ["Land · Online-Suchtberatung", "https://mecklenburg-vorpommern.de/aktuelles/presse/pressemitteilung/fast-10000-menschen-suchen-hilfe-alkohol-bleibt-suchtproblem"]
    ],
    checklist: [
      { title: "Örtliche Anlaufstellen und Onlineantrag zum Unterhaltsvorschuss verfügbar", detail: "Das Land dokumentiert einen Onlineantrag und die örtlich zuständigen Stellen.", source: 0 },
      { title: "Digitale Suchtberatung im Land verfügbar", detail: "Das Ministerium dokumentiert das seit Juni verfügbare Beratungsangebot.", source: 1 },
      { title: "Verbesserungen bei Erreichbarkeit, Wartezeit und Arbeitsaufwand dokumentiert", detail: "Benötigt werden vergleichbare Daten zu Wegen, Wartezeiten und Aufwand." }
    ]
  }],
  "MV26-06-024": [{
    date: "2026-12-15",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "Das LAGuS weist Landesmittel für soziale Beratung und Gesundheitsberatung in den Kreisen und kreisfreien Städten aus. Das Amt Goldberg-Mildenitz dokumentiert konkrete Beratungstermine im ländlichen Raum.",
    sourceTitle: "LAGuS · Landesförderung",
    url: "https://www.lagus.mv-regierung.de/Foerderungen/MV",
    evidence: "Das LAGuS weist Landesmittel für soziale Beratung und Gesundheitsberatung in den Kreisen und kreisfreien Städten aus. Das Amt Goldberg-Mildenitz dokumentiert konkrete Beratungstermine im ländlichen Raum. Offen sind eine landesweite Übersicht über dauerhaft finanzierte Standorte sowie Fahrzeiten, Wartezeiten und tatsächliche Nutzung je Region.",
    status: "partial",
    reason: "Das LAGuS weist Landesmittel für soziale Beratung und Gesundheitsberatung in den Kreisen und kreisfreien Städten aus. Das Amt Goldberg-Mildenitz dokumentiert konkrete Beratungstermine im ländlichen Raum.",
    open: "Eine landesweite Übersicht über dauerhaft finanzierte Standorte sowie Fahrzeiten, Wartezeiten und tatsächliche Nutzung je Region.",
    relatedSources: [
      ["Amt Goldberg-Mildenitz · Beratungsangebote", "https://amt-goldberg-mildenitz.de/leben-vor-ort/familie-bildung-soziales/beratungsangebote/"],
      ["LAG Schuldnerberatung · Standorte", "https://www.lag-sb-mv.de/beratungsstellen/"]
    ]
  }],
  "MV26-06-029": [{
    date: "2026-12-15",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "Die Arbeits- und Sozialministerkonferenz forderte im Juni einstimmig die Umsetzung der Reformempfehlungen. Ihr Beschluss trägt einen gemeinsam vertretenen Reformschritt. Das BMAS dokumentiert weitere Arbeiten mit Ländern und Kommunen.",
    sourceTitle: "ASMK · Umlaufbeschluss vom 8. Juni",
    url: "https://www.asmkonline.de/documents/asmk_ub_3-2026-umsetzung-empfehlung-ksr_extern.pdf",
    evidence: "Die Arbeits- und Sozialministerkonferenz forderte im Juni einstimmig die Umsetzung der Reformempfehlungen. Ihr Beschluss trägt einen gemeinsam vertretenen Reformschritt. Das BMAS dokumentiert weitere Arbeiten mit Ländern und Kommunen. Offen ist die konkrete Position der neuen Landesregierung gegenüber dem Bund zur Finanzierung von Aufgaben, die der Bund Ländern oder Kommunen überträgt.",
    status: "partial",
    reason: "Die Arbeits- und Sozialministerkonferenz forderte im Juni einstimmig die Umsetzung der Reformempfehlungen. Ihr Beschluss trägt einen gemeinsam vertretenen Reformschritt. Das BMAS dokumentiert weitere Arbeiten mit Ländern und Kommunen.",
    open: "Die konkrete Position der neuen Landesregierung gegenüber dem Bund zur Finanzierung von Aufgaben, die der Bund Ländern oder Kommunen überträgt.",
    relatedSources: [
      ["BMAS · Stand der Reform", "https://www.bmas.de/DE/Soziales/Modernisierung-des-Sozialstaats/Umsetzung-der-Sozialstaatsreform/umsetzung-der-sozialstaatsreform.html"]
    ]
  }],
  "MV26-06-032": [{
    date: "2026-12-15",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "MV gehörte 2025 zu den Antragstellern des Länderbeschlusses zur Weiterentwicklung des SGB IX und legte gemeinsam mit den Ländern dem Bund ein Positionspapier vor. Der Bund veröffentlichte im Juni 2026 Empfehlungen aus dem anschließenden Dialog.",
    sourceTitle: "ASMK · Antrag mit MV",
    url: "https://www.asmkonline.de/documents/asmk_ub_4-2025_eingliederungshilfe_extern.pdf",
    evidence: "MV gehörte 2025 zu den Antragstellern des Länderbeschlusses zur Weiterentwicklung des SGB IX und legte gemeinsam mit den Ländern dem Bund ein Positionspapier vor. Der Bund veröffentlichte im Juni 2026 Empfehlungen aus dem anschließenden Dialog. Offen sind konkrete Beiträge des Landes im weiteren Verfahren und ihre Folgen für Verfahren, Zuständigkeiten und Teilhabe.",
    status: "partial",
    reason: "MV gehörte 2025 zu den Antragstellern des Länderbeschlusses zur Weiterentwicklung des SGB IX und legte gemeinsam mit den Ländern dem Bund ein Positionspapier vor. Der Bund veröffentlichte im Juni 2026 Empfehlungen aus dem anschließenden Dialog.",
    open: "Konkrete Beiträge des Landes im weiteren Verfahren und ihre Folgen für Verfahren, Zuständigkeiten und Teilhabe.",
    relatedSources: [
      ["BMAS · Abschluss des Dialogs", "https://www.bmas.de/DE/Service/Presse/Meldungen/2026/abschluss-des-dialogprozesses-eingliederungshilfe.html"]
    ]
  }],
  "MV26-06-041": [{
    date: "2026-12-15",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "Das Inklusionsamt finanziert bereits Arbeits- und Ausbildungsförderung aus der Ausgleichsabgabe. Die Landesregierung hat im Herbst über deren Verwendung berichtet.",
    sourceTitle: "Bund · § 160 SGB IX",
    url: "https://www.gesetze-im-internet.de/sgb_9_2018/__160.html",
    evidence: "Das Inklusionsamt finanziert bereits Arbeits- und Ausbildungsförderung aus der Ausgleichsabgabe. Die Landesregierung hat im Herbst über deren Verwendung berichtet. In den geprüften Unterlagen war kein konkret an den Bund gerichteter Vorschlag zur Flexibilisierung auffindbar. Offen ist eine Landesposition mit dem benannten Änderungsbedarf im Bundesrecht.",
    status: "noEvidence",
    reason: "Das Inklusionsamt finanziert bereits Arbeits- und Ausbildungsförderung aus der Ausgleichsabgabe. Die Landesregierung hat im Herbst über deren Verwendung berichtet.",
    open: "In den geprüften Unterlagen war kein konkret an den Bund gerichteter Vorschlag zur Flexibilisierung auffindbar. Offen ist eine Landesposition mit dem benannten Änderungsbedarf im Bundesrecht.",
    relatedSources: [
      ["Landtag · Ausgleichsabgabe, Drucksache 9/40", "https://www.dokumentation.landtag-mv.de/parldok/dokument/72357#page=2"],
      ["LAGuS · Landesprogramm", "https://www.lagus.mv-regierung.de/Soziales/Inklusionsamt/landesprogramm-inklusive-ausbildung-arbeit/"]
    ]
  }],
  "MV26-06-042": [{
    date: "2026-12-15",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "Die Einheitlichen Ansprechstellen des Inklusionsamts beraten Arbeitgeber. Werkstätten und Wohlfahrtsverbände dokumentieren ein gemeinsames Netzwerktreffen zu Übergängen und zum Budget für Arbeit. Für Schwerin ist ein begleiteter Übergang in eine Festanstellung belegt.",
    sourceTitle: "LAGuS · Arbeitgeberberatung",
    url: "https://www.lagus.mv-regierung.de/Soziales/Inklusionsamt/Einheitliche-Ansprechstellen-fuer-Arbeitgeber/",
    evidence: "Die Einheitlichen Ansprechstellen des Inklusionsamts beraten Arbeitgeber. Werkstätten und Wohlfahrtsverbände dokumentieren ein gemeinsames Netzwerktreffen zu Übergängen und zum Budget für Arbeit. Für Schwerin ist ein begleiteter Übergang in eine Festanstellung belegt. Offen sind dauerhaft vereinbarte gemeinsame Abläufe und landesweit vergleichbare Zahlen zu Übergängen und ihrer Dauerhaftigkeit.",
    status: "partial",
    reason: "Die Einheitlichen Ansprechstellen des Inklusionsamts beraten Arbeitgeber. Werkstätten und Wohlfahrtsverbände dokumentieren ein gemeinsames Netzwerktreffen zu Übergängen und zum Budget für Arbeit. Für Schwerin ist ein begleiteter Übergang in eine Festanstellung belegt.",
    open: "Dauerhaft vereinbarte gemeinsame Abläufe und landesweit vergleichbare Zahlen zu Übergängen und ihrer Dauerhaftigkeit.",
    relatedSources: [
      ["LAG Werkstätten · Netzwerktreffen", "https://lag-wfbm-mv.de/zweites-inklusives-netzwerktreffen-staerkt-austausch-zum-inklusiven-arbeitsmarkt/"],
      ["Schwerin.news · Dokumentierter Übergang", "https://schwerin.news/2026/07/07/vom-ausenarbeitsplatz-zur-festanstellung-rene-freuck-arbeitet-jetzt-fest-im-kinderzentrum-mecklenburg/"]
    ],
    checklist: [
      { title: "Regionale Arbeitgeberberatung vorhanden", detail: "Das LAGuS dokumentiert eine kostenfreie Beratung für Arbeitgeber.", source: 0 },
      { title: "Gemeinsamer Fachaustausch zu Übergängen und zum Budget für Arbeit dokumentiert", detail: "Der Werkstättenverband dokumentiert das Treffen im Juni 2026.", source: 1 },
      { title: "Verbindliche Abläufe und Ergebnisse für alle Regionen dokumentiert", detail: "Benötigt werden vereinbarte Abläufe und Daten zu Übergängen und ihrer Dauerhaftigkeit." }
    ]
  }],
  "MV26-06-044": [{
    date: "2026-12-15",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "Zur Landtagswahl 2026 stellte die Landeswahlleitung Stimmzettelschablonen bereit. Die Landeszentrale ließ zugängliche Informationen in Leichter und Einfacher Sprache erstellen.",
    sourceTitle: "Landeswahlleitung · Stimmzettelschablonen",
    url: "https://www.laiv-mv.de/Wahlen/Pressemitteilungen/?id=222802&processor=processor.sa.pressemitteilung",
    evidence: "Zur Landtagswahl 2026 stellte die Landeswahlleitung Stimmzettelschablonen bereit. Die Landeszentrale ließ zugängliche Informationen in Leichter und Einfacher Sprache erstellen. Offen sind Daten zur Barrierefreiheit der Wahlräume sowie konkrete neue Maßnahmen und Nutzungsnachweise für Menschen mit Behinderung, die selbst kandidieren wollen.",
    status: "partial",
    reason: "Zur Landtagswahl 2026 stellte die Landeswahlleitung Stimmzettelschablonen bereit. Die Landeszentrale ließ zugängliche Informationen in Leichter und Einfacher Sprache erstellen.",
    open: "Daten zur Barrierefreiheit der Wahlräume sowie konkrete neue Maßnahmen und Nutzungsnachweise für Menschen mit Behinderung, die selbst kandidieren wollen.",
    relatedSources: [
      ["Landeszentrale · Zugängliche Wahlmaterialien", "https://www.lpb-mv.de/themen/ltw2026/"]
    ],
    checklist: [
      { title: "Stimmzettelschablonen für die Landtagswahl 2026 bereitgestellt", detail: "Die Landeswahlleitung dokumentiert das Angebot zur Landtagswahl 2026.", source: 0 },
      { title: "Informationen in Leichter und Einfacher Sprache bereitgestellt", detail: "Die Landeszentrale stellt beide Sprachfassungen zur Verfügung.", source: 1 },
      { title: "Verbesserungen beim Zugang zu Wahllokalen und bei den Möglichkeiten zur Kandidatur belegt", detail: "Benötigt werden Angaben zum Zugang zu Wahllokalen und konkrete Hilfen für Kandidierende." }
    ]
  }],
  "MV26-06-045": [{
    date: "2026-12-15",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "Die Ehrenamtsstiftung weist regionale Mitmachzentralen aus. Die Zentrale der Mecklenburgischen Seenplatte dokumentiert Veranstaltungen im Herbst und Winter. Die Stiftung hat 2026 die gesonderte Einreichung des Verwendungsnachweises in zwei Mikroförderprogrammen abgeschafft.",
    sourceTitle: "Ehrenamtsstiftung · Regionale Anlaufstellen",
    url: "https://www.ehrenamtsstiftung-mv.de/gutes-tun-in-mv/mitmachen/",
    evidence: "Die Ehrenamtsstiftung weist regionale Mitmachzentralen aus. Die Zentrale der Mecklenburgischen Seenplatte dokumentiert Veranstaltungen im Herbst und Winter. Die Stiftung hat 2026 die gesonderte Einreichung des Verwendungsnachweises in zwei Mikroförderprogrammen abgeschafft. Offen sind die langfristige regionale Abdeckung und gemessene Entlastungen bei Anträgen und Nachweisen.",
    status: "partial",
    reason: "Die Ehrenamtsstiftung weist regionale Mitmachzentralen aus. Die Zentrale der Mecklenburgischen Seenplatte dokumentiert Veranstaltungen im Herbst und Winter. Die Stiftung hat 2026 die gesonderte Einreichung des Verwendungsnachweises in zwei Mikroförderprogrammen abgeschafft.",
    open: "Die langfristige regionale Abdeckung und gemessene Entlastungen bei Anträgen und Nachweisen.",
    relatedSources: [
      ["MitMachZentrale · Termine", "https://www.isbw.de/ehrenamt/mitmachzentrale/"],
      ["Ehrenamtsstiftung · Änderung des Verwendungsnachweises", "https://www.ehrenamtsstiftung-mv.de/export/sites/ehrenamtsstiftung/downloads/260113_EAS-MV_PM-EAK-MV_Neuerung-Verwendungsnachweis.pdf#page=1"]
    ]
  }],
  "MV26-06-052": [{
    date: "2026-12-15",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "Das Bundesratsprotokoll dokumentiert den Einsatz Mecklenburg-Vorpommerns für Kinderrechte im Grundgesetz in einem früheren Verfahren. Auch ein späterer Bundesgesetzentwurf von 2021 ist dokumentiert.",
    sourceTitle: "Bundesrat · Rede aus MV, PDF-S. 41",
    url: "https://dserver.bundestag.de/brp/885.pdf#page=41",
    evidence: "Das Bundesratsprotokoll dokumentiert den Einsatz Mecklenburg-Vorpommerns für Kinderrechte im Grundgesetz in einem früheren Verfahren. Auch ein späterer Bundesgesetzentwurf von 2021 ist dokumentiert. Offen ist eine aktuelle Initiative oder Stellungnahme der Koalitionspartner an den Bund, die Schutz, Förderung und Beteiligung konkret abdeckt.",
    status: "partial",
    reason: "Das Bundesratsprotokoll dokumentiert den Einsatz Mecklenburg-Vorpommerns für Kinderrechte im Grundgesetz in einem früheren Verfahren. Auch ein späterer Bundesgesetzentwurf von 2021 ist dokumentiert.",
    open: "Eine aktuelle Initiative oder Stellungnahme der Koalitionspartner an den Bund, die Schutz, Förderung und Beteiligung konkret abdeckt.",
    relatedSources: [
      ["Bundestag · Verfahren zur Grundgesetzänderung", "https://dip.bundestag.de/vorgang/gesetz-zur-%C3%A4nderung-des-grundgesetzes-zur-ausdr%C3%BCcklichen-verankerung-der-kinderrechte/272968"]
    ]
  }],
  "MV26-06-053": [{
    date: "2026-12-15",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "Die Landesregierung hat in einer Landtagsantwort die Einführung auf Bundesebene unterstützt. 2025 sprach sich die Ministerin im Landtag erneut für die Kindergrundsicherung aus.",
    sourceTitle: "Landtag · Antwort der Landesregierung, PDF-S. 17",
    url: "https://www.dokumentation.landtag-mv.de/parldok/dokument/55441/armut_von_kindern_und_jugendlichen_in_mecklenburg_vorpommern.pdf#page=17",
    evidence: "Die Landesregierung hat in einer Landtagsantwort die Einführung auf Bundesebene unterstützt. 2025 sprach sich die Ministerin im Landtag erneut für die Kindergrundsicherung aus. Offen ist eine aktuelle, gegenüber dem Bund dokumentierte Initiative oder Position der Koalitionspartner in der laufenden Wahlperiode.",
    status: "partial",
    reason: "Die Landesregierung hat in einer Landtagsantwort die Einführung auf Bundesebene unterstützt. 2025 sprach sich die Ministerin im Landtag erneut für die Kindergrundsicherung aus.",
    open: "Eine aktuelle, gegenüber dem Bund dokumentierte Initiative oder Position der Koalitionspartner in der laufenden Wahlperiode.",
    relatedSources: [
      ["LandtagsNachrichten · Debatte 2025", "https://www.landtag-mv.de/fileadmin/Publikationen/LandtagsNachrichten_Archiv/LN_2025/LN7_2025.pdf#page=20"],
      ["Bundestag · Früheres Gesetzgebungsverfahren", "https://www.bundestag.de/presse/hib/kurzmeldungen-982740"]
    ]
  }],
  "MV26-06-057": [{
    date: "2026-12-15",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "Das Land fördert Schul- und Jugendsozialarbeit bis 2028. Ein landesgefördertes digitales Streetwork-Pilotprojekt ist im Bereich der Fachkräftegewinnung dokumentiert.",
    sourceTitle: "Land · Jugend- und Schulsozialarbeit",
    url: "https://www.land-mv.de/seite/jugend-und-schulsozialarbeit",
    evidence: "Das Land fördert Schul- und Jugendsozialarbeit bis 2028. Ein landesgefördertes digitales Streetwork-Pilotprojekt ist im Bereich der Fachkräftegewinnung dokumentiert. In den geprüften Unterlagen ließ sich kein Auftrag zur zugesagten Prüfung in der Jugend- und Schulsozialarbeit finden. Offen sind eine Prüfung beider Ansätze, ihre Verzahnung mit vorhandenen Trägern und ein dokumentiertes Ergebnis.",
    status: "noEvidence",
    reason: "Das Land fördert Schul- und Jugendsozialarbeit bis 2028. Ein landesgefördertes digitales Streetwork-Pilotprojekt ist im Bereich der Fachkräftegewinnung dokumentiert.",
    open: "In den geprüften Unterlagen ließ sich kein Auftrag zur zugesagten Prüfung in der Jugend- und Schulsozialarbeit finden. Offen sind eine Prüfung beider Ansätze, ihre Verzahnung mit vorhandenen Trägern und ein dokumentiertes Ergebnis.",
    relatedSources: [
      ["Land · Digital Streetwork in der Fachkräftestrategie, PDF-S. 42", "https://land-mv.de/sites/default/files/2026-10/FKZS_Endversion.pdf#page=42"]
    ]
  }],
  "MV26-06-059": [{
    date: "2026-12-15",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "Das Kinderschutzgesetz und die Eingliederung des Landesjugendamts ins LAGuS sind dokumentiert. Das Landesamt weist die Zentrale Stelle Kinderschutz mit eigenen Aufgaben aus. Die Kinderschutz-Hotline war im Berichtsjahr 2025 in Betrieb. Im Oktober beschloss der Bundesrat auf Initiative von MV eine Entschließung zu multiprofessionellem Kinderschutz.",
    sourceTitle: "Land · Kinderschutzgesetz",
    url: "https://www.land-mv.de/seite/kinderschutz",
    evidence: "Das Kinderschutzgesetz und die Eingliederung des Landesjugendamts ins LAGuS sind dokumentiert. Das Landesamt weist die Zentrale Stelle Kinderschutz mit eigenen Aufgaben aus. Die Kinderschutz-Hotline war im Berichtsjahr 2025 in Betrieb. Im Oktober beschloss der Bundesrat auf Initiative von MV eine Entschließung zu multiprofessionellem Kinderschutz. Offen sind die tatsächlichen zusätzlichen Anlaufstellen und Kooperationsstrukturen in MV sowie ihre regionale Abdeckung und Nutzung.",
    status: "partial",
    reason: "Das Kinderschutzgesetz und die Eingliederung des Landesjugendamts ins LAGuS sind dokumentiert. Das Landesamt weist die Zentrale Stelle Kinderschutz mit eigenen Aufgaben aus. Die Kinderschutz-Hotline war im Berichtsjahr 2025 in Betrieb. Im Oktober beschloss der Bundesrat auf Initiative von MV eine Entschließung zu multiprofessionellem Kinderschutz.",
    open: "Die tatsächlichen zusätzlichen Anlaufstellen und Kooperationsstrukturen in MV sowie ihre regionale Abdeckung und Nutzung.",
    relatedSources: [
      ["LAGuS · Landesjugendamt", "https://www.lagus.mv-regierung.de/LJA"],
      ["LAGuS · Zentrale Stelle Kinderschutz", "https://www.lagus.mv-regierung.de/LJA/Kinderschutz/"],
      ["NDR · Nutzung der Kinderschutz-Hotline", "https://www.ndr.de/nachrichten/mecklenburg-vorpommern/zahl-der-anrufe-bei-kinderschutz-hotline-in-mv-gestiegen%2Ckinderschutz-104.html"],
      ["Land · Bundesratsinitiative vom Oktober", "https://mecklenburg-vorpommern.de/aktuelles/presse/pressemitteilung/drese-kinder-duerfen-im-hilfesystem-nicht-durchs-raster-fallen"]
    ],
    checklist: [
      { title: "Landesjugendamt im LAGuS angesiedelt und Zentrale Stelle Kinderschutz eingerichtet", detail: "Das LAGuS beschreibt Einrichtung und Aufgaben der Zentralen Stelle.", source: 2 },
      { title: "Nutzung der landesweiten Hotline dokumentiert", detail: "Die veröffentlichten Zahlen dokumentieren die Nutzung im Berichtsjahr 2025.", source: 3 },
      { title: "Neue regionale Strukturen, ihre Nutzung und tatsächliche Zusammenarbeit belegt", detail: "Benötigt werden Nachweise zum regionalen Ausbau, zur Nutzung und zur Zusammenarbeit." }
    ]
  }],
  "MV26-06-064": [{
    date: "2026-12-15",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "Das Landesjugendamt bietet Beratung und Fortbildung an. Das vom Land beauftragte Fortbildungszentrum Schabernack veröffentlichte für November einen Kurs zum Fallverstehen und zur kollegialen Beratung im Kinderschutz sowie ein Programm für 2027.",
    sourceTitle: "Land · Auftrag zur Fortbildung",
    url: "https://www.regierung-mv.de/Landesregierung/sm/Familie/Kinder-%26-Jugend/Fortbildung-in-der-Kinder%E2%80%93-und-Jugendhilfe/",
    evidence: "Das Landesjugendamt bietet Beratung und Fortbildung an. Das vom Land beauftragte Fortbildungszentrum Schabernack veröffentlichte für November einen Kurs zum Fallverstehen und zur kollegialen Beratung im Kinderschutz sowie ein Programm für 2027. Offen sind Teilnahme, regionale Reichweite und der dokumentierte Ausbau von Fachberatung und Steuerungskompetenz in den Einrichtungen.",
    status: "partial",
    reason: "Das Landesjugendamt bietet Beratung und Fortbildung an. Das vom Land beauftragte Fortbildungszentrum Schabernack veröffentlichte für November einen Kurs zum Fallverstehen und zur kollegialen Beratung im Kinderschutz sowie ein Programm für 2027.",
    open: "Teilnahme, regionale Reichweite und der dokumentierte Ausbau von Fachberatung und Steuerungskompetenz in den Einrichtungen.",
    relatedSources: [
      ["Schabernack · Novembertermin", "https://veranstaltungen.schabernack-guestrow.de/schabernack-zentrum-fur-praxis-und-theorie-der-jugendhilfe-ev/buchungsportal/instrumente-zum-fallverstehen-im-kinderschutz-wirkungsvoll-praktizieren-937594a27dba4031afea093130efbc24"],
      ["Schabernack · Fortbildungsprogramm", "https://www.schabernack-guestrow.de/fileadmin/Schabernack/PDFs/aktuelles_Programm.pdf#page=12"]
    ]
  }],
  "MV26-06-076": [{
    date: "2026-12-15",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "Das Land weist Unterhaltsvorschuss und seit 2026 einen Onlinezugang aus. Persönliche Anlaufstellen sind weiter verfügbar. Frei zugängliche regionale Beratungshinweise nennen zusätzliche Hilfen.",
    sourceTitle: "Land · Hilfen und Unterhaltsvorschuss",
    url: "https://land-mv.de/seite/hilfen-leistungen-und-zuschuesse-fuer-familien-und-alleinerziehende-unterhaltsvorschuss",
    evidence: "Das Land weist Unterhaltsvorschuss und seit 2026 einen Onlinezugang aus. Persönliche Anlaufstellen sind weiter verfügbar. Frei zugängliche regionale Beratungshinweise nennen zusätzliche Hilfen. Offen sind Nutzungs- und Bearbeitungszahlen und dokumentierte Beispiele dafür, wie die besondere Lage Alleinerziehender bei weiteren familienpolitischen Maßnahmen geprüft und berücksichtigt wurde.",
    status: "partial",
    reason: "Das Land weist Unterhaltsvorschuss und seit 2026 einen Onlinezugang aus. Persönliche Anlaufstellen sind weiter verfügbar. Frei zugängliche regionale Beratungshinweise nennen zusätzliche Hilfen.",
    open: "Nutzungs- und Bearbeitungszahlen und dokumentierte Beispiele dafür, wie die besondere Lage Alleinerziehender bei weiteren familienpolitischen Maßnahmen geprüft und berücksichtigt wurde.",
    relatedSources: [
      ["Familieninfo MV · Onlinezugang und Landkreise", "https://www.familieninfo-mv.de/familienleistungenmv/unterhaltsvorschuss/"],
      ["Landkreis Rostock · Elternbegleiter, PDF-S. 16", "https://www.landkreis-rostock.de/datei/anzeigen/id/29954%2C1295/pinax_elternbegleiter_2026_final.pdf#page=16"]
    ]
  }],
  "MV26-06-077": [{
    date: "2026-12-15",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "Die Ministerpräsidentin hat nach Angaben der Staatskanzlei die Ablehnung einer niedrigeren Altersgrenze bereits im Juni auf Bundesebene vertreten. Im Oktober bekräftigte sie gegenüber dem Bundesfamilienministerium öffentlich den Bedarf der 16- und 17-Jährigen. Das dokumentiert das zugesagte Eintreten des Landes.",
    sourceTitle: "Staatskanzlei · Landesposition im Juli",
    url: "https://www.regierung-mv.de/Landesregierung/stk/Presse/?id=221945&processor=processor.sa.pressemitteilung",
    evidence: "Die Ministerpräsidentin hat nach Angaben der Staatskanzlei die Ablehnung einer niedrigeren Altersgrenze bereits im Juni auf Bundesebene vertreten. Im Oktober bekräftigte sie gegenüber dem Bundesfamilienministerium öffentlich den Bedarf der 16- und 17-Jährigen. Das dokumentiert das zugesagte Eintreten des Landes. Offen ist der Ausgang des Bundesverfahrens zur Altersgrenze.",
    status: "done",
    reason: "Die Ministerpräsidentin hat nach Angaben der Staatskanzlei die Ablehnung einer niedrigeren Altersgrenze bereits im Juni auf Bundesebene vertreten. Im Oktober bekräftigte sie gegenüber dem Bundesfamilienministerium öffentlich den Bedarf der 16- und 17-Jährigen. Das dokumentiert das zugesagte Eintreten des Landes.",
    open: "Der Ausgang des Bundesverfahrens zur Altersgrenze.",
    relatedSources: [
      ["Staatskanzlei · Stellungnahme vom Oktober", "https://mecklenburg-vorpommern.de/aktuelles/presse/pressemitteilung/schwesig-wir-brauchen-eine-loesung-im-interesse-der-kinder"]
    ]
  }],
  "MV26-06-078": [{
    date: "2026-12-15",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "Im November beantragte die Linksfraktion im Bundestag, nur die Hälfte des Kindergeldes anzurechnen. Die Bundesregierung verteidigte die volle Anrechnung. Die geprüfte Stellungnahme der Ministerpräsidentin bezieht sich auf die Altersgrenze.",
    sourceTitle: "Bundestag · Antrag 21/9070",
    url: "https://dserver.bundestag.de/btd/21/090/2109070.pdf#page=1",
    evidence: "Im November beantragte die Linksfraktion im Bundestag, nur die Hälfte des Kindergeldes anzurechnen. Die Bundesregierung verteidigte die volle Anrechnung. Die geprüfte Stellungnahme der Ministerpräsidentin bezieht sich auf die Altersgrenze. Offen bleibt eine dokumentierte Stellungnahme oder Initiative der Landesregierung oder der MV-Koalitionspartner an den Bund zur Höhe der Anrechnung.",
    status: "noEvidence",
    reason: "Im November beantragte die Linksfraktion im Bundestag, nur die Hälfte des Kindergeldes anzurechnen. Die Bundesregierung verteidigte die volle Anrechnung. Die geprüfte Stellungnahme der Ministerpräsidentin bezieht sich auf die Altersgrenze.",
    open: "Eine dokumentierte Stellungnahme oder Initiative der Landesregierung oder der MV-Koalitionspartner an den Bund zur Höhe der Anrechnung.",
    relatedSources: [
      ["Bundestag · Antwort der Bundesregierung", "https://www.bundestag.de/presse/hib/kurzmeldungen-1232748"],
      ["Staatskanzlei · Stellungnahme zur Altersgrenze", "https://mecklenburg-vorpommern.de/aktuelles/presse/pressemitteilung/schwesig-wir-brauchen-eine-loesung-im-interesse-der-kinder"]
    ]
  }],
  "MV26-06-082": [{
    date: "2026-12-15",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "Das Landesamt veröffentlicht Antragsunterlagen und beschreibt eine gleichteilige Finanzierung durch Bund und Land. Im Bundesportal ist MV als Kooperationsland gelistet. Damit ist die gemeinsame Förderung als bestehender Rahmen belegt.",
    sourceTitle: "LAGuS · Förderung und Antragsunterlagen",
    url: "https://www.lagus.mv-regierung.de/Foerderungen/MV",
    evidence: "Das Landesamt veröffentlicht Antragsunterlagen und beschreibt eine gleichteilige Finanzierung durch Bund und Land. Im Bundesportal ist MV als Kooperationsland gelistet. Damit ist die gemeinsame Förderung als bestehender Rahmen belegt. Offen sind eine aktuelle Bestätigung der Bundesmittel für MV und ein dokumentierter Einsatz des Landes beim Bund für die Fortsetzung über den laufenden Förderzeitraum hinaus.",
    status: "partial",
    reason: "Das Landesamt veröffentlicht Antragsunterlagen und beschreibt eine gleichteilige Finanzierung durch Bund und Land. Im Bundesportal ist MV als Kooperationsland gelistet. Damit ist die gemeinsame Förderung als bestehender Rahmen belegt.",
    open: "Eine aktuelle Bestätigung der Bundesmittel für MV und ein dokumentierter Einsatz des Landes beim Bund für die Fortsetzung über den laufenden Förderzeitraum hinaus.",
    relatedSources: [
      ["Familienportal des Bundes · Kooperationsländer", "https://familienportal.de/familienportal/lebenslagen/kinderwunsch-adoption/kinderwunsch/gibt-es-finanzielle-zuschuesse-bei-einer-kinderwunsch-behandlung--125980"]
    ]
  }],
  "MV26-06-089": [{
    date: "2026-12-15",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "Der Träger dokumentiert den Start der unabhängigen Beratung im März 2026 und die gemeinsame Förderung durch Land und Bund bis Januar 2028. Der Beratungsverbund veröffentlicht Kontaktmöglichkeiten.",
    sourceTitle: "Beratungsverbund · Aufbau und Finanzierung",
    url: "https://antidiskriminierung-mv.de/pressemitteilung-2/",
    evidence: "Der Träger dokumentiert den Start der unabhängigen Beratung im März 2026 und die gemeinsame Förderung durch Land und Bund bis Januar 2028. Der Beratungsverbund veröffentlicht Kontaktmöglichkeiten. Offen sind die Finanzierung danach, die regelmäßige Zusammenarbeit mit weiteren Anlaufstellen und Daten dazu, aus welchen Regionen die Beratung genutzt wird.",
    status: "partial",
    reason: "Der Träger dokumentiert den Start der unabhängigen Beratung im März 2026 und die gemeinsame Förderung durch Land und Bund bis Januar 2028. Der Beratungsverbund veröffentlicht Kontaktmöglichkeiten.",
    open: "Die Finanzierung danach, die regelmäßige Zusammenarbeit mit weiteren Anlaufstellen und Daten dazu, aus welchen Regionen die Beratung genutzt wird.",
    relatedSources: [
      ["Beratungsverbund · Beratungszugang", "https://antidiskriminierung-mv.de/"]
    ],
    checklist: [
      { title: "Unabhängige Beratung ist erreichbar", detail: "Der Beratungsverbund veröffentlicht Kontaktmöglichkeiten für Betroffene.", source: 1 },
      { title: "Land und Bund sichern die Finanzierung bis Januar 2028", detail: "Der Träger nennt Januar 2028 als Ende der gesicherten Förderung.", source: 0 },
      { title: "Anschlussfinanzierung, regelmäßige Kooperationen und landesweite Nutzung sind dokumentiert", detail: "Offen sind die Finanzierung danach, regelmäßige Kooperationen und die Nutzung nach Regionen." }
    ]
  }],
  "MV26-06-100": [{
    date: "2026-12-15",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "MV ist dem Länderantrag beigetreten. Der Bundesrat hat im September 2025 beschlossen, den Entwurf zur Ergänzung von Artikel 3 in den Bundestag einzubringen. Damit ist der bisherige Einsatz des Landes formal belegt.",
    sourceTitle: "Land · Länderinitiativen und Beitritt",
    url: "https://land-mv.de/seite/antraege-und-laenderinitiativen-mv-im-bundesrat",
    evidence: "MV ist dem Länderantrag beigetreten. Der Bundesrat hat im September 2025 beschlossen, den Entwurf zur Ergänzung von Artikel 3 in den Bundestag einzubringen. Damit ist der bisherige Einsatz des Landes formal belegt. Offen ist, wie MV die Forderung in der neuen Wahlperiode im Bundesverfahren weiter vertritt.",
    status: "partial",
    reason: "MV ist dem Länderantrag beigetreten. Der Bundesrat hat im September 2025 beschlossen, den Entwurf zur Ergänzung von Artikel 3 in den Bundestag einzubringen. Damit ist der bisherige Einsatz des Landes formal belegt.",
    open: "Wie MV die Forderung in der neuen Wahlperiode im Bundesverfahren weiter vertritt.",
    relatedSources: [
      ["Bundesrat · Beschluss 313/25", "https://dserver.bundestag.de/brd/2025/0313-25B.pdf"],
      ["Bundestag · Verfahren", "https://dip.bundestag.de/vorgang/323224"]
    ]
  }],
  "MV26-06-103": [{
    date: "2026-12-15",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "Der Abschlussbericht empfiehlt niedrigschwellige Begegnungsmöglichkeiten. Das Land greift diesen Ansatz mit dem Förderprogramm „Dritte Orte“ auf und hat einen ersten Zuschuss für den Seniorentreff in Kühlungsborn dokumentiert.",
    sourceTitle: "Landtag · Empfehlungen des Runden Tischs",
    url: "https://www.dokumentation.landtag-mv.de/parldok/dokument/64855/8_5039_abschlussbericht_runder_tisch_gegen_einsamkeit_im_alter#page=42",
    evidence: "Der Abschlussbericht empfiehlt niedrigschwellige Begegnungsmöglichkeiten. Das Land greift diesen Ansatz mit dem Förderprogramm „Dritte Orte“ auf und hat einen ersten Zuschuss für den Seniorentreff in Kühlungsborn dokumentiert. Offen ist, welche weiteren Empfehlungen etwa zu Mobilität und Zugang zu Hilfen aufgegriffen wurden und welche Ergebnisse vorliegen.",
    status: "partial",
    reason: "Der Abschlussbericht empfiehlt niedrigschwellige Begegnungsmöglichkeiten. Das Land greift diesen Ansatz mit dem Förderprogramm „Dritte Orte“ auf und hat einen ersten Zuschuss für den Seniorentreff in Kühlungsborn dokumentiert.",
    open: "Welche weiteren Empfehlungen etwa zu Mobilität und Zugang zu Hilfen aufgegriffen wurden und welche Ergebnisse vorliegen.",
    relatedSources: [
      ["Land · Jahresstand und „Dritte Orte“", "https://mecklenburg-vorpommern.de/aktuelles/presse/pressemitteilung/einsamkeit-bekaempfen-zusammenhalt-staerken-drese-setzt-auf"],
      ["Land · Erster Förderbescheid", "https://www.regierung-mv.de/Landesregierung/sm/Aktuell/?id=222435&processor=processor.sa.pressemitteilung"]
    ],
    checklist: [
      { title: "Empfehlungen des Runden Tischs liegen öffentlich vor", detail: "Der Bericht bündelt Empfehlungen unter anderem zu Begegnung und Mobilität.", source: 0 },
      { title: "Das Land fördert einen konkreten Begegnungsort im Programm „Dritte Orte“", detail: "Das Land dokumentiert einen Zuschuss für den Seniorentreff in Kühlungsborn.", source: 2 },
      { title: "Das Land weist die aufgegriffenen Empfehlungen und den Stand ihrer Umsetzung aus", detail: "Offen bleibt, welche weiteren Empfehlungen aufgegriffen wurden und welche Ergebnisse vorliegen." }
    ]
  }],
  "MV26-06-104": [{
    date: "2026-12-15",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "Das LAGuS führt die Förderung für öffentliche Begegnungsorte. Für einen bestehenden Treff in Kühlungsborn ist ein Bescheid zum Ausbau des Angebots dokumentiert.",
    sourceTitle: "LAGuS · Förderprogramm „Dritte Orte“",
    url: "https://www.lagus.mv-regierung.de/Foerderungen/MV",
    evidence: "Das LAGuS führt die Förderung für öffentliche Begegnungsorte. Für einen bestehenden Treff in Kühlungsborn ist ein Bescheid zum Ausbau des Angebots dokumentiert. Offen sind weitere bewilligte Vorhaben im ländlichen Raum, die Zusammenarbeit der Standorte und die Nutzung durch verschiedene Generationen.",
    status: "partial",
    reason: "Das LAGuS führt die Förderung für öffentliche Begegnungsorte. Für einen bestehenden Treff in Kühlungsborn ist ein Bescheid zum Ausbau des Angebots dokumentiert.",
    open: "Weitere bewilligte Vorhaben im ländlichen Raum, die Zusammenarbeit der Standorte und die Nutzung durch verschiedene Generationen.",
    relatedSources: [
      ["Land · Zuschuss für Kühlungsborn", "https://www.regierung-mv.de/Landesregierung/sm/Aktuell/?id=222435&processor=processor.sa.pressemitteilung"]
    ]
  }],
  "MV26-06-105": [{
    date: "2026-12-15",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "Eine frühere Evaluation liegt vor. Die Gesetzesmaterialien von 2026 behandeln die Streichung der Pflicht zur regelmäßigen Evaluation. In den geprüften Unterlagen ist kein neuer Prüfauftrag zur Zusage dokumentiert.",
    sourceTitle: "Landtag · Frühere Evaluation, PDF-S. 4",
    url: "https://www.dokumentation.landtag-mv.de/parldok/dokument/56609/bericht_der_landesregierung_zur_evaluation_des_seniorenmitwirkungsgesetzes_mecklenburg_vorpommern.pdf#page=4",
    evidence: "Eine frühere Evaluation liegt vor. Die Gesetzesmaterialien von 2026 behandeln die Streichung der Pflicht zur regelmäßigen Evaluation. In den geprüften Unterlagen ist kein neuer Prüfauftrag zur Zusage dokumentiert. Offen sind Auftrag, Beteiligung der Interessenvertretungen und ein veröffentlichtes Ergebnis.",
    status: "noEvidence",
    reason: "Eine frühere Evaluation liegt vor. Die Gesetzesmaterialien von 2026 behandeln die Streichung der Pflicht zur regelmäßigen Evaluation. In den geprüften Unterlagen ist kein neuer Prüfauftrag zur Zusage dokumentiert.",
    open: "Auftrag, Beteiligung der Interessenvertretungen und ein veröffentlichtes Ergebnis.",
    relatedSources: [
      ["Landtag · Gesetzesbegründung, PDF-S. 175", "https://www.dokumentation.landtag-mv.de/parldok/dokument/71156#page=175"]
    ]
  }],
  "MV26-06-111": [{
    date: "2026-12-15",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "Die Ministerpräsidentin hat angesichts der Bundesreform öffentlich gefordert, auch Beamte in die Rentenkasse einzubeziehen, und angekündigt, dass sich MV in das Gesetzgebungsverfahren einbringt.",
    sourceTitle: "NDR · Interview zur Bundesreform",
    url: "https://www.ndr.de/nachrichten/info/schwesig-reformen-muessen-kleine-und-mittlere-einkommen-entlasten,schwesig-340.html",
    evidence: "Die Ministerpräsidentin hat angesichts der Bundesreform öffentlich gefordert, auch Beamte in die Rentenkasse einzubeziehen, und angekündigt, dass sich MV in das Gesetzgebungsverfahren einbringt. Offen ist ein dokumentierter Beitrag des Landes an den Bund, der die schrittweise Einbeziehung der im Vertrag genannten Gruppen einschließlich Selbstständiger und hauptamtlicher Politikerinnen und Politiker abdeckt.",
    status: "partial",
    reason: "Die Ministerpräsidentin hat angesichts der Bundesreform öffentlich gefordert, auch Beamte in die Rentenkasse einzubeziehen, und angekündigt, dass sich MV in das Gesetzgebungsverfahren einbringt.",
    open: "Ein dokumentierter Beitrag des Landes an den Bund, der die schrittweise Einbeziehung der im Vertrag genannten Gruppen einschließlich Selbstständiger und hauptamtlicher Politikerinnen und Politiker abdeckt.",
    relatedSources: [
      ["Koalitionsvertrag · Zusage zu den Erwerbsgruppen", "https://spd-mv.de/koalitionsvertrag-mv-2026-rot-rot-gruen"]
    ]
  }],
  "MV26-06-112": [{
    date: "2026-12-15",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "Die Ministerpräsidentin verteidigt gegenüber der Bundespolitik die abschlagsfreie Rente nach 45 Versicherungsjahren und begründet dies mit der Bedeutung der gesetzlichen Rente in Ostdeutschland.",
    sourceTitle: "NDR · Einschätzung zur Rente im Osten",
    url: "https://www.ndr.de/nachrichten/info/mv-ministerpraesidentin-schwesig-rente-mit-63-wichtig-fuer-osten,schwesig-344.html",
    evidence: "Die Ministerpräsidentin verteidigt gegenüber der Bundespolitik die abschlagsfreie Rente nach 45 Versicherungsjahren und begründet dies mit der Bedeutung der gesetzlichen Rente in Ostdeutschland. Offen sind ein Beitrag im Bundesverfahren und konkrete Vorschläge zur Vermeidung von Altersarmut und zum fairen Ausgleich zwischen den Generationen.",
    status: "partial",
    reason: "Die Ministerpräsidentin verteidigt gegenüber der Bundespolitik die abschlagsfreie Rente nach 45 Versicherungsjahren und begründet dies mit der Bedeutung der gesetzlichen Rente in Ostdeutschland.",
    open: "Ein Beitrag im Bundesverfahren und konkrete Vorschläge zur Vermeidung von Altersarmut und zum fairen Ausgleich zwischen den Generationen.",
    relatedSources: [
      ["NDR · Interview zu Reform und Bundesrat", "https://www.ndr.de/nachrichten/info/schwesig-reformen-muessen-kleine-und-mittlere-einkommen-entlasten,schwesig-340.html"]
    ]
  }],
  "MV26-06-120": [{
    date: "2026-12-15",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "Die Landesstrategie sieht Zusammenarbeit mit der Deutschen Stiftung für Engagement und Ehrenamt und dem Bundesnetzwerk Bürgerschaftliches Engagement vor. Die Bundesstiftung verweist auf die Ehrenamtsstiftung MV als regionale Partnerin und dokumentiert einen Austausch mit den Landesstiftungen im November.",
    sourceTitle: "Land · Engagementstrategie, PDF-S. 28",
    url: "https://land-mv.de/sites/default/files/2026-10/Engagementstrategie%2BMV%2B_Gemeinsam%2Bden%2BWandel%2Bgestalten_finale%2BVersion.pdf#page=28",
    evidence: "Die Landesstrategie sieht Zusammenarbeit mit der Deutschen Stiftung für Engagement und Ehrenamt und dem Bundesnetzwerk Bürgerschaftliches Engagement vor. Die Bundesstiftung verweist auf die Ehrenamtsstiftung MV als regionale Partnerin und dokumentiert einen Austausch mit den Landesstiftungen im November. Offen sind längerfristige gemeinsame Vorhaben, konkrete Ergebnisse der Zusammenarbeit mit dem Bundesnetzwerk sowie europäische Partnerschaften.",
    status: "partial",
    reason: "Die Landesstrategie sieht Zusammenarbeit mit der Deutschen Stiftung für Engagement und Ehrenamt und dem Bundesnetzwerk Bürgerschaftliches Engagement vor. Die Bundesstiftung verweist auf die Ehrenamtsstiftung MV als regionale Partnerin und dokumentiert einen Austausch mit den Landesstiftungen im November.",
    open: "Längerfristige gemeinsame Vorhaben, konkrete Ergebnisse der Zusammenarbeit mit dem Bundesnetzwerk sowie europäische Partnerschaften.",
    relatedSources: [
      ["Bundesstiftung · Regionale Anlaufstellen", "https://www.deutsche-stiftung-engagement-und-ehrenamt.de/machmit/"],
      ["Bundesstiftung · Austausch mit Landesstiftungen", "https://de.linkedin.com/posts/dsee_dsee-meets-netzwerk-der-landesstiftungen-activity-7527038116264726529-k31X"]
    ]
  }],
  "MV26-06-121": [{
    date: "2026-12-15",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "Die Ehrenamtsstiftung bietet Unternehmen Informationen und Formate zur Zusammenarbeit an. Der Landesstiftungstag im November nahm das Unternehmensengagement als Teil der Landesstrategie auf.",
    sourceTitle: "Ehrenamtsstiftung · Angebote für Unternehmen",
    url: "https://www.ehrenamtsstiftung-mv.de/unternehmensengagement/",
    evidence: "Die Ehrenamtsstiftung bietet Unternehmen Informationen und Formate zur Zusammenarbeit an. Der Landesstiftungstag im November nahm das Unternehmensengagement als Teil der Landesstrategie auf. Offen sind die daraus entstandenen dauerhaften Kooperationen und ihre konkreten Beiträge für Vereine und Initiativen.",
    status: "partial",
    reason: "Die Ehrenamtsstiftung bietet Unternehmen Informationen und Formate zur Zusammenarbeit an. Der Landesstiftungstag im November nahm das Unternehmensengagement als Teil der Landesstrategie auf.",
    open: "Die daraus entstandenen dauerhaften Kooperationen und ihre konkreten Beiträge für Vereine und Initiativen.",
    relatedSources: [
      ["Landesnetz der Stiftungen · Programm, PDF-S. 2", "https://www.mv-stiftungen.de/application/files/5417/8757/2122/Einladung_2026-8Landesstiftungstag.pdf#page=2"],
      ["Land · Bericht vom Landesstiftungstag", "https://land-mv.de/aktuelles/presse/pressemitteilung/die-foerderung-von-gesellschaft-und-demokratie-nimmt-zu"]
    ]
  }],
  "MV26-06-122": [{
    date: "2026-12-15",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "Die Landesstiftung verweist auf die Plattform der Aktion Mensch, auf der Initiativen Angebote einstellen und Interessierte nach Engagement suchen können. Das Land dokumentiert die Anbindung und nennt regionale Freiwilligenagenturen für die persönliche Beratung. Das Landesportal ist laut Land im Aufbau.",
    sourceTitle: "Land · Freiwilligenagenturen und digitale Anbindung",
    url: "https://www.land-mv.de/seite/mitmachzentralen",
    evidence: "Die Landesstiftung verweist auf die Plattform der Aktion Mensch, auf der Initiativen Angebote einstellen und Interessierte nach Engagement suchen können. Das Land dokumentiert die Anbindung und nennt regionale Freiwilligenagenturen für die persönliche Beratung. Das Landesportal ist laut Land im Aufbau. Offen sind öffentliche Nachweise zu Barrierefreiheit, Bedienbarkeit und Nutzung sowie die dauerhafte regionale Erreichbarkeit.",
    status: "partial",
    reason: "Die Landesstiftung verweist auf die Plattform der Aktion Mensch, auf der Initiativen Angebote einstellen und Interessierte nach Engagement suchen können. Das Land dokumentiert die Anbindung und nennt regionale Freiwilligenagenturen für die persönliche Beratung. Das Landesportal ist laut Land im Aufbau.",
    open: "Öffentliche Nachweise zu Barrierefreiheit, Bedienbarkeit und Nutzung sowie die dauerhafte regionale Erreichbarkeit.",
    relatedSources: [
      ["Ehrenamtsstiftung · Portal und regionale Kontakte", "https://www.ehrenamtsstiftung-mv.de/gutes-tun-in-mv/mitmachen/"]
    ],
    checklist: [
      { title: "Digitale Suche nach Engagementangeboten ist verfügbar", detail: "Die Plattform der Aktion Mensch ermöglicht die Suche und das Einstellen von Angeboten.", source: 1 },
      { title: "Regionale Freiwilligenagenturen bieten persönlichen Zugang", detail: "Das Land nennt regionale Anlaufstellen für die persönliche Beratung.", source: 0 },
      { title: "Verbesserungen der Bedienbarkeit und Barrierefreiheit sowie die Nutzung sind dokumentiert", detail: "Offen sind Ergebnisse zur Bedienbarkeit, zur Barrierefreiheit und zur tatsächlichen Nutzung." }
    ]
  }],
  "MV26-06-127": [{
    date: "2026-12-15",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "Das Land dokumentiert die Zusammenarbeit mit dem Landesnetz der Stiftungen beim Landesstiftungstag, bei Treffen für neue Stifterinnen und Stifter und bei Stiftungstouren. Das Landesnetz veröffentlicht das Programm des Landesstiftungstags.",
    sourceTitle: "Land · Zusammenarbeit mit dem Landesnetz",
    url: "https://land-mv.de/aktuelles/presse/pressemitteilung/die-foerderung-von-gesellschaft-und-demokratie-nimmt-zu",
    evidence: "Das Land dokumentiert die Zusammenarbeit mit dem Landesnetz der Stiftungen beim Landesstiftungstag, bei Treffen für neue Stifterinnen und Stifter und bei Stiftungstouren. Das Landesnetz veröffentlicht das Programm des Landesstiftungstags. Offen sind die nächsten gemeinsamen Förder- oder Beratungsangebote, ihre Finanzierung und die regionale Reichweite.",
    status: "partial",
    reason: "Das Land dokumentiert die Zusammenarbeit mit dem Landesnetz der Stiftungen beim Landesstiftungstag, bei Treffen für neue Stifterinnen und Stifter und bei Stiftungstouren. Das Landesnetz veröffentlicht das Programm des Landesstiftungstags.",
    open: "Die nächsten gemeinsamen Förder- oder Beratungsangebote, ihre Finanzierung und die regionale Reichweite.",
    relatedSources: [
      ["Landesnetz · Veranstaltungen und Ergebnisse", "https://www.mv-stiftungen.de/startseite/aktuelles"]
    ]
  }],
  "MV26-06-131": [{
    date: "2026-12-15",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "Der Landessportbund dokumentiert die Zusammenarbeit mit dem Behinderten- und Rehabilitations-Sportverband und Special Olympics MV bei den Landesspielen. Die Wismarer Werkstätten belegen die Teilnahme ihrer Sportlerinnen und Sportler an den Nationalen Spielen 2026.",
    sourceTitle: "Landessportbund · Landesspiele und beteiligte Verbände",
    url: "https://www.lsb-mv.de/export/sites/lsbmv/MAKO/downloads/News-Downloads_2025/20250521_Volunteersuche.pdf#page=2",
    evidence: "Der Landessportbund dokumentiert die Zusammenarbeit mit dem Behinderten- und Rehabilitations-Sportverband und Special Olympics MV bei den Landesspielen. Die Wismarer Werkstätten belegen die Teilnahme ihrer Sportlerinnen und Sportler an den Nationalen Spielen 2026. Offen sind weitere gemeinsame Angebote für Breiten-, Leistungs- und Gesundheitssport sowie Daten zu Zugang und Kapazitäten.",
    status: "partial",
    reason: "Der Landessportbund dokumentiert die Zusammenarbeit mit dem Behinderten- und Rehabilitations-Sportverband und Special Olympics MV bei den Landesspielen. Die Wismarer Werkstätten belegen die Teilnahme ihrer Sportlerinnen und Sportler an den Nationalen Spielen 2026.",
    open: "Weitere gemeinsame Angebote für Breiten-, Leistungs- und Gesundheitssport sowie Daten zu Zugang und Kapazitäten.",
    relatedSources: [
      ["Wismarer Werkstätten · Teilnahme an den Nationalen Spielen", "https://www.wismarer-werkstaetten.de/aktuelles/305"],
      ["Land · Sportförderung und Stützpunkte", "https://land-mv.de/seite/sportfoerderung-und-bundesstuetzpunkte"]
    ]
  }],
  "MV26-06-132": [{
    date: "2026-12-15",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "Das Landesförderinstitut führt ein Antragsverfahren für Sanierung, Umbau und Erweiterung kommunaler und vereinseigener Sportstätten. Das Merkblatt nennt die Anforderungen an barrierefreies Bauen.",
    sourceTitle: "Landesförderinstitut · Sportstättenförderung",
    url: "https://www.lfi-mv.de/foerderfinder/sportstaettenfoerderung/",
    evidence: "Das Landesförderinstitut führt ein Antragsverfahren für Sanierung, Umbau und Erweiterung kommunaler und vereinseigener Sportstätten. Das Merkblatt nennt die Anforderungen an barrierefreies Bauen. Offen sind eine Übersicht bewilligter und abgeschlossener Vorhaben sowie Belege dazu, welche Barrieren abgebaut und welche Kapazitäten erweitert wurden.",
    status: "partial",
    reason: "Das Landesförderinstitut führt ein Antragsverfahren für Sanierung, Umbau und Erweiterung kommunaler und vereinseigener Sportstätten. Das Merkblatt nennt die Anforderungen an barrierefreies Bauen.",
    open: "Eine Übersicht bewilligter und abgeschlossener Vorhaben sowie Belege dazu, welche Barrieren abgebaut und welche Kapazitäten erweitert wurden.",
    relatedSources: [
      ["Landesförderinstitut · Anforderungen an Barrierefreiheit", "https://www.lfi-mv.de/export/sites/lfi/.galleries/sportstaettenfoerderung/merkblatt-zur-sportinfrrl.pdf#page=1"]
    ]
  }],
  "MV26-06-134": [{
    date: "2026-12-15",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "Die DLRG dokumentiert das landesfinanzierte Kursangebot „MV kann schwimmen!“ 2026. Die Bildungsbroschüre des Landessportbunds führt eine Fachausbildung im Schwimmen und Rettungsschwimmen auf.",
    sourceTitle: "DLRG · Kursangebot 2026",
    url: "https://mv.dlrg.de/lehrgaenge/schwimmausbildung/mv-kann-schwimmen/",
    evidence: "Die DLRG dokumentiert das landesfinanzierte Kursangebot „MV kann schwimmen!“ 2026. Die Bildungsbroschüre des Landessportbunds führt eine Fachausbildung im Schwimmen und Rettungsschwimmen auf. Offen sind die Zahl erreichter Kinder, regionale Versorgungslücken und die Zahl neu qualifizierter Personen, die tatsächlich Schwimmkurse leiten.",
    status: "partial",
    reason: "Die DLRG dokumentiert das landesfinanzierte Kursangebot „MV kann schwimmen!“ 2026. Die Bildungsbroschüre des Landessportbunds führt eine Fachausbildung im Schwimmen und Rettungsschwimmen auf.",
    open: "Die Zahl erreichter Kinder, regionale Versorgungslücken und die Zahl neu qualifizierter Personen, die tatsächlich Schwimmkurse leiten.",
    relatedSources: [
      ["Landessportbund · Qualifizierungsangebote, PDF-S. 21", "https://www.lsb-mv.de/export/sites/lsbmv/bildung-im-sport/Downloads-bildung/Bildungsbroschuere/LSB_Bildungsbroschuere_2026_end.pdf#page=21"]
    ],
    checklist: [
      { title: "Landesfinanzierte Schwimmkurse sind für 2026 dokumentiert", detail: "Die DLRG weist das landesfinanzierte Kursangebot für 2026 aus.", source: 0 },
      { title: "Ein Qualifizierungsangebot für die Schwimmausbildung ist veröffentlicht", detail: "Das Bildungsprogramm führt eine Fachausbildung im Schwimmen und Rettungsschwimmen auf.", source: 1 },
      { title: "Teilnahmen, abgeschlossene Qualifizierungen und die Zahl tatsächlich neu eingesetzter Schwimmausbildender liegen vor", detail: "Es fehlen Zahlen zu Teilnahmen, abgeschlossenen Qualifizierungen und anschließend geleiteten Kursen." }
    ]
  }],
  "MV26-06-140": [{
    date: "2026-12-15",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "Das Land dokumentiert individuelle Kaderförderung über Olympia- und Juniorteams sowie die Sicherung der Bundesstützpunkte bis Ende 2028. Der Olympiastützpunkt weist Betreuungsangebote für Kader aus.",
    sourceTitle: "Land · Individualförderung und Bundesstützpunkte",
    url: "https://land-mv.de/seite/sportfoerderung-und-bundesstuetzpunkte",
    evidence: "Das Land dokumentiert individuelle Kaderförderung über Olympia- und Juniorteams sowie die Sicherung der Bundesstützpunkte bis Ende 2028. Der Olympiastützpunkt weist Betreuungsangebote für Kader aus. Offen sind konkret auf Los Angeles ausgerichtete Förderentscheidungen für olympische und paralympische Kader und die tatsächlich erbrachten Leistungen.",
    status: "partial",
    reason: "Das Land dokumentiert individuelle Kaderförderung über Olympia- und Juniorteams sowie die Sicherung der Bundesstützpunkte bis Ende 2028. Der Olympiastützpunkt weist Betreuungsangebote für Kader aus.",
    open: "Konkret auf Los Angeles ausgerichtete Förderentscheidungen für olympische und paralympische Kader und die tatsächlich erbrachten Leistungen.",
    relatedSources: [
      ["IAT · Profil Olympiastützpunkt MV", "https://sport-iat.de/factsheets/detail/fs-mecklenburg-vorpommern/"]
    ]
  }],
  "MV26-06-141": [{
    date: "2026-12-15",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "MV unterstützte im September 2026 gemeinsam mit Nordrhein-Westfalen und Sachsen die Bewerbung KölnRheinRuhr mit Rostock-Warnemünde als Segelstandort und Markkleeberg für Kanuslalom. Die Ministerpräsidentin verwies dabei auf die vorhandene Infrastruktur, und die Landesdelegation nahm an der Auswahlveranstaltung des DOSB teil. Der DOSB wählte München mit Kiel als Segelstandort.",
    sourceTitle: "Mönchengladbach · Gemeinsame Vorstellung der Standorte",
    url: "https://www.moenchengladbach.de/aktuell-aktiv/newsroom/verkehrsmeldungen/koelnrheinruhr-setzt-auf-segelrevier-warnemuende-fuer-bewerbung-um-olympi-sche-und-paralympische-spiele",
    evidence: "MV unterstützte im September 2026 gemeinsam mit Nordrhein-Westfalen und Sachsen die Bewerbung KölnRheinRuhr mit Rostock-Warnemünde als Segelstandort und Markkleeberg für Kanuslalom. Die Ministerpräsidentin verwies dabei auf die vorhandene Infrastruktur, und die Landesdelegation nahm an der Auswahlveranstaltung des DOSB teil. Der DOSB wählte München mit Kiel als Segelstandort. Offen ist, ob die neue Landesregierung die ostdeutsche Standortforderung im weiteren Verfahren gegenüber dem DOSB oder dem Bund erneut vertritt.",
    status: "partial",
    reason: "MV unterstützte im September 2026 gemeinsam mit Nordrhein-Westfalen und Sachsen die Bewerbung KölnRheinRuhr mit Rostock-Warnemünde als Segelstandort und Markkleeberg für Kanuslalom. Die Ministerpräsidentin verwies dabei auf die vorhandene Infrastruktur, und die Landesdelegation nahm an der Auswahlveranstaltung des DOSB teil. Der DOSB wählte München mit Kiel als Segelstandort.",
    open: "Ob die neue Landesregierung die ostdeutsche Standortforderung im weiteren Verfahren gegenüber dem DOSB oder dem Bund erneut vertritt.",
    relatedSources: [
      ["Land · Teilnahme und Reaktion auf die Auswahl", "https://www.regierung-mv.de/Aktuell/?id=223850&processor=processor.sa.pressemitteilung"],
      ["DOSB · Weiteres Verfahren mit München", "https://www.dosb.de/aktuelles/news/detail/deutschland-und-die-spiele"],
      ["Rostock · Auswirkungen auf Warnemünde", "https://rathaus.rostock.de/de/rathaus/aktuelles_medien/olympia_bewerbung_rostock_respektiert_entscheidung_des_dosb/415311"]
    ]
  }],
  "MV26-06-142": [{
    date: "2026-12-15",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "Stadt und Land unterstützten die internationalen deutschen Meisterschaften im Rollstuhlfechten im Juli in Warnemünde. Der Behinderten- und Rehabilitationssportverband dokumentiert mehr als 80 teilnehmende Kinder und Jugendliche beim Talenttag in Neubrandenburg 2026. Sein Projekt „Nicht ohne uns!“ eröffnet Menschen mit geistiger Behinderung einen Weg in ehrenamtliche Trainerteams. Die Sportstättenförderung benennt Anforderungen an barrierefreies Bauen.",
    sourceTitle: "Deutscher Rollstuhl-Sportverband · Unterstützung durch Stadt und Land",
    url: "https://drs.org/2026/07/10/deutsche-meisterschaften-im-rollstuhlfechten-2026-vorbericht/",
    evidence: "Stadt und Land unterstützten die internationalen deutschen Meisterschaften im Rollstuhlfechten im Juli in Warnemünde. Der Behinderten- und Rehabilitationssportverband dokumentiert mehr als 80 teilnehmende Kinder und Jugendliche beim Talenttag in Neubrandenburg 2026. Sein Projekt „Nicht ohne uns!“ eröffnet Menschen mit geistiger Behinderung einen Weg in ehrenamtliche Trainerteams. Die Sportstättenförderung benennt Anforderungen an barrierefreies Bauen. Offen sind eine Übersicht tatsächlich beseitigter Barrieren in Sportstätten und Vereinen, die regionale Reichweite der Angebote und Nachweise darüber, wie Menschen mit Behinderungen und ihre Interessenvertretungen an Entscheidungen zur Weiterentwicklung beteiligt werden.",
    status: "partial",
    reason: "Stadt und Land unterstützten die internationalen deutschen Meisterschaften im Rollstuhlfechten im Juli in Warnemünde. Der Behinderten- und Rehabilitationssportverband dokumentiert mehr als 80 teilnehmende Kinder und Jugendliche beim Talenttag in Neubrandenburg 2026. Sein Projekt „Nicht ohne uns!“ eröffnet Menschen mit geistiger Behinderung einen Weg in ehrenamtliche Trainerteams. Die Sportstättenförderung benennt Anforderungen an barrierefreies Bauen.",
    open: "Eine Übersicht tatsächlich beseitigter Barrieren in Sportstätten und Vereinen, die regionale Reichweite der Angebote und Nachweise darüber, wie Menschen mit Behinderungen und ihre Interessenvertretungen an Entscheidungen zur Weiterentwicklung beteiligt werden.",
    relatedSources: [
      ["Deutscher Fechter-Bund · Bericht vom Wettkampf", "https://fechten.org/n/internationale-deutsche-meisterschaften-im-rollstuhlfechten-in-warnemuende-harte-gefechte-starke-gemeinschaft"],
      ["VBRS · Talenttage", "https://www.vbrs-mv.de/talenttage"],
      ["VBRS · Projekt „Nicht ohne uns!“", "https://www.vbrs-mv.de/projekt-nicht-ohne-uns"],
      ["Landesförderinstitut · Anforderungen an Sportstätten, PDF-S. 1", "https://www.lfi-mv.de/export/sites/lfi/.galleries/sportstaettenfoerderung/merkblatt-zur-sportinfrrl.pdf#page=1"]
    ],
    checklist: [
      { title: "Ein konkretes Parasportangebot mit Unterstützung des Landes ist dokumentiert", detail: "Der Deutsche Rollstuhl-Sportverband dokumentiert die Unterstützung von Stadt und Land für die Meisterschaften in Warnemünde.", source: 0 },
      { title: "Ein Ausbildungsangebot schafft eine Rolle für Menschen mit geistiger Behinderung in Trainerteams", detail: "Das Projekt des VBRS qualifiziert Menschen mit geistiger Behinderung für die Mitarbeit in Trainerteams.", source: 3 },
      { title: "Tatsächlich beseitigte Barrieren, die regionale Reichweite und die Mitsprache bei der Weiterentwicklung sind dokumentiert", detail: "Benötigt werden Daten zu beseitigten Barrieren und zur Reichweite sowie Berichte über die Beteiligung an Entscheidungen." }
    ]
  }],
  "MV26-06-143": [{
    date: "2026-12-15",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "Die Landesstrategie sieht vor, das gemeinsame Fortbildungsprojekt für Sportvereine auszuweiten. Für eine frühere Fortbildung ist die Förderung durch den Landespräventionsrat dokumentiert. Kinderschutzbund und Landessportbund bieten Vereinen über die Sportjugend kostenlose Beratung für eigene Schutzkonzepte an. Der Landessportbund berichtet über das erste Ausbildungswochenende zu Kinderrechten im September in Prora.",
    sourceTitle: "Land · Landesstrategie, Maßnahmen 18 und 19, PDF-S. 23",
    url: "https://land-mv.de/sites/default/files/2026-10/2026%20JM_Landesstrategie%20zur%20Umsetzung%20der%20Istanbul-Konvention-1.pdf#page=23",
    evidence: "Die Landesstrategie sieht vor, das gemeinsame Fortbildungsprojekt für Sportvereine auszuweiten. Für eine frühere Fortbildung ist die Förderung durch den Landespräventionsrat dokumentiert. Kinderschutzbund und Landessportbund bieten Vereinen über die Sportjugend kostenlose Beratung für eigene Schutzkonzepte an. Der Landessportbund berichtet über das erste Ausbildungswochenende zu Kinderrechten im September in Prora. Offen sind die aktuelle Landesunterstützung für die Ausweitung, die Zahl beratener Vereine nach Region und die Zahl der Vereine, die ein Schutzkonzept beschlossen haben und anwenden.",
    status: "partial",
    reason: "Die Landesstrategie sieht vor, das gemeinsame Fortbildungsprojekt für Sportvereine auszuweiten. Für eine frühere Fortbildung ist die Förderung durch den Landespräventionsrat dokumentiert. Kinderschutzbund und Landessportbund bieten Vereinen über die Sportjugend kostenlose Beratung für eigene Schutzkonzepte an. Der Landessportbund berichtet über das erste Ausbildungswochenende zu Kinderrechten im September in Prora.",
    open: "Die aktuelle Landesunterstützung für die Ausweitung, die Zahl beratener Vereine nach Region und die Zahl der Vereine, die ein Schutzkonzept beschlossen haben und anwenden.",
    relatedSources: [
      ["Landessportbund · Frühere Fortbildung mit Landesförderung, PDF-S. 5", "https://www.lsb-mv.de/export/sites/lsbmv/medien/magazin/Download-Magazin/2025/LSBMagazin_01_2025_end.pdf#page=5"],
      ["Kinderschutzbund · Beratung für Sportvereine", "https://kontiki.dksb-mv.de/fachkraefteangebot/fort-und-weiterbildung/fortbildung-ansprechperson-kinderschutz-im-verein/beratung-bei-der-entwicklung-von-schutzkonzepten"],
      ["Landessportbund · Ausbildungswochenende in Prora", "https://www.lsb-mv.de/medien/news/kinderrechte-im-sport-neue-formate-fr-eltern-und-kinder-entwickeln/"]
    ],
    checklist: [
      { title: "Sportvereine können sich kostenlos bei der Entwicklung von Schutzkonzepten beraten lassen", detail: "Der Kinderschutzbund beschreibt das kostenlose Beratungsangebot und verweist zur Buchung an die Sportjugend.", source: 2 },
      { title: "Die beteiligten Verbände dokumentieren ein durchgeführtes Ausbildungsmodul", detail: "Der Landessportbund berichtet über das erste Ausbildungswochenende im September 2026 in Prora.", source: 3 },
      { title: "Die weitere Unterstützung des Landes, die Reichweite der Beratung und angewandte Schutzkonzepte sind nachgewiesen", detail: "Offen bleiben der Umfang der weiteren Landesunterstützung, die Zahl beratener Vereine und Nachweise über angewandte Schutzkonzepte." }
    ]
  }],
  "MV26-07-006": [{
    date: "2026-12-15",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "Das Landeszentrum für Gleichstellung und Vereinbarkeit begleitet die Förderinstrumente des Landes im ESF-Plus-Programm. Das Aktionsbündnis Equal Pay Day MV dokumentiert die Zusammenarbeit von Gewerkschaft, Beratungsträgern und Gleichstellungsbeauftragten. Das Land meldet im November den Abschluss der neunten Runde des Wirtschaftsmentorings. Der statistische Ausgangswert für die Lohnlücke lag 2025 bei vier Prozent pro Arbeitsstunde.",
    sourceTitle: "Landeszentrum · Auftrag und Förderung",
    url: "https://landeszentrum-mv.de/landeszentrum/",
    evidence: "Das Landeszentrum für Gleichstellung und Vereinbarkeit begleitet die Förderinstrumente des Landes im ESF-Plus-Programm. Das Aktionsbündnis Equal Pay Day MV dokumentiert die Zusammenarbeit von Gewerkschaft, Beratungsträgern und Gleichstellungsbeauftragten. Das Land meldet im November den Abschluss der neunten Runde des Wirtschaftsmentorings. Der statistische Ausgangswert für die Lohnlücke lag 2025 bei vier Prozent pro Arbeitsstunde. Offen sind die Reichweite der Maßnahmen, Fortschritte bei der Verteilung der Sorgearbeit und konkrete Maßnahmen gegen Altersarmut von Frauen.",
    status: "partial",
    reason: "Das Landeszentrum für Gleichstellung und Vereinbarkeit begleitet die Förderinstrumente des Landes im ESF-Plus-Programm. Das Aktionsbündnis Equal Pay Day MV dokumentiert die Zusammenarbeit von Gewerkschaft, Beratungsträgern und Gleichstellungsbeauftragten. Das Land meldet im November den Abschluss der neunten Runde des Wirtschaftsmentorings. Der statistische Ausgangswert für die Lohnlücke lag 2025 bei vier Prozent pro Arbeitsstunde.",
    open: "Die Reichweite der Maßnahmen, Fortschritte bei der Verteilung der Sorgearbeit und konkrete Maßnahmen gegen Altersarmut von Frauen.",
    relatedSources: [
      ["DGB Nord · Aktionsbündnis 2026", "https://nord.dgb.de/presse/pressemitteilungen/pressemitteilung/lohnluecke-endlich-schliessen-3/"],
      ["Land · Wirtschaftsmentoring", "https://land-mv.de/aktuelles/presse/pressemitteilung/ueber-660-frauen-profitieren-seit-2018-von-wirtschaftsmentoring"],
      ["Statistisches Amt · Lohnlücke", "https://www.laiv-mv.de/Statistik/Presse-und-Service/Pressemitteilungen/?id=217934&processor=processor.sa.pressemitteilung"]
    ]
  }],
  "MV26-07-016-A": [{
    date: "2026-12-15",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "Eine wissenschaftliche Befragung der Landesverwaltung aus dem Jahr 2021 liegt im Landtagsbericht von 2022 vor. Der aktuelle Gleichstellungsplan der Landesforschungsanstalt beschreibt die Anwendung des Gesetzes und die regelmäßige Berichterstattung. In den geprüften Unterlagen ist kein neuer Auftrag zur zugesagten qualitativen Prüfung dokumentiert.",
    sourceTitle: "Landtag · Frühere Befragung und Methode, PDF-S. 25",
    url: "https://www.landtag-mv.de/fileadmin/media/Dokumente/Parlamentsdokumente/Drucksachen/8_Wahlperiode/D08-1000/Drs08-1106.pdf#page=25",
    evidence: "Eine wissenschaftliche Befragung der Landesverwaltung aus dem Jahr 2021 liegt im Landtagsbericht von 2022 vor. Der aktuelle Gleichstellungsplan der Landesforschungsanstalt beschreibt die Anwendung des Gesetzes und die regelmäßige Berichterstattung. In den geprüften Unterlagen ist kein neuer Auftrag zur zugesagten qualitativen Prüfung dokumentiert. Offen sind Auftrag, Beteiligung von Dienststellen und Gleichstellungsbeauftragten sowie der neue Ergebnisbericht.",
    status: "noEvidence",
    reason: "Eine wissenschaftliche Befragung der Landesverwaltung aus dem Jahr 2021 liegt im Landtagsbericht von 2022 vor. Der aktuelle Gleichstellungsplan der Landesforschungsanstalt beschreibt die Anwendung des Gesetzes und die regelmäßige Berichterstattung. In den geprüften Unterlagen ist kein neuer Auftrag zur zugesagten qualitativen Prüfung dokumentiert.",
    open: "Auftrag, Beteiligung von Dienststellen und Gleichstellungsbeauftragten sowie der neue Ergebnisbericht.",
    relatedSources: [
      ["Landesforschungsanstalt · Anwendung des Gesetzes", "https://www.landwirtschaft-mv.de/Service/GEP/"]
    ]
  }],
  "MV26-07-017": [{
    date: "2026-12-15",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "Die Landesforschungsanstalt für Landwirtschaft und Fischerei dokumentiert Zielvereinbarungen mit dem zuständigen Ministerium, die Erhebung nach Geschlecht und jährliche Fortschrittskontrollen. Der Landtagsbericht bietet frühere Vergleichsdaten für die Landesverwaltung.",
    sourceTitle: "Landesforschungsanstalt · Zielvereinbarungen und Kontrolle",
    url: "https://www.landwirtschaft-mv.de/Service/GEP/",
    evidence: "Die Landesforschungsanstalt für Landwirtschaft und Fischerei dokumentiert Zielvereinbarungen mit dem zuständigen Ministerium, die Erhebung nach Geschlecht und jährliche Fortschrittskontrollen. Der Landtagsbericht bietet frühere Vergleichsdaten für die Landesverwaltung. Offen sind vergleichbare Zielvereinbarungen und aktuelle Zeitreihen nach Führungsebene für die weiteren Ressorts, Landesbetriebe und Unternehmen mit Landesbeteiligung.",
    status: "partial",
    reason: "Die Landesforschungsanstalt für Landwirtschaft und Fischerei dokumentiert Zielvereinbarungen mit dem zuständigen Ministerium, die Erhebung nach Geschlecht und jährliche Fortschrittskontrollen. Der Landtagsbericht bietet frühere Vergleichsdaten für die Landesverwaltung.",
    open: "Vergleichbare Zielvereinbarungen und aktuelle Zeitreihen nach Führungsebene für die weiteren Ressorts, Landesbetriebe und Unternehmen mit Landesbeteiligung.",
    relatedSources: [
      ["Landtag · Früherer Gleichstellungsbericht", "https://www.landtag-mv.de/fileadmin/media/Dokumente/Parlamentsdokumente/Drucksachen/8_Wahlperiode/D08-1000/Drs08-1106.pdf#page=1"]
    ],
    checklist: [
      { title: "Eine Landesstelle dokumentiert Zielvereinbarungen und jährliche Fortschrittskontrollen", detail: "Die Landesforschungsanstalt beschreibt mit dem zuständigen Ministerium vereinbarte Zielquoten und eine jährliche Fortschrittskontrolle.", source: 0 },
      { title: "Zielvereinbarungen liegen auch für die weiteren Ressorts, Landesbetriebe und Unternehmen mit Landesbeteiligung vor", detail: "Offen bleibt, wie breit solche Vereinbarungen über die dokumentierte Landesstelle hinaus angewendet werden." },
      { title: "Vergleichbare Zeitreihen zeigen, wie sich der Frauenanteil je Führungsebene entwickelt", detail: "Benötigt werden vergleichbare Daten zum Frauenanteil über mehrere Jahre und Führungsebenen." }
    ]
  }],
  "MV26-07-018": [{
    date: "2026-12-15",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "Das Land machte Kommunalpolitikerinnen im März 2026 öffentlich sichtbar. Der Land-Frauenverband dokumentiert im Durchgang 2025/2026 die Qualifizierung einer Multiplikatorin aus MV für Kommunalpolitik. Der Landtag weist für Oktober 2026 einen Ausgangsstand von 25 Frauen unter 71 Abgeordneten aus.",
    sourceTitle: "Land · Frauentag mit Schwerpunkt Kommunalpolitik",
    url: "https://www.regierung-mv.de/Landesregierung/stk/Frauentag-2026",
    evidence: "Das Land machte Kommunalpolitikerinnen im März 2026 öffentlich sichtbar. Der Land-Frauenverband dokumentiert im Durchgang 2025/2026 die Qualifizierung einer Multiplikatorin aus MV für Kommunalpolitik. Der Landtag weist für Oktober 2026 einen Ausgangsstand von 25 Frauen unter 71 Abgeordneten aus. Offen sind weitere Maßnahmen des Landes zur Unterstützung von Kandidaturen sowie vergleichbare Daten zu Kandidaturen, Mandaten und politischen Leitungsämtern auf Landes- und Kommunalebene.",
    status: "partial",
    reason: "Das Land machte Kommunalpolitikerinnen im März 2026 öffentlich sichtbar. Der Land-Frauenverband dokumentiert im Durchgang 2025/2026 die Qualifizierung einer Multiplikatorin aus MV für Kommunalpolitik. Der Landtag weist für Oktober 2026 einen Ausgangsstand von 25 Frauen unter 71 Abgeordneten aus.",
    open: "Weitere Maßnahmen des Landes zur Unterstützung von Kandidaturen sowie vergleichbare Daten zu Kandidaturen, Mandaten und politischen Leitungsämtern auf Landes- und Kommunalebene.",
    relatedSources: [
      ["Land-Frauenverband · Frauen.Vielfalt.Politik", "https://landfrauen-mv.de/projekte/frauenvielfaltpolitik"],
      ["Landtag · Sitzordnung mit Statistik, PDF-S. 1", "https://www.landtag-mv.de/fileadmin/Publikationen/Publikationen_Aktuell/Final_Sitzplan_Okt26pdf.pdf#page=1"]
    ]
  }],
  "MV26-07-020": [{
    date: "2026-12-15",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "Das Landeskonzept ermöglicht die Teilnahme bereits ab Klasse 7. Die Landeskoordination sammelte 2026 Rückmeldungen zur Durchführung der Aktionstage, und der Landkreis Vorpommern-Rügen dokumentiert eine regionale Befragung zu Teilnahmehürden. Diese Befunde können in die Prüfung eingehen. In den geprüften Quellen ist kein Auftrag zur Prüfung einer Pflichtteilnahme in Klasse 9 belegt.",
    sourceTitle: "Land · Konzept zur beruflichen Orientierung, PDF-S. 13",
    url: "https://land-mv.de/sites/default/files/documents/250707_NEU_BO-Konzept011225.pdf#page=13",
    evidence: "Das Landeskonzept ermöglicht die Teilnahme bereits ab Klasse 7. Die Landeskoordination sammelte 2026 Rückmeldungen zur Durchführung der Aktionstage, und der Landkreis Vorpommern-Rügen dokumentiert eine regionale Befragung zu Teilnahmehürden. Diese Befunde können in die Prüfung eingehen. In den geprüften Quellen ist kein Auftrag zur Prüfung einer Pflichtteilnahme in Klasse 9 belegt. Offen sind der konkrete Prüfauftrag und ein Ergebnis zu Rechtsgrundlage, Organisation und verfügbaren Plätzen.",
    status: "noEvidence",
    reason: "Das Landeskonzept ermöglicht die Teilnahme bereits ab Klasse 7. Die Landeskoordination sammelte 2026 Rückmeldungen zur Durchführung der Aktionstage, und der Landkreis Vorpommern-Rügen dokumentiert eine regionale Befragung zu Teilnahmehürden. Diese Befunde können in die Prüfung eingehen. In den geprüften Quellen ist kein Auftrag zur Prüfung einer Pflichtteilnahme in Klasse 9 belegt.",
    open: "Der konkrete Prüfauftrag und ein Ergebnis zu Rechtsgrundlage, Organisation und verfügbaren Plätzen.",
    relatedSources: [
      ["Bildungsserver · Befragung zur Durchführung", "https://www.lehrer-mv.de/aktuelles/girls-und-boys-day-umfrage/"],
      ["Landkreis · Befunde zu Teilnahmehürden", "https://www.lk-vr.de/Willkommen/Aktuelles/Girls-Day-und-Boys-Day-2026-Gemeinsam-f%C3%BCr-eine-faire-Berufsorientierung-im-Landkreis-Vorpommern-R%C3%BCgen.php?FID=3034.45532.1&ModID=255"]
    ]
  }],
  "MV26-07-022": [{
    date: "2026-12-15",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "Die über das ESF-Plus-Programm des Landes geförderte Landeskoordination unterstützt die berufliche Orientierung. Die Fakultät für Informatik und Elektrotechnik der Universität Rostock dokumentiert konkrete Angebote zum Girls’Day 2026. Das Landeszentrum ergänzte dies beim Digitalkongress NØRD durch ein Format über berufliche Chancen von Frauen im digitalen Wandel.",
    sourceTitle: "Landeskoordination · Durchführung und Förderung",
    url: "https://www.bementee-mv.de/de/veranstaltungstermine",
    evidence: "Die über das ESF-Plus-Programm des Landes geförderte Landeskoordination unterstützt die berufliche Orientierung. Die Fakultät für Informatik und Elektrotechnik der Universität Rostock dokumentiert konkrete Angebote zum Girls’Day 2026. Das Landeszentrum ergänzte dies beim Digitalkongress NØRD durch ein Format über berufliche Chancen von Frauen im digitalen Wandel. Offen sind die Reichweite dieser Angebote und weitere Nachweise zu Übergängen in IT-Ausbildung, IT-Studium und Beschäftigung in der Informations- und Kommunikationstechnik.",
    status: "partial",
    reason: "Die über das ESF-Plus-Programm des Landes geförderte Landeskoordination unterstützt die berufliche Orientierung. Die Fakultät für Informatik und Elektrotechnik der Universität Rostock dokumentiert konkrete Angebote zum Girls’Day 2026. Das Landeszentrum ergänzte dies beim Digitalkongress NØRD durch ein Format über berufliche Chancen von Frauen im digitalen Wandel.",
    open: "Die Reichweite dieser Angebote und weitere Nachweise zu Übergängen in IT-Ausbildung, IT-Studium und Beschäftigung in der Informations- und Kommunikationstechnik.",
    relatedSources: [
      ["Universität Rostock · Girls’Day an der Fakultät", "https://www.ief.uni-rostock.de/en/studieninteressierte/oeffentliche-veranstaltungen/girlsday-/-boysday/"],
      ["Digitales MV · Kongressprogramm", "https://www.digitalesmv.de/noerd/programm"]
    ],
    checklist: [
      { title: "Ein konkretes Angebot für Mädchen zur Berufsorientierung in Informatik und Technik ist dokumentiert", detail: "Die Fakultät für Informatik und Elektrotechnik der Universität Rostock dokumentiert ihren Girls’Day 2026.", source: 1 },
      { title: "Ein Format für Frauen zu beruflichen Chancen im digitalen Wandel ist im Kongressprogramm dokumentiert", detail: "Das Programm führt den Beitrag des Landeszentrums zu den Chancen von Frauen in der digitalen Arbeitswelt auf.", source: 2 },
      { title: "Reichweite und Übergänge in IT-Ausbildung, IT-Studium oder Beschäftigung sind dokumentiert", detail: "Benötigt werden Zahlen zu erreichten Teilnehmerinnen und zu anschließenden Ausbildungs-, Studien- und Berufswegen." }
    ]
  }],
  "MV26-07-025": [{
    date: "2026-12-15",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "Das Land dokumentiert eine weitere Runde des branchenübergreifenden Wirtschaftsmentorings. Das landesweite Mentoring-Netzwerk verbindet Angebote in Wirtschaft, Wissenschaft, Verwaltung und Kunst. Die Landesstrategie zum Ehrenamt beschreibt das bestehende Netz der Landfrauen im ländlichen Raum.",
    sourceTitle: "Land · Abschluss der Mentoringrunde",
    url: "https://land-mv.de/aktuelles/presse/pressemitteilung/ueber-660-frauen-profitieren-seit-2018-von-wirtschaftsmentoring",
    evidence: "Das Land dokumentiert eine weitere Runde des branchenübergreifenden Wirtschaftsmentorings. Das landesweite Mentoring-Netzwerk verbindet Angebote in Wirtschaft, Wissenschaft, Verwaltung und Kunst. Die Landesstrategie zum Ehrenamt beschreibt das bestehende Netz der Landfrauen im ländlichen Raum. Offen sind neu geschaffene Vernetzungsangebote oder zusätzliche Förderungen insbesondere für Frauen in landwirtschaftlichen Betrieben sowie vergleichbare Angaben zur Reichweite und zu dauerhaften Kooperationen.",
    status: "partial",
    reason: "Das Land dokumentiert eine weitere Runde des branchenübergreifenden Wirtschaftsmentorings. Das landesweite Mentoring-Netzwerk verbindet Angebote in Wirtschaft, Wissenschaft, Verwaltung und Kunst. Die Landesstrategie zum Ehrenamt beschreibt das bestehende Netz der Landfrauen im ländlichen Raum.",
    open: "Neu geschaffene Vernetzungsangebote oder zusätzliche Förderungen insbesondere für Frauen in landwirtschaftlichen Betrieben sowie vergleichbare Angaben zur Reichweite und zu dauerhaften Kooperationen.",
    relatedSources: [
      ["Mentoring in MV · Beteiligte Programme", "https://mentoring-mv.de/ueber-uns"],
      ["Land · Engagementstrategie, PDF-S. 63", "https://land-mv.de/sites/default/files/2026-10/Engagementstrategie%2BMV%2B_Gemeinsam%2Bden%2BWandel%2Bgestalten_finale%2BVersion.pdf#page=63"]
    ],
    checklist: [
      { title: "Die Durchführung einer weiteren Wirtschaftsmentoring-Runde ist belegt", detail: "Das Land meldet den Abschluss der neunten Runde des Programms „Aufstieg in Unternehmen“.", source: 0 },
      { title: "Ein gemeinsames Netzwerk führt Programme aus Wirtschaft, Wissenschaft, Verwaltung und Kunst zusammen", detail: "Das landesweite Mentoring-Netzwerk beschreibt seine branchenübergreifende Zusammenarbeit.", source: 1 },
      { title: "Neue Vernetzungsangebote für Frauen in der Landwirtschaft und Daten zur Reichweite der Zusammenarbeit liegen vor", detail: "Offen bleiben zusätzliche Angebote speziell für Frauen in landwirtschaftlichen Betrieben und vergleichbare Angaben zur Nutzung." }
    ]
  }],
  "MV26-07-035": [{
    date: "2026-12-15",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "MV hat im September für den barrierearmen Ausbau des Hilfenetzes ein Antragsverfahren eröffnet. Nach Angaben des Landes stehen dafür fünf Millionen Euro aus dem Sondervermögen des Bundes zur Verfügung. Die Landesstrategie dokumentiert als Ausgangsstand neun Frauenschutzhäuser und Kinder- und Jugendberatung bei den Interventionsstellen.",
    sourceTitle: "Land · Investitionsmittel und Antragsstart",
    url: "https://land-mv.de/aktuelles/presse/pressemitteilung/ausbau-der-frauenschutzhaeuser-mv-kann-beginnen",
    evidence: "MV hat im September für den barrierearmen Ausbau des Hilfenetzes ein Antragsverfahren eröffnet. Nach Angaben des Landes stehen dafür fünf Millionen Euro aus dem Sondervermögen des Bundes zur Verfügung. Die Landesstrategie dokumentiert als Ausgangsstand neun Frauenschutzhäuser und Kinder- und Jugendberatung bei den Interventionsstellen. Offen sind die bewilligten und fertiggestellten Vorhaben, zusätzliche Unterstützung für Minderjährige in den Häusern und der Nachweis, welche Beratungsangebote für besonders gefährdete Gruppen in welchen Regionen hinzugekommen sind.",
    status: "partial",
    reason: "MV hat im September für den barrierearmen Ausbau des Hilfenetzes ein Antragsverfahren eröffnet. Nach Angaben des Landes stehen dafür fünf Millionen Euro aus dem Sondervermögen des Bundes zur Verfügung. Die Landesstrategie dokumentiert als Ausgangsstand neun Frauenschutzhäuser und Kinder- und Jugendberatung bei den Interventionsstellen.",
    open: "Die bewilligten und fertiggestellten Vorhaben, zusätzliche Unterstützung für Minderjährige in den Häusern und der Nachweis, welche Beratungsangebote für besonders gefährdete Gruppen in welchen Regionen hinzugekommen sind.",
    relatedSources: [
      ["Land · Ausgangsstand des Hilfenetzes, PDF-S. 29", "https://land-mv.de/sites/default/files/2026-10/2026%20JM_Landesstrategie%20zur%20Umsetzung%20der%20Istanbul-Konvention-1.pdf#page=29"],
      ["Frauenhauskoordinierung · Landesprofil MV, PDF-S. 31", "https://www.frauenhauskoordinierung.de/fileadmin/redakteure/Publikationen/Statistik/Camino_Auswertung___8_GewHG_17.11.2026_final.pdf#page=31"]
    ],
    checklist: [
      { title: "Ein Investitionsprogramm für einen barrierearmen Ausbau ist zur Antragstellung geöffnet", detail: "Das Land hat die Antragstellung für Mittel zum barrierearmen Ausbau des Hilfenetzes eröffnet.", source: 0 },
      { title: "Zusätzliche Unterstützungsangebote für Kinder und Jugendliche in Frauenschutzhäusern sind in Betrieb", detail: "Offen ist, welche zusätzlichen Hilfen für Minderjährige in den Häusern tatsächlich verfügbar sind." },
      { title: "Ausgebaute Interventions- und Beratungsangebote für besonders gefährdete Gruppen und ihre regionale Reichweite sind dokumentiert", detail: "Benötigt werden Angaben zu neuen Angeboten, Zielgruppen und den Regionen, die davon profitieren." }
    ]
  }],
  "MV26-07-036": [{
    date: "2026-12-15",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "Im Februar 2025 unterstützte MV einen hessischen Entschließungsantrag im Bundesrat. Die Ministerpräsidentin forderte eine dauerhafte Bundesbeteiligung über 2036 hinaus, die mit den Kosten mitwächst. Die Landesregierung nennt in der Begründung ihres Ausführungsgesetzes weiterhin zehn Jahre Bundesbeteiligung ab 2027.",
    sourceTitle: "Bundesrat · Rede und Unterstützung des Antrags, PDF-S. 18–19",
    url: "https://dserver.bundestag.de/brp/1051.pdf#page=18",
    evidence: "Im Februar 2025 unterstützte MV einen hessischen Entschließungsantrag im Bundesrat. Die Ministerpräsidentin forderte eine dauerhafte Bundesbeteiligung über 2036 hinaus, die mit den Kosten mitwächst. Die Landesregierung nennt in der Begründung ihres Ausführungsgesetzes weiterhin zehn Jahre Bundesbeteiligung ab 2027. Offen sind ein erneuter Vorstoß von MV in der laufenden Wahlperiode zur Höhe und Dauer der Finanzierung sowie eine entsprechende Entscheidung des Bundes.",
    status: "partial",
    reason: "Im Februar 2025 unterstützte MV einen hessischen Entschließungsantrag im Bundesrat. Die Ministerpräsidentin forderte eine dauerhafte Bundesbeteiligung über 2036 hinaus, die mit den Kosten mitwächst. Die Landesregierung nennt in der Begründung ihres Ausführungsgesetzes weiterhin zehn Jahre Bundesbeteiligung ab 2027.",
    open: "Ein erneuter Vorstoß von MV in der laufenden Wahlperiode zur Höhe und Dauer der Finanzierung sowie eine entsprechende Entscheidung des Bundes.",
    relatedSources: [
      ["Staatskanzlei · Landesposition", "https://www.regierung-mv.de/Landesregierung/em/Aktuell/?id=208589&processor=processor.sa.pressemitteilung"],
      ["Landtag · Bisher vorgesehene Finanzierung, PDF-S. 4", "https://www.dokumentation.landtag-mv.de/parldok/dokument/71450#page=4"]
    ]
  }],
  "MV26-07-038": [{
    date: "2026-12-15",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "Der Landtag unterstützte im November 2025 eine Reform zur sexuellen Belästigung ohne Körperkontakt. Das Bundesjustizministerium legte im November 2026 einen Referentenentwurf vor, der auch längere Verjährungsfristen für Vergewaltigungen und höhere Mindeststrafen für bestimmte schwere Fälle vorsieht.",
    sourceTitle: "Landtag · Debatte vom 14. November 2025, PDF-S. 53–55",
    url: "https://www.dokumentation.landtag-mv.de/parldok/dokument/68381#page=53",
    evidence: "Der Landtag unterstützte im November 2025 eine Reform zur sexuellen Belästigung ohne Körperkontakt. Das Bundesjustizministerium legte im November 2026 einen Referentenentwurf vor, der auch längere Verjährungsfristen für Vergewaltigungen und höhere Mindeststrafen für bestimmte schwere Fälle vorsieht. Offen bleibt eine dokumentierte Stellungnahme oder Initiative von MV gegenüber dem Bund zum aktuellen Gesamtentwurf, insbesondere zur Verjährung und zu den vorgeschlagenen Strafverschärfungen. Auch die Entscheidung des Bundes steht aus.",
    status: "partial",
    reason: "Der Landtag unterstützte im November 2025 eine Reform zur sexuellen Belästigung ohne Körperkontakt. Das Bundesjustizministerium legte im November 2026 einen Referentenentwurf vor, der auch längere Verjährungsfristen für Vergewaltigungen und höhere Mindeststrafen für bestimmte schwere Fälle vorsieht.",
    open: "Eine dokumentierte Stellungnahme oder Initiative von MV gegenüber dem Bund zum aktuellen Gesamtentwurf, insbesondere zur Verjährung und zu den vorgeschlagenen Strafverschärfungen. Auch die Entscheidung des Bundes steht aus.",
    relatedSources: [
      ["Bundesregierung · Vorstellung des Referentenentwurfs", "https://www.bundesregierung.de/breg-de/aktuelles/regierungspressekonferenz-vom-2-november-2026-2459530"]
    ]
  }],
  "MV26-07-041": [{
    date: "2026-12-15",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "MV hat im März 2026 eine Entschließung für ein digitales Gewaltschutzgesetz in den Bundesrat eingebracht. Der Bundesrat hat sie angenommen. MV hat anschließend öffentlich den Entwurf der Bundesregierung mit stärkeren Rechten für Betroffene und zusätzlichen Straftatbeständen unterstützt. Die Bundestagsdrucksache 21/9650 liegt seit 9. Dezember vor.",
    sourceTitle: "Bundesrat · Antrag MV, Drucksache 170/26",
    url: "https://dserver.bundestag.de/brd/2026/0170-26.pdf#page=1",
    evidence: "MV hat im März 2026 eine Entschließung für ein digitales Gewaltschutzgesetz in den Bundesrat eingebracht. Der Bundesrat hat sie angenommen. MV hat anschließend öffentlich den Entwurf der Bundesregierung mit stärkeren Rechten für Betroffene und zusätzlichen Straftatbeständen unterstützt. Die Bundestagsdrucksache 21/9650 liegt seit 9. Dezember vor. Offen sind die Beratungen im Bundestag, die endgültige Fassung und das Inkrafttreten.",
    status: "done",
    reason: "MV hat im März 2026 eine Entschließung für ein digitales Gewaltschutzgesetz in den Bundesrat eingebracht. Der Bundesrat hat sie angenommen. MV hat anschließend öffentlich den Entwurf der Bundesregierung mit stärkeren Rechten für Betroffene und zusätzlichen Straftatbeständen unterstützt. Die Bundestagsdrucksache 21/9650 liegt seit 9. Dezember vor.",
    open: "Die Beratungen im Bundestag, die endgültige Fassung und das Inkrafttreten.",
    relatedSources: [
      ["Land · Unterstützung des Bundesentwurfs", "https://mecklenburg-vorpommern.de/aktuelles/presse/pressemitteilung/mv-wirkt-gesetzentwurf-gegen-digitale-gewalt-vorgelegt"],
      ["Bundestag · Verfahrensstand vom 14. Dezember", "https://www.bundestag.de/presse/hib/kurzmeldungen-1244984"]
    ],
    checklist: [
      { title: "MV hat eine Entschließung für das Gesetz in den Bundesrat eingebracht", detail: "Drucksache 170/26 dokumentiert den Antrag Mecklenburg-Vorpommerns an den Bundesrat.", source: 0 },
      { title: "Das Land hat einen konkreten Bundesentwurf mit stärkeren Rechten für Betroffene und zusätzlichen Straftatbeständen unterstützt", detail: "Die Landesregierung befürwortet die vorgeschlagenen Rechte für Betroffene und das Schließen von Strafbarkeitslücken.", source: 1 }
    ]
  }],
  "MV26-07-045": [{
    date: "2026-12-15",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "Das Familienportal MV informiert zum beruflichen Wiedereinstieg. Das Bundesarbeitsministerium erklärt den bereits bestehenden Weg über die Brückenteilzeit und die Rückkehr zur vorherigen Arbeitszeit für Beschäftigte, welche die Voraussetzungen erfüllen. In den geprüften Unterlagen ist kein konkreter Vorstoß der Landesregierung an den Bund zu einem stärkeren Rückkehrrecht nach der Schwangerschaft belegt.",
    sourceTitle: "Familieninfo MV · Wiedereinstieg nach Elternzeit",
    url: "https://www.familieninfo-mv.de/artikel/wiedereinstieg-in-den-beruf/",
    evidence: "Das Familienportal MV informiert zum beruflichen Wiedereinstieg. Das Bundesarbeitsministerium erklärt den bereits bestehenden Weg über die Brückenteilzeit und die Rückkehr zur vorherigen Arbeitszeit für Beschäftigte, welche die Voraussetzungen erfüllen. In den geprüften Unterlagen ist kein konkreter Vorstoß der Landesregierung an den Bund zu einem stärkeren Rückkehrrecht nach der Schwangerschaft belegt. Offen sind eine dokumentierte Forderung des Landes und die vorgeschlagenen Änderungen am Arbeitsrecht.",
    status: "noEvidence",
    reason: "Das Familienportal MV informiert zum beruflichen Wiedereinstieg. Das Bundesarbeitsministerium erklärt den bereits bestehenden Weg über die Brückenteilzeit und die Rückkehr zur vorherigen Arbeitszeit für Beschäftigte, welche die Voraussetzungen erfüllen. In den geprüften Unterlagen ist kein konkreter Vorstoß der Landesregierung an den Bund zu einem stärkeren Rückkehrrecht nach der Schwangerschaft belegt.",
    open: "Eine dokumentierte Forderung des Landes und die vorgeschlagenen Änderungen am Arbeitsrecht.",
    relatedSources: [
      ["Bundesarbeitsministerium · Bestehende Brückenteilzeit", "https://www.bmas.de/DE/Arbeit/Arbeitsrecht/Teilzeit-flexible-Arbeitszeit/Teilzeit/Fragen-und-Antworten-Brueckenteilzeit/faq-brueckenteilzeit.html"],
      ["Land · Verzeichnis der Bundesratsanträge", "https://land-mv.de/seite/antraege-und-laenderinitiativen-mv-im-bundesrat"]
    ]
  }],
  "MV26-07-046": [{
    date: "2026-12-15",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "Die frühere Justizministerin warb auf der Justizministerkonferenz für eine Neuregelung außerhalb des Strafrechts und bekräftigte diese Position im Juni 2026. Das dokumentiert den politischen Vorlauf. Im Landesverzeichnis und in den geprüften Bundesratsunterlagen findet sich keine eingebrachte Vorlage, die die zugesagte Entkriminalisierung sowie den Zugang und das Recht auf Konfliktberatung zusammen regelt.",
    sourceTitle: "Land · Reformposition zur Justizministerkonferenz 2026",
    url: "https://www.regierung-mv.de/Landesregierung/em/Aktuell/?id=220902&processor=processor.sa.pressemitteilung",
    evidence: "Die frühere Justizministerin warb auf der Justizministerkonferenz für eine Neuregelung außerhalb des Strafrechts und bekräftigte diese Position im Juni 2026. Das dokumentiert den politischen Vorlauf. Im Landesverzeichnis und in den geprüften Bundesratsunterlagen findet sich keine eingebrachte Vorlage, die die zugesagte Entkriminalisierung sowie den Zugang und das Recht auf Konfliktberatung zusammen regelt. Offen ist die entsprechende Bundesratsdrucksache mit MV als Antragsteller oder Mitantragsteller.",
    status: "noEvidence",
    reason: "Die frühere Justizministerin warb auf der Justizministerkonferenz für eine Neuregelung außerhalb des Strafrechts und bekräftigte diese Position im Juni 2026. Das dokumentiert den politischen Vorlauf. Im Landesverzeichnis und in den geprüften Bundesratsunterlagen findet sich keine eingebrachte Vorlage, die die zugesagte Entkriminalisierung sowie den Zugang und das Recht auf Konfliktberatung zusammen regelt.",
    open: "Die entsprechende Bundesratsdrucksache mit MV als Antragsteller oder Mitantragsteller.",
    relatedSources: [
      ["NDR · Ergebnis des Vorstoßes auf der Justizministerkonferenz 2025", "https://www.ndr.de/nachrichten/mecklenburg-vorpommern/justizministerin-bernhardt-mit-reform-vorschlag-zu-218-gescheitert%2Cparagraf218-104.html"],
      ["Land · Verzeichnis der Bundesratsanträge", "https://land-mv.de/seite/antraege-und-laenderinitiativen-mv-im-bundesrat"]
    ]
  }],
  "MV26-08-012": [{
    date: "2026-12-15",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "Die Landesregierung berichtete im September 2025 dem Landtag, sie habe sich beim Bund wiederholt für eine Lösung eingesetzt. Eine Einigung sei ausgeblieben. Die Förderung aus dem kommunalen Entschuldungsfonds trägt Altschulden von Gemeinden und kommunalen Wohnungsunternehmen ab. Im Bundestag beantragte die Linksfraktion 2026 auch eine Entlastung der Genossenschaften.",
    sourceTitle: "Landtag · Antwort der Landesregierung, PDF-S. 6",
    url: "https://www.dokumentation.landtag-mv.de/parldok/dokument/65481/8_5176_kosten_der_dekarbonisierung_des_wohnungsbestandes_in_mecklenburg_vorpommern#page=6",
    evidence: "Die Landesregierung berichtete im September 2025 dem Landtag, sie habe sich beim Bund wiederholt für eine Lösung eingesetzt. Eine Einigung sei ausgeblieben. Die Förderung aus dem kommunalen Entschuldungsfonds trägt Altschulden von Gemeinden und kommunalen Wohnungsunternehmen ab. Im Bundestag beantragte die Linksfraktion 2026 auch eine Entlastung der Genossenschaften. Offen sind ein konkret dokumentierter neuer Vorstoß Mecklenburg-Vorpommerns beim Bund, die Ausgestaltung der Entlastung für Genossenschaften und die Entscheidung des Bundes.",
    status: "partial",
    reason: "Die Landesregierung berichtete im September 2025 dem Landtag, sie habe sich beim Bund wiederholt für eine Lösung eingesetzt. Eine Einigung sei ausgeblieben. Die Förderung aus dem kommunalen Entschuldungsfonds trägt Altschulden von Gemeinden und kommunalen Wohnungsunternehmen ab. Im Bundestag beantragte die Linksfraktion 2026 auch eine Entlastung der Genossenschaften.",
    open: "Ein konkret dokumentierter neuer Vorstoß Mecklenburg-Vorpommerns beim Bund, die Ausgestaltung der Entlastung für Genossenschaften und die Entscheidung des Bundes.",
    relatedSources: [
      ["Land · Kommunaler Entschuldungsfonds", "https://www.regierung-mv.de/Landesregierung/im/Kommunales/Wohnungsbau-Altschulden/"],
      ["Bundestag · Antrag der Linksfraktion", "https://www.bundestag.de/dokumente/textarchiv/2026/kw26-de-laender-kommunalentlastungsgesetz-1184350"]
    ]
  }],
  "MV26-08-016": [{
    date: "2026-12-15",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "MV hat die Bundesratsdrucksache 606/24 mitbeantragt. Sie sollte die Mietpreisbremse verlängern und die Begründungen für die Ausweisung angespannter Wohnungsmärkte präzisieren. Die Bundesregierung brachte 2026 einen eigenen Entwurf unter anderem zur Kurzzeitvermietung und zu Möblierungszuschlägen ein.",
    sourceTitle: "Bundesrat · Gemeinsamer Gesetzesantrag 606/24, PDF-S. 3",
    url: "https://dserver.bundestag.de/brd/2024/0606-24.pdf#page=3",
    evidence: "MV hat die Bundesratsdrucksache 606/24 mitbeantragt. Sie sollte die Mietpreisbremse verlängern und die Begründungen für die Ausweisung angespannter Wohnungsmärkte präzisieren. Die Bundesregierung brachte 2026 einen eigenen Entwurf unter anderem zur Kurzzeitvermietung und zu Möblierungszuschlägen ein. Offen ist die im Vertrag zugesagte weitergehende Initiative Mecklenburg-Vorpommerns zur Ausgestaltung, Durchsetzung und Rechtssicherheit der Mietpreisbremse.",
    status: "partial",
    reason: "MV hat die Bundesratsdrucksache 606/24 mitbeantragt. Sie sollte die Mietpreisbremse verlängern und die Begründungen für die Ausweisung angespannter Wohnungsmärkte präzisieren. Die Bundesregierung brachte 2026 einen eigenen Entwurf unter anderem zur Kurzzeitvermietung und zu Möblierungszuschlägen ein.",
    open: "Die im Vertrag zugesagte weitergehende Initiative Mecklenburg-Vorpommerns zur Ausgestaltung, Durchsetzung und Rechtssicherheit der Mietpreisbremse.",
    relatedSources: [
      ["Bundestag · Verfahren zum Regierungsentwurf 21/6807", "https://dip.bundestag.de/vorgang/334559"]
    ]
  }],
  "MV26-08-021": [{
    date: "2026-12-15",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "Die seit September 2026 geltende Richtlinie sieht Spielraum bei Grundrissen vor. Innerhalb der Flächengrenzen kann beispielsweise für Alleinerziehende ein zusätzlicher Schlafraum eingeplant werden. Mit Zustimmung der Bewilligungsbehörde kann eine Wohnung für eine Person bei geeignetem Grundriss auch kleiner als 35 Quadratmeter sein.",
    sourceTitle: "Land · Neue Richtlinie und Inkrafttreten",
    url: "https://land-mv.de/aktuelles/presse/pressemitteilung/wohnungsbau-sozial-neue-regelungen-fuer-mecklenburg-vorpommern",
    evidence: "Die seit September 2026 geltende Richtlinie sieht Spielraum bei Grundrissen vor. Innerhalb der Flächengrenzen kann beispielsweise für Alleinerziehende ein zusätzlicher Schlafraum eingeplant werden. Mit Zustimmung der Bewilligungsbehörde kann eine Wohnung für eine Person bei geeignetem Grundriss auch kleiner als 35 Quadratmeter sein. Offen ist, wie häufig diese Regeln bei Förderbewilligungen genutzt werden und welche Wohnungstypen dadurch tatsächlich entstehen.",
    status: "partial",
    reason: "Die seit September 2026 geltende Richtlinie sieht Spielraum bei Grundrissen vor. Innerhalb der Flächengrenzen kann beispielsweise für Alleinerziehende ein zusätzlicher Schlafraum eingeplant werden. Mit Zustimmung der Bewilligungsbehörde kann eine Wohnung für eine Person bei geeignetem Grundriss auch kleiner als 35 Quadratmeter sein.",
    open: "Wie häufig diese Regeln bei Förderbewilligungen genutzt werden und welche Wohnungstypen dadurch tatsächlich entstehen.",
    relatedSources: [
      ["Amtsblatt · Planungsempfehlungen, PDF-S. 7", "https://www.land-mv.de/sites/default/files/2026-12/Richtlinie_Wohnungsbau%20Sozial.pdf#page=7"],
      ["Landesförderinstitut · Antragsbedingungen", "https://www.lfi-mv.de/foerderfinder/wohnungsbau-sozial/"]
    ],
    checklist: [
      { title: "Die Förderrichtlinie erlaubt in geeigneten Fällen eine kleinere Einpersonenwohnung oder einen zusätzlichen Schlafraum innerhalb der Flächengrenzen", detail: "Die Planungsempfehlungen der Förderrichtlinie beschreiben beide Ausnahmen und ihre Voraussetzungen.", source: 1 },
      { title: "Förderbewilligungen weisen aus, welche Vorhaben von den Spielräumen Gebrauch machen", detail: "Offen ist, bei welchen Förderentscheidungen die zusätzlichen Spielräume angewandt wurden." },
      { title: "Fertigstellungen zeigen, welche bedarfsgerechten Wohnungstypen dadurch tatsächlich entstehen", detail: "Benötigt werden Angaben zu fertiggestellten Wohnungen, ihrer Größe und den tatsächlich umgesetzten Grundrissen." }
    ]
  }],
  "MV26-08-023": [{
    date: "2026-12-15",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "In Schwerin dokumentiert der Träger im inklusiven Quartier Polentzstraße 40 barrierefreie Sozialwohnungen, betreute Wohnangebote und einen Begegnungsort. Die Landgesellschaft berichtet über die Zusammenarbeit mit Stadt und Land. Das LAGuS bietet zudem gemeinsam mit den Pflegekassen eine Modellförderung bis 2028 für Unterstützung vor Ort und im Quartier an.",
    sourceTitle: "Vielfalter · Wohnquartier Polentzstraße",
    url: "https://www.vielfalter-schwerin.de/leuchttuerme",
    evidence: "In Schwerin dokumentiert der Träger im inklusiven Quartier Polentzstraße 40 barrierefreie Sozialwohnungen, betreute Wohnangebote und einen Begegnungsort. Die Landgesellschaft berichtet über die Zusammenarbeit mit Stadt und Land. Das LAGuS bietet zudem gemeinsam mit den Pflegekassen eine Modellförderung bis 2028 für Unterstützung vor Ort und im Quartier an. Offen sind weitere bewilligte Vorhaben, die regionale Abdeckung und Daten dazu, wie viele Menschen dank dieser Angebote selbstbestimmt im vertrauten Umfeld wohnen können.",
    status: "partial",
    reason: "In Schwerin dokumentiert der Träger im inklusiven Quartier Polentzstraße 40 barrierefreie Sozialwohnungen, betreute Wohnangebote und einen Begegnungsort. Die Landgesellschaft berichtet über die Zusammenarbeit mit Stadt und Land. Das LAGuS bietet zudem gemeinsam mit den Pflegekassen eine Modellförderung bis 2028 für Unterstützung vor Ort und im Quartier an.",
    open: "Weitere bewilligte Vorhaben, die regionale Abdeckung und Daten dazu, wie viele Menschen dank dieser Angebote selbstbestimmt im vertrauten Umfeld wohnen können.",
    relatedSources: [
      ["Landgesellschaft · Beteiligung von Stadt und Land, PDF-S. 1", "https://www.lgmv.de/export/sites/lgmv/dokumente/newsletter/Kommunaler-Newsletter-Nr-2-2024.pdf#page=1"],
      ["LAGuS · Modellförderung im Quartier", "https://www.lagus.mv-regierung.de/Foerderungen/MV/"]
    ],
    checklist: [
      { title: "Ein inklusives Quartier mit barrierefreien Wohnungen und betreuten Wohnangeboten ist dokumentiert", detail: "Der Träger dokumentiert im Quartier Polentzstraße 40 barrierefreie Sozialwohnungen, betreute Angebote und einen Begegnungsort.", source: 0 },
      { title: "Das Land bietet mit den Pflegekassen eine Modellförderung für Unterstützung vor Ort an", detail: "Das Landesamt beschreibt die gemeinsam mit den Pflegekassen angebotene Modellförderung bis 2028.", source: 2 },
      { title: "Bewilligte weitere Projekte, regionale Reichweite und Ergebnisse für das selbstbestimmte Wohnen sind dokumentiert", detail: "Offen sind weitere bewilligte Vorhaben und ihre Wirkung für Menschen, die im vertrauten Umfeld wohnen möchten." }
    ]
  }],
  "MV26-08-024": [{
    date: "2026-12-15",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "In Rostock setzt das städtische Projekt MOINS auf eine eigene Wohnung mit begleitender Hilfe. Seine Förderung durch Bund und EU läuft bis Ende 2028. Das Sozialministerium begrüßte den Ansatz beim Projektstart. Greifswald dokumentiert Wohnungsvermittlungen über „Zuhause in Greifswald“, und der NDR berichtete 2026 aus dem fortgeführten Angebot.",
    sourceTitle: "MOINS · Ansatz und Fördergeber",
    url: "https://moins-rostock.de/",
    evidence: "In Rostock setzt das städtische Projekt MOINS auf eine eigene Wohnung mit begleitender Hilfe. Seine Förderung durch Bund und EU läuft bis Ende 2028. Das Sozialministerium begrüßte den Ansatz beim Projektstart. Greifswald dokumentiert Wohnungsvermittlungen über „Zuhause in Greifswald“, und der NDR berichtete 2026 aus dem fortgeführten Angebot. Offen sind ein konkreter Beitrag des Landes zur Verstetigung oder Übertragung der Ansätze und vergleichbare Ergebnisse zu Vermittlungen und dauerhaft gesicherten Mietverhältnissen.",
    status: "partial",
    reason: "In Rostock setzt das städtische Projekt MOINS auf eine eigene Wohnung mit begleitender Hilfe. Seine Förderung durch Bund und EU läuft bis Ende 2028. Das Sozialministerium begrüßte den Ansatz beim Projektstart. Greifswald dokumentiert Wohnungsvermittlungen über „Zuhause in Greifswald“, und der NDR berichtete 2026 aus dem fortgeführten Angebot.",
    open: "Ein konkreter Beitrag des Landes zur Verstetigung oder Übertragung der Ansätze und vergleichbare Ergebnisse zu Vermittlungen und dauerhaft gesicherten Mietverhältnissen.",
    relatedSources: [
      ["ESF Plus · Förderzeitraum, PDF-S. 5", "https://www.esfplus.de/portal/SharedDocs/PDFs/DE/Programme-2021-2027/BMAS/ehap_projektliste.pdf?__blob=publicationFile&v=2#page=5"],
      ["Land · Begleitung des Rostocker Projektstarts", "https://www.regierung-mv.de/Aktuell/?id=206980&processor=processor.sa.pressemitteilung"],
      ["Greifswald · Wohnungsvermittlung", "https://www.greifswald.de/de/verwaltung-politik/rathaus/pressemitteilungen/Hilfsangebote-fuer-wohnungs-und-obdachlose-Menschen-in-Greifswald-68-Wohnungen-ueber-ZiG-Zuhause-in-Greifswald-vermittelt/"],
      ["NDR · Greifswalder Praxis 2026", "https://www.ndr.de/nachrichten/mecklenburg-vorpommern/waerme-fuer-alle-das-obdachlosenhaus-in-greifswald%2Cobdachlosenhilfegreifswald-100.html"]
    ],
    checklist: [
      { title: "Ein laufendes Rostocker Projekt bietet zuerst eine Wohnung und begleitende Hilfe", detail: "MOINS beschreibt Housing First als eine Säule des Rostocker Modellprojekts.", source: 0 },
      { title: "Greifswald dokumentiert Vermittlungen in eigene Wohnungen über ein vergleichbares Angebot", detail: "Die Stadt Greifswald weist über das Projekt ZiG vermittelte Wohnungen aus.", source: 3 },
      { title: "Der Beitrag des Landes zur Fortführung oder Ausweitung und die dauerhafte Sicherung der Mietverhältnisse sind belegt", detail: "Offen bleiben ein konkreter Beitrag des Landes zur Verstetigung oder Übertragung und Daten zur Dauer der Mietverhältnisse." }
    ]
  }],
  "MV26-08-025": [{
    date: "2026-12-15",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "Das Land hat 2023 Empfehlungen für das Obdach- und Wohnungslosenwesen veröffentlicht. Vorpommern-Greifswald dokumentiert regionale Zuständigkeiten und Hilfewege. Der Bundesbericht beschreibt Unterschiede zwischen Stadt und Land. In den geprüften Unterlagen ist kein neuer gemeinsamer Prüfauftrag des Landes und ländlicher Kommunen belegt.",
    sourceTitle: "Land · Empfehlungen zum Wohnungslosenwesen",
    url: "https://recht.nulegal.eu/verwaltungsvorschriften/empfehlungen-fuer-das-obdach-und-wohnungslosenwesen-2023",
    evidence: "Das Land hat 2023 Empfehlungen für das Obdach- und Wohnungslosenwesen veröffentlicht. Vorpommern-Greifswald dokumentiert regionale Zuständigkeiten und Hilfewege. Der Bundesbericht beschreibt Unterschiede zwischen Stadt und Land. In den geprüften Unterlagen ist kein neuer gemeinsamer Prüfauftrag des Landes und ländlicher Kommunen belegt. Offen sind die beteiligten Kommunen, eine Bestandsaufnahme zu Bedarf und Erreichbarkeit sowie das Ergebnis zu geeigneten Verbesserungen.",
    status: "noEvidence",
    reason: "Das Land hat 2023 Empfehlungen für das Obdach- und Wohnungslosenwesen veröffentlicht. Vorpommern-Greifswald dokumentiert regionale Zuständigkeiten und Hilfewege. Der Bundesbericht beschreibt Unterschiede zwischen Stadt und Land. In den geprüften Unterlagen ist kein neuer gemeinsamer Prüfauftrag des Landes und ländlicher Kommunen belegt.",
    open: "Die beteiligten Kommunen, eine Bestandsaufnahme zu Bedarf und Erreichbarkeit sowie das Ergebnis zu geeigneten Verbesserungen.",
    relatedSources: [
      ["Landkreis · Bestehende Hilfewege", "https://www.kreis-vg.de/B%C3%BCrgerservice/Dienstleistungen/Hilfsangebote-f%C3%BCr-wohnungslose-Personen-finden.php?FID=3079.1498.1&ModID=10"],
      ["Bund · Wohnungslosenbericht, PDF-S. 90", "https://www.bmwsb.bund.de/SharedDocs/downloads/DE/veroeffentlichungen/wohnen/wohnungslosenbericht-2024.pdf?__blob=publicationFile&v=7#page=90"]
    ]
  }],
  "MV26-08-027": [{
    date: "2026-12-15",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "Beratungshilfe und Prozesskostenhilfe sind nach den geltenden Bundesregeln grundsätzlich an die wirtschaftlichen Verhältnisse geknüpft. Der aktuelle Bundesentwurf zum Mietrecht behandelt unter anderem Schonfristzahlungen bei Kündigungen wegen Mietschulden. In den geprüften Bundesratsunterlagen ist kein Vorstoß aus MV zur Hilfe auf einfachen Antrag ohne Bedürftigkeitsprüfung belegt.",
    sourceTitle: "Bundesrecht · § 1 Beratungshilfegesetz",
    url: "https://www.gesetze-im-internet.de/berathig/BerHG.pdf#page=1",
    evidence: "Beratungshilfe und Prozesskostenhilfe sind nach den geltenden Bundesregeln grundsätzlich an die wirtschaftlichen Verhältnisse geknüpft. Der aktuelle Bundesentwurf zum Mietrecht behandelt unter anderem Schonfristzahlungen bei Kündigungen wegen Mietschulden. In den geprüften Bundesratsunterlagen ist kein Vorstoß aus MV zur Hilfe auf einfachen Antrag ohne Bedürftigkeitsprüfung belegt. Offen ist eine dokumentierte Forderung des Landes an den Bund, die sowohl die außergerichtliche Beratung als auch die Prozesskosten im Räumungsverfahren abdeckt.",
    status: "noEvidence",
    reason: "Beratungshilfe und Prozesskostenhilfe sind nach den geltenden Bundesregeln grundsätzlich an die wirtschaftlichen Verhältnisse geknüpft. Der aktuelle Bundesentwurf zum Mietrecht behandelt unter anderem Schonfristzahlungen bei Kündigungen wegen Mietschulden. In den geprüften Bundesratsunterlagen ist kein Vorstoß aus MV zur Hilfe auf einfachen Antrag ohne Bedürftigkeitsprüfung belegt.",
    open: "Eine dokumentierte Forderung des Landes an den Bund, die sowohl die außergerichtliche Beratung als auch die Prozesskosten im Räumungsverfahren abdeckt.",
    relatedSources: [
      ["Bundesrecht · § 114 ZPO", "https://www.gesetze-im-internet.de/zpo/__114.html"],
      ["Bundestag · Aktuelle Mietrechtsnovelle", "https://dip.bundestag.de/vorgang/334559"],
      ["Land · Verzeichnis der Bundesratsanträge", "https://land-mv.de/seite/antraege-und-laenderinitiativen-mv-im-bundesrat"]
    ]
  }],
  "MV26-08-028": [{
    date: "2026-12-15",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "§ 121 ZPO regelt bereits, wann das Gericht bei bewilligter Prozesskostenhilfe eine anwaltliche Vertretung beiordnet. Im Verfahren zur aktuellen Mietrechtsnovelle und im Landesverzeichnis ist kein eigener Beitrag von MV zur besonderen Beiordnung bei drohender Räumung in Härtefällen belegt.",
    sourceTitle: "Bundesrecht · § 121 ZPO",
    url: "https://www.gesetze-im-internet.de/zpo/__121.html",
    evidence: "§ 121 ZPO regelt bereits, wann das Gericht bei bewilligter Prozesskostenhilfe eine anwaltliche Vertretung beiordnet. Im Verfahren zur aktuellen Mietrechtsnovelle und im Landesverzeichnis ist kein eigener Beitrag von MV zur besonderen Beiordnung bei drohender Räumung in Härtefällen belegt. Offen bleibt eine dokumentierte Initiative oder Bitte des Landes an die zuständige Bundesstelle, diese Fälle gesondert zu prüfen.",
    status: "noEvidence",
    reason: "§ 121 ZPO regelt bereits, wann das Gericht bei bewilligter Prozesskostenhilfe eine anwaltliche Vertretung beiordnet. Im Verfahren zur aktuellen Mietrechtsnovelle und im Landesverzeichnis ist kein eigener Beitrag von MV zur besonderen Beiordnung bei drohender Räumung in Härtefällen belegt.",
    open: "Eine dokumentierte Initiative oder Bitte des Landes an die zuständige Bundesstelle, diese Fälle gesondert zu prüfen.",
    relatedSources: [
      ["Bundestag · Aktuelle Mietrechtsnovelle", "https://dip.bundestag.de/vorgang/334559"],
      ["Land · Verzeichnis der Bundesratsanträge", "https://land-mv.de/seite/antraege-und-laenderinitiativen-mv-im-bundesrat"]
    ]
  }],
  "MV26-08-029": [{
    date: "2026-12-15",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "Der Förderaufruf des Landes für 2027 erleichtert finanzschwachen Gemeinden den Erwerb und die Sanierung bestimmter Altbauten. In Sternberg bestätigte das Landesförderinstitut nach Angaben der Sanierungsträgerin 2026 den Abschluss der langjährigen Altstadtsanierung. Im Schweriner Stadtteil Neu Zippendorf begann 2026 mit Landesförderung der Ersatzneubau auf einem bereits bebauten Standort.",
    sourceTitle: "Land · Förderaufruf 2027, PDF-S. 4",
    url: "https://land-mv.de/sites/default/files/2026-09/Programmaufruf%20St%C3%A4dtebauf%C3%B6rderung%202027.pdf#page=4",
    evidence: "Der Förderaufruf des Landes für 2027 erleichtert finanzschwachen Gemeinden den Erwerb und die Sanierung bestimmter Altbauten. In Sternberg bestätigte das Landesförderinstitut nach Angaben der Sanierungsträgerin 2026 den Abschluss der langjährigen Altstadtsanierung. Im Schweriner Stadtteil Neu Zippendorf begann 2026 mit Landesförderung der Ersatzneubau auf einem bereits bebauten Standort. Offen sind landesweite Vergleichsdaten zu Fördermitteln, Wohnungen und Flächen, aus denen sich ein stärkeres Gewicht der Innenentwicklung gegenüber der Erschließung unbebauter Standorte ablesen lässt.",
    status: "partial",
    reason: "Der Förderaufruf des Landes für 2027 erleichtert finanzschwachen Gemeinden den Erwerb und die Sanierung bestimmter Altbauten. In Sternberg bestätigte das Landesförderinstitut nach Angaben der Sanierungsträgerin 2026 den Abschluss der langjährigen Altstadtsanierung. Im Schweriner Stadtteil Neu Zippendorf begann 2026 mit Landesförderung der Ersatzneubau auf einem bereits bebauten Standort.",
    open: "Landesweite Vergleichsdaten zu Fördermitteln, Wohnungen und Flächen, aus denen sich ein stärkeres Gewicht der Innenentwicklung gegenüber der Erschließung unbebauter Standorte ablesen lässt.",
    relatedSources: [
      ["LGE · Abschluss der Altstadtsanierung Sternberg", "https://www.lge-mv.de/aktuelles/erfolgreiche-stadterneuerung-und-bezahlbares-wohnen-sternberg"],
      ["NDR · Baustart in Neu Zippendorf", "https://www.tagesschau.de/inland/regional/mecklenburgvorpommern/baustart-fuer-neue-wohnbloecke-im-schweriner-stadtteil-neu-zippendorf%2Cmvregioschwerin-5362.html"]
    ]
  }],
  "MV26-08-030": [{
    date: "2026-12-15",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "Das Land erfasst Brachflächen und Altlasten und führt Förderinstrumente für deren Sanierung und Wiedernutzung. Das Umweltministerium nannte im Juli 2026 bereits 39 Photovoltaikanlagen auf stillgelegten Deponien oder Deponieabschnitten. Das belegt eine Form der Nachnutzung bereits beanspruchter Flächen.",
    sourceTitle: "Land · Brachflächen und Nachnutzungspotenziale",
    url: "https://www.regierung-mv.de/Landesregierung/lm/Umwelt/Boden/Sanierung-devastierter-Flaechen",
    evidence: "Das Land erfasst Brachflächen und Altlasten und führt Förderinstrumente für deren Sanierung und Wiedernutzung. Das Umweltministerium nannte im Juli 2026 bereits 39 Photovoltaikanlagen auf stillgelegten Deponien oder Deponieabschnitten. Das belegt eine Form der Nachnutzung bereits beanspruchter Flächen. Offen sind eine Übersicht zu neu aktivierten Flächen und Leerständen nach Nutzungsart, ihre Größe und nachvollziehbare Einzelprüfungen der städtebaulichen, sozialen und ökologischen Eignung einschließlich Klimaanpassung.",
    status: "partial",
    reason: "Das Land erfasst Brachflächen und Altlasten und führt Förderinstrumente für deren Sanierung und Wiedernutzung. Das Umweltministerium nannte im Juli 2026 bereits 39 Photovoltaikanlagen auf stillgelegten Deponien oder Deponieabschnitten. Das belegt eine Form der Nachnutzung bereits beanspruchter Flächen.",
    open: "Eine Übersicht zu neu aktivierten Flächen und Leerständen nach Nutzungsart, ihre Größe und nachvollziehbare Einzelprüfungen der städtebaulichen, sozialen und ökologischen Eignung einschließlich Klimaanpassung.",
    relatedSources: [
      ["Land · Altlastenbearbeitung", "https://www.land-mv.de/seite/altlastenbearbeitung"],
      ["Land · Photovoltaik auf Deponien", "https://www.regierung-mv.de/Landesregierung/lm/Aktuell/?id=222069&processor=processor.sa.pressemitteilung"]
    ]
  }],
  "MV26-08-031": [{
    date: "2026-12-15",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "Das Landesamt stellt Gemeinden einen Leitfaden für die Landschaftsplanung bereit. Das Bauministerium hat 2026 landeseinheitliche Anwendungshinweise zum Bau-Turbo veröffentlicht. Beide helfen bei konkreten Planungsfragen.",
    sourceTitle: "LUNG · Leitfaden für Gemeinden",
    url: "https://www.lung.mv-regierung.de/fachinformationen/natur-und-landschaft/landschaftsplanung/kommunale-landschaftsplanung/",
    evidence: "Das Landesamt stellt Gemeinden einen Leitfaden für die Landschaftsplanung bereit. Das Bauministerium hat 2026 landeseinheitliche Anwendungshinweise zum Bau-Turbo veröffentlicht. Beide helfen bei konkreten Planungsfragen. Offen sind auf kleine Gemeinden zugeschnittene, wiederverwendbare Vorlagen für die Ortsentwicklung und Daten dazu, welche Gemeinden sie einsetzen und ob sie damit Planungsaufwand sparen.",
    status: "partial",
    reason: "Das Landesamt stellt Gemeinden einen Leitfaden für die Landschaftsplanung bereit. Das Bauministerium hat 2026 landeseinheitliche Anwendungshinweise zum Bau-Turbo veröffentlicht. Beide helfen bei konkreten Planungsfragen.",
    open: "Auf kleine Gemeinden zugeschnittene, wiederverwendbare Vorlagen für die Ortsentwicklung und Daten dazu, welche Gemeinden sie einsetzen und ob sie damit Planungsaufwand sparen.",
    relatedSources: [
      ["Land · Anwendungshinweise zum Bau-Turbo", "https://www.regierung-mv.de/static/Regierungsportal/Ministerium%20f%C3%BCr%20Inneres%20und%20Bau/Inhalte/Bau/FAQ%20MV%20Bau-Turbo.pdf#page=1"]
    ]
  }],
  "MV26-08-032": [{
    date: "2026-12-15",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "Schwerin beschloss 2025 Leitlinien für Konzeptvergaben und bevorzugte Erbbaurechte. In einer Erbbaurechtsausschreibung für den Franzosenweg gewichtete die Stadt 2026 das Konzept mit 70 Prozent und den Erbbauzins mit 30 Prozent. Zum Konzept zählen unter anderem soziale, ökologische und baukulturelle Aspekte.",
    sourceTitle: "Schwerin · Beschluss der Leitlinien",
    url: "https://m.schwerin.de/mein-schwerin/leben/planen-bauen/stadtplanung/stadtentwicklung/weitere-konzepte-rahmenplaene/index.html",
    evidence: "Schwerin beschloss 2025 Leitlinien für Konzeptvergaben und bevorzugte Erbbaurechte. In einer Erbbaurechtsausschreibung für den Franzosenweg gewichtete die Stadt 2026 das Konzept mit 70 Prozent und den Erbbauzins mit 30 Prozent. Zum Konzept zählen unter anderem soziale, ökologische und baukulturelle Aspekte. Offen sind Zuschläge und vertraglich gesicherte Gemeinwohlbindungen, weitere Verfahren im Land und eine entsprechende Praxis bei landeseigenen Grundstücken.",
    status: "partial",
    reason: "Schwerin beschloss 2025 Leitlinien für Konzeptvergaben und bevorzugte Erbbaurechte. In einer Erbbaurechtsausschreibung für den Franzosenweg gewichtete die Stadt 2026 das Konzept mit 70 Prozent und den Erbbauzins mit 30 Prozent. Zum Konzept zählen unter anderem soziale, ökologische und baukulturelle Aspekte.",
    open: "Zuschläge und vertraglich gesicherte Gemeinwohlbindungen, weitere Verfahren im Land und eine entsprechende Praxis bei landeseigenen Grundstücken.",
    relatedSources: [
      ["Schwerin · Ausschreibung und Gewichtung, PDF-S. 3", "https://www.schwerin.de/export/sites/default/.galleries/Dokumente/ZGM/Ausschreibung-Franzosenweg-20.pdf#page=3"]
    ],
    checklist: [
      { title: "Eine Kommune hat Leitlinien für Konzeptvergaben beschlossen", detail: "Schwerin dokumentiert den Beschluss zu den Leitlinien.", source: 0 },
      { title: "Eine konkrete Ausschreibung gewichtet die Qualität des Nutzungskonzepts höher als das finanzielle Gebot", detail: "Die Ausschreibung am Franzosenweg legt die Gewichtung offen.", source: 1 },
      { title: "Zuschläge, vertraglich gesicherte Gemeinwohlbindungen und weitere Anwendungen bei Kommunen und Land sind dokumentiert", detail: "Offen bleiben dokumentierte Zuschläge, vertragliche Bindungen und weitere Anwendungen." }
    ]
  }],
  "MV26-08-036": [{
    date: "2026-12-15",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "Das Land änderte 2026 die Landesbauordnung. Nach Angaben der SPD-Landtagsfraktion wurden Fachverbände, Kommunen und die Bau- und Wohnungswirtschaft vorab um Vorschläge gebeten. Die neue Sozialwohnungsrichtlinie bündelt Abläufe in einem Förderweg. Auf der Bauministerkonferenz verständigten sich Bund und Länder auf gemeinsame Arbeit an kostensteigernden Vorgaben.",
    sourceTitle: "Land · Landesbauordnung 2026",
    url: "https://land-mv.de/aktuelles/publikationen-downloads/publikation/landesbauordnung-mecklenburg-vorpommern-lbauo-m-v",
    evidence: "Das Land änderte 2026 die Landesbauordnung. Nach Angaben der SPD-Landtagsfraktion wurden Fachverbände, Kommunen und die Bau- und Wohnungswirtschaft vorab um Vorschläge gebeten. Die neue Sozialwohnungsrichtlinie bündelt Abläufe in einem Förderweg. Auf der Bauministerkonferenz verständigten sich Bund und Länder auf gemeinsame Arbeit an kostensteigernden Vorgaben. Offen sind konkrete Änderungen technischer Standards und vergleichbare Daten zu Baukosten, Verfahrensdauer und Nachweisaufwand.",
    status: "partial",
    reason: "Das Land änderte 2026 die Landesbauordnung. Nach Angaben der SPD-Landtagsfraktion wurden Fachverbände, Kommunen und die Bau- und Wohnungswirtschaft vorab um Vorschläge gebeten. Die neue Sozialwohnungsrichtlinie bündelt Abläufe in einem Förderweg. Auf der Bauministerkonferenz verständigten sich Bund und Länder auf gemeinsame Arbeit an kostensteigernden Vorgaben.",
    open: "Konkrete Änderungen technischer Standards und vergleichbare Daten zu Baukosten, Verfahrensdauer und Nachweisaufwand.",
    relatedSources: [
      ["SPD-Landtagsfraktion · Beteiligung vor der Novelle", "https://www.spd-fraktion-mv.de/aktuelles/pressemitteilungen/weniger-buerokratie-mehr-tempo-landtag-beschliesst-neue-landesbauordnung"],
      ["Land · Vereinheitlichung der Wohnraumförderung", "https://land-mv.de/aktuelles/presse/pressemitteilung/wohnungsbau-sozial-neue-regelungen-fuer-mecklenburg-vorpommern"],
      ["Bauministerkonferenz · Beschlussübersicht", "https://www.bauministerkonferenz.de/verzeichnis.aspx?id=3547&o=759O3547"]
    ]
  }],
  "MV26-08-039": [{
    date: "2026-12-15",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "Die Ende 2025 verkündete Denkmalschutznovelle verpflichtet dazu, bei Entscheidungen auch berechtigte Belange wie energetische Verbesserungen, Klimaanpassung und Barrierefreiheit zu berücksichtigen. In Sternberg dokumentiert die Sanierungsträgerin die Modernisierung historischer Bausubstanz und die Nutzung sanierter Häuser für bezahlbares Wohnen. Die Landesförderung für Denkmale konzentriert sich auf Erhaltung und denkmalbedingten Mehraufwand.",
    sourceTitle: "Gesetzblatt · Neue Abwägungsbelange nach § 6, PDF-S. 5",
    url: "https://www.dokumentation.landtag-mv.de/parldok/dokument/69366#page=5",
    evidence: "Die Ende 2025 verkündete Denkmalschutznovelle verpflichtet dazu, bei Entscheidungen auch berechtigte Belange wie energetische Verbesserungen, Klimaanpassung und Barrierefreiheit zu berücksichtigen. In Sternberg dokumentiert die Sanierungsträgerin die Modernisierung historischer Bausubstanz und die Nutzung sanierter Häuser für bezahlbares Wohnen. Die Landesförderung für Denkmale konzentriert sich auf Erhaltung und denkmalbedingten Mehraufwand. Offen ist, wie die Behörden tragfähige Umnutzungen regelmäßig ermöglichen und ob sich Aufwand und Finanzierung in der Praxis verbessern.",
    status: "partial",
    reason: "Die Ende 2025 verkündete Denkmalschutznovelle verpflichtet dazu, bei Entscheidungen auch berechtigte Belange wie energetische Verbesserungen, Klimaanpassung und Barrierefreiheit zu berücksichtigen. In Sternberg dokumentiert die Sanierungsträgerin die Modernisierung historischer Bausubstanz und die Nutzung sanierter Häuser für bezahlbares Wohnen. Die Landesförderung für Denkmale konzentriert sich auf Erhaltung und denkmalbedingten Mehraufwand.",
    open: "Wie die Behörden tragfähige Umnutzungen regelmäßig ermöglichen und ob sich Aufwand und Finanzierung in der Praxis verbessern.",
    relatedSources: [
      ["LGE · Altstadtsanierung und Wohnen in Sternberg", "https://www.lge-mv.de/aktuelles/erfolgreiche-stadterneuerung-und-bezahlbares-wohnen-sternberg"],
      ["Verwaltungsportal · Fördervoraussetzungen für Denkmale", "https://web05720.pvm.imv.de/de/verwaltung-politik/verwaltungsleistungen_basis/Foerderung-Zuwendung-des-Landes-zur-Erhaltung-von-Denkmalen-beantragen/"]
    ]
  }],
  "MV26-08-040-A": [{
    date: "2026-12-15",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "Die Denkmalschutznovelle sieht für geringfügige oder gleichförmige Maßnahmen Vereinbarungen zur vereinfachten Beteiligung der Denkmal- und Bauaufsichtsbehörden vor. Der Landkreis Nordwestmecklenburg beschreibt die Einbindung der Denkmalfachbehörde in das Bauverfahren und benennt die untere Behörde als Anlaufstelle für Vorhabenträger.",
    sourceTitle: "Gesetzblatt · Beteiligungsverfahren nach § 7, PDF-S. 6",
    url: "https://www.dokumentation.landtag-mv.de/parldok/dokument/69366#page=6",
    evidence: "Die Denkmalschutznovelle sieht für geringfügige oder gleichförmige Maßnahmen Vereinbarungen zur vereinfachten Beteiligung der Denkmal- und Bauaufsichtsbehörden vor. Der Landkreis Nordwestmecklenburg beschreibt die Einbindung der Denkmalfachbehörde in das Bauverfahren und benennt die untere Behörde als Anlaufstelle für Vorhabenträger. Offen sind tatsächlich abgeschlossene Vereinbarungen, dokumentierte frühzeitige Abstimmungen und Daten zu Bearbeitungsdauer und Nachforderungen.",
    status: "partial",
    reason: "Die Denkmalschutznovelle sieht für geringfügige oder gleichförmige Maßnahmen Vereinbarungen zur vereinfachten Beteiligung der Denkmal- und Bauaufsichtsbehörden vor. Der Landkreis Nordwestmecklenburg beschreibt die Einbindung der Denkmalfachbehörde in das Bauverfahren und benennt die untere Behörde als Anlaufstelle für Vorhabenträger.",
    open: "Tatsächlich abgeschlossene Vereinbarungen, dokumentierte frühzeitige Abstimmungen und Daten zu Bearbeitungsdauer und Nachforderungen.",
    relatedSources: [
      ["Landkreis Nordwestmecklenburg · Zuständigkeiten und Ablauf", "https://www.nordwestmecklenburg.de/de/denkmalschutz-und-denkmalliste-detail/leistung/1072/wohnort/3018/untere_denkmalschutzbehoerde___denkmalschutz_und_denkmalpflege.html"]
    ],
    checklist: [
      { title: "Das Gesetz sieht vereinfachende Vereinbarungen für bestimmte Maßnahmen vor", detail: "§ 7 Abs. 8 ermöglicht vereinfachende Vereinbarungen für bestimmte Maßnahmen.", source: 0 },
      { title: "Abgeschlossene Vereinbarungen und Beispiele frühzeitiger Abstimmung mit Vorhabenträgern liegen vor", detail: "Offen sind abgeschlossene Vereinbarungen und dokumentierte Abstimmungen." },
      { title: "Vergleichsdaten zeigen, ob Bearbeitungszeiten und Nachforderungen zurückgehen", detail: "Offen sind Vergleichsdaten zu Bearbeitungszeit und Nachforderungen." }
    ]
  }],
  "MV26-08-042": [{
    date: "2026-12-15",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "Die Bauministerkonferenz der Länder hat sich im September 2026 dafür ausgesprochen, kostensteigernde Standards und Normen zu überarbeiten. Das Bundeskabinett beschloss im Dezember den Entwurf zum Gebäudetyp E, der einfachere Bauweisen ermöglichen soll. Die gemeinsame Länderposition belegt einen Schritt in Richtung einfacherer Anforderungen.",
    sourceTitle: "Bauministerkonferenz · Beschlüsse der 149. Sitzung",
    url: "https://www.bauministerkonferenz.de/verzeichnis.aspx?id=3547&o=759O3547",
    evidence: "Die Bauministerkonferenz der Länder hat sich im September 2026 dafür ausgesprochen, kostensteigernde Standards und Normen zu überarbeiten. Das Bundeskabinett beschloss im Dezember den Entwurf zum Gebäudetyp E, der einfachere Bauweisen ermöglichen soll. Die gemeinsame Länderposition belegt einen Schritt in Richtung einfacherer Anforderungen. Offen ist ein konkret dokumentierter Beitrag von MV gegen eine bestimmte neue oder höhere Bauanforderung, etwa in einer Stellungnahme zum Bundesentwurf oder in der Normungsarbeit.",
    status: "partial",
    reason: "Die Bauministerkonferenz der Länder hat sich im September 2026 dafür ausgesprochen, kostensteigernde Standards und Normen zu überarbeiten. Das Bundeskabinett beschloss im Dezember den Entwurf zum Gebäudetyp E, der einfachere Bauweisen ermöglichen soll. Die gemeinsame Länderposition belegt einen Schritt in Richtung einfacherer Anforderungen.",
    open: "Ein konkret dokumentierter Beitrag von MV gegen eine bestimmte neue oder höhere Bauanforderung, etwa in einer Stellungnahme zum Bundesentwurf oder in der Normungsarbeit.",
    relatedSources: [
      ["Architekturblatt · Bericht zur Konferenz", "https://www.architekturblatt.de/149-bauministerkonferenz-in-berlin-wohnen-bezahlbar-halten-bauen-einfacher-machen-staedte-zukunftsfest-gestalten/"],
      ["Bundesregierung · Kabinettsentwurf zum Gebäudetyp E", "https://www.bundesregierung.de/breg-de/aktuelles/gebaeudetyp-e-2463364"]
    ]
  }],
  "MV26-08-043": [{
    date: "2026-12-15",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "Das Land fördert standardisierte Musterfeuerwehrhäuser. In Rukieten fand im November 2026 das erste Richtfest statt. Der Auftragnehmer dokumentiert die industrielle Vorfertigung für das Serienprogramm. In Tentzerow wurde ein Bestandsgebäude mit vorgefertigten Elementen seriell saniert.",
    sourceTitle: "Land · Richtfest in Rukieten",
    url: "https://land-mv.de/aktuelles/presse/pressemitteilung/richtfest-rukieten-musterfeuerwehrgeraetehaus-nimmt-gestalt",
    evidence: "Das Land fördert standardisierte Musterfeuerwehrhäuser. In Rukieten fand im November 2026 das erste Richtfest statt. Der Auftragnehmer dokumentiert die industrielle Vorfertigung für das Serienprogramm. In Tentzerow wurde ein Bestandsgebäude mit vorgefertigten Elementen seriell saniert. Offen sind gemessene Zeit- und Kostenvorteile gegenüber vergleichbaren Vorhaben, die Verbreitung im Wohnungsbau und konkrete Projekte mit wiederverwendeten Bauteilen.",
    status: "partial",
    reason: "Das Land fördert standardisierte Musterfeuerwehrhäuser. In Rukieten fand im November 2026 das erste Richtfest statt. Der Auftragnehmer dokumentiert die industrielle Vorfertigung für das Serienprogramm. In Tentzerow wurde ein Bestandsgebäude mit vorgefertigten Elementen seriell saniert.",
    open: "Gemessene Zeit- und Kostenvorteile gegenüber vergleichbaren Vorhaben, die Verbreitung im Wohnungsbau und konkrete Projekte mit wiederverwendeten Bauteilen.",
    relatedSources: [
      ["Auftragnehmer · Rahmenvertrag und Vorfertigung", "https://www.goldbeck.de/unternehmen/newsroom/news/rahmenvertrag-goldbeck-baut-bis-zu-58-feuerwehrgebaeude-in-mecklenburg-vorpommern"],
      ["Gebäudeforum · Serielle Sanierung in Tentzerow", "https://www.gebaeudeforum.de/best-practice/pilot-in-mv-seriell-saniert-mit-stroh"]
    ],
    checklist: [
      { title: "Ein standardisierter Musterbau aus dem Landesprogramm hat die Rohbauphase bis zum Richtfest erreicht", detail: "Das Land dokumentiert das Richtfest für das Musterfeuerwehrhaus in Rukieten.", source: 0 },
      { title: "Ein abgeschlossenes serielles Sanierungsprojekt an einem Wohngebäude in MV ist dokumentiert", detail: "Das Gebäudeforum dokumentiert die abgeschlossene serielle Sanierung in Tentzerow.", source: 2 },
      { title: "Vergleichbare Bauzeit- und Kostendaten sowie umgesetzte Vorhaben mit wiederverwendeten Bauteilen liegen vor", detail: "Offen sind Vergleichsdaten und praktische Nachweise für den Einsatz wiederverwendeter Bauteile." }
    ]
  }],
  "MV26-08-045": [{
    date: "2026-12-15",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "Rostock dokumentiert als Pilotkommune des Landes die durchgängig digitale Bearbeitung von Bauanträgen. Das Landesförderinstitut nimmt Anträge für Sozialwohnungsbaudarlehen online an. Das Bau- und Planungsportal stellt kommunale Pläne bereit.",
    sourceTitle: "Stadt Rostock · Digitaler Bauantrag",
    url: "https://rathaus.rostock.de/de/digital_statt_papierstapel_rostock_startet_als_pilotkommune_den_digitalen_bauantrag_in_m_v/404518",
    evidence: "Rostock dokumentiert als Pilotkommune des Landes die durchgängig digitale Bearbeitung von Bauanträgen. Das Landesförderinstitut nimmt Anträge für Sozialwohnungsbaudarlehen online an. Das Bau- und Planungsportal stellt kommunale Pläne bereit. Offen sind durchgehend digitale Planungs- und Förderverfahren bis zum Bescheid, die Unterstützung weiterer Kommunen bei der Einführung sowie Vergleichszahlen zu Nutzung, Aufwand und Verfahrensdauer.",
    status: "partial",
    reason: "Rostock dokumentiert als Pilotkommune des Landes die durchgängig digitale Bearbeitung von Bauanträgen. Das Landesförderinstitut nimmt Anträge für Sozialwohnungsbaudarlehen online an. Das Bau- und Planungsportal stellt kommunale Pläne bereit.",
    open: "Durchgehend digitale Planungs- und Förderverfahren bis zum Bescheid, die Unterstützung weiterer Kommunen bei der Einführung sowie Vergleichszahlen zu Nutzung, Aufwand und Verfahrensdauer.",
    relatedSources: [
      ["LFI · Förderportal und verfügbare Programme", "https://www.lfi-mv.de/faq-foerderportal/"],
      ["Land · Bau- und Planungsportal", "https://bplan.geodaten-mv.de/bauportal/"]
    ],
    checklist: [
      { title: "Eine Pilotkommune bearbeitet Bauanträge durchgängig digital", detail: "Rostock dokumentiert die Online-Einreichung und Bearbeitung im selben digitalen Vorgangsraum.", source: 0 },
      { title: "Anträge auf Sozialwohnungsbaudarlehen können online eingereicht werden", detail: "Das LFI führt das Darlehen für Sozialwohnungsbau unter den online verfügbaren Verfahren.", source: 1 },
      { title: "Planungs- und Förderverfahren laufen durchgängig digital und für weitere Kommunen sind Einführung, Nutzung und Aufwand dokumentiert", detail: "Offen bleiben durchgängige Verfahren für Planung und Förderung sowie belastbare Daten zum Einsatz in weiteren Kommunen." }
    ]
  }],
  "MV26-08-046": [{
    date: "2026-12-15",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "Rostock erweiterte den Dienst im Februar 2026 von Vorbescheiden auf Bauanträge. Der NDR berichtete zum Start von rund zwei Monaten Bearbeitungszeit im Rostocker Test, etwa halb so lang wie zuvor. Das MV-Serviceportal dokumentiert die Verfügbarkeit des Dienstes nach Orten.",
    sourceTitle: "Stadt Rostock · Funktionsausbau",
    url: "https://rathaus.rostock.de/de/digital_statt_papierstapel_rostock_startet_als_pilotkommune_den_digitalen_bauantrag_in_m_v/404518",
    evidence: "Rostock erweiterte den Dienst im Februar 2026 von Vorbescheiden auf Bauanträge. Der NDR berichtete zum Start von rund zwei Monaten Bearbeitungszeit im Rostocker Test, etwa halb so lang wie zuvor. Das MV-Serviceportal dokumentiert die Verfügbarkeit des Dienstes nach Orten. Offen sind vergleichbare Vorher-Nachher-Daten aus dem Regelbetrieb, die Zahl der digital bearbeiteten Anträge und Nachforderungen sowie die weitere Verbreitung in MV.",
    status: "partial",
    reason: "Rostock erweiterte den Dienst im Februar 2026 von Vorbescheiden auf Bauanträge. Der NDR berichtete zum Start von rund zwei Monaten Bearbeitungszeit im Rostocker Test, etwa halb so lang wie zuvor. Das MV-Serviceportal dokumentiert die Verfügbarkeit des Dienstes nach Orten.",
    open: "Vergleichbare Vorher-Nachher-Daten aus dem Regelbetrieb, die Zahl der digital bearbeiteten Anträge und Nachforderungen sowie die weitere Verbreitung in MV.",
    relatedSources: [
      ["NDR · Rostocker Test", "https://www.ndr.de/nachrichten/mecklenburg-vorpommern/rostock/deutlich-schneller-bauen-digitale-baugenehmigung-in-rostock,mvregiorostock-2498.html"],
      ["MV-Serviceportal · Online-Abdeckung", "https://statistik.mv-serviceportal.de/online-dienst-abdeckung/leistung/106175730?leistungGruppeId=114628011"]
    ]
  }],
  "MV26-08-049": [{
    date: "2026-12-15",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "Neubrandenburg begann 2026 mit der Entsiegelung zweier ehemaliger Garagenstandorte in Monckeshof und am Datzeberg. Das kommunale Vorhaben ist bundesgefördert. Das Land hat eine Klimaanpassungsstrategie veröffentlicht.",
    sourceTitle: "Stadt Neubrandenburg · Gefördertes Entsiegelungskonzept",
    url: "https://www.neubrandenburg.de/Politik-Verwaltung/Presse/Pressemitteilungen/F%C3%B6rdermittel-f%C3%BCr-innovatives-Entsiegelungskonzept.php?FID=3330.6553.1&ModID=255",
    evidence: "Neubrandenburg begann 2026 mit der Entsiegelung zweier ehemaliger Garagenstandorte in Monckeshof und am Datzeberg. Das kommunale Vorhaben ist bundesgefördert. Das Land hat eine Klimaanpassungsstrategie veröffentlicht. Offen sind landesweit vergleichbare Angaben zu fertiggestellten Maßnahmen, entsiegelten oder begrünten Flächen und nachgewiesenen Effekten auf Versickerung und Hitze.",
    status: "partial",
    reason: "Neubrandenburg begann 2026 mit der Entsiegelung zweier ehemaliger Garagenstandorte in Monckeshof und am Datzeberg. Das kommunale Vorhaben ist bundesgefördert. Das Land hat eine Klimaanpassungsstrategie veröffentlicht.",
    open: "Landesweit vergleichbare Angaben zu fertiggestellten Maßnahmen, entsiegelten oder begrünten Flächen und nachgewiesenen Effekten auf Versickerung und Hitze.",
    relatedSources: [
      ["NDR · Beginn der Pilotmaßnahmen", "https://www.ndr.de/nachrichten/mecklenburg-vorpommern/haff-mueritz/in-neubrandenburg-werden-flaechen-entsiegelt,mvregioneubrandenburg-2984.html"],
      ["Land · Klimaanpassungsstrategie", "https://www.land-mv.de/seite/klimaanpassung-mv"]
    ],
    checklist: [
      { title: "An zwei kommunalen Pilotstandorten hat die Entsiegelung begonnen", detail: "Der NDR dokumentiert den Beginn auf zwei ehemaligen Garagenstandorten in Neubrandenburg.", source: 1 },
      { title: "Fertiggestellte Projekte weisen die entsiegelten und begrünten Flächen aus", detail: "Offen bleibt eine Übersicht mit fertiggestellten Projekten und Flächengrößen." },
      { title: "Messdaten zeigen, wie sich Versickerung und Hitzebelastung vor Ort entwickeln", detail: "Benötigt werden vergleichbare Messdaten zur Entwicklung von Hitze und Versickerung." }
    ]
  }],
  "MV26-08-051": [{
    date: "2026-12-15",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "Das Land fördert Modernisierungen, die Energie sparen oder Emissionen senken. Die Richtlinie begrenzt die Nettokaltmiete bei der Vermietung geförderter belegungsgebundener Wohnungen und regelt, wie Fördervorteile in die Berechnung einfließen. Das LFI weist für 2025 insgesamt 22 bearbeitete Anträge auf Modernisierungsdarlehen aus.",
    sourceTitle: "LFI · Modernisierungsdarlehen, PDF-S. 1",
    url: "https://www.lfi-mv.de/export/sites/lfi/.galleries/modernisierung/merkblatt-modernisierungsdarlehen.pdf#page=1",
    evidence: "Das Land fördert Modernisierungen, die Energie sparen oder Emissionen senken. Die Richtlinie begrenzt die Nettokaltmiete bei der Vermietung geförderter belegungsgebundener Wohnungen und regelt, wie Fördervorteile in die Berechnung einfließen. Das LFI weist für 2025 insgesamt 22 bearbeitete Anträge auf Modernisierungsdarlehen aus. Offen sind Bewilligungen und Fertigstellungen für energetische Maßnahmen nach Region sowie Vergleichsdaten zu Warmmiete, Energieverbrauch und Emissionen.",
    status: "partial",
    reason: "Das Land fördert Modernisierungen, die Energie sparen oder Emissionen senken. Die Richtlinie begrenzt die Nettokaltmiete bei der Vermietung geförderter belegungsgebundener Wohnungen und regelt, wie Fördervorteile in die Berechnung einfließen. Das LFI weist für 2025 insgesamt 22 bearbeitete Anträge auf Modernisierungsdarlehen aus.",
    open: "Bewilligungen und Fertigstellungen für energetische Maßnahmen nach Region sowie Vergleichsdaten zu Warmmiete, Energieverbrauch und Emissionen.",
    relatedSources: [
      ["Förderdatenbank · Richtlinie, Abschnitt 11.3", "https://www.foerderdatenbank.de/FDB/Content/DE/Foerderprogramm/Land/Mecklenburg-Vorpommern/modernisierung-und-instandsetzung-von-miet-und-ge.html"],
      ["LFI · Förderjahr 2025", "https://www.lfi-mv.de/ueber-uns/foerderstatistiken-und-jahresabschluesse/foerderjahr-2025/"]
    ],
    checklist: [
      { title: "Das Landesprogramm fördert Maßnahmen zur Energieeinsparung und Emissionsminderung", detail: "Das LFI nennt bauliche Maßnahmen zum Energie- und Emissionssparen als förderfähig.", source: 0 },
      { title: "Die Richtlinie begrenzt die Nettokaltmiete bei Vermietung belegungsgebundener Wohnungen", detail: "Abschnitt 11.3 der Richtlinie regelt die Nettokaltmiete der belegungsgebundenen Wohnungen.", source: 1 },
      { title: "Geförderte energetische Sanierungen sind mit regionaler Verteilung, Warmmieten, Energieverbrauch und Emissionen vor und nach den Arbeiten dokumentiert", detail: "Benötigt werden Daten zu realisierten Projekten und ihren Auswirkungen auf Warmmieten, Energie und Emissionen." }
    ]
  }],
  "MV26-08-052": [{
    date: "2026-12-15",
    reviewed: "2026-12-15",
    type: "Quellenprüfung",
    text: "Die LGE dokumentiert die langjährige Zusammenarbeit mit Sternberg und einem lokalen Wohnungsunternehmen. Das lokale Wohnungsunternehmen hat laut LGE heute über 100 bezahlbare Wohnungen im Bestand. Stralsund meldete im September 2026 den Erschließungsstart eines weiteren LGE-Wohngebiets mit 256 geplanten Wohneinheiten.",
    sourceTitle: "LGE · Sternberger Modell",
    url: "https://www.lge-mv.de/aktuelles/erfolgreiche-stadterneuerung-und-bezahlbares-wohnen-sternberg",
    evidence: "Die LGE dokumentiert die langjährige Zusammenarbeit mit Sternberg und einem lokalen Wohnungsunternehmen. Das lokale Wohnungsunternehmen hat laut LGE heute über 100 bezahlbare Wohnungen im Bestand. Stralsund meldete im September 2026 den Erschließungsstart eines weiteren LGE-Wohngebiets mit 256 geplanten Wohneinheiten. Offen sind konkrete Miet- und Belegungsbindungen für das Stralsunder Vorhaben sowie neue Kooperationen, die zeigen, wo und wie die LGE ihre Tätigkeit für bezahlbares Wohnen verstärkt.",
    status: "partial",
    reason: "Die LGE dokumentiert die langjährige Zusammenarbeit mit Sternberg und einem lokalen Wohnungsunternehmen. Das lokale Wohnungsunternehmen hat laut LGE heute über 100 bezahlbare Wohnungen im Bestand. Stralsund meldete im September 2026 den Erschließungsstart eines weiteren LGE-Wohngebiets mit 256 geplanten Wohneinheiten.",
    open: "Konkrete Miet- und Belegungsbindungen für das Stralsunder Vorhaben sowie neue Kooperationen, die zeigen, wo und wie die LGE ihre Tätigkeit für bezahlbares Wohnen verstärkt.",
    relatedSources: [
      ["Stadt Stralsund · Erschließung Knieper Nord", "https://cms.stralsund.de/shared/Nachrichtenportal/Archiv/2026/09/Erschliessungsarbeiten-fuer-attraktives-LGE-Wohngebiet-gestartet"],
      ["Landtag · Frühere LGE-Projekte", "https://www.dokumentation.landtag-mv.de/parldok/dokument/62796/aufgaben_ziele_und_taetigkeiten_der_lge_mecklenburg_vorpommern_gmbh.pdf#page=8"]
    ]
  }],
  "MV26-09-004": [{
    date: "2026-12-16",
    reviewed: "2026-12-16",
    type: "Quellenprüfung",
    text: "MV hat ein Verkehrssicherheitskonzept und dokumentiert Maßnahmen für sichere Schulwege sowie für den Rad- und Fußverkehr. Das Innenministerium meldete 94 Verkehrstote für 2025, einen mehr als 2024. Destatis meldete für das erste Halbjahr 2026 in MV 22 Verkehrstote je Million Einwohner.",
    sourceTitle: "Land · Verkehrssicherheitskonzept",
    url: "https://www.land-mv.de/seite/verkehrssicherheitskonzept",
    evidence: "MV hat ein Verkehrssicherheitskonzept und dokumentiert Maßnahmen für sichere Schulwege sowie für den Rad- und Fußverkehr. Das Innenministerium meldete 94 Verkehrstote für 2025, einen mehr als 2024. Destatis meldete für das erste Halbjahr 2026 in MV 22 Verkehrstote je Million Einwohner. Offen sind die Jahresbilanz 2026, weitere konkret umgesetzte Maßnahmen und der Nachweis eines dauerhaften Rückgangs schwerer und tödlicher Unfälle.",
    status: "partial",
    reason: "MV hat ein Verkehrssicherheitskonzept und dokumentiert Maßnahmen für sichere Schulwege sowie für den Rad- und Fußverkehr. Das Innenministerium meldete 94 Verkehrstote für 2025, einen mehr als 2024. Destatis meldete für das erste Halbjahr 2026 in MV 22 Verkehrstote je Million Einwohner.",
    open: "Die Jahresbilanz 2026, weitere konkret umgesetzte Maßnahmen und der Nachweis eines dauerhaften Rückgangs schwerer und tödlicher Unfälle.",
    relatedSources: [
      ["Land · Maßnahmen für sichere Schulwege", "https://www.land-mv.de/thema/verkehrssicherheit-und-schulweg"],
      ["Innenministerium · Unfallbilanz 2025", "https://www.presseportal.de/pdf/6232812-download.pdf#page=1"],
      ["Destatis · Erstes Halbjahr 2026", "https://www.destatis.de/DE/Presse/Pressemitteilungen/2026/09/PD26_337_46241.html"]
    ]
  }],
  "MV26-09-005": [{
    date: "2026-12-16",
    reviewed: "2026-12-16",
    type: "Quellenprüfung",
    text: "Seit dem Fahrplanwechsel am 13. Dezember gibt es auf einzelnen Bahnstrecken mehr Fahrten, etwa abends zwischen Stralsund und Neubrandenburg. Der Netzplan führt Bahn und Regiobus samt Umsteigehaltestellen gemeinsam auf. Rufbusse sind in vielen Regionen verfügbar. Das Land erwartet die flächendeckende Abdeckung in allen Landkreisen im Laufe des Jahres 2027.",
    sourceTitle: "Land · Fahrplanwechsel vom 13. Dezember",
    url: "https://www.land-mv.de/aktuelles/presse/pressemitteilung/fahrplanwechsel-am-13122026",
    evidence: "Seit dem Fahrplanwechsel am 13. Dezember gibt es auf einzelnen Bahnstrecken mehr Fahrten, etwa abends zwischen Stralsund und Neubrandenburg. Der Netzplan führt Bahn und Regiobus samt Umsteigehaltestellen gemeinsam auf. Rufbusse sind in vielen Regionen verfügbar. Das Land erwartet die flächendeckende Abdeckung in allen Landkreisen im Laufe des Jahres 2027. Offen sind die vollständige Rufbusabdeckung und belastbare Daten zur Zuverlässigkeit der Anschlüsse zwischen allen drei Angeboten.",
    status: "partial",
    reason: "Seit dem Fahrplanwechsel am 13. Dezember gibt es auf einzelnen Bahnstrecken mehr Fahrten, etwa abends zwischen Stralsund und Neubrandenburg. Der Netzplan führt Bahn und Regiobus samt Umsteigehaltestellen gemeinsam auf. Rufbusse sind in vielen Regionen verfügbar. Das Land erwartet die flächendeckende Abdeckung in allen Landkreisen im Laufe des Jahres 2027.",
    open: "Die vollständige Rufbusabdeckung und belastbare Daten zur Zuverlässigkeit der Anschlüsse zwischen allen drei Angeboten.",
    relatedSources: [
      ["MV fährt gut · Netzplan ab 13. Dezember", "https://mvfaehrtgut.de/wp-content/uploads/2026/11/MV-Karte-2027.pdf#page=1"],
      ["MV fährt gut · Rufbusgebiete und Buchung", "https://mvfaehrtgut.de/mobilitaetsoffensive/rufbus/"]
    ],
    checklist: [
      { title: "Seit dem Fahrplanwechsel gibt es auf ausgewählten Bahnstrecken zusätzliche Fahrten", detail: "Der Jahresfahrplan bringt unter anderem zusätzliche Abendfahrten zwischen Stralsund und Neubrandenburg.", source: 0 },
      { title: "Ein gemeinsamer Netzplan weist Bahnlinien, Regiobuslinien und Umsteigehaltestellen aus", detail: "Der gemeinsame Netzplan zeigt Linien und Umsteigehaltestellen.", source: 1 },
      { title: "Rufbusse sind in allen Landkreisen flächendeckend verfügbar", detail: "Das Land erwartet eine flächendeckende Abdeckung in allen Landkreisen im Laufe des Jahres 2027." },
      { title: "Daten zeigen, wie verlässlich Anschlüsse zwischen Bahn, Regiobus und Rufbus im Betrieb funktionieren", detail: "Offen bleiben Betriebsdaten zu den Anschlüssen zwischen allen drei Verkehrsmitteln." }
    ]
  }],
  "MV26-09-006": [{
    date: "2026-12-16",
    reviewed: "2026-12-16",
    type: "Quellenprüfung",
    text: "Die VMV und kommunale Aufgabenträger stimmen geeignete Taktknoten für Bus und Bahn ab. Am Schweriner Hauptbahnhof entwickeln Stadt, Nahverkehr Schwerin und weitere Partner eine Mobilitätsstation für den Umstieg zwischen Rad und öffentlichem Verkehr. Die Stadt meldete im September 2026 das Richtfest.",
    sourceTitle: "Landtag · Abstimmung von Verknüpfungspunkten, PDF-S. 9",
    url: "https://www.cdu-fraktion.de/sites/www.cdu-fraktion.de/files/kleine_anfragen_2024/2024-10-25-umsetzung-der-mobilitaetsoffensive.pdf#page=9",
    evidence: "Die VMV und kommunale Aufgabenträger stimmen geeignete Taktknoten für Bus und Bahn ab. Am Schweriner Hauptbahnhof entwickeln Stadt, Nahverkehr Schwerin und weitere Partner eine Mobilitätsstation für den Umstieg zwischen Rad und öffentlichem Verkehr. Die Stadt meldete im September 2026 das Richtfest. Offen sind die Inbetriebnahme in Schwerin, weitere Standorte mit ihren Beteiligten und der Nachweis, welche Umstiege sich im Betrieb verbessern.",
    status: "partial",
    reason: "Die VMV und kommunale Aufgabenträger stimmen geeignete Taktknoten für Bus und Bahn ab. Am Schweriner Hauptbahnhof entwickeln Stadt, Nahverkehr Schwerin und weitere Partner eine Mobilitätsstation für den Umstieg zwischen Rad und öffentlichem Verkehr. Die Stadt meldete im September 2026 das Richtfest.",
    open: "Die Inbetriebnahme in Schwerin, weitere Standorte mit ihren Beteiligten und der Nachweis, welche Umstiege sich im Betrieb verbessern.",
    relatedSources: [
      ["Stadt Schwerin · Partner und Betriebskonzept", "https://mobil.schwerin.de/news/mobilitaetsstation-am-bahnhof/"],
      ["Stadt Schwerin · Richtfest", "https://mobil.schwerin.de/news/richtfest-mobilitaetsstation/"]
    ]
  }],
  "MV26-09-010-A": [{
    date: "2026-12-16",
    reviewed: "2026-12-16",
    type: "Quellenprüfung",
    text: "Die Rufbusförderung ermöglicht Zuschüsse zu Betrieb und Vorhaltung. Die VMV stellt Antragsunterlagen für 2027 bereit. Laut Landesregierung gilt die Förderrichtlinie bis zum 31. Dezember 2028. Der Dezember-Fahrplanbericht bestätigt den weiteren Ausbau.",
    sourceTitle: "Landtag · Förderlaufzeit und Mittel, PDF-S. 9",
    url: "https://www.dokumentation.landtag-mv.de/parldok/dokument/70657#page=9",
    evidence: "Die Rufbusförderung ermöglicht Zuschüsse zu Betrieb und Vorhaltung. Die VMV stellt Antragsunterlagen für 2027 bereit. Laut Landesregierung gilt die Förderrichtlinie bis zum 31. Dezember 2028. Der Dezember-Fahrplanbericht bestätigt den weiteren Ausbau. Offen sind die flächendeckende Versorgung und eine belastbare Anschlussfinanzierung über die Laufzeit der Richtlinie hinaus.",
    status: "partial",
    reason: "Die Rufbusförderung ermöglicht Zuschüsse zu Betrieb und Vorhaltung. Die VMV stellt Antragsunterlagen für 2027 bereit. Laut Landesregierung gilt die Förderrichtlinie bis zum 31. Dezember 2028. Der Dezember-Fahrplanbericht bestätigt den weiteren Ausbau.",
    open: "Die flächendeckende Versorgung und eine belastbare Anschlussfinanzierung über die Laufzeit der Richtlinie hinaus.",
    relatedSources: [
      ["VMV · Förderanträge 2026 und 2027", "https://www.vmv-mbh.de/die-vmv/foerderung/downloads/"],
      ["Land · Fortführung und geplanter Ausbau", "https://www.land-mv.de/aktuelles/presse/pressemitteilung/fahrplanwechsel-am-13122026"]
    ],
    checklist: [
      { title: "Eine Landesrichtlinie ermöglicht Zuschüsse zum Rufbusbetrieb bis Ende 2028", detail: "Die Landesregierung nennt den 31. Dezember 2028 als Ende der Richtlinienlaufzeit.", source: 0 },
      { title: "Für 2027 stehen Antragsunterlagen zur Fortführung bereit", detail: "Die VMV stellt das Antragsformular für das Förderjahr 2027 bereit.", source: 1 },
      { title: "In allen Landkreisen ist die flächendeckende Versorgung im Betrieb nachgewiesen", detail: "Offen bleibt der Nachweis im laufenden Betrieb in allen Landkreisen." },
      { title: "Eine Anschlussfinanzierung über Ende 2028 hinaus ist dokumentiert", detail: "Offen bleibt die Finanzierung nach dem Auslaufen der derzeitigen Förderrichtlinie." }
    ]
  }],
  "MV26-09-013": [{
    date: "2026-12-16",
    reviewed: "2026-12-16",
    type: "Quellenprüfung",
    text: "Die VLP erprobt in Hagenow einen autonomen Rufbus im öffentlichen Straßenverkehr mit Sicherheitsfahrer. Vorpommern-Rügen und Partner in Brandenburg dokumentieren mit LEAF ein weiteres Forschungsprojekt für autonome Zubringer.",
    sourceTitle: "VLP · Testbetrieb in Hagenow",
    url: "https://www.vlp-lup.de/autonomer-rufbus-im-testbetrieb-unterwegs/",
    evidence: "Die VLP erprobt in Hagenow einen autonomen Rufbus im öffentlichen Straßenverkehr mit Sicherheitsfahrer. Vorpommern-Rügen und Partner in Brandenburg dokumentieren mit LEAF ein weiteres Forschungsprojekt für autonome Zubringer. Offen sind belastbare Ergebnisse aus dem Fahrgastbetrieb, Kostenvergleiche und der Nachweis, dass dadurch Anschlüsse oder die Erreichbarkeit verbessert werden.",
    status: "partial",
    reason: "Die VLP erprobt in Hagenow einen autonomen Rufbus im öffentlichen Straßenverkehr mit Sicherheitsfahrer. Vorpommern-Rügen und Partner in Brandenburg dokumentieren mit LEAF ein weiteres Forschungsprojekt für autonome Zubringer.",
    open: "Belastbare Ergebnisse aus dem Fahrgastbetrieb, Kostenvergleiche und der Nachweis, dass dadurch Anschlüsse oder die Erreichbarkeit verbessert werden.",
    relatedSources: [
      ["Landkreis Vorpommern-Rügen · LEAF-Förderzusage und Partner", "https://www.lk-vr.de/Willkommen/Aktuelles/%C3%9Cberall-in-Deutschland-selbstbestimmt-mobil-sein.php?FID=3034.20437.1&ModID=255"],
      ["Kreistag · LEAF-Kooperation", "https://ris.kreis-vr.de/sessionnet/bi_vr/getfile.php?id=92670&type=do#page=1"]
    ]
  }],
  "MV26-09-014-A": [{
    date: "2026-12-16",
    reviewed: "2026-12-16",
    type: "Quellenprüfung",
    text: "Bei der einheitlichen Umnummerierung im August 2026 wurden alle bestehenden Linien beibehalten. Das Land bestätigte im Dezember die Fortführung und den Ausbau. Für die landkreisübergreifende Linie mv83 ist eine Zuständigkeitsvereinbarung bis Ende 2028 dokumentiert.",
    sourceTitle: "MV fährt gut · Fortbestand beim Nummernwechsel",
    url: "https://mvfaehrtgut.de/2026/08/21/zum-start-des-schuljahres-regiobus-mv-eine-neue-linie-und-neue-einheitliche-liniennummern/",
    evidence: "Bei der einheitlichen Umnummerierung im August 2026 wurden alle bestehenden Linien beibehalten. Das Land bestätigte im Dezember die Fortführung und den Ausbau. Für die landkreisübergreifende Linie mv83 ist eine Zuständigkeitsvereinbarung bis Ende 2028 dokumentiert. Offen sind vergleichbare Nachweise zur längerfristigen Finanzierung und zu den bestellten Verkehrsleistungen für das gesamte bestehende Netz.",
    status: "partial",
    reason: "Bei der einheitlichen Umnummerierung im August 2026 wurden alle bestehenden Linien beibehalten. Das Land bestätigte im Dezember die Fortführung und den Ausbau. Für die landkreisübergreifende Linie mv83 ist eine Zuständigkeitsvereinbarung bis Ende 2028 dokumentiert.",
    open: "Vergleichbare Nachweise zur längerfristigen Finanzierung und zu den bestellten Verkehrsleistungen für das gesamte bestehende Netz.",
    relatedSources: [
      ["Land · Fahrplanjahr 2027", "https://www.land-mv.de/aktuelles/presse/pressemitteilung/fahrplanwechsel-am-13122026"],
      ["Landkreis Vorpommern-Greifswald · Vereinbarung zur mv83", "https://www.kreis-vg.de/Landkreis/PM-Archiv/Kreistag-macht-Weg-f%C3%BCr-Taktbus-Linie-zwischen-Neubrandenburg-und-Greifswald-frei.php?FID=3079.47137.1&ModID=255"]
    ]
  }],
  "MV26-09-016": [{
    date: "2026-12-16",
    reviewed: "2026-12-16",
    type: "Quellenprüfung",
    text: "Die Landesregierung berichtete im April, dass die VMV ein Evaluationskonzept für den Rufbus erstellt und mit den Aufgabenträgern abstimmt. Für Regiobusse gibt es Vorgaben zur Erfassung der Fahrgastzahlen und ein Formular zur Qualitätserhebung.",
    sourceTitle: "Landtag · Rufbusevaluation, Frage 1a, PDF-S. 2",
    url: "https://www.dokumentation.landtag-mv.de/parldok/dokument/70657#page=2",
    evidence: "Die Landesregierung berichtete im April, dass die VMV ein Evaluationskonzept für den Rufbus erstellt und mit den Aufgabenträgern abstimmt. Für Regiobusse gibt es Vorgaben zur Erfassung der Fahrgastzahlen und ein Formular zur Qualitätserhebung. Offen sind vergleichbare Ergebnisse für beide Systeme, der Rhythmus ihrer Wiederholung und dokumentierte Angebotsanpassungen aus den Befunden.",
    status: "active",
    reason: "Die Landesregierung berichtete im April, dass die VMV ein Evaluationskonzept für den Rufbus erstellt und mit den Aufgabenträgern abstimmt. Für Regiobusse gibt es Vorgaben zur Erfassung der Fahrgastzahlen und ein Formular zur Qualitätserhebung.",
    open: "Vergleichbare Ergebnisse für beide Systeme, der Rhythmus ihrer Wiederholung und dokumentierte Angebotsanpassungen aus den Befunden.",
    relatedSources: [
      ["VMV · Fahrgastzahlen laut Taktbusförderrichtlinie, PDF-S. 5", "https://www.vmv-mbh.de/wp-content/uploads/RL-15.11.23-mit-AL-Feld-aktuell.pdf#page=5"],
      ["VMV · Formulare zur Qualitätserhebung", "https://www.vmv-mbh.de/die-vmv/foerderung/downloads/"]
    ],
    checklist: [
      { title: "Die VMV bereitet die Rufbusevaluation gemeinsam mit den Aufgabenträgern vor", detail: "Die Landtagsantwort dokumentiert die Arbeit am Konzept und den Austausch mit den Aufgabenträgern.", source: 0 },
      { title: "Für Regiobusse ist die Erfassung der Fahrgastzahlen in der Förderung vorgesehen", detail: "Die Förderrichtlinie verlangt die Erfassung der Fahrgastzahlen auf geförderten Linien.", source: 1 },
      { title: "Auswertungen für beide Systeme dokumentieren Ergebnisse und den Rhythmus der nächsten Prüfung", detail: "Offen sind Ergebnisse für beide Angebote und ein verlässlicher Wiederholungsrhythmus." },
      { title: "Es ist nachvollziehbar, welche Fahrpläne, Bediengebiete oder Anschlüsse aufgrund der Auswertungen angepasst werden", detail: "Offen sind dokumentierte Angebotsänderungen, die sich auf die Befunde stützen." }
    ]
  }],
  "MV26-09-019": [{
    date: "2026-12-16",
    reviewed: "2026-12-16",
    type: "Quellenprüfung",
    text: "Beide Angebote sind im aktuellen Berichtszeitraum erhältlich. Das Land bestätigte am 10. Dezember für beide Gruppen auch 2027 einen monatlichen Zuschuss von 20 Euro. Mit dem bundesweiten Preisanstieg erhöht sich der vergünstigte Monatsbetrag ab Januar von 43 auf 46,80 Euro.",
    sourceTitle: "Land · Bestätigung für beide Gruppen",
    url: "https://www.land-mv.de/aktuelles/presse/pressemitteilung/fahrplanwechsel-am-13122026",
    evidence: "Beide Angebote sind im aktuellen Berichtszeitraum erhältlich. Das Land bestätigte am 10. Dezember für beide Gruppen auch 2027 einen monatlichen Zuschuss von 20 Euro. Mit dem bundesweiten Preisanstieg erhöht sich der vergünstigte Monatsbetrag ab Januar von 43 auf 46,80 Euro. Offen bleibt die Fortführung in späteren Berichtszeiträumen.",
    status: "done",
    reason: "Beide Angebote sind im aktuellen Berichtszeitraum erhältlich. Das Land bestätigte am 10. Dezember für beide Gruppen auch 2027 einen monatlichen Zuschuss von 20 Euro. Mit dem bundesweiten Preisanstieg erhöht sich der vergünstigte Monatsbetrag ab Januar von 43 auf 46,80 Euro.",
    open: "Die Fortführung in späteren Berichtszeiträumen.",
    relatedSources: [
      ["VLP · Buchbare Angebote für beide Gruppen", "https://www.vlp-lup.de/tarife/deutschlandticket/"]
    ]
  }],
  "MV26-09-023": [{
    date: "2026-12-16",
    reviewed: "2026-12-16",
    type: "Quellenprüfung",
    text: "Das Programmportal und die App sind erreichbar. Das Land übernimmt bei teilnehmenden Unternehmen die Hälfte des Fahrtpreises zu den festgelegten Zeiten. Für 2025 sind Registrierungen und Auszahlungen an Taxiunternehmen dokumentiert.",
    sourceTitle: "50:50 Taxi MV · Teilnahme und Abrechnung",
    url: "https://www.5050mv.de/faq-company",
    evidence: "Das Programmportal und die App sind erreichbar. Das Land übernimmt bei teilnehmenden Unternehmen die Hälfte des Fahrtpreises zu den festgelegten Zeiten. Für 2025 sind Registrierungen und Auszahlungen an Taxiunternehmen dokumentiert. Offen sind für 2026 die Zahl tatsächlich bezuschusster Fahrten, die regionale Verfügbarkeit und aktuelle Abrechnungsdaten.",
    status: "partial",
    reason: "Das Programmportal und die App sind erreichbar. Das Land übernimmt bei teilnehmenden Unternehmen die Hälfte des Fahrtpreises zu den festgelegten Zeiten. Für 2025 sind Registrierungen und Auszahlungen an Taxiunternehmen dokumentiert.",
    open: "Für 2026 die Zahl tatsächlich bezuschusster Fahrten, die regionale Verfügbarkeit und aktuelle Abrechnungsdaten.",
    relatedSources: [
      ["Google Play · Anbieter-App", "https://play.google.com/store/apps/details?hl=de&id=de.ffmv.app"],
      ["Landtag · Nutzung und Auszahlungen 2025, PDF-S. 2", "https://www.dokumentation.landtag-mv.de/parldok/dokument/67472/8_5413_probleme_bei_der_umsetzung_des_50_50_taxi_programms_fuer_jugendliche_in_mecklenburg_vorpommern#page=2"]
    ],
    checklist: [
      { title: "Das Programm veröffentlicht Teilnahmebedingungen und das Verfahren für die anteilige Erstattung", detail: "Das Programmportal beschreibt die Erstattung des vom Land getragenen Fahrpreisanteils.", source: 0 },
      { title: "Für 2025 sind Auszahlungen an Taxiunternehmen belegt", detail: "Die Landesregierung weist für 2025 Auszahlungen an Taxiunternehmen aus.", source: 2 },
      { title: "Aktuelle Abrechnungs- und Nutzungszahlen zeigen, wie viele Fahrten 2026 bezuschusst wurden und in welchen Regionen das Angebot verfügbar war", detail: "Offen sind aktuelle Nutzungs- und Abrechnungsdaten sowie die regionale Abdeckung." }
    ]
  }],
  "MV26-09-025": [{
    date: "2026-12-16",
    reviewed: "2026-12-16",
    type: "Quellenprüfung",
    text: "Land, VMV und DB führen im Programm MV-i+ zusätzliche Gleise und Bahnhofskapazitäten auf. Dazu gehört eine zusätzliche Bahnsteigkante in Neustrelitz mit der Möglichkeit, parallel Richtung Rostock und Stralsund auszufahren. Die DB dokumentiert erneuerte Gleise und Weichen bei der Korridorsanierung Hamburg–Berlin, die auch einen Abschnitt in MV umfasst.",
    sourceTitle: "VMV · MV-i+-Projektliste und Bahnknoten Neustrelitz",
    url: "https://www.vmv-mbh.de/die-vmv/foerderung/https-www-vmv-mv-i-rahmenvereinbarung-vmv-und-db-ag/",
    evidence: "Land, VMV und DB führen im Programm MV-i+ zusätzliche Gleise und Bahnhofskapazitäten auf. Dazu gehört eine zusätzliche Bahnsteigkante in Neustrelitz mit der Möglichkeit, parallel Richtung Rostock und Stralsund auszufahren. Die DB dokumentiert erneuerte Gleise und Weichen bei der Korridorsanierung Hamburg–Berlin, die auch einen Abschnitt in MV umfasst. Offen sind der Baufortschritt der genannten MV-i+-Maßnahmen und Betriebsdaten dazu, ob Störungen seltener zu Ausfällen führen und ob der Verkehr schneller wieder anläuft.",
    status: "partial",
    reason: "Land, VMV und DB führen im Programm MV-i+ zusätzliche Gleise und Bahnhofskapazitäten auf. Dazu gehört eine zusätzliche Bahnsteigkante in Neustrelitz mit der Möglichkeit, parallel Richtung Rostock und Stralsund auszufahren. Die DB dokumentiert erneuerte Gleise und Weichen bei der Korridorsanierung Hamburg–Berlin, die auch einen Abschnitt in MV umfasst.",
    open: "Der Baufortschritt der genannten MV-i+-Maßnahmen und Betriebsdaten dazu, ob Störungen seltener zu Ausfällen führen und ob der Verkehr schneller wieder anläuft.",
    relatedSources: [
      ["DB · Zwischenbericht zur Korridorsanierung", "https://zbir.deutschebahn.com/2026/de/konzern-zwischenlagebericht-ungeprueft/entwicklung-der-geschaeftsfelder/geschaeftsfeld-db-infrago/entwicklung-der-infrastruktur/"]
    ]
  }],
  "MV26-09-027": [{
    date: "2026-12-16",
    reviewed: "2026-12-16",
    type: "Quellenprüfung",
    text: "Für MV-i+ gibt es eine nach Priorität geordnete Projektliste. Bei möglichen Streckenreaktivierungen hat das Land Fahrgastpotenziale untersucht und für die Kaiserbahn nach positivem Potenzialbefund eine standardisierte Nutzen-Kosten-Untersuchung vorgesehen. Für die Südbahn liegen Varianten mit Aussagen zu Erreichbarkeit, Nachfrage und Investitionskosten vor.",
    sourceTitle: "VMV · Reihenfolge der MV-i+-Projekte",
    url: "https://www.vmv-mbh.de/die-vmv/foerderung/https-www-vmv-mv-i-rahmenvereinbarung-vmv-und-db-ag/",
    evidence: "Für MV-i+ gibt es eine nach Priorität geordnete Projektliste. Bei möglichen Streckenreaktivierungen hat das Land Fahrgastpotenziale untersucht und für die Kaiserbahn nach positivem Potenzialbefund eine standardisierte Nutzen-Kosten-Untersuchung vorgesehen. Für die Südbahn liegen Varianten mit Aussagen zu Erreichbarkeit, Nachfrage und Investitionskosten vor. Offen sind dokumentierte Auswahlentscheidungen für konkrete Projekte und Angebotsausweitungen, in denen auch die Klimawirkung und die Abwägung zwischen den vier Vertragskriterien nachvollziehbar sind.",
    status: "partial",
    reason: "Für MV-i+ gibt es eine nach Priorität geordnete Projektliste. Bei möglichen Streckenreaktivierungen hat das Land Fahrgastpotenziale untersucht und für die Kaiserbahn nach positivem Potenzialbefund eine standardisierte Nutzen-Kosten-Untersuchung vorgesehen. Für die Südbahn liegen Varianten mit Aussagen zu Erreichbarkeit, Nachfrage und Investitionskosten vor.",
    open: "Dokumentierte Auswahlentscheidungen für konkrete Projekte und Angebotsausweitungen, in denen auch die Klimawirkung und die Abwägung zwischen den vier Vertragskriterien nachvollziehbar sind.",
    relatedSources: [
      ["Landtag · Konsequenzen aus der Potenzialanalyse, PDF-S. 2", "https://www.dokumentation.landtag-mv.de/parldok/dokument/63230/8_4365_untersuchung_zu_moeglichen_reaktivierungen_von_schienenstrecken#page=2"],
      ["VMV und VBB · Variantenuntersuchung zur Südbahn", "https://mil.brandenburg.de/sixcms/media.php/9/Prignitz%20S%C3%BCdmecklenburg%20Abschlussbericht.4621356.pdf#page=3"]
    ],
    checklist: [
      { title: "Für MV-i+ ist die Reihenfolge der gemeinsam verfolgten Projekte veröffentlicht", detail: "Die VMV führt die Projekte der Rahmenvereinbarung in ihrer Beschlussreihenfolge auf.", source: 0 },
      { title: "Für die Südbahn liegen Varianten mit Verkehrs-, Erschließungs- und Kostendaten vor", detail: "Die gemeinsame Untersuchung vergleicht Varianten für Nachfrage, Erschließung und Infrastrukturkosten.", source: 2 },
      { title: "Auswahlentscheidungen machen einschließlich der Klimawirkung nachvollziehbar, wie die vier Kriterien für Projekte und Angebotsausweitungen gewichtet wurden", detail: "Offen bleibt die dokumentierte Abwägung aller vier Kriterien bei konkreten Entscheidungen." }
    ]
  }],
  "MV26-09-028": [{
    date: "2026-12-16",
    reviewed: "2026-12-16",
    type: "Quellenprüfung",
    text: "Das Land hat sechs Strecken auf ihr Fahrgastpotenzial untersuchen lassen. Für die Kaiserbahn kündigte es als nächsten Schritt eine vertiefte Nutzen-Kosten-Untersuchung an. MV-i+ führt konkrete Stationsvorhaben, etwa den Ausbau des Bahnhofs Gadebusch.",
    sourceTitle: "Landtag · Strecken und nächste Untersuchungen, PDF-S. 2",
    url: "https://www.dokumentation.landtag-mv.de/parldok/dokument/63230/8_4365_untersuchung_zu_moeglichen_reaktivierungen_von_schienenstrecken#page=2",
    evidence: "Das Land hat sechs Strecken auf ihr Fahrgastpotenzial untersuchen lassen. Für die Kaiserbahn kündigte es als nächsten Schritt eine vertiefte Nutzen-Kosten-Untersuchung an. MV-i+ führt konkrete Stationsvorhaben, etwa den Ausbau des Bahnhofs Gadebusch. Offen sind der aktuelle Planungsstand nach dem Potenzialvergleich und eine MV-i+-Projektübersicht, die für Reaktivierungen und zusätzliche Haltepunkte den erwarteten Nutzen und den nächsten Planungsschritt ausweist.",
    status: "partial",
    reason: "Das Land hat sechs Strecken auf ihr Fahrgastpotenzial untersuchen lassen. Für die Kaiserbahn kündigte es als nächsten Schritt eine vertiefte Nutzen-Kosten-Untersuchung an. MV-i+ führt konkrete Stationsvorhaben, etwa den Ausbau des Bahnhofs Gadebusch.",
    open: "Der aktuelle Planungsstand nach dem Potenzialvergleich und eine MV-i+-Projektübersicht, die für Reaktivierungen und zusätzliche Haltepunkte den erwarteten Nutzen und den nächsten Planungsschritt ausweist.",
    relatedSources: [
      ["PTV im Auftrag der VMV · Vergleich von sechs Strecken", "https://media.frag-den-staat.de/files/foi/997709/vmv-fahrgastpotenziale-streckenreaktivierungen-bericht-03042025_geschwaerzt.pdf#page=43"],
      ["VMV · Stationsvorhaben im Rahmen von MV-i+", "https://www.vmv-mbh.de/die-vmv/foerderung/https-www-vmv-mv-i-rahmenvereinbarung-vmv-und-db-ag/"]
    ]
  }],
  "MV26-09-029": [{
    date: "2026-12-16",
    reviewed: "2026-12-16",
    type: "Quellenprüfung",
    text: "Für die Darßbahn sind Bauabschnitte und Planungsleistungen dokumentiert. Die Landesregierung nannte 2027 als vorgesehenen Baubeginn für den ersten Abschnitt. Für die Südanbindung Usedom bestätigt der Bund die Anmeldung für das GVFG-Bundesprogramm 2026 bis 2030. Der Wirtschaftsausschuss hatte sich bereits mit Machbarkeitsstudie und Vorplanung befasst.",
    sourceTitle: "Landtag · Zeitplan Darßbahn, PDF-S. 5",
    url: "https://www.dokumentation.landtag-mv.de/parldok/dokument/67074/8_5390_planungsstand_und_kostenschaetzung_zur_reaktivierung_der_darssbahn#page=5",
    evidence: "Für die Darßbahn sind Bauabschnitte und Planungsleistungen dokumentiert. Die Landesregierung nannte 2027 als vorgesehenen Baubeginn für den ersten Abschnitt. Für die Südanbindung Usedom bestätigt der Bund die Anmeldung für das GVFG-Bundesprogramm 2026 bis 2030. Der Wirtschaftsausschuss hatte sich bereits mit Machbarkeitsstudie und Vorplanung befasst. Offen sind für die Darßbahn der tatsächliche Baubeginn und der weitere Genehmigungsfortschritt sowie für Usedom die tragfähige Planungs- und Finanzierungsperspektive.",
    status: "partial",
    reason: "Für die Darßbahn sind Bauabschnitte und Planungsleistungen dokumentiert. Die Landesregierung nannte 2027 als vorgesehenen Baubeginn für den ersten Abschnitt. Für die Südanbindung Usedom bestätigt der Bund die Anmeldung für das GVFG-Bundesprogramm 2026 bis 2030. Der Wirtschaftsausschuss hatte sich bereits mit Machbarkeitsstudie und Vorplanung befasst.",
    open: "Für die Darßbahn der tatsächliche Baubeginn und der weitere Genehmigungsfortschritt sowie für Usedom die tragfähige Planungs- und Finanzierungsperspektive.",
    relatedSources: [
      ["UBB · Projektbeschreibung Darßbahn", "https://www.ubb-online.com/ubb/ueber-uns/infrastrukturprojekte"],
      ["Landtag · Ausschussbefassung zur Südanbindung", "https://www.dokumentation.landtag-mv.de/parldok/dokument/68448/8_0100_100_sitzung_des_ausschusses_fuer_wirtschaft_infrastruktur_energie_tourismus_und_arbeit_wirtschaftsausschuss_am_27_november_2025#page=1"],
      ["Bund · Anmeldung Südanbindung, PDF-S. 105", "https://dserver.bundestag.de/btd/21/041/2104115.pdf#page=105"]
    ],
    checklist: [
      { title: "Für die Darßbahn sind Bauabschnitte und der vorgesehene Baubeginn dokumentiert", detail: "Die Landtagsantwort nennt Bauabschnitte und einen vorgesehenen Baubeginn.", source: 0 },
      { title: "Die Südanbindung Usedom wurde für das GVFG-Bundesprogramm angemeldet", detail: "Die Bundesregierung bestätigt die Anmeldung zum GVFG-Bundesprogramm.", source: 3 },
      { title: "Bei der Darßbahn sind der tatsächliche Baubeginn und weitere Genehmigungsschritte dokumentiert", detail: "Offen bleiben dokumentierter Baubeginn und weitere Genehmigungsschritte." },
      { title: "Für die Südanbindung sind Planung, Finanzierung und nächster verbindlicher Schritt geklärt", detail: "Offen bleiben die Finanzierung und ein verbindlicher nächster Planungsschritt für die Südanbindung." }
    ]
  }],
  "MV26-09-030": [{
    date: "2026-12-16",
    reviewed: "2026-12-16",
    type: "Quellenprüfung",
    text: "Die Bundesregierung bestätigt die Anmeldung der Südanbindung durch das Land und die Bereitschaft, eine GVFG-Förderung zu prüfen. Für die Darßbahn hat das Land den vorgesehenen Finanzierungsweg beschrieben. Laut Land soll die UBB den konkreten Förderantrag mit weiter fortgeschrittener Planung einreichen.",
    sourceTitle: "Bund · Antwort zur Initiative des Landes, PDF-S. 105",
    url: "https://dserver.bundestag.de/btd/21/041/2104115.pdf#page=105",
    evidence: "Die Bundesregierung bestätigt die Anmeldung der Südanbindung durch das Land und die Bereitschaft, eine GVFG-Förderung zu prüfen. Für die Darßbahn hat das Land den vorgesehenen Finanzierungsweg beschrieben. Laut Land soll die UBB den konkreten Förderantrag mit weiter fortgeschrittener Planung einreichen. Offen sind für die Darßbahn ein dokumentierter Förderantrag oder eine konkrete Finanzierungsverhandlung mit dem Bund und für beide Projekte die jeweiligen Bundesentscheidungen.",
    status: "partial",
    reason: "Die Bundesregierung bestätigt die Anmeldung der Südanbindung durch das Land und die Bereitschaft, eine GVFG-Förderung zu prüfen. Für die Darßbahn hat das Land den vorgesehenen Finanzierungsweg beschrieben. Laut Land soll die UBB den konkreten Förderantrag mit weiter fortgeschrittener Planung einreichen.",
    open: "Für die Darßbahn ein dokumentierter Förderantrag oder eine konkrete Finanzierungsverhandlung mit dem Bund und für beide Projekte die jeweiligen Bundesentscheidungen.",
    relatedSources: [
      ["Landtag · Finanzierung und Antragsweg der Darßbahn, PDF-S. 3", "https://www.dokumentation.landtag-mv.de/parldok/dokument/67074/8_5390_planungsstand_und_kostenschaetzung_zur_reaktivierung_der_darssbahn#page=3"]
    ],
    checklist: [
      { title: "Der Bund bestätigt die Anmeldung für Usedom und seine Bereitschaft, eine finanzielle Beteiligung zu prüfen", detail: "Die Bundesantwort bestätigt den Vorstoß und die Prüfung einer anteiligen Förderung.", source: 0 },
      { title: "Für die Darßbahn liegt ein konkreter Förderantrag oder eine dokumentierte Finanzierungsverhandlung mit dem Bund vor", detail: "Offen ist ein konkreter Antrag oder eine dokumentierte Finanzierungsverhandlung zur Darßbahn." },
      { title: "Entscheidungen des Bundes zu beiden Vorhaben sind dokumentiert", detail: "Offen bleiben Förderentscheidungen für beide Projekte." }
    ]
  }],
  "MV26-09-031": [{
    date: "2026-12-16",
    reviewed: "2026-12-16",
    type: "Quellenprüfung",
    text: "MV und Brandenburg beauftragten ihre Verkehrsminister 2025, mit dem Bund die Finanzierung der Strecken Neustadt (Dosse)–Güstrow und Parchim–Waren zu prüfen. Beide Länder bezeichneten eine maßgebliche Beteiligung des Bundes als Voraussetzung. Die Verkehrsminister bekräftigten 2026 den gemeinsamen Einsatz. Die gemeinsame Potenzialstudie betrachtet Varianten über Karow bei Plau am See.",
    sourceTitle: "Landesregierungen · Gemeinsamer Kabinettsbeschluss",
    url: "https://brandenburg.de/cms/detail.php/brandenburg_06.c.888125.de",
    evidence: "MV und Brandenburg beauftragten ihre Verkehrsminister 2025, mit dem Bund die Finanzierung der Strecken Neustadt (Dosse)–Güstrow und Parchim–Waren zu prüfen. Beide Länder bezeichneten eine maßgebliche Beteiligung des Bundes als Voraussetzung. Die Verkehrsminister bekräftigten 2026 den gemeinsamen Einsatz. Die gemeinsame Potenzialstudie betrachtet Varianten über Karow bei Plau am See. Offen ist ein dokumentierter gemeinsamer Vorstoß gegenüber dem Bund, der die Investitionen am Knoten Karow ausdrücklich nennt. Eine Bundesfinanzierung wäre ein eigener Meilenstein.",
    status: "partial",
    reason: "MV und Brandenburg beauftragten ihre Verkehrsminister 2025, mit dem Bund die Finanzierung der Strecken Neustadt (Dosse)–Güstrow und Parchim–Waren zu prüfen. Beide Länder bezeichneten eine maßgebliche Beteiligung des Bundes als Voraussetzung. Die Verkehrsminister bekräftigten 2026 den gemeinsamen Einsatz. Die gemeinsame Potenzialstudie betrachtet Varianten über Karow bei Plau am See.",
    open: "Ein dokumentierter gemeinsamer Vorstoß gegenüber dem Bund, der die Investitionen am Knoten Karow ausdrücklich nennt. Eine Bundesfinanzierung wäre ein eigener Meilenstein.",
    relatedSources: [
      ["Brandenburg · Arbeitsgespräch vom Januar 2026", "https://mil.brandenburg.de/mil/de/presse/detail/~30-01-2026-min-gespraech-mit-mvp"],
      ["VMV und VBB · Varianten am Karower Kreuz, PDF-S. 65", "https://mil.brandenburg.de/sixcms/media.php/9/Prignitz%2520S%25C3%25BCdmecklenburg%2520Abschlussbericht.4621356.pdf#page=65"]
    ]
  }],
  "MV26-09-032": [{
    date: "2026-12-16",
    reviewed: "2026-12-16",
    type: "Quellenprüfung",
    text: "Die Ministerpräsidentin sprach den Ausbau der Vorpommernmagistrale beim Bundesverkehrsminister an. Das Land berichtet von einer Zusage zum Planungsstart. Für Lübeck–Schwerin dokumentiert die DB die Ausbauabschnitte und die neue Verbindungskurve bei Bad Kleinen. Das Land führt auch das VDE-1-Projekt Hagenow Land–Rostock als Ausbauvorhaben.",
    sourceTitle: "Land · Gespräch zur Vorpommernmagistrale",
    url: "https://land-mv.de/seite/vorpommern-magistrale-bund-sagt-beginn-der-planungen-zu",
    evidence: "Die Ministerpräsidentin sprach den Ausbau der Vorpommernmagistrale beim Bundesverkehrsminister an. Das Land berichtet von einer Zusage zum Planungsstart. Für Lübeck–Schwerin dokumentiert die DB die Ausbauabschnitte und die neue Verbindungskurve bei Bad Kleinen. Das Land führt auch das VDE-1-Projekt Hagenow Land–Rostock als Ausbauvorhaben. Offen sind konkrete aktuelle Interventionen des Landes für die beiden letztgenannten Strecken sowie der Planungs-, Finanzierungs- und Baustand aller drei Vorhaben.",
    status: "partial",
    reason: "Die Ministerpräsidentin sprach den Ausbau der Vorpommernmagistrale beim Bundesverkehrsminister an. Das Land berichtet von einer Zusage zum Planungsstart. Für Lübeck–Schwerin dokumentiert die DB die Ausbauabschnitte und die neue Verbindungskurve bei Bad Kleinen. Das Land führt auch das VDE-1-Projekt Hagenow Land–Rostock als Ausbauvorhaben.",
    open: "Konkrete aktuelle Interventionen des Landes für die beiden letztgenannten Strecken sowie der Planungs-, Finanzierungs- und Baustand aller drei Vorhaben.",
    relatedSources: [
      ["Land · Übersicht der Eisenbahnprojekte", "https://www.land-mv.de/seite/eisenbahn"],
      ["DB InfraGO · Projekt Lübeck–Schwerin", "https://bauprojekte.deutschebahn.com/p/luebeck-schwerin"]
    ],
    checklist: [
      { title: "Das Land hat die Vorpommernmagistrale beim Bundesverkehrsminister angesprochen", detail: "Die Landesregierung dokumentiert das Gespräch der Ministerpräsidentin mit dem Bundesverkehrsminister.", source: 0 },
      { title: "Der konkrete Einsatz des Landes für den zügigen Ausbau Hagenow Land–Rostock ist dokumentiert", detail: "Offen bleibt ein konkreter Vorstoß für Hagenow Land–Rostock." },
      { title: "Der konkrete Einsatz des Landes für den zügigen Ausbau Lübeck–Schwerin ist dokumentiert", detail: "Offen bleibt ein konkreter Vorstoß für Lübeck–Schwerin." }
    ]
  }],
  "MV26-09-034": [{
    date: "2026-12-16",
    reviewed: "2026-12-16",
    type: "Quellenprüfung",
    text: "Schwerin baut am Hauptbahnhof ein Fahrradparkhaus mit gesicherten Stellplätzen, Verleih und Lademöglichkeiten für E-Bikes. In Rövershagen nahm die DB im Dezember einen neuen Bahnsteig in Betrieb.",
    sourceTitle: "Stadt Schwerin · Mobilitätsstation",
    url: "https://wirtschaft.schwerin.de/news/richtfest-mobilitaetsstation/",
    evidence: "Schwerin baut am Hauptbahnhof ein Fahrradparkhaus mit gesicherten Stellplätzen, Verleih und Lademöglichkeiten für E-Bikes. In Rövershagen nahm die DB im Dezember einen neuen Bahnsteig in Betrieb. Offen sind die vollständige Ausstattung an weiteren Standorten sowie belegte Bus- und Rufbusanschlüsse, Park-and-Ride und barrierefreie Wege beim Umstieg.",
    status: "partial",
    reason: "Schwerin baut am Hauptbahnhof ein Fahrradparkhaus mit gesicherten Stellplätzen, Verleih und Lademöglichkeiten für E-Bikes. In Rövershagen nahm die DB im Dezember einen neuen Bahnsteig in Betrieb.",
    open: "Die vollständige Ausstattung an weiteren Standorten sowie belegte Bus- und Rufbusanschlüsse, Park-and-Ride und barrierefreie Wege beim Umstieg.",
    relatedSources: [
      ["DB InfraGO · Inbetriebnahme in Rövershagen", "https://bauprojekte.deutschebahn.com/p/roevershagen-bf/fahrplanaenderungen"],
      ["DB · Ausstattung in Güstrow", "https://www.bahnhof.de/guestrow/ausstattung-barrierefreiheit"]
    ],
    checklist: [
      { title: "Eine Mobilitätsstation mit sicheren Fahrradstellplätzen und Ladeangeboten für E-Bikes befindet sich in Schwerin im Bau", detail: "Der Schweriner Rohbau stand im September. Gesicherte Fahrradstellplätze und E-Bike-Lademöglichkeiten sind Teil des Vorhabens.", source: 0 },
      { title: "Ein neuer Bahnsteig in Rövershagen ist in Betrieb", detail: "Die DB nennt den Fahrplanwechsel vom 13. Dezember 2026 als Inbetriebnahmetermin.", source: 1 },
      { title: "Weitere Standorte verbinden barrierefreie Umstiege mit Bus, Rufbus, Fahrradparken, Park-and-Ride und Lademöglichkeiten nach Standortbedarf", detail: "Offen sind weitere Standorte mit belegten barrierefreien Wegen und passenden Anschlüssen und Umsteigeangeboten." }
    ]
  }],
  "MV26-09-036": [{
    date: "2026-12-16",
    reviewed: "2026-12-16",
    type: "Quellenprüfung",
    text: "Die RSAG dokumentiert batteriebetriebene Linienbusse in Rostock. Die VVR nahm 2026 auf Rügen einen weiteren E-Bus in Betrieb. Für Westmecklenburg II sind Akkuzüge vorgesehen. Im Teilnetz Warnow II fahren Dieseltriebwagen wegen Lieferverzögerungen länger als geplant.",
    sourceTitle: "RSAG · E-Busse im Betrieb",
    url: "https://www.rsag-online.de/aktuell/nachhaltigkeit/e-busse",
    evidence: "Die RSAG dokumentiert batteriebetriebene Linienbusse in Rostock. Die VVR nahm 2026 auf Rügen einen weiteren E-Bus in Betrieb. Für Westmecklenburg II sind Akkuzüge vorgesehen. Im Teilnetz Warnow II fahren Dieseltriebwagen wegen Lieferverzögerungen länger als geplant. Offen sind die tatsächlichen Einsatztermine der Akkuzüge und vergleichbare Flotten-, Betriebs- und Emissionsdaten für Bus und Bahn im Land.",
    status: "partial",
    reason: "Die RSAG dokumentiert batteriebetriebene Linienbusse in Rostock. Die VVR nahm 2026 auf Rügen einen weiteren E-Bus in Betrieb. Für Westmecklenburg II sind Akkuzüge vorgesehen. Im Teilnetz Warnow II fahren Dieseltriebwagen wegen Lieferverzögerungen länger als geplant.",
    open: "Die tatsächlichen Einsatztermine der Akkuzüge und vergleichbare Flotten-, Betriebs- und Emissionsdaten für Bus und Bahn im Land.",
    relatedSources: [
      ["Omnibusrevue · E-Bus auf Rügen", "https://www.omnibusrevue.de/nachrichten/technik/elektromobilitaet-vvr-nimmt-weiteren-e-bus-auf-ruegen-in-betrieb-3823925"],
      ["ODEG · Westmecklenburg II", "https://www.odeg.de/ihre-odeg/westmecklenburg"],
      ["Land · Fahrplanwechsel und Warnow II", "https://www.land-mv.de/aktuelles/presse/pressemitteilung/fahrplanwechsel-am-13122026"]
    ],
    checklist: [
      { title: "Elektrobusse sind im Linienverkehr in Rostock dokumentiert", detail: "Die RSAG dokumentiert batteriebetriebene Busse und ihre Ladeinfrastruktur.", source: 0 },
      { title: "Akkuzüge sind für Westmecklenburg II vorgesehen", detail: "Die ODEG beschreibt die vorgesehenen Akkutriebzüge auf dem Teilnetz.", source: 2 },
      { title: "Für die betroffenen Zugnetze ist der Umstieg im tatsächlichen Betrieb belegt", detail: "Für die Umstellung ist der tatsächliche Einsatz der Fahrzeuge zu belegen." },
      { title: "Vergleichsdaten zeigen die Entwicklung von Flotte, Fahrleistung und Emissionen bei Bus und Bahn", detail: "Benötigt werden landesweit vergleichbare Betriebs- und Emissionsdaten." }
    ]
  }],
  "MV26-09-037": [{
    date: "2026-12-16",
    reviewed: "2026-12-16",
    type: "Quellenprüfung",
    text: "Für bestimmte Leistungen im Teilnetz Westmecklenburg II verlangten die Vergabeunterlagen Akkutriebzüge. Für das Netz Warnow II ist die Umstellung auf Akkuzüge in den Verkehrsverträgen angelegt.",
    sourceTitle: "Land · Vergabe Westmecklenburg II, PDF-S. 2",
    url: "https://www.regierung-mv.de/serviceassistent/_php/download.php?datei_id=1674565#page=2",
    evidence: "Für bestimmte Leistungen im Teilnetz Westmecklenburg II verlangten die Vergabeunterlagen Akkutriebzüge. Für das Netz Warnow II ist die Umstellung auf Akkuzüge in den Verkehrsverträgen angelegt. Offen sind Entscheidungen bei weiteren Neuausschreibungen auf nicht elektrifizierten Strecken und die Begründungen eventueller Ausnahmen. Der Fahrzeugeinsatz ist separat zu belegen.",
    status: "partial",
    reason: "Für bestimmte Leistungen im Teilnetz Westmecklenburg II verlangten die Vergabeunterlagen Akkutriebzüge. Für das Netz Warnow II ist die Umstellung auf Akkuzüge in den Verkehrsverträgen angelegt.",
    open: "Entscheidungen bei weiteren Neuausschreibungen auf nicht elektrifizierten Strecken und die Begründungen eventueller Ausnahmen. Der Fahrzeugeinsatz ist separat zu belegen.",
    relatedSources: [
      ["Landtag · Antriebe in SPNV-Vergaben, PDF-S. 6", "https://www.dokumentation.landtag-mv.de/parldok/dokument/66306/8_5293_elektrifizierung_des_schienennetzes_in_mecklenburg_vorpommern#page=6"],
      ["VMV · Übergangsvertrag Warnow", "https://www.vmv-mbh.de/db-regio-erhaelt-zuschlag-im-vergabeverfahren-teilnetz-wanda/"]
    ]
  }],
  "MV26-09-040": [{
    date: "2026-12-16",
    reviewed: "2026-12-16",
    type: "Quellenprüfung",
    text: "Das Land hat ein Bahnsteiglängenkonzept erstellt. DB InfraGO hat im Dezember die Verlängerung der Bahnsteige 1 und 2/3 in Bützow um rund 35 Meter auf 355 Meter ausgeschrieben.",
    sourceTitle: "Landtag · Bahnsteiglängenkonzept, PDF-S. 2",
    url: "https://www.dokumentation.landtag-mv.de/parldok/dokument/60140/8_3546_bahnsteiglaengenkonzept_mecklenburg_vorpommern_2024#page=2",
    evidence: "Das Land hat ein Bahnsteiglängenkonzept erstellt. DB InfraGO hat im Dezember die Verlängerung der Bahnsteige 1 und 2/3 in Bützow um rund 35 Meter auf 355 Meter ausgeschrieben. Offen sind Zuschlag, Bau und Inbetriebnahme sowie eine aktuelle Standortliste mit zugeordneten Zuglängen und tatsächlichem Einsatz längerer Züge.",
    status: "active",
    reason: "Das Land hat ein Bahnsteiglängenkonzept erstellt. DB InfraGO hat im Dezember die Verlängerung der Bahnsteige 1 und 2/3 in Bützow um rund 35 Meter auf 355 Meter ausgeschrieben.",
    open: "Zuschlag, Bau und Inbetriebnahme sowie eine aktuelle Standortliste mit zugeordneten Zuglängen und tatsächlichem Einsatz längerer Züge.",
    relatedSources: [
      ["Öffentliche Vergabe · DB-Ausschreibung für Bützow", "https://oeffentlichevergabe.de/ui/de/search/details?lotId=LOT-0000&noticeId=26105136"]
    ],
    checklist: [
      { title: "Das Land hat den Bedarf im Bahnsteiglängenkonzept erfasst", detail: "Die Landtagsantwort benennt die im Bahnsteiglängenkonzept betrachteten Standorte.", source: 0 },
      { title: "DB InfraGO hat die Verlängerung in Bützow ausgeschrieben", detail: "Die Ausschreibung sieht eine Verlängerung um rund 35 Meter auf 355 Meter vor.", source: 1 },
      { title: "Vergabe, Bau und Inbetriebnahme der Verlängerung sind belegt", detail: "Zuschlag, Bau und Freigabe bleiben zu belegen." },
      { title: "Der Einsatz längerer Züge und weitere betroffene Stationen sind nachvollziehbar", detail: "Offen ist, wo und wann tatsächlich längere Züge eingesetzt werden." }
    ]
  }],
  "MV26-09-N001": [{
    date: "2026-12-16",
    reviewed: "2026-12-16",
    type: "Quellenprüfung",
    text: "Die Straßenbauverwaltung beschreibt die regelmäßige Zustandsbewertung als Grundlage der Erhaltung. Für 2026 waren Landesmittel für Erhalt sowie Um- und Ausbau vorgesehen. Parallel sind Neubauprojekte wie die Ortsumgehung Dargun im Bau.",
    sourceTitle: "Land · Straßenbauprogramm 2026",
    url: "https://www.regierung-mv.de/serviceassistent/_php/download.php?datei_id=1686550#page=1",
    evidence: "Die Straßenbauverwaltung beschreibt die regelmäßige Zustandsbewertung als Grundlage der Erhaltung. Für 2026 waren Landesmittel für Erhalt sowie Um- und Ausbau vorgesehen. Parallel sind Neubauprojekte wie die Ortsumgehung Dargun im Bau. Offen ist eine nachvollziehbare Gegenüberstellung von Erhalt und Neubau mit priorisierten Vorhaben, tatsächlichen Ausgaben und Begründungen für Ausnahmen.",
    status: "partial",
    reason: "Die Straßenbauverwaltung beschreibt die regelmäßige Zustandsbewertung als Grundlage der Erhaltung. Für 2026 waren Landesmittel für Erhalt sowie Um- und Ausbau vorgesehen. Parallel sind Neubauprojekte wie die Ortsumgehung Dargun im Bau.",
    open: "Eine nachvollziehbare Gegenüberstellung von Erhalt und Neubau mit priorisierten Vorhaben, tatsächlichen Ausgaben und Begründungen für Ausnahmen.",
    relatedSources: [
      ["Straßenbauverwaltung · Erhaltung", "https://www.strassen-mv.de/de/strassenbau/erhaltung/"],
      ["Straßenbauverwaltung · Dargun", "https://www.strassen-mv.de/de/projekte/bau/ou-dargun/"]
    ]
  }],
  "MV26-09-042": [{
    date: "2026-12-16",
    reviewed: "2026-12-16",
    type: "Quellenprüfung",
    text: "Messfahrzeuge erfassen Straßenoberflächen. Die Straßenbauverwaltung veröffentlicht Brückenzustandsnoten mit Stand Mai 2026 und erläutert, wie sie Brücken nach Zustand und Bedeutung priorisiert. Das Straßenbauprogramm nennt die für 2026 vorgesehenen Investitionen.",
    sourceTitle: "Straßenbauverwaltung · Straßenerfassung",
    url: "https://www.strassen-mv.de/de/strassenbau/erhaltung/",
    evidence: "Messfahrzeuge erfassen Straßenoberflächen. Die Straßenbauverwaltung veröffentlicht Brückenzustandsnoten mit Stand Mai 2026 und erläutert, wie sie Brücken nach Zustand und Bedeutung priorisiert. Das Straßenbauprogramm nennt die für 2026 vorgesehenen Investitionen. Offen sind eine veröffentlichte mehrjährige Projekt- und Finanzierungsliste für Landesstraßen und Landesbrücken sowie der Nachweis der realisierten Sanierungen.",
    status: "partial",
    reason: "Messfahrzeuge erfassen Straßenoberflächen. Die Straßenbauverwaltung veröffentlicht Brückenzustandsnoten mit Stand Mai 2026 und erläutert, wie sie Brücken nach Zustand und Bedeutung priorisiert. Das Straßenbauprogramm nennt die für 2026 vorgesehenen Investitionen.",
    open: "Eine veröffentlichte mehrjährige Projekt- und Finanzierungsliste für Landesstraßen und Landesbrücken sowie der Nachweis der realisierten Sanierungen.",
    relatedSources: [
      ["Straßenbauverwaltung · Brückenzustand", "https://www.strassen-mv.de/de/bruecken/zustand/"],
      ["Straßenbauverwaltung · Erhaltungsprioritäten", "https://www.strassen-mv.de/de/bruecken/erhaltung/"],
      ["Land · Straßenbauprogramm", "https://www.regierung-mv.de/serviceassistent/_php/download.php?datei_id=1686550#page=1"]
    ],
    checklist: [
      { title: "Landesstraßen werden mit Messfahrzeugen systematisch erfasst", detail: "Die Straßenbauverwaltung beschreibt die regelmäßige Messung nach einheitlichen Kriterien.", source: 0 },
      { title: "Die Verwaltung beschreibt, nach welchen Kriterien sie den Brückenerhalt priorisiert", detail: "Die Straßenbauverwaltung bewertet Zustand und verkehrliche Bedeutung der Bauwerke.", source: 2 },
      { title: "Eine veröffentlichte Projektliste zeigt Prioritäten und verlässlich finanzierte Sanierungen über mehrere Jahre", detail: "Benötigt wird eine mehrjährige Übersicht mit Prioritäten, Mitteln und Vorhaben." }
    ]
  }],
  "MV26-09-043": [{
    date: "2026-12-16",
    reviewed: "2026-12-16",
    type: "Quellenprüfung",
    text: "MV legte im Januar 2026 einen eigenen Bundesratsantrag zum Infrastruktur-Zukunftsgesetz vor. Die Landesbehörde veröffentlicht laufende Straßen-Anhörungsverfahren zentral.",
    sourceTitle: "Bundesrat · Antrag Mecklenburg-Vorpommerns, PDF-S. 1",
    url: "https://dserver.bundestag.de/brd/2025/0780-2-25.pdf#page=1",
    evidence: "MV legte im Januar 2026 einen eigenen Bundesratsantrag zum Infrastruktur-Zukunftsgesetz vor. Die Landesbehörde veröffentlicht laufende Straßen-Anhörungsverfahren zentral. Offen sind in MV tatsächlich eingeführte Beschleunigungsmaßnahmen für die betroffenen Straßenverfahren und vergleichbare Vorher-Nachher-Daten zu Dauer, Aufwand und Nachforderungen.",
    status: "active",
    reason: "MV legte im Januar 2026 einen eigenen Bundesratsantrag zum Infrastruktur-Zukunftsgesetz vor. Die Landesbehörde veröffentlicht laufende Straßen-Anhörungsverfahren zentral.",
    open: "In MV tatsächlich eingeführte Beschleunigungsmaßnahmen für die betroffenen Straßenverfahren und vergleichbare Vorher-Nachher-Daten zu Dauer, Aufwand und Nachforderungen.",
    relatedSources: [
      ["Straßenbauverwaltung · Laufende Anhörungen", "https://www.strassen-mv.de/de/planfeststellung/anhoerungen/"],
      ["Bundesregierung · Infrastruktur-Zukunftsgesetz", "https://www.bundesregierung.de/breg-de/aktuelles/infrastruktur-zukunftsgesetz-2399998"]
    ]
  }],
  "MV26-09-046-A": [{
    date: "2026-12-16",
    reviewed: "2026-12-16",
    type: "Quellenprüfung",
    text: "MV und Brandenburg haben den Ausbau der B96 gemeinsam als Anliegen vertreten und ihre Verkehrsminister haben die Abschnitte im Januar 2026 erörtert. Beim B110-Projekt Dargun sind die Abstimmung mit dem Bundesverkehrsministerium und die Freigabe des Baubeginns durch den Bund dokumentiert.",
    sourceTitle: "Landesregierungen · Gemeinsame B96-Position",
    url: "https://brandenburg.de/cms/detail.php/brandenburg_06.c.888125.de",
    evidence: "MV und Brandenburg haben den Ausbau der B96 gemeinsam als Anliegen vertreten und ihre Verkehrsminister haben die Abschnitte im Januar 2026 erörtert. Beim B110-Projekt Dargun sind die Abstimmung mit dem Bundesverkehrsministerium und die Freigabe des Baubeginns durch den Bund dokumentiert. Offen ist eine aktuelle Liste der vom Land beim Bund vertretenen prioritären Straßenprojekte mit Forderungen und Reaktionen je Vorhaben. Die tatsächliche Umsetzung wird auf der gesonderten Karte verfolgt.",
    status: "partial",
    reason: "MV und Brandenburg haben den Ausbau der B96 gemeinsam als Anliegen vertreten und ihre Verkehrsminister haben die Abschnitte im Januar 2026 erörtert. Beim B110-Projekt Dargun sind die Abstimmung mit dem Bundesverkehrsministerium und die Freigabe des Baubeginns durch den Bund dokumentiert.",
    open: "Eine aktuelle Liste der vom Land beim Bund vertretenen prioritären Straßenprojekte mit Forderungen und Reaktionen je Vorhaben. Die tatsächliche Umsetzung wird auf der gesonderten Karte verfolgt.",
    relatedSources: [
      ["Brandenburg · Gespräch mit dem MV-Verkehrsminister", "https://mil.brandenburg.de/mil/de/presse/detail/~30-01-2026-min-gespraech-mit-mvp"],
      ["Landtag · Austausch mit dem Bund zur Ortsumgehung Dargun, PDF-S. 1–2", "https://www.dokumentation.landtag-mv.de/parldok/dokument/67723/8_5450_ortsumgehung_dargun#page=1"]
    ]
  }],
  "MV26-09-047": [{
    date: "2026-12-16",
    reviewed: "2026-12-16",
    type: "Quellenprüfung",
    text: "Die Ortsumgehung Dargun ging im Juni 2026 in Bau. Die Straßenbauverwaltung nennt die Entlastung der Ortsdurchfahrt als Ziel. In Wolgast laufen Arbeiten an der Ortsumgehung zur Entlastung der Stadt und zur besseren Anbindung Usedoms.",
    sourceTitle: "Straßenbauverwaltung · Baustart und Ziele in Dargun",
    url: "https://www.strassen-mv.de/de/projekte/bau/ou-dargun/",
    evidence: "Die Ortsumgehung Dargun ging im Juni 2026 in Bau. Die Straßenbauverwaltung nennt die Entlastung der Ortsdurchfahrt als Ziel. In Wolgast laufen Arbeiten an der Ortsumgehung zur Entlastung der Stadt und zur besseren Anbindung Usedoms. Offen sind die tatsächliche Entlastung nach Verkehrsfreigabe und projektbezogene Vorher-Nachher-Daten zu Verkehr und Sicherheit.",
    status: "partial",
    reason: "Die Ortsumgehung Dargun ging im Juni 2026 in Bau. Die Straßenbauverwaltung nennt die Entlastung der Ortsdurchfahrt als Ziel. In Wolgast laufen Arbeiten an der Ortsumgehung zur Entlastung der Stadt und zur besseren Anbindung Usedoms.",
    open: "Die tatsächliche Entlastung nach Verkehrsfreigabe und projektbezogene Vorher-Nachher-Daten zu Verkehr und Sicherheit.",
    relatedSources: [
      ["Straßenbauverwaltung · Ortsumgehung Wolgast", "https://www.strassen-mv.de/de/ou-wolgast/ueberblick/"]
    ]
  }],
  "MV26-09-048": [{
    date: "2026-12-16",
    reviewed: "2026-12-16",
    type: "Quellenprüfung",
    text: "In der Regionalplanung Rostock sind die Anbindungen von Seehafen und Güterverkehrszentrum ausdrücklich erfasst. Die Ortsumgehung Wolgast berücksichtigt die Verkehrsanbindung der Insel Usedom.",
    sourceTitle: "Planungsverband Rostock · Fachbeitrag Verkehr, PDF-S. 118",
    url: "https://www.planungsverband-rostock.de/wp-content/uploads/2025/12/4_1_Fachbeitrag_RREPRostockSept25.pdf#page=118",
    evidence: "In der Regionalplanung Rostock sind die Anbindungen von Seehafen und Güterverkehrszentrum ausdrücklich erfasst. Die Ortsumgehung Wolgast berücksichtigt die Verkehrsanbindung der Insel Usedom. Offen sind vergleichbare Beispiele für weitere Wirtschafts- und Tourismusstandorte und veröffentlichte Entscheidungen, aus denen das Gewicht der Erreichbarkeit hervorgeht.",
    status: "partial",
    reason: "In der Regionalplanung Rostock sind die Anbindungen von Seehafen und Güterverkehrszentrum ausdrücklich erfasst. Die Ortsumgehung Wolgast berücksichtigt die Verkehrsanbindung der Insel Usedom.",
    open: "Vergleichbare Beispiele für weitere Wirtschafts- und Tourismusstandorte und veröffentlichte Entscheidungen, aus denen das Gewicht der Erreichbarkeit hervorgeht.",
    relatedSources: [
      ["DEGES · Ortsumgehung Wolgast", "https://www.deges.de/projekte/projekt/b-111-neubau-ortsumgehung-wolgast/"]
    ]
  }],
  "MV26-09-049": [{
    date: "2026-12-16",
    reviewed: "2026-12-16",
    type: "Quellenprüfung",
    text: "Die Landesverwaltung beschreibt die Routenprüfung und das laufende Genehmigungsverfahren über VEMAGS. Der Landtag behandelte Anforderungen an Schwertransporte und die nutzbare Infrastruktur.",
    sourceTitle: "Straßenbauverwaltung · Verfahren für Großraum- und Schwertransporte",
    url: "https://www.strassen-mv.de/de/verwaltungsleistungen/grossraum-schwerverkehr/",
    evidence: "Die Landesverwaltung beschreibt die Routenprüfung und das laufende Genehmigungsverfahren über VEMAGS. Der Landtag behandelte Anforderungen an Schwertransporte und die nutzbare Infrastruktur. Offen sind eine aktuelle Übersicht tatsächlich verfügbarer Korridore sowie belastbare Angaben zu Sperrungen, Umwegen und Genehmigungszeiten.",
    status: "partial",
    reason: "Die Landesverwaltung beschreibt die Routenprüfung und das laufende Genehmigungsverfahren über VEMAGS. Der Landtag behandelte Anforderungen an Schwertransporte und die nutzbare Infrastruktur.",
    open: "Eine aktuelle Übersicht tatsächlich verfügbarer Korridore sowie belastbare Angaben zu Sperrungen, Umwegen und Genehmigungszeiten.",
    relatedSources: [
      ["Landtag · Anforderungen an Großraum- und Schwertransporte", "https://www.dokumentation.landtag-mv.de/parldok/dokument/55988/anforderungen_an_den_grossraum_und_schwertransportverkehr.pdf#page=1"]
    ]
  }],
  "MV26-09-050": [{
    date: "2026-12-16",
    reviewed: "2026-12-16",
    type: "Quellenprüfung",
    text: "Die Straßenbauverwaltung beschreibt die systematische Erfassung von Unfallhäufungen. Im Landkreis Vorpommern-Greifswald tagte die Unfallkommission im Dezember. Das Land dokumentiert zudem Schulwegsicherungsangebote.",
    sourceTitle: "Straßenbauverwaltung · Analyse von Unfallhäufungen",
    url: "https://www.strassen-mv.de/de/verkehr/verkehrssicherheit/",
    evidence: "Die Straßenbauverwaltung beschreibt die systematische Erfassung von Unfallhäufungen. Im Landkreis Vorpommern-Greifswald tagte die Unfallkommission im Dezember. Das Land dokumentiert zudem Schulwegsicherungsangebote. Offen sind eine Übersicht ausgeführter Maßnahmen an Unfallstellen, Querungen und Schulwegen sowie deren Wirkungen auf Unfallzahlen und Geschwindigkeiten.",
    status: "partial",
    reason: "Die Straßenbauverwaltung beschreibt die systematische Erfassung von Unfallhäufungen. Im Landkreis Vorpommern-Greifswald tagte die Unfallkommission im Dezember. Das Land dokumentiert zudem Schulwegsicherungsangebote.",
    open: "Eine Übersicht ausgeführter Maßnahmen an Unfallstellen, Querungen und Schulwegen sowie deren Wirkungen auf Unfallzahlen und Geschwindigkeiten.",
    relatedSources: [
      ["Landkreis · Unfallkommission im Dezember", "https://www.kreis-vg.de/Landkreis/PM-Archiv/F%C3%BCr-mehr-Sicherheit-auf-unseren-Stra%C3%9Fen-Unfallkommission-tagte.php?FID=3079.47859.1&ModID=255"],
      ["Land · Schulwegsicherung", "https://www.land-mv.de/thema/verkehrssicherheit-und-schulweg"]
    ]
  }],
  "MV26-09-051": [{
    date: "2026-12-16",
    reviewed: "2026-12-16",
    type: "Quellenprüfung",
    text: "Die Autobahn GmbH meldete neue Schnellladeparks an der A14 in MV. Am 15. Dezember wurde der Ladepark der Stadtwerke Neustrelitz an der B96 eröffnet.",
    sourceTitle: "Autobahn GmbH · Schnellladeparks an der A14",
    url: "https://www.autobahn.de/presse/mitteilung/premiere-fuer-mecklenburg-vorpommern-schnellladeparks-an-der-a14-gehen-in-betrieb",
    evidence: "Die Autobahn GmbH meldete neue Schnellladeparks an der A14 in MV. Am 15. Dezember wurde der Ladepark der Stadtwerke Neustrelitz an der B96 eröffnet. Offen sind Daten zu verbleibenden regionalen Versorgungslücken und Fälle, in denen Ladeparks planmäßig mit Großbatteriespeichern kombiniert werden.",
    status: "partial",
    reason: "Die Autobahn GmbH meldete neue Schnellladeparks an der A14 in MV. Am 15. Dezember wurde der Ladepark der Stadtwerke Neustrelitz an der B96 eröffnet.",
    open: "Daten zu verbleibenden regionalen Versorgungslücken und Fälle, in denen Ladeparks planmäßig mit Großbatteriespeichern kombiniert werden.",
    relatedSources: [
      ["NDR/Tagesschau · Eröffnung in Neustrelitz", "https://www.tagesschau.de/inland/regional/mecklenburgvorpommern/e-ladepark-in-neustrelitz-eroeffnet%2Cmvregioneubrandenburg-6160.html"]
    ],
    checklist: [
      { title: "Schnellladeparks an der A14 sind in Betrieb", detail: "Die Autobahn GmbH meldet den Betrieb der Schnellladeparks.", source: 0 },
      { title: "Ein weiterer Ladepark ist in Neustrelitz eröffnet", detail: "Der NDR dokumentiert die Eröffnung an der B96 am 15. Dezember.", source: 1 },
      { title: "Flächendaten zeigen, wo das Angebot ausreichend ist und wo Versorgungslücken bleiben", detail: "Offen bleiben Auswertungen zur räumlichen Versorgung und zur Nachfrage." },
      { title: "Kombinierte Vorhaben mit Lademöglichkeiten und Großbatteriespeicher sind dokumentiert", detail: "Offen bleibt die belegte Kopplung konkreter Ladeparks mit Großspeichern." }
    ]
  }],
  "MV26-09-052": [{
    date: "2026-12-16",
    reviewed: "2026-12-16",
    type: "Quellenprüfung",
    text: "In Rostock fahren E-Busse und der dafür angepasste Betriebshof ist in Betrieb. Auf Rügen kam 2026 ein weiterer E-Bus hinzu. Für klimafreundlichen Schwerlastverkehr gibt es eine Bundesförderung.",
    sourceTitle: "RSAG · Betriebshof und alternative Antriebe",
    url: "https://www.rsag-online.de/unternehmen/presse/pressemitteilungen/2023/saubere-und-emissionsfreie-antriebstechniken-umgebauter-busbetriebshof-der-rsag-eingeweiht",
    evidence: "In Rostock fahren E-Busse und der dafür angepasste Betriebshof ist in Betrieb. Auf Rügen kam 2026 ein weiterer E-Bus hinzu. Für klimafreundlichen Schwerlastverkehr gibt es eine Bundesförderung. Offen sind aktuelle Förderentscheidungen und eingesetzte Fahrzeuge für den Wirtschafts- und Schwerlastverkehr in MV sowie der Beitrag des Landes zu diesen Projekten.",
    status: "partial",
    reason: "In Rostock fahren E-Busse und der dafür angepasste Betriebshof ist in Betrieb. Auf Rügen kam 2026 ein weiterer E-Bus hinzu. Für klimafreundlichen Schwerlastverkehr gibt es eine Bundesförderung.",
    open: "Aktuelle Förderentscheidungen und eingesetzte Fahrzeuge für den Wirtschafts- und Schwerlastverkehr in MV sowie der Beitrag des Landes zu diesen Projekten.",
    relatedSources: [
      ["Omnibusrevue · Weiterer E-Bus auf Rügen", "https://www.omnibusrevue.de/nachrichten/technik/elektromobilitaet-vvr-nimmt-weiteren-e-bus-auf-ruegen-in-betrieb-3823925"],
      ["Bundesverkehrsministerium · Förderung Schwerlastverkehr", "https://www.bmv.de/SharedDocs/DE/Pressemitteilungen/2026/005-schnieder-bmv-foerdert-klimafreundlichen-schwerlastverkehr.html"]
    ]
  }],
  "MV26-09-053": [{
    date: "2026-12-16",
    reviewed: "2026-12-16",
    type: "Quellenprüfung",
    text: "Das Land hat ein Zielnetz entwickelt und 2026 Kommunen am Entwurf beteiligt. Das Straßenbauamt kündigte im Juni Arbeiten zur Schließung der Lücke zwischen Groß Schönwalde und Hanshagen an.",
    sourceTitle: "Land · Landesradnetz",
    url: "https://www.land-mv.de/seite/landesradnetz",
    evidence: "Das Land hat ein Zielnetz entwickelt und 2026 Kommunen am Entwurf beteiligt. Das Straßenbauamt kündigte im Juni Arbeiten zur Schließung der Lücke zwischen Groß Schönwalde und Hanshagen an. Offen sind der verbindliche Netzstand, fertiggestellte Lückenschlüsse und ein Vergleich der durchgängig befahrbaren Strecken mit dem Ausgangsstand.",
    status: "partial",
    reason: "Das Land hat ein Zielnetz entwickelt und 2026 Kommunen am Entwurf beteiligt. Das Straßenbauamt kündigte im Juni Arbeiten zur Schließung der Lücke zwischen Groß Schönwalde und Hanshagen an.",
    open: "Der verbindliche Netzstand, fertiggestellte Lückenschlüsse und ein Vergleich der durchgängig befahrbaren Strecken mit dem Ausgangsstand.",
    relatedSources: [
      ["Kröpelin · Beteiligung am Zielnetz", "https://kroepelin.sitzung-mv.de/public/vo020?TOLFDNR=13884&VOLFDNR=2332&refresh=false&selfaction=print"],
      ["Straßenbauverwaltung · Lückenschluss", "https://www.strassen-mv.de/de/presse/informationen/?id=220891&processor=processor.sa.pressemitteilung"]
    ],
    checklist: [
      { title: "Der Entwurf für das Landesradnetz ist veröffentlicht", detail: "Das Land dokumentiert den Zielnetzentwurf und den weiteren Prozess.", source: 0 },
      { title: "Kommunen konnten 2026 zum Entwurf Stellung nehmen", detail: "Die Kröpeliner Verwaltung dokumentiert die Beteiligungsphase 2026.", source: 1 },
      { title: "Zielnetz, realisierte Lückenschlüsse und der Zuwachs durchgängig befahrbarer Strecken sind dokumentiert", detail: "Offen bleiben der verbindliche Netzstand und der messbare Zuwachs durch realisierte Lückenschlüsse." }
    ]
  }],
  "MV26-09-056": [{
    date: "2026-12-16",
    reviewed: "2026-12-16",
    type: "Quellenprüfung",
    text: "Rostock meldete im September 28 neue Fahrradbügel. In Schwerin ist ein Fahrradparkhaus mit gesicherten Stellplätzen am Hauptbahnhof im Bau.",
    sourceTitle: "Stadt Rostock · Neue Fahrradbügel",
    url: "https://rathaus.rostock.de/meldungen/415103",
    evidence: "Rostock meldete im September 28 neue Fahrradbügel. In Schwerin ist ein Fahrradparkhaus mit gesicherten Stellplätzen am Hauptbahnhof im Bau. Offen sind die Inbetriebnahme in Schwerin sowie eine Übersicht über die zusätzlich nutzbaren Stellplätze und deren Sicherungsstandard an weiteren Standorten.",
    status: "partial",
    reason: "Rostock meldete im September 28 neue Fahrradbügel. In Schwerin ist ein Fahrradparkhaus mit gesicherten Stellplätzen am Hauptbahnhof im Bau.",
    open: "Die Inbetriebnahme in Schwerin sowie eine Übersicht über die zusätzlich nutzbaren Stellplätze und deren Sicherungsstandard an weiteren Standorten.",
    relatedSources: [
      ["Stadt Schwerin · Fahrradparkhaus am Bahnhof", "https://wirtschaft.schwerin.de/news/richtfest-mobilitaetsstation/"]
    ]
  }],
  "MV26-09-059": [{
    date: "2026-12-16",
    reviewed: "2026-12-16",
    type: "Quellenprüfung",
    text: "Das Land hat Kommunen in die Netzplanung einbezogen. Landkreis Vorpommern-Rügen und Gemeinde Klausdorf haben für den Radweg an der NVP 10 die Aufgaben bei Planung, Bau und Unterhaltung in einer Kooperationsvereinbarung konkretisiert.",
    sourceTitle: "Land · Gemeinsame Netzplanung",
    url: "https://www.land-mv.de/seite/landesradnetz",
    evidence: "Das Land hat Kommunen in die Netzplanung einbezogen. Landkreis Vorpommern-Rügen und Gemeinde Klausdorf haben für den Radweg an der NVP 10 die Aufgaben bei Planung, Bau und Unterhaltung in einer Kooperationsvereinbarung konkretisiert. Offen sind vergleichbare Vereinbarungen mit dem Land als Straßenbaulastträger und nachvollziehbare Ergebnisse auch für Sanierung und dauerhafte Unterhaltung.",
    status: "partial",
    reason: "Das Land hat Kommunen in die Netzplanung einbezogen. Landkreis Vorpommern-Rügen und Gemeinde Klausdorf haben für den Radweg an der NVP 10 die Aufgaben bei Planung, Bau und Unterhaltung in einer Kooperationsvereinbarung konkretisiert.",
    open: "Vergleichbare Vereinbarungen mit dem Land als Straßenbaulastträger und nachvollziehbare Ergebnisse auch für Sanierung und dauerhafte Unterhaltung.",
    relatedSources: [
      ["Landkreis · Kooperationsvereinbarung NVP 10", "https://ris.kreis-vr.de/sessionnet/bi_vr/getfile.php?id=87248&type=do#page=2"]
    ]
  }],
  "MV26-09-060": [{
    date: "2026-12-16",
    reviewed: "2026-12-16",
    type: "Quellenprüfung",
    text: "Seit August können Anträge für den Radwegebau im Förderportal des LFI gestellt werden. Für das Sonderprogramm „Stadt und Land“ nennt das Land Bundesmittel bis 2030.",
    sourceTitle: "LFI · Online-Anträge für den Radwegebau",
    url: "https://www.lfi-mv.de/faq-foerderportal/",
    evidence: "Seit August können Anträge für den Radwegebau im Förderportal des LFI gestellt werden. Für das Sonderprogramm „Stadt und Land“ nennt das Land Bundesmittel bis 2030. Offen sind verlässliche Bewilligungszeiträume je Förderprogramm und Vergleiche zu Bearbeitungsdauer, Zahl der Nachforderungen und Aufwand bei Kommunen.",
    status: "partial",
    reason: "Seit August können Anträge für den Radwegebau im Förderportal des LFI gestellt werden. Für das Sonderprogramm „Stadt und Land“ nennt das Land Bundesmittel bis 2030.",
    open: "Verlässliche Bewilligungszeiträume je Förderprogramm und Vergleiche zu Bearbeitungsdauer, Zahl der Nachforderungen und Aufwand bei Kommunen.",
    relatedSources: [
      ["Land · Förderprogramme und Bundesmittel bis 2030", "https://land-mv.de/seite/foerderprogramme-radverkehrsinfrastruktur"]
    ]
  }],
  "MV26-09-063": [{
    date: "2026-12-16",
    reviewed: "2026-12-16",
    type: "Quellenprüfung",
    text: "Die AGFK nennt in ihrer Mitteilung von 2026 Landesfördermittel als Finanzierungsquelle und dokumentiert laufende Beratung. Hinzu kommt das vom Bund geförderte Projekt LandRadMV.",
    sourceTitle: "AGFK · Finanzierung der Facharbeit, PDF-S. 2",
    url: "https://agfk-mv.de/wp-content/uploads/AGFK-MV_Pressemitteilung_Werkzeugkasten_KI-Assitenz.pdf#page=2",
    evidence: "Die AGFK nennt in ihrer Mitteilung von 2026 Landesfördermittel als Finanzierungsquelle und dokumentiert laufende Beratung. Hinzu kommt das vom Bund geförderte Projekt LandRadMV. Offen sind Höhe, Laufzeit und dokumentierte Weiterförderung der fachlichen Arbeit aus Landesmitteln für die neue Wahlperiode.",
    status: "partial",
    reason: "Die AGFK nennt in ihrer Mitteilung von 2026 Landesfördermittel als Finanzierungsquelle und dokumentiert laufende Beratung. Hinzu kommt das vom Bund geförderte Projekt LandRadMV.",
    open: "Höhe, Laufzeit und dokumentierte Weiterförderung der fachlichen Arbeit aus Landesmitteln für die neue Wahlperiode.",
    relatedSources: [
      ["AGFK · Bundesprojekt LandRadMV", "https://agfk-mv.de/2026/12/02/landradmv-gestartet-was-bremst-den-radwegebau-auf-dem-land/"],
      ["Land · Bisherige AGFK-Förderung", "https://www.regierung-mv.de/Landesregierung/wm/Infrastruktur/Radverkehr/agfk-mv/"]
    ]
  }],
  "MV26-09-064": [{
    date: "2026-12-16",
    reviewed: "2026-12-16",
    type: "Quellenprüfung",
    text: "Die Verkehrsministerkonferenz beschloss im Oktober 2026 einstimmig, den Fußverkehr und seine Verknüpfung mit dem ÖPNV zu stärken. Der Beschluss betont sichere Querungen und barrierefreie Wege.",
    sourceTitle: "Verkehrsministerkonferenz · TOP 6.6, PDF-S. 97–98",
    url: "https://table.media/assets/berlin/26_10_29_vmk-ergebnisse.pdf#page=97",
    evidence: "Die Verkehrsministerkonferenz beschloss im Oktober 2026 einstimmig, den Fußverkehr und seine Verknüpfung mit dem ÖPNV zu stärken. Der Beschluss betont sichere Querungen und barrierefreie Wege. Offen sind eine konkretere Forderung des Landes gegenüber dem Bund zu Rechten und Regelungen für zu Fuß Gehende und der weitere Umgang des Bundes mit dem Beschluss.",
    status: "partial",
    reason: "Die Verkehrsministerkonferenz beschloss im Oktober 2026 einstimmig, den Fußverkehr und seine Verknüpfung mit dem ÖPNV zu stärken. Der Beschluss betont sichere Querungen und barrierefreie Wege.",
    open: "Eine konkretere Forderung des Landes gegenüber dem Bund zu Rechten und Regelungen für zu Fuß Gehende und der weitere Umgang des Bundes mit dem Beschluss.",
    relatedSources: [
      ["Bund · Rolle der Verkehrsministerkonferenz", "https://www.bmv.de/DE/Ministerium/Ministerkonferenzen/Verkehrsministerkonferenz/verkehrsministerkonferenz.html"]
    ]
  }],
  "MV26-09-065": [{
    date: "2026-12-16",
    reviewed: "2026-12-16",
    type: "Quellenprüfung",
    text: "Landesverkehrswacht und Land dokumentieren Angebote für Kinder, ältere Menschen und junge Fahrerinnen und Fahrer.",
    sourceTitle: "Land · Verkehrssicherheitsarbeit",
    url: "https://www.land-mv.de/seite/verkehrssicherheit",
    evidence: "Landesverkehrswacht und Land dokumentieren Angebote für Kinder, ältere Menschen und junge Fahrerinnen und Fahrer. Offen sind konkrete zusätzliche Angebote, die Menschen mit Behinderungen einbeziehen, und Vergleichszahlen zu Umfang und Teilnahme bei allen vier Zielgruppen.",
    status: "partial",
    reason: "Landesverkehrswacht und Land dokumentieren Angebote für Kinder, ältere Menschen und junge Fahrerinnen und Fahrer.",
    open: "Konkrete zusätzliche Angebote, die Menschen mit Behinderungen einbeziehen, und Vergleichszahlen zu Umfang und Teilnahme bei allen vier Zielgruppen.",
    relatedSources: [
      ["Landesverkehrswacht · Angebote für Schulen", "https://www.verkehrswacht-mv.de/angebote/schule"],
      ["Landesverkehrswacht · Junge Fahrerinnen und Fahrer", "https://www.verkehrswacht-mv.de/angebote/junge-fahrer-fahrerinnen"],
      ["Landesverkehrswacht · Sicher mobil", "https://www.verkehrswacht-mv.de/angebote/erwachsene-senioren/sicher-mobil"]
    ]
  }],
  "MV26-09-066": [{
    date: "2026-12-16",
    reviewed: "2026-12-16",
    type: "Quellenprüfung",
    text: "Das Land und die Landesverkehrswacht unterstützen Schulwegsicherung und Mobilitätsbildung. In Rostock ist eine Abstimmung mit der RSAG zu einer konkreten Schulwegsituation dokumentiert.",
    sourceTitle: "Land · Sichere Schulwege",
    url: "https://www.land-mv.de/thema/verkehrssicherheit-und-schulweg",
    evidence: "Das Land und die Landesverkehrswacht unterstützen Schulwegsicherung und Mobilitätsbildung. In Rostock ist eine Abstimmung mit der RSAG zu einer konkreten Schulwegsituation dokumentiert. Offen sind eine Übersicht tatsächlich eingeführter Schulwegpläne und baulicher Verbesserungen auf Wegen zu Kitas, Schulen und Haltestellen.",
    status: "partial",
    reason: "Das Land und die Landesverkehrswacht unterstützen Schulwegsicherung und Mobilitätsbildung. In Rostock ist eine Abstimmung mit der RSAG zu einer konkreten Schulwegsituation dokumentiert.",
    open: "Eine Übersicht tatsächlich eingeführter Schulwegpläne und baulicher Verbesserungen auf Wegen zu Kitas, Schulen und Haltestellen.",
    relatedSources: [
      ["Landesverkehrswacht · Schulwegsicherung in MV", "https://www.verkehrswacht-mv.de/angebote/schulwegsicherung-mv"],
      ["Stadt Rostock · Vorlage zur Schulwegsituation", "https://ksd.rostock.de/bi/vo020?TOLFDNR=7229906&VOLFDNR=1030332&refresh=false"]
    ],
    checklist: [
      { title: "Die Landesverkehrswacht bietet Schulwegsicherung und Materialien für die Mobilitätsbildung an", detail: "Die Landesverkehrswacht bietet Informationen und praktische Bausteine für sichere Schulwege.", source: 1 },
      { title: "Eine Kommune hat eine konkrete Schulwegsituation mit dem Verkehrsunternehmen bearbeitet", detail: "Die Rostocker Vorlage hält die Abstimmung mit der RSAG fest.", source: 2 },
      { title: "Datierte Schulwegpläne und bauliche Verbesserungen an Wegen zu Kitas, Schulen und Haltestellen sind für weitere Kommunen dokumentiert", detail: "Benötigt werden dokumentierte Schulwegpläne und realisierte Verbesserungen in weiteren Kommunen." }
    ]
  }],
  "MV26-09-067": [{
    date: "2026-12-16",
    reviewed: "2026-12-16",
    type: "Quellenprüfung",
    text: "Die Landesverkehrswacht stellt die MV-Rallye mit Bike & Bahn für die Klassen 7 bis 9 als aktuelles Angebot bereit. Laut DB Regio unterstützte das Landesamt für Umwelt, Naturschutz und Geologie die Erstellung der kostenlosen digitalen Unterrichtsmaterialien.",
    sourceTitle: "Landesverkehrswacht · MV-Rallye für Schulen",
    url: "https://www.verkehrswacht-mv.de/angebote/schule/mv-rallye-mit-bike-und-bahn",
    evidence: "Die Landesverkehrswacht stellt die MV-Rallye mit Bike & Bahn für die Klassen 7 bis 9 als aktuelles Angebot bereit. Laut DB Regio unterstützte das Landesamt für Umwelt, Naturschutz und Geologie die Erstellung der kostenlosen digitalen Unterrichtsmaterialien. Offen bleibt der erneute Nachweis des Angebots und der Unterstützung im nächsten Schuljahr. Nutzungszahlen können seine Reichweite genauer zeigen.",
    status: "done",
    reason: "Die Landesverkehrswacht stellt die MV-Rallye mit Bike & Bahn für die Klassen 7 bis 9 als aktuelles Angebot bereit. Laut DB Regio unterstützte das Landesamt für Umwelt, Naturschutz und Geologie die Erstellung der kostenlosen digitalen Unterrichtsmaterialien.",
    open: "Der erneute Nachweis des Angebots und der Unterstützung im nächsten Schuljahr. Nutzungszahlen können seine Reichweite genauer zeigen.",
    relatedSources: [
      ["DB Regio · Kooperationsprojekt", "https://www.dbregio-mecklenburg-vorpommern.de/db-regio-mv/Neues-E-Learning-Programm-fuer-Schulen-zur-Verkehrssicherheit-in-MV--13731574"]
    ]
  }],
  "MV26-09-073": [{
    date: "2026-12-16",
    reviewed: "2026-12-16",
    type: "Quellenprüfung",
    text: "Das Regionalisierungsgesetz regelt Bundesmittel und setzt für das Deutschlandticket einen Rahmen bis Ende 2030. MV hat eine Richtlinie zum Ausgleich von Mindereinnahmen 2026 veröffentlicht. Das Land fördert kommunale Rufbusse und Regiobusse über eigene Programme.",
    sourceTitle: "Bund · § 9 Regionalisierungsgesetz",
    url: "https://www.gesetze-im-internet.de/regg/__9.html",
    evidence: "Das Regionalisierungsgesetz regelt Bundesmittel und setzt für das Deutschlandticket einen Rahmen bis Ende 2030. MV hat eine Richtlinie zum Ausgleich von Mindereinnahmen 2026 veröffentlicht. Das Land fördert kommunale Rufbusse und Regiobusse über eigene Programme. Offen sind eine längerfristige, nachvollziehbare Gesamtlösung für Bus und Bahn zwischen allen drei Ebenen und die Finanzierung über bestehende Befristungen hinaus.",
    status: "partial",
    reason: "Das Regionalisierungsgesetz regelt Bundesmittel und setzt für das Deutschlandticket einen Rahmen bis Ende 2030. MV hat eine Richtlinie zum Ausgleich von Mindereinnahmen 2026 veröffentlicht. Das Land fördert kommunale Rufbusse und Regiobusse über eigene Programme.",
    open: "Eine längerfristige, nachvollziehbare Gesamtlösung für Bus und Bahn zwischen allen drei Ebenen und die Finanzierung über bestehende Befristungen hinaus.",
    relatedSources: [
      ["Land · Deutschlandticket-Richtlinie 2026, PDF-S. 11", "https://www.regierung-mv.de/static/Regierungsportal/Justizministerium/Inhalte/Rechtliches/AmtsBl.M-V/AmtsBl.%20M-V_52_2025-1.pdf#page=11"],
      ["VMV · Förderunterlagen für Busverkehre", "https://www.vmv-mbh.de/die-vmv/foerderung/downloads/"]
    ]
  }],
  "MV26-09-074": [{
    date: "2026-12-16",
    reviewed: "2026-12-16",
    type: "Quellenprüfung",
    text: "Der MV-Verkehrsminister verlangte im August 2026 eine Erhöhung der Regionalisierungsmittel. Die Verkehrsministerkonferenz bekräftigte im Oktober einstimmig ihre Forderung nach einer unverzüglichen und ausreichenden Aufstockung. Für das Deutschlandticket besteht eine Bundesregelung bis 2030.",
    sourceTitle: "Land · Position zur ostdeutschen Verkehrsministerkonferenz",
    url: "https://www.regierung-mv.de/Landesregierung/wm/Aktuell/?id=222406&processor=processor.sa.pressemitteilung",
    evidence: "Der MV-Verkehrsminister verlangte im August 2026 eine Erhöhung der Regionalisierungsmittel. Die Verkehrsministerkonferenz bekräftigte im Oktober einstimmig ihre Forderung nach einer unverzüglichen und ausreichenden Aufstockung. Für das Deutschlandticket besteht eine Bundesregelung bis 2030. Offen sind ein konkreter Vorstoß des Landes zur Höhe des Sockelbetrags, zur künftigen Dynamisierung und zur ausreichenden Finanzierung des Tickets.",
    status: "partial",
    reason: "Der MV-Verkehrsminister verlangte im August 2026 eine Erhöhung der Regionalisierungsmittel. Die Verkehrsministerkonferenz bekräftigte im Oktober einstimmig ihre Forderung nach einer unverzüglichen und ausreichenden Aufstockung. Für das Deutschlandticket besteht eine Bundesregelung bis 2030.",
    open: "Ein konkreter Vorstoß des Landes zur Höhe des Sockelbetrags, zur künftigen Dynamisierung und zur ausreichenden Finanzierung des Tickets.",
    relatedSources: [
      ["Verkehrsministerkonferenz · Regionalisierungsmittel, PDF-S. 47", "https://table.media/assets/berlin/26_10_29_vmk-ergebnisse.pdf#page=47"],
      ["Bund · Deutschlandticket-Finanzierung", "https://www.gesetze-im-internet.de/regg/__9.html"]
    ],
    checklist: [
      { title: "MV hat eine Erhöhung der Regionalisierungsmittel öffentlich gefordert", detail: "Das Land dokumentiert die Forderung seines Verkehrsministers im August 2026.", source: 0 },
      { title: "Die Länder haben die Aufstockung beim Bund gemeinsam und einstimmig eingefordert", detail: "Die einstimmige Entschließung fordert eine unverzügliche und ausreichende Erhöhung.", source: 1 },
      { title: "Konkrete Forderungen von MV zu Sockelbetrag, Dynamisierung und auskömmlicher Finanzierung des Deutschlandtickets sind veröffentlicht", detail: "Offen ist die konkrete Landesforderung zu Sockelbetrag, Anpassungsrate und Finanzierung des Deutschlandtickets." }
    ]
  }],
  "MV26-10-005": [{
    date: "2026-12-16",
    reviewed: "2026-12-16",
    type: "Quellenprüfung",
    text: "MV und vier weitere ostdeutsche Länder übergaben am 8. Oktober im Bundeskanzleramt einen Forderungskatalog zur künftigen EU-Agrarpolitik. Darin thematisierten sie Folgen für ländliche Räume.",
    sourceTitle: "Ostdeutsche Agrarminister drängen auf Kurskorrektur bei künftiger EU-Agrarpolitik Regierung MV",
    url: "https://mecklenburg-vorpommern.de/aktuelles/presse/pressemitteilung/ostdeutsche-agrarminister-draengen-auf-kurskorrektur-bei",
    evidence: "MV und vier weitere ostdeutsche Länder übergaben am 8. Oktober im Bundeskanzleramt einen Forderungskatalog zur künftigen EU-Agrarpolitik. Darin thematisierten sie Folgen für ländliche Räume. Noch zu belegen: Eine systematische Prüfung weiterer Bundes- und EU-Programme auf ihre Wirkung im ländlichen Raum.",
    status: "partial",
    reason: "MV und vier weitere ostdeutsche Länder übergaben am 8. Oktober im Bundeskanzleramt einen Forderungskatalog zur künftigen EU-Agrarpolitik. Darin thematisierten sie Folgen für ländliche Räume.",
    open: "Eine systematische Prüfung weiterer Bundes- und EU-Programme auf ihre Wirkung im ländlichen Raum.",
    relatedSources: [
      ["Land · ELER-Förderung 2023 bis 2027", "https://land-mv.de/seite/foerderung-2023-2027"]
    ]
  }],
  "MV26-10-008": [{
    date: "2026-12-16",
    reviewed: "2026-12-16",
    type: "Quellenprüfung",
    text: "Das Land förderte Dorfläden mit Treffpunktfunktion, etwa „Back & Schnack“ in Groß Stieten.",
    sourceTitle: "Ines Jesse: „Der neue Dorfladen schafft kurze Wege zum Einkaufen und einen Treffpunkt für die …",
    url: "https://mecklenburg-vorpommern.de/aktuelles/presse/pressemitteilung/ines-jesse-der-neue-dorfladen-schafft-kurze-wege-zum-einkaufen",
    evidence: "Das Land förderte Dorfläden mit Treffpunktfunktion, etwa „Back & Schnack“ in Groß Stieten. Noch zu belegen: Weitere Standorte mit angebundenen sozialen Einrichtungen sowie Daten zur Nutzung der Treffpunkte.",
    status: "partial",
    reason: "Das Land förderte Dorfläden mit Treffpunktfunktion, etwa „Back & Schnack“ in Groß Stieten.",
    open: "Weitere Standorte mit angebundenen sozialen Einrichtungen sowie Daten zur Nutzung der Treffpunkte.",
    relatedSources: [
      ["Geförderte Projekte - Regierungsportal M-V", "https://www.neue-dorfmitte-mv.de/Standorte/"]
    ],
    checklist: [
      { title: "Ein öffentlich geförderter Dorfladen ist in Betrieb", detail: "Die Standortliste des Landes dokumentiert die Eröffnung in Groß Stieten.", source: 1 },
      { title: "Die Förderung verbindet Einkaufsmöglichkeit und Treffpunkt", detail: "Der Landesbericht nennt neben dem Einkauf auch die Treffpunktfunktion.", source: 0 },
      { title: "Weitere Förderfälle koppeln Dorfladen und soziale Einrichtung. Nutzungsdaten sind verfügbar", detail: "Offen bleibt die Reichweite der Kombination aus sozialen Einrichtungen und Nahversorgung." }
    ]
  }],
  "MV26-10-011": [{
    date: "2026-12-16",
    reviewed: "2026-12-16",
    type: "Quellenprüfung",
    text: "MV brachte mit Niedersachsen und dem Saarland im Bundesrat den Entschließungsantrag 533/26 zur Verankerung von Klimaanpassung und Naturschutz in Artikel 91a Grundgesetz ein. Die Vorlage ging zur Beratung in die Ausschüsse.",
    sourceTitle: "Land · Gemeinsame Bundesratsinitiative vom 25. September",
    url: "https://www.regierung-mv.de/Landesregierung/em/Aktuell/?id=223828&processor=processor.sa.pressemitteilung",
    evidence: "MV brachte mit Niedersachsen und dem Saarland im Bundesrat den Entschließungsantrag 533/26 zur Verankerung von Klimaanpassung und Naturschutz in Artikel 91a Grundgesetz ein. Die Vorlage ging zur Beratung in die Ausschüsse. Noch zu belegen: Das Ergebnis der Bundesratsberatungen und eine mögliche Grundgesetzänderung als gesonderte Schritte.",
    status: "done",
    reason: "MV brachte mit Niedersachsen und dem Saarland im Bundesrat den Entschließungsantrag 533/26 zur Verankerung von Klimaanpassung und Naturschutz in Artikel 91a Grundgesetz ein. Die Vorlage ging zur Beratung in die Ausschüsse.",
    open: "Das Ergebnis der Bundesratsberatungen und eine mögliche Grundgesetzänderung als gesonderte Schritte.",
    relatedSources: [
      ["Hessische Staatskanzlei · Bundesratsdrucksache 533/26 · PDF-S. 19", "https://staatskanzlei.hessen.de/sites/staatskanzlei.hessen.de/files/2026-09/abstimmungsverhalten_hessens_in_der_1068-sitzung_des_bundesrates_.pdf#page=19"],
      ["Bundestag · Abstimmung über den gesonderten Bundestagsantrag", "https://www.bundestag.de/dokumente/textarchiv/2026/kw39-de-klimafolgen-1211266"]
    ],
    checklist: [
      { title: "MV hat im Bundesrat eine konkrete Grundgesetzänderung mit beantragt", detail: "Der Landesbericht nennt Mecklenburg-Vorpommern, Niedersachsen und das Saarland als Antragsteller.", source: 0 },
      { title: "Der Antrag ist mit Drucksachennummer und beteiligten Ländern dokumentiert", detail: "Der Antrag 533/26 ist im Abstimmungsbericht dokumentiert.", source: 1 },
      { title: "Über die Initiative und eine mögliche Grundgesetzänderung ist entschieden", detail: "Die weitere Beratung und eine mögliche Änderung des Grundgesetzes sind gesondert zu verfolgen." }
    ]
  }],
  "MV26-10-012-A": [{
    date: "2026-12-16",
    reviewed: "2026-12-16",
    type: "Quellenprüfung",
    text: "LEADER läuft in MV weiter. Eine Lokale Aktionsgruppe rief 2026 zur Einreichung von Projekten für 2027 auf.",
    sourceTitle: "LEADER-Förderung in Mecklenburg-Vorpommern – Förderdatenbank",
    url: "https://foerderdatenbank.d-s-e-e.de/foerderprogramme/leader-foerderung-in-mecklenburg-vorpommern",
    evidence: "LEADER läuft in MV weiter. Eine Lokale Aktionsgruppe rief 2026 zur Einreichung von Projekten für 2027 auf. Noch zu belegen: Aktuelle Bewilligungs- und Auszahlungsdaten im nächsten Berichtszeitraum.",
    status: "done",
    reason: "LEADER läuft in MV weiter. Eine Lokale Aktionsgruppe rief 2026 zur Einreichung von Projekten für 2027 auf.",
    open: "Aktuelle Bewilligungs- und Auszahlungsdaten im nächsten Berichtszeitraum.",
    relatedSources: [
      ["Aufruf zur Einreichung von Projektideen für die LEADER-Förderung 2027 – Noch bis zum 30. Juni … · PDF-S. 1", "https://amtusedomnord.de/wp-content/uploads/2026/04/2026-03-06_LEADER_LAG-VK_PM-Projektaufruf-2026-2.pdf#page=1"]
    ]
  }],
  "MV26-10-012-B": [{
    date: "2026-12-16",
    reviewed: "2026-12-16",
    type: "Quellenprüfung",
    text: "Die LEADER-Akteure in MV vertreten ihre Anliegen für die Zeit ab 2028. Der frühere Umsetzungsbericht dokumentiert Aktivitäten gegenüber der EU.",
    sourceTitle: "LEADER ab 2028: Gemeinsam für starke ländliche Räume LEADER Rügen",
    url: "https://www.leader-ruegen.de/news/1/1292181/nachrichten/leader-ab-2028-gemeinsam-f%C3%BCr-starke-l%C3%A4ndliche-r%C3%A4ume.html",
    evidence: "Die LEADER-Akteure in MV vertreten ihre Anliegen für die Zeit ab 2028. Der frühere Umsetzungsbericht dokumentiert Aktivitäten gegenüber der EU. Noch zu belegen: Eine aktuelle Landesposition mit dem geforderten Finanzrahmen und Adressaten.",
    status: "partial",
    reason: "Die LEADER-Akteure in MV vertreten ihre Anliegen für die Zeit ab 2028. Der frühere Umsetzungsbericht dokumentiert Aktivitäten gegenüber der EU.",
    open: "Eine aktuelle Landesposition mit dem geforderten Finanzrahmen und Adressaten.",
    relatedSources: [
      ["Drs08-5486-Anlage 1.xlsx · PDF-S. 60", "https://www.dokumentation.landtag-mv.de/parldok/dokument/68360/8_5486_umsetzung_von_beschluessen_des_landtages_und_geplante_rechtsetzungsvorhaben_der_landesregierung_in_der_8_wahlperiode#page=60"]
    ]
  }],
  "MV26-10-016": [{
    date: "2026-12-16",
    reviewed: "2026-12-16",
    type: "Quellenprüfung",
    text: "Das Land kündigte am 14. Dezember an, ab Frühjahr 2027 vier Modellkommunen für die Ländlichen GestaltungsRäume auszuwählen. Je Kommune ist ein Bürger-Verfügungsfonds von 100.000 Euro vorgesehen.",
    sourceTitle: "Land · Schwerpunkte vom 14. Dezember 2026",
    url: "https://www.land-mv.de/aktuelles/presse/pressemitteilung/backhaus-mehr-moeglichkeiten-fuer-die-menschen-mehr",
    evidence: "Das Land kündigte am 14. Dezember an, ab Frühjahr 2027 vier Modellkommunen für die Ländlichen GestaltungsRäume auszuwählen. Je Kommune ist ein Bürger-Verfügungsfonds von 100.000 Euro vorgesehen. Noch zu belegen: Auswahl und Bewilligung sowie nachweislich umgesetzte Vorhaben der Daseinsvorsorge.",
    status: "partial",
    reason: "Das Land kündigte am 14. Dezember an, ab Frühjahr 2027 vier Modellkommunen für die Ländlichen GestaltungsRäume auszuwählen. Je Kommune ist ein Bürger-Verfügungsfonds von 100.000 Euro vorgesehen.",
    open: "Auswahl und Bewilligung sowie nachweislich umgesetzte Vorhaben der Daseinsvorsorge.",
    relatedSources: [
      ["Haushaltsplan-Entwurf M-V 2026/2027 · PDF-S. 161", "https://www.landtag-mv.de/fileadmin/1.Abteilung_P/PA4_Finanzausschuss/Dokumente_8.WP/Unterlagen_zum_Haushalt/Hpl_2026_2027/EP06-Wirtschaft.pdf#page=161"]
    ],
    checklist: [
      { title: "Die Landesregierung hat ein erweitertes Modell mit vier Kommunen und Bürgerfonds angekündigt", detail: "Vier Modellkommunen sollen ab Frühjahr 2027 ausgewählt werden.", source: 0 },
      { title: "Modellkommunen sind ausgewählt und Mittel bewilligt", detail: "Das Land sieht 100.000 Euro pro Modellkommune für Bürger-Verfügungsfonds vor." },
      { title: "Die Kommunen dokumentieren umgesetzte Vorhaben und ihre Wirkung für die Daseinsvorsorge", detail: "Offen sind Projektberichte und Nachweise über die verbesserte Versorgung vor Ort." }
    ]
  }],
  "MV26-10-017": [{
    date: "2026-12-16",
    reviewed: "2026-12-16",
    type: "Quellenprüfung",
    text: "Das Landesprogramm veröffentlicht Förderbedingungen und konkrete geförderte Standorte. In Groß Stieten eröffnete 2026 ein Dorfladen.",
    sourceTitle: "So fördern wir Ihre Neue Dorfmitte - Regierungsportal M-V",
    url: "https://www.neue-dorfmitte-mv.de/F%C3%B6rderung/",
    evidence: "Das Landesprogramm veröffentlicht Förderbedingungen und konkrete geförderte Standorte. In Groß Stieten eröffnete 2026 ein Dorfladen. Noch zu belegen: Eine belegte Weiterentwicklung der Initiative und Angaben zur tatsächlichen Nutzung der Ortskerne.",
    status: "partial",
    reason: "Das Landesprogramm veröffentlicht Förderbedingungen und konkrete geförderte Standorte. In Groß Stieten eröffnete 2026 ein Dorfladen.",
    open: "Eine belegte Weiterentwicklung der Initiative und Angaben zur tatsächlichen Nutzung der Ortskerne.",
    relatedSources: [
      ["Geförderte Projekte - Regierungsportal M-V", "https://www.neue-dorfmitte-mv.de/Standorte/"]
    ]
  }],
  "MV26-10-019": [{
    date: "2026-12-16",
    reviewed: "2026-12-16",
    type: "Quellenprüfung",
    text: "MV übergab gemeinsam mit anderen ostdeutschen Ländern der Bundesregierung Forderungen zur künftigen EU-Förderung und warnte im Dezember vor Einbußen ab 2028.",
    sourceTitle: "Ostdeutsche Agrarminister drängen auf Kurskorrektur bei künftiger EU-Agrarpolitik Regierung MV",
    url: "https://mecklenburg-vorpommern.de/aktuelles/presse/pressemitteilung/ostdeutsche-agrarminister-draengen-auf-kurskorrektur-bei",
    evidence: "MV übergab gemeinsam mit anderen ostdeutschen Ländern der Bundesregierung Forderungen zur künftigen EU-Förderung und warnte im Dezember vor Einbußen ab 2028. Noch zu belegen: Ein aktueller Nachweis der Vertretung gegenüber der EU und konkrete Forderungen zum Erhalt weiterer ländlicher Förderlinien neben der GAP.",
    status: "partial",
    reason: "MV übergab gemeinsam mit anderen ostdeutschen Ländern der Bundesregierung Forderungen zur künftigen EU-Förderung und warnte im Dezember vor Einbußen ab 2028.",
    open: "Ein aktueller Nachweis der Vertretung gegenüber der EU und konkrete Forderungen zum Erhalt weiterer ländlicher Förderlinien neben der GAP.",
    relatedSources: [
      ["Land · Schwerpunkte vom 14. Dezember 2026", "https://www.land-mv.de/aktuelles/presse/pressemitteilung/backhaus-mehr-moeglichkeiten-fuer-die-menschen-mehr"],
      ["Land · ELER-Förderung 2023 bis 2027", "https://land-mv.de/seite/foerderung-2023-2027"]
    ]
  }],
  "MV26-10-021": [{
    date: "2026-12-16",
    reviewed: "2026-12-16",
    type: "Quellenprüfung",
    text: "Das Land betreibt ein digitales Förderportal für ausgewählte Programme. Das Serviceportal bündelt die Antragsunterlagen zur integrierten ländlichen Entwicklung.",
    sourceTitle: "Neues Förderportal startet Regierung MV",
    url: "https://www.land-mv.de/aktuelles/presse/pressemitteilung/neues-foerderportal-startet",
    evidence: "Das Land betreibt ein digitales Förderportal für ausgewählte Programme. Das Serviceportal bündelt die Antragsunterlagen zur integrierten ländlichen Entwicklung. Noch zu belegen: Der durchgängige digitale Einsatz im ILE-Vollzug und Vergleichszahlen zu Dauer und Aufwand.",
    status: "partial",
    reason: "Das Land betreibt ein digitales Förderportal für ausgewählte Programme. Das Serviceportal bündelt die Antragsunterlagen zur integrierten ländlichen Entwicklung.",
    open: "Der durchgängige digitale Einsatz im ILE-Vollzug und Vergleichszahlen zu Dauer und Aufwand.",
    relatedSources: [
      ["Förderung: Zuschuss für die integrierte ländliche Entwicklung beantragen (FöRL ILE M-V) …", "https://www.mv-serviceportal.de/leistung/142724235"]
    ]
  }],
  "MV26-10-022": [{
    date: "2026-12-16",
    reviewed: "2026-12-16",
    type: "Quellenprüfung",
    text: "Der Fonds für Vorpommern und das östliche Mecklenburg ist zugänglich. Die Landesregierung hat das Amt für die regionale Begleitung neu besetzt.",
    sourceTitle: "Fonds für Vorpommern und das östliche Mecklenburg Regierung MV",
    url: "https://land-mv.de/seite/fonds-fuer-vorpommern-und-das-oestliche-mecklenburg",
    evidence: "Der Fonds für Vorpommern und das östliche Mecklenburg ist zugänglich. Die Landesregierung hat das Amt für die regionale Begleitung neu besetzt. Noch zu belegen: Ein aktueller Umsetzungsbericht, der Projekte und Ergebnisse den Zielen der Vorpommernstrategie zuordnet.",
    status: "partial",
    reason: "Der Fonds für Vorpommern und das östliche Mecklenburg ist zugänglich. Die Landesregierung hat das Amt für die regionale Begleitung neu besetzt.",
    open: "Ein aktueller Umsetzungsbericht, der Projekte und Ergebnisse den Zielen der Vorpommernstrategie zuordnet.",
    relatedSources: [
      ["Schwesig ernennt Staats­sekretä­rinnen und Staats­sekretäre Regierung MV", "https://land-mv.de/aktuelles/presse/pressemitteilung/schwesig-ernennt-staatssekretaerinnen-und-staatssekretaere"]
    ]
  }],
  "MV26-10-023": [{
    date: "2026-12-16",
    reviewed: "2026-12-16",
    type: "Quellenprüfung",
    text: "Das Land hat das Amt des parlamentarischen Staatssekretärs neu besetzt und führt den Fonds fort.",
    sourceTitle: "Schwesig ernennt Staats­sekretä­rinnen und Staats­sekretäre Regierung MV",
    url: "https://land-mv.de/aktuelles/presse/pressemitteilung/schwesig-ernennt-staatssekretaerinnen-und-staatssekretaere",
    evidence: "Das Land hat das Amt des parlamentarischen Staatssekretärs neu besetzt und führt den Fonds fort. Noch zu belegen: Aktuelle Sitzungs- und Tätigkeitsnachweise für Rat und Lenkungsgruppe nach dem Regierungswechsel.",
    status: "partial",
    reason: "Das Land hat das Amt des parlamentarischen Staatssekretärs neu besetzt und führt den Fonds fort.",
    open: "Aktuelle Sitzungs- und Tätigkeitsnachweise für Rat und Lenkungsgruppe nach dem Regierungswechsel.",
    relatedSources: [
      ["Fundstelle vorpommern-fonds.de", "https://www.vorpommern-fonds.de/Kontakt"],
      ["Fonds für Vorpommern und das östliche Mecklenburg Regierung MV", "https://land-mv.de/seite/fonds-fuer-vorpommern-und-das-oestliche-mecklenburg"]
    ]
  }],
  "MV26-10-028": [{
    date: "2026-12-16",
    reviewed: "2026-12-16",
    type: "Quellenprüfung",
    text: "MV fordert mit den ostdeutschen Ressorts Änderungen der GAP ab 2028. Das Land beziffert drohende Einbußen durch Kappung und Degression.",
    sourceTitle: "Ostdeutsche Agrarminister drängen auf Kurskorrektur bei künftiger EU-Agrarpolitik Regierung MV",
    url: "https://mecklenburg-vorpommern.de/aktuelles/presse/pressemitteilung/ostdeutsche-agrarminister-draengen-auf-kurskorrektur-bei",
    evidence: "MV fordert mit den ostdeutschen Ressorts Änderungen der GAP ab 2028. Das Land beziffert drohende Einbußen durch Kappung und Degression. Noch zu belegen: Ein zusammenhängender Verhandlungsstand zu Finanzierung, sozialer Ausgestaltung, Umweltwirkung und dem Verzicht auf pauschale Kappung.",
    status: "partial",
    reason: "MV fordert mit den ostdeutschen Ressorts Änderungen der GAP ab 2028. Das Land beziffert drohende Einbußen durch Kappung und Degression.",
    open: "Ein zusammenhängender Verhandlungsstand zu Finanzierung, sozialer Ausgestaltung, Umweltwirkung und dem Verzicht auf pauschale Kappung.",
    relatedSources: [
      ["Backhaus: Mehr Möglichkeiten für die Menschen, mehr Wertschöpfung für unser Land Regierung MV", "https://www.land-mv.de/aktuelles/presse/pressemitteilung/backhaus-mehr-moeglichkeiten-fuer-die-menschen-mehr"]
    ],
    checklist: [
      { title: "MV hat der Bundesregierung gemeinsam mit anderen Ländern konkrete Forderungen übergeben", detail: "Fünf ostdeutsche Länder übergaben den gemeinsamen Forderungskatalog im Bundeskanzleramt.", source: 0 },
      { title: "Das Land hat mögliche Folgen von Kappung und Degression für MV berechnet", detail: "Die Landesregierung berechnete mögliche Einbußen anhand der Förderdaten von 2024.", source: 1 },
      { title: "Die Position zu Finanzierung, sozialer Ausgestaltung und ökologischer Wirkung ist für den weiteren Verhandlungsstand dokumentiert", detail: "Die endgültigen Bedingungen der Förderung ab 2028 werden noch verhandelt." }
    ]
  }],
  "MV26-10-035": [{
    date: "2026-12-16",
    reviewed: "2026-12-16",
    type: "Quellenprüfung",
    text: "Die Landesfachberatung beschreibt konkrete Maßnahmen zum Humuserhalt. Die Klimaanpassungsstrategie greift Bodenfruchtbarkeit und natürliche Wasserspeicherung auf.",
    sourceTitle: "Grundsätze der Humuswirtschaft · PDF-S. 1",
    url: "https://www.landwirtschaft-mv.de/serviceassistent/download?id=1633313#page=1",
    evidence: "Die Landesfachberatung beschreibt konkrete Maßnahmen zum Humuserhalt. Die Klimaanpassungsstrategie greift Bodenfruchtbarkeit und natürliche Wasserspeicherung auf. Noch zu belegen: Belegte Flächen und vergleichbare Messdaten zu Humus, Bodenbedeckung, Verdichtung und Wasserspeicherung.",
    status: "partial",
    reason: "Die Landesfachberatung beschreibt konkrete Maßnahmen zum Humuserhalt. Die Klimaanpassungsstrategie greift Bodenfruchtbarkeit und natürliche Wasserspeicherung auf.",
    open: "Belegte Flächen und vergleichbare Messdaten zu Humus, Bodenbedeckung, Verdichtung und Wasserspeicherung.",
    relatedSources: [
      ["Handlungsfeld – **Boden** · PDF-S. 52", "https://land-mv.de/sites/default/files/2026-10/Klimaanpassungstrategie_MV_26_0.pdf#page=52"]
    ]
  }],
  "MV26-10-036": [{
    date: "2026-12-16",
    reviewed: "2026-12-16",
    type: "Quellenprüfung",
    text: "Die Wasserstrategie sieht mehr Wasserrückhalt vor. Für Serrahn-Süd ist ein wasserrechtliches Verfahren für die Wiedervernässung dokumentiert.",
    sourceTitle: "Wasserstrategie für Mecklenburg-Vorpommern · PDF-S. 64",
    url: "https://land-mv.de/sites/default/files/2026-10/Wasserstrategie_MV.pdf#page=64",
    evidence: "Die Wasserstrategie sieht mehr Wasserrückhalt vor. Für Serrahn-Süd ist ein wasserrechtliches Verfahren für die Wiedervernässung dokumentiert. Noch zu belegen: Ausgeführte Staumaßnahmen oder umgestellte Entwässerungssysteme mit nachgewiesener Wirkung auf Rückhalt und Grundwasserneubildung.",
    status: "partial",
    reason: "Die Wasserstrategie sieht mehr Wasserrückhalt vor. Für Serrahn-Süd ist ein wasserrechtliches Verfahren für die Wiedervernässung dokumentiert.",
    open: "Ausgeführte Staumaßnahmen oder umgestellte Entwässerungssysteme mit nachgewiesener Wirkung auf Rückhalt und Grundwasserneubildung.",
    relatedSources: [
      ["Landtag · Wiedervernässung des Niedermoorgebiets Serrahn-Süd · PDF-S. 1", "https://www.dokumentation.landtag-mv.de/parldok/dokument/71383#page=1"]
    ],
    checklist: [
      { title: "Das Land hat Wasserrückhalt als Ziel der Wasserstrategie festgehalten", detail: "Die Wasserstrategie beschreibt Anpassungen von Stau- und Entwässerungssystemen.", source: 0 },
      { title: "Für ein konkretes Niedermoor ist ein wasserrechtliches Verfahren dokumentiert", detail: "Die Landtagsantwort dokumentiert das wasserrechtliche Verfahren für das Niedermoor.", source: 1 },
      { title: "Staumaßnahmen oder Änderungen der Entwässerung sind umgesetzt", detail: "Offen sind die Ausführung und die betroffenen Flächen." },
      { title: "Messdaten zeigen mehr Wasserrückhalt oder Grundwasserneubildung", detail: "Offen bleiben aussagekräftige hydrologische Vorher-Nachher-Daten." }
    ]
  }],
  "MV26-10-037": [{
    date: "2026-12-16",
    reviewed: "2026-12-16",
    type: "Quellenprüfung",
    text: "Der Maßnahmenkatalog setzt Prüfungen zum Wasserrückhalt an. Für ein konkretes Niedermoor liegt eine dokumentierte Projektprüfung vor.",
    sourceTitle: "MASSNAHMENKATALOG · PDF-S. 18",
    url: "https://www.regierung-mv.de/static/Regierungsportal/Ministerium%20f%C3%BCr%20Landwirtschaft%20und%20Umwelt/Inhalte/Wasserstrategie_MV_Massnahmenkatalog.pdf#page=18",
    evidence: "Der Maßnahmenkatalog setzt Prüfungen zum Wasserrückhalt an. Für ein konkretes Niedermoor liegt eine dokumentierte Projektprüfung vor. Noch zu belegen: Eine Auswertung für Moor und Niederung sowie Wald, Acker und Grünland in höheren Lagen.",
    status: "active",
    reason: "Der Maßnahmenkatalog setzt Prüfungen zum Wasserrückhalt an. Für ein konkretes Niedermoor liegt eine dokumentierte Projektprüfung vor.",
    open: "Eine Auswertung für Moor und Niederung sowie Wald, Acker und Grünland in höheren Lagen.",
    relatedSources: [
      ["MASSNAHMENKATALOG · PDF-S. 31", "https://www.regierung-mv.de/static/Regierungsportal/Ministerium%20f%C3%BCr%20Landwirtschaft%20und%20Umwelt/Inhalte/Wasserstrategie_MV_Massnahmenkatalog.pdf#page=31"],
      ["Landtag · Wiedervernässung des Niedermoorgebiets Serrahn-Süd · PDF-S. 1", "https://www.dokumentation.landtag-mv.de/parldok/dokument/71383#page=1"]
    ]
  }],
  "MV26-10-040": [{
    date: "2026-12-16",
    reviewed: "2026-12-16",
    type: "Quellenprüfung",
    text: "Die Palu-Richtlinie fördert Wiedervernässung und angepasste Nutzung. Das Verbundvorhaben PaludiMV erprobt Nutzung und Verarbeitung. Einzelne bisherige Fördermaßnahmen sind geschlossen.",
    sourceTitle: "MoorAgentur MV – Palu",
    url: "https://www.mooragentur-mv.de/moor-infos/page/palu-richtlinie/",
    evidence: "Die Palu-Richtlinie fördert Wiedervernässung und angepasste Nutzung. Das Verbundvorhaben PaludiMV erprobt Nutzung und Verarbeitung. Einzelne bisherige Fördermaßnahmen sind geschlossen. Noch zu belegen: Verlässliche neue Förderzugänge für Technik und regionale Verarbeitung samt Bewilligungen und Laufzeiten.",
    status: "partial",
    reason: "Die Palu-Richtlinie fördert Wiedervernässung und angepasste Nutzung. Das Verbundvorhaben PaludiMV erprobt Nutzung und Verarbeitung. Einzelne bisherige Fördermaßnahmen sind geschlossen.",
    open: "Verlässliche neue Förderzugänge für Technik und regionale Verarbeitung samt Bewilligungen und Laufzeiten.",
    relatedSources: [
      ["MoorAgentur MV – AUKM", "https://www.mooragentur-mv.de/moor-infos/landesfoerderprogramme-00001/moorschonende-stauhaltung-und-paludikultur/"],
      ["Landgesellschaft Mecklenburg-Vorpommern – Pilotvorhaben Paludikultur", "https://www.lgmv.de/natur-und-klimaschutz/pilotvorhaben-paludikultur"]
    ],
    checklist: [
      { title: "Ein Landesprogramm unterstützt Wiedervernässung und angepasste Nutzung", detail: "Die Palu-Richtlinie erfasst Wiedervernässung und anschließende Bewirtschaftung.", source: 0 },
      { title: "Ein regionales Modellvorhaben erprobt Nutzung und Verarbeitung nasser Biomasse", detail: "PaludiMV ist ein Verbundvorhaben von Landgesellschaft und Universität Greifswald.", source: 2 },
      { title: "Neue Förderzugänge für angepasste Technik und Verarbeitung sind verlässlich geöffnet", detail: "Neue Förderfenster für Technik und Wertschöpfung sind zu belegen." },
      { title: "Bewilligungen und umgesetzte Vorhaben belegen ihre Reichweite", detail: "Offen sind Bewilligungen, Laufzeiten und realisierte Projekte." }
    ]
  }],
  "MV26-10-042": [{
    date: "2026-12-16",
    reviewed: "2026-12-16",
    type: "Quellenprüfung",
    text: "Landgesellschaft und Universität Greifswald führen ein Paludi-Pilotvorhaben durch. Die Landgesellschaft dokumentiert 2026 den Transfer in die Bauwirtschaft.",
    sourceTitle: "Landgesellschaft Mecklenburg-Vorpommern – Pilotvorhaben Paludikultur",
    url: "https://www.lgmv.de/natur-und-klimaschutz/pilotvorhaben-paludikultur",
    evidence: "Landgesellschaft und Universität Greifswald führen ein Paludi-Pilotvorhaben durch. Die Landgesellschaft dokumentiert 2026 den Transfer in die Bauwirtschaft. Noch zu belegen: Ein dokumentierter Schwerpunktplan der Ressortforschung mit Mitteln, Technik- und Produktprojekten sowie Ergebnissen zur stofflichen Nutzung.",
    status: "partial",
    reason: "Landgesellschaft und Universität Greifswald führen ein Paludi-Pilotvorhaben durch. Die Landgesellschaft dokumentiert 2026 den Transfer in die Bauwirtschaft.",
    open: "Ein dokumentierter Schwerpunktplan der Ressortforschung mit Mitteln, Technik- und Produktprojekten sowie Ergebnissen zur stofflichen Nutzung.",
    relatedSources: [
      ["Landgesellschaft Mecklenburg-Vorpommern – Was hat „Paludikultur“ mit der Bauwirtschaft zu tun?", "https://www.lgmv.de/presse/was-hat-paludikultur-mit-der-bauwirtschaft-zu-tun-00001"]
    ]
  }],
  "MV26-10-043": [{
    date: "2026-12-16",
    reviewed: "2026-12-16",
    type: "Quellenprüfung",
    text: "Das Forschungsprojekt MoorPower verbindet in MV experimentell Wiedervernässung und Photovoltaik.",
    sourceTitle: "MoorPower: Institut für Landschafts- und Pflanzenökologie",
    url: "https://ecology.uni-hohenheim.de/moorpower",
    evidence: "Das Forschungsprojekt MoorPower verbindet in MV experimentell Wiedervernässung und Photovoltaik. Noch zu belegen: Belegte Landesunterstützung über die Pilotanlage hinaus und nachgewiesene Einnahmeeffekte für landwirtschaftliche Betriebe und Flächeneigentümer.",
    status: "partial",
    reason: "Das Forschungsprojekt MoorPower verbindet in MV experimentell Wiedervernässung und Photovoltaik.",
    open: "Belegte Landesunterstützung über die Pilotanlage hinaus und nachgewiesene Einnahmeeffekte für landwirtschaftliche Betriebe und Flächeneigentümer.",
    relatedSources: [
      ["Photovoltaik auf Mooren – FONA", "https://www.fona.de/de/massnahmen/foerdermassnahmen/moor-pv.php"]
    ]
  }],
  "MV26-10-045": [{
    date: "2026-12-16",
    reviewed: "2026-12-16",
    type: "Quellenprüfung",
    text: "Neue Ökolandbau-Anträge für Verpflichtungen ab 2027 sind dokumentiert, darunter die Beibehaltung.",
    sourceTitle: "StALU Vorpommern · ELER-Herbstantrag 2027",
    url: "https://www.stalu-mv.de/vp/Themen/Landwirtschaft/",
    evidence: "Neue Ökolandbau-Anträge für Verpflichtungen ab 2027 sind dokumentiert, darunter die Beibehaltung. Noch zu belegen: Verbindliche Mittel und Förderbedingungen für Umstellung und Beibehaltung nach Beginn der nächsten EU-Förderperiode ab 2028.",
    status: "partial",
    reason: "Neue Ökolandbau-Anträge für Verpflichtungen ab 2027 sind dokumentiert, darunter die Beibehaltung.",
    open: "Verbindliche Mittel und Förderbedingungen für Umstellung und Beibehaltung nach Beginn der nächsten EU-Förderperiode ab 2028.",
    relatedSources: [
      ["Land · ELER-Förderung 2023 bis 2027", "https://land-mv.de/seite/foerderung-2023-2027"]
    ]
  }],
  "MV26-10-046-A": [{
    date: "2026-12-16",
    reviewed: "2026-12-16",
    type: "Quellenprüfung",
    text: "Das Netzwerk „Bioregionale Wertschöpfung in MV“ unterstützt Betriebe bei Vernetzung, Verarbeitung und Vermarktung.",
    sourceTitle: "Ökologischer Landbau Regierung MV",
    url: "https://land-mv.de/seite/oekologischer-landbau",
    evidence: "Das Netzwerk „Bioregionale Wertschöpfung in MV“ unterstützt Betriebe bei Vernetzung, Verarbeitung und Vermarktung. Noch zu belegen: Konkrete Liefer- und Verarbeitungsbeziehungen sowie Daten zur Reichweite und Entwicklung des regionalen Bio-Absatzes.",
    status: "partial",
    reason: "Das Netzwerk „Bioregionale Wertschöpfung in MV“ unterstützt Betriebe bei Vernetzung, Verarbeitung und Vermarktung.",
    open: "Konkrete Liefer- und Verarbeitungsbeziehungen sowie Daten zur Reichweite und Entwicklung des regionalen Bio-Absatzes.",
    relatedSources: [
      ["Bio in MV e.V. – Bioregionale Wertschöpfung in Mecklenburg-Vorpommern", "https://www.bioinmv.de/"]
    ]
  }],
  "MV26-10-046-B": [{
    date: "2026-12-16",
    reviewed: "2026-12-16",
    type: "Quellenprüfung",
    text: "RegioVers untersuchte Beschaffungswege und regionale Bündelung für öffentliche Küchen. Eine Abschlusskonferenz fand im September 2026 statt.",
    sourceTitle: "Ökologischer Landbau Regierung MV",
    url: "https://land-mv.de/seite/oekologischer-landbau",
    evidence: "RegioVers untersuchte Beschaffungswege und regionale Bündelung für öffentliche Küchen. Eine Abschlusskonferenz fand im September 2026 statt. Noch zu belegen: Eine dokumentierte Auswertung des Landes, welche Unterstützungsmodelle für Küchen es daraus ableitet.",
    status: "partial",
    reason: "RegioVers untersuchte Beschaffungswege und regionale Bündelung für öffentliche Küchen. Eine Abschlusskonferenz fand im September 2026 statt.",
    open: "Eine dokumentierte Auswertung des Landes, welche Unterstützungsmodelle für Küchen es daraus ableitet.",
    relatedSources: [
      ["Startseite - Regiovers", "https://regiovers.inter3.de/"]
    ]
  }],
  "MV26-10-048": [{
    date: "2026-12-16",
    reviewed: "2026-12-16",
    type: "Quellenprüfung",
    text: "Plant3 bearbeitet Wege zur regionalen Verarbeitung pflanzlicher Rohstoffe. Das Land kündigte am 14. Dezember einen Bioökonomie-Wettbewerb bis Ende März 2027 an. Heimische Eiweißpflanzen für Lebensmittel sind als möglicher Schwerpunkt genannt.",
    sourceTitle: "Land · Schwerpunkte vom 14. Dezember 2026",
    url: "https://www.land-mv.de/aktuelles/presse/pressemitteilung/backhaus-mehr-moeglichkeiten-fuer-die-menschen-mehr",
    evidence: "Plant3 bearbeitet Wege zur regionalen Verarbeitung pflanzlicher Rohstoffe. Das Land kündigte am 14. Dezember einen Bioökonomie-Wettbewerb bis Ende März 2027 an. Heimische Eiweißpflanzen für Lebensmittel sind als möglicher Schwerpunkt genannt. Noch zu belegen: Auswahl und Umsetzung konkreter Förderprojekte, belegte Lieferbeziehungen und Absatzmengen in MV.",
    status: "partial",
    reason: "Plant3 bearbeitet Wege zur regionalen Verarbeitung pflanzlicher Rohstoffe. Das Land kündigte am 14. Dezember einen Bioökonomie-Wettbewerb bis Ende März 2027 an. Heimische Eiweißpflanzen für Lebensmittel sind als möglicher Schwerpunkt genannt.",
    open: "Auswahl und Umsetzung konkreter Förderprojekte, belegte Lieferbeziehungen und Absatzmengen in MV.",
    relatedSources: [
      ["Handlungsfeld Land – Plant3", "https://biooekonomie.uni-greifswald.de/home/handlungsfeld-land/"],
      ["Fachinformationen", "https://www.landwirtschaft-mv.de/Fachinformationen/?id=2162&processor=processor.sa.lfaforenbeitrag"]
    ]
  }],
  "MV26-10-N001": [{
    date: "2026-12-16",
    reviewed: "2026-12-16",
    type: "Quellenprüfung",
    text: "Die LFA koordiniert die Eiweißstrategie. Für 2026 gibt es Sorteninformationen und fachlichen Austausch bei einem Leguminosen-Feldtag.",
    sourceTitle: "Eiweißstrategie Mecklenburg-Vorpommern",
    url: "https://www.landwirtschaft-mv.de/Fachinformationen/Eiweissstrategie/",
    evidence: "Die LFA koordiniert die Eiweißstrategie. Für 2026 gibt es Sorteninformationen und fachlichen Austausch bei einem Leguminosen-Feldtag. Noch zu belegen: Ein aktuelles Arbeitsprogramm des landesweiten Netzwerks mit Beteiligten, Terminen und Finanzierung.",
    status: "partial",
    reason: "Die LFA koordiniert die Eiweißstrategie. Für 2026 gibt es Sorteninformationen und fachlichen Austausch bei einem Leguminosen-Feldtag.",
    open: "Ein aktuelles Arbeitsprogramm des landesweiten Netzwerks mit Beteiligten, Terminen und Finanzierung.",
    relatedSources: [
      ["Fachinformationen", "https://www.landwirtschaft-mv.de/Fachinformationen/?id=2162&processor=processor.sa.lfaforenbeitrag"],
      ["Erfolgreicher Legu-Feldtag – bauernverband-mv.de", "https://www.bauernverband-mv.de/erfolgreicher-legu-feldtag/"]
    ]
  }],
  "MV26-10-049": [{
    date: "2026-12-16",
    reviewed: "2026-12-16",
    type: "Quellenprüfung",
    text: "Die aktuelle Förderperiode umfasst Maßnahmen für extensive und naturschutzgerechte Bewirtschaftung von Dauergrünland.",
    sourceTitle: "Stand 10.04.2024 · PDF-S. 1",
    url: "https://www.landwirtschaft-mv.de/static/LFA/Dateien/GAP/MBLT_FP525_526.pdf#page=1",
    evidence: "Die aktuelle Förderperiode umfasst Maßnahmen für extensive und naturschutzgerechte Bewirtschaftung von Dauergrünland. Noch zu belegen: Bewilligte Flächen und Betriebe mit Weidetieren sowie Vergleichsdaten zum Erhalt der Grünlandfläche.",
    status: "partial",
    reason: "Die aktuelle Förderperiode umfasst Maßnahmen für extensive und naturschutzgerechte Bewirtschaftung von Dauergrünland.",
    open: "Bewilligte Flächen und Betriebe mit Weidetieren sowie Vergleichsdaten zum Erhalt der Grünlandfläche.",
    relatedSources: [
      ["Land · ELER-Förderung 2023 bis 2027", "https://land-mv.de/seite/foerderung-2023-2027"]
    ]
  }],
  "MV26-10-051": [{
    date: "2026-12-16",
    reviewed: "2026-12-16",
    type: "Quellenprüfung",
    text: "Es gibt Fördermöglichkeiten für Agroforst und einzelne Landschaftselemente. Die Förderübersicht nennt auch begrenzte Zugänge für Streuobst.",
    sourceTitle: "Agroforst Jetzt!",
    url: "https://agroforst.jetzt/foerderlandschaft/",
    evidence: "Es gibt Fördermöglichkeiten für Agroforst und einzelne Landschaftselemente. Die Förderübersicht nennt auch begrenzte Zugänge für Streuobst. Noch zu belegen: Aktuelle landesspezifische Förderfenster und Bewilligungen für Agroforst, Hecken und Streuobst im nächsten Zeitraum.",
    status: "partial",
    reason: "Es gibt Fördermöglichkeiten für Agroforst und einzelne Landschaftselemente. Die Förderübersicht nennt auch begrenzte Zugänge für Streuobst.",
    open: "Aktuelle landesspezifische Förderfenster und Bewilligungen für Agroforst, Hecken und Streuobst im nächsten Zeitraum.",
    relatedSources: [
      ["Fördermöglichkeiten für Agroforstsysteme in Mecklenburg- · PDF-S. 1", "https://www.integra.uni-freiburg.de/wp-content/uploads/2024/10/MecklenburgVorpommern_Foerderung_FINAL.pdf#page=1"]
    ]
  }],
  "MV26-10-054": [{
    date: "2026-12-16",
    reviewed: "2026-12-16",
    type: "Quellenprüfung",
    text: "Das Agrarinvestitionsförderprogramm steht für landwirtschaftliche Investitionen zur Verfügung. Das Land veröffentlicht Auswahltermine und Budgets.",
    sourceTitle: "Förderung: Zuschuss für Investitionen in der landwirtschaftlichen Produktion nach dem …",
    url: "https://www.mv-serviceportal.de/leistung/?leistungId=110526170",
    evidence: "Das Agrarinvestitionsförderprogramm steht für landwirtschaftliche Investitionen zur Verfügung. Das Land veröffentlicht Auswahltermine und Budgets. Noch zu belegen: Erleichterungen für tiergerechte Stallumbauten im Vollzug und Vergleichsdaten zu Genehmigungszeit und Nachweisen.",
    status: "partial",
    reason: "Das Agrarinvestitionsförderprogramm steht für landwirtschaftliche Investitionen zur Verfügung. Das Land veröffentlicht Auswahltermine und Budgets.",
    open: "Erleichterungen für tiergerechte Stallumbauten im Vollzug und Vergleichsdaten zu Genehmigungszeit und Nachweisen.",
    relatedSources: [
      ["Aktuelle Stichtage und Budgets für Auswahlverfahren 2026 · PDF-S. 1", "https://land-mv.de/sites/default/files/2026-10/2026-10-07_Aktuelle%20Stichtage%20und%20Budgets%20fu%CC%88r%20Auswahlverfahren%202026%20%28Fo%CC%88rderperiode%202023-2027%29.pdf#page=1"]
    ]
  }],
  "MV26-10-056": [{
    date: "2026-12-16",
    reviewed: "2026-12-16",
    type: "Quellenprüfung",
    text: "Die Agrarministerkonferenz befasste sich unter Beteiligung von MV mit der Tierhaltungskennzeichnung. Das Abstimmungsverhalten ist im Bundesratsregister dokumentiert.",
    sourceTitle: "Agrarministerkonferenz · PDF-S. 65",
    url: "https://www.agrarministerkonferenz.de/documents/endgueltiges-ergebnisprotokoll-amk-heidelberg-2025_1760207859.pdf#page=65",
    evidence: "Die Agrarministerkonferenz befasste sich unter Beteiligung von MV mit der Tierhaltungskennzeichnung. Das Abstimmungsverhalten ist im Bundesratsregister dokumentiert. Noch zu belegen: Ein konkreter Vorstoß des Landes, der eine verbindliche Regelung auch für die Gastronomie einschließt.",
    status: "partial",
    reason: "Die Agrarministerkonferenz befasste sich unter Beteiligung von MV mit der Tierhaltungskennzeichnung. Das Abstimmungsverhalten ist im Bundesratsregister dokumentiert.",
    open: "Ein konkreter Vorstoß des Landes, der eine verbindliche Regelung auch für die Gastronomie einschließt.",
    relatedSources: [
      ["Land · Abstimmungsverhalten am 30. Januar 2026 · PDF-S. 1", "https://www.regierung-mv.de/static/Regierungsportal/Ministerium%20f%C3%BCr%20Wissenschaft%2C%20Kultur%2C%20Bundes-%20und%20Europaangelegenheiten/Dateien%20s.%20WKM/Abstimmungsverhalten%20des%20Landes%20M-V%20in%20der%201061.%20Sitzung%20des%20Bundesrates%20am%2030.%20Januar%202026.pdf#page=1"]
    ]
  }],
  "MV26-10-058": [{
    date: "2026-12-16",
    reviewed: "2026-12-16",
    type: "Quellenprüfung",
    text: "Das LALLF führt die Förderung zur Erhaltung tiergenetischer Ressourcen mit landesspezifischer Richtlinie.",
    sourceTitle: "Richtlinie zur Förderung der Erhaltung tiergenetischer…",
    url: "https://recht.nulegal.eu/verwaltungsvorschriften/richtlinie-zur-foerderung-der-erhaltung-tiergenetischer-2022",
    evidence: "Das LALLF führt die Förderung zur Erhaltung tiergenetischer Ressourcen mit landesspezifischer Richtlinie. Noch zu belegen: Ausgezahlte Mittel, berücksichtigte Rassen und die Entwicklung ihrer Bestände im Berichtszeitraum.",
    status: "partial",
    reason: "Das LALLF führt die Förderung zur Erhaltung tiergenetischer Ressourcen mit landesspezifischer Richtlinie.",
    open: "Ausgezahlte Mittel, berücksichtigte Rassen und die Entwicklung ihrer Bestände im Berichtszeitraum.",
    relatedSources: [
      ["LALLF M-V: Tiergenetische Ressourcen", "https://www.lallf.de/markt/foerderung/tiergenetische-ressourcen/?L=0"]
    ]
  }],
  "MV26-10-060": [{
    date: "2026-12-16",
    reviewed: "2026-12-16",
    type: "Quellenprüfung",
    text: "Schafbeweidung von Deichen ist in einer Landtagsantwort nachgewiesen. Das geltende Küstenschutzrecht verlangt die Pflege der Grasnarbe.",
    sourceTitle: "LANDTAG MECKLENBURG-VORPOMMERN · PDF-S. 2",
    url: "https://www.dokumentation.landtag-mv.de/parldok/dokument/40390/deichpflege.pdf#page=2",
    evidence: "Schafbeweidung von Deichen ist in einer Landtagsantwort nachgewiesen. Das geltende Küstenschutzrecht verlangt die Pflege der Grasnarbe. Noch zu belegen: Aktuelle Verträge oder Berichte zu beweideten Deichkilometern und Umfang der Schafhaltung.",
    status: "partial",
    reason: "Schafbeweidung von Deichen ist in einer Landtagsantwort nachgewiesen. Das geltende Küstenschutzrecht verlangt die Pflege der Grasnarbe.",
    open: "Aktuelle Verträge oder Berichte zu beweideten Deichkilometern und Umfang der Schafhaltung.",
    relatedSources: [
      ["umwelt-online: LWaKüG M-V - Landeswasser- und Küstenschutzgesetz - Wasser- und Küstenschutzgesetz …", "https://www.umwelt-online.de/regelwerk/wasser/laender/mv/lwg26.htm"]
    ]
  }],
  "MV26-10-061": [{
    date: "2026-12-16",
    reviewed: "2026-12-16",
    type: "Quellenprüfung",
    text: "Das FBN hat 2026 Solarbeweidung als Forschungsthema vorgestellt. Für eine Anlage in MV wurde Schafbeweidung ausgeschrieben.",
    sourceTitle: "Schafbeweidung einer Photovoltaikanlage VergabeHero",
    url: "https://vergabehero.eu/ausschreibungen/schafbeweidung-einer-photovoltaikanlage--cmvv8t3hr00c7bd8fxohar1zz",
    evidence: "Das FBN hat 2026 Solarbeweidung als Forschungsthema vorgestellt. Für eine Anlage in MV wurde Schafbeweidung ausgeschrieben. Noch zu belegen: Eine dokumentierte landesweite Prüfung mit geeigneten Standorten, Anforderungen und Ergebnis.",
    status: "active",
    reason: "Das FBN hat 2026 Solarbeweidung als Forschungsthema vorgestellt. Für eine Anlage in MV wurde Schafbeweidung ausgeschrieben.",
    open: "Eine dokumentierte landesweite Prüfung mit geeigneten Standorten, Anforderungen und Ergebnis.",
    relatedSources: [
      ["FBN auf der MeLa 2026: Schafe, Solarbeweidung und Wissenschaft zum Anfassen", "https://www.fbn-dummerstorf.de/aktuelles/news/meldungen/news/fbn-auf-der-mela-2026-schafe-solarbeweidung-und-wissenschaft-zum-anfassen/"]
    ]
  }],
  "MV26-10-062": [{
    date: "2026-12-16",
    reviewed: "2026-12-16",
    type: "Quellenprüfung",
    text: "Das Land stellt Investitionsförderung bereit und veröffentlicht Auswahltermine und Budgets für 2026.",
    sourceTitle: "Aktuelle Stichtage und Budgets für Auswahlverfahren 2026 · PDF-S. 1",
    url: "https://land-mv.de/sites/default/files/2026-10/2026-10-07_Aktuelle%20Stichtage%20und%20Budgets%20fu%CC%88r%20Auswahlverfahren%202026%20%28Fo%CC%88rderperiode%202023-2027%29.pdf#page=1",
    evidence: "Das Land stellt Investitionsförderung bereit und veröffentlicht Auswahltermine und Budgets für 2026. Noch zu belegen: Bewilligte Vorhaben zu Robotik, Digitalisierung oder Ressourceneinsparung und gemessene Auswirkungen auf Betriebe und Tierwohl.",
    status: "partial",
    reason: "Das Land stellt Investitionsförderung bereit und veröffentlicht Auswahltermine und Budgets für 2026.",
    open: "Bewilligte Vorhaben zu Robotik, Digitalisierung oder Ressourceneinsparung und gemessene Auswirkungen auf Betriebe und Tierwohl.",
    relatedSources: [
      ["Förderung: Zuschuss für Investitionen in der landwirtschaftlichen Produktion nach dem …", "https://www.mv-serviceportal.de/leistung/?leistungId=110526170"]
    ]
  }],
  "MV26-10-063": [{
    date: "2026-12-16",
    reviewed: "2026-12-16",
    type: "Quellenprüfung",
    text: "Das Land dokumentiert agrarische Fortbildungsangebote. LFA und LMS sind in der Praxisberatung ausgewiesen.",
    sourceTitle: "Fortbildung Landwirtschaft und Agrar Regierung MV",
    url: "https://www.land-mv.de/seite/fortbildung",
    evidence: "Das Land dokumentiert agrarische Fortbildungsangebote. LFA und LMS sind in der Praxisberatung ausgewiesen. Noch zu belegen: Konkrete Qualifizierungen für regionale Landtechnikbetriebe und Daten zur Reichweite unabhängiger Beratung.",
    status: "partial",
    reason: "Das Land dokumentiert agrarische Fortbildungsangebote. LFA und LMS sind in der Praxisberatung ausgewiesen.",
    open: "Konkrete Qualifizierungen für regionale Landtechnikbetriebe und Daten zur Reichweite unabhängiger Beratung.",
    relatedSources: [
      ["Ansprechpartner", "https://www.wrrl-mv-landwirtschaft.de/de/ueber-uns/ansprechpartner/"]
    ]
  }],
  "MV26-10-064": [{
    date: "2026-12-16",
    reviewed: "2026-12-16",
    type: "Quellenprüfung",
    text: "Die Amtschefkonferenz behandelte 2026 einen 20-jährigen Bestandsschutz für Tierwohlställe. Die Agrarminister befassten sich mit den Voraussetzungen für den Umbau.",
    sourceTitle: "Amtschefkonferenz · Tierwohlställe und Bestandsschutz · PDF-S. 35",
    url: "https://www.agrarministerkonferenz.de/documents/endgueltiges-ergebnisprotokoll-ack-berlin.pdf#page=35",
    evidence: "Die Amtschefkonferenz behandelte 2026 einen 20-jährigen Bestandsschutz für Tierwohlställe. Die Agrarminister befassten sich mit den Voraussetzungen für den Umbau. Noch zu belegen: Eine eindeutig MV zurechenbare Forderung an den Bund mit mindestens 20 Jahren Schutz für neu- und umgebaute Ställe.",
    status: "partial",
    reason: "Die Amtschefkonferenz behandelte 2026 einen 20-jährigen Bestandsschutz für Tierwohlställe. Die Agrarminister befassten sich mit den Voraussetzungen für den Umbau.",
    open: "Eine eindeutig MV zurechenbare Forderung an den Bund mit mindestens 20 Jahren Schutz für neu- und umgebaute Ställe.",
    relatedSources: [
      ["Agrarministerkonferenz · PDF-S. 58", "https://www.agrarministerkonferenz.de/documents/endgueltiges-ergebnisprotokoll-amk-bad-reichenhall-2026.pdf#page=58"]
    ]
  }],
  "MV26-10-066": [{
    date: "2026-12-16",
    reviewed: "2026-12-16",
    type: "Quellenprüfung",
    text: "Das Dummerstorfer Institut erprobt virtuelle Weidezäune, unter anderem mit Wasserbüffeln auf Usedom.",
    sourceTitle: "Dummerstorfer Forscher testen unsichtbare Weidezäune",
    url: "https://www.ndr.de/nachrichten/mecklenburg-vorpommern/rostock/dummerstorfer-forscher-testen-unsichtbare-weidezaeune%2Cmvregiorostock-5568.html",
    evidence: "Das Dummerstorfer Institut erprobt virtuelle Weidezäune, unter anderem mit Wasserbüffeln auf Usedom. Noch zu belegen: Auswertung der Erprobung und eine dokumentierte rechtssichere Anwendungsmöglichkeit für Betriebe.",
    status: "active",
    reason: "Das Dummerstorfer Institut erprobt virtuelle Weidezäune, unter anderem mit Wasserbüffeln auf Usedom.",
    open: "Auswertung der Erprobung und eine dokumentierte rechtssichere Anwendungsmöglichkeit für Betriebe.",
    relatedSources: [
      ["Dummerstorfer Forscher testen unsichtbare Weidezäune", "https://www.tagesschau.de/inland/regional/mecklenburgvorpommern/dummerstorfer-forscher-testen-unsichtbare-weidezaeune%2Cmvregiorostock-5568.html"]
    ],
    checklist: [
      { title: "Ein Forschungsprojekt in MV erprobt virtuelle Weidezäune praktisch", detail: "Das Dummerstorfer Institut erprobt die Technik unter anderem mit Wasserbüffeln auf Usedom.", source: 0 },
      { title: "Es liegen ausgewertete Ergebnisse zum Tierwohl und zu Auswirkungen auf die Flächen vor", detail: "Offen bleiben die veröffentlichten Ergebnisse zur praktischen Anwendung." },
      { title: "Betriebe haben eine dokumentierte rechtssichere Anwendungsmöglichkeit", detail: "Benötigt werden geklärte rechtliche Voraussetzungen für Landwirtschaftsbetriebe." }
    ]
  }],
  "MV26-10-068": [{
    date: "2026-12-16",
    reviewed: "2026-12-16",
    type: "Quellenprüfung",
    text: "Die Verwaltung hat den Agrarantrag 2026 erläutert. Im Bund liegt ein Gesetzesvorhaben zum Bürokratierückbau vor.",
    sourceTitle: "Staatliches Amt für Landwirtschaft und Umwelt Vorpommern · PDF-S. 3",
    url: "https://www.stalu-mv.de/static/STALU/STALU%20VP/Dateien/Landwirtschaft/StALU%20VP%20Agrarantrag%202026%20Fragen%20und%20Antworten.pdf#page=3",
    evidence: "Die Verwaltung hat den Agrarantrag 2026 erläutert. Im Bund liegt ein Gesetzesvorhaben zum Bürokratierückbau vor. Noch zu belegen: Konkrete in MV entfallene Pflichten sowie Vergleichsdaten zu Kontrollen, Nachweisen und Aufwand bei fortgeltenden Standards.",
    status: "partial",
    reason: "Die Verwaltung hat den Agrarantrag 2026 erläutert. Im Bund liegt ein Gesetzesvorhaben zum Bürokratierückbau vor.",
    open: "Konkrete in MV entfallene Pflichten sowie Vergleichsdaten zu Kontrollen, Nachweisen und Aufwand bei fortgeltenden Standards.",
    relatedSources: [
      ["Abgesetzt: Abstimmung über Bürokratierückbau in der Landwirtschaft - Deutscher Bundestag", "https://www.bundestag.de/dokumente/textarchiv/2026/kw46-de-buerokratieabbau-agrar-1231526"]
    ]
  }],
  "MV26-10-069": [{
    date: "2026-12-16",
    reviewed: "2026-12-16",
    type: "Quellenprüfung",
    text: "Die Agrarfachschule in Güstrow bietet weiter Kurse an. Für 2026 sind Anmeldungen zur Meisterfortbildung dokumentiert.",
    sourceTitle: "Fortbildung Landwirtschaft und Agrar Regierung MV",
    url: "https://www.land-mv.de/seite/fortbildung",
    evidence: "Die Agrarfachschule in Güstrow bietet weiter Kurse an. Für 2026 sind Anmeldungen zur Meisterfortbildung dokumentiert. Noch zu belegen: Neue oder erweiterte Angebote mit Teilnehmenden, Ressourcen und Reichweite über Mecklenburg-Vorpommern hinaus.",
    status: "partial",
    reason: "Die Agrarfachschule in Güstrow bietet weiter Kurse an. Für 2026 sind Anmeldungen zur Meisterfortbildung dokumentiert.",
    open: "Neue oder erweiterte Angebote mit Teilnehmenden, Ressourcen und Reichweite über Mecklenburg-Vorpommern hinaus.",
    relatedSources: [
      ["Agrarfachschule · Anmeldeunterlagen 2026 · PDF-S. 1", "https://www.agrarfachschule-mv.de/static/BOCK/Dateien/Formulare/Anmbog%20Meisterkurse.pdf#page=1"]
    ]
  }],
  "MV26-10-071": [{
    date: "2026-12-16",
    reviewed: "2026-12-16",
    type: "Quellenprüfung",
    text: "Grundstücksverkehrsrecht und Verpachtung landeseigener Agrarflächen sind vorhandene Instrumente der Bodenpolitik.",
    sourceTitle: "GrdstVG - Gesetz über Maßnahmen zur Verbesserung der Agrarstruktur und zur Sicherung land- und …",
    url: "https://www.gesetze-im-internet.juris.de/grdstvg/BJNR010910961.html",
    evidence: "Grundstücksverkehrsrecht und Verpachtung landeseigener Agrarflächen sind vorhandene Instrumente der Bodenpolitik. Noch zu belegen: Aktuelle Flächendaten und Entscheidungen, die zeigen, ob Eigentum im Berichtszeitraum tatsächlich breit gestreut bleibt.",
    status: "partial",
    reason: "Grundstücksverkehrsrecht und Verpachtung landeseigener Agrarflächen sind vorhandene Instrumente der Bodenpolitik.",
    open: "Aktuelle Flächendaten und Entscheidungen, die zeigen, ob Eigentum im Berichtszeitraum tatsächlich breit gestreut bleibt.",
    relatedSources: [
      ["LANDTAG MECKLENBURG-VORPOMMERN · PDF-S. 4", "https://www.dokumentation.landtag-mv.de/parldok/dokument/54252/verpachtung_von_landeseigenen_landwirtschaftlichen_nutzflaechen.pdf#page=4"]
    ]
  }],
  "MV26-10-074": [{
    date: "2026-12-16",
    reviewed: "2026-12-16",
    type: "Quellenprüfung",
    text: "Bund und ostdeutsche Länder vereinbarten 2024 BVVG-Verpachtungsgrundsätze mit Gemeinwohlkriterien. Der Bund führt das Verfahren fort und überprüft die Regeln.",
    sourceTitle: "Bund · BVVG-Flächenmanagementgrundsätze · PDF-S. 7",
    url: "https://dserver.bundestag.de/btd/21/036/2103685.pdf#page=7",
    evidence: "Bund und ostdeutsche Länder vereinbarten 2024 BVVG-Verpachtungsgrundsätze mit Gemeinwohlkriterien. Der Bund führt das Verfahren fort und überprüft die Regeln. Noch zu belegen: Ein aktueller Vorstoß von MV, der die Beibehaltung der Kriterien ausdrücklich verlangt.",
    status: "partial",
    reason: "Bund und ostdeutsche Länder vereinbarten 2024 BVVG-Verpachtungsgrundsätze mit Gemeinwohlkriterien. Der Bund führt das Verfahren fort und überprüft die Regeln.",
    open: "Ein aktueller Vorstoß von MV, der die Beibehaltung der Kriterien ausdrücklich verlangt.",
    relatedSources: [
      ["Unternehmen – BVVG", "https://www.bvvg.de/unternehmen/"]
    ]
  }],
  "MV26-10-075": [{
    date: "2026-12-16",
    reviewed: "2026-12-16",
    type: "Quellenprüfung",
    text: "Die Landesregierung hat ihre Forderung an den Bund zur Übertragung früher gegenüber dem Landtag dokumentiert.",
    sourceTitle: "Drucksache 8/3599 · PDF-S. 5",
    url: "https://www.cdu-fraktion.de/sites/www.cdu-fraktion.de/files/kleine_anfragen_2024/genius_mfp_document.pdf#page=5",
    evidence: "Die Landesregierung hat ihre Forderung an den Bund zur Übertragung früher gegenüber dem Landtag dokumentiert. Noch zu belegen: Eine erneute Forderung in der laufenden Wahlperiode und die Antwort des Bundes.",
    status: "partial",
    reason: "Die Landesregierung hat ihre Forderung an den Bund zur Übertragung früher gegenüber dem Landtag dokumentiert.",
    open: "Eine erneute Forderung in der laufenden Wahlperiode und die Antwort des Bundes.",
    relatedSources: [
      ["LANDTAG MECKLENBURG-VORPOMMERN · PDF-S. 1", "https://www.dokumentation.landtag-mv.de/parldok/dokument/63864/veraeusserung_von_flaechen_der_bvvg_in_mecklenburg_vorpommern.pdf#page=1"]
    ]
  }],
  "MV26-10-076": [{
    date: "2026-12-16",
    reviewed: "2026-12-16",
    type: "Quellenprüfung",
    text: "Das Land bewirtschaftet seinen Agrarflächenbestand grundsätzlich über Verpachtung. Der Haushalt regelt Ausnahmen bei Grundstücksgeschäften.",
    sourceTitle: "LANDTAG MECKLENBURG-VORPOMMERN · PDF-S. 4",
    url: "https://www.dokumentation.landtag-mv.de/parldok/dokument/54252/verpachtung_von_landeseigenen_landwirtschaftlichen_nutzflaechen.pdf#page=4",
    evidence: "Das Land bewirtschaftet seinen Agrarflächenbestand grundsätzlich über Verpachtung. Der Haushalt regelt Ausnahmen bei Grundstücksgeschäften. Noch zu belegen: Eine aktuelle Flächenbilanz mit Käufen, Verkäufen und Begründungen für Ausnahmen.",
    status: "partial",
    reason: "Das Land bewirtschaftet seinen Agrarflächenbestand grundsätzlich über Verpachtung. Der Haushalt regelt Ausnahmen bei Grundstücksgeschäften.",
    open: "Eine aktuelle Flächenbilanz mit Käufen, Verkäufen und Begründungen für Ausnahmen.",
    relatedSources: [
      ["Haushaltsplan M-V 2026/2027 · PDF-S. 21", "https://land-mv.de/sites/default/files/2026-09/Haushaltsplan%202026%202027.pdf#page=21"]
    ]
  }],
  "MV26-10-079": [{
    date: "2026-12-16",
    reviewed: "2026-12-16",
    type: "Quellenprüfung",
    text: "Die Wasserstrategie bilanziert Nitrat- und Phosphorbelastungen und benennt die Landwirtschaft als wesentlichen Eintragspfad. Das Land dokumentiert Änderungen am Düngerechtsvollzug.",
    sourceTitle: "Wasserstrategie für Mecklenburg-Vorpommern · PDF-S. 20",
    url: "https://land-mv.de/sites/default/files/2026-10/Wasserstrategie_MV.pdf#page=20",
    evidence: "Die Wasserstrategie bilanziert Nitrat- und Phosphorbelastungen und benennt die Landwirtschaft als wesentlichen Eintragspfad. Das Land dokumentiert Änderungen am Düngerechtsvollzug. Noch zu belegen: Aktuelle, getrennte Messreihen zu Grundwasser, Oberflächengewässern und Ostsee, die eine Reduktion der Einträge belegen.",
    status: "partial",
    reason: "Die Wasserstrategie bilanziert Nitrat- und Phosphorbelastungen und benennt die Landwirtschaft als wesentlichen Eintragspfad. Das Land dokumentiert Änderungen am Düngerechtsvollzug.",
    open: "Aktuelle, getrennte Messreihen zu Grundwasser, Oberflächengewässern und Ostsee, die eine Reduktion der Einträge belegen.",
    relatedSources: [
      ["Wasserstrategie für Mecklenburg-Vorpommern · PDF-S. 21", "https://land-mv.de/sites/default/files/2026-10/Wasserstrategie_MV.pdf#page=21"],
      ["Land · Anpassung des Düngerechtsvollzugs · PDF-S. 1", "https://www.regierung-mv.de/serviceassistent/_php/download.php?datei_id=1686081#page=1"]
    ]
  }],
  "MV26-10-080": [{
    date: "2026-12-16",
    reviewed: "2026-12-16",
    type: "Quellenprüfung",
    text: "Die Agrarministerkonferenz fordert Rechtssicherheit und Verursachergerechtigkeit. MV dokumentiert die Folgen des Gerichtsurteils für seine Landesregelung.",
    sourceTitle: "Agrarministerkonferenz · Verursachergerechtes Düngerecht · PDF-S. 39",
    url: "https://www.agrarministerkonferenz.de/documents/endgueltiges-ergebnisprotokoll-amk-bad-reichenhall-2026.pdf#page=39",
    evidence: "Die Agrarministerkonferenz fordert Rechtssicherheit und Verursachergerechtigkeit. MV dokumentiert die Folgen des Gerichtsurteils für seine Landesregelung. Noch zu belegen: Eine konkrete Landesposition zum EU-konformen Bundesrecht mit dem Verfahren zur Zuordnung der Nährstoffeinträge.",
    status: "partial",
    reason: "Die Agrarministerkonferenz fordert Rechtssicherheit und Verursachergerechtigkeit. MV dokumentiert die Folgen des Gerichtsurteils für seine Landesregelung.",
    open: "Eine konkrete Landesposition zum EU-konformen Bundesrecht mit dem Verfahren zur Zuordnung der Nährstoffeinträge.",
    relatedSources: [
      ["Agrarministerkonferenz · PDF-S. 1", "https://www.agrarministerkonferenz.de/documents/beschluss-01-2026-rechtssicherheit-duengung.pdf#page=1"],
      ["Land · Anpassung des Düngerechtsvollzugs · PDF-S. 1", "https://www.regierung-mv.de/serviceassistent/_php/download.php?datei_id=1686081#page=1"]
    ]
  }],
  "MV26-10-081": [{
    date: "2026-12-16",
    reviewed: "2026-12-16",
    type: "Quellenprüfung",
    text: "Der Pflanzenschutzdienst bietet Betrieben Beratung und Hinweise zum integrierten Pflanzenschutz an.",
    sourceTitle: "LALLF M-V: Pflanzenschutzdienst",
    url: "https://www.lallf.de/ueber-uns/lallf-das-landesamt/pflanzenschutzdienst/?L=0",
    evidence: "Der Pflanzenschutzdienst bietet Betrieben Beratung und Hinweise zum integrierten Pflanzenschutz an. Noch zu belegen: Auswertungen zu beratenen Betrieben und vergleichbare Einsatzdaten, die einen geringeren Mittelverbrauch zeigen.",
    status: "partial",
    reason: "Der Pflanzenschutzdienst bietet Betrieben Beratung und Hinweise zum integrierten Pflanzenschutz an.",
    open: "Auswertungen zu beratenen Betrieben und vergleichbare Einsatzdaten, die einen geringeren Mittelverbrauch zeigen.",
    relatedSources: [
      ["Landesamt für Landwirtschaft, Lebensmittelsicherheit · PDF-S. 1", "https://www.isip.de/resource/blob/506594/46d6da8f03d721c62a7d5f819a4b3a25/antrag-warndienstabonnement-data.pdf#page=1"]
    ]
  }],
  "MV26-10-082": [{
    date: "2026-12-16",
    reviewed: "2026-12-16",
    type: "Quellenprüfung",
    text: "Die LFA veröffentlicht Sortenempfehlungen, veranstaltet Feldtage und das Bio-Netzwerk begleitet die regionale Vermarktung.",
    sourceTitle: "Sortenempfehlungen",
    url: "https://www.landwirtschaft-mv.de/Fachinformationen/Sorten/Sortenempfehlungen/",
    evidence: "Die LFA veröffentlicht Sortenempfehlungen, veranstaltet Feldtage und das Bio-Netzwerk begleitet die regionale Vermarktung. Noch zu belegen: Praxisnachweise über veränderte Fruchtfolgen, neue Kulturen und gemeinsame Verarbeitungs- oder Vermarktungswege.",
    status: "partial",
    reason: "Die LFA veröffentlicht Sortenempfehlungen, veranstaltet Feldtage und das Bio-Netzwerk begleitet die regionale Vermarktung.",
    open: "Praxisnachweise über veränderte Fruchtfolgen, neue Kulturen und gemeinsame Verarbeitungs- oder Vermarktungswege.",
    relatedSources: [
      ["2. Branchentreff und Feldtag Gemüsebau", "https://www.landwirtschaft-mv.de/Landesforschungsanstalt/Institute/GKZ/Branchentreff-und-Feldtag-Gemuesebau-2026/"],
      ["Bio in MV e.V. – Bioregionale Wertschöpfung in Mecklenburg-Vorpommern", "https://www.bioinmv.de/"]
    ]
  }],
  "MV26-10-083": [{
    date: "2026-12-16",
    reviewed: "2026-12-16",
    type: "Quellenprüfung",
    text: "Die Landesunterlagen 2026 erläutern die Voraussetzungen zulässiger Pflanzenschutzmaßnahmen. Der Warndienst unterstützt Betriebe bei deren Anwendung.",
    sourceTitle: "Landesamt für Landwirtschaft, Lebensmittelsicherheit · PDF-S. 1",
    url: "https://www.isip.de/resource/blob/506594/46d6da8f03d721c62a7d5f819a4b3a25/antrag-warndienstabonnement-data.pdf#page=1",
    evidence: "Die Landesunterlagen 2026 erläutern die Voraussetzungen zulässiger Pflanzenschutzmaßnahmen. Der Warndienst unterstützt Betriebe bei deren Anwendung. Noch zu belegen: Weiterer Praxenachweis im nächsten Berichtszeitraum, insbesondere bei Änderungen von Zulassungen oder Auflagen.",
    status: "done",
    reason: "Die Landesunterlagen 2026 erläutern die Voraussetzungen zulässiger Pflanzenschutzmaßnahmen. Der Warndienst unterstützt Betriebe bei deren Anwendung.",
    open: "Weiterer Praxenachweis im nächsten Berichtszeitraum, insbesondere bei Änderungen von Zulassungen oder Auflagen.",
    relatedSources: [
      ["Aus dem Pflanzenschutzgesetz ergeben sich weitere Anforderungen: · PDF-S. 67", "https://land-mv.de/sites/default/files/2026-10/Endversion%20Konditionalita%CC%88t%20Infobroschu%CC%88re%202026.pdf#page=67"]
    ]
  }],
  "MV26-10-086": [{
    date: "2026-12-16",
    reviewed: "2026-12-16",
    type: "Quellenprüfung",
    text: "Die Agrarministerkonferenz befasste sich 2026 mit der Koexistenz von neuen genomischen Techniken und NGT-freiem Anbau sowie mit Fragen für konventionelle und ökologische Betriebe.",
    sourceTitle: "Agrarministerkonferenz · PDF-S. 46",
    url: "https://www.agrarministerkonferenz.de/documents/endgueltiges-ergebnisprotokoll-amk-bad-reichenhall-2026.pdf#page=46",
    evidence: "Die Agrarministerkonferenz befasste sich 2026 mit der Koexistenz von neuen genomischen Techniken und NGT-freiem Anbau sowie mit Fragen für konventionelle und ökologische Betriebe. Noch zu belegen: Eine MV-spezifische Position oder Verhandlung zu beiden Anbauformen sowie die späteren Vollzugsregeln.",
    status: "partial",
    reason: "Die Agrarministerkonferenz befasste sich 2026 mit der Koexistenz von neuen genomischen Techniken und NGT-freiem Anbau sowie mit Fragen für konventionelle und ökologische Betriebe.",
    open: "Eine MV-spezifische Position oder Verhandlung zu beiden Anbauformen sowie die späteren Vollzugsregeln.",
    relatedSources: [
      ["Agrarministerkonferenz · PDF-S. 47", "https://www.agrarministerkonferenz.de/documents/endgueltiges-ergebnisprotokoll-amk-bad-reichenhall-2026.pdf#page=47"]
    ]
  }],
  "MV26-10-094": [{
    date: "2026-12-16",
    reviewed: "2026-12-16",
    type: "Quellenprüfung",
    text: "Das Land beschreibt die Unterstützung von Produkt- und Wertschöpfungsprojekten. Die 2026 veröffentlichte Marktstrukturförderung eröffnet Investitionsmöglichkeiten in Verarbeitung und Vermarktung.",
    sourceTitle: "Backhaus: Mehr Möglichkeiten für die Menschen, mehr Wertschöpfung für unser Land Regierung MV",
    url: "https://www.land-mv.de/aktuelles/presse/pressemitteilung/backhaus-mehr-moeglichkeiten-fuer-die-menschen-mehr",
    evidence: "Das Land beschreibt die Unterstützung von Produkt- und Wertschöpfungsprojekten. Die 2026 veröffentlichte Marktstrukturförderung eröffnet Investitionsmöglichkeiten in Verarbeitung und Vermarktung. Noch zu belegen: Bewilligte Projekte, die im aktuellen Zeitraum Ressourcen einsparen oder Automatisierung in der Ernährungswirtschaft umsetzen.",
    status: "partial",
    reason: "Das Land beschreibt die Unterstützung von Produkt- und Wertschöpfungsprojekten. Die 2026 veröffentlichte Marktstrukturförderung eröffnet Investitionsmöglichkeiten in Verarbeitung und Vermarktung.",
    open: "Bewilligte Projekte, die im aktuellen Zeitraum Ressourcen einsparen oder Automatisierung in der Ernährungswirtschaft umsetzen.",
    relatedSources: [
      ["Marktstrukturverbesserungsrichtlinie - MaStrVerbFÖRL M-V", "https://recht.nulegal.eu/verwaltungsvorschriften/richtlinie-zur-gewaehrung-von-zuwendungen-zur-foerderung-2026-mv"]
    ]
  }],
  "MV26-10-095": [{
    date: "2026-12-16",
    reviewed: "2026-12-16",
    type: "Quellenprüfung",
    text: "In Zinnowitz wurde 2026 ein Projekt zur Rettung von Lebensmitteln dokumentiert. Die Tafeln im Land verteilen genießbare Überschüsse.",
    sourceTitle: "Zinnowitz: Auszubildende der Theaterakademie retten Lebensmittel",
    url: "https://www.tagesschau.de/inland/regional/mecklenburgvorpommern/zinnowitz-auszubildende-der-theaterakademie-retten-lebensmittel%2Cmvregiogreifswald-6342.html",
    evidence: "In Zinnowitz wurde 2026 ein Projekt zur Rettung von Lebensmitteln dokumentiert. Die Tafeln im Land verteilen genießbare Überschüsse. Noch zu belegen: Eine landesweit dokumentierte Zusammenarbeit aller genannten Gruppen und vergleichbare Mengen vermeidbarer Lebensmittelabfälle.",
    status: "partial",
    reason: "In Zinnowitz wurde 2026 ein Projekt zur Rettung von Lebensmitteln dokumentiert. Die Tafeln im Land verteilen genießbare Überschüsse.",
    open: "Eine landesweit dokumentierte Zusammenarbeit aller genannten Gruppen und vergleichbare Mengen vermeidbarer Lebensmittelabfälle.",
    relatedSources: [
      ["Die Tafeln in Mecklenburg-Vorpommern - Diakonie MV", "https://www.diakonie-mv.de/selber-helfen/spenden/die-tafeln-in-mecklenburg-vorpommern"]
    ]
  }],
  "MV26-10-096": [{
    date: "2026-12-16",
    reviewed: "2026-12-16",
    type: "Quellenprüfung",
    text: "Die Marktstrukturförderung unterstützt regionale Verarbeitung und Vermarktung. Das Land dokumentiert Branchenaktivitäten und die Vorbereitung gemeinsamer Messeauftritte.",
    sourceTitle: "Marktstrukturverbesserungsrichtlinie - MaStrVerbFÖRL M-V",
    url: "https://recht.nulegal.eu/verwaltungsvorschriften/richtlinie-zur-gewaehrung-von-zuwendungen-zur-foerderung-2026-mv",
    evidence: "Die Marktstrukturförderung unterstützt regionale Verarbeitung und Vermarktung. Das Land dokumentiert Branchenaktivitäten und die Vorbereitung gemeinsamer Messeauftritte. Noch zu belegen: Vergleichbare Verarbeitungsmengen im Land und tatsächlich neu erschlossene Liefer- oder Absatzwege.",
    status: "partial",
    reason: "Die Marktstrukturförderung unterstützt regionale Verarbeitung und Vermarktung. Das Land dokumentiert Branchenaktivitäten und die Vorbereitung gemeinsamer Messeauftritte.",
    open: "Vergleichbare Verarbeitungsmengen im Land und tatsächlich neu erschlossene Liefer- oder Absatzwege.",
    relatedSources: [
      ["Ernährungswirtschaft Regierung MV", "https://www.land-mv.de/seite/ernaehrungswirtschaft"],
      ["Backhaus: Mehr Möglichkeiten für die Menschen, mehr Wertschöpfung für unser Land Regierung MV", "https://www.land-mv.de/aktuelles/presse/pressemitteilung/backhaus-mehr-moeglichkeiten-fuer-die-menschen-mehr"]
    ]
  }],
  "MV26-10-097": [{
    date: "2026-12-16",
    reviewed: "2026-12-16",
    type: "Quellenprüfung",
    text: "Die Marktstrukturförderung unterstützt Vermarktungsinvestitionen. Das Land benennt Unterstützung für neue Produkte und regionale Wertschöpfung.",
    sourceTitle: "Förderprogramme - Marktstrukturverbesserungsrichtlinie",
    url: "https://www.foerderdatenbank.de/FDB/Content/DE/Foerderprogramm/Land/Mecklenburg-Vorpommern/mv-marktstrukturverbesserungsrichtlinie.html",
    evidence: "Die Marktstrukturförderung unterstützt Vermarktungsinvestitionen. Das Land benennt Unterstützung für neue Produkte und regionale Wertschöpfung. Noch zu belegen: Bewilligte Einzelvorhaben mit den entwickelten Produkten, realisierten Investitionen und Ergebnissen der Absatzförderung.",
    status: "partial",
    reason: "Die Marktstrukturförderung unterstützt Vermarktungsinvestitionen. Das Land benennt Unterstützung für neue Produkte und regionale Wertschöpfung.",
    open: "Bewilligte Einzelvorhaben mit den entwickelten Produkten, realisierten Investitionen und Ergebnissen der Absatzförderung.",
    relatedSources: [
      ["Backhaus: Mehr Möglichkeiten für die Menschen, mehr Wertschöpfung für unser Land Regierung MV", "https://www.land-mv.de/aktuelles/presse/pressemitteilung/backhaus-mehr-moeglichkeiten-fuer-die-menschen-mehr"]
    ]
  }],
  "MV26-10-098": [{
    date: "2026-12-16",
    reviewed: "2026-12-16",
    type: "Quellenprüfung",
    text: "Das ZELT ist in Betrieb und wird in Kooperationen mit der Hochschule Neubrandenburg eingebunden.",
    sourceTitle: "Herzlich Willkommen - zelt-nbs Webseite!",
    url: "https://www.zelt-nb.de/",
    evidence: "Das ZELT ist in Betrieb und wird in Kooperationen mit der Hochschule Neubrandenburg eingebunden. Noch zu belegen: Eine konkret belegte zusätzliche Landesunterstützung sowie neue Transferprojekte und beteiligte Betriebe.",
    status: "partial",
    reason: "Das ZELT ist in Betrieb und wird in Kooperationen mit der Hochschule Neubrandenburg eingebunden.",
    open: "Eine konkret belegte zusätzliche Landesunterstützung sowie neue Transferprojekte und beteiligte Betriebe.",
    relatedSources: [
      ["Zentrum für Ernährung und Lebensmitteltechnologie (ZELT) gGmbH / Stadt Neubrandenburg", "https://www.neubrandenburg.de/Wirtschaft-Stadtentwicklung/Wirtschaftsnahe-Infrastruktur/ZELT-gGmbH/"],
      ["Unsere Forschung - Hochschule Neubrandenburg", "https://www.hs-nb.de/studiengaenge/bachelor/lebensmitteltechnologie-dual-bsc/aktuelles/unsere-forschung/"]
    ]
  }],
  "MV26-10-099": [{
    date: "2026-12-16",
    reviewed: "2026-12-16",
    type: "Quellenprüfung",
    text: "Die AMV organisierte 2026 einen Gemeinschaftsauftritt auf der Grünen Woche. Das Land kündigte auch für 2027 eine gemeinsame Präsenz der Branche an.",
    sourceTitle: "Verbrauchermessen - Marketinggesellschaft der Agrar- und Ernährungswirtschaft …",
    url: "https://www.mv-ernaehrung.de/veranstaltungen/messen/verbrauchermessen.html",
    evidence: "Die AMV organisierte 2026 einen Gemeinschaftsauftritt auf der Grünen Woche. Das Land kündigte auch für 2027 eine gemeinsame Präsenz der Branche an. Noch zu belegen: Aktuelle Belege für Höhe, Laufzeit und Zweck der Unterstützung der AMV aus Landesmitteln.",
    status: "partial",
    reason: "Die AMV organisierte 2026 einen Gemeinschaftsauftritt auf der Grünen Woche. Das Land kündigte auch für 2027 eine gemeinsame Präsenz der Branche an.",
    open: "Aktuelle Belege für Höhe, Laufzeit und Zweck der Unterstützung der AMV aus Landesmitteln.",
    relatedSources: [
      ["Backhaus: Mehr Möglichkeiten für die Menschen, mehr Wertschöpfung für unser Land Regierung MV", "https://www.land-mv.de/aktuelles/presse/pressemitteilung/backhaus-mehr-moeglichkeiten-fuer-die-menschen-mehr"]
    ]
  }],
  "MV26-10-104": [{
    date: "2026-12-16",
    reviewed: "2026-12-16",
    type: "Quellenprüfung",
    text: "Landgesellschaft und Universität Greifswald arbeiten bei PaludiMV zusammen. Die Hochschule Neubrandenburg bindet das ZELT in Forschung ein. Die LFA stellt Praxiswissen bereit.",
    sourceTitle: "Landgesellschaft Mecklenburg-Vorpommern – Pilotvorhaben Paludikultur",
    url: "https://www.lgmv.de/natur-und-klimaschutz/pilotvorhaben-paludikultur",
    evidence: "Landgesellschaft und Universität Greifswald arbeiten bei PaludiMV zusammen. Die Hochschule Neubrandenburg bindet das ZELT in Forschung ein. Die LFA stellt Praxiswissen bereit. Noch zu belegen: Zusätzliche gemeinsame Projekte, die Agrar-, Ernährungs-, Veterinär- und Umweltforschung verknüpfen, und dokumentierte Nutzung ihrer Ergebnisse.",
    status: "partial",
    reason: "Landgesellschaft und Universität Greifswald arbeiten bei PaludiMV zusammen. Die Hochschule Neubrandenburg bindet das ZELT in Forschung ein. Die LFA stellt Praxiswissen bereit.",
    open: "Zusätzliche gemeinsame Projekte, die Agrar-, Ernährungs-, Veterinär- und Umweltforschung verknüpfen, und dokumentierte Nutzung ihrer Ergebnisse.",
    relatedSources: [
      ["Unsere Forschung - Hochschule Neubrandenburg", "https://www.hs-nb.de/studiengaenge/bachelor/lebensmitteltechnologie-dual-bsc/aktuelles/unsere-forschung/"],
      ["Über uns", "https://www.landwirtschaft-mv.de/Landesforschungsanstalt/ueberuns/"]
    ]
  }],
  "MV26-10-105": [{
    date: "2026-12-16",
    reviewed: "2026-12-16",
    type: "Quellenprüfung",
    text: "LFA, FBN und der Greifswalder One-Health-Schwerpunkt sind dokumentierte Bestandteile der Forschungslandschaft.",
    sourceTitle: "Landtag · Forschungsinstitut Dummerstorf · PDF-S. 2",
    url: "https://www.dokumentation.landtag-mv.de/parldok/dokument/64615/forschungsinstitut_fuer_nutztierbiologie_dummerstorf.pdf#page=2",
    evidence: "LFA, FBN und der Greifswalder One-Health-Schwerpunkt sind dokumentierte Bestandteile der Forschungslandschaft. Noch zu belegen: Verbindliche Finanzierungs- und Standortnachweise für alle genannten Einrichtungen im laufenden Zeitraum und danach.",
    status: "partial",
    reason: "LFA, FBN und der Greifswalder One-Health-Schwerpunkt sind dokumentierte Bestandteile der Forschungslandschaft.",
    open: "Verbindliche Finanzierungs- und Standortnachweise für alle genannten Einrichtungen im laufenden Zeitraum und danach.",
    relatedSources: [
      ["Über uns", "https://www.landwirtschaft-mv.de/Landesforschungsanstalt/ueberuns/"],
      ["Pressemitteilung 28.10.2026 - Universität im Rathaus: Mensch, Tier und Umwelt gemeinsam gesund – …", "https://www.greifswald.de/de/verwaltung-politik/rathaus/pressemitteilungen/Universitaet-im-Rathaus-Mensch-Tier-und-Umwelt-gemeinsam-gesund-One-Health-Region-Vorpommern-im-Fokus/"]
    ]
  }],
  "MV26-10-106": [{
    date: "2026-12-16",
    reviewed: "2026-12-16",
    type: "Quellenprüfung",
    text: "Der verabschiedete Landeshaushalt führt das Landgestüt als eigenen Betriebstitel. Das Gestüt bietet bis Ende 2026 und darüber hinaus öffentliche Leistungen an.",
    sourceTitle: "Landeshaushalt 2026/2027 · Landgestüt Redefin · PDF-S. 105",
    url: "https://land-mv.de/sites/default/files/2026-09/Haushaltsplan%202026%202027.pdf#page=105",
    evidence: "Der verabschiedete Landeshaushalt führt das Landgestüt als eigenen Betriebstitel. Das Gestüt bietet bis Ende 2026 und darüber hinaus öffentliche Leistungen an. Noch zu belegen: Fortbestand der öffentlichen Trägerschaft bei künftigen Entscheidungen zur Betriebsorganisation.",
    status: "done",
    reason: "Der verabschiedete Landeshaushalt führt das Landgestüt als eigenen Betriebstitel. Das Gestüt bietet bis Ende 2026 und darüber hinaus öffentliche Leistungen an.",
    open: "Fortbestand der öffentlichen Trägerschaft bei künftigen Entscheidungen zur Betriebsorganisation.",
    relatedSources: [
      ["Veranstaltungen & Termine - Landgestüt Redefin", "https://www.landgestuet-redefin.de/termine"]
    ]
  }],
  "MV26-10-107": [{
    date: "2026-12-16",
    reviewed: "2026-12-16",
    type: "Quellenprüfung",
    text: "Das Gestüt dokumentiert 2026 Veranstaltungen und Angebote. Das Land hat ein wirtschaftlich tragfähigeres Betreibermodell ausgeschrieben.",
    sourceTitle: "Aktuell - Regierungsportal M-V",
    url: "https://www.regierung-mv.de/Landesregierung/lm/Aktuell/?id=222974&processor=processor.sa.pressemitteilung",
    evidence: "Das Gestüt dokumentiert 2026 Veranstaltungen und Angebote. Das Land hat ein wirtschaftlich tragfähigeres Betreibermodell ausgeschrieben. Noch zu belegen: Konkrete neue Erlösquellen und Geschäftszahlen, die ihren Beitrag zu Zucht, Ausbildung und anderen öffentlichen Aufgaben zeigen.",
    status: "partial",
    reason: "Das Gestüt dokumentiert 2026 Veranstaltungen und Angebote. Das Land hat ein wirtschaftlich tragfähigeres Betreibermodell ausgeschrieben.",
    open: "Konkrete neue Erlösquellen und Geschäftszahlen, die ihren Beitrag zu Zucht, Ausbildung und anderen öffentlichen Aufgaben zeigen.",
    relatedSources: [
      ["LGR_Eventflyer-198x210_RZ.indd · PDF-S. 2", "https://www.landgestuet-redefin.de/wp-content/uploads/LGR_Eventflyer_2026.pdf#page=2"],
      ["Ausschreibung neuer Betreiber für das Landgestüt Redefin - Landgestüt Redefin", "https://www.landgestuet-redefin.de/allgemein/ausschreibung-neuer-betreiber-fuer-das-landgestuet-redefin"]
    ]
  }],
  "MV26-10-108": [{
    date: "2026-12-16",
    reviewed: "2026-12-16",
    type: "Quellenprüfung",
    text: "Das Bienenzuchtzentrum Bantin dokumentiert institutionelle Landesförderung, Zucht- und Weiterbildungsangebote sowie Ausbildung im Jahr 2026.",
    sourceTitle: "apineum.de – Bienenzuchtzentrum Bantin",
    url: "https://www.apineum.de/",
    evidence: "Das Bienenzuchtzentrum Bantin dokumentiert institutionelle Landesförderung, Zucht- und Weiterbildungsangebote sowie Ausbildung im Jahr 2026. Noch zu belegen: Ein dokumentierter Ausbau mit neuen Aufgaben, Angeboten und Ressourcen eines Kompetenzzentrums.",
    status: "partial",
    reason: "Das Bienenzuchtzentrum Bantin dokumentiert institutionelle Landesförderung, Zucht- und Weiterbildungsangebote sowie Ausbildung im Jahr 2026.",
    open: "Ein dokumentierter Ausbau mit neuen Aufgaben, Angeboten und Ressourcen eines Kompetenzzentrums.",
    relatedSources: [
      ["Landtag Mecklenburg-Vorpommern - 8. Wahlperiode Drucksache 8/5200 · PDF-S. 97", "https://www.landtag-mv.de/fileadmin/1.Abteilung_P/PA4_Finanzausschuss/Dokumente_8.WP/Unterlagen_zum_Haushalt/Hpl_2026_2027/Drs08-5200.pdf#page=97"]
    ]
  }],
  "MV26-10-109": [{
    date: "2026-12-16",
    reviewed: "2026-12-16",
    type: "Quellenprüfung",
    text: "Für Waldumbau stehen bei der Landesforst Förderangebote bereit. Das LFI beschreibt zusätzlich eine Finanzierung für Maßnahmen der Landesforstanstalt.",
    sourceTitle: "Waldumbau - Wald-MV",
    url: "https://www.wald-mv.de/waldbesitz/finanzielle-foerderung/umbau/",
    evidence: "Für Waldumbau stehen bei der Landesforst Förderangebote bereit. Das LFI beschreibt zusätzlich eine Finanzierung für Maßnahmen der Landesforstanstalt. Noch zu belegen: Bewilligte Maßnahmen und Flächen nach Eigentumsform sowie Nachweise zur erreichten Anpassung der Bestände.",
    status: "partial",
    reason: "Für Waldumbau stehen bei der Landesforst Förderangebote bereit. Das LFI beschreibt zusätzlich eine Finanzierung für Maßnahmen der Landesforstanstalt.",
    open: "Bewilligte Maßnahmen und Flächen nach Eigentumsform sowie Nachweise zur erreichten Anpassung der Bestände.",
    relatedSources: [
      ["Waldumbau", "https://www.lfi-mv.de/foerderfinder/waldumbau/"]
    ]
  }],
  "MV26-10-110": [{
    date: "2026-12-16",
    reviewed: "2026-12-16",
    type: "Quellenprüfung",
    text: "Das Landeswaldgesetz wurde im Juli 2026 im Rahmen der Bürokratieentlastung geändert. Der Forstbericht beschreibt weitere fachliche Handlungsfelder.",
    sourceTitle: "Gesetz- und Verordnungsblatt · Änderung des Landeswaldgesetzes · PDF-S. 57",
    url: "https://land-mv.de/sites/default/files/2026-07/GVOBl.%20Nr.%2021%20v.%2021.7.2026.pdf#page=57",
    evidence: "Das Landeswaldgesetz wurde im Juli 2026 im Rahmen der Bürokratieentlastung geändert. Der Forstbericht beschreibt weitere fachliche Handlungsfelder. Noch zu belegen: Ein Prüfauftrag und eine Auswertung für die in der neuen Wahlperiode vorgesehene weitergehende Novellierung.",
    status: "partial",
    reason: "Das Landeswaldgesetz wurde im Juli 2026 im Rahmen der Bürokratieentlastung geändert. Der Forstbericht beschreibt weitere fachliche Handlungsfelder.",
    open: "Ein Prüfauftrag und eine Auswertung für die in der neuen Wahlperiode vorgesehene weitergehende Novellierung.",
    relatedSources: [
      ["Land · Achter Forstbericht · PDF-S. 92", "https://land-mv.de/sites/default/files/documents/AchterForstbericht_MV_online.pdf#page=92"]
    ]
  }],
  "MV26-10-111-A": [{
    date: "2026-12-16",
    reviewed: "2026-12-16",
    type: "Quellenprüfung",
    text: "Das Aufforstungsprogramm ist zugänglich. Die Landesforst veröffentlicht ab 2026 geltende Hinweise und der Landtag weist die Entwicklung der Waldfläche aus.",
    sourceTitle: "Erstaufforstung - Wald-MV",
    url: "https://www.wald-mv.de/waldbesitz/finanzielle-foerderung/neuwaldbildung/",
    evidence: "Das Aufforstungsprogramm ist zugänglich. Die Landesforst veröffentlicht ab 2026 geltende Hinweise und der Landtag weist die Entwicklung der Waldfläche aus. Noch zu belegen: Die Vollzugsbilanz mit geförderten und tatsächlich aufgeforsteten Hektar im nächsten Berichtszeitraum.",
    status: "done",
    reason: "Das Aufforstungsprogramm ist zugänglich. Die Landesforst veröffentlicht ab 2026 geltende Hinweise und der Landtag weist die Entwicklung der Waldfläche aus.",
    open: "Die Vollzugsbilanz mit geförderten und tatsächlich aufgeforsteten Hektar im nächsten Berichtszeitraum.",
    relatedSources: [
      ["Microsoft Word - Merkblatt-Erstaufforstung-01-01-2026.docx · PDF-S. 2", "https://www.wald-mv.de/serviceassistent/download?id=1686621#page=2"],
      ["Landtag · Entwicklung der Waldfläche · PDF-S. 2", "https://www.dokumentation.landtag-mv.de/parldok/dokument/72395#page=2"]
    ]
  }],
  "MV26-10-111-B": [{
    date: "2026-12-16",
    reviewed: "2026-12-16",
    type: "Quellenprüfung",
    text: "Der Forstbericht beschreibt den klimaangepassten Dauerwald als Ziel der Landesforst. Das LFI dokumentiert eine Förderung des Umbaus auf Landesflächen.",
    sourceTitle: "Land · Achter Forstbericht · PDF-S. 92",
    url: "https://land-mv.de/sites/default/files/documents/AchterForstbericht_MV_online.pdf#page=92",
    evidence: "Der Forstbericht beschreibt den klimaangepassten Dauerwald als Ziel der Landesforst. Das LFI dokumentiert eine Förderung des Umbaus auf Landesflächen. Noch zu belegen: Jährlich vergleichbare umgebaute Flächen und Bestandsdaten, die eine Beschleunigung gegenüber dem Ausgangsstand zeigen.",
    status: "partial",
    reason: "Der Forstbericht beschreibt den klimaangepassten Dauerwald als Ziel der Landesforst. Das LFI dokumentiert eine Förderung des Umbaus auf Landesflächen.",
    open: "Jährlich vergleichbare umgebaute Flächen und Bestandsdaten, die eine Beschleunigung gegenüber dem Ausgangsstand zeigen.",
    relatedSources: [
      ["Waldumbau", "https://www.lfi-mv.de/foerderfinder/waldumbau/"]
    ]
  }],
  "MV26-10-112": [{
    date: "2026-12-16",
    reviewed: "2026-12-16",
    type: "Quellenprüfung",
    text: "Das Land hat über ESF Plus die Wismarer Allianz für nachhaltiges Bauen unterstützt. Die Fachagentur Nachwachsende Rohstoffe führt das Holz-Cluster in MV.",
    sourceTitle: "Allianz für nachhaltiges Bauen Mecklenburg Vorpommern - Hochschule Wismar",
    url: "https://www.hs-wismar.de/vernetzung/institutionen-hochschulunternehmen/kbaumv/allianz-fuer-nachhaltiges-bauen/",
    evidence: "Das Land hat über ESF Plus die Wismarer Allianz für nachhaltiges Bauen unterstützt. Die Fachagentur Nachwachsende Rohstoffe führt das Holz-Cluster in MV. Noch zu belegen: Nach der dokumentierten Förderlaufzeit gesicherte Unterstützung und konkrete Wertschöpfungsprojekte von regionaler Verarbeitung bis Vermarktung.",
    status: "partial",
    reason: "Das Land hat über ESF Plus die Wismarer Allianz für nachhaltiges Bauen unterstützt. Die Fachagentur Nachwachsende Rohstoffe führt das Holz-Cluster in MV.",
    open: "Nach der dokumentierten Förderlaufzeit gesicherte Unterstützung und konkrete Wertschöpfungsprojekte von regionaler Verarbeitung bis Vermarktung.",
    relatedSources: [
      ["Allianz für nachhaltiges Bauen MV - Hochschule Wismar", "https://www.hs-wismar.de/forschung/aus-der-forschung/fdb/detail/n/anbmv/"],
      ["Übersicht der Initiativen · PDF-S. 1", "https://holzbauinitiative.fnr.de/fileadmin/Projekte/2025/holzbauinitiative/%C3%9Cbersicht-der-Initiativen.pdf#page=1"]
    ]
  }],
  "MV26-10-113": [{
    date: "2026-12-16",
    reviewed: "2026-12-16",
    type: "Quellenprüfung",
    text: "Das Land und seine Partner haben eine gezielte Sondierung und Beräumung munitionsbelasteter Waldflächen erprobt. Förderunterlagen erfassen Löschwasseranlagen, und die Waldbrandeinsatzkarte verzeichnet Zufahrten und Schutzstreifen.",
    sourceTitle: "Land · Erprobte Waldbrandvorsorge auf munitionsbelasteten Flächen",
    url: "https://www.regierung-mv.de/Aktuell/?id=222873&processor=processor.sa.pressemitteilung",
    evidence: "Das Land und seine Partner haben eine gezielte Sondierung und Beräumung munitionsbelasteter Waldflächen erprobt. Förderunterlagen erfassen Löschwasseranlagen, und die Waldbrandeinsatzkarte verzeichnet Zufahrten und Schutzstreifen. Noch zu belegen: Zusätzliche betriebsbereite Entnahmestellen, verbesserte Zufahrten und Ausrüstung sowie Angaben zu EU- und Bundesmitteln und geräumten Flächen.",
    status: "partial",
    reason: "Das Land und seine Partner haben eine gezielte Sondierung und Beräumung munitionsbelasteter Waldflächen erprobt. Förderunterlagen erfassen Löschwasseranlagen, und die Waldbrandeinsatzkarte verzeichnet Zufahrten und Schutzstreifen.",
    open: "Zusätzliche betriebsbereite Entnahmestellen, verbesserte Zufahrten und Ausrüstung sowie Angaben zu EU- und Bundesmitteln und geräumten Flächen.",
    relatedSources: [
      ["Merkblatt Waldbrandvorsorge ForstELERIIIZuwEr · PDF-S. 1", "https://www.lfi-mv.de/export/sites/lfi/.galleries/forst-eler-3/merkblatt-waldbrandvorsorge.pdf#page=1"],
      ["Details zum Dienst - GeoPortal Mecklenburg-Vorpommern", "https://www.geoportal-mv.de/portal/Geowebdienste/Dienstinformationen?product=252"]
    ],
    checklist: [
      { title: "Förderunterlagen erfassen Maßnahmen zur Löschwasserversorgung", detail: "Das LFI beschreibt unter anderem die Förderung von Zisternen und Löschwasserbrunnen.", source: 1 },
      { title: "Ein Verfahren zur gezielten Sondierung und Beräumung wurde erprobt", detail: "Das Land dokumentiert einen flächenreduzierten Ansatz für belastete Wälder.", source: 0 },
      { title: "Neue Entnahmestellen, Ausrüstung und verbesserte Zufahrten sind im Betrieb nachgewiesen", detail: "Benötigt werden Abnahme- und Betriebsnachweise für die konkrete Infrastruktur." },
      { title: "Bewilligte EU- und Bundesmittel sowie geräumte Flächen sind dokumentiert", detail: "Offen bleiben Mittelherkunft, Umfang und dokumentiertes Ergebnis der Räumung." }
    ]
  }],
  "MV26-10-115": [{
    date: "2026-12-16",
    reviewed: "2026-12-16",
    type: "Quellenprüfung",
    text: "Das Jagdrecht regelt die Bewirtschaftung der Bestände. Die Landesforstanstalt erfasst 2026 den Wildeinfluss auf die Verjüngung.",
    sourceTitle: "GVOBL_Mecklenburg-Vorpommern_21_2026_v3.indd · PDF-S. 58",
    url: "https://land-mv.de/sites/default/files/2026-07/GVOBl.%20Nr.%2021%20v.%2021.7.2026.pdf#page=58",
    evidence: "Das Jagdrecht regelt die Bewirtschaftung der Bestände. Die Landesforstanstalt erfasst 2026 den Wildeinfluss auf die Verjüngung. Noch zu belegen: Vergleichbare Ergebnisse zu Bestandsentwicklung, Artenzusammensetzung und erheblichen Schäden nach Naturraum.",
    status: "partial",
    reason: "Das Jagdrecht regelt die Bewirtschaftung der Bestände. Die Landesforstanstalt erfasst 2026 den Wildeinfluss auf die Verjüngung.",
    open: "Vergleichbare Ergebnisse zu Bestandsentwicklung, Artenzusammensetzung und erheblichen Schäden nach Naturraum.",
    relatedSources: [
      ["Wildwirkungsmonitoring - Wald-MV", "https://www.wald-mv.de/waldbesitz/wildwirkungsmonitoring/"],
      ["Landesforstanstalt Mecklenburg-Vorpommern · PDF-S. 1", "https://amt-anklam-land.de/wp-content/uploads/2026/02/Landesforstanstalt-Wildwirkungsmonitoring-in-den-Waeldern-M-V.pdf#page=1"]
    ]
  }],
  "MV26-10-117": [{
    date: "2026-12-16",
    reviewed: "2026-12-16",
    type: "Quellenprüfung",
    text: "Die Landesforstanstalt kündigte 2026 die vierte Durchführung im Gesamtwald an und veröffentlicht das Verfahren. Der Stadtforst Rostock dokumentiert ebenfalls die Fortführung der Erhebungen 2026.",
    sourceTitle: "Wildwirkungsmonitoring - Wald-MV",
    url: "https://www.wald-mv.de/waldbesitz/wildwirkungsmonitoring/",
    evidence: "Die Landesforstanstalt kündigte 2026 die vierte Durchführung im Gesamtwald an und veröffentlicht das Verfahren. Der Stadtforst Rostock dokumentiert ebenfalls die Fortführung der Erhebungen 2026. Noch zu belegen: Auswertung der Erhebung und fortlaufender Vollzugsnachweis im nächsten Zyklus.",
    status: "done",
    reason: "Die Landesforstanstalt kündigte 2026 die vierte Durchführung im Gesamtwald an und veröffentlicht das Verfahren. Der Stadtforst Rostock dokumentiert ebenfalls die Fortführung der Erhebungen 2026.",
    open: "Auswertung der Erhebung und fortlaufender Vollzugsnachweis im nächsten Zyklus.",
    relatedSources: [
      ["Landesforstanstalt Mecklenburg-Vorpommern · PDF-S. 1", "https://amt-anklam-land.de/wp-content/uploads/2026/02/Landesforstanstalt-Wildwirkungsmonitoring-in-den-Waeldern-M-V.pdf#page=1"],
      ["Stadtforst Rostock · Fortführung der Erhebungen, PDF-S. 21", "https://rathaus.rostock.de/media/rostock_01.a.4984.de/datei/fb_2025.pdf#page=21"]
    ]
  }],
  "MV26-10-119": [{
    date: "2026-12-16",
    reviewed: "2026-12-16",
    type: "Quellenprüfung",
    text: "Das Land führt Förderung und Ausgleich bei Wolfschäden fort. Im November dokumentierte es eine rechtliche Auseinandersetzung um die Landesregelung zur Entnahme.",
    sourceTitle: "Downloads und Dokumente · Wolf in Mecklenburg-Vorpommern",
    url: "https://wolf-mv.de/service/downloads.html",
    evidence: "Das Land führt Förderung und Ausgleich bei Wolfschäden fort. Im November dokumentierte es eine rechtliche Auseinandersetzung um die Landesregelung zur Entnahme. Noch zu belegen: Vergleichbare Antrags- und Bearbeitungsdaten sowie dauerhaft rechtssichere und nachvollziehbare Entnahmeentscheidungen.",
    status: "partial",
    reason: "Das Land führt Förderung und Ausgleich bei Wolfschäden fort. Im November dokumentierte es eine rechtliche Auseinandersetzung um die Landesregelung zur Entnahme.",
    open: "Vergleichbare Antrags- und Bearbeitungsdaten sowie dauerhaft rechtssichere und nachvollziehbare Entnahmeentscheidungen.",
    relatedSources: [
      ["Backhaus: Kein Flickenteppich bei der Wolfsentnahme Regierung MV", "https://www.land-mv.de/aktuelles/presse/pressemitteilung/backhaus-kein-flickenteppich-bei-der-wolfsentnahme"],
      ["Verwaltungsgericht Schwerin · Verfahren zur Landesregelung", "https://www.mv-justiz.de/gerichte-und-staatsanwaltschaften/fachgerichte/verwaltungsgerichte/verwaltungsgericht-schwerin/Aktuelles/?id=224750&processor=processor.sa.pressemitteilung"]
    ],
    checklist: [
      { title: "Förderung und Ausgleich bei Wolfschäden sind im Landesportal dokumentiert", detail: "Das Landesportal verlinkt Unterlagen zu Herdenschutz und Schadensausgleich.", source: 0 },
      { title: "Vergleichbare Daten zeigen einen einfacheren und schnelleren Vollzug für Betroffene", detail: "Vergleichsdaten zu Aufwand und Bearbeitungszeit sind offen." },
      { title: "Entscheidungen über Entnahmen sind rechtssicher und ihr Vollzug ist belegt", detail: "Rechtliche Klärung und belastbare Vollzugsdaten sind weiter zu prüfen." }
    ]
  }],
  "MV26-10-120": [{
    date: "2026-12-16",
    reviewed: "2026-12-16",
    type: "Quellenprüfung",
    text: "Seit September 2026 bietet das neue Landesportal einen direkteren Zugang zu Wolfsdatenbank und Beobachtungsmeldungen. Aktuelle Bestandsdaten sind öffentlich abrufbar.",
    sourceTitle: "Der Wolf in Mecklenburg-Vorpommern · wolf-mv.de",
    url: "https://wolf-mv.de/",
    evidence: "Seit September 2026 bietet das neue Landesportal einen direkteren Zugang zu Wolfsdatenbank und Beobachtungsmeldungen. Aktuelle Bestandsdaten sind öffentlich abrufbar. Noch zu belegen: Veröffentlichte Angaben zur Nutzung des digitalen Meldewegs und zu Verbesserungen bei Erfassung, Weitergabe und Bearbeitung.",
    status: "partial",
    reason: "Seit September 2026 bietet das neue Landesportal einen direkteren Zugang zu Wolfsdatenbank und Beobachtungsmeldungen. Aktuelle Bestandsdaten sind öffentlich abrufbar.",
    open: "Veröffentlichte Angaben zur Nutzung des digitalen Meldewegs und zu Verbesserungen bei Erfassung, Weitergabe und Bearbeitung.",
    relatedSources: [
      ["Monitoring und Daten · Wolf in Mecklenburg-Vorpommern", "https://wolf-mv.de/monitoring-und-daten/"],
      ["Amtliche Monitoringdaten - DBBW", "https://dbb-wolf.de/Wolfsvorkommen/amtliche-monitoringdaten"]
    ]
  }],
  "MV26-10-125": [{
    date: "2026-12-16",
    reviewed: "2026-12-16",
    type: "Quellenprüfung",
    text: "Die Zukunftskommission hat Empfehlungen vorgelegt. Die Agrarministerkonferenz befasste sich mit ihrer Umsetzung. MV bietet eine EMFAF-Förderung für die Branche an.",
    sourceTitle: "Hochsee- und Küstenfischerei Regierung MV",
    url: "https://www.land-mv.de/seite/hochsee-und-kuestenfischerei",
    evidence: "Die Zukunftskommission hat Empfehlungen vorgelegt. Die Agrarministerkonferenz befasste sich mit ihrer Umsetzung. MV bietet eine EMFAF-Förderung für die Branche an. Noch zu belegen: Eine Matrix, die Empfehlungen konkreten Landesmaßnahmen, Zuständigkeiten und messbaren Ergebnissen zuordnet.",
    status: "partial",
    reason: "Die Zukunftskommission hat Empfehlungen vorgelegt. Die Agrarministerkonferenz befasste sich mit ihrer Umsetzung. MV bietet eine EMFAF-Förderung für die Branche an.",
    open: "Eine Matrix, die Empfehlungen konkreten Landesmaßnahmen, Zuständigkeiten und messbaren Ergebnissen zuordnet.",
    relatedSources: [
      ["Abschlussbericht Zukunftskommission Fischerei · PDF-S. 28", "https://www.deutsche-flagge.de/de/redaktion/dokumente/dokumente-sonstige/2025-04_abschlussbericht-zukunftskommission-fischerei.pdf#page=28"],
      ["EMFAF Regierung MV", "https://www.mecklenburg-vorpommern.de/seite/emfaf"],
      ["Agrarministerkonferenz · PDF-S. 78", "https://www.agrarministerkonferenz.de/documents/endgueltiges-ergebnisprotokoll-amk-heidelberg-2025_1760207859.pdf#page=78"]
    ],
    checklist: [
      { title: "Die Zukunftskommission hat Empfehlungen vorgelegt", detail: "Der Abschlussbericht enthält Empfehlungen unter anderem zur Diversifizierung.", source: 1 },
      { title: "Ein Landesprogramm unterstützt Fischerei, Aquakultur und Fischwirtschaft", detail: "Das Land setzt den Europäischen Meeres-, Fischerei- und Aquakulturfonds mit einer Förderrichtlinie um.", source: 2 },
      { title: "Ein Umsetzungsbericht ordnet Maßnahmen und Ergebnisse den einzelnen Empfehlungen zu", detail: "Offen ist die Zuordnung von Projekten und Ergebnissen zu den jeweiligen Empfehlungen." }
    ]
  }],
  "MV26-10-127": [{
    date: "2026-12-16",
    reviewed: "2026-12-16",
    type: "Quellenprüfung",
    text: "Das LALLF dokumentiert Ausbildungswege für Fischwirtinnen und Fischwirte. Das EMFAF-Programm stellt Fördermöglichkeiten für die Fischerei bereit.",
    sourceTitle: "LALLF M-V: Fischwirt/-in",
    url: "https://www.lallf.de/zustaendige-stelle-berufsbildung-land-und-hauswirtschaft/berufsausbildung/fischwirt-in/",
    evidence: "Das LALLF dokumentiert Ausbildungswege für Fischwirtinnen und Fischwirte. Das EMFAF-Programm stellt Fördermöglichkeiten für die Fischerei bereit. Noch zu belegen: Bewilligte Vorhaben und tatsächliche Nutzung beifangarmer Fanggeräte durch Küstenbetriebe in MV sowie aktuelle Ausbildungszahlen.",
    status: "partial",
    reason: "Das LALLF dokumentiert Ausbildungswege für Fischwirtinnen und Fischwirte. Das EMFAF-Programm stellt Fördermöglichkeiten für die Fischerei bereit.",
    open: "Bewilligte Vorhaben und tatsächliche Nutzung beifangarmer Fanggeräte durch Küstenbetriebe in MV sowie aktuelle Ausbildungszahlen.",
    relatedSources: [
      ["LALLF M-V: Berufsausbildung", "https://www.lallf.de/fischerei/kuestenfischerei-erwerbsfischerei/berufsausbildung/"],
      ["EMFAF Regierung MV", "https://www.mecklenburg-vorpommern.de/seite/emfaf"]
    ]
  }],
  "MV26-10-128": [{
    date: "2026-12-16",
    reviewed: "2026-12-16",
    type: "Quellenprüfung",
    text: "Der Landesminister hat 2026 Perspektiven jenseits dauerhafter Hilfen gefordert. Empfehlungen zur Diversifizierung und der politische Austausch auf Agrarministerebene sind dokumentiert.",
    sourceTitle: "Aktuelle Pressemitteilungen - Regierungsportal M-V",
    url: "https://www.regierung-mv.de/Aktuell/?id=222159&processor=processor.sa.pressemitteilung",
    evidence: "Der Landesminister hat 2026 Perspektiven jenseits dauerhafter Hilfen gefordert. Empfehlungen zur Diversifizierung und der politische Austausch auf Agrarministerebene sind dokumentiert. Noch zu belegen: Eine gemeinsame Vereinbarung oder ein Arbeitsplan mit dem Bund zum konkreten Übergang von der Stilllegeprämie zu einem tragfähigen Wirtschaftsmodell.",
    status: "partial",
    reason: "Der Landesminister hat 2026 Perspektiven jenseits dauerhafter Hilfen gefordert. Empfehlungen zur Diversifizierung und der politische Austausch auf Agrarministerebene sind dokumentiert.",
    open: "Eine gemeinsame Vereinbarung oder ein Arbeitsplan mit dem Bund zum konkreten Übergang von der Stilllegeprämie zu einem tragfähigen Wirtschaftsmodell.",
    relatedSources: [
      ["Abschlussbericht Zukunftskommission Fischerei · PDF-S. 28", "https://www.deutsche-flagge.de/de/redaktion/dokumente/dokumente-sonstige/2025-04_abschlussbericht-zukunftskommission-fischerei.pdf#page=28"],
      ["Agrarministerkonferenz · PDF-S. 78", "https://www.agrarministerkonferenz.de/documents/endgueltiges-ergebnisprotokoll-amk-heidelberg-2025_1760207859.pdf#page=78"]
    ]
  }],
  "MV26-10-129": [{
    date: "2026-12-16",
    reviewed: "2026-12-16",
    type: "Quellenprüfung",
    text: "Für durch Robben verursachte Schäden und Fangausfälle gibt es einen Antragsweg. Die Küstenfischereiverordnung enthält Vorgaben zu Fanggeräten.",
    sourceTitle: "Förderung: Ausgleichszahlungen bei Fangausfällen durch Kegelrobben und Seehunde beantragen",
    url: "https://web05720.pvm.imv.de/de/verwaltung-politik/verwaltungsleistungen_basis/Foerderung-Ausgleichszahlungen-bei-Fangausfaellen-durch-Kegelrobben-und-Seehunde-beantragen/",
    evidence: "Für durch Robben verursachte Schäden und Fangausfälle gibt es einen Antragsweg. Die Küstenfischereiverordnung enthält Vorgaben zu Fanggeräten. Noch zu belegen: Belegte Zahlungen und erprobte alternative Fangmethoden sowie eine gesonderte Regelung oder dokumentierte Entscheidung zu Kormoranschäden.",
    status: "partial",
    reason: "Für durch Robben verursachte Schäden und Fangausfälle gibt es einen Antragsweg. Die Küstenfischereiverordnung enthält Vorgaben zu Fanggeräten.",
    open: "Belegte Zahlungen und erprobte alternative Fangmethoden sowie eine gesonderte Regelung oder dokumentierte Entscheidung zu Kormoranschäden.",
    relatedSources: [
      ["Stand 16 · PDF-S. 5", "https://www.lallf.de/fileadmin/media/PDF/fischer/3_Gesetze/MV_2006_KueFVO_2026.pdf#page=5"],
      ["Ostsee: Langer Winter und Robben sorgen für schlechte Heringssaison", "https://www.ndr.de/nachrichten/mecklenburg-vorpommern/schlechte-heringssaison-langer-winter-und-robben%2Ckuestenfischer-100.html"]
    ]
  }],
  "MV26-10-131": [{
    date: "2026-12-16",
    reviewed: "2026-12-16",
    type: "Quellenprüfung",
    text: "Kormoranmanagement wurde in der Umweltministerkonferenz behandelt. Mehrere Länder forderten im September 2026 einen Vorstoß des Bundes auf EU-Ebene.",
    sourceTitle: "77. Amtschefkonferenz · PDF-S. 41",
    url: "https://www.umweltministerkonferenz.de/media/ack_protokoll.pdf#page=41",
    evidence: "Kormoranmanagement wurde in der Umweltministerkonferenz behandelt. Mehrere Länder forderten im September 2026 einen Vorstoß des Bundes auf EU-Ebene. Noch zu belegen: Eine konkrete Landesmaßnahme oder ein MV eindeutig zurechenbarer Beitrag für ein europaweit abgestimmtes Management.",
    status: "partial",
    reason: "Kormoranmanagement wurde in der Umweltministerkonferenz behandelt. Mehrere Länder forderten im September 2026 einen Vorstoß des Bundes auf EU-Ebene.",
    open: "Eine konkrete Landesmaßnahme oder ein MV eindeutig zurechenbarer Beitrag für ein europaweit abgestimmtes Management.",
    relatedSources: [
      ["Momentum für europäisches Kormoranmanagement wächst", "https://www.dafv.de/projekte/kormoran/kormoran-momentum-europaeisches-management"]
    ]
  }],
  "MV26-10-132": [{
    date: "2026-12-16",
    reviewed: "2026-12-16",
    type: "Quellenprüfung",
    text: "Das LALLF erfasst die Küstenfänge, das Land dokumentiert Entscheidungen zur Fangsteuerung und die Landesverordnung regelt Fangmethoden.",
    sourceTitle: "LALLF M-V: Fangstatistik Küstengewässer",
    url: "https://www.lallf.de/fischerei/statistik/fangstatistik-kuestengewaesser/?L=0",
    evidence: "Das LALLF erfasst die Küstenfänge, das Land dokumentiert Entscheidungen zur Fangsteuerung und die Landesverordnung regelt Fangmethoden. Noch zu belegen: Eine laufende Bestands- und Maßnahmendokumentation auch für Wanderfische mit messbaren Folgen für Bestände und Bewirtschaftung.",
    status: "partial",
    reason: "Das LALLF erfasst die Küstenfänge, das Land dokumentiert Entscheidungen zur Fangsteuerung und die Landesverordnung regelt Fangmethoden.",
    open: "Eine laufende Bestands- und Maßnahmendokumentation auch für Wanderfische mit messbaren Folgen für Bestände und Bewirtschaftung.",
    relatedSources: [
      ["Backhaus: Es ist uns gelungen, größere Einschnitte abzuwenden Regierung MV", "https://land-mv.de/aktuelles/presse/pressemitteilung/backhaus-es-ist-uns-gelungen-groessere-einschnitte-abzuwenden"],
      ["Stand 16 · PDF-S. 5", "https://www.lallf.de/fileadmin/media/PDF/fischer/3_Gesetze/MV_2006_KueFVO_2026.pdf#page=5"]
    ]
  }],
  "MV26-10-134": [{
    date: "2026-12-16",
    reviewed: "2026-12-16",
    type: "Quellenprüfung",
    text: "Der Landesanglerverband führt sein Schulprojekt und begleitet ehrenamtliche Fischereiaufseher. Ein früherer Landeszuschuss zum Schulprojekt ist konkret dokumentiert.",
    sourceTitle: "ANGELNmachtSCHULE LAV MV e.V.",
    url: "https://www.lav-mv.de/angelnmachtschule/",
    evidence: "Der Landesanglerverband führt sein Schulprojekt und begleitet ehrenamtliche Fischereiaufseher. Ein früherer Landeszuschuss zum Schulprojekt ist konkret dokumentiert. Noch zu belegen: Laufende Landesunterstützung in allen drei Bereichen einschließlich Besatzmaßnahmen sowie Aufwands- und Tätigkeitsdaten für 2026.",
    status: "partial",
    reason: "Der Landesanglerverband führt sein Schulprojekt und begleitet ehrenamtliche Fischereiaufseher. Ein früherer Landeszuschuss zum Schulprojekt ist konkret dokumentiert.",
    open: "Laufende Landesunterstützung in allen drei Bereichen einschließlich Besatzmaßnahmen sowie Aufwands- und Tätigkeitsdaten für 2026.",
    relatedSources: [
      ["32. LDK in Linstow – Übergabe Förderung für Projekt ANGELNmachtSCHULE durch Minister Backhaus LAV …", "https://www.lav-mv.de/32-ldk-in-linstow-uebergabe-foerderung-fuer-projekt-angeln-macht-schule-duch-minister-backhaus/"],
      ["Aus den Landesverbänden · PDF-S. 34", "https://www.dafv.de/images/dafv/AFZ-Fischwaid/afz-fischwaid_-_2026_2.pdf#page=34"],
      ["Landesanglerverband · Ehrenamtliche Fischereiaufsicht", "https://www.lav-mv.de/fischereiaufsicht/"]
    ]
  }],
  "MV26-10-135": [{
    date: "2026-12-16",
    reviewed: "2026-12-16",
    type: "Quellenprüfung",
    text: "In Greifswald läuft eine regionale One-Health-Kooperation. Die Stadt berichtet 2026 über die Zusammenarbeit für die Gesundheit von Menschen, Tieren und Umwelt.",
    sourceTitle: "Drucksache 8/5200 · PDF-S. 98",
    url: "https://www.landtag-mv.de/fileadmin/1.Abteilung_P/PA4_Finanzausschuss/Dokumente_8.WP/Unterlagen_zum_Haushalt/Hpl_2026_2027/Drs08-5200.pdf#page=98",
    evidence: "In Greifswald läuft eine regionale One-Health-Kooperation. Die Stadt berichtet 2026 über die Zusammenarbeit für die Gesundheit von Menschen, Tieren und Umwelt. Noch zu belegen: Eine ressortübergreifende Landesumsetzung mit gemeinsamen Aufgaben, Zuständigkeiten und Berichten über die Region Vorpommern hinaus.",
    status: "partial",
    reason: "In Greifswald läuft eine regionale One-Health-Kooperation. Die Stadt berichtet 2026 über die Zusammenarbeit für die Gesundheit von Menschen, Tieren und Umwelt.",
    open: "Eine ressortübergreifende Landesumsetzung mit gemeinsamen Aufgaben, Zuständigkeiten und Berichten über die Region Vorpommern hinaus.",
    relatedSources: [
      ["Pressemitteilung 28.10.2026 - Universität im Rathaus: Mensch, Tier und Umwelt gemeinsam gesund – …", "https://www.greifswald.de/de/verwaltung-politik/rathaus/pressemitteilungen/Universitaet-im-Rathaus-Mensch-Tier-und-Umwelt-gemeinsam-gesund-One-Health-Region-Vorpommern-im-Fokus/"]
    ]
  }],
  "MV26-10-138": [{
    date: "2026-12-16",
    reviewed: "2026-12-16",
    type: "Quellenprüfung",
    text: "Das Land dokumentiert 2026 Präventionshinweise und behördliche Maßnahmen, unter anderem zur Geflügelpest und zur Arbeit der Tierseuchenkasse.",
    sourceTitle: "Tierseuchen",
    url: "https://www.lk-mecklenburgische-seenplatte.de/Tierseuchen/",
    evidence: "Das Land dokumentiert 2026 Präventionshinweise und behördliche Maßnahmen, unter anderem zur Geflügelpest und zur Arbeit der Tierseuchenkasse. Noch zu belegen: Vergleichbare Daten zur Beteiligung der Betriebe, zum Vollzug und zur Wirksamkeit der zusätzlichen Vorkehrungen.",
    status: "partial",
    reason: "Das Land dokumentiert 2026 Präventionshinweise und behördliche Maßnahmen, unter anderem zur Geflügelpest und zur Arbeit der Tierseuchenkasse.",
    open: "Vergleichbare Daten zur Beteiligung der Betriebe, zum Vollzug und zur Wirksamkeit der zusätzlichen Vorkehrungen.",
    relatedSources: [
      ["GVOBL_Mecklenburg-Vorpommern_21_2026_v3.indd · PDF-S. 61", "https://land-mv.de/sites/default/files/2026-07/GVOBl.%20Nr.%2021%20v.%2021.7.2026.pdf#page=61"],
      ["Land · Lage und Prävention bei Vogelgrippe", "https://land-mv.de/aktuelles/presse/pressemitteilung/backhaus-vogelgrippe-steht-den-startloechern"]
    ]
  }],
  "MV26-10-142": [{
    date: "2026-12-16",
    reviewed: "2026-12-16",
    type: "Quellenprüfung",
    text: "Das Land dokumentiert 2026 Unterstützung für ein Tierheim in Güstrow. Die Ehrenamtsstiftung führt allgemeine Förderangebote für 2026 und 2027.",
    sourceTitle: "Land · Unterstützung für das Tierheim Güstrow",
    url: "https://www.regierung-mv.de/Landesregierung/lm/Aktuell/?id=221044&processor=processor.sa.pressemitteilung",
    evidence: "Das Land dokumentiert 2026 Unterstützung für ein Tierheim in Güstrow. Die Ehrenamtsstiftung führt allgemeine Förderangebote für 2026 und 2027. Noch zu belegen: Eine Förderbilanz zu weiteren Tierheimen und konkret für ehrenamtliche Tierschutzarbeit gewährten Mitteln.",
    status: "partial",
    reason: "Das Land dokumentiert 2026 Unterstützung für ein Tierheim in Güstrow. Die Ehrenamtsstiftung führt allgemeine Förderangebote für 2026 und 2027.",
    open: "Eine Förderbilanz zu weiteren Tierheimen und konkret für ehrenamtliche Tierschutzarbeit gewährten Mitteln.",
    relatedSources: [
      ["Fundstelle ehrenamtsstiftung-mv.de", "https://www.ehrenamtsstiftung-mv.de/gutes-tun-in-mv/foerdern/"]
    ]
  }],
  "MV26-10-143": [{
    date: "2026-12-16",
    reviewed: "2026-12-16",
    type: "Quellenprüfung",
    text: "Der Landkreis führt den Landeszuschuss für die Kastration freilebender Katzen als Antragsleistung. Ein Tierheim in MV dokumentiert entsprechende Aktionen.",
    sourceTitle: "Förderung: Zuwendung für die Kastration oder Sterilisation freilebender herrenloser Katzen …",
    url: "https://www.kreis-vg.de/B%C3%BCrgerservice/Dienstleistungen/F%C3%B6rderung-Zuwendung-f%C3%BCr-die-Kastration-oder-Sterilisation-freilebender-herrenloser-Katzen-beantragen.php?FID=3079.1484.1&ModID=10&NavID=3079.3.1&object=tx%2C3079.2.1",
    evidence: "Der Landkreis führt den Landeszuschuss für die Kastration freilebender Katzen als Antragsleistung. Ein Tierheim in MV dokumentiert entsprechende Aktionen. Noch zu belegen: Bewilligte und ausgezahlte Landesmittel sowie die landesweite Zahl der finanzierten Eingriffe für 2026.",
    status: "partial",
    reason: "Der Landkreis führt den Landeszuschuss für die Kastration freilebender Katzen als Antragsleistung. Ein Tierheim in MV dokumentiert entsprechende Aktionen.",
    open: "Bewilligte und ausgezahlte Landesmittel sowie die landesweite Zahl der finanzierten Eingriffe für 2026.",
    relatedSources: [
      ["Land · Mittelfristige Finanzplanung · PDF-S. 67", "https://www.dokumentation.landtag-mv.de/parldok/dokument/66114/8_5198_mittelfristige_finanzplanung_2025_bis_2030_des_landes_mecklenburg_vorpommern_einschliesslich_investitionsplanung#page=67"],
      ["Katzenkastrationsaktionen - Tierheim Dorf Mecklenburg", "https://www.tierheim-dorf-mecklenburg.de/helfen-mitmachen/katzenkastrationsaktionen"]
    ]
  }],
  "MV26-10-144": [{
    date: "2026-12-16",
    reviewed: "2026-12-16",
    type: "Quellenprüfung",
    text: "Das Land bewilligte 2026 Mittel für den Masterplan des Rostocker Zoos. Die Stadt hat eine Projektliste für den MV-Plan 2035 beraten.",
    sourceTitle: "Presse - Regierungsportal M-V",
    url: "https://www.regierung-mv.de/Landesregierung/wm/Presse/?id=223689&processor=processor.sa.pressemitteilung",
    evidence: "Das Land bewilligte 2026 Mittel für den Masterplan des Rostocker Zoos. Die Stadt hat eine Projektliste für den MV-Plan 2035 beraten. Noch zu belegen: Ein konkreter Nachweis, welche Zoo-Umbauten aus dem MV-Plan 2035 bewilligt und tiergerecht umgesetzt werden.",
    status: "partial",
    reason: "Das Land bewilligte 2026 Mittel für den Masterplan des Rostocker Zoos. Die Stadt hat eine Projektliste für den MV-Plan 2035 beraten.",
    open: "Ein konkreter Nachweis, welche Zoo-Umbauten aus dem MV-Plan 2035 bewilligt und tiergerecht umgesetzt werden.",
    relatedSources: [
      ["ALLRIS - Vorlage", "https://ksd.rostock.de/bi/vo020?0-1.0-teildocuments-5-showHideLink=&VOLFDNR=1030158&refresh=false"]
    ]
  }],
  "MV26-10-147": [{
    date: "2026-12-16",
    reviewed: "2026-12-16",
    type: "Quellenprüfung",
    text: "Die Verbraucherzentrale berät zu Finanzen, Verträgen und digitalen Angeboten. Das Land berichtet seit 2026 über eine höhere jährliche Förderung.",
    sourceTitle: "Beratungsangebote Verbraucherzentrale Mecklenburg-Vorpommern",
    url: "https://www.verbraucherzentrale-mv.eu/beratungsangebote-121782",
    evidence: "Die Verbraucherzentrale berät zu Finanzen, Verträgen und digitalen Angeboten. Das Land berichtet seit 2026 über eine höhere jährliche Förderung. Noch zu belegen: Teilnahme- und Reichweitendaten zur Verbraucherbildung und Rechtsdurchsetzung, getrennt nach Städten und ländlichen Räumen.",
    status: "partial",
    reason: "Die Verbraucherzentrale berät zu Finanzen, Verträgen und digitalen Angeboten. Das Land berichtet seit 2026 über eine höhere jährliche Förderung.",
    open: "Teilnahme- und Reichweitendaten zur Verbraucherbildung und Rechtsdurchsetzung, getrennt nach Städten und ländlichen Räumen.",
    relatedSources: [
      ["Land · Finanzierung der Verbraucherzentrale", "https://land-mv.de/aktuelles/presse/pressemitteilung/backhaus-mehr-moeglichkeiten-fuer-die-menschen-mehr"],
      ["Falsche Versprechen, irreführende Angabe - Es kann Schadensersatz geben! Verbraucherzentrale …", "https://www.verbraucherzentrale-mv.eu/falsche-versprechen-irrefuehrende-angabe-es-kann-schadensersatz-geben-83819"]
    ]
  }],
  "MV26-10-151": [{
    date: "2026-12-16",
    reviewed: "2026-12-16",
    type: "Quellenprüfung",
    text: "Das Land stellt nach eigener Auskunft seit 2026 rund eine Million Euro jährlich bereit. Beratungsstellen und Energieberatungsstützpunkte werden veröffentlicht.",
    sourceTitle: "Land · Finanzierung der Verbraucherzentrale",
    url: "https://land-mv.de/aktuelles/presse/pressemitteilung/backhaus-mehr-moeglichkeiten-fuer-die-menschen-mehr",
    evidence: "Das Land stellt nach eigener Auskunft seit 2026 rund eine Million Euro jährlich bereit. Beratungsstellen und Energieberatungsstützpunkte werden veröffentlicht. Noch zu belegen: Nachweise zur flächendeckenden und barrierefreien Erreichbarkeit aller drei Beratungsbereiche.",
    status: "partial",
    reason: "Das Land stellt nach eigener Auskunft seit 2026 rund eine Million Euro jährlich bereit. Beratungsstellen und Energieberatungsstützpunkte werden veröffentlicht.",
    open: "Nachweise zur flächendeckenden und barrierefreien Erreichbarkeit aller drei Beratungsbereiche.",
    relatedSources: [
      ["Beratungsangebote Verbraucherzentrale Mecklenburg-Vorpommern", "https://www.verbraucherzentrale-mv.eu/beratungsangebote-121782"],
      ["Beratungsstellen Verbraucherzentrale Mecklenburg-Vorpommern", "https://www.verbraucherzentrale-mv.eu/beratung-mv/beratungsstellen"]
    ],
    checklist: [
      { title: "Die jährliche Landesfinanzierung ist ab 2026 ausdrücklich belegt", detail: "Das Land nennt seit 2026 rund eine Million Euro jährlich.", source: 0 },
      { title: "Die Verbraucherzentrale bietet Beratung zu digitalen Themen, Finanzen und Energie an", detail: "Die Angebote decken unter anderem die digitale Welt, Finanzen und Energie ab.", source: 1 },
      { title: "Für alle drei Bereiche ist der flächendeckende barrierefreie Zugang nachgewiesen", detail: "Offen ist der Nachweis für ländliche Regionen und Zugänglichkeit bei unterschiedlichen Einschränkungen." }
    ]
  }],
  "MV26-10-152": [{
    date: "2026-12-16",
    reviewed: "2026-12-16",
    type: "Quellenprüfung",
    text: "Die Verbraucherzentrale bietet digitale Beratung und Beratung an regionalen Standorten an. Das Land hat die Finanzierung erhöht.",
    sourceTitle: "Beratungsangebote Verbraucherzentrale Mecklenburg-Vorpommern",
    url: "https://www.verbraucherzentrale-mv.eu/beratungsangebote-121782",
    evidence: "Die Verbraucherzentrale bietet digitale Beratung und Beratung an regionalen Standorten an. Das Land hat die Finanzierung erhöht. Noch zu belegen: Ein dokumentierter Tourplan oder ein vergleichbares mobiles Angebot für ländliche Regionen in MV mit Nutzungsdaten.",
    status: "partial",
    reason: "Die Verbraucherzentrale bietet digitale Beratung und Beratung an regionalen Standorten an. Das Land hat die Finanzierung erhöht.",
    open: "Ein dokumentierter Tourplan oder ein vergleichbares mobiles Angebot für ländliche Regionen in MV mit Nutzungsdaten.",
    relatedSources: [
      ["Beratungsstellen Verbraucherzentrale Mecklenburg-Vorpommern", "https://www.verbraucherzentrale-mv.eu/beratung-mv/beratungsstellen"],
      ["Land · Finanzierung der Verbraucherzentrale", "https://land-mv.de/aktuelles/presse/pressemitteilung/backhaus-mehr-moeglichkeiten-fuer-die-menschen-mehr"]
    ]
  }],
  "MV26-10-153": [{
    date: "2026-12-16",
    reviewed: "2026-12-16",
    type: "Quellenprüfung",
    text: "Die amtliche Überwachung läuft. Das Land nennt für 2026 bis Ende November rund 7.500 Lebensmittel- und 1.350 Hygieneproben. Das Gesetzblatt dokumentiert aktualisierte Zuständigkeitsregelungen für die Marktüberwachung.",
    sourceTitle: "LALLF M-V: Amtliche Überwachung",
    url: "https://www.lallf.de/lebensmittel/lebensmittel-bedarfsgegenstaende-kosmetik/lebensmittelueberwachung-m-v/amtliche-ueberwachung/",
    evidence: "Die amtliche Überwachung läuft. Das Land nennt für 2026 bis Ende November rund 7.500 Lebensmittel- und 1.350 Hygieneproben. Das Gesetzblatt dokumentiert aktualisierte Zuständigkeitsregelungen für die Marktüberwachung. Noch zu belegen: Ein belegter Ausbau der Kontrolle gegen Täuschung und unfaire Geschäftspraktiken mit Fallzahlen, Mitteln und Vollzugsfolgen.",
    status: "partial",
    reason: "Die amtliche Überwachung läuft. Das Land nennt für 2026 bis Ende November rund 7.500 Lebensmittel- und 1.350 Hygieneproben. Das Gesetzblatt dokumentiert aktualisierte Zuständigkeitsregelungen für die Marktüberwachung.",
    open: "Ein belegter Ausbau der Kontrolle gegen Täuschung und unfaire Geschäftspraktiken mit Fallzahlen, Mitteln und Vollzugsfolgen.",
    relatedSources: [
      ["Aktuelle Pressemitteilungen - Regierungsportal M-V", "https://www.regierung-mv.de/Aktuell/?id=221419&processor=processor.sa.pressemitteilung"],
      ["Gesetz- und Verordnungsblatt · Marktüberwachung · PDF-S. 30", "https://mecklenburg-vorpommern.de/sites/default/files/2026-10/GVOBl.%20Nr.%2030%20v.%2030.10.2026.pdf#page=30"],
      ["Land · Schwerpunkte vom 14. Dezember 2026", "https://land-mv.de/aktuelles/presse/pressemitteilung/backhaus-mehr-moeglichkeiten-fuer-die-menschen-mehr"]
    ]
  }],
  "MV26-10-155": [{
    date: "2026-12-16",
    reviewed: "2026-12-16",
    type: "Quellenprüfung",
    text: "Das Land kontrolliert Rückstände in Lebensmitteln und überwacht Futtermittel. Die Jahresstatistik legt Art und Ergebnisse der Proben offen.",
    sourceTitle: "LALLF M-V: 2025",
    url: "https://www.lallf.de/lebensmittel/rueckstandsuntersuchungen/ergebnisstatistik/2025/",
    evidence: "Das Land kontrolliert Rückstände in Lebensmitteln und überwacht Futtermittel. Die Jahresstatistik legt Art und Ergebnisse der Proben offen. Noch zu belegen: Konkrete Präventionsmaßnahmen an Belastungsquellen und Messreihen, die ihre Wirkung im Zeitvergleich zeigen.",
    status: "partial",
    reason: "Das Land kontrolliert Rückstände in Lebensmitteln und überwacht Futtermittel. Die Jahresstatistik legt Art und Ergebnisse der Proben offen.",
    open: "Konkrete Präventionsmaßnahmen an Belastungsquellen und Messreihen, die ihre Wirkung im Zeitvergleich zeigen.",
    relatedSources: [
      ["LALLF M-V: Amtliche Überwachung", "https://www.lallf.de/lebensmittel/lebensmittel-bedarfsgegenstaende-kosmetik/lebensmittelueberwachung-m-v/amtliche-ueberwachung/"],
      ["Futtermittelüberwachung Regierung MV", "https://land-mv.de/seite/futtermittelueberwachung"]
    ]
  }],
  "MV26-10-156": [{
    date: "2026-12-16",
    reviewed: "2026-12-16",
    type: "Quellenprüfung",
    text: "MV, Sachsen und Berlin legten bei der Verbraucherschutzministerkonferenz im Juni 2026 einen gemeinsamen Antrag vor. Er fordert den Bund auf, für telefonisch geschlossene Verbraucherverträge eine nachträgliche Bestätigung in Textform vorzusehen.",
    sourceTitle: "MV-Verbraucherschutzministerium · Bestätigungslösung",
    url: "https://www.regierung-mv.de/Landesregierung/jm/Aktuell/?id=221274&processor=processor.sa.pressemitteilung",
    evidence: "MV, Sachsen und Berlin legten bei der Verbraucherschutzministerkonferenz im Juni 2026 einen gemeinsamen Antrag vor. Er fordert den Bund auf, für telefonisch geschlossene Verbraucherverträge eine nachträgliche Bestätigung in Textform vorzusehen. Noch zu belegen: Die Umsetzung durch den Bund ist eine eigene Entscheidung. Weitere Landesbeiträge können in späteren Prüfungen ergänzt werden.",
    status: "done",
    reason: "MV, Sachsen und Berlin legten bei der Verbraucherschutzministerkonferenz im Juni 2026 einen gemeinsamen Antrag vor. Er fordert den Bund auf, für telefonisch geschlossene Verbraucherverträge eine nachträgliche Bestätigung in Textform vorzusehen.",
    open: "Die Umsetzung durch den Bund ist eine eigene Entscheidung. Weitere Landesbeiträge können in späteren Prüfungen ergänzt werden.",
    relatedSources: [
      ["Sächsische Landesregierung · Gemeinsamer Antrag mit MV und Berlin", "https://www.medienservice.sachsen.de/medien/news/1098049"],
      ["Wichtige Kundenrechte für Telefon-, Handy- und Internetverträge Verbraucherzentrale …", "https://www.verbraucherzentrale-mv.eu/wissen/digitale-welt/mobilfunk-und-festnetz/wichtige-kundenrechte-fuer-telefon-handy-und-internetvertraege-65879"]
    ],
    checklist: [
      { title: "MV hat eine nachträgliche Bestätigung in Textform gemeinsam mit anderen Ländern beim Bund gefordert", detail: "MV, Sachsen und Berlin forderten die Bundesregierung zur Einführung einer Bestätigung in Textform auf.", source: 1 },
      { title: "Der Bund hat über das Anliegen entschieden", detail: "Die Reaktion des Bundes und die tatsächliche Rechtsänderung sind gesondert zu verfolgen." }
    ]
  }],
  "MV26-11-002": [{
    date: "2026-12-16",
    reviewed: "2026-12-16",
    type: "Quellenprüfung",
    text: "Das Landesverzeichnis führt Nationalparks, Biosphärenreservate und Naturparks weiterhin. Die Klimaanpassungsstrategie benennt Handlungsbedarf und Maßnahmen für Lebensräume.",
    sourceTitle: "Schutzgebiete  Regierung MV",
    url: "https://www.land-mv.de/seite/schutzgebiete",
    evidence: "Das Landesverzeichnis führt Nationalparks, Biosphärenreservate und Naturparks weiterhin. Die Klimaanpassungsstrategie benennt Handlungsbedarf und Maßnahmen für Lebensräume.",
    status: "partial",
    reason: "Das Landesverzeichnis führt Nationalparks, Biosphärenreservate und Naturparks weiterhin. Die Klimaanpassungsstrategie benennt Handlungsbedarf und Maßnahmen für Lebensräume.",
    open: "Ein nach Gebieten aufgeschlüsselter Nachweis über Pflege, Entwicklung und die Nutzung der Umweltbildungsangebote.",
    relatedSources: [
      ["Handlungsfeld – Biodiversität und Naturschutz", "https://land-mv.de/sites/default/files/2026-10/Klimaanpassungstrategie_MV_26_0.pdf#page=39"]
    ]
  }],
  "MV26-11-003": [{
    date: "2026-12-16",
    reviewed: "2026-12-16",
    type: "Quellenprüfung",
    text: "Die Landesstrategie führt Bildung für nachhaltige Entwicklung als Handlungsfeld. Der ANU-Landesverband dokumentiert das bestehende Bildungsnetz und die Zertifizierung außerschulischer Angebote.",
    sourceTitle: "Landesstrategie · Bildung und Forschung",
    url: "https://land-mv.de/sites/default/files/2026-10/Klimaanpassungstrategie_MV_26_0.pdf#page=83",
    evidence: "Die Landesstrategie führt Bildung für nachhaltige Entwicklung als Handlungsfeld. Der ANU-Landesverband dokumentiert das bestehende Bildungsnetz und die Zertifizierung außerschulischer Angebote.",
    status: "partial",
    reason: "Die Landesstrategie führt Bildung für nachhaltige Entwicklung als Handlungsfeld. Der ANU-Landesverband dokumentiert das bestehende Bildungsnetz und die Zertifizierung außerschulischer Angebote.",
    open: "Eine Übersicht über fortgeführte Finanzierung, beteiligte Lernorte und Reichweite im Prüfzeitraum.",
    relatedSources: [
      ["ANU Landesverband Mecklenburg-Vorpommern: ANU LV Mecklenburg-Vorpommern e.V.", "https://www.umweltbildung-mv.de/"]
    ]
  }],
  "MV26-11-005": [{
    date: "2026-12-16",
    reviewed: "2026-12-16",
    type: "Quellenprüfung",
    text: "Die neue Natura-2000-Förderrichtlinie nennt Maßnahmen für Arten und Lebensräume. Wald-MV dokumentiert das bestehende Natura-2000-Monitoring im Wald.",
    sourceTitle: "Natura 2000-Förderrichtlinie - Nat2000FöRL",
    url: "https://recht.nulegal.eu/verwaltungsvorschriften/richtlinie-zur-gewaehrung-von-zuwendungen-fuer-vorhaben-2026",
    evidence: "Die neue Natura-2000-Förderrichtlinie nennt Maßnahmen für Arten und Lebensräume. Wald-MV dokumentiert das bestehende Natura-2000-Monitoring im Wald.",
    status: "partial",
    reason: "Die neue Natura-2000-Förderrichtlinie nennt Maßnahmen für Arten und Lebensräume. Wald-MV dokumentiert das bestehende Natura-2000-Monitoring im Wald.",
    open: "Tätigkeitsberichte mit zusätzlichen Beobachtungsflächen oder Beteiligten sowie Projekt- und Zustandsdaten.",
    relatedSources: [
      ["Natura 2000 - Wald-MV", "https://www.wald-mv.de/waldprojekte/natura-2000/"]
    ],
    checklist: [
      { title: "Aktueller Förderrahmen und bestehendes Monitoring dokumentiert", detail: "Die Richtlinie eröffnet Förderung für Erhaltungs- und Wiederherstellungsvorhaben. Wald-MV dokumentiert das bestehende Monitoring.", source: 0 },
      { title: "Zusätzliche Beobachtungs- und Projektflächen nachgewiesen", detail: "Offen sind Projekt- und Monitoringberichte für weitere Flächen sowie zusätzliche Beteiligte." },
      { title: "Erhaltungszustand und Wirkung vergleichbar ausgewiesen", detail: "Es fehlen vergleichbare Vorher-nachher-Daten zu den betroffenen Arten und Lebensräumen." }
    ]
  }],
  "MV26-11-011": [{
    date: "2026-12-16",
    reviewed: "2026-12-16",
    type: "Quellenprüfung",
    text: "Die Ausweisung als Nationales Naturmonument hat im September 2026 unter anderem bereits geschützte Flächen am Schaalsee und an der Elbe in einem gemeinsamen Schutzgebiet zusammengeführt.",
    sourceTitle: "Land MV · Ausweisung Grünes Band, 17. September",
    url: "https://www.regierung-mv.de/Landesregierung/lm/Service/Presse/Aktuelle-Pressemitteilungen/?id=223624&processor=processor.sa.pressemitteilung",
    evidence: "Die Ausweisung als Nationales Naturmonument hat im September 2026 unter anderem bereits geschützte Flächen am Schaalsee und an der Elbe in einem gemeinsamen Schutzgebiet zusammengeführt.",
    status: "partial",
    reason: "Die Ausweisung als Nationales Naturmonument hat im September 2026 unter anderem bereits geschützte Flächen am Schaalsee und an der Elbe in einem gemeinsamen Schutzgebiet zusammengeführt.",
    open: "Abschnittsbezogene Nachweise über zusätzliche Anbindungen und wirksame Vernetzungsmaßnahmen.",
    relatedSources: [
      ["Das Grüne Band in Mecklenburg-Vorpommern wird Nationales Naturmonument - Regierungsportal M-V", "https://www.regierung-mv.de/Landesregierung/lm/Service/Rechtsvorschriften/Das-Gruene-Band-wird-Nationales-Naturmonument"]
    ]
  }],
  "MV26-11-012": [{
    date: "2026-12-16",
    reviewed: "2026-12-16",
    type: "Quellenprüfung",
    text: "Die Umweltministerkonferenz befasste sich mit dem länderübergreifenden Welterbevorhaben. Der Deutsche Kulturrat erneuerte im Dezember seine Unterstützung für eine Stätte mit Natur- und Kulturwert.",
    sourceTitle: "105. Umweltministerkonferenz",
    url: "https://www.umweltministerkonferenz.de/documents/105.umk_endgueltiges-ergebnisprotokoll_08.12.2025.pdf#page=51",
    evidence: "Die Umweltministerkonferenz befasste sich mit dem länderübergreifenden Welterbevorhaben. Der Deutsche Kulturrat erneuerte im Dezember seine Unterstützung für eine Stätte mit Natur- und Kulturwert.",
    status: "active",
    reason: "Die Umweltministerkonferenz befasste sich mit dem länderübergreifenden Welterbevorhaben. Der Deutsche Kulturrat erneuerte im Dezember seine Unterstützung für eine Stätte mit Natur- und Kulturwert.",
    open: "Welche Länder welche Bewerbungsunterlagen gemeinsam erarbeiten und welchen Beitrag MV übernimmt. Die UNESCO-Entscheidung folgt separat.",
    relatedSources: [
      ["Plädoyer für das Grüne Band als gemischte UNESCO-Welterbestätte  Deutscher Kulturrat", "https://www.kulturrat.de/presse/pressemitteilung/plaedoyer-fuer-das-gruene-band-als-gemischte-unesco-welterbestaette/"]
    ]
  }],
  "MV26-11-013": [{
    date: "2026-12-16",
    reviewed: "2026-12-16",
    type: "Quellenprüfung",
    text: "Das Bundesumweltministerium dokumentiert Naturschutzgroßprojekte am Grünen Band, darunter die Schaalsee-Landschaft. Bei der neuen Ausweisung bestehen nach Angaben des Landes noch Unterbrechungen.",
    sourceTitle: "BMUKN: Grünes Band",
    url: "https://www.bundesumweltministerium.de/themen/naturschutz/gebietsschutz-und-vernetzung/gruenes-band",
    evidence: "Das Bundesumweltministerium dokumentiert Naturschutzgroßprojekte am Grünen Band, darunter die Schaalsee-Landschaft. Bei der neuen Ausweisung bestehen nach Angaben des Landes noch Unterbrechungen.",
    status: "active",
    reason: "Das Bundesumweltministerium dokumentiert Naturschutzgroßprojekte am Grünen Band, darunter die Schaalsee-Landschaft. Bei der neuen Ausweisung bestehen nach Angaben des Landes noch Unterbrechungen.",
    open: "Für die aktuellen Lücken fehlen Zuordnung, Vereinbarungen mit Partnern und Nachweise über fertiggestellte Verbindungen.",
    relatedSources: [
      ["Das Grüne Band ist jetzt auch in MV Nationales Naturmonument", "https://www.ndr.de/nachrichten/mecklenburg-vorpommern/westmecklenburg/das-gruene-band-ist-jetzt-auch-in-mv-nationales-naturmonument%2Cmvregioschwerin-5708.html"]
    ]
  }],
  "MV26-11-015": [{
    date: "2026-12-16",
    reviewed: "2026-12-16",
    type: "Quellenprüfung",
    text: "Das Land veröffentlicht Pflanz- und Pflegezahlen des Alleenfonds. Für 2025 meldet es 229 gepflanzte und 1.109 gepflegte Bäume.",
    sourceTitle: "Land MV · Bilanz des Alleenfonds",
    url: "https://www.regierung-mv.de/Landesregierung/lm/Aktuell/?id=222397&processor=processor.sa.pressemitteilung",
    evidence: "Das Land veröffentlicht Pflanz- und Pflegezahlen des Alleenfonds. Für 2025 meldet es 229 gepflanzte und 1.109 gepflegte Bäume.",
    status: "partial",
    reason: "Das Land veröffentlicht Pflanz- und Pflegezahlen des Alleenfonds. Für 2025 meldet es 229 gepflanzte und 1.109 gepflegte Bäume.",
    open: "Eine Standortbilanz mit geschlossenen Lücken, Fällungen, zugeordneten Ersatzpflanzungen und begründeten Ausnahmen.",
    relatedSources: [
      ["Alleen  Regierung MV", "https://www.land-mv.de/seite/alleen"]
    ]
  }],
  "MV26-11-017": [{
    date: "2026-12-16",
    reviewed: "2026-12-16",
    type: "Quellenprüfung",
    text: "BUND und LUNG haben eine Alleen-Fachtagung angekündigt. Das Kommunale Studieninstitut führt einen Kurs zur Pflege von Jungbaumbeständen.",
    sourceTitle: "Alleentag 2026",
    url: "https://www.bund-mecklenburg-vorpommern.de/service/termine/detail/event/alleentag-2026/",
    evidence: "BUND und LUNG haben eine Alleen-Fachtagung angekündigt. Das Kommunale Studieninstitut führt einen Kurs zur Pflege von Jungbaumbeständen.",
    status: "partial",
    reason: "BUND und LUNG haben eine Alleen-Fachtagung angekündigt. Das Kommunale Studieninstitut führt einen Kurs zur Pflege von Jungbaumbeständen.",
    open: "Durchführungs- und Teilnahmeberichte sowie ein Nachweis, welche Angebote neu sind oder ausgebaut wurden.",
    relatedSources: [
      ["- Kommunales Studieninstitut M-V", "https://www.studieninstitut-mv.de/seminare/index.php?action=details&kat=B&mod=fach&seminar=0327B030"]
    ]
  }],
  "MV26-11-018": [{
    date: "2026-12-16",
    reviewed: "2026-12-16",
    type: "Quellenprüfung",
    text: "Die Landesregierung legt in Drucksache 9/89 Einnahmen, Projekte und Umsetzungsstände bis Dezember 2026 vor. Das belegt die operative Fortführung des Angebots.",
    sourceTitle: "Landtag · Auskunft zu Ökowertpapieren, Drs. 9/89",
    url: "https://www.dokumentation.landtag-mv.de/parldok/dokument/72431#page=3",
    evidence: "Die Landesregierung legt in Drucksache 9/89 Einnahmen, Projekte und Umsetzungsstände bis Dezember 2026 vor. Das belegt die operative Fortführung des Angebots.",
    status: "partial",
    reason: "Die Landesregierung legt in Drucksache 9/89 Einnahmen, Projekte und Umsetzungsstände bis Dezember 2026 vor. Das belegt die operative Fortführung des Angebots.",
    open: "Ein aktueller Finanzierungs- und Tätigkeitsnachweis für das Zentrum selbst sowie Ergebnisse aus der angekündigten Weiterentwicklung der Instrumente.",
    relatedSources: [
      ["Landtag · Drs. 8/6278 zu Ökowertpapieren", "https://www.dokumentation.landtag-mv.de/parldok/dokument/70347#page=56"]
    ],
    checklist: [
      { title: "Laufende Tätigkeit anhand dokumentierter Projekte und Einnahmen belegt", detail: "Die Landtagsantwort vom 2. Dezember 2026 schlüsselt Einnahmen und Projekte des Angebots auf.", source: 0 },
      { title: "Finanzierung und Tätigkeit des Zentrums für den Prüfzeitraum gesondert ausgewiesen", detail: "Die Projektübersicht belegt keine gesonderte aktuelle Finanzierung und Leistung des Zentrums." },
      { title: "Weiterentwickelte Angebote oder Verfahren mit Ergebnis dokumentiert", detail: "Für die Weiterentwicklung fehlen aktuelle Verfahrens- oder Projektberichte mit Ergebnis." }
    ]
  }],
  "MV26-11-022": [{
    date: "2026-12-16",
    reviewed: "2026-12-16",
    type: "Quellenprüfung",
    text: "Freiwillige Naturschutzleistungen auf Grünland sind im Förderzeitraum vorgesehen. Daneben regelt die neue Natura-2000-Richtlinie Naturschutzförderung.",
    sourceTitle: "Förderung 2023-2027  Regierung MV",
    url: "https://land-mv.de/seite/foerderung-2023-2027",
    evidence: "Freiwillige Naturschutzleistungen auf Grünland sind im Förderzeitraum vorgesehen. Daneben regelt die neue Natura-2000-Richtlinie Naturschutzförderung.",
    status: "partial",
    reason: "Freiwillige Naturschutzleistungen auf Grünland sind im Förderzeitraum vorgesehen. Daneben regelt die neue Natura-2000-Richtlinie Naturschutzförderung.",
    open: "Vertragszahlen, Flächen und Laufzeiten im Vergleich zu einem Ausgangsjahr, damit der Ausbau von bestehenden Angeboten unterschieden werden kann.",
    relatedSources: [
      ["Natura 2000-Förderrichtlinie - Nat2000FöRL", "https://recht.nulegal.eu/verwaltungsvorschriften/richtlinie-zur-gewaehrung-von-zuwendungen-fuer-vorhaben-2026"]
    ]
  }],
  "MV26-11-023": [{
    date: "2026-12-16",
    reviewed: "2026-12-16",
    type: "Quellenprüfung",
    text: "Nationalpark Jasmund und Landkreis Vorpommern-Rügen dokumentieren organisierte ehrenamtliche Naturschutzwacht und die Zusammenarbeit mit zuständigen Stellen.",
    sourceTitle: "Naturschutzwarte",
    url: "https://www.nationalpark-jasmund.de/mitmachen-lernen/mitmachen/ehrenamtliche-naturschutzwarte",
    evidence: "Nationalpark Jasmund und Landkreis Vorpommern-Rügen dokumentieren organisierte ehrenamtliche Naturschutzwacht und die Zusammenarbeit mit zuständigen Stellen.",
    status: "partial",
    reason: "Nationalpark Jasmund und Landkreis Vorpommern-Rügen dokumentieren organisierte ehrenamtliche Naturschutzwacht und die Zusammenarbeit mit zuständigen Stellen.",
    open: "Aktuelle Nachweise über Förderungen, Schulungen und gemeinsame Einsätze über die dokumentierten Beispiele hinaus.",
    relatedSources: [
      ["Naturschutzwarte / LK Vorpommern-Rügen Web", "https://www.lk-vr.de/Kreisverwaltung/Umwelt/Naturschutz/Naturschutzwarte/"]
    ]
  }],
  "MV26-11-025-A": [{
    date: "2026-12-16",
    reviewed: "2026-12-16",
    type: "Quellenprüfung",
    text: "Die Mooragentur stellt Genehmigungs- und Verfahrenshilfen bereit. Die Landesregierung hat im Landtag auch die bestehenden Genehmigungshürden erörtert.",
    sourceTitle: "MoorAgentur MV – Genehmigung",
    url: "https://www.mooragentur-mv.de/moorstrukturen/genehmigung/",
    evidence: "Die Mooragentur stellt Genehmigungs- und Verfahrenshilfen bereit. Die Landesregierung hat im Landtag auch die bestehenden Genehmigungshürden erörtert.",
    status: "active",
    reason: "Die Mooragentur stellt Genehmigungs- und Verfahrenshilfen bereit. Die Landesregierung hat im Landtag auch die bestehenden Genehmigungshürden erörtert.",
    open: "Angewandte neue Abläufe, nachvollziehbare Vorher-nachher-Zeiten und Beispiele erteilter Genehmigungen.",
    relatedSources: [
      ["Landtag · Auskunft zur Moor-Wiedervernässung, Drs. 8/4962", "https://www.fdpltmv.de/sites/default/files/resolutions/2026-03/64625.pdf#page=2"]
    ]
  }],
  "MV26-11-026": [{
    date: "2026-12-16",
    reviewed: "2026-12-16",
    type: "Quellenprüfung",
    text: "Die Mooragentur berät und vernetzt Beteiligte und stellt fachliche Informationen für Moorprojekte bereit.",
    sourceTitle: "MoorAgentur MV – Aktuelles",
    url: "https://www.mooragentur-mv.de/index-00001.html",
    evidence: "Die Mooragentur berät und vernetzt Beteiligte und stellt fachliche Informationen für Moorprojekte bereit.",
    status: "partial",
    reason: "Die Mooragentur berät und vernetzt Beteiligte und stellt fachliche Informationen für Moorprojekte bereit.",
    open: "Eine Auswertung, welche Behörden und Kommunen tatsächlich beraten wurden und wie sie die Planungshilfen einsetzen.",
    relatedSources: [
      ["MoorAgentur MV – MoorAgentur MV", "https://www.mooragentur-mv.de/moorstrukturen/mooragentur-mv/mooragentur-mv/"]
    ]
  }],
  "MV26-11-028": [{
    date: "2026-12-16",
    reviewed: "2026-12-16",
    type: "Quellenprüfung",
    text: "Das Land dokumentiert frühere Agrarumweltverträge für moorschonende Stauhaltung und verweist auf ein Förderinstrument für dauerhafte Wiedervernässung und Paludikultur. Die Zugänge der Programme sind gesondert zu betrachten.",
    sourceTitle: "MoorAgentur MV – AUKM",
    url: "https://www.mooragentur-mv.de/moor-infos/landesfoerderprogramme-00001/moorschonende-stauhaltung-und-paludikultur/",
    evidence: "Das Land dokumentiert frühere Agrarumweltverträge für moorschonende Stauhaltung und verweist auf ein Förderinstrument für dauerhafte Wiedervernässung und Paludikultur. Die Zugänge der Programme sind gesondert zu betrachten.",
    status: "partial",
    reason: "Das Land dokumentiert frühere Agrarumweltverträge für moorschonende Stauhaltung und verweist auf ein Förderinstrument für dauerhafte Wiedervernässung und Paludikultur. Die Zugänge der Programme sind gesondert zu betrachten.",
    open: "Betriebsbezogene Nachweise über neue Förderfälle, tatsächlich umgestellte Flächen und im Betrieb nutzbare Wasserstandsregelung.",
    relatedSources: [
      ["MoorAgentur MV – Palu", "https://www.mooragentur-mv.de/moor-infos/page/palu-richtlinie/"]
    ]
  }],
  "MV26-11-031": [{
    date: "2026-12-16",
    reviewed: "2026-12-16",
    type: "Quellenprüfung",
    text: "Das LUNG dokumentiert das Institut zur Ausbildung von Moorspezialisten und die Qualifizierung. Eine Auskunft im Landtag belegt frühere Landesunterstützung für die Moorforschung.",
    sourceTitle: "Institut zur Ausbildung von Moorspezialisten (IMS) - LUNG",
    url: "https://www.lung.mv-regierung.de/fachinformationen/moorspezialisten",
    evidence: "Das LUNG dokumentiert das Institut zur Ausbildung von Moorspezialisten und die Qualifizierung. Eine Auskunft im Landtag belegt frühere Landesunterstützung für die Moorforschung.",
    status: "partial",
    reason: "Das LUNG dokumentiert das Institut zur Ausbildung von Moorspezialisten und die Qualifizierung. Eine Auskunft im Landtag belegt frühere Landesunterstützung für die Moorforschung.",
    open: "Ein aktueller Finanzierungs- und Tätigkeitsnachweis, der Professur, Ausbildungsinstitut und Fachkräftequalifizierung einzeln erfasst.",
    relatedSources: [
      ["Landtag · Auskunft zum Greifswald Moor Centrum", "https://www.cdu-fraktion.de/sites/www.cdu-fraktion.de/files/kleine_anfragen_2023/moorschutz_in_mecklenburg_vorpommern_greifswald_moor_centrum.pdf#page=3"]
    ],
    checklist: [
      { title: "Institution und Qualifizierungsangebote beim LUNG dokumentiert", detail: "Das LUNG veröffentlicht Informationen zum Institut und zur Ausbildung.", source: 0 },
      { title: "Landesbeitrag für die Moorprofessur im Prüfzeitraum belegt", detail: "Ein aktueller Finanzierungs- und Tätigkeitsnachweis für die Professur bleibt offen." },
      { title: "Durchgeführte Qualifizierung einschließlich Teilnahme und Finanzierung dokumentiert", detail: "Unterlagen über absolvierte Kurse, Teilnehmende und Finanzierung stehen aus." }
    ]
  }],
  "MV26-11-032": [{
    date: "2026-12-16",
    reviewed: "2026-12-16",
    type: "Quellenprüfung",
    text: "Das StALU dokumentiert realisierte Maßnahmen für die Durchgängigkeit am Wallensteingraben. Die Wasserstrategie behandelt den Rückhalt und mögliche Zielkonflikte mit der Durchgängigkeit.",
    sourceTitle: "StALU Westmecklenburg · Naturnaher Wasserbau",
    url: "https://www.stalu-mv.de/wm/Themen/Wasser-und-Boden/Naturnaher-Wasserbau/",
    evidence: "Das StALU dokumentiert realisierte Maßnahmen für die Durchgängigkeit am Wallensteingraben. Die Wasserstrategie behandelt den Rückhalt und mögliche Zielkonflikte mit der Durchgängigkeit.",
    status: "partial",
    reason: "Das StALU dokumentiert realisierte Maßnahmen für die Durchgängigkeit am Wallensteingraben. Die Wasserstrategie behandelt den Rückhalt und mögliche Zielkonflikte mit der Durchgängigkeit.",
    open: "Belege für wirksamen zusätzlichen Rückhalt und vergleichbare Wasserstands- oder Abflussdaten für die betroffenen Vorhaben.",
    relatedSources: [
      ["Wasserstrategie für Mecklenburg-Vorpommern", "https://land-mv.de/sites/default/files/2026-10/Wasserstrategie_MV.pdf#page=32"]
    ]
  }],
  "MV26-11-035": [{
    date: "2026-12-16",
    reviewed: "2026-12-16",
    type: "Quellenprüfung",
    text: "Das Land übergab 2026 einen Förderbescheid über 300.000 Euro für zusätzliche Unterhaltungsaufgaben von Wasser- und Bodenverbänden infolge von Biberaktivität. Ein Verband dokumentiert sein Bibermanagement.",
    sourceTitle: "Land MV · Förderbescheid zum Bibermanagement 2026",
    url: "https://www.regierung-mv.de/Landesregierung/lm/Aktuell/?id=222102&processor=processor.sa.pressemitteilung",
    evidence: "Das Land übergab 2026 einen Förderbescheid über 300.000 Euro für zusätzliche Unterhaltungsaufgaben von Wasser- und Bodenverbänden infolge von Biberaktivität. Ein Verband dokumentiert sein Bibermanagement.",
    status: "partial",
    reason: "Das Land übergab 2026 einen Förderbescheid über 300.000 Euro für zusätzliche Unterhaltungsaufgaben von Wasser- und Bodenverbänden infolge von Biberaktivität. Ein Verband dokumentiert sein Bibermanagement.",
    open: "Förderabrechnungen und Tätigkeitsberichte zu erledigten Eingriffen und zu den zusätzlich unterstützten Aufgaben des Wassermanagements.",
    relatedSources: [
      ["Bibermanagement - Wasser- und Bodenverband \"Untere Peene\"", "https://wbv-untere-peene.de/bibermanagement/"],
      ["Amt Malchin am Kummerower See - Minister übergibt Fördermittel für Wasserrückhalt und Bibermanagement", "https://www.amt-malchin-am-kummerower-see.de/news/1/1266327"]
    ],
    checklist: [
      { title: "Förderbescheid 2026 für biberbedingte Unterhaltungsaufgaben dokumentiert", detail: "2026 wurde ein Förderbescheid über 300.000 Euro für biberbedingte Mehrkosten übergeben.", source: 0 },
      { title: "Unterstützte Maßnahmen zur Beseitigung von Schäden abgerechnet", detail: "Offen sind Abrechnungen, die Zuschüsse einzelnen behobenen Schäden zuordnen." },
      { title: "Weitere geförderte Aufgaben des Wassermanagements und ihre Durchführung belegt", detail: "Es fehlen Tätigkeitsnachweise zu den weiteren unterstützten Verbandsaufgaben." }
    ]
  }],
  "MV26-11-036": [{
    date: "2026-12-16",
    reviewed: "2026-12-16",
    type: "Quellenprüfung",
    text: "Bauernverband und Wasserversorgung haben eine Kooperationsvereinbarung zum Trinkwasserschutz dokumentiert. Die Wasserstrategie führt Maßnahmen gegen Stoffeinträge auf.",
    sourceTitle: "Kooperationsvereinbarung ebnet Weg für mehr Trinkwasserschutz in Mecklenburg-Vorpommern – bauernverband-mv.de",
    url: "https://www.bauernverband-mv.de/kooperationsvereinbarung-ebnet-weg-fuer-mehr-trinkwasserschutz-in-mecklenburg-vorpommern/",
    evidence: "Bauernverband und Wasserversorgung haben eine Kooperationsvereinbarung zum Trinkwasserschutz dokumentiert. Die Wasserstrategie führt Maßnahmen gegen Stoffeinträge auf.",
    status: "partial",
    reason: "Bauernverband und Wasserversorgung haben eine Kooperationsvereinbarung zum Trinkwasserschutz dokumentiert. Die Wasserstrategie führt Maßnahmen gegen Stoffeinträge auf.",
    open: "Praxisberichte mit beteiligten Betrieben und Flächen, ergriffenen Maßnahmen sowie danach erhobenen Messwerten.",
    relatedSources: [
      ["Land MV · Maßnahmenkatalog Wasserstrategie", "https://www.regierung-mv.de/static/Regierungsportal/Ministerium%20f%C3%BCr%20Landwirtschaft%20und%20Umwelt/Inhalte/Wasserstrategie_MV_Massnahmenkatalog.pdf#page=23"]
    ]
  }],
  "MV26-11-039": [{
    date: "2026-12-16",
    reviewed: "2026-12-16",
    type: "Quellenprüfung",
    text: "Wasserstrategie samt Maßnahmenkatalog, Trinkwasserversorgungskonzeption und Landeswasser- und Küstenschutzgesetz liegen vor.",
    sourceTitle: "Land MV · Wasserstrategie und Maßnahmenkatalog, März 2026",
    url: "https://www.regierung-mv.de/serviceassistent/_php/download.php?datei_id=1687322#page=1",
    evidence: "Wasserstrategie samt Maßnahmenkatalog, Trinkwasserversorgungskonzeption und Landeswasser- und Küstenschutzgesetz liegen vor.",
    status: "partial",
    reason: "Wasserstrategie samt Maßnahmenkatalog, Trinkwasserversorgungskonzeption und Landeswasser- und Küstenschutzgesetz liegen vor.",
    open: "Aktuelle Fortschrittsberichte zu beiden Konzepten und auf das neue Gesetz gestützte Vollzugsentscheidungen.",
    relatedSources: [
      ["Wasser - Regierungsportal M-V", "https://www.regierung-mv.de/Landesregierung/lm/Umwelt/Wasser/?id=29468&processor=veroeff"],
      ["Landeswasser- und Küstenschutzgesetz MV", "https://www.umwelt-online.de/regelwerk/wasser/laender/mv/lwg26.htm"]
    ],
    checklist: [
      { title: "Wasserstrategie, Trinkwasserkonzeption und Rechtsgrundlage verfügbar", detail: "Beide Planungsinstrumente und das Landeswasser- und Küstenschutzgesetz liegen vor.", source: 0 },
      { title: "Fortschritt bei der Umsetzung beider Planungsinstrumente veröffentlicht", detail: "Offen sind veröffentlichte Fortschrittsberichte zum Vollzug der beiden Konzepte." },
      { title: "Anwendung des Landesgesetzes durch konkrete Entscheidungen oder Berichte belegt", detail: "Benötigt werden Entscheidungen oder Vollzugsberichte, die auf dem neuen Gesetz beruhen." }
    ]
  }],
  "MV26-11-052": [{
    date: "2026-12-16",
    reviewed: "2026-12-16",
    type: "Quellenprüfung",
    text: "MV hat die Bundesratsinitiative für eine Gemeinschaftsaufgabe mitgetragen. Im Haushalt ist außerdem Vorsorge für eine Landesbeteiligung an einem GAK-Sonderrahmenplan getroffen.",
    sourceTitle: "DIP · Bundesratsinitiative 533/26 zur Gemeinschaftsaufgabe",
    url: "https://dip.bundestag.de/vorgang/entschlie%C3%9Fung-des-bundesrates-klimaanpassung-und-naturschutz-als-gemeinschaftsaufgabe-verankern/339093?ctx=d&pos=139&rows=25&start=125",
    evidence: "MV hat die Bundesratsinitiative für eine Gemeinschaftsaufgabe mitgetragen. Im Haushalt ist außerdem Vorsorge für eine Landesbeteiligung an einem GAK-Sonderrahmenplan getroffen.",
    status: "active",
    reason: "MV hat die Bundesratsinitiative für eine Gemeinschaftsaufgabe mitgetragen. Im Haushalt ist außerdem Vorsorge für eine Landesbeteiligung an einem GAK-Sonderrahmenplan getroffen.",
    open: "Ein veröffentlichter Vorstoß des Landes, der genau den Sonderrahmenplan gegenüber dem Bund als Alternative verlangt, oder ein entsprechend dokumentierter Verhandlungsbeitrag.",
    relatedSources: [
      ["Haushaltsplan M-V 2026/2027", "https://land-mv.de/sites/default/files/2026-09/Haushaltsplan%202026%202027.pdf#page=62"],
      ["Landtag · Drucksache 8/5199, Begründung zur Kofinanzierung", "https://www.dokumentation.landtag-mv.de/parldok/dokument/66115/haushaltsbegleitgesetz_2026_2027.pdf#page=42"]
    ]
  }],
  "MV26-11-053": [{
    date: "2026-12-16",
    reviewed: "2026-12-16",
    type: "Quellenprüfung",
    text: "Das Haushaltsbegleitgesetz 2026/27 öffnet das Sondervermögen für die Kofinanzierung eines GAK-Sonderrahmenplans zu Klimaanpassung und Naturschutz.",
    sourceTitle: "Haushaltsplan M-V 2026/2027",
    url: "https://land-mv.de/sites/default/files/2026-09/Haushaltsplan%202026%202027.pdf#page=62",
    evidence: "Das Haushaltsbegleitgesetz 2026/27 öffnet das Sondervermögen für die Kofinanzierung eines GAK-Sonderrahmenplans zu Klimaanpassung und Naturschutz.",
    status: "partial",
    reason: "Das Haushaltsbegleitgesetz 2026/27 öffnet das Sondervermögen für die Kofinanzierung eines GAK-Sonderrahmenplans zu Klimaanpassung und Naturschutz.",
    open: "Ein betragsmäßig bezifferter Ansatz und Nachweis darüber, welche Landesmittel für die gemeinsame Finanzierung bereitgestellt wurden.",
    relatedSources: [
      ["Landtag · Drucksache 8/5199, Begründung zur Kofinanzierung", "https://www.dokumentation.landtag-mv.de/parldok/dokument/66115/haushaltsbegleitgesetz_2026_2027.pdf#page=42"]
    ],
    checklist: [
      { title: "Gesetzliche Grundlage zur Kofinanzierung aus Landesmitteln vorhanden", detail: "Das Haushaltsbegleitgesetz 2026/27 lässt die Kofinanzierung aus dem Sondervermögen zu.", source: 0 },
      { title: "Bewilligte Landesmittel für die gemeinsame Finanzierung beziffert", detail: "Ein konkreter Bewilligungsbetrag für die gemeinsame Finanzierung ist zu belegen." },
      { title: "Tatsächliche Bereitstellung der Mittel belegt", detail: "Es fehlt ein Nachweis über die tatsächliche Bereitstellung der vorgesehenen Mittel." }
    ]
  }],
  "MV26-11-055": [{
    date: "2026-12-16",
    reviewed: "2026-12-16",
    type: "Quellenprüfung",
    text: "Die Landesunterlagen benennen die Anpassung von Ökowertpapieren an EU-Vorgaben als Arbeitsfeld. MoorFutures und der europäische Zertifizierungsrahmen bilden zwei unterschiedliche Ausgangspunkte.",
    sourceTitle: "Landtag · Drs. 8/6278 zu Ökowertpapieren",
    url: "https://www.dokumentation.landtag-mv.de/parldok/dokument/70347#page=56",
    evidence: "Die Landesunterlagen benennen die Anpassung von Ökowertpapieren an EU-Vorgaben als Arbeitsfeld. MoorFutures und der europäische Zertifizierungsrahmen bilden zwei unterschiedliche Ausgangspunkte.",
    status: "active",
    reason: "Die Landesunterlagen benennen die Anpassung von Ökowertpapieren an EU-Vorgaben als Arbeitsfeld. MoorFutures und der europäische Zertifizierungsrahmen bilden zwei unterschiedliche Ausgangspunkte.",
    open: "Das Landesprüfergebnis zu geeigneten Flächen, Bilanzierung, rechtlichen Voraussetzungen und Zugang zum Handel, einschließlich Waldflächen.",
    relatedSources: [
      ["Certification schemes - Climate Action - European Commission", "https://climate.ec.europa.eu/areas-action/carbon-removals-and-carbon-farming/certification-schemes_en"],
      ["MoorFutures - Klimaschutz trifft Biodiversität", "https://www.moorfutures.de/"]
    ]
  }],
  "MV26-11-058": [{
    date: "2026-12-16",
    reviewed: "2026-12-16",
    type: "Quellenprüfung",
    text: "Die Landesenergie- und Klimaschutzagentur bietet kommunale Beratung, auch zu Klimaschutzmanagement und Finanzierung. Das Gesetz regelt kommunale Klimaschutzkonzepte.",
    sourceTitle: "Kommunalberatung - LEKA-MV",
    url: "https://www.leka-mv.de/kommunalberatung/",
    evidence: "Die Landesenergie- und Klimaschutzagentur bietet kommunale Beratung, auch zu Klimaschutzmanagement und Finanzierung. Das Gesetz regelt kommunale Klimaschutzkonzepte.",
    status: "partial",
    reason: "Die Landesenergie- und Klimaschutzagentur bietet kommunale Beratung, auch zu Klimaschutzmanagement und Finanzierung. Das Gesetz regelt kommunale Klimaschutzkonzepte.",
    open: "Konkrete Beratungs- oder Förderfälle mit Gemeinde und konkretem Nutzen für die Erarbeitung der veröffentlichten Konzepte.",
    relatedSources: [
      ["Klimaverträglichkeitsgesetz MV", "https://www.umwelt-online.de/regelwerk/energie/laender/mv/kivg.htm"]
    ]
  }],
  "MV26-11-061": [{
    date: "2026-12-16",
    reviewed: "2026-12-16",
    type: "Quellenprüfung",
    text: "Das Land arbeitet im bestehenden Rahmen des Ostseeschutzes. Die Wasserstrategie führt Minderungsmaßnahmen auf, das Umweltbundesamt dokumentiert Nährstoffeinträge.",
    sourceTitle: "Regierung MV · Meeresumweltschutz",
    url: "https://www.land-mv.de/seite/meeresumweltschutz",
    evidence: "Das Land arbeitet im bestehenden Rahmen des Ostseeschutzes. Die Wasserstrategie führt Minderungsmaßnahmen auf, das Umweltbundesamt dokumentiert Nährstoffeinträge.",
    status: "partial",
    reason: "Das Land arbeitet im bestehenden Rahmen des Ostseeschutzes. Die Wasserstrategie führt Minderungsmaßnahmen auf, das Umweltbundesamt dokumentiert Nährstoffeinträge.",
    open: "Ein datierter Landesvorschlag oder Verhandlungsbeitrag für eine gemeinsame Strategie, der Nährstoff- und Schadstoffeinträge konkret adressiert.",
    relatedSources: [
      ["Land MV · Maßnahmenkatalog Wasserstrategie", "https://www.regierung-mv.de/static/Regierungsportal/Ministerium%20f%C3%BCr%20Landwirtschaft%20und%20Umwelt/Inhalte/Wasserstrategie_MV_Massnahmenkatalog.pdf#page=6"],
      ["Nährstoffeinträge über Flüsse und Direkteinleiter in die Ostsee  Umweltbundesamt", "https://www.umweltbundesamt.de/daten/umweltzustand-trends/wasser/ostsee/naehrstoffeintraege-ueber-fluesse-direkteinleiter"]
    ]
  }],
  "MV26-11-063": [{
    date: "2026-12-16",
    reviewed: "2026-12-16",
    type: "Quellenprüfung",
    text: "Das Land hat das Thema auf der Umweltministerkonferenz eingebracht. Die Länder drängen auf Einrichtung und Ausstattung des Bundeskompetenzzentrums, der Bund dokumentiert sein Pilotprogramm.",
    sourceTitle: "Land MV · Position auf der Umweltministerkonferenz",
    url: "https://www.regierung-mv.de/Aktuell/?id=219976&processor=processor.sa.pressemitteilung",
    evidence: "Das Land hat das Thema auf der Umweltministerkonferenz eingebracht. Die Länder drängen auf Einrichtung und Ausstattung des Bundeskompetenzzentrums, der Bund dokumentiert sein Pilotprogramm.",
    status: "partial",
    reason: "Das Land hat das Thema auf der Umweltministerkonferenz eingebracht. Die Länder drängen auf Einrichtung und Ausstattung des Bundeskompetenzzentrums, der Bund dokumentiert sein Pilotprogramm.",
    open: "Eine eindeutig MV zuordenbare Forderung nach dauerhafter, ausreichender Finanzierung der Bergung als Bundesaufgabe. Ausstattung und Ergebnisse des Bundes werden separat geprüft.",
    relatedSources: [
      ["Umweltministerkonferenz · Protokoll zum Bundeskompetenzzentrum", "https://www.umweltministerkonferenz.de/media/ack_protokoll.pdf#page=67"],
      ["Bundestag · Auskunft zum Pilotprogramm, Drs. 21/9115", "https://dserver.bundestag.de/btd/21/091/2109115.pdf#page=2"]
    ]
  }],
  "MV26-11-071": [{
    date: "2026-12-16",
    reviewed: "2026-12-16",
    type: "Quellenprüfung",
    text: "Der Planfeststellungsbeschluss Darßer Ort dokumentiert eine Einzelfallprüfung zu Sandentnahme, Bedarf, Eingriff und Schutzgebieten.",
    sourceTitle: "Bergamt Stralsund · Planfeststellung Darßer Ort, S. 176",
    url: "https://www.uvp-verbund.de/documents-ige-ng/igc_mv/5F280079-4257-4B27-9757-B6508EA2E6F6/PFB%20Dar%C3%9Fer%20Ort.pdf#page=176",
    evidence: "Der Planfeststellungsbeschluss Darßer Ort dokumentiert eine Einzelfallprüfung zu Sandentnahme, Bedarf, Eingriff und Schutzgebieten.",
    status: "partial",
    reason: "Der Planfeststellungsbeschluss Darßer Ort dokumentiert eine Einzelfallprüfung zu Sandentnahme, Bedarf, Eingriff und Schutzgebieten.",
    open: "Veröffentlichte Einzelfallprüfungen zur Ablagerung und weitere Fälle mit direkter Betroffenheit von Meeresschutzgebieten.",
    relatedSources: [
      ["Handlungsfeld – Küstenschutz", "https://land-mv.de/sites/default/files/2026-10/Klimaanpassungstrategie_MV_26_0.pdf#page=107"]
    ]
  }],
  "MV26-11-072": [{
    date: "2026-12-16",
    reviewed: "2026-12-16",
    type: "Quellenprüfung",
    text: "Land und Projektträger dokumentieren das geförderte MV-Vorhaben zur Wiederherstellung von Seegraswiesen.",
    sourceTitle: "MV SEAGRASS for Climate (MVs4C)  Regierung MV",
    url: "https://land-mv.de/seite/mv-seagrass-climate",
    evidence: "Land und Projektträger dokumentieren das geförderte MV-Vorhaben zur Wiederherstellung von Seegraswiesen.",
    status: "partial",
    reason: "Land und Projektträger dokumentieren das geförderte MV-Vorhaben zur Wiederherstellung von Seegraswiesen.",
    open: "Nachweise über Flächen und Entwicklung der Bestände sowie ein eigenständiges, belegtes Wiederherstellungsvorhaben für Steinriffe in MV.",
    relatedSources: [
      ["MV Seagrass for climate  Zukunft – Umwelt – Gesellschaft (ZUG)", "https://www.z-u-g.org/ank-meere-und-kuesten/foerderaufruf/projekte/mv-seagrass-for-climate/"]
    ],
    checklist: [
      { title: "Gefördertes Vorhaben zur Seegraswiederherstellung in MV dokumentiert", detail: "Die Projektseite des Förderträgers dokumentiert die Unterstützung für MV Seagrass for Climate.", source: 1 },
      { title: "Wiederhergestellte Seegrasflächen und Bestandsentwicklung belegt", detail: "Projektberichte müssen die wiederhergestellte Fläche und die Entwicklung der Bestände belegen." },
      { title: "Wiederherstellung von Steinriffen in MV anhand von Projekt- und Flächendaten belegt", detail: "Für Steinriffe fehlen entsprechende Förder-, Projekt- und Flächennachweise aus MV." }
    ]
  }],
  "MV26-11-074": [{
    date: "2026-12-16",
    reviewed: "2026-12-16",
    type: "Quellenprüfung",
    text: "Das Land und das StALU dokumentieren das Hochwasserschutzprojekt Boizenburg. Für den Küstenschutz meldet das Land eine Sandaufspülung auf Usedom.",
    sourceTitle: "Land MV · Hochwasserschutz Boizenburg",
    url: "https://www.regierung-mv.de/Landesregierung/lm/Aktuell/?id=222372&processor=processor.sa.pressemitteilung",
    evidence: "Das Land und das StALU dokumentieren das Hochwasserschutzprojekt Boizenburg. Für den Küstenschutz meldet das Land eine Sandaufspülung auf Usedom.",
    status: "partial",
    reason: "Das Land und das StALU dokumentieren das Hochwasserschutzprojekt Boizenburg. Für den Küstenschutz meldet das Land eine Sandaufspülung auf Usedom.",
    open: "Eine projektbezogene Übersicht der weiter finanzierten Küstenschutzbauten und Abnahmen mit nachvollziehbarer Schutzwirkung für beide Bereiche.",
    relatedSources: [
      ["Projekt Hochwasserschutz Boizenburg", "https://www.stalu-mv.de/wm/Themen/Wasser-und-Boden/Projekt-Hochwasserschutz-Boizenburg/"],
      ["Regierung MV · Sandaufspülung auf Usedom", "https://land-mv.de/aktuelles/presse/pressemitteilung/20000-kubikmeter-sand-fuer-die-kueste-auf-usedom"]
    ]
  }],
  "MV26-11-076": [{
    date: "2026-12-16",
    reviewed: "2026-12-16",
    type: "Quellenprüfung",
    text: "Der Bund erläutert die Zusammenarbeit im Havariekommando. Land und Landkreis dokumentieren eine Küstenübung und die Indienststellung zusätzlicher Einsatzkapazität.",
    sourceTitle: "BMUKN: Was ist das Havariekommando?  Frage",
    url: "https://www.bundesumweltministerium.de/faq/was-ist-das-havariekommando",
    evidence: "Der Bund erläutert die Zusammenarbeit im Havariekommando. Land und Landkreis dokumentieren eine Küstenübung und die Indienststellung zusätzlicher Einsatzkapazität.",
    status: "partial",
    reason: "Der Bund erläutert die Zusammenarbeit im Havariekommando. Land und Landkreis dokumentieren eine Küstenübung und die Indienststellung zusätzlicher Einsatzkapazität.",
    open: "Aktualisierte Gefährdungsanalysen und abgestimmte Einsatzpläne, aus denen der Ausbau der Vorsorge im Prüfzeitraum konkret hervorgeht.",
    relatedSources: [
      ["Land MV · Küstenübung 2026", "https://www.regierung-mv.de/Landesregierung/lm/Aktuell/?id=223414&processor=processor.sa.pressemitteilung"],
      ["Neues Mehrzweck- und Ölbekämpfungsschiff »LÜTT MATTEN« in Sassnitz getauft - maritime Sicherheit vor Rügen gestärkt / LK Vorpommern-Rügen Web", "https://www.lk-vr.de/Willkommen/Aktuelles/Neues-Mehrzweck-und-%C3%96lbek%C3%A4mpfungsschiff-L%C3%9CTT-MATTEN-in-Sassnitz-getauft-maritime-Sicherheit-vor-R%C3%BCgen-gest%C3%A4rkt.php?FID=3034.45351.1&ModID=255"]
    ]
  }],
  "MV26-11-078": [{
    date: "2026-12-16",
    reviewed: "2026-12-16",
    type: "Quellenprüfung",
    text: "Ein Sprecher des Umweltministeriums bestätigte am 1. Dezember gegenüber dpa, dass das Land eine zügige Verlegung anstrebt und darüber intensive Gespräche mit dem Bund führt.",
    sourceTitle: "dpa beim Landtag · Verlegung der Eventin",
    url: "https://www.landtag-mv.de/dpa-ticker/dpa-mitteilung?cHash=9637b086c508515abcaadf6a72c56460&tx_w3dpa_dpalist%5Baction%5D=detail&tx_w3dpa_dpalist%5Bcontroller%5D=Dpa&tx_w3dpa_dpalist%5Buid%5D=8626",
    evidence: "Ein Sprecher des Umweltministeriums bestätigte am 1. Dezember gegenüber dpa, dass das Land eine zügige Verlegung anstrebt und darüber intensive Gespräche mit dem Bund führt.",
    status: "done",
    reason: "Ein Sprecher des Umweltministeriums bestätigte am 1. Dezember gegenüber dpa, dass das Land eine zügige Verlegung anstrebt und darüber intensive Gespräche mit dem Bund führt.",
    open: "Ort und Zeitpunkt einer tatsächlichen Verlegung sind separat nachzuverfolgen. Für die Zusage zählen die Gespräche und das Drängen des Landes.",
    relatedSources: [
      ["Nacionale · Bericht über Gespräche mit dem Bund", "https://www.nacionale.com/de/articles/wann-kommt-oeltanker-eventin-weg-ruegen-schattenflotte-verlegung-zoll-eugh"]
    ]
  }],
  "MV26-11-082": [{
    date: "2026-12-16",
    reviewed: "2026-12-16",
    type: "Quellenprüfung",
    text: "Die Landesregierung dokumentiert den polnischen Behördenkontakt zur Lagerstätte Wolin-Ost und Schritte der grenzüberschreitenden Umweltprüfung.",
    sourceTitle: "Landtag · Drs. 9/65, Kontakt mit Polen",
    url: "https://www.dokumentation.landtag-mv.de/parldok/dokument/72387#page=2",
    evidence: "Die Landesregierung dokumentiert den polnischen Behördenkontakt zur Lagerstätte Wolin-Ost und Schritte der grenzüberschreitenden Umweltprüfung.",
    status: "partial",
    reason: "Die Landesregierung dokumentiert den polnischen Behördenkontakt zur Lagerstätte Wolin-Ost und Schritte der grenzüberschreitenden Umweltprüfung.",
    open: "Weitere datierte Kontakte und ein Nachweis, ob und wie auch CO₂-Speicherung Gegenstand der Gespräche mit Polen war.",
    relatedSources: [
      ["Landtag · Drs. 9/65, Umweltprüfungsverfahren", "https://www.dokumentation.landtag-mv.de/parldok/dokument/72387#page=3"]
    ],
    checklist: [
      { title: "Offizieller Austausch mit Polen zum Vorhaben Wolin-Ost dokumentiert", detail: "Die Landtagsantwort dokumentiert den Behördenkontakt zum Vorhaben Wolin-Ost.", source: 0 },
      { title: "Weitere Gespräche zu Öl und Gas mit Gegenstand und Ergebnis nachgewiesen", detail: "Für den weiteren Austausch fehlen datierte Gesprächsunterlagen zu Öl und Gas." },
      { title: "Landesbeitrag zum Austausch über CO₂-Speicherung belegt", detail: "Offen ist, ob das Land auch die CO₂-Speicherung in Gesprächen mit Polen angesprochen hat." }
    ]
  }]
};
