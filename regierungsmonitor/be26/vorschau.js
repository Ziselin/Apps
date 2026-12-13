"use strict";

const target = Date.parse(document.getElementById("term-date").dateTime);
const clock = document.getElementById("term-timer");
const berlinDate = new Intl.DateTimeFormat("sv-SE", {timeZone: "Europe/Berlin"});
const daysFormat = new Intl.NumberFormat("de-DE");

function updateCountdown() {
  const days = (target - Date.parse(berlinDate.format(new Date()))) / 86_400_000;
  clock.textContent = days > 0 ? daysFormat.format(days) + (days === 1 ? " Tag" : " Tage") : "Termin prüfen";
}

updateCountdown();
setInterval(updateCountdown, 60_000);
