const form = document.getElementById("argument-form");
const question = document.querySelector('[name="question"]');
const thesis = document.querySelector('[name="thesis"]');
const parentSelect = form.elements.namedItem("parent");
const relation = form.elements.namedItem("relation");
const argument = form.elements.namedItem("argument");
const tree = document.getElementById("argument-tree");
const outlineList = document.getElementById("outline-list");
const exportButton = document.getElementById("export-argument");
const status = document.getElementById("export-status");
const cancel = document.getElementById("cancel-edit");
const points = new Map();
const outline = [];
let nextId = 1;
let editing = null;

function childrenOf(id) {
  return [...points.values()].filter((point) => point.parent === id);
}

function under(id, ancestor) {
  for (let point = points.get(id); point; point = points.get(point.parent)) {
    if (point.id === ancestor) return true;
  }
  return false;
}

function label(point) {
  return point.relation === "pro" ? "Pro" : "Contra";
}

function element(tag, text, className) {
  const node = document.createElement(tag);
  if (text) node.textContent = text;
  if (className) node.className = className;
  return node;
}

function action(text, callback, title = text) {
  const button = element("button", text, "z-ui-button compact");
  button.type = "button";
  button.title = title;
  button.setAttribute("aria-label", title);
  button.addEventListener("click", callback);
  return button;
}

function refreshParents(selected = parentSelect.value) {
  parentSelect.replaceChildren(new Option("These", ""));
  function appendChildren(id, depth) {
    for (const point of childrenOf(id)) {
      if (point.id === editing) continue;
      const shortText = point.text.replace(/\s+/g, " ").slice(0, 80);
      parentSelect.add(new Option(`${"↳ ".repeat(depth)}${label(point)} #${point.id} · ${shortText}`, point.id));
      appendChildren(point.id, depth + 1);
    }
  }
  appendChildren("", 0);
  parentSelect.value = [...parentSelect.options].some((option) => option.value === selected) ? selected : "";
}

function edit(point = null, target = "", kind = "pro") {
  editing = point?.id ?? null;
  refreshParents(point?.parent ?? target);
  relation.value = point?.relation ?? kind;
  argument.value = point?.text ?? "";
  argument.setCustomValidity("");
  const title = point ? `Punkt #${point.id} bearbeiten` : "Punkt hinzufügen";
  document.getElementById("form-title").textContent = title;
  document.getElementById("commit-point").textContent = point ? "Änderung übernehmen" : title;
  cancel.hidden = !point;
}

function addToOutline(id) {
  outline.push(id);
  render();
  document.getElementById(`outline-${id}`).focus();
}

function renderBranch(id) {
  const list = element("ul", "", "branches");
  for (const point of childrenOf(id)) {
    const item = element("li");
    const card = element("article", "", `point ${point.relation}`);
    const heading = element("strong", `${label(point)} · #${point.id}`);
    const tools = element("div", "", "form-actions");
    tools.append(
      action("Pro dazu", () => { edit(null, point.id, "pro"); argument.focus(); }, `Pro zu Punkt ${point.id} hinzufügen`),
      action("Contra dazu", () => { edit(null, point.id, "contra"); argument.focus(); }, `Contra zu Punkt ${point.id} hinzufügen`),
      action("Bearbeiten", () => { edit(point); argument.focus(); }, `Punkt ${point.id} bearbeiten`),
    );
    const include = action("In Aufbau", () => addToOutline(point.id), `Punkt ${point.id} in den Aufbau übernehmen`);
    include.id = `include-${point.id}`;
    if (outline.includes(point.id)) {
      include.textContent = "Im Aufbau";
      include.disabled = true;
    }
    tools.append(include);
    const remove = action("Entfernen", () => {
      if (childrenOf(point.id).length) return;
      points.delete(point.id);
      const index = outline.indexOf(point.id);
      if (index >= 0) outline.splice(index, 1);
      if (editing === point.id) edit();
      refreshParents();
      render();
      argument.focus();
    }, `Punkt ${point.id} entfernen`);
    if (childrenOf(point.id).length) {
      remove.disabled = true;
      remove.title = "Ordne die untergeordneten Punkte zuerst einem anderen Bezugspunkt zu.";
    }
    tools.append(remove);
    card.append(heading, element("p", point.text), tools);
    item.append(card);
    if (childrenOf(point.id).length) item.append(renderBranch(point.id));
    list.append(item);
  }
  return list;
}

function move(index, offset, id) {
  const destination = index + offset;
  [outline[index], outline[destination]] = [outline[destination], outline[index]];
  renderOutline();
  document.getElementById(`outline-${id}`).focus();
}

function renderOutline() {
  document.getElementById("outline-empty").hidden = outline.length > 0;
  outlineList.replaceChildren(...outline.map((id, index) => {
    const point = points.get(id);
    const item = element("li");
    item.id = `outline-${id}`;
    item.tabIndex = -1;
    const tools = element("div", "", "form-actions");
    const up = action("↑", () => move(index, -1, id), `Punkt ${id} nach oben`);
    const down = action("↓", () => move(index, 1, id), `Punkt ${id} nach unten`);
    up.disabled = index === 0;
    down.disabled = index === outline.length - 1;
    tools.append(up, down, action("Aus Aufbau", () => {
      outline.splice(index, 1);
      render();
      document.getElementById(`include-${id}`).focus();
    }, `Punkt ${id} aus dem Aufbau entfernen`));
    item.append(element("p", point.text), tools);
    return item;
  }));
}

function render() {
  document.getElementById("tree-thesis").textContent = thesis.value.trim() || "Noch keine These erfasst";
  tree.replaceChildren(points.size ? renderBranch("") : element("p", "Noch keine Pro- oder Contra-Punkte erfasst."));
  renderOutline();
  exportButton.disabled = !(question.value.trim() || thesis.value.trim() || points.size);
  status.textContent = "";
}

cancel.addEventListener("click", () => { edit(); argument.focus(); });
argument.addEventListener("input", () => argument.setCustomValidity(""));
form.addEventListener("submit", (event) => {
  event.preventDefault();
  const value = argument.value.trim();
  if (!value) {
    argument.setCustomValidity("Bitte gib ein Argument oder einen Einwand ein.");
    argument.reportValidity();
    return;
  }
  const target = parentSelect.value;
  if ((target && !points.has(target)) || under(target, editing)) return;
  const id = editing ?? String(nextId++);
  points.set(id, { id, parent: target, relation: relation.value, text: value });
  edit(null, target, relation.value);
  render();
  argument.focus();
});

function markdownTree(id = "", depth = 0) {
  return childrenOf(id).flatMap((point) => {
    const indent = "    ".repeat(depth);
    const value = point.text.split("\n").join(`\n${indent}  `);
    return [`${indent}- **${label(point)} #${point.id}:** ${value}`, ...markdownTree(point.id, depth + 1)];
  });
}

exportButton.addEventListener("click", () => {
  const sections = ["# Argumentationsaufbau"];
  if (question.value.trim()) sections.push(`## Fragestellung\n\n${question.value.trim()}`);
  if (thesis.value.trim()) sections.push(`## These\n\n${thesis.value.trim()}`);
  if (points.size) sections.push(`## Argumentationsbaum\n\n${markdownTree().join("\n")}`);
  if (outline.length) {
    sections.push("## Aufbau\n\n" + outline.map((id, index) => {
      const value = points.get(id).text.replace(/\n/g, "\n   ");
      return `${index + 1}. (#${id}) ${value}`;
    }).join("\n"));
  }
  const url = URL.createObjectURL(new Blob([sections.join("\n\n") + "\n"], { type: "text/markdown;charset=utf-8" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = "argumentationsaufbau.md";
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  status.textContent = "Markdown-Download gestartet.";
});

for (const input of [question, thesis]) {
  input.addEventListener("input", () => {
    document.getElementById("tree-thesis").textContent = thesis.value.trim() || "Noch keine These erfasst";
    exportButton.disabled = !(question.value.trim() || thesis.value.trim() || points.size);
    status.textContent = "";
  });
}
edit();
render();
