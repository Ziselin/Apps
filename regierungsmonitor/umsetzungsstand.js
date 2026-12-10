"use strict";

const kitaLaw = "https://land-mv.de/sites/default/files/2026-07/GVOBl.%20Nr.%2021%20v.%2021.7.2026.pdf#page=80";

// Freigegebene Prüfungen nach Ziel-ID. Das Ereignisdatum kann vor der Wahlperiode liegen.
const publishedReviews = {
  "MV26-02-002": [{
    date: "2026-07-21",
    reviewed: "2026-12-10",
    type: "Gesetz verkündet",
    text: "Das Land hat den Krippenschlüssel 1:5 schon vor dem Koalitionsvertrag im Gesetz verankert.",
    sourceTitle: "GVOBl. M-V 2026, Nr. 21, S. 760 · Änderung zu § 14 Abs. 1 KiföG M-V",
    url: kitaLaw,
    evidence: "Das Gesetz sieht den Schlüssel ab 1. Januar 2027 vor. Bei Personalmangel kann unter den im Gesetz genannten Voraussetzungen bis Ende Juli 2029 der bisherige Schlüssel gelten.",
    status: "active",
    reason: "Der künftige Schlüssel ist gesetzlich geregelt. Für den Zielwert zählt auch seine tatsächliche Anwendung in den Krippen.",
    open: "Personaldaten oder Aufsichtsberichte ab Januar 2027, einschließlich Angaben zu genutzten Ausnahmen."
  }],
  "MV26-02-003": [{
    date: "2026-07-21",
    reviewed: "2026-12-10",
    type: "Gesetz verkündet",
    text: "Das Land hat den Hortschlüssel 1:21 schon vor dem Koalitionsvertrag im Gesetz verankert.",
    sourceTitle: "GVOBl. M-V 2026, Nr. 21, S. 760 · Änderung zu § 14 Abs. 1 KiföG M-V",
    url: kitaLaw,
    evidence: "Das Gesetz sieht den Schlüssel ab 1. August 2027 vor. Bei Personalmangel kann unter den im Gesetz genannten Voraussetzungen bis Ende Juli 2029 der bisherige Schlüssel gelten.",
    status: "active",
    reason: "Der künftige Schlüssel ist gesetzlich geregelt. Für den Zielwert zählt auch seine tatsächliche Anwendung in den Horten.",
    open: "Personaldaten oder Aufsichtsberichte ab August 2027, einschließlich Angaben zu genutzten Ausnahmen."
  }]
};
