# Regierungsmonitor – Engineering-Manifest

## Präambel

Der Regierungsmonitor begleitet politische Vorhaben in den Bundesländern. Die Länderübersicht verlinkt die erfassten Wahlperioden. Das erste Vertragsregister erfasst Zusagen aus dem Koalitionsvertrag Mecklenburg-Vorpommerns 2026–2031. Die öffentliche Ansicht erklärt die Zusagen und macht Entwicklungen mit Belegen nachvollziehbar. Der Redaktionsablauf richtet sich an Schülerinnen und Schüler ab Klasse 10 und ihre Lehrkräfte.

## Geltung und Arbeitsweise

Dieses Manifest ergänzt das Organisationsmanifest von Ziselin. Die App verantwortet ihr Vorhabenmodell, die Statuseinstufung und den Redaktionsablauf.

- Vorhaben enthalten eine Vertragsfundstelle und ein konkretes Prüfkriterium. Veröffentlichte Entwicklungen enthalten Ereignisdatum, Quelle und Angabe zur belegten Aussage. Eine Statusänderung enthält eine Begründung.
- Der Hub unter `/regierungsmonitor/` verwaltet Wahljahre, Länderansichten und den Wahlkalender in `laender.js`. Ältere MV-Direktlinks behalten beim Wechsel nach `/regierungsmonitor/mv26/` ihre Filter und Anker. Grenzen der Übersichtskarte stammen aus den Natural-Earth-Daten des Repositories.
- Der Wahl-Countdown zählt Berliner Kalendertage. Solange ein Termin offen ist, kennzeichnet die Übersicht den Sonntag nahe dem fünften Jahrestag der letzten Wahl als Richtdatum. Bei einer offiziellen Festlegung wird er durch den Wahltag ersetzt.
- Die Länderansicht Sachsen-Anhalt unterscheidet Wahlprogramm, Regierungszusagen nach Amtsantritt und deren belegte Umsetzung. Die Vorschau verlinkt das Wahlprogramm und die angekündigte Regierungserklärung.
- Pressebeiträge in `pressestimmen.js` brauchen einen konkreten Bezug zum Vorhaben, ein belegtes Veröffentlichungsdatum und einen Direktlink. Die Detailkarte zeigt Beitragstyp, Herausgeber und eine kurze Einordnung. Die Presseliste fließt nicht automatisch in die Umsetzungsbewertung ein.
- Der Dokumentviewer öffnet die feste PDF-Fassung des Koalitionsvertrags an der verlinkten Seite. Bei konkreten Vorhaben markiert er eindeutig zugeordnete Passagen. Bei paraphrasierten Registertexten steht der abgeglichene Originalwortlaut in `vertragswortlaut.json`. Nach Änderungen an Wortlaut, Seiten oder PDF werden die Markierungen mit `python regierungsmonitor/erstelle-vertragsfundstellen.py` (mit installiertem `pdfplumber`) neu erzeugt und mit dem Datencheck geprüft.
- Der Kernbestand umfasst Umsetzungs- und Zielwertzusagen (U/Z) mit hoher oder sehr hoher Messbarkeit (M3–M4). Dauerzusagen, Prüfaufträge, Initiativen, Entwicklungsabsichten und Leitbilder bleiben nach Kapiteln auffindbar und werden separat gezählt. Leitbilder erhalten keinen Umsetzungsstatus.
- Detailansichten trennen Vertragszusage, redaktionelle Erklärung, Messbarkeit und tatsächlich belegten Stand. Prüfaufträge und Dauerzusagen erhalten typspezifische Statusbezeichnungen. Mehrere Meilensteine können unter derselben Zusage beschrieben werden; bei Initiativen sind Handeln des Landes und Entscheidungen Dritter getrennt zu dokumentieren.
- Das Statusraster bildet den Kernbestand ab. Jede Kachel entspricht einer Zusage. Der Segmentbalken zeigt im Kapitelvergleich und im geöffneten Kapitel je Zusagetyp die Zahl der Einträge, der geprüften Einträge und, soweit das Prüfkriterium eine solche Zählung zulässt, der belegten Erfüllungen. Im geöffneten Kapitel beziehen sich die Anteile auf alle Einträge des Kapitels. Bei Dauerzusagen gilt der geprüfte Zeitraum. Entwicklungsabsichten und Leitbilder erhalten keine Erfüllungsquote.
- Freigegebene Prüfungen liegen in `umsetzungsstand.js` nach Ziel-ID und in Reihenfolge der Freigabe. Prüfdatum und Ereignisdatum werden getrennt gespeichert. Die öffentliche Einstufung und ihre Zähler stammen aus diesen Prüfungen. Lokal freigegebene Pilotbelege erscheinen in der lokalen Vorschau.
- Die Auswahl „Initiativen in der Wahlperiode“ steht in `initiativen.js`. Ein Eintrag braucht einen belegten landespolitischen Bezug, etwa eine Vorlage im Landtag, ein konkretes Anliegen an die Landespolitik, einen Antrag des Landes im Bundesrat oder eine Entscheidung über ein landesweites Programm. Bei kommunalen Projekten zählt ein eigenständiger landespolitischer Vorgang. Eine Genehmigung oder die Prüfung einer Förderung genügt dafür allein nicht.
- Die Karten benennen die Beteiligten in ihrer belegten Rolle und dokumentieren Verfahrensstand, Belegdatum und Ergebnis. Erfolg bemisst sich am dokumentierten Anliegen. Einträge können mehrere Themen oder Ursprünge haben. Sie fließen nicht in die Zähler oder Prüfungen des Vertragsregisters ein. Bei einem belegten Zusammenhang kann die Karte auf eine Vertragszusage verweisen.
- Die Initiativenliste gruppiert nach dem Monat des belegten Stands und lässt sich nach Thema, Ursprung und Ergebnis filtern. Die Ursprungsbalken zählen eine Initiative bei jedem zugeordneten Ursprung. Balken und Ergebniszähler berücksichtigen die Suche und die jeweils anderen Filter. Die ID einer Initiative ist Bestandteil ihres Direktlinks und bleibt bei späteren Aktualisierungen erhalten.
- `zielregister.js` enthält den normalisierten Stand des Zielregisters V2. Der lokale Import erfolgt mit `node import-zielregister.mjs <Zielregister.md>`. Redaktionelle Texte und Präzisierungen liegen kapitelweise in `erklaertexte-*.js`. Die V2-IDs sind Adressen und Referenzschlüssel; frühere Pilotlinks bleiben als Aliase nutzbar. Lokale Pilotbelege bleiben in der Chronik erhalten und werden nach den V2-Kriterien neu beurteilt.
- Der Timer nutzt den 20. Oktober 2031 als Richtdatum. Bei einer amtlich angesetzten konstituierenden Sitzung wird das Ziel mit Datum, Zeitzone und Beleg aktualisiert.
- Im Pilot werden Rollen, Entwürfe und Freigaben im Browser erprobt. Für den Livebetrieb gehören Identität, auf Projekt und Thema beschränkte Rechte sowie Entwürfe in den geschützten Cloudflare-Bereich. Veröffentlichte Daten gelangen nach Freigabe über GitHub zur öffentlichen App. Die Browser-Rollenauswahl ist ausschließlich für den lokalen Pilot vorgesehen.

## Prüfanleitung für Statusaktualisierungen

1. **Zusage und Maßstab lesen.** Vertragsfundstelle und veröffentlichtes Prüfkriterium zur Ziel-ID öffnen. Bei Zahlen auf Zielgruppe, Zeitraum und Vergleichsgröße achten. Änderungen an Erklärtext oder Prüfkriterium separat begründen und mit dem Vertrag abgleichen.
2. **Belege nachvollziehbar machen.** Amtliche Beschlüsse, Drucksachen, Haushaltsunterlagen, Statistiken und Berichte bevorzugen. Direkt auf das Dokument oder die Datentabelle verlinken und möglichst Seite, Abschnitt, Nummer oder Tabellenzeile nennen. Ereignisdatum und Prüfdatum getrennt erfassen. Bei „Kein Schritt belegt“ die geprüften Fundstellen und den Stand der Suche dokumentieren.
3. **Den Status am Kriterium begründen.** „In Arbeit“ setzt einen belegten konkreten Schritt voraus. „Teilweise erfüllt“ verlangt einen nachweislich erfüllten Teil des Kriteriums. „Umgesetzt“ setzt die vollständige Erfüllung voraus. Für „Aufgegeben oder zurückgenommen“ braucht es einen ausdrücklichen Beleg. Bei offenen Vorhaben in einfachen Sätzen benennen, welcher konkrete Nachweis noch fehlt. Bei Initiativen den belegten Schritt des Landes und die Entscheidung Dritter getrennt erfassen. Bei Dauerzusagen den geprüften Zeitraum nennen.
4. **Prüfung ergänzen und vor Veröffentlichung gegenlesen.** Neue Prüfungen zur Ziel-ID in `umsetzungsstand.js` anhängen. Im Pull Request für jede Statusänderung bisherigen und neuen Status, entscheidende Fundstelle und offenen Nachweis kurz aufführen. Beim Gegenlesen zuerst Heraufstufungen auf „umgesetzt“ und Herabstufungen prüfen. Den Datencheck mit Node.js 24 aus dem Repository-Stamm ausführen. Er prüft Register, Bewertungen und Aufbau der Quellenlinks. Erreichbarkeit und Aussagekraft der Fundstellen werden redaktionell geprüft.

```sh
node regierungsmonitor/pruefe-daten.mjs
```

### Referenzkarten

Die Beispiele beziehen sich auf die dokumentierten Prüfungen vom 11. Dezember 2026. Die verlinkten Karten können spätere Prüfungen enthalten.

| Karte | Was sich daran prüfen lässt |
| --- | --- |
| [Betreuungsschlüssel in der Krippe auf 1:5 verbessern](https://ziselin.com/regierungsmonitor/#vorhaben/MV26-02-002) | Das verkündete Gesetz trägt „In Arbeit“. Für die Erfüllung braucht es Nachweise über die tatsächliche Anwendung und die Nutzung von Ausnahmen. |
| [Ein Helmholtz-Institut für Hochenergiedichteforschung aufbauen](https://ziselin.com/regierungsmonitor/#vorhaben/MV26-04-047) | Gründung und Finanzierung erfüllen einen abgrenzbaren Teil. Personal, Infrastruktur und Forschungsarbeit müssen dem neuen Institut zugeordnet sein. |
| [Alle nichtschwimmenden Kinder sollen in der Grundschule schwimmen lernen](https://ziselin.com/regierungsmonitor/#vorhaben/MV26-03-065) | Die Statistik der Teilnehmenden belegt die Durchführung. Für den Zielwert müssen dieselben Kinder vom Schulbeginn bis zum Ende der Grundschule betrachtet werden, einschließlich der Kinder ohne Abschlussnachweis. |
| [Das Kulturportal erneuern](https://ziselin.com/regierungsmonitor/#vorhaben/MV26-15-043-B) | Meldungen auf dem bestehenden Portal belegen dessen Betrieb. Für die Erneuerung zählt die öffentlich nutzbare neue Fassung mit den vorgesehenen Funktionen. |
| [Prioritäre Bundesverkehrsprojekte im Verantwortungsbereich des Landes umsetzen](https://ziselin.com/regierungsmonitor/#vorhaben/MV26-09-046-B) | Berichte belegen Landesaufgaben in einzelnen Projekten. Für den Gesamtstand sind erledigte Landesaufgaben und ausstehende Freigaben oder Finanzierungsentscheidungen des Bundes je Projekt auszuweisen. |
| [In den Zwischenjahren regionale Wirtschaftstage mit einem Partnerland ausrichten](https://ziselin.com/regierungsmonitor/#vorhaben/MV26-19-043) | Haushalt und früherer Durchführungsbericht belegen Vorbereitung und Erfahrung. Für jedes zugesagte Zwischenjahr ist ein eigener Durchführungsnachweis nötig. |
