# Constructor – Engineering-Manifest

## Präambel

Constructor unterstützt die strukturierte Vorbereitung von Texten. Der Eintrag im Bereich Andere ist die Anlaufstelle für die geplante lokale Desktop-App und bietet einen kleinen Sandkasten für Argumentationsketten.

## Zuständigkeit

- Der Webbereich liegt unter `andere/constructor` und folgt den Ziselin- und Andere-Manifesten.
- Der Sandkasten arbeitet ohne automatische Browser-Persistenz. Eingaben können als Markdown-Datei mitgenommen werden.
- Pro und Contra beziehen sich auf den jeweiligen Elternpunkt. Verstrebungen mit mehreren Eltern und zyklische Zuordnungen sind im Argumentationsbaum ausgeschlossen. Der Aufbau verweist in frei gewählter Reihenfolge auf Punkte aus diesem Baum.
- Web und Desktop verwenden dieselbe Komponente für Baum und Aufbau. Desktop-Projekte speichern diese Daten ab Formatversion 2. Beim Öffnen von Version 1 bleiben die freien Gliederungsnotizen erhalten.
- Der Desktop-Bereich weist den tatsächlichen Veröffentlichungsstand aus. Downloadlinks setzen verfügbare Installationsdateien voraus.
- Die Electron-App speichert Manuskript und Planung zusammen in einer versionierten lokalen Projektdatei im JSON-Format. Dateizugriffe erfolgen im Hauptprozess über native Dialoge.
- Ab Formatversion 3 besitzt ein Buch eine geordnete Kapitelliste mit stabilen IDs. Kapitelwechsel übernehmen den aktuellen TypeMap-Text in das bisherige Kapitel. Der Markdown-Export folgt der Kapitelliste und enthält Buchtitel, Kapiteltitel und Manuskripttexte.
- Formatversion 4 speichert die Kapitelfunktion sowie Textanker mit stabiler ID, Argument-ID, markiertem Text und Umgebung. Bei fehlender oder mehrdeutiger Stelle wird der Anker zur Prüfung angezeigt. Der Export enthält weiterhin das Lesemanuskript.
- Formatversion 5 speichert Annotationen pro Kapitel. Textziele nutzen Passage und Umgebung, Argumentziele die Argument-ID. Fehlende Ziele werden mit dem ursprünglichen Text zur Prüfung angezeigt. Überarbeitungsaufträge werden erst auf ausdrücklichen Befehl in die Zwischenablage kopiert.
- KI-Antworten werden anhand der Annotation-ID zugeordnet und einzeln geprüft. Übernahmen setzen eine unveränderte, eindeutige Zielstelle voraus. Die Prüfliste gehört zur geöffneten Sitzung. Übernommene Änderungen werden regulär im Projekt gespeichert.
- Die Desktop-App bindet den lokalen TypeMap-Editor und seine Vorschau direkt ein. Constructor speichert den Markdowntext im bestehenden Projektformat.
- Windows-Installationspakete übernehmen die gemeinsamen TypeMap-Quellen beim Build und legen sie mit den benötigten Ziselin-Ressourcen als Bestandteil der Installation ab.
