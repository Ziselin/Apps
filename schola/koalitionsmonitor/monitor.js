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
const pageSize = 24;
let group = "core";
let limit = pageSize;
let lastDetailId;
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

function renderDetail(id) {
  const panel = $("detail");
  panel.replaceChildren();
  const item = byId.get(legacyIds[id] ?? id);
  const back = link("← Zurück zur Übersicht", "#vorhaben");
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
  const source = element("section");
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
  const chronology = element("div");
  showEvents(chronology, events.sort(byDate), false);
  panel.append(element("p", contractChapters[item.chapter], "meta"), heading,
    element("p", types[item.type].name + " · " + item.id, "meta"),
    element("h2", "Worum geht es?"), element("p", item.explanation ?? item.promise),
    element("p", types[item.type].meaning, "type-context"));
  const terms = glossaryFor(item);
  if (terms.length) {
    const definitions = element("dl", "", "glossary");
    for (const [, term, definition] of terms) definitions.append(element("dt", term), element("dd", definition));
    panel.append(definitions);
  }
  if (item.explanation) {
    const register = element("details", "", "register-text");
    register.append(element("summary", "Zusage laut Zielregister"), element("p", item.promise));
    panel.append(register);
  }
  panel.append(measurement, source, element("h2", "Was ist bisher belegt?"));
  if (item.type === "L") {
    panel.append(element("p", "Leitbilder werden zur Einordnung gezeigt und erhalten keinen Umsetzungsstatus."));
  } else {
    panel.append(badge(status.status, item), element("p", status.reason),
      element("p", reviewed ? "Zuletzt geprüft am " + formatDate(reviewed) : "Noch kein Prüfdatum.", "meta"));
  }
  panel.append(element("h2", "Entwicklungen und Belege"), chronology);
  return heading;
}

function byDate(a, b) { return b.date.localeCompare(a.date); }

function renderCard(item) {
  const card = link("", "#vorhaben/" + item.id);
  card.id = "card-" + item.id;
  card.className = "card";
  const title = element("h4", item.title, "card-title");
  title.id = "title-" + item.id;
  card.setAttribute("aria-labelledby", title.id);
  card.append(element("p", types[item.type].name + " · " + item.measurement, "meta"), title);
  if (item.type !== "L") card.append(badge(current(item).status, item));
  return card;
}

function renderPublic(focusNew = false) {
  const query = searchText($("search").value).split(/\s+/).filter(Boolean);
  const chapter = $("topic").value;
  const status = $("status").value;
  const matchesGroup = groups.find(([id]) => id === group)[2];
  const filtered = project.items.filter(item => matchesGroup(item) &&
    (chapter === "" || chapter === String(item.chapter)) &&
    (!status || (item.type !== "L" && current(item).status === status)) &&
    query.every(token => searchIndex.get(item.id).includes(token)));
  const visible = filtered.slice(0, limit);
  const count = filtered.length.toLocaleString("de-DE");
  $("result-count").textContent = filtered.length
    ? `${visible.length} von ${count} ${filtered.length === 1 ? "Eintrag" : "Einträgen"} angezeigt`
    : "Keine passenden Einträge. Prüfe die Filter oder wähle „Alle Einträge“.";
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

function tick() {
  const remaining = Math.max(0, Math.ceil((Date.parse(project.target) - Date.now()) / 1000));
  const units = {days: Math.floor(remaining / 86400), hours: Math.floor(remaining / 3600) % 24, minutes: Math.floor(remaining / 60) % 60, seconds: remaining % 60};
  for (const [id, value] of Object.entries(units)) $(id).textContent = String(value).padStart(2, "0");
}

contractChapters.forEach((chapter, i) => option($("topic"), chapter, String(i)));
$("coverage").textContent = project.items.length.toLocaleString("de-DE") + " Einträge im Zielregister V2";
const groupButtons = new Map(groups.map(([id, title, matches]) => {
  const count = project.items.filter(matches).length.toLocaleString("de-DE");
  const control = button(title + " · " + count, () => {
    group = id;
    for (const [key, control] of groupButtons) control.setAttribute("aria-pressed", String(key === group));
    if (group === "L") $("status").value = "";
    $("status").disabled = group === "L";
    resetList();
  });
  control.setAttribute("aria-pressed", String(id === group));
  $("counts").append(control);
  return [id, control];
}));
for (const [value, [title, description]] of Object.entries(statuses)) {
  option($("status"), title, value);
  $("status-guide").append(element("dt", title), element("dd", description));
}
function resetList() {
  limit = pageSize;
  renderPublic();
}
for (const id of ["search", "topic", "status"]) $(id).addEventListener("input", resetList);
$("more").addEventListener("click", () => {
  limit += pageSize;
  renderPublic(true);
});
$("role").addEventListener("change", () => { feedback(""); renderEditor(); });

const overview = document.querySelectorAll("[data-overview]");
function route() {
  const hash = location.hash;
  const showingDetail = hash.startsWith("#vorhaben/");
  for (const section of overview) section.hidden = showingDetail;
  $("detail").hidden = !showingDetail;
  if (showingDetail) {
    const heading = renderDetail(hash.slice("#vorhaben/".length));
    document.title = heading.textContent + " · Regierungsmonitor";
    heading.focus({preventScroll: true});
    $("detail").scrollIntoView();
    return;
  }
  document.title = "Regierungsmonitor · Ziselin";
  if (lastDetailId) {
    const target = hash === "#vorhaben" || hash === ""
      ? $("card-" + lastDetailId) ?? $("list-title")
      : document.getElementById(hash.slice(1));
    if (target?.matches("a, h2")) target.focus({preventScroll: true});
    target?.scrollIntoView({block: "nearest"});
    lastDetailId = undefined;
  }
}
window.addEventListener("hashchange", route);
renderPublic();
route();
renderEditor();
tick();
setInterval(tick, 1000);
