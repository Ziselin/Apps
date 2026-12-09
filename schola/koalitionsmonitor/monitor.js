"use strict";

const $ = id => document.getElementById(id);
const statuses = {
  unchecked: ["Noch nicht geprüft", "Die Redaktion hat den Stand noch nicht bewertet."],
  noEvidence: ["Kein Umsetzungsschritt belegt", "Eine dokumentierte Prüfung hat bisher keinen Umsetzungsschritt ergeben."],
  active: ["In Arbeit", "Ein konkreter Umsetzungsschritt ist belegt."],
  partial: ["Teilweise umgesetzt", "Ein abgrenzbarer Teil ist nachweislich erfüllt."],
  done: ["Umgesetzt", "Das vorab formulierte Prüfkriterium ist belegt."],
  withdrawn: ["Aufgegeben oder zurückgenommen", "Eine Quelle belegt die Aufgabe oder Rücknahme."]
};
const storageKey = "ziselin-monitor-" + project.id;
let state = {drafts: {}, events: []};
try {
  const saved = JSON.parse(localStorage.getItem(storageKey));
  if (saved?.drafts && Array.isArray(saved.events)) state = saved;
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
  const events = state.events.filter(event => event.item === item.id);
  return events.findLast(event => event.status) || {status: "unchecked", reason: "Die erste Prüfung steht aus."};
}

function badge(status) {
  return element("span", statuses[status][0], "badge " + status);
}

function showEvents(container, events, showItem) {
  container.replaceChildren();
  if (!events.length) container.append(element("p", "Es liegen noch keine veröffentlichten Entwicklungen vor."));
  for (const event of events) {
    const article = element("article", "", "event");
    const item = project.items.find(item => item.id === event.item);
    article.append(element("p", formatDate(event.date) + " · " + event.type, "meta"));
    if (showItem) article.append(link(item.title, "#vorhaben/" + item.id));
    article.append(element("p", event.text), link("Quelle · " + event.sourceTitle, event.url), element("p", event.evidence, "meta"));
    if (event.status) article.append(badge(event.status), element("p", event.reason));
    container.append(article);
  }
}

function renderDetail(item) {
  const panel = $("detail");
  panel.hidden = !item;
  panel.replaceChildren();
  if (!item) return;
  const status = current(item);
  const heading = element("h2", item.title);
  heading.tabIndex = -1;
  const events = state.events.filter(event => event.item === item.id).sort(byDate);
  const chronology = element("div");
  showEvents(chronology, events, false);
  panel.append(link("Zur Übersicht", "#vorhaben"), heading,
    element("h3", "Was wurde vereinbart?"), element("p", item.summary),
    link("Koalitionsvertrag · Seite " + item.page, contractUrl + "#page=" + item.page),
    element("h3", "Wo steht das Vorhaben?"), badge(status.status), element("p", status.reason),
    element("p", "Prüfkriterium: " + item.criterion),
    element("p", events.length ? "Zuletzt geprüft am " + formatDate(events.reduce((a, b) => a.reviewed > b.reviewed ? a : b).reviewed) : "Noch kein Prüfdatum.", "meta"),
    element("h3", "Was ist passiert?"), chronology);
}

function byDate(a, b) { return b.date.localeCompare(a.date); }

function renderPublic() {
  const query = $("search").value.trim().toLocaleLowerCase("de");
  const filtered = project.items.filter(item =>
    (!$("topic").value || item.topic === $("topic").value) &&
    (!$("status").value || current(item).status === $("status").value) &&
    [item.title, item.summary].join(" ").toLocaleLowerCase("de").includes(query));
  $("coverage").textContent = project.items.length + " ausgewählte Vorhaben";
  $("result-count").textContent = filtered.length ? filtered.length + " Treffer" : "Keine passenden Vorhaben.";
  $("counts").replaceChildren(...Object.keys(statuses).map(status => {
    const count = project.items.filter(item => current(item).status === status).length;
    return element("span", count + " " + statuses[status][0], "badge " + status);
  }));
  $("cards").replaceChildren(...filtered.map(item => {
    const card = element("article", "", "card");
    const title = element("h3");
    title.append(link(item.title, "#vorhaben/" + item.id));
    const latest = state.events.filter(event => event.item === item.id).at(-1);
    card.append(element("p", item.topic + " · Vertrag S. " + item.page, "meta"), title,
      element("p", item.summary), badge(current(item).status),
      element("p", latest ? "Geprüft am " + formatDate(latest.reviewed) : "Prüfung steht aus", "meta"));
    return card;
  }));
  showEvents($("news"), [...state.events].sort(byDate).slice(0, 5), true);
  renderDetail(project.items.find(item => location.hash === "#vorhaben/" + item.id));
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
  const items = project.items.filter(item => item.topic !== "Familie");
  const pick = field(container, "Vorhaben", "item", "select");
  for (const item of items) {
    const draft = state.drafts[item.id];
    option(pick, item.title + (draft ? " · " + (draft.submitted ? "Eingereicht" : "Entwurf") : ""), item.id);
  }
  const form = element("form");
  pick.addEventListener("change", () => edit());
  container.append(form);

  function edit() {
    const item = items.find(item => item.id === pick.value);
    const draft = state.drafts[item.id];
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
    for (const [value, [label]] of Object.entries(statuses)) {
      if (value !== current(item).status) option(status, label, value);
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
      state.drafts[item.id] = read();
      pick.selectedOptions[0].textContent = item.title + " · Entwurf";
      feedback(save() ? "Entwurf gespeichert." : "Entwurf bleibt bis zum Schließen der Seite im Speicher.");
    };
    form.onsubmit = event => {
      event.preventDefault();
      const draft = validate();
      if (!draft) return;
      state.drafts[item.id] = {...draft, submitted: true};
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
  const submissions = Object.values(state.drafts).filter(draft => draft.submitted);
  if (!submissions.length) container.append(element("p", "Zurzeit wartet keine Entwicklung auf Prüfung."));
  for (const draft of submissions) {
    const item = project.items.find(item => item.id === draft.item);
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
      delete state.drafts[item.id];
      const saved = save();
      renderPublic();
      renderEditor();
      feedback(saved ? "In der lokalen öffentlichen Ansicht freigegeben." : "Für diese Sitzung lokal freigegeben.");
    }), button("Mit Hinweis zurückgeben", () => {
      if (!note.value.trim()) { feedback("Bitte beschreibe kurz, was überarbeitet werden soll."); note.focus(); return; }
      state.drafts[item.id] = {...draft, submitted: false, note: note.value.trim()};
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

for (const topic of new Set(project.items.map(item => item.topic))) option($("topic"), topic, topic);
for (const [value, [title, description]] of Object.entries(statuses)) {
  option($("status"), title, value);
  $("status-guide").append(element("dt", title), element("dd", description));
}
for (const id of ["search", "topic", "status"]) $(id).addEventListener("input", renderPublic);
$("role").addEventListener("change", () => { feedback(""); renderEditor(); });
function route() {
  renderPublic();
  if (!$("detail").hidden) $("detail").querySelector("h2").focus();
}
window.addEventListener("hashchange", route);
route();
renderEditor();
tick();
setInterval(tick, 1000);
