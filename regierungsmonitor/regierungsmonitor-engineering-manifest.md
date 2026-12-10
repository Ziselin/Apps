# Regierungsmonitor – Engineering-Manifest

## Präambel

Der Regierungsmonitor begleitet politische Vorhaben einer Regierung. Das Vertragsregister erfasst Zusagen aus dem Koalitionsvertrag Mecklenburg-Vorpommerns 2026–2031. Die öffentliche Ansicht erklärt die Zusagen und macht Entwicklungen mit Belegen nachvollziehbar. Der Redaktionsablauf richtet sich an Schülerinnen und Schüler ab Klasse 10 und ihre Lehrkräfte.

## Geltung und Arbeitsweise

Dieses Manifest ergänzt das Organisationsmanifest von Ziselin. Die App verantwortet ihr Vorhabenmodell, die Statuseinstufung und den Redaktionsablauf.

- Vorhaben enthalten eine Vertragsfundstelle und ein konkretes Prüfkriterium. Veröffentlichte Entwicklungen enthalten Ereignisdatum, Quelle und Angabe zur belegten Aussage. Eine Statusänderung enthält eine Begründung.
- Der Kernbestand umfasst Umsetzungs- und Zielwertzusagen (U/Z) mit hoher oder sehr hoher Messbarkeit (M3–M4). Dauerzusagen, Prüfaufträge, Initiativen, Entwicklungsabsichten und Leitbilder bleiben nach Kapiteln auffindbar und werden separat gezählt. Leitbilder erhalten keinen Umsetzungsstatus.
- Detailansichten trennen Vertragszusage, redaktionelle Erklärung, Messbarkeit und tatsächlich belegten Stand. Prüfaufträge und Dauerzusagen erhalten typspezifische Statusbezeichnungen. Mehrere Meilensteine können unter derselben Zusage beschrieben werden; bei Initiativen sind Handeln des Landes und Entscheidungen Dritter getrennt zu dokumentieren.
- Das Statusraster bildet den Kernbestand ab. Jede Kachel entspricht einer Zusage. Der Segmentbalken zeigt im Kapitelvergleich und im geöffneten Kapitel je Zusagetyp die Zahl der Einträge, der geprüften Einträge und, soweit das Prüfkriterium eine solche Zählung zulässt, der belegten Erfüllungen. Im geöffneten Kapitel beziehen sich die Anteile auf alle Einträge des Kapitels. Bei Dauerzusagen gilt der geprüfte Zeitraum. Entwicklungsabsichten und Leitbilder erhalten keine Erfüllungsquote.
- Freigegebene Prüfungen liegen in `umsetzungsstand.js` nach Ziel-ID und in Reihenfolge der Freigabe. Prüfdatum und Ereignisdatum werden getrennt gespeichert. Die öffentliche Einstufung und ihre Zähler stammen aus diesen Prüfungen. Lokal freigegebene Pilotbelege erscheinen in der lokalen Vorschau.
- `zielregister.js` enthält den normalisierten Stand des Zielregisters V2. Der lokale Import erfolgt mit `node import-zielregister.mjs <Zielregister.md>`. Redaktionelle Texte und Präzisierungen liegen kapitelweise in `erklaertexte-*.js`. Die V2-IDs sind Adressen und Referenzschlüssel; frühere Pilotlinks bleiben als Aliase nutzbar. Lokale Pilotbelege bleiben in der Chronik erhalten und werden nach den V2-Kriterien neu beurteilt.
- Der Timer nutzt den 20. Oktober 2031 als Richtdatum. Bei einer amtlich angesetzten konstituierenden Sitzung wird das Ziel mit Datum, Zeitzone und Beleg aktualisiert.
- Im Pilot werden Rollen, Entwürfe und Freigaben im Browser erprobt. Für den Livebetrieb gehören Identität, auf Projekt und Thema beschränkte Rechte sowie Entwürfe in den geschützten Cloudflare-Bereich. Veröffentlichte Daten gelangen nach Freigabe über GitHub zur öffentlichen App. Die Browser-Rollenauswahl ist ausschließlich für den lokalen Pilot vorgesehen.
