"use strict";

const $ = id => document.getElementById(id);
const pilotAliases = typeof legacyIds === "undefined" ? {} : legacyIds;
const documentName = project.documentName ?? "Koalitionsvertrag";
const byId = new Map(project.items.map(item => [item.id, item]));
const publishedEvents = Object.entries(publishedReviews).flatMap(([item, reviews]) =>
  reviews.map(review => ({...review, item})));
const reviewTypes = new Set(["Dokumentenprüfung", "Quellenprüfung", "Haushalts- und Quellenprüfung", "Bestandsprüfung"]);
const groups = [
  ["core", "Konkrete Vorhaben", isCoreItem],
  ...["B", "P", "I", "E", "L"].map(type => [type, types[type].group, item => item.type === type]),
  ["all", "Alle Einträge", () => true]
];
const searchText = value => value.normalize("NFC").toLocaleLowerCase("de");
const searchTerms = value => value.match(/(?<![\p{L}\p{M}\p{N}])(?:mv|st)26(?:-[a-z0-9]+)*-?(?![\p{L}\p{M}\p{N}])|\d+\/\d+|[\p{L}\p{M}\p{N}]+/gu) ?? [];
const searchIndex = new Map(project.items.map(item => {
  const text = [item.title, item.promise, item.explanation, item.section,
    contractChapters[item.chapter], item.criterion].join(" ");
  return [item.id, new Set(searchTerms(searchText(text)))];
}));
const formatNumber = new Intl.NumberFormat("de-DE");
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
        key, pilotAliases[draft.item]
          ? {...draft, item: pilotAliases[draft.item], submitted: false, status: "", reason: "",
            note: [draft.note, "Entwurf aus dem Pilot. Bitte prüfe ihn anhand des aktuellen V2-Kriteriums."].filter(Boolean).join(" ")}
          : draft
      ])),
      events: saved.events.map(event => pilotAliases[event.item] ?
        {...event, item: pilotAliases[event.item], pilot: event.item} : event)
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

function link(title, href, contractItemId) {
  const node = element("a", title);
  if (href === contractUrl || href?.startsWith(contractUrl + "#")) {
    const page = href.match(/#page=(\d+)/u)?.[1] ?? "3";
    href = "#vertrag/" + page + (contractItemId ? "/" + contractItemId : "");
  }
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
  return publishedReviews[item.id]?.findLast(event => event.status) ||
    {status: "unchecked", reason: project.uncheckedReason ?? "Die erste Prüfung nach dem Kriterium des Zielregisters V2 steht aus."};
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

function renderEvent(event, showDate = true) {
  const article = element("article", "", "event");
  if (showDate) {
    const meta = isUndatedReview(event) ? "Beleglage" : formatDate(event.date) + " · " + event.type;
    article.append(element("p", meta, "meta"));
  }
  const sourceLabel = event.status === "noEvidence" ? "Geprüfte Quelle" : "Quelle";
  article.append(element("p", event.text), link(sourceLabel + " · " + event.sourceTitle, event.url, event.item),
    element("p", event.evidence, "meta"));
  if (event.relatedSources?.length) {
    const sources = element("ul", "", "source-list");
    for (const [title, url] of event.relatedSources) {
      const row = element("li");
      row.append(link(title, url, event.item));
      sources.append(row);
    }
    article.append(sources);
  }
  if (event.pilot) {
    article.append(element("p", "Lokaler Beleg aus dem Pilot · Bewertung nach V2 steht aus.", "meta"));
    if (event.status) article.append(element("p", "Frühere Begründung: " + event.reason));
  } else if (event.status) {
    article.append(badge(event.status, byId.get(event.item)));
    if (event.reason !== event.evidence) article.append(element("p", event.reason));
  }
  return article;
}

function renderPressCoverage(itemId) {
  const entries = typeof pressCoverage === "undefined" ? undefined : pressCoverage[itemId];
  if (!entries?.length) return;
  const section = element("section", "", "detail-press");
  const heading = element("h2", "Presse und Stellungnahmen");
  heading.id = "detail-press-title";
  section.setAttribute("aria-labelledby", heading.id);
  const list = element("ul", "", "press-list");
  list.setAttribute("role", "list");
  for (const entry of entries.toSorted(byDate)) {
    const row = element("li");
    const time = element("time", formatDate(entry.date));
    time.dateTime = entry.date;
    const meta = element("p", "", "meta");
    meta.append(time, " · ", entry.publisher, " · ", pressTypes[entry.type]);
    row.append(meta, link(entry.title, entry.url), element("p", entry.context));
    list.append(row);
  }
  section.append(heading, list);
  return section;
}

function showEvents(container, events) {
  container.replaceChildren(...events.map(event => renderEvent(event)));
  if (!events.length) container.append(element("p", "Zu diesem Stand liegen noch keine erfassten Belege vor."));
}

function isUndatedReview(event) {
  return reviewTypes.has(event.type) && event.date === event.reviewed;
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
  const item = byId.get(pilotAliases[id] ?? id);
  const backLabels = {"#entwicklungen": "← Zurück zur Zeitachse", "#umsetzungsstand": "← Zurück zum Statusraster",
    "#initiativen": "← Zurück zu den Initiativen"};
  const back = link(backLabels[returnView?.hash] ?? "← Zurück zum Register", returnView?.hash ?? "#vorhaben");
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
  const events = publishedEvents.filter(event => event.item === item.id);
  const localEvents = state.events.filter(event => event.item === item.id);
  const reviewed = status.reviewed;
  const evidence = element("section", "", "detail-evidence");
  evidence.append(element("h2", "Was ist bisher belegt?"));
  if (item.type === "L") {
    evidence.append(element("p", "Leitbilder geben eine politische Richtung vor."));
  } else {
    evidence.append(badge(status.status, item), element("p", status.reason),
      element("p", reviewed ? "Zuletzt geprüft am " + formatDate(reviewed) : "Noch kein Prüfdatum.", "meta"));
    if (status.url) {
      const sourceLabel = status.status === "noEvidence" ? "Geprüfte Quelle" : "Beleg";
      evidence.append(link(sourceLabel + " · " + status.sourceTitle, status.url, item.id));
    }
    if (status.open) evidence.append(element("h3", "Was fehlt noch?"), element("p", status.open));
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
  const marked = Object.keys(contractHighlights[item.id] ?? {}).map(Number);
  const linkedPages = new Set();
  for (const pages of item.pages) {
    const [first, last = first] = pages.match(/\d+/g).map(Number);
    const page = marked.find(number => number >= first && number <= last) ?? first;
    if (linkedPages.has(page)) continue;
    linkedPages.add(page);
    const row = element("li");
    const reference = item.sourceSection ? " · Abschnitt " + item.sourceSection : "";
    row.append(link(documentName + reference + " · S. " + pages, `#vertrag/${page}/${item.id}`));
    sourceList.append(row);
  }
  source.append(element("h2", project.sourceHeading ?? "Vertragsfundstellen"), sourceList);
  if (item.sources?.length) {
    const additionalSources = element("ul", "", "source-list");
    for (const [label, url] of item.sources) {
      const row = element("li");
      row.append(link(label, url, item.id));
      additionalSources.append(row);
    }
    source.append(element("h3", "Ergänzende Quellen"), additionalSources);
  }
  const chronology = element("div", "", "detail-history");
  showEvents(chronology, events.sort((a, b) => Number(isUndatedReview(a)) - Number(isUndatedReview(b)) || byDate(a, b)));
  if (localEvents.length) {
    const preview = element("details");
    const localHistory = element("div");
    showEvents(localHistory, localEvents.sort(byDate));
    preview.append(element("summary", "Lokale Vorschau"), localHistory);
    chronology.append(preview);
  }
  const intro = element("div", "", "detail-intro");
  intro.append(element("p", contractChapters[item.chapter], "eyebrow"), heading,
    element("p", [project.promiseOrigin, types[item.type].name, item.id].filter(Boolean).join(" · "), "meta"));
  const content = element("div", "", "detail-content");
  content.append(element("h2", "Worum geht es?"));
  const explanation = item.explanation ?? item.promise;
  if (explanation && explanation !== item.title) content.append(element("p", explanation));
  content.append(element("p", types[item.type].meaning, "type-context"));
  const terms = glossaryFor(item);
  if (terms.length) {
    const definitions = element("dl", "", "glossary");
    for (const [, term, definition] of terms) definitions.append(element("dt", term), element("dd", definition));
    content.append(definitions);
  }
  if (item.explanation && item.promise) {
    const register = element("details", "", "register-text");
    register.append(element("summary", "Zusage laut Zielregister"), element("p", item.promise));
    content.append(register);
  }
  const graphic = detailGraphic(item);
  if (graphic) content.append(graphic);
  content.append(measurement, source, element("h2", "Entwicklungen und Belege"), chronology);
  const press = renderPressCoverage(item.id);
  if (press) content.append(press);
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
    const review = current(item);
    const stateBadge = badge(review.status, item);
    stateBadge.id = "status-" + item.id;
    descriptions.push(stateBadge.id);
    card.append(stateBadge);
    if (review.reviewed) card.append(element("span", "Geprüft am " + formatDate(review.reviewed), "meta"));
  }
  card.setAttribute("aria-describedby", descriptions.join(" "));
  return card;
}

function renderPublic(focusNew = false) {
  const query = searchTerms(searchText($("search").value)).map(term =>
    /^(?:mv|st)26(?:-|$)/.test(term)
      ? item => searchText(item.id).startsWith(term)
      : item => searchIndex.get(item.id).has(term));
  const chapter = $("topic").value;
  renderRegisterChapter(chapter);
  const status = $("status").value;
  const [, groupLabel, matchesGroup] = groups.find(([id]) => id === group);
  const matching = project.items.filter(item => (chapter === "" || chapter === String(item.chapter)) &&
    (!status || (item.type !== "L" && current(item).status === status)) &&
    query.every(matchesTerm => matchesTerm(item)));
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
      if (chapter === "") section.append(element("h3", contractChapters[item.chapter]));
      section.append(cards);
      sections.set(item.chapter, {section, cards});
    }
    sections.get(item.chapter).cards.append(renderCard(item));
  }
  $("cards").replaceChildren(...Array.from(sections.values(), entry => entry.section));
  $("list-actions").hidden = visible.length >= filtered.length;
  if (focusNew) $("card-" + visible[limit - pageSize]?.id)?.focus({preventScroll: true});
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
    const local = state.events.findLast(event => event.item === item.id && !event.pilot && event.status);
    for (const value of Object.keys(statuses)) {
      if (value !== (local ?? current(item)).status) option(status, statusLabel(value, item), value);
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
      showEvents(body, [event]);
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
    showEvents(preview, [draft]);
    card.append(element("h4", item.title), element("p", "Prüfkriterium: " + item.criterion), preview);
    const note = field(card, "Hinweis zur Überarbeitung", "note", "textarea", null, false);
    note.maxLength = 1000;
    const actions = element("div", "", "actions");
    actions.append(button("Lokal freigeben", () => {
      const {note, submitted, ...event} = draft;
      state.events.push({...event, reviewed: new Date().toISOString()});
      delete state.drafts[key];
      const saved = save();
      renderLocalTimeline();
      renderEditor();
      feedback(saved ? "In der lokalen Vorschau freigegeben." : "Für diese Sitzung lokal freigegeben.");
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

function renderTouchStatus(status, label, items, total) {
  const details = element("details", "", "progress-status " + status);
  details.name = "progress-status";
  const summary = element("summary", "", "progress-status-summary");
  const bar = element("span", "", "progress-status-bar");
  bar.setAttribute("aria-hidden", "true");
  bar.style.setProperty("--status-share", `${(items.length / Math.max(1, total)) * 100}%`);
  summary.append(element("span", label), element("span", formatNumber.format(items.length), "progress-status-count"), bar);
  details.append(summary);

  const content = element("div", "", "progress-status-content");
  if (items.length) {
    const preview = element("ul", "", "progress-status-preview");
    for (const item of items.slice(0, 2)) {
      const row = element("li");
      const entry = link("", "#vorhaben/" + item.id);
      const title = element("span", item.title, "progress-status-title");
      entry.replaceChildren(title, element("span", contractChapters[item.chapter], "meta"));
      row.append(entry);
      preview.append(row);
    }
    const register = link("Alle Vorhaben mit diesem Status", "?art=core&status=" + encodeURIComponent(status) + "#vorhaben");
    register.className = "progress-status-register";
    register.addEventListener("click", event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      filterChapter("", "core", status);
    });
    content.append(preview, register);
  } else {
    content.append(element("p", "Derzeit gehört kein Vorhaben zu diesem Status.", "meta"));
  }
  details.append(content);
  return details;
}

function renderProgress() {
  const entries = project.items.filter(groups[0][2]);
  const order = ["done", "partial", "active", "withdrawn", "noEvidence", "unchecked"];
  const labels = {done: "Umgesetzt oder Zielwert erreicht", partial: "Teilweise erfüllt"};
  const grid = $("progress-grid");
  const readout = $("progress-readout");
  const touch = $("progress-touch");
  const checked = entries.filter(item => current(item).status !== "unchecked").length;
  const cells = [];
  for (const status of order) {
    const items = entries.filter(item => current(item).status === status);
    const label = labels[status] ?? statuses[status][0];
    if (!checked && !items.length) continue;
    if (items.length || (status !== "unchecked" && status !== "withdrawn")) {
      touch.append(renderTouchStatus(status, label, items, entries.length));
    }
    if (status !== "unchecked") {
      const key = button(label + " · " + formatNumber.format(items.length),
        () => filterChapter("", "core", status));
      key.className = "badge " + status;
      key.disabled = items.length === 0;
      const legendItem = element("li");
      legendItem.append(key);
      $("progress-legend").append(legendItem);
    }

    for (const item of items) {
      const description = item.title + " · " + statusLabel(status, item);
      const cell = link("", "#vorhaben/" + item.id);
      cell.className = "progress-cell " + status;
      cell.setAttribute("aria-label", description);
      cell.tabIndex = cells.length === 0 ? 0 : -1;
      cell.addEventListener("pointerenter", () => { readout.textContent = description; });
      cell.addEventListener("focus", () => {
        grid.querySelector('[tabindex="0"]').tabIndex = -1;
        cell.tabIndex = 0;
        readout.textContent = description;
      });
      grid.append(cell);
      cells.push(cell);
    }
  }
  $("progress-coverage").textContent = formatNumber.format(checked) + " von " +
    formatNumber.format(entries.length) + " redaktionell geprüft" +
    (checked === 0 && entries.length ? " · Noch nicht geprüft" : "");
  grid.addEventListener("pointerleave", () => {
    readout.textContent = grid.contains(document.activeElement)
      ? document.activeElement.getAttribute("aria-label") : "";
  });
  grid.addEventListener("focusout", event => {
    if (!grid.contains(event.relatedTarget)) readout.textContent = "";
  });
  grid.addEventListener("keydown", event => {
    const columns = getComputedStyle(grid).gridTemplateColumns.split(" ").length;
    const index = cells.indexOf(event.target);
    const offsets = {ArrowLeft: -1, ArrowRight: 1, ArrowUp: -columns, ArrowDown: columns,
      Home: -index, End: cells.length - index - 1};
    if (!Object.hasOwn(offsets, event.key)) return;
    event.preventDefault();
    cells[index + offsets[event.key]]?.focus();
  });
}

function createChapterSegmentRenderer() {
  const tooltip = $("chapter-tooltip");
  let touchSegment;
  let tooltipAnchor;
  const hideTooltip = () => {
    tooltip.hidden = true;
    touchSegment = undefined;
    tooltipAnchor = undefined;
  };
  function positionTooltip() {
    if (!tooltipAnchor) return;
    const anchor = tooltipAnchor.getBoundingClientRect();
    if (anchor.height === 0 || anchor.bottom <= 0 || anchor.top >= window.innerHeight) {
      hideTooltip();
      return;
    }
    const {width, height} = tooltip.getBoundingClientRect();
    const left = Math.max(8, Math.min(anchor.left, document.documentElement.clientWidth - width - 8));
    const top = anchor.bottom + height + 8 < window.innerHeight
      ? anchor.bottom + 5 : Math.max(8, anchor.top - height - 5);
    tooltip.style.left = left + "px";
    tooltip.style.top = top + "px";
  }
  function showTooltip(segment, touch = false) {
    tooltipAnchor = segment;
    tooltip.replaceChildren(element("strong", segment.dataset.heading),
      element("span", segment.dataset.description));
    if (touch) tooltip.append(element("span", "Erneut tippen, um die Einträge zu öffnen."));
    tooltip.hidden = false;
    positionTooltip();
  }
  document.addEventListener("pointerdown", event => {
    if (!event.target.closest(".chapter-segment")) hideTooltip();
  });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && !tooltip.hidden) hideTooltip();
  });
  window.addEventListener("scroll", positionTooltip, {passive: true});
  window.addEventListener("resize", positionTooltip);
  return function renderSegment(segmentData, action) {
    const {count, kind, heading, description} = segmentData;
    const segment = button("", event => {
      if (event.pointerType === "touch" && touchSegment !== segment) {
        touchSegment = segment;
        showTooltip(segment, true);
        return;
      }
      hideTooltip();
      action();
    });
    segment.className = "chapter-segment";
    segment.dataset.kind = kind;
    segment.style.flexGrow = String(count);
    segment.dataset.description = description;
    segment.dataset.heading = heading;
    segment.setAttribute("aria-label", heading + ". " + description);
    segment.addEventListener("pointerenter", event => {
      if (event.pointerType !== "touch") showTooltip(segment);
    });
    segment.addEventListener("pointerleave", () => {
      if (touchSegment !== segment && !segment.matches(":focus-visible")) hideTooltip();
    });
    segment.addEventListener("focus", () => {
      if (segment.matches(":focus-visible")) showTooltip(segment);
    });
    segment.addEventListener("blur", hideTooltip);
    return segment;
  };
}

function summarizeChapter(title, chapter) {
  const entries = project.items.filter(item => item.chapter === chapter);
  const segments = chapterCategories.map(([kind, label, matches]) => {
    const items = entries.filter(matches);
    const count = items.length;
    const checked = items.filter(item => current(item).status !== "unchecked").length;
    const fulfilled = items.filter(item => current(item).status === "done").length;
    const result = {core: "umgesetzt oder Zielwert erreicht", B: "für den Prüfzeitraum belegt",
      P: "Prüfungen abgeschlossen", I: "Schritte des Landes belegt"}[kind];
    const outcome = result ? formatNumber.format(fulfilled) + "/" + formatNumber.format(count) + " " + result : "";
    const heading = title + " · " + label;
    const description = formatNumber.format(count) + (count === 1 ? " Eintrag" : " Einträge") +
      " · " + (outcome || (kind === "L" ? "Leitbild" : "Entwicklung ohne festen Zielwert")) +
      (kind !== "L" ? " · " + formatNumber.format(checked) + " geprüft" : "");
    return {count, checked, kind, heading, description, outcome};
  });
  return {title, chapter, total: entries.length, segments};
}

function renderRegisterChapter(chapter) {
  const bar = $("register-chapter-bar");
  if (bar.dataset.chapter !== chapter) {
    bar.dataset.chapter = chapter;
    const summary = chapter === "" ? undefined : chapterRows[Number(chapter)];
    $("list-title").textContent = summary?.title ?? "Das Register";
    $("coverage").textContent = summary
      ? formatNumber.format(summary.total) + (summary.total === 1 ? " Eintrag im Kapitel" : " Einträge im Kapitel")
      : formatNumber.format(project.items.length) + " Einträge im " + (project.registerName ?? "Vertragsregister");
    const segments = summary?.segments.filter(segment => segment.count) ?? [];
    bar.hidden = !segments.length;
    bar.replaceChildren(...segments.map(segment =>
      renderChapterSegment(segment, () => selectGroup(segment.kind))));
    for (const [kind, title] of groups) {
      const control = groupButtons.get(kind);
      const count = kind === "all" ? summary?.total : summary?.segments.find(segment => segment.kind === kind)?.count;
      control.textContent = title + " · " + formatNumber.format(count ?? Number(control.dataset.total));
    }
  }
  for (const segment of bar.children) {
    segment.setAttribute("aria-pressed", String(group === segment.dataset.kind));
  }
}

function renderChapterComparison() {
  const maximum = Math.ceil(Math.max(...chapterRows.map(row => row.total)) / 50) * 50;
  const firstChapter = project.firstChapter ?? 1;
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
  const table = element("table");
  table.append(element("caption", "Einträge pro Kapitel und Art der Zusage"));
  const head = table.createTHead().insertRow();
  for (const label of ["Kapitel", "Gesamt", ...chapterCategories.map(([, label]) => label)]) {
    const heading = element("th", label);
    heading.scope = "col";
    head.append(heading);
  }
  const body = table.createTBody();
  for (const [kind, label] of chapterCategories) {
    const key = element("li");
    key.dataset.kind = kind;
    key.append(button(label, () => filterChapter("", kind)));
    $("chapter-legend").append(key);
  }
  for (const {title, chapter, total, segments} of chapterRows) {
    const row = element("div", "", "chapter-row");
    row.classList.toggle("extra-chapter", chapter < firstChapter || chapter >= firstChapter + 5);
    const name = button(title, () => filterChapter(chapter, "all"));
    name.className = "chapter-name";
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
    for (const data of segments) {
      const {count, checked, kind, heading, description, outcome} = data;
      const cell = tableRow.insertCell();
      if (!count) {
        cell.textContent = "0";
        continue;
      }
      bar.append(renderChapterSegment(data, () => filterChapter(chapter, kind)));
      const number = button(formatNumber.format(count), () => filterChapter(chapter, kind));
      number.setAttribute("aria-label", heading + ". " + description);
      cell.append(number);
      if (outcome) cell.append(element("small", outcome, "chapter-table-status"));
      if (kind !== "L") cell.append(element("small", formatNumber.format(checked) + " geprüft", "chapter-table-status"));
    }
  }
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

function filterChapter(chapter, kind, status = "") {
  $("topic").value = String(chapter);
  $("search").value = "";
  $("status").value = status;
  selectGroup(kind);
  if (location.hash !== "#vorhaben") location.hash = "#vorhaben";
  $("list-title").focus({preventScroll: true});
  $("vorhaben").scrollIntoView();
}

function timelineDevelopments(events) {
  return [...events].sort(byDate).map(event => ({
    year: event.date.slice(0, 4), id: event.item, date: event.date,
    label: formatDate(event.date), event
  }));
}

function renderTimelineEntries(container, entries) {
  const years = new Map();
  for (const entry of entries) {
    if (!years.has(entry.year)) years.set(entry.year, []);
    years.get(entry.year).push(entry);
  }
  container.replaceChildren();
  if (!entries.length) container.append(element("p", "Für diese Auswahl gibt es keine Einträge.", "section-note"));
  for (const [year, rows] of years) {
    const heading = element("h3", year, "timeline-year");
    if (Number(year) > Number(project.target.slice(0, 4))) {
      heading.append(element("span", "Nach dem Richtdatum der Wahlperiode"));
    }
    const list = element("ol", "", "timeline-list");
    for (const entry of rows) {
      const item = byId.get(entry.id);
      const row = element("li");
      const details = element("details", "", "timeline-entry");
      if (entry.anchor) details.id = entry.anchor;
      const date = element(entry.date ? "time" : "span", entry.label, "timeline-date");
      if (entry.date) date.dateTime = entry.date;
      const summary = element("summary");
      const headline = element("span", "", "timeline-headline");
      headline.append(element("strong", item?.title ?? entry.title));
      const stateLabel = entry.event?.type ?? entry.status;
      if (stateLabel) headline.append(element("span", stateLabel, "meta"));
      summary.append(date, headline);
      details.append(summary);
      details.addEventListener("toggle", () => {
        const content = element("div", "", "timeline-entry-content");
        const description = entry.event ? renderEvent(entry.event, false)
          : element("p", item ? item.explanation ?? item.promise : entry.description);
        content.append(description);
        if (item) content.append(link("Zum Vorhaben", "#vorhaben/" + item.id));
        if (entry.source) content.append(link(...entry.source));
        details.append(content);
      }, {once: true});
      row.append(details);
      list.append(row);
    }
    container.append(heading, list);
  }
  container.scrollTop = 0;
}

function initTimeline() {
  const entries = {
    deadlines: [...deadlines.map(([year, id, label, date]) => ({year, id, label, date})), ...(project.appointments ?? [])]
      .sort((a, b) => a.year.localeCompare(b.year) || Number(!a.date) - Number(!b.date)
        || (a.date ?? "").localeCompare(b.date ?? "")),
    developments: timelineDevelopments(publishedEvents.filter(event =>
      event.status !== "noEvidence" && !reviewTypes.has(event.type)))
  };
  const modes = [...document.querySelectorAll("[data-timeline-mode]")];
  const years = $("timeline-year");
  let mode = "deadlines";
  function update() {
    const rows = entries[mode].filter(entry => !years.value || entry.year === years.value);
    renderTimelineEntries($("timeline-feed"), rows);
    const labels = mode === "deadlines" ? project.deadlineLabels ?? ["ausgewählter Vertragstermin", "ausgewählte Vertragstermine"]
      : ["belegte Entwicklung", "belegte Entwicklungen"];
    const count = formatNumber.format(rows.length) + " " + labels[rows.length === 1 ? 0 : 1];
    const order = mode === "deadlines" ? "Früheste zuerst" : "Neueste zuerst";
    $("timeline-count").textContent = count + " · " + order;
  }
  function setMode(next) {
    mode = next;
    for (const control of modes) control.setAttribute("aria-pressed", String(control.dataset.timelineMode === mode));
    years.replaceChildren();
    option(years, "Alle Jahre", "");
    for (const year of new Set(entries[mode].map(entry => entry.year))) option(years, year, year);
    update();
  }
  for (const control of modes) control.addEventListener("click", () => {
    if (mode !== control.dataset.timelineMode) setMode(control.dataset.timelineMode);
  });
  years.addEventListener("change", update);
  setMode(mode);
}

function renderLocalTimeline() {
  if (!$("local-news")) return;
  $("local-news").hidden = state.events.length === 0;
  renderTimelineEntries($("news"), timelineDevelopments(state.events));
}

function updateTermCountdown() {
  if (project.dayCountdown) {
    const today = new Intl.DateTimeFormat("sv-SE", {timeZone: "Europe/Berlin"}).format(new Date());
    const days = (Date.parse(project.target) - Date.parse(today)) / 86400000;
    $("term-timer").textContent = days > 0
      ? formatNumber.format(days) + (days === 1 ? " Tag" : " Tage")
      : "Richtdatum erreicht";
    return days > 0;
  }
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
$("hero-total").textContent = formatNumber.format(project.items.length);
$("hero-core").textContent = formatNumber.format(project.items.filter(groups[0][2]).length);
const groupButtons = new Map(groups.map(([id, title, matches]) => {
  const control = button(title, () => selectGroup(id));
  control.dataset.total = project.items.filter(matches).length;
  control.dataset.kind = id;
  $("counts").append(control);
  return [id, control];
}));
for (const [value, [title, description]] of Object.entries(statuses)) {
  option($("status"), title, value);
  $("status-guide")?.append(element("dt", title), element("dd", description));
}
for (const [code, [label, meaning]] of Object.entries(measurements).reverse()) {
  const row = element("div");
  row.append(element("dt", code + " · " + label), element("dd", meaning));
  $("measurement-guide")?.append(row);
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

function renderInitiative(initiative) {
  const row = element("details", "", "initiative-row");
  const summary = element("summary", "", "initiative-summary");
  const headline = element("span", "", "initiative-headline");
  const origins = initiative.origins.map(origin => initiativeOrigins[origin]).join(", ");
  headline.append(element("span", initiative.title, "initiative-name"), element("span", origins, "meta"));
  const result = element("span", initiativeResults[initiative.result], "initiative-result");
  result.dataset.result = initiative.result;
  const date = element("time", formatDate(initiative.date), "initiative-date");
  date.dateTime = initiative.date;
  const stage = element("span", initiative.stage, "initiative-stage");
  summary.append(date, headline, stage, result);

  const content = element("div", "", "initiative-content");
  const actors = document.createDocumentFragment();
  actors.append(initiative.actors.join(", ") || "Kein Beteiligter belegt");
  if (initiative.individualApplicants?.length) {
    const names = element("details");
    names.append(element("summary", `${initiative.individualApplicants.length} unterzeichnende Abgeordnete`),
      element("p", initiative.individualApplicants.join(", ")));
    actors.append(names);
  }
  const meta = element("dl", "", "initiative-details");
  const description = element("dd");
  description.append(actors);
  meta.append(element("dt", "Themen"), element("dd", initiative.topics.map(topic => initiativeTopics[topic]).join(" · ")),
    element("dt", initiative.actorLabel ?? "Eingebracht von"), description);
  const sources = element("ul", "", "initiative-sources");
  for (const [title, href] of initiative.sources) {
    const item = element("li");
    item.append(link(title, href));
    sources.append(item);
  }
  const links = element("div", "", "initiative-links");
  links.append(link("Direktlink zur Initiative", "#initiativen/" + initiative.id));
  if (initiative.relatedItem) {
    links.append(link(project.initiativeRelatedLabel ?? "Zur Vertragszusage", "#vorhaben/" + initiative.relatedItem));
  }
  content.append(element("p", initiative.summary), meta, element("p", initiative.resultNote),
    element("h4", "Quellen"), sources, links);
  row.append(summary, content);
  return row;
}

function initInitiatives() {
  const search = $("initiative-search");
  const topic = $("initiative-topic");
  const filters = $("initiative-filters");
  const list = $("initiative-list");
  const reset = $("initiative-reset");
  const monthFormat = new Intl.DateTimeFormat("de-DE", {month: "long", year: "numeric", timeZone: "UTC"});
  const normalize = value => value.toLocaleLowerCase("de").normalize("NFD").replace(/\p{M}/gu, "").replaceAll("ß", "ss");
  let selectedOrigin = "";
  let selectedResult = "";
  const usedTopics = new Set(termInitiatives.flatMap(initiative => initiative.topics));
  for (const [value, label] of Object.entries(initiativeTopics)) {
    if (usedTopics.has(value)) topic.add(new Option(label, value));
  }
  const usedOrigins = new Set(termInitiatives.flatMap(initiative => initiative.origins));
  const originButtons = Object.entries(initiativeOrigins).filter(([value]) => usedOrigins.has(value)).map(([value, label]) => {
    const button = element("button", "", "initiative-origin-button");
    button.type = "button";
    button.dataset.origin = value;
    button.setAttribute("aria-controls", list.id);
    const count = element("span", "", "initiative-origin-count");
    button.append(element("span", label), count);
    button.addEventListener("click", () => {
      selectedOrigin = value === selectedOrigin ? "" : value;
      render();
    });
    $("initiative-origins").append(button);
    return {button, value, count};
  });
  const resultButtons = Object.entries({"": "Alle Ergebnisse", ...initiativeResults}).map(([value, label]) => {
    const button = element("button", label, "initiative-result");
    button.type = "button";
    button.dataset.result = value;
    button.setAttribute("aria-controls", list.id);
    button.addEventListener("click", () => {
      selectedResult = value === selectedResult ? "" : value;
      render();
    });
    $("initiative-results").append(button);
    return {button, value, label};
  });

  const months = new Map();
  const entries = new Map();
  for (const initiative of termInitiatives.toSorted((a, b) => b.date.localeCompare(a.date))) {
    const month = initiative.date.slice(0, 7);
    if (!months.has(month)) {
      const group = element("section", "", "initiative-month");
      group.append(element("h3", monthFormat.format(new Date(month + "-01"))));
      list.append(group);
      months.set(month, group);
    }
    const row = renderInitiative(initiative);
    months.get(month).append(row);
    const text = [initiative.title, initiative.summary, initiative.stage, initiative.resultNote,
      ...initiative.origins.map(value => initiativeOrigins[value]), ...initiative.actors,
      ...initiative.topics.map(value => initiativeTopics[value]),
      ...(initiative.individualApplicants ?? []), ...initiative.sources.map(([label]) => label)].join(" ");
    const words = new Set(searchTerms(normalize(text)));
    entries.set(initiative.id, {initiative, row, month, words});
  }

  function render() {
    const terms = searchTerms(normalize(search.value)).map(term => term === "drs" ? "drucksache" : term);
    const totals = new Map(resultButtons.map(({value}) => [value, 0]));
    const originTotals = new Map(originButtons.map(({value}) => [value, 0]));
    const visibleMonths = new Set();
    let visible = 0;
    for (const {initiative, row, month, words} of entries.values()) {
      const matches = (!topic.value || initiative.topics.includes(topic.value)) &&
        terms.every(term => words.has(term));
      const matchesOrigin = !selectedOrigin || initiative.origins.includes(selectedOrigin);
      const matchesResult = !selectedResult || initiative.result === selectedResult;
      if (matches && matchesOrigin) {
        totals.set("", totals.get("") + 1);
        totals.set(initiative.result, totals.get(initiative.result) + 1);
      }
      if (matches && matchesResult) {
        for (const value of initiative.origins) originTotals.set(value, originTotals.get(value) + 1);
      }
      row.hidden = !(matches && matchesOrigin && matchesResult);
      if (!row.hidden) {
        visibleMonths.add(month);
        visible++;
      }
    }
    for (const [month, group] of months) group.hidden = !visibleMonths.has(month);
    const largestOrigin = Math.max(1, ...originTotals.values());
    for (const {button, value, count} of originButtons) {
      const total = originTotals.get(value);
      count.textContent = formatNumber.format(total);
      button.style.setProperty("--origin-share", `${(total / largestOrigin) * 100}%`);
      button.setAttribute("aria-pressed", String(value === selectedOrigin));
    }
    for (const {button, value, label} of resultButtons) {
      button.textContent = `${label} · ${formatNumber.format(totals.get(value))}`;
      button.setAttribute("aria-pressed", String(value === selectedResult));
    }
    $("initiative-count").textContent = visible
      ? `${formatNumber.format(visible)} von ${formatNumber.format(entries.size)} Initiativen`
      : "Keine Initiative passt zu diesen Filtern.";
    reset.hidden = !terms.length && !topic.value && !selectedOrigin && !selectedResult;
  }
  function clearFilters() {
    search.value = topic.value = selectedOrigin = selectedResult = "";
    render();
  }
  search.addEventListener("input", render);
  topic.addEventListener("change", render);
  filters.addEventListener("submit", event => event.preventDefault());
  filters.addEventListener("reset", event => {
    event.preventDefault();
    clearFilters();
    search.focus();
  });
  render();
  return id => {
    const entry = entries.get(id);
    if (!entry) return;
    if (entry.row.hidden) clearFilters();
    entry.row.open = true;
    return entry.row.querySelector("summary");
  };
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
  const trigger = event.target.closest("#cards .card, .progress-cell, #progress-touch a[href^='#vorhaben/'], #entwicklungen a[href^='#vorhaben/'], #initiativen a[href^='#vorhaben/']");
  if (!trigger || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  returnView = {
    itemId: trigger.hash.slice("#vorhaben/".length),
    hash: trigger.closest("#cards") ? "#vorhaben" : trigger.closest("#umsetzungsstand") ? "#umsetzungsstand"
      : trigger.closest("#initiativen") ? "#initiativen" : "#entwicklungen",
    sourceHash: location.hash,
    scroll: window.scrollY,
    trigger
  };
});
$("more").addEventListener("click", () => {
  limit += pageSize;
  renderPublic(true);
});
$("role")?.addEventListener("change", () => { feedback(""); renderEditor(); });

const overview = document.querySelectorAll("[data-overview]");
let contractReader;
let contractReturn;
let currentContractHash;

document.querySelector("main").addEventListener("click", event => {
  const source = event.target.closest('a[href^="#vertrag/"]');
  if (!source || event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  const section = source.closest("main > section");
  if (!section) return;
  contractReturn = {hash: location.hash || "#" + section.id, section, source, scroll: window.scrollY};
});

function restoreContractSource(section) {
  const {source, scroll} = contractReturn;
  const anchor = source.isConnected ? source : [...section.querySelectorAll('a[href^="#vertrag/"]')]
    .find(link => link.getAttribute("href") === source.getAttribute("href") && link.textContent === source.textContent);
  (anchor ?? section.querySelector("h1, h2"))?.focus({preventScroll: true});
  window.scrollTo(0, scroll);
}

function showContract(hash) {
  const [, page, itemId] = hash.split("/");
  const item = itemId && byId.get(itemId);
  const opening = !currentContractHash;
  currentContractHash = hash;
  document.title = documentName + " · Regierungsmonitor";
  $("contract-back").href = contractReturn?.hash ?? (item ? `#vorhaben/${item.id}` : "#start");
  const origin = contractReturn?.section.id;
  $("contract-back-label").textContent = origin === "entwicklungen" ? "Zurück zur Zeitachse"
    : item && (!origin || origin === "detail") ? "Zurück zum Vorhaben"
      : origin === "grundlagen" ? "Zurück zu den Grundlagen" : "Zurück zum Regierungsmonitor";
  $("contract-item").hidden = !item;
  $("contract-item").textContent = item ? item.title : "";
  const number = Math.max(1, Number.parseInt(page, 10) || project.documentStartPage || 3);
  $("contract-original").href = contractUrl + "#page=" + number;
  if (opening) {
    $("contract-title").focus({preventScroll: true});
    $("vertrag").scrollIntoView();
  }
  $("contract-status").textContent = documentName + " wird geladen …";
  contractReader ??= import("./vertragsansicht.mjs");
  contractReader.then(({showPage}) => {
    if (location.hash === hash) showPage(number, item?.id, contractHighlights[item?.id] ?? {}, opening, project.documentOptions);
  }).catch(() => {
    if (location.hash === hash) $("contract-status").textContent = "Die Leseansicht konnte nicht geladen werden. Die Fundstelle lässt sich im Original-PDF öffnen.";
  });
}

function route() {
  if (location.search !== filterSearch) restoreFilters();
  const hash = location.hash;
  const showingDetail = hash.startsWith("#vorhaben/");
  const editor = $("redaktion");
  const imprint = $("impressum");
  const initiatives = $("initiativen");
  const showingEditor = Boolean(editor && hash === "#redaktion");
  const showingImprint = Boolean(imprint && (hash === "#impressum" || hash === "#methodik"));
  const showingInitiatives = Boolean(initiatives && (hash === "#initiativen" || hash.startsWith("#initiativen/")));
  const showingContract = hash === "#vertrag" || hash.startsWith("#vertrag/");
  for (const section of overview) section.hidden = showingDetail || showingEditor || showingImprint || showingInitiatives || showingContract;
  $("detail").hidden = !showingDetail;
  if (editor) editor.hidden = !showingEditor;
  if (imprint) imprint.hidden = !showingImprint;
  if (initiatives) initiatives.hidden = !showingInitiatives;
  $("vertrag").hidden = !showingContract;
  if (showingContract) {
    showContract(hash);
    return;
  }
  currentContractHash = undefined;
  if (showingDetail) {
    const itemId = hash.slice("#vorhaben/".length);
    if (returnView?.itemId !== itemId) returnView = undefined;
    const heading = renderDetail(itemId);
    document.title = heading.textContent + " · Regierungsmonitor";
    if (contractReturn?.hash === hash) {
      restoreContractSource($("detail"));
    } else {
      heading.focus({preventScroll: true});
      $("detail").scrollIntoView();
    }
    contractReturn = undefined;
    return;
  }
  if (showingEditor && !$("editor").hasChildNodes()) renderEditor();
  document.title = showingImprint ? "Impressum · Regierungsmonitor"
    : showingEditor ? "Redaktion ausprobieren · Regierungsmonitor"
    : showingInitiatives ? "Initiativen in der Wahlperiode · Regierungsmonitor" : project.title + " · Regierungsmonitor";
  const section = showingInitiatives ? initiatives : hash && $(project.anchors?.[hash.slice(1)] ?? hash.slice(1));
  const backToOrigin = returnView && (hash === returnView.hash || hash === returnView.sourceHash);
  if (contractReturn?.hash === hash) {
    restoreContractSource(contractReturn.section);
  } else if (backToOrigin) {
    const trigger = returnView.trigger.isConnected ? returnView.trigger : $("card-" + lastDetailId);
    (trigger ?? section?.querySelector("h2") ?? $("list-title")).focus({preventScroll: true});
    window.scrollTo(0, returnView.scroll);
  } else if (section) {
    const target = showingInitiatives ? openInitiative(hash.slice("#initiativen/".length))
      : hash === "#vorhaben" && lastDetailId ? $("card-" + lastDetailId) : undefined;
    (target ?? section.querySelector("h1, h2, h3"))?.focus({preventScroll: true});
    (target ?? section).scrollIntoView({block: target ? "nearest" : "start"});
  }
  lastDetailId = undefined;
  returnView = undefined;
  contractReturn = undefined;
}

function restoreFilters() {
  const filters = new URLSearchParams(location.search);
  for (const [key, id] of [["kapitel", "topic"], ["status", "status"], ["suche", "search"]]) {
    $(id).value = filters.get(key) ?? "";
    if ($(id).tagName === "SELECT" && $(id).selectedIndex === -1) $(id).value = "";
  }
  const kind = filters.get("art");
  selectGroup(kind === "U" || kind === "Z" ? "core" : kind);
}
window.addEventListener("popstate", () => {
  if (location.search !== filterSearch) restoreFilters();
});
window.addEventListener("hashchange", route);
const chapterCategories = groups.filter(([id]) => id !== "all");
const chapterRows = shortChapters.map(summarizeChapter);
const renderChapterSegment = createChapterSegmentRenderer();
restoreFilters();
renderProgress();
renderChapterComparison();
initTimeline();
const openInitiative = $("initiativen") ? initInitiatives() : undefined;
renderLocalTimeline();
route();
$("term-date").dateTime = project.target;
$("term-date").textContent = formatDate(project.target);
if (updateTermCountdown()) {
  const termInterval = setInterval(() => {
    if (!updateTermCountdown()) clearInterval(termInterval);
  }, project.dayCountdown ? 60000 : 1000);
}
