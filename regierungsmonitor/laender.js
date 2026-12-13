"use strict";

// Feststehende Termine und Wahlzeiträume gemäß Wahlkalender des Bundestags.
// Bei offenen Terminen dient der Sonntag nahe dem fünften Jahrestag der letzten Wahl als Richtdatum.
const states = [
  {id: "bw", name: "Baden-Württemberg", last: "2026-03-08", period: "Frühjahr 2031"},
  {id: "by", name: "Bayern", last: "2023-10-08", period: "Herbst 2028"},
  {id: "be", name: "Berlin", last: "2026-09-20", period: "Herbst 2031", label: [315, 172], marker: true},
  {id: "bb", name: "Brandenburg", last: "2024-09-22", period: "Herbst 2029"},
  {id: "hb", name: "Bremen", election: "2027-05-30"},
  {id: "hh", name: "Hamburg", last: "2025-03-02", period: "Frühjahr 2030"},
  {id: "he", name: "Hessen", last: "2023-10-08", period: "Herbst 2028"},
  {id: "mv", name: "Mecklenburg-Vorpommern", last: "2026-09-20", period: "Herbst 2031", label: [288, 94]},
  {id: "ni", name: "Niedersachsen", election: "2027-09-26"},
  {id: "nw", name: "Nordrhein-Westfalen", election: "2027-04-25"},
  {id: "rp", name: "Rheinland-Pfalz", last: "2026-03-22", period: "Frühjahr 2031"},
  {id: "sl", name: "Saarland", election: "2027-04-18"},
  {id: "sn", name: "Sachsen", last: "2024-09-01", period: "Herbst 2029"},
  {id: "st", name: "Sachsen-Anhalt", last: "2026-09-06", period: "Herbst 2031", label: [239, 218]},
  {id: "sh", name: "Schleswig-Holstein", election: "2027-04-18"},
  {id: "th", name: "Thüringen", last: "2024-09-01", period: "Herbst 2029"}
];

// Regulärer Wahlzeitraum laut Bundeswahlleiterin, bis ein Wahltag feststeht.
const federalElection = {id: "bund", name: "Bundestagswahl", window: ["2029-01-26", "2029-03-25"]};

const monitors = {
  2026: {
    be: {path: "be26", status: "preview"},
    mv: {path: "mv26", status: "active", detail: "Koalitionsvertrag 2026–2031"},
    st: {path: "st26", status: "active", detail: "Wahlprogramm 2026 und Regierungserklärung"}
  }
};

const dayMs = 86_400_000;
const numberFormat = new Intl.NumberFormat("de-DE");
const dateFormat = new Intl.DateTimeFormat("de-DE", {dateStyle: "medium", timeZone: "UTC"});
const berlinDate = new Intl.DateTimeFormat("sv-SE", {timeZone: "Europe/Berlin"});
const svgNs = "http://www.w3.org/2000/svg";
const map = document.getElementById("map-states");
const list = document.getElementById("hub-state-list");
const select = document.getElementById("hub-year");
const years = Object.keys(monitors).sort((a, b) => Number(b) - Number(a));

function countryPage(path) {
  return "./" + path + "/" + (location.protocol === "file:" ? "index.html" : "");
}

function redirectLegacyView() {
  const filters = new URLSearchParams(location.search);
  const legacyQuery = ["art", "kapitel", "status", "suche"].some(key => filters.has(key));
  const legacyAnchor = /^#(?:start|umsetzungsstand|kapitelvergleich|vorhaben|entwicklungen|initiativen|vertrag|impressum|methodik|redaktion)(?:\/|$)/;
  if (!legacyQuery && !legacyAnchor.test(location.hash)) return false;
  location.replace(countryPage("mv26") + location.search + location.hash);
  return true;
}

function electionDate(state) {
  if (state.election) return Date.parse(state.election);
  if (state.window) return Date.parse(state.window[0]);
  const anniversary = new Date(state.last);
  anniversary.setUTCFullYear(anniversary.getUTCFullYear() + 5);
  const weekday = anniversary.getUTCDay();
  return anniversary.getTime() + (weekday <= 3 ? -weekday : 7 - weekday) * dayMs;
}

function countdownText(election, today, confirmed) {
  const days = (election - today) / dayMs;
  if (days > 0) return numberFormat.format(days) + (days === 1 ? " Tag" : " Tage");
  return days === 0 && confirmed ? "Heute" : "Termin prüfen";
}

function html(tag, className, value) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (value) element.textContent = value;
  return element;
}

function drawMap(entries) {
  document.getElementById("map-preview-key").hidden = !Object.values(entries).some(monitor => monitor.status === "preview");
  const group = document.createElementNS(svgNs, "g");
  for (const state of [...states].sort((a, b) => Number(Boolean(entries[a.id])) - Number(Boolean(entries[b.id])))) {
    const monitor = entries[state.id];
    const area = document.createElementNS(svgNs, monitor ? "a" : "g");
    area.classList.add("map-region");
    area.dataset.state = state.id;
    if (monitor) {
      area.classList.add("map-link", "is-" + monitor.status);
      area.setAttribute("href", countryPage(monitor.path));
      area.setAttribute("tabindex", "0");
      area.setAttribute("aria-label", state.name + (monitor.status === "preview" ? ", in Vorbereitung" : ", Monitor öffnen"));
    }
    const title = document.createElementNS(svgNs, "title");
    title.textContent = state.name;
    const boundary = document.createElementNS(svgNs, "path");
    boundary.classList.add("map-state");
    boundary.setAttribute("d", statePaths[state.id]);
    area.append(title, boundary);
    if (monitor && state.label) {
      const [x, y] = state.label;
      if (state.marker) {
        const marker = document.createElementNS(svgNs, "circle");
        marker.classList.add("map-state", "map-marker");
        marker.setAttribute("cx", x);
        marker.setAttribute("cy", y);
        marker.setAttribute("r", "16");
        area.append(marker);
      }
      const label = document.createElementNS(svgNs, "text");
      label.setAttribute("x", x);
      label.setAttribute("y", y);
      label.setAttribute("aria-hidden", "true");
      label.textContent = state.id.toUpperCase();
      area.append(label);
    }
    group.append(area);
  }
  map.querySelector("g")?.remove();
  map.append(group);
}

function drawList(entries, today) {
  const rows = [...states, federalElection].map(state => ({state, election: electionDate(state)}))
    .sort((a, b) => a.election - b.election || a.state.name.localeCompare(b.state.name, "de"));
  const items = rows.map(({state, election}) => {
    const item = html("li", "hub-state");
    item.dataset.state = state.id;
    const monitor = entries[state.id];
    const name = html(monitor ? "a" : "span", "state-name", state.name);
    if (monitor) {
      item.classList.add("is-" + monitor.status);
      name.href = countryPage(monitor.path);
      name.append(html("span", "state-arrow", "↗"));
      name.lastElementChild.setAttribute("aria-hidden", "true");
    }
    const heading = html("div", "state-heading");
    heading.append(name);
    if (monitor) {
      const detail = monitor.status === "preview" ? "In Vorbereitung" : monitor.detail;
      heading.append(html("span", "state-detail", detail));
    }
    const countdown = html("div", "state-countdown");
    const schedule = html("span", "state-election");
    if (state.window && !state.election) {
      countdown.append(html("strong", "day-count", "Wahltag offen"));
      const end = Date.parse(state.window[1]);
      schedule.textContent = dateFormat.formatRange(election, end);
    } else {
      const date = html("time", "", dateFormat.format(election));
      date.dateTime = new Date(election).toISOString().slice(0, 10);
      const count = html("strong", "day-count", countdownText(election, today, Boolean(state.election)));
      count.dataset.election = election;
      count.dataset.confirmed = String(Boolean(state.election));
      countdown.append(count);
      schedule.append(state.election ? "Wahltag " : "Richtdatum ", date);
      if (!state.election) schedule.append(" · " + state.period);
    }
    countdown.append(schedule);
    item.append(heading, countdown);
    return item;
  });
  list.replaceChildren(...items);
}

if (!redirectLegacyView()) {
  const url = new URL(location.href);
  const requested = url.searchParams.get("jahr");
  let today = Date.parse(berlinDate.format(new Date()));
  for (const year of years) select.add(new Option(year, year));
  select.value = years.includes(requested) ? requested : years[0];
  document.getElementById("hub-year-control").hidden = false;
  const draw = () => {
    drawMap(monitors[select.value]);
    drawList(monitors[select.value], today);
  };
  select.addEventListener("change", () => {
    const currentUrl = new URL(location.href);
    currentUrl.searchParams.set("jahr", select.value);
    history.replaceState(null, "", currentUrl);
    draw();
  });
  const refreshDays = () => {
    const date = Date.parse(berlinDate.format(new Date()));
    if (date === today) return;
    today = date;
    for (const count of list.querySelectorAll(".day-count[data-election]")) {
      count.textContent = countdownText(Number(count.dataset.election), today, count.dataset.confirmed === "true");
    }
  };
  document.addEventListener("visibilitychange", refreshDays);
  setInterval(refreshDays, 60_000);
  draw();
}
