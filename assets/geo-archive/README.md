# Ziselin Geo-Archive

Dieses Verzeichnis ist das lokale Kartenarchiv für EarthMap.

Ziel ist nicht, QGIS nachzubauen, sondern kartografische Grunddaten so zu normalisieren, dass sie zitierbar, versionierbar, zeitlich prüfbar und mit externen statistischen Daten verknüpfbar werden.

## Grundregel

Kartografische Daten sind nur dann veröffentlichungsfähig, wenn Lizenz, Provenienz, Gültigkeit und Kompatibilität maschinenlesbar dokumentiert sind. Grenzen ohne klare Lizenz oder ohne belastbare Zeitangabe dürfen lokal angezeigt, aber nicht als geprüfte freie Ziselin-/Atlas-Karte exportiert oder weiterveröffentlicht werden.

Eine Boundary ist fachlich immer zeitgebunden: Sie beschreibt nicht nur eine Fläche, sondern eine konkrete Fassung dieser Fläche in einem Gültigkeitszeitraum.

## Struktur

- `schemas/` enthält JSON-Schemas und Beispielspezifikationen.
- `collections/` enthält standardisierte Boundary-Sets, also Kartensammlungen mit Einzelflächen.
- `datasets/` enthält GearBox-Definitionen und Arbeitsbeispiele für die Kopplung externer Tabellen an Boundary-Sets.

## Boundary-Set

Das Boundary-Set ist die fachliche Arbeitsgrundlage von EarthMap. Dort liegen:

- Identität,
- Geometrie,
- Provenienz,
- Lizenz,
- Rang,
- Parent-Beziehungen,
- Gültigkeit,
- Such- und Matching-Informationen.

GeoJSON bleibt eine Geometrie- und Austauschform. Die zitierbare, zeitlich prüfbare EarthMap-Fassung ist das Boundary-Set.

## GearBox

Eine GearBox ist keine zweite Datenbank und kein eigenes Statistikarchiv. Sie ist die Übersetzungsschicht zwischen:

1. einer externen CSV-/TSV-/JSON-Tabelle,
2. einem Boundary-Set,
3. einer gewünschten Visualisierung.

Die GearBox speichert nicht die Geometrie und nicht die fachliche Boundary-Wahrheit. Sie erklärt nur:

- an welches Boundary-Set eine Tabelle andockt,
- welche Tabellenspalte der Join-Schlüssel ist,
- welches Boundary-Feld dagegen gematcht wird,
- welche Wertspalten visualisiert werden können,
- welche Einheiten, Quellen und Darstellungsregeln gelten.

So bleiben Kartenarchiv und Statistikdaten getrennt. Eine CSV darf ersetzt oder neu erzeugt werden, ohne die Boundaries zu verändern.

## Amtliche Schlüssel für EU-Statistiken

Das GearBox-Verzeichnis verweist auf die vorhandenen Gebietsflächen des Globus-Suchindex. Der CSV-Import akzeptiert den Globus-Schlüssel oder die eindeutige Kombination aus `iso3`, `official_code_system`, `official_code` und `official_edition`. Schlüssel bleiben Text, auch wenn sie mit Nullen beginnen.

Die amtliche Ausgabe steht in `official_edition`. Sie beschreibt das Schlüsselverzeichnis. Ein exakter Gültigkeitsstichtag der Fläche steht separat in `boundary_as_of`, sofern belegt. `source_version` bezeichnet die Dateien der vorhandenen Geometrie. Bei mehrteiligen Gebieten kann ein statistischer Schlüssel auf mehrere vorhandene Suchflächen verweisen.

Die Gemeindezuordnung nennt die Ausgabe und Quelle je Zeile. In Frankreich stammt das Elterngebiet direkt aus `DEP` im COG vom 1. Januar 2022. In Spanien ergibt es sich aus dem Provinzteil des amtlichen Gemeindeschlüssels im LAU-Verzeichnis von 2018. Für geprüfte NUTS-3-Gebiete stammen die Beziehungen direkt aus den Eurostat-Zuordnungstabellen für das Jahr der jeweiligen Globus-Geometrie. Bei Gebieten, die bereits Gemeinden sind, dient der amtliche LAU-Code direkt als Statistikschlüssel.

Der Generator [build-gearbox-eu-statistical-keys.py](../../globus/tools/build-gearbox-eu-statistical-keys.py) verwendet den vorhandenen Globus-Suchindex, die zugehörigen Grenzdateien und amtliche Ausgaben der nationalen Statistik- und Geodatenstellen sowie von Eurostat. Er exportiert ausschließlich Schlüssel und Beziehungen. Mehrdeutige Treffer bleiben offen. Bei NUTS-Codes werden die amtliche Verwaltungsebene bzw. der Name und die beidseitige Flächenüberdeckung geprüft. Amtliche LAU-Geometrien werden nur zum Abgleich verwendet. Kann der räumliche Abgleich für dieselbe Ausgabe keinen Treffer liefern, prüft der Generator eindeutigen Namen und Flächengröße. Die CSV unterscheidet Gemeindezuordnungen eines Jahres von nachgewiesenen Beziehungen, die durch mehrere amtliche Ausgaben bestätigt wurden. Für die Slowakei werden nur Gemeindezuordnungen übernommen, die in den amtlichen Verzeichnissen von 2010 und 2024 übereinstimmen und anhand der Gemeindegeometrie von 2017 geprüft sind.

### Öffentliche Gebietsreferenz

Die [GearBox-Gebietsreferenz](../../globus/gearbox/index.html) enthält die Importregeln, ein maschinenlesbares Länderverzeichnis sowie das vollständige und die länderspezifischen Schlüsselverzeichnisse. Bestätigte NUTS-Zuordnungen tragen explizit Code, Ebene und Ausgabe. Die Länder-CSV nennt auch den Gebietstyp und das landesspezifische Codesystem.

Der [Exportgenerator](../../globus/tools/build-gearbox-public-reference.py) baut alle öffentlichen Schlüsseldateien aus dem Globus-Suchindex und den amtlichen Zuordnungen. Er läuft beim Neuaufbau der EU-Schlüssel automatisch. Die Dateien können auch mit `python globus/tools/build-gearbox-public-reference.py .` aktualisiert werden.

### Gebietsformen ergänzen

Ein neuer Grenzverlauf erhält einen neuen Globus-Schlüssel und eine eigene versionierte Quelldatei. Bestehende Quelldateien und IDs bleiben abrufbar. Zusätzliche historische Flächen können unter statisticalOnlyEntries im Länderindex aufgenommen werden. Sie stehen dann für GearBox bereit. Die bestätigten Zeiten und amtlichen Codes kommen ins historische Verzeichnis.

Der Referenzgenerator vergleicht den neuen Stand mit globus/config/gearbox-boundary-bindings.json. Er bricht bei entfernten oder umgebogenen Flächenverweisen, verlorenen amtlichen Importschlüsseln, verkürzter bestätigter Gültigkeit und überlappenden Zeitintervallen ab. Neue geprüfte Einträge ergänzt er im Bestand.

Die Felder boundary_valid_from und boundary_valid_until beziehen sich auf die konkrete Gebietsform. boundary_confirmed_through gibt den letzten belegten Tag an, wenn das rechtliche Ende offen ist. Ein bloßes Ausgabejahr belegt weder Beginn noch Ende.

### Import mit Gebietsstand

`boundary_as_of` ist der Gebietsstand der Statistik im Format `JJJJ-MM-TT`. `valid_at` bleibt der Berichtszeitpunkt. Mit Gebietsstand muss der Schlüssel eine bestätigte Grenzversion treffen. GearBox wählt die passende vorhandene Fläche anhand des Landescodes, des amtlichen Schlüssels und seines Codesystems. Alternativ kann die CSV den Globus-Schlüssel angeben. Eine mitgelieferte amtliche Ausgabe oder Quellversion muss zur gewählten Fläche passen. Zeilen ohne bestätigte Version behalten ihre Daten und bekommen einen Hinweis in `boundary_match_status`.

Das historische Verzeichnis enthält die bestätigten Intervalle. Der Anfang gilt einschließlich, das Ende ausschließlich. Eine bestätigte Momentaufnahme deckt ihren dokumentierten Stichtag ab. Die bestehende Zuordnung ohne Gebietsstand ist weiterhin möglich.

Für Polgárdi, Bicske, Enying, Mór und Székesfehérvár ist der Stand vom 1. Januar 2013 bis zum 1. Januar 2015 belegt. Der Generator prüft die deckungsgleichen Gemeindelisten aus den amtlichen Korrespondenztabellen 2013 und 2014 und vergleicht die vorhandenen Globus-Flächen mit den vereinigten amtlichen Gemeindegeometrien von 2014. Die Gemeinde-CSV enthält die Zuordnungen für beide Jahresausgaben.

## Importprinzip für Karten

Externe Formate wie GeoJSON, KML/KMZ, Shapefile oder API-Antworten werden nicht dauerhaft roh verwendet. Sie werden in ein Ziselin-Boundary-Set überführt:

1. Geometrie übernehmen.
2. stabile IDs prüfen oder erzeugen.
3. Name, Codes und möglichst Wikidata-ID je Einzelfläche ergänzen.
4. Quelle, Lizenz, Gültigkeit und Abrufzeitpunkt dokumentieren.
5. Review-Status setzen.

So kann EarthMap später Tabellenwerte zuverlässig auf Kartenobjekte matchen.

## Zeitregel

Jedes Boundary-Set und jede Einzelfläche besitzt eine Zeitangabe:

- `valid_from`: Beginn der Gültigkeit, soweit bekannt.
- `valid_to`: Ende der Gültigkeit oder `null` für offen/gegenwärtig.
- `valid_precision`: Genauigkeit der Angabe, z. B. `day`, `year`, `unknown`.
- `temporal_status`: z. B. `current`, `historical`, `undated_reference`, `working`.

Fehlt ein belastbarer Gültigkeitszeitraum, bleibt die Boundary nutzbar, wird aber als undatierte Referenz- oder Arbeitsfassung behandelt. Externe Tabellen sollen später gegen eine konkrete Boundary-Fassung oder gegen einen Zeitpunkt gemappt werden.

## ID-Regel

- `stable_id` bezeichnet die sachliche Einheit, z. B. `DEU-MV`.
- `version_id` bezeichnet die konkrete zeitgebundene Boundary-Fassung, z. B. `DEU-MV@1990-10-03..open`.
- `id` bleibt die technische Objekt-ID innerhalb des Boundary-Set- oder Projektkontexts.

Diese Trennung erlaubt, dieselbe politische oder administrative Einheit über mehrere historische Geometrie-Fassungen hinweg wiederzuerkennen.
