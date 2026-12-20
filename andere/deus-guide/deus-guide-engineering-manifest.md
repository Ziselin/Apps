# Deus Guide – Engineering-Manifest

## Gestaltungsprinzip

Die App folgt der gemeinsamen Ziselin-Anwendungssprache: heller milchfarbener Arbeitsraum, dunkelgrüne Typografie, Ziselin-Vogel als Rücksprung zur Startseite, zurückhaltende halbtransparente Karten und feine Konturen. Fachliche Goldtöne werden nur für Metallbezug, aktive Messwerte und notwendige Hervorhebungen eingesetzt.

## Agentenschnittstelle

- `window.DeusGuideAgent` stellt die deterministische Fachlogik unabhängig von einer konkreten KI bereit.
- Empfehlungen verändern den App-Zustand nur über `setCurrent`; `recommend` und alle Erklärfunktionen bleiben lesend.
- Mutationen lösen das Ereignis `deusguide:change` aus und werden wie manuelle Änderungen lokal gespeichert.
- Der maschinenlesbare Vertrag liegt in `agent-contract.json`. Eine spätere Electron-Preload-Bridge oder ein MCP-Server darf ausschließlich diese definierte Oberfläche freigeben.
- API-Schlüssel dürfen niemals im Renderer oder im Browser-Storage gespeichert werden. Ein integriertes Modell benötigt einen abgesicherten Backend- oder Electron-Main-Prozess.

## Präambel

Deus Guide ist ein mobiler, einsteigerfreundlicher Einstellungsassistent für den XP Deus II. Die Anwendung übersetzt Suchort, Zielart und Platzbedingungen in nachvollziehbare Ausgangseinstellungen, ohne eine technisch unmögliche sichere Materialbestimmung zu versprechen.

## Zuständigkeit und Ablage

- Die App liegt eigenständig unter `Andere/deus-guide` und folgt dem Ziselin-Organisationsmanifest.
- Sie wird nicht auf der allgemeinen Ziselin-Startseite verlinkt. Der Zugriff erfolgt über den eigenständigen Ziselin-Bereich `Andere`, der nur über seine direkte URL erreichbar ist.
- App-spezifischer Quellcode, Gestaltung, Icon und Dokumentation verbleiben in diesem Ordner.
- Die App ist statisch, benötigt kein Konto und speichert ausschließlich die eine aktuelle situative Auswahl im Browser (`localStorage`). Eine dauerhafte Programmsammlung ist nicht Teil des Produkts.

## Verbindliche Produktregeln

- Empfehlungen sind Ausgangspunkte und werden durch einen Vor-Ort-Check ergänzt.
- Gold, Silber oder andere Metalle werden nicht als sicher anhand eines Leitwerts identifizierbar dargestellt.
- Aggressive Notch- oder Diskriminierungsempfehlungen werden vermieden, wenn dadurch wertvolle Ziele verloren gehen können.
- Die Oberfläche zeigt Anfängern primär die gegenüber dem Werkprogramm zu ändernden Werte und die zugehörigen Menüpfade.
- Jede Auswahloption erklärt didaktisch sowohl ihren passenden Einsatz als auch den damit verbundenen Zielkonflikt.
- Das aktuelle Programm ist jederzeit über die Hauptnavigation erreichbar und kann vollständig zurückgesetzt werden.
- Die Wirkungsansicht stellt Parameterfolgen als vereinfachte Tendenzen dar. Überlappende Leitwertbereiche und Unsicherheit bleiben sichtbar; sie darf keine Fund- oder Materialgarantie suggerieren.
- Erkennungstiefe und die Erkennung konkreter tiefer Objekte werden nicht aus Einstellwerten berechnet oder bildlich als erreichbar dargestellt.
- Simulationswerte bleiben von der ursprünglichen Empfehlung unterscheidbar und werden erst durch eine ausdrückliche Übernahme Teil des aktuellen Programms.
- Parameter werden nach beobachtbaren Problemen einzeln feinjustiert; gleichzeitige, nicht nachvollziehbare Mehrfachänderungen werden vermieden.
- Rechtsinformationen sind Hinweise, keine Suchfreigabe oder Rechtsberatung.

## Technische Regeln

- Die App funktioniert ohne Build-Schritt als HTML, CSS und JavaScript.
- Mobile Bedienung, Tastaturzugänglichkeit, gut lesbare Schriftgrößen und reduzierte Bewegung werden unterstützt.
- Persönliche Daten und gespeicherte Programme verlassen den Browser nicht.
- Die Entscheidungslogik bleibt von der Darstellung getrennt und wird in `deus-guide.js` zentral gepflegt.

## Quellenbasis

Die fachliche Grundlage bildet das offizielle deutschsprachige XP-DEUS-II-Handbuch sowie die offiziellen XP-Firmwarehinweise. Firmwareabhängige Funktionen müssen vor künftigen Erweiterungen erneut gegen die jeweils aktuelle XP-Dokumentation geprüft werden.
