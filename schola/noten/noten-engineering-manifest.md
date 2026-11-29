# Noten Engineering Manifest

## Präambel

Noten ist eine Schola-App zur nachvollziehbaren Erfassung, Berechnung und Darstellung schulischer Bewertungen und der dafür benötigten Bewertungsmodelle.

Dieses Manifest regelt den spezifischen Kompetenzbereich der Schola-App Noten. Es ergänzt das Ziselin-Organisationsmanifest und das Schola-Projektmanifest.

## Zuständigkeit

Noten verantwortet seine fachliche Bewertungs-, Berechnungs- und Darstellungslogik sowie die dazugehörigen Datenmodelle und Bedienabläufe.

## Organisationsregeln

- App-spezifischer Code und ausschließlich von Noten verwendete Ressourcen bleiben im Ordner `schola/noten`.
- Appübergreifende UI-Vorlagen werden aus `assets/ui` eingebunden und nicht lokal dupliziert.
- Neue fachliche oder organisatorische Noten-Regeln werden in diesem Manifest dokumentiert.
- Erkannte Konflikte mit übergeordneten Manifesten werden vor einer Implementierungsänderung gemeinsam geklärt.

## Fachmodell

- Bewertungslogik wird in unabhängigen Einzelprojekten gespeichert.
- Der Geltungsbereich eines Einzelprojekts besteht aus Schulart, einer oder mehreren Klassen und einer Leistungsart.
- Staaten, Länder, Regionen und andere Gebietshierarchien sind kein Bestandteil des Fachmodells.
- Jedes Einzelprojekt enthält allgemeine Prozentgrenzen und kann zusätzlich Detailtabellen für konkrete Gesamtpunktzahlen enthalten.
- Existiert für eine Berechnung eine Detailtabelle mit passender Gesamtpunktzahl, ist sie verbindlich und hat Vorrang vor den allgemeinen Prozentgrenzen.
- Ein QR-Link für eine Leistungsüberprüfung enthält eine feste Gesamtpunktzahl und ausschließlich die dafür benötigten Notengrenzen. Beim Öffnen werden keine Profile importiert und keine Schülerdaten gespeichert.
