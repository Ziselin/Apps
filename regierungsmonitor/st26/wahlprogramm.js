"use strict";

const $ = id => document.getElementById(id);
const originalPdf = "https://afd-lsa.de/wp-content/uploads/2026/07/AfD_Sachsen-Anhalt_Regierungsprogramm_2026_230726-web.pdf";
const localPdf = new URL("wahlprogramm-afd-sachsen-anhalt-2026.pdf", location.href).href;
const typeNames = {
  U: "Umsetzungszusage", Z: "Zielwertzusage", B: "Bestands- oder Dauerzusage", P: "Prüfauftrag",
  I: "Politische Initiative", E: "Entwicklungsabsicht", L: "Leitbild"
};
const measurementNames = ["Kein objektiver Maßstab", "Gering", "Mittel", "Hoch", "Sehr hoch"];
const core = item => ["U", "Z"].includes(item.type) && item.measurement >= 3;
const termsOf = value => value.toLocaleLowerCase("de").match(/[\p{L}\p{N}\p{M}]+/gu) ?? [];
const items = stGoalRows.map(([id, chapter, ref, page, last, type, measurement, title, criterion]) =>
  ({id, chapter, ref, page, last, type, measurement, title, criterion,
    words: new Set(termsOf([id, title, criterion, stChapters[chapter][1]].join(" ")))}));
const byId = new Map(items.map(item => [item.id, item]));
const search = $("st-search");
const chapterSelect = $("st-chapter");
const typeSelect = $("st-type");
const register = $("st-register");
const detail = $("st-detail");
const overview = document.querySelectorAll("[data-overview]");
const count = new Intl.NumberFormat("de-DE");
let documentReader;
let returnPoint;
let previousHash = "";

function node(tag, value, className) {
  const element = document.createElement(tag);
  if (value) element.textContent = value;
  if (className) element.className = className;
  return element;
}

function anchor(text, href, className) {
  const link = node("a", text, className);
  link.href = href;
  return link;
}

for (const [index, [roman, label]] of stChapters.entries()) {
  chapterSelect.add(new Option(roman + ". " + label, String(index)));
}
for (const [key, name] of Object.entries(typeNames)) typeSelect.add(new Option(name, key));
const filters = new URLSearchParams(location.search);
search.value = filters.get("suche") ?? "";
chapterSelect.value = filters.get("kapitel") ?? "";
typeSelect.value = filters.get("art") ?? "";

function typeLabel(item) {
  return typeNames[item.type] + " · M" + item.measurement;
}

function renderRegister() {
  const query = termsOf(search.value);
  const matches = items.filter(item => (!chapterSelect.value || chapterSelect.value === String(item.chapter)) &&
    (!typeSelect.value || (typeSelect.value === "core" ? core(item) : typeSelect.value === item.type)) &&
    query.every(term => item.words.has(term)));
  const concrete = matches.filter(core).length;
  $("st-count").textContent = `${count.format(matches.length)} ${matches.length === 1 ? "Eintrag" : "Einträge"} · ${count.format(concrete)} ${concrete === 1 ? "konkretes Vorhaben" : "konkrete Vorhaben"}`;
  register.replaceChildren();
  for (const [index, [roman, label]] of stChapters.entries()) {
    const subset = matches.filter(item => item.chapter === index);
    if (!subset.length) continue;
    const group = node("details", "", "st-chapter");
    const summary = node("summary");
    summary.append(node("strong", roman + ". " + label),
      node("span", `${count.format(subset.length)} ${subset.length === 1 ? "Eintrag" : "Einträge"}`, "meta"));
    const list = node("div", "", "cards");
    for (const item of subset) {
      const card = anchor("", "#vorhaben/" + item.id, "card");
      card.id = "card-" + item.id;
      card.append(node("span", typeLabel(item), "meta"), node("strong", item.title, "card-title"));
      list.append(card);
    }
    group.open = Boolean(search.value || chapterSelect.value);
    group.append(summary, list);
    register.append(group);
  }
  if (!matches.length) register.append(node("p", "Für diese Auswahl gibt es keine Treffer."));
}

for (const control of [search, chapterSelect, typeSelect]) {
  control.addEventListener("input", () => {
    const url = new URL(location.href);
    for (const [param, value] of [["suche", search.value.trim()], ["kapitel", chapterSelect.value], ["art", typeSelect.value]]) {
      if (value) url.searchParams.set(param, value);
      else url.searchParams.delete(param);
    }
    history.replaceState(null, "", url);
    renderRegister();
  });
}

function renderDetail(item) {
  const back = anchor("← Zurück zu den Vorhaben", "#vorhaben", "view-back");
  const title = node("h1", item?.title ?? "Vorhaben nicht gefunden");
  title.id = "st-detail-title";
  title.tabIndex = -1;
  detail.replaceChildren(back);
  if (!item) {
    detail.append(title, node("p", "Der Link verweist auf keinen Eintrag im Wahlprogrammregister."));
    return title;
  }
  const [roman, chapter] = stChapters[item.chapter];
  const pages = item.page === item.last ? item.page : `${item.page}–${item.last}`;
  detail.append(
    node("p", roman + ". " + chapter, "eyebrow"),
    title,
    node("p", `Wahlversprechen der AfD · ${typeLabel(item)} · ${item.id}`, "meta"),
    node("h2", "Woran lässt sich das Vorhaben prüfen?"),
    node("p", item.criterion),
    node("p", `Messbarkeit M${item.measurement} · ${measurementNames[item.measurement]}`, "meta"),
    node("h2", "Fundstelle im Wahlprogramm"),
    anchor(`Programmabschnitt ${item.ref} · S. ${pages}`, `#vertrag/${item.page}/${item.id}`),
    node("h2", "Regierungszusage und Umsetzung"),
    node("p", "Die Übernahme durch die Landesregierung und der Umsetzungsstand sind noch zu prüfen.")
  );
  return title;
}

function showProgram(hash) {
  const [, page, itemId] = hash.split("/");
  const item = byId.get(itemId);
  const number = Math.max(1, Number.parseInt(page, 10) || 1);
  const opening = !previousHash.startsWith("#vertrag/");
  $("contract-back").href = item ? "#vorhaben/" + item.id : "#grundlagen";
  $("contract-back").textContent = item ? "← Zurück zum Vorhaben" : "← Zurück zu den Grundlagen";
  $("contract-original").href = originalPdf + "#page=" + number;
  $("contract-item").hidden = !item;
  $("contract-item").textContent = item?.title ?? "";
  $("contract-status").textContent = "Wahlprogramm wird geladen …";
  if (opening) {
    $("contract-title").focus({preventScroll: true});
    $("vertrag").scrollIntoView();
  }
  documentReader ??= import("../vertragsansicht.mjs");
  documentReader.then(({showPage}) => {
    if (location.hash === hash) showPage(number, item?.id, stSectionMarks[item?.ref] ?? {}, opening, {
      pdfUrl: localPdf, markLabel: "Überschrift des Programmabschnitts gelb markiert"
    });
  }).catch(() => {
    if (location.hash === hash) $("contract-status").textContent = "Die Leseansicht konnte nicht geladen werden. Die Quelle lässt sich im Original-PDF öffnen.";
  });
}

function route() {
  const {hash} = location;
  const showingDetail = hash.startsWith("#vorhaben/");
  const showingPdf = hash.startsWith("#vertrag/");
  for (const section of overview) section.hidden = showingDetail || showingPdf;
  detail.hidden = !showingDetail;
  $("vertrag").hidden = !showingPdf;
  document.title = "Sachsen-Anhalt 2026–2031 · Regierungsmonitor";
  if (showingPdf) {
    showProgram(hash);
  } else if (showingDetail) {
    const title = renderDetail(byId.get(hash.slice("#vorhaben/".length)));
    document.title = title.textContent + " · Regierungsmonitor Sachsen-Anhalt";
    const source = previousHash.startsWith("#vertrag/") && detail.querySelector('a[href^="#vertrag/"]');
    (source || title).focus({preventScroll: true});
    (source || detail).scrollIntoView({block: source ? "nearest" : "start"});
  } else if (hash === "#vorhaben" && returnPoint?.isConnected) {
    returnPoint.closest("details").open = true;
    returnPoint.focus({preventScroll: true});
    returnPoint.scrollIntoView({block: "nearest"});
    returnPoint = undefined;
  } else if (hash) {
    const section = $(hash.slice(1));
    section?.querySelector("h2")?.focus({preventScroll: true});
    section?.scrollIntoView();
  }
  previousHash = hash;
}

register.addEventListener("click", event => {
  const card = event.target.closest(".card");
  if (card && !event.button && !event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey) returnPoint = card;
});
window.addEventListener("hashchange", route);
renderRegister();
route();
