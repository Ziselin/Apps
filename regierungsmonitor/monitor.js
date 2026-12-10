"use strict";

const $ = id => document.getElementById(id);
const statuses = {
  unchecked: ["Noch nicht geprüft", "Die Redaktion hat den Stand noch nicht bewertet."],
  noEvidence: ["Kein Schritt belegt", "Bei der letzten redaktionellen Prüfung lag kein Beleg für einen konkreten Schritt vor."],
  active: ["In Arbeit", "Ein konkreter Schritt ist belegt."],
  partial: ["Teilweise erfüllt", "Ein abgrenzbarer Teil ist nachweislich erfüllt."],
  done: ["Kriterium erfüllt", "Der Beleg erfüllt das Prüfkriterium der jeweiligen Zusage."],
  withdrawn: ["Aufgegeben oder zurückgenommen", "Eine Quelle belegt die Aufgabe oder Rücknahme."]
};
const byId = new Map(project.items.map(item => [item.id, item]));
const groups = [
  ["core", "Konkrete Vorhaben", item => ["U", "Z"].includes(item.type) && ["M3", "M4"].includes(item.measurement)],
  ...["B", "P", "I", "E", "L"].map(type => [type, types[type].group, item => item.type === type]),
  ["all", "Alle Einträge", () => true]
];
const searchText = value => value.trim().toLocaleLowerCase("de");
const searchIndex = new Map(project.items.map(item => [item.id, searchText([
  item.id, item.title, item.promise, item.explanation, item.section, contractChapters[item.chapter], item.criterion
].join(" "))]));
const formatNumber = new Intl.NumberFormat("de-DE");
const shortChapters = [
  "Präambel", "Wirtschaft & Arbeit", "Kita", "Schule", "Wissenschaft & Forschung",
  "Gesundheit & Pflege", "Soziales, Jugend, Sport & Ehrenamt", "Gleichstellung",
  "Bauen & Wohnen", "Mobilität & Verkehr", "Landwirtschaft & ländliche Räume",
  "Umwelt, Natur & Klima", "Moderner Staat", "Kommunen", "Flucht, Migration & Integration",
  "Kultur", "Medien & Medienkompetenz", "Glaubensgemeinschaften & jüdisches Leben",
  "Ostdeutschland", "Europa & internationale Beziehungen", "Demokratie",
  "Finanzen & Digitalisierung", "Zusammenarbeit & Organisation"
];
const deadlines = [
  ["2027", "MV26-02-002", "1. Januar 2027"],
  ["2027", "MV26-21-110-B", "Im Jahr 2027"],
  ["2028", "MV26-02-004", "1. Januar 2028"],
  ["2030", "MV26-11-050", "Bis 2030"],
  ["2031", "MV26-03-077", "Schuljahr 2031/32"],
  ["2035", "MV26-05-014", "Bis 2035"],
  ["2037", "MV26-01-213", "Bis 2037"],
  ["2045", "MV26-11-024", "Spätestens 2045"]
];
const pageSize = 24;
let group = "core";
let limit = pageSize;
let lastDetailId;
let returnView;
let filterSearch;
const storageKey = "ziselin-monitor-" + project.id;
let state = {drafts: {}, events: []};
try {
  const saved = JSON.parse(localStorage.getItem(storageKey));
  if (saved?.drafts && Array.isArray(saved.events)) {
    state = {
      drafts: Object.fromEntries(Object.entries(saved.drafts).map(([key, draft]) => [
        key, legacyIds[draft.item]
          ? {...draft, item: legacyIds[draft.item], submitted: false, status: "", reason: "",
            note: [draft.note, "Entwurf aus dem Pilot. Bitte prüfe ihn anhand des aktuellen V2-Kriteriums."].filter(Boolean).join(" ")}
          : draft
      ])),
      events: saved.events.map(event => legacyIds[event.item] ?
        {...event, item: legacyIds[event.item], pilot: event.item} : event)
        .filter(event => byId.has(event.item))
    };
  }
} catch { /* The demo can run in memory if storage is unavailable. */ }

function save() {
  try { localStorage.setItem(storageKey, JSON.stringify(state)); return true; }
  catch { return false; }
}

function element(tag, value, className) {
  const node = document.createElement(tag);
  if (value) node.textContent = value;
  if (className) node.className = className;
  return node;
}

function link(title, href) {
  const node = element("a", title);
  node.href = href;
  return node;
}

function option(select, title, value) {
  select.add(new Option(title, value));
}

function formatDate(value) {
  return new Intl.DateTimeFormat("de-DE", {dateStyle: "medium", timeZone: "Europe/Berlin"}).format(new Date(value));
}

function current(item) {
  return state.events.findLast(event => event.item === item.id && !event.pilot && event.status) ||
    {status: "unchecked", reason: "Die erste Prüfung nach dem Kriterium des Zielregisters V2 steht aus."};
}

function statusLabel(status, item) {
  if (status === "done") {
    const done = {U: "Umgesetzt", Z: "Zielwert erreicht", B: "Bestand zum Prüfdatum belegt",
      P: "Prüfung abgeschlossen", I: "Schritt des Landes belegt"};
    return done[item.type] ?? statuses.done[0];
  }
  if (status === "partial" && item.type === "U") return "Teilweise umgesetzt";
  return statuses[status][0];
}

function badge(status, item) {
  return element("span", statusLabel(status, item), "badge " + status);
}

function showEvents(container, events, showItem) {
  container.replaceChildren();
  if (!events.length) container.append(element("p", "Zu diesem Stand liegen noch keine erfassten Belege vor."));
  for (const event of events) {
    const article = element("article", "", "event");
    const item = byId.get(event.item);
    article.append(element("p", formatDate(event.date) + " · " + event.type, "meta"));
    if (showItem) article.append(link(item.title, "#vorhaben/" + item.id));
    article.append(element("p", event.text), link("Quelle · " + event.sourceTitle, event.url), element("p", event.evidence, "meta"));
    if (event.pilot) {
      article.append(element("p", "Lokaler Beleg aus dem Pilot · Bewertung nach V2 steht aus.", "meta"));
      if (event.status) article.append(element("p", "Frühere Begründung: " + event.reason));
    } else if (event.status) {
      article.append(badge(event.status, item), element("p", event.reason));
    }
    container.append(article);
  }
}

function detailGraphic(item) {
  const graphic = element("figure", "", "detail-graphic");
  if (item.id === "MV26-05-014") {
    graphic.append(element("figcaption", "420 Mio. Euro bis 2035 · zugesagte Mittel"));
    const bar = element("div", "", "funding-bar");
    const segments = [
      [250, "aus dem Sondervermögen des Bundes"],
      [170, "übrige Mittel innerhalb der Zusage"]
    ];
    for (const [amount, label] of segments) {
      const segment = element("div", "", "funding-segment");
      segment.style.flexGrow = String(amount);
      segment.append(element("strong", amount + " Mio. €"), element("span", label));
      bar.append(segment);
    }
    graphic.append(bar, element("p", "Die Grafik zeigt die zugesagte Finanzierung. Der Mittelabruf und die Auszahlungen werden anhand der Belege geprüft.", "meta"));
    return graphic;
  }
  if (item.id === "MV26-03-077" || item.id === "MV26-01-213") {
    const conditional = item.id === "MV26-03-077";
    graphic.append(element("figcaption", conditional ? "Zwei Dinge müssen zusammenkommen" : "Zwei Termine im Vergleich"));
    const steps = element("ol", "", "graphic-steps");
    const labels = conditional
      ? [["Bedingung", "Die Unterrichtsversorgung darf sich rechnerisch nicht verschlechtern."],
         ["Schuljahr 2031/32", "Eine wirksame Regelung senkt die Pflichtstunden zunächst in einer Schulart."]]
      : [["Oktober 2031", "Voraussichtliches Ende der Wahlperiode"],
         ["Bis 2037", "Insgesamt 250 Mio. Euro für berufliche Schulen und handwerkliche Bildungszentren"]];
    for (const [label, description] of labels) {
      const step = element("li");
      step.append(element("strong", label), element("p", description));
      steps.append(step);
    }
    graphic.append(steps);
    return graphic;
  }
}

function renderDetail(id) {
  const panel = $("detail");
  panel.replaceChildren();
  const item = byId.get(legacyIds[id] ?? id);
  const fromTimeline = returnView?.hash === "#entwicklungen";
  const back = link(fromTimeline ? "← Zurück zur Zeitachse" : "← Zurück zum Register", returnView?.hash ?? "#vorhaben");
  back.className = "detail-back";
  panel.append(back);
  const heading = element("h1", item?.title ?? "Ziel nicht gefunden");
  heading.id = "detail-title";
  heading.tabIndex = -1;
  if (!item) {
    panel.append(heading, element("p", "Der Link verweist auf keinen Eintrag im aktuellen Zielregister."));
    return heading;
  }
  lastDetailId = item.id;
  const status = current(item);
  const events = state.events.filter(event => event.item === item.id);
  const reviewed = events.filter(event => !event.pilot).map(event => event.reviewed).sort().at(-1);
  const evidence = element("section", "", "detail-evidence");
  evidence.append(element("h2", "Was ist bisher belegt?"));
  if (item.type === "L") {
    evidence.append(element("p", "Leitbilder geben eine politische Richtung vor."));
  } else {
    evidence.append(badge(status.status, item), element("p", status.reason),
      element("p", reviewed ? "Zuletzt geprüft am " + formatDate(reviewed) : "Noch kein Prüfdatum.", "meta"));
  }
  const measurement = element("section", "", "measurement");
  const [level, meaning] = measurements[item.measurement];
  measurement.append(element("h2", "Messbarkeit"), element("p", item.measurement + " · " + level, "measure-level"),
    element("p", meaning, "meta"), element("h3", types[item.type].question), element("p", item.criterion));
  if (item.steps) {
    const list = element("ul");
    for (const step of item.steps) list.append(element("li", step));
    measurement.append(list);
  }
  if (item.note.startsWith("Bedingung") && !item.explanation) {
    measurement.append(element("p", "Die Zusage ist an eine Bedingung geknüpft. Maßgeblich ist der Wortlaut an der Vertragsfundstelle.", "meta"));
  }
  const source = element("section", "", "detail-sources");
  const sourceList = element("ul", "", "source-list");
  for (const pages of item.pages) {
    const row = element("li");
    row.append(link("Koalitionsvertrag · S. " + pages, contractUrl + "#page=" + pages.match(/^\d+/)[0]));
    sourceList.append(row);
  }
  source.append(element("h2", "Vertragsfundstellen"), sourceList);
  if (item.sources?.length) {
    const additionalSources = element("ul", "", "source-list");
    for (const [label, url] of item.sources) {
      const row = element("li");
      row.append(link(label, url));
      additionalSources.append(row);
    }
    source.append(element("h3", "Ergänzende Quellen"), additionalSources);
  }
  const chronology = element("div", "", "detail-history");
  showEvents(chronology, events.sort(byDate), false);
  const intro = element("div", "", "detail-intro");
  intro.append(element("p", contractChapters[item.chapter], "eyebrow"), heading,
    element("p", types[item.type].name + " · " + item.id, "meta"));
  const content = element("div", "", "detail-content");
  content.append(element("h2", "Worum geht es?"), element("p", item.explanation ?? item.promise),
    element("p", types[item.type].meaning, "type-context"));
  const terms = glossaryFor(item);
  if (terms.length) {
    const definitions = element("dl", "", "glossary");
    for (const [, term, definition] of terms) definitions.append(element("dt", term), element("dd", definition));
    content.append(definitions);
  }
  if (item.explanation) {
    const register = element("details", "", "register-text");
    register.append(element("summary", "Zusage laut Zielregister"), element("p", item.promise));
    content.append(register);
  }
  const graphic = detailGraphic(item);
  if (graphic) content.append(graphic);
  content.append(measurement, source, element("h2", "Entwicklungen und Belege"), chronology);
  panel.append(intro, evidence, content);
  return heading;
}

function byDate(a, b) { return b.date.localeCompare(a.date); }

function renderCard(item) {
  const card = link("", "#vorhaben/" + item.id);
  card.id = "card-" + item.id;
  card.className = "card";
  const type = element("p", types[item.type].name + " · " + item.measurement, "meta");
  type.id = "type-" + item.id;
  const title = element("h4", item.title, "card-title");
  title.id = "title-" + item.id;
  card.setAttribute("aria-labelledby", title.id);
  const arrow = element("span", "↗", "card-arrow");
  arrow.setAttribute("aria-hidden", "true");
  card.append(type, title, arrow);
  card.dataset.kind = ["U", "Z"].includes(item.type) ? "core" : item.type;
  const descriptions = [type.id];
  if (item.type !== "L") {
    const stateBadge = badge(current(item).status, item);
    stateBadge.id = "status-" + item.id;
    descriptions.push(stateBadge.id);
    card.append(stateBadge);
  }
  card.setAttribute("aria-describedby", descriptions.join(" "));
  return card;
}

function renderPublic(focusNew = false) {
  const query = searchText($("search").value).split(/\s+/).filter(Boolean);
  const chapter = $("topic").value;
  const status = $("status").value;
  const [, groupLabel, matchesGroup] = groups.find(([id]) => id === group);
  const matching = project.items.filter(item => (chapter === "" || chapter === String(item.chapter)) &&
    (!status || (item.type !== "L" && current(item).status === status)) &&
    query.every(token => searchIndex.get(item.id).includes(token)));
  const filtered = matching.filter(matchesGroup);
  const visible = filtered.slice(0, limit);
  const count = formatNumber.format(filtered.length);
  $("result-count").textContent = filtered.length > limit
    ? `${groupLabel} · ${formatNumber.format(visible.length)} von ${count} angezeigt`
    : `${groupLabel} · ${count} Treffer`;
  $("empty-results").hidden = filtered.length > 0;
  $("search-all").hidden = group === "all" || matching.length === 0;
  $("search-all").textContent = `In allen Einträgen suchen · ${formatNumber.format(matching.length)} Treffer`;
  const sections = new Map();
  for (const item of visible) {
    if (!sections.has(item.chapter)) {
      const section = element("section", "", "chapter");
      const cards = element("div", "", "cards");
      section.append(element("h3", contractChapters[item.chapter]), cards);
      sections.set(item.chapter, {section, cards});
    }
    sections.get(item.chapter).cards.append(renderCard(item));
  }
  $("cards").replaceChildren(...Array.from(sections.values(), entry => entry.section));
  $("list-actions").hidden = visible.length >= filtered.length;
  if (focusNew) $("card-" + visible[limit - pageSize]?.id)?.focus({preventScroll: true});
  $("local-news").hidden = state.events.length === 0;
  showEvents($("news"), [...state.events].sort(byDate).slice(0, 5), true);
}

function field(form, label, name, tag, type, required = true) {
  const wrapper = element("label", label);
  const node = element(tag);
  node.name = name;
  if (type) node.type = type;
  node.required = required;
  wrapper.append(node);
  form.append(wrapper);
  return node;
}

function feedback(message) { $("notice").textContent = message; }

function button(name, action) {
  const node = element("button", name);
  node.type = "button";
  node.addEventListener("click", action);
  return node;
}

function showStudent(container) {
  container.append(element("h3", "Meine Themen"), element("p", "Bildung und Jugend"));
  const keys = [...pilotTopics, ...Object.keys(legacyIds)
    .filter(key => state.drafts[key] && pilotTopics.includes(legacyIds[key]))];
  const pick = field(container, "Vorhaben", "item", "select");
  for (const key of keys) {
    const item = byId.get(legacyIds[key] ?? key);
    const draft = state.drafts[key];
    const title = legacyIds[key] ? item.title + " · Pilotentwurf (" + key + ")" : item.title;
    option(pick, title + (draft ? " · " + (draft.submitted ? "Eingereicht" : "Entwurf") : ""), key);
  }
  const form = element("form");
  pick.addEventListener("change", () => edit());
  container.append(form);

  function edit() {
    const key = pick.value;
    const item = byId.get(legacyIds[key] ?? key);
    const draft = state.drafts[key];
    form.replaceChildren(element("h3", "Entwicklung hinzufügen"));
    if (draft?.submitted) {
      form.append(element("p", "Dein Entwurf wartet auf die Prüfung."));
      form.onsubmit = null;
      return;
    }
    if (draft?.note) form.append(element("p", "Hinweis der Lehrkraft: " + draft.note, "callout"));
    field(form, "Was ist passiert? Beschreibe das Ereignis kurz.", "text", "textarea").maxLength = 1000;
    field(form, "Datum des Ereignisses", "date", "input", "date");
    const type = field(form, "Art der Entwicklung", "type", "select");
    for (const value of ["Ankündigung", "Entwurf", "Beschluss", "Inkrafttreten", "Praktische Umsetzung", "Prüfung oder Bericht", "Sonstiges"]) option(type, value, value);
    field(form, "Link zur Quelle", "url", "input", "url");
    field(form, "Titel der Quelle", "sourceTitle", "input", "text").maxLength = 200;
    field(form, "Was belegt die Quelle?", "evidence", "textarea").maxLength = 1000;
    const status = field(form, "Ändert sich dadurch der Stand?", "status", "select", null, false);
    option(status, "Stand bleibt", "");
    for (const value of Object.keys(statuses)) {
      if (value !== current(item).status) option(status, statusLabel(value, item), value);
    }
    const criterion = element("p", "Prüfkriterium: " + item.criterion, "callout");
    form.append(criterion);
    const reason = field(form, "Warum ändert sich der Stand?", "reason", "textarea", null, false);
    reason.maxLength = 1000;
    for (const input of form.elements) if (draft?.[input.name] && input.name) input.value = draft[input.name];
    const preview = element("div", "", "event");
    preview.hidden = true;
    const actions = element("div", "", "actions");
    const submit = element("button", "Zur Prüfung einreichen");
    actions.append(button("Vorschau", () => {
      const event = validate();
      if (!event) return;
      preview.hidden = false;
      preview.replaceChildren(element("h4", "Vorschau auf der öffentlichen Seite"));
      const body = element("div");
      showEvents(body, [event], false);
      preview.append(body);
    }), submit);
    form.append(actions, preview);

    function sync() {
      criterion.hidden = !status.value;
      reason.parentElement.hidden = !status.value;
      reason.required = Boolean(status.value);
    }
    function read() {
      return {item: item.id, note: draft?.note, ...Object.fromEntries([...new FormData(form)].map(([key, value]) => [key, value.trim()]))};
    }
    function validate() {
      const event = read();
      const url = URL.canParse(event.url) ? new URL(event.url) : null;
      if (!form.reportValidity()) return null;
      if (!url || !["http:", "https:"].includes(url.protocol)) {
        feedback("Bitte gib einen Link an, der mit https:// oder http:// beginnt.");
        form.elements.url.focus();
        return null;
      }
      if (!event.text || !event.sourceTitle || !event.evidence || (event.status && !event.reason)) {
        feedback("Bitte fülle alle sichtbaren Textfelder aus.");
        return null;
      }
      return event;
    }
    sync();
    form.oninput = () => {
      sync();
      preview.hidden = true;
      state.drafts[key] = read();
      pick.selectedOptions[0].textContent = item.title + " · Entwurf";
      feedback(save() ? "Entwurf gespeichert." : "Entwurf bleibt bis zum Schließen der Seite im Speicher.");
    };
    form.onsubmit = event => {
      event.preventDefault();
      const draft = validate();
      if (!draft) return;
      state.drafts[key] = {...draft, submitted: true};
      const saved = save();
      pick.selectedOptions[0].textContent = item.title + " · Eingereicht";
      edit();
      form.querySelector("h3").tabIndex = -1;
      form.querySelector("h3").focus();
      feedback(saved ? "Zur Prüfung eingereicht." : "Für diese Sitzung zur Prüfung eingereicht.");
    };
  }
  edit();
}

function showReviewer(container) {
  container.append(element("h3", "Eingereichte Entwicklungen"));
  const submissions = Object.entries(state.drafts).filter(([, draft]) => draft.submitted && byId.has(draft.item));
  if (!submissions.length) container.append(element("p", "Zurzeit wartet keine Entwicklung auf Prüfung."));
  for (const [key, draft] of submissions) {
    const item = byId.get(draft.item);
    const card = element("article", "", "event");
    const preview = element("div");
    showEvents(preview, [draft], false);
    card.append(element("h4", item.title), element("p", "Prüfkriterium: " + item.criterion), preview);
    const note = field(card, "Hinweis zur Überarbeitung", "note", "textarea", null, false);
    note.maxLength = 1000;
    const actions = element("div", "", "actions");
    actions.append(button("Lokal freigeben", () => {
      const {note, submitted, ...event} = draft;
      state.events.push({...event, reviewed: new Date().toISOString()});
      delete state.drafts[key];
      const saved = save();
      renderPublic();
      renderEditor();
      feedback(saved ? "In der lokalen öffentlichen Ansicht freigegeben." : "Für diese Sitzung lokal freigegeben.");
    }), button("Mit Hinweis zurückgeben", () => {
      if (!note.value.trim()) { feedback("Bitte beschreibe kurz, was überarbeitet werden soll."); note.focus(); return; }
      state.drafts[key] = {...draft, submitted: false, note: note.value.trim()};
      const saved = save();
      renderEditor();
      feedback(saved ? "Zur Überarbeitung zurückgegeben." : "Für diese Sitzung zur Überarbeitung zurückgegeben.");
    }));
    card.append(actions);
    container.append(card);
  }
}

function renderEditor() {
  const container = $("editor");
  container.replaceChildren();
  if ($("role").value === "student") showStudent(container);
  else showReviewer(container);
}

function renderChapterComparison() {
  const categories = groups.filter(([id]) => id !== "all");
  const chapterRows = shortChapters.map((title, chapter) => {
    const entries = project.items.filter(item => item.chapter === chapter);
    return {title, chapter, total: entries.length, counts: categories.map(([, , matches]) => entries.filter(matches).length)};
  });
  const maximum = Math.ceil(Math.max(...chapterRows.map(row => row.total)) / 50) * 50;
  const chart = $("chapter-chart");
  const scale = element("div", "", "chapter-scale");
  scale.setAttribute("aria-hidden", "true");
  const ticks = element("div", "", "chapter-ticks");
  for (let count = 0; count <= maximum; count += 50) {
    const mark = element("span", formatNumber.format(count));
    mark.style.setProperty("--tick", 100 * count / maximum + "%");
    ticks.append(mark);
  }
  scale.append(ticks, element("span", "Gesamt"));
  chart.append(scale);
  const guide = "Ein Segment öffnet die zugehörigen Einträge.";
  const readout = element("p", guide, "chapter-readout");
  const table = element("table");
  table.append(element("caption", "Einträge pro Kapitel und Art der Zusage"));
  const head = table.createTHead().insertRow();
  for (const label of ["Kapitel", "Gesamt", ...categories.map(([, label]) => label)]) {
    const heading = element("th", label);
    heading.scope = "col";
    head.append(heading);
  }
  const body = table.createTBody();
  for (const [kind, label] of categories) {
    const key = element("li");
    key.dataset.kind = kind;
    key.append(button(label, () => filterChapter("", kind)));
    $("chapter-legend").append(key);
  }
  for (const {title, chapter, total, counts} of chapterRows) {
    const row = element("div", "", "chapter-row");
    row.classList.toggle("extra-chapter", chapter < 1 || chapter > 5);
    const name = button(title, () => filterChapter(chapter, "all"));
    name.className = "chapter-name";
    name.dataset.description = title + " · " + formatNumber.format(total) + " Einträge";
    const bar = element("div", "", "chapter-bar");
    bar.style.setProperty("--bar-length", (100 * total / maximum) + "%");
    const chartTotal = element("span", formatNumber.format(total), "chapter-total");
    row.append(name, bar, chartTotal);
    chart.append(row);
    const tableRow = body.insertRow();
    const rowHeading = element("th", title);
    rowHeading.scope = "row";
    tableRow.append(rowHeading);
    const totalButton = button(formatNumber.format(total), () => filterChapter(chapter, "all"));
    totalButton.setAttribute("aria-label", title + ": " + total + " Einträge");
    tableRow.insertCell().append(totalButton);
    for (const [position, [kind, label]] of categories.entries()) {
      const count = counts[position];
      const cell = tableRow.insertCell();
      if (!count) {
        cell.textContent = "0";
        continue;
      }
      const description = title + " · " + label + ": " + count;
      const segment = button("", () => filterChapter(chapter, kind));
      segment.className = "chapter-segment";
      segment.dataset.kind = kind;
      segment.style.flexGrow = String(count);
      segment.dataset.description = description;
      segment.setAttribute("aria-label", description);
      bar.append(segment);
      const number = button(formatNumber.format(count), () => filterChapter(chapter, kind));
      number.setAttribute("aria-label", description);
      cell.append(number);
    }
  }
  chart.append(readout);
  for (const type of ["pointerover", "focusin"]) {
    chart.addEventListener(type, event => {
      readout.textContent = event.target.closest("[data-description]")?.dataset.description ?? guide;
    });
  }
  chart.addEventListener("pointerleave", () => {
    readout.textContent = chart.contains(document.activeElement)
      ? document.activeElement.dataset.description ?? guide : guide;
  });
  chart.addEventListener("focusout", event => {
    if (!chart.contains(event.relatedTarget)) readout.textContent = guide;
  });
  $("chapter-table").append(element("p", "Seitlich scrollen, um alle Zusagetypen zu sehen.", "table-hint"), table);
  $("toggle-chapters").addEventListener("click", event => {
    const expanded = chart.classList.toggle("show-all");
    event.currentTarget.setAttribute("aria-expanded", String(expanded));
    event.currentTarget.textContent = expanded ? "Weniger Kapitel anzeigen" : "Alle Kapitel anzeigen";
    if (expanded) chart.querySelector(".chapter-row:not(.extra-chapter) + .extra-chapter .chapter-name")?.focus();
  });
  $("toggle-chapter-table").addEventListener("click", event => {
    const tableVisible = $("chapter-table").hidden;
    $("chapter-table").hidden = !tableVisible;
    chart.hidden = $("toggle-chapters").hidden = tableVisible;
    event.currentTarget.setAttribute("aria-expanded", String(tableVisible));
    event.currentTarget.textContent = tableVisible ? "Als Grafik anzeigen" : "Als Tabelle anzeigen";
  });
}

function filterChapter(chapter, kind) {
  $("topic").value = String(chapter);
  $("search").value = $("status").value = "";
  selectGroup(kind);
  if (location.hash !== "#vorhaben") location.hash = "#vorhaben";
  $("list-title").focus({preventScroll: true});
  $("vorhaben").scrollIntoView();
}

function renderDeadlines() {
  const termYear = new Date(project.target).getFullYear();
  let afterTerm = false;
  for (const [year, id, label] of deadlines) {
    const beyond = Number(year) > termYear;
    if (beyond && !afterTerm) {
      $("deadlines").append(element("li", "Nach dem Richtdatum der Wahlperiode", "timeline-divider"));
      afterTerm = true;
    }
    const row = element("li");
    row.classList.toggle("beyond-term", beyond);
    const detail = link(byId.get(id).title, "#vorhaben/" + id);
    detail.id = "frist-" + id;
    row.append(element("span", label, "timeline-date"), detail);
    $("deadlines").append(row);
  }
}

function updateTermCountdown() {
  const remaining = Math.ceil((Date.parse(project.target) - Date.now()) / 1000);
  if (remaining <= 0) {
    $("term-timer").textContent = "Richtdatum erreicht";
    return false;
  }
  const days = Math.floor(remaining / 86400);
  const hours = Math.floor(remaining / 3600) % 24;
  const minutes = Math.floor(remaining / 60) % 60;
  const seconds = remaining % 60;
  const pad = number => String(number).padStart(2, "0");
  $("term-timer").textContent = formatNumber.format(days) + (days === 1 ? " Tag" : " Tage") +
    " · " + pad(hours) + " Std. " + pad(minutes) + " Min. " + pad(seconds) + " Sek.";
  return true;
}

contractChapters.forEach((chapter, i) => option($("topic"), chapter, String(i)));
$("coverage").textContent = formatNumber.format(project.items.length) + " Einträge im Vertragsregister";
$("hero-total").textContent = formatNumber.format(project.items.length);
$("hero-core").textContent = formatNumber.format(project.items.filter(groups[0][2]).length);
const groupButtons = new Map(groups.map(([id, title, matches]) => {
  const count = formatNumber.format(project.items.filter(matches).length);
  const control = button(title + " · " + count, () => selectGroup(id));
  $("counts").append(control);
  return [id, control];
}));
for (const [value, [title, description]] of Object.entries(statuses)) {
  option($("status"), title, value);
  $("status-guide").append(element("dt", title), element("dd", description));
}
function selectGroup(kind) {
  group = groupButtons.has(kind) ? kind : "core";
  for (const [key, control] of groupButtons) control.setAttribute("aria-pressed", String(key === group));
  if (group === "L") $("status").value = "";
  $("status").disabled = group === "L";
  resetList();
}

function syncFilters() {
  const active = group !== "core" || $("search").value || $("topic").value || $("status").value;
  $("clear-filters").hidden = !active;
  const url = new URL(location.href);
  for (const [key, value] of [["art", group === "core" ? "" : group], ["kapitel", $("topic").value],
    ["status", $("status").value], ["suche", $("search").value.trim()]]) {
    if (value) url.searchParams.set(key, value);
    else url.searchParams.delete(key);
  }
  if (url.href !== location.href) {
    try { history.replaceState(history.state, "", url); }
    catch { /* Local file URLs can restrict changing the query. */ }
  }
  filterSearch = location.search;
}

function resetList() {
  limit = pageSize;
  syncFilters();
  renderPublic();
}
for (const id of ["search", "topic", "status"]) $(id).addEventListener("input", resetList);
$("clear-filters").addEventListener("click", () => {
  $("search").value = $("topic").value = $("status").value = "";
  selectGroup("core");
  $("search").focus();
});
$("search-all").addEventListener("click", () => {
  selectGroup("all");
  $("list-title").focus();
});
document.addEventListener("click", event => {
  const trigger = event.target.closest("#cards .card, #deadlines a, #news a[href^='#vorhaben/']");
  if (!trigger || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  returnView = {
    itemId: trigger.hash.slice("#vorhaben/".length),
    hash: trigger.closest("#cards") ? "#vorhaben" : "#entwicklungen",
    sourceHash: location.hash,
    scroll: window.scrollY,
    trigger
  };
});
$("more").addEventListener("click", () => {
  limit += pageSize;
  renderPublic(true);
});
$("role").addEventListener("change", () => { feedback(""); renderEditor(); });

const overview = document.querySelectorAll("[data-overview]");
function route() {
  if (location.search !== filterSearch) restoreFilters();
  const hash = location.hash;
  const showingDetail = hash.startsWith("#vorhaben/");
  for (const section of overview) section.hidden = showingDetail;
  $("detail").hidden = !showingDetail;
  if (showingDetail) {
    const itemId = hash.slice("#vorhaben/".length);
    if (returnView?.itemId !== itemId) returnView = undefined;
    const heading = renderDetail(itemId);
    document.title = heading.textContent + " · Regierungsmonitor";
    heading.focus({preventScroll: true});
    $("detail").scrollIntoView();
    return;
  }
  document.title = "Regierungsmonitor · Ziselin";
  const section = hash && document.getElementById(hash.slice(1));
  const backToOrigin = returnView && (hash === returnView.hash || hash === returnView.sourceHash);
  if (backToOrigin) {
    const trigger = returnView.trigger.isConnected ? returnView.trigger : $("card-" + lastDetailId);
    (trigger ?? section?.querySelector("h2") ?? $("list-title")).focus({preventScroll: true});
    window.scrollTo(0, returnView.scroll);
  } else if (section) {
    const target = hash === "#vorhaben" && lastDetailId ? $("card-" + lastDetailId) : undefined;
    (target ?? section.querySelector("h2"))?.focus({preventScroll: true});
    (target ?? section).scrollIntoView({block: target ? "nearest" : "start"});
  }
  lastDetailId = undefined;
  returnView = undefined;
}

function restoreFilters() {
  const filters = new URLSearchParams(location.search);
  for (const [key, id] of [["kapitel", "topic"], ["status", "status"], ["suche", "search"]]) {
    $(id).value = filters.get(key) ?? "";
    if ($(id).tagName === "SELECT" && $(id).selectedIndex === -1) $(id).value = "";
  }
  selectGroup(filters.get("art"));
}
window.addEventListener("popstate", () => {
  if (location.search !== filterSearch) restoreFilters();
});
window.addEventListener("hashchange", route);
restoreFilters();
renderChapterComparison();
renderDeadlines();
route();
renderEditor();
$("term-date").dateTime = project.target;
$("term-date").textContent = formatDate(project.target);
if (updateTermCountdown()) {
  const termInterval = setInterval(() => {
    if (!updateTermCountdown()) clearInterval(termInterval);
  }, 1000);
}
