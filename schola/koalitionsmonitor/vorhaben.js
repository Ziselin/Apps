const contractUrl = "https://spd-mv.de/uploads/bilderpool/2-Mecklenburg-Vorpommern/Wahlen-und-Kandidaturen/2026-Landtagswahlen/Koalitionsvertrag/MV-Koalition_2026_Vertrag_web.pdf";
const project = {
  id: "mv-2026",
  target: "2031-10-20T00:00:00+02:00",
  items: [
    ["bildungspakt", "Bildung", 43, "Bildungspakt in Kraft setzen", "Der Bildungspakt für Gute Schule 2036 soll gemeinsam mit Gewerkschaften und Verbänden in Kraft gesetzt werden.", "Der Pakt ist nachweislich in Kraft gesetzt."],
    ["pflichtstunden", "Bildung", 43, "Pflichtstunden für eine Schulart senken", "Zum Schuljahr 2031/2032 soll die Pflichtstundenzahl zunächst für eine Schulart sinken, sofern sich die Unterrichtsversorgung rechnerisch nicht verschlechtert.", "Eine wirksame Regelung belegt die Absenkung für die erste Schulart und ihre Geltung ab dem genannten Schuljahr."],
    ["schulteams", "Bildung", 43, "Multiprofessionelle Schulteams aufbauen", "Teams verschiedener pädagogischer Berufe sollen stufenweise nach einem landesweiten Sozialindex eingeführt werden.", "Die vorgesehene Grundausstattung ist gemäß Sozialindex eingeführt. Einzelne Startschulen können eine Teilumsetzung belegen."],
    ["lehramt", "Bildung", 44, "Reform der Lehrkräftebildung evaluieren", "Das reformierte Lehramtsstudium einschließlich der zweiten Ausbildungsphase soll evaluiert werden.", "Eine abgeschlossene Evaluation deckt Studium und zweite Ausbildungsphase ab."],
    ["arbeitsplatz", "Bildung", 44, "Digitalen Arbeitsplatz für Lehrkräfte einführen", "Der einheitliche digitale Arbeitsplatz soll ab dem Schuljahr 2027/2028 erprobt und umgesetzt werden.", "Ein amtlicher Nachweis bestätigt die Bereitstellung für alle vorgesehenen Lehrkräfte."],
    ["schulbau", "Bildung", 44, "600 Millionen Euro für Schulbau einsetzen", "Der MV-Plan sieht 600 Millionen Euro für Schulbau vor, davon 60 Millionen Euro für Schulen in freier Trägerschaft.", "Haushalts- oder Programmberichte belegen den Einsatz der Mittel einschließlich des vorgesehenen Anteils."],
    ["schulsozialarbeit", "Jugend", 70, "Koordinierungsstelle Schulsozialarbeit prüfen", "Die Koalition will eine mögliche Koordinierungsstelle im Rahmen der vorhandenen Strukturen prüfen.", "Ein amtlich dokumentiertes Ergebnis belegt, dass die Prüfung abgeschlossen ist."],
    ["streetwork", "Jugend", 70, "Digital Streetwork prüfen", "Die Koalition will das Projekt Digital Streetwork im Rahmen der vorhandenen Strukturen prüfen.", "Ein amtlich dokumentiertes Ergebnis belegt, dass die Prüfung abgeschlossen ist."],
    ["childhood-haus", "Jugend", 70, "Kinderschutz-Einrichtung in Vorpommern schaffen", "Nach dem Modell des Childhood-Hauses Schwerin soll eine vergleichbare Einrichtung in Vorpommern entstehen.", "Die vergleichbare Einrichtung in Vorpommern ist nachweislich eingerichtet."],
    ["jugendbeteiligung", "Jugend", 71, "Jugendbeteiligungsgesetz evaluieren", "Die Koalition will untersuchen, wie wirksam das Jugendbeteiligungsgesetz ist.", "Eine abgeschlossene Evaluation bewertet die Wirksamkeit des Gesetzes."],
    ["jugendstrategie", "Jugend", 71, "Kinder- und Jugendstrategie entwickeln", "Eine ressortübergreifende Strategie mit verbindlichen Zielen und Zuständigkeiten soll unter Beteiligung junger Menschen entstehen.", "Die vorliegende Strategie enthält Ziele und Zuständigkeiten. Die Mitgestaltung ist dokumentiert."],
    ["kita", "Familie", 71, "Beitragsfreie Kita erhalten", "Der Vertrag sieht vor, die Beitragsfreiheit der Kita beizubehalten.", "Amtliche Regelung und Finanzierung belegen den Fortbestand. Als Dauerzusage wird sie über die Wahlperiode weiter beobachtet."]
  ].map(([id, topic, page, title, summary, criterion]) => ({id, topic, page, title, summary, criterion}))
};
