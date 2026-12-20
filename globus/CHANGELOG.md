# Changelog – Globus

## 2026-12-20 · Umbenennung

- Die App heißt jetzt „Globus“.
- Die Hauptadresse lautet `globus/`; die bisherige Adresse `earthmap/` leitet kompatibel weiter.
- Seitentitel, Kopfzeile, Startseitenkachel und sichtbare App-Texte wurden auf „Globus“ umgestellt.

## 2026-12-20

- EarthMap auf den stabilen Kartenkern aus Ländern (ADM0) und Gliedstaaten/Provinzen (ADM1) zurückgeführt.
- Schwere ADM2–ADM5-Providerarchive aus Start-, Such- und Renderpfad entfernt; die lokalen Offline-Dateien bleiben als Archiv erhalten.
- Bekannte aktuelle Bündnisse wie die EU werden sofort aus den kuratierten lokalen Mitgliedslisten aufgelöst; historische Jahresabfragen nutzen weiterhin Wikidata.

Alle wesentlichen Änderungen an der App werden in dieser Datei dokumentiert.

## Unveröffentlicht

- App unter `earthmap/` erreichbar gemacht und bisherige Adresse mit Weiterleitung erhalten.

### Hinzugefügt

- App-spezifisches Changelog und fortlaufende Versionsführung eingerichtet.
- Fortschreibbare Präambel mit einer Kurzbeschreibung der App im Manifest ergänzt.

### Organisiert

- Das Einstellungssymbol der Hintergrundkarte wird nun aus der zentralen Offline-Vorlage unter `assets/ui/icons` geladen statt zur Laufzeit von einem externen Dienst.

### Korrigiert

- Die zentrale Einstellungsmaske funktioniert nun auch beim direkten lokalen Öffnen über `file://`, ohne dass der Browser eine separate SVG-Unterressource freigeben muss.

## 0.1.0 – 2026-08-14

### Stand

- Bestehenden Entwicklungsstand von EarthMap als Ausgangsversion übernommen.
