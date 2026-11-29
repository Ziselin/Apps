const STORAGE_KEY = "schola-grade-projects-v1";
const SESSION_KEY = "schola-grade-project-session-v1";
const EXAM_URL = "https://ziselin.com/schola/noten/";
const EXAM_HASH_PREFIX = "#pruefung=";
const DEFAULT_THRESHOLDS = [
  { grade: "1", minPercent: 92 }, { grade: "2", minPercent: 81 },
  { grade: "3", minPercent: 67 }, { grade: "4", minPercent: 50 },
  { grade: "5", minPercent: 30 }, { grade: "6", minPercent: 0 },
];

const ids = [
  "gradeApp", "menuButton", "menuCloseButton", "menuOverlay", "sideMenu", "resetScoreButton", "copyExamQrButton", "examQrStatus",
  "openEngineButton", "returnBridgeButton", "schoolTypeMenuButton", "schoolTypeMenu",
  "classLevelMenuButton", "classLevelMenu", "performanceMenuButton", "performanceMenu",
  "selectionSummary", "earnedInput", "totalInput", "percentageOutput", "scoreTrackFill",
  "inputMessage", "resultPrimary", "resultSecondary", "betterGradeOutput", "worseGradeOutput",
  "pointsNeededOutput", "pointsToWorseOutput", "boundaryList", "newProjectButton",
  "importProjectsButton", "exportProjectsButton", "projectImportInput", "projectList", "newFolderButton", "projectFolderSelect",
  "projectEmptyState", "projectEditorContent", "editorProjectTitle", "deleteProjectButton",
  "projectNameInput", "projectSchoolTypeInput", "projectClassesInput", "projectPerformanceInput", "addPercentRowButton", "percentRows",
  "pointRangeForm", "pointRangeStart", "pointRangeEnd", "pointRangeMessage", "pointTables",
];
const ui = Object.fromEntries(ids.map((id) => [id, document.getElementById(id)]));
const sharedExam = readSharedExam(location.hash);

function clone(value) { return JSON.parse(JSON.stringify(value)); }
function uid(prefix = "item") { return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`; }
function numberFrom(value) {
  const normalized = String(value ?? "").trim().replace(/\s/g, "").replace(",", ".");
  return normalized ? Number(normalized) : NaN;
}
function formatNumber(value, digits = 2) {
  return new Intl.NumberFormat("de-DE", { maximumFractionDigits: digits, minimumFractionDigits: digits }).format(value);
}
function normalizeClasses(value) {
  const list = Array.isArray(value) ? value : String(value || "").split(",");
  return [...new Set(list.map((entry) => String(entry).trim()).filter(Boolean))];
}
function normalizeThresholds(rows) {
  const source = Array.isArray(rows) && rows.length ? rows : DEFAULT_THRESHOLDS;
  return source.map((row) => ({ grade: String(row.grade ?? row.level ?? "").trim(), minPercent: Number(row.minPercent ?? 0) }))
    .filter((row) => row.grade && Number.isFinite(row.minPercent)).sort((a, b) => b.minPercent - a.minPercent);
}
function normalizeProject(raw, index = 0) {
  return {
    id: raw.id || uid("project"), name: String(raw.name || `Projekt ${index + 1}`),
    folderId: typeof raw.folderId === "string" ? raw.folderId : "",
    schoolType: String(raw.schoolType || "").trim(), classes: normalizeClasses(raw.classes), performance: String(raw.performance || raw.assessmentType || "").trim(),
    thresholds: normalizeThresholds(raw.thresholds),
    pointTables: (Array.isArray(raw.pointTables) ? raw.pointTables : []).map((table) => ({
      id: table.id || uid("table"), totalPoints: Number(table.totalPoints) || 0,
      rows: (Array.isArray(table.rows) ? table.rows : []).map((row) => ({ grade: String(row.grade || ""), minPoints: Number(row.minPoints) || 0 }))
        .filter((row) => row.grade).sort((a, b) => b.minPoints - a.minPoints),
    })).filter((table) => table.totalPoints > 0),
  };
}
function load() {
  try {
    const data = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
    if (Array.isArray(data)) return { projects: normalizeProjects(data), folders: [] };
    if (data?.version === 2 && Array.isArray(data.projects)) {
      return { projects: normalizeProjects(data.projects.map(decodeStoredProject)), folders: readFolders(data.folders) };
    }
  } catch (error) { console.warn("Projekte konnten nicht geladen werden.", error); }
  return { projects: [], folders: [] };
}
function readFolders(entries) {
  const folders = new Map();
  for (const entry of Array.isArray(entries) ? entries : []) {
    if (typeof entry?.id === "string" && entry.id && typeof entry.name === "string" && entry.name.trim()) {
      folders.set(entry.id, { id: entry.id, name: entry.name.trim() });
    }
  }
  return [...folders.values()];
}
function normalizeProjects(entries) {
  const usedIds = new Set();
  return entries.map((entry, index) => {
    const project = normalizeProject(entry, index);
    while (usedIds.has(project.id)) project.id = uid("project");
    usedIds.add(project.id);
    return project;
  });
}
function loadSession() {
  try { return JSON.parse(localStorage.getItem(SESSION_KEY) || "null") || {}; } catch (error) { return {}; }
}
const saved = loadSession();
const state = {
  ...load(), activeProjectId: saved.activeProjectId || "", bridgeProjectId: saved.bridgeProjectId || "",
  className: saved.className || "", earned: saved.earned ?? "46", total: saved.total ?? "54",
};
if (!state.projects.some((p) => p.id === state.activeProjectId)) state.activeProjectId = state.projects[0]?.id || "";
if (!state.projects.some((p) => p.id === state.bridgeProjectId)) state.bridgeProjectId = state.projects[0]?.id || "";

function activeProject() { return state.projects.find((p) => p.id === state.activeProjectId) || null; }
function bridgeProject() { return sharedExam?.project || state.projects.find((p) => p.id === state.bridgeProjectId) || null; }
function encodeStoredProject(project) {
  const grades = [...new Set(project.pointTables.flatMap((column) => column.rows.map((row) => row.grade)))];
  const gradeIndices = new Map(grades.map((grade, index) => [grade, index]));
  const { pointTables, ...details } = project;
  return {
    ...details,
    grades,
    columns: pointTables.map(({ totalPoints, rows }) => [
      totalPoints,
      ...rows.flatMap(({ grade, minPoints }) => [gradeIndices.get(grade), minPoints]),
    ]),
  };
}
function decodeStoredProject({ grades, columns, ...details }) {
  const pointTables = columns.map(([totalPoints, ...values]) => {
    const rows = [];
    for (let index = 0; index < values.length; index += 2) {
      rows.push({ grade: grades[values[index]], minPoints: values[index + 1] });
    }
    return { totalPoints, rows };
  });
  return { ...details, pointTables };
}
function save() {
  if (sharedExam) return;
  localStorage.setItem(SESSION_KEY, JSON.stringify({ activeProjectId: state.activeProjectId, bridgeProjectId: state.bridgeProjectId, className: state.className, earned: state.earned, total: state.total }));
  localStorage.setItem(STORAGE_KEY, JSON.stringify({
    version: 2,
    folders: state.folders,
    projects: state.projects.map(encodeStoredProject),
  }));
}
function setWorkspace(mode) {
  ui.gradeApp.classList.toggle("workspace-mode-engine", mode === "engine");
  ui.gradeApp.classList.toggle("workspace-mode-bridge", mode !== "engine");
  if (mode === "engine") renderEngine(); else renderBridge();
}
function closeSelectionMenus(except = null) {
  [[ui.schoolTypeMenuButton, ui.schoolTypeMenu], [ui.classLevelMenuButton, ui.classLevelMenu], [ui.performanceMenuButton, ui.performanceMenu]].forEach(([button, menu]) => {
    if (menu !== except) { menu.hidden = true; button.setAttribute("aria-expanded", "false"); }
  });
}
function toggleMenu(button, menu) {
  const opening = menu.hidden; closeSelectionMenus(menu); menu.hidden = !opening; button.setAttribute("aria-expanded", String(opening));
}
function menuItem(label, selected, action) {
  const button = document.createElement("button"); button.type = "button"; button.className = `selection-menu-item${selected ? " is-selected" : ""}`;
  button.textContent = label; button.setAttribute("aria-checked", String(selected));
  button.addEventListener("click", () => { action(); closeSelectionMenus(); renderBridge(); save(); });
  return button;
}
function renderMenus() {
  let project = bridgeProject(); ui.schoolTypeMenu.replaceChildren();
  if (!state.projects.length) ui.schoolTypeMenu.append(menuItem("Noch kein Profil", true, () => setWorkspace("engine")));
  const schoolTypes = [...new Set(state.projects.map((entry) => entry.schoolType).filter(Boolean))];
  schoolTypes.forEach((schoolType) => ui.schoolTypeMenu.append(menuItem(schoolType, schoolType === project?.schoolType, () => {
    const match = state.projects.find((entry) => entry.schoolType === schoolType); state.bridgeProjectId = match?.id || ""; state.className = match?.classes[0] || "";
  })));
  ui.schoolTypeMenuButton.querySelector("span").textContent = project?.schoolType || "Schulart";
  ui.classLevelMenu.replaceChildren();
  const sameSchool = state.projects.filter((entry) => entry.schoolType === project?.schoolType);
  const classes = [...new Set(sameSchool.flatMap((entry) => entry.classes))];
  if (!classes.length) ui.classLevelMenu.append(menuItem("Alle Klassen", true, () => { state.className = ""; }));
  classes.forEach((className) => ui.classLevelMenu.append(menuItem(className, className === state.className, () => {
    state.className = className; const match = sameSchool.find((entry) => !entry.classes.length || entry.classes.includes(className)); if (match) state.bridgeProjectId = match.id;
  })));
  if (classes.length && !classes.includes(state.className)) state.className = classes[0];
  ui.classLevelMenuButton.querySelector("span").textContent = state.className || "Klasse";
  project = bridgeProject();
  const matchingClass = state.projects.filter((entry) => entry.schoolType === project?.schoolType && (!entry.classes.length || entry.classes.includes(state.className)));
  ui.performanceMenu.replaceChildren();
  matchingClass.forEach((entry) => ui.performanceMenu.append(menuItem(entry.performance || entry.name, entry.id === state.bridgeProjectId, () => { state.bridgeProjectId = entry.id; })));
  ui.performanceMenuButton.querySelector("span").textContent = project?.performance || "Leistungsart";
}
function findPointTable(project, total) {
  return project?.pointTables.find((table) => table.totalPoints === total) || null;
}
function calculationRows(project, total) {
  const table = findPointTable(project, total);
  return table ? { mode: "points", rows: [...table.rows].sort((a, b) => b.minPoints - a.minPoints) }
    : { mode: "percent", rows: [...(project?.thresholds || [])].sort((a, b) => b.minPercent - a.minPercent) };
}
function evaluate(project, earned, total) {
  const config = calculationRows(project, total);
  if (!config.rows.length) return { ...config, grade: "–", index: -1 };
  const found = config.rows.findIndex((row) => config.mode === "points" ? earned >= row.minPoints : (earned / total * 100) >= row.minPercent);
  const index = found < 0 ? config.rows.length - 1 : found;
  return { ...config, grade: config.rows[index]?.grade || "–", index };
}
function requiredPoints(row, mode, total) { return mode === "points" ? row.minPoints : Math.ceil((row.minPercent / 100) * total - 1e-9); }
function nextWorseResult(project, result, earned, total) {
  const current = result.rows[result.index];
  if (!current || result.index >= result.rows.length - 1) return null;

  const threshold = result.mode === "points" ? current.minPoints : current.minPercent * total / 100;
  // The cutoff is inclusive. Find the highest half-point score strictly below it.
  const lowerScore = (Math.ceil(threshold * 2 - 1e-9) - 1) / 2;
  if (lowerScore < 0 || lowerScore >= earned) return null;
  const lowerResult = evaluate(project, lowerScore, total);
  if (lowerResult.grade === result.grade) return null;
  return { grade: lowerResult.grade, distance: earned - lowerScore };
}
const pointDistanceFormat = new Intl.NumberFormat("de-DE", { maximumFractionDigits: 6 });
function readSharedExam(hash) {
  if (!hash.startsWith(EXAM_HASH_PREFIX)) return null;
  try {
    const [version, title, total, mode, thresholds] = JSON.parse(decodeURIComponent(hash.slice(EXAM_HASH_PREFIX.length)));
    if (version !== 1 || typeof title !== "string" || !Number.isFinite(total) || total <= 0 ||
        !["points", "percent"].includes(mode) || !Array.isArray(thresholds) || !thresholds.length) return null;
    if (!thresholds.every((row) => Array.isArray(row) && typeof row[0] === "string" && row[0].trim() &&
        Number.isFinite(row[1]) && row[1] >= 0 && row[1] <= (mode === "points" ? total : 100))) return null;
    const rows = thresholds.map(([grade, minimum]) =>
      mode === "points" ? { grade, minPoints: minimum } : { grade, minPercent: minimum }
    );
    return {
      total,
      project: {
        name: title || "Leistungsüberprüfung",
        thresholds: mode === "percent" ? rows : [],
        pointTables: mode === "points" ? [{ totalPoints: total, rows }] : [],
      },
    };
  } catch {
    return null;
  }
}

function examLink(project, total) {
  const { mode, rows } = calculationRows(project, total);
  const thresholds = rows.map((row) => [row.grade, mode === "points" ? row.minPoints : row.minPercent]);
  const hash = EXAM_HASH_PREFIX + encodeURIComponent(JSON.stringify([1, project.name, total, mode, thresholds]));
  return readSharedExam(hash) ? EXAM_URL + hash : null;
}

function renderQrPng(link) {
  const code = qrcode(0, "M");
  code.addData(link);
  code.make();
  const modules = code.getModuleCount();
  const margin = 4;
  const scale = 8;
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = (modules + margin * 2) * scale;
  const context = canvas.getContext("2d");
  context.fillStyle = "#fff";
  context.fillRect(0, 0, canvas.width, canvas.height);
  context.fillStyle = "#000";
  for (let row = 0; row < modules; row++) {
    for (let column = 0; column < modules; column++) {
      if (code.isDark(row, column)) context.fillRect((column + margin) * scale, (row + margin) * scale, scale, scale);
    }
  }
  return canvas;
}

function showQrStatus(message) {
  ui.examQrStatus.textContent = message;
  ui.examQrStatus.hidden = false;
}

async function copyExamQr() {
  const link = examLink(bridgeProject(), numberFrom(state.total));
  if (!link) return;
  let canvas;
  try {
    canvas = renderQrPng(link);
  } catch {
    showQrStatus("Für diese Notengrenzen konnte kein QR-Code erzeugt werden.");
    return;
  }
  try {
    if (!navigator.clipboard?.write || typeof ClipboardItem !== "function") throw new Error();
    const png = new Promise((resolve, reject) => {
      canvas.toBlob((blob) => blob ? resolve(blob) : reject(new Error()), "image/png");
    });
    await navigator.clipboard.write([new ClipboardItem({ "image/png": png })]);
    showQrStatus("QR-Code kopiert.");
  } catch {
    const download = document.createElement("a");
    download.href = canvas.toDataURL("image/png");
    download.download = "notenrechner-qr.png";
    download.textContent = "QR-Code als PNG herunterladen";
    showQrStatus("Kopieren nicht verfügbar. ");
    ui.examQrStatus.append(download);
  }
}

function renderBridge() {
  if (!sharedExam) renderMenus();
  ui.earnedInput.value = state.earned; ui.totalInput.value = state.total;
  const project = bridgeProject(), earned = numberFrom(state.earned), total = numberFrom(state.total);
  ui.copyExamQrButton.disabled = !project || !Number.isFinite(total) || total <= 0 || !examLink(project, total);
  const valid = project && Number.isFinite(earned) && Number.isFinite(total) && total > 0 && earned >= 0 && earned <= total;
  const percent = valid ? earned / total * 100 : 0;
  ui.percentageOutput.textContent = `${formatNumber(percent)} %`; ui.scoreTrackFill.style.width = `${Math.max(0, Math.min(100, percent))}%`;
  ui.inputMessage.textContent = !project ? "Legen Sie zuerst ein Projekt in den Einstellungen an." : sharedExam && !state.earned ? "Gib deine erreichten Punkte ein." : !valid ? "Bitte gültige Punktwerte eingeben." : "";
  ui.selectionSummary.textContent = sharedExam ? project.name : project ? [project.schoolType, state.className, project.performance].filter(Boolean).join(" · ") : "Kein Profil ausgewählt";
  ui.boundaryList.replaceChildren();
  if (!valid) {
    ui.resultPrimary.textContent = "–"; ui.resultSecondary.textContent = project ? "Keine Berechnung" : "Kein Projekt";
    [ui.betterGradeOutput, ui.worseGradeOutput, ui.pointsNeededOutput, ui.pointsToWorseOutput].forEach((node) => { node.textContent = "–"; });
  }
  const result = valid ? evaluate(project, earned, total) : calculationRows(project, total);
  if (valid || sharedExam) {
    ui.resultSecondary.textContent = result.mode === "points"
      ? `Punktetabelle für ${formatNumber(total, Number.isInteger(total) ? 0 : 2)} Gesamtpunkte`
      : "Allgemeine Prozentgrenzen";
  }
  if (!valid && !sharedExam) return;
  if (valid) {
    ui.resultPrimary.textContent = result.grade;
    const better = result.rows[result.index - 1];
    const worse = nextWorseResult(project, result, earned, total);
    ui.betterGradeOutput.textContent = better?.grade || "–";
    ui.pointsNeededOutput.textContent = better
      ? `${pointDistanceFormat.format(Math.max(0, requiredPoints(better, result.mode, total) - earned))} P.`
      : "–";
    ui.worseGradeOutput.textContent = worse?.grade || "–";
    ui.pointsToWorseOutput.textContent = worse ? `${pointDistanceFormat.format(worse.distance)} P.` : "–";
  }
  result.rows.forEach((row) => {
    const item = document.createElement("div"); item.className = "boundary-item";
    const threshold = requiredPoints(row, result.mode, total); item.innerHTML = `<strong>${escapeHtml(row.grade)}</strong><span>ab ${formatNumber(threshold, Number.isInteger(threshold) ? 0 : 2)} Punkten</span>`;
    if (row.grade === result.grade) item.classList.add("is-current"); ui.boundaryList.append(item);
  });
}
function escapeHtml(value) { const span = document.createElement("span"); span.textContent = String(value); return span.innerHTML; }
const projectCards = new Map();
let draggedProject = null;

function makeFolderDropTarget(target, folderId) {
  target.addEventListener("dragover", (event) => {
    if (!draggedProject || draggedProject.folderId === folderId) return;
    event.preventDefault();
    event.dataTransfer.dropEffect = "move";
    target.classList.add("is-drop-target");
  });
  target.addEventListener("dragleave", (event) => {
    if (!target.contains(event.relatedTarget)) target.classList.remove("is-drop-target");
  });
  target.addEventListener("drop", (event) => {
    if (!draggedProject) return;
    event.preventDefault();
    target.classList.remove("is-drop-target");
    const project = draggedProject;
    draggedProject = null;
    moveProject(project, folderId);
  });
}

function moveProject(project, folderId) {
  if (project.folderId === folderId) return;
  if (folderId && !state.folders.some((folder) => folder.id === folderId)) return;
  const previousFolderId = project.folderId;
  project.folderId = folderId;
  try {
    save();
  } catch (error) {
    project.folderId = previousFolderId;
    ui.projectFolderSelect.value = activeProject()?.folderId || "";
    window.alert(`Projekt konnte nicht verschoben werden: ${error.message}`);
    return;
  }
  ui.projectFolderSelect.value = activeProject()?.folderId || "";
  renderProjectList();
}

function renderProjectList() {
  ui.projectList.replaceChildren();
  projectCards.clear();
  const folderLists = new Map();
  for (const folder of state.folders) {
    const group = document.createElement("section");
    group.className = "project-folder";
    makeFolderDropTarget(group, folder.id);
    const heading = document.createElement("strong");
    heading.textContent = folder.name;
    const count = state.projects.filter((entry) => entry.folderId === folder.id).length;
    const countLabel = document.createElement("small");
    countLabel.className = "project-folder-count";
    countLabel.textContent = count;
    countLabel.setAttribute("aria-label", `${count} Profile`);
    heading.append(" ", countLabel);
    const header = document.createElement("div");
    header.className = "project-folder-header";
    const button = document.createElement("button");
    button.type = "button";
    button.className = "secondary-button";
    button.textContent = "Exportieren";
    button.setAttribute("aria-label", `Ordner „${folder.name}“ exportieren`);
    button.addEventListener("click", () => exportProjects(folder));
    const list = document.createElement("div");
    list.className = "project-folder-list";
    folderLists.set(folder.id, list);
    header.append(heading, button);
    group.append(header, list);
    ui.projectList.append(group);
  }
  if (!state.projects.length && !state.folders.length) { const empty = document.createElement("p"); empty.className = "profile-browser-empty"; empty.textContent = "Noch keine Einzelprojekte."; ui.projectList.append(empty); }
  const rootDropTarget = document.createElement("div");
  rootDropTarget.className = "project-root-drop";
  rootDropTarget.textContent = "Auf die oberste Ebene verschieben";
  rootDropTarget.hidden = true;
  makeFolderDropTarget(rootDropTarget, "");
  state.projects.forEach((entry) => {
    const button = document.createElement("button"); button.type = "button"; button.className = `project-card${entry.id === state.activeProjectId ? " is-active" : ""}`;
    const selected = entry.id === state.activeProjectId;
    if (selected) button.setAttribute("aria-current", "true");
    button.innerHTML = `<span class="project-card-name">${escapeHtml(entry.name || "Unbenanntes Projekt")}</span><span class="project-card-type">${escapeHtml(entry.performance || entry.schoolType)}</span>`;
    button.addEventListener("click", () => { selectEditorProject(entry.id); save(); });
    button.draggable = state.folders.length > 0;
    button.addEventListener("dragstart", (event) => {
      draggedProject = entry;
      event.dataTransfer.effectAllowed = "move";
      event.dataTransfer.setData("text/plain", entry.name);
      button.classList.add("is-dragging");
      rootDropTarget.hidden = !entry.folderId;
    });
    button.addEventListener("dragend", () => {
      draggedProject = null;
      rootDropTarget.hidden = true;
      button.classList.remove("is-dragging");
      ui.projectList.querySelectorAll(".is-drop-target").forEach((target) => target.classList.remove("is-drop-target"));
    });
    projectCards.set(entry.id, button);
    (folderLists.get(entry.folderId) || ui.projectList).append(button);
  });
  ui.projectList.append(rootDropTarget);
}
function selectEditorProject(id) {
  if (state.activeProjectId !== id) {
    ui.pointRangeForm.reset();
    ui.pointRangeMessage.textContent = "";
  }
  state.activeProjectId = id;
  renderEngine();
}
function renderEngine() {
  const project = activeProject();
  renderProjectList();
  ui.projectEmptyState.hidden = Boolean(project); ui.projectEditorContent.hidden = !project; if (!project) return;
  ui.editorProjectTitle.textContent = project.name; ui.projectNameInput.value = project.name; ui.projectSchoolTypeInput.value = project.schoolType; ui.projectClassesInput.value = project.classes.join(", "); ui.projectPerformanceInput.value = project.performance;
  ui.projectFolderSelect.replaceChildren(new Option("Oberste Ebene", ""), ...state.folders.map(
    (folder) => new Option(folder.name, folder.id)
  ));
  ui.projectFolderSelect.value = state.folders.some((folder) => folder.id === project.folderId) ? project.folderId : "";
  renderPercentRows(project); renderPointTables(project);
}
function inputField(value, label, type = "text") {
  const input = document.createElement("input"); input.type = type; input.value = value; input.setAttribute("aria-label", label);
  if (type === "number") { input.step = "any"; input.inputMode = "decimal"; } return input;
}
function removeButton(label, action) {
  const button = document.createElement("button"); button.type = "button"; button.className = "row-remove-button"; button.textContent = "×"; button.setAttribute("aria-label", label); button.addEventListener("click", action); return button;
}
function renderPercentRows(project) {
  ui.percentRows.replaceChildren();
  project.thresholds.forEach((row, index) => {
    const line = document.createElement("div"); line.className = "editable-row percent-grid";
    const grade = inputField(row.grade, "Note"), percent = inputField(row.minPercent, "Mindestprozent", "number"); percent.min = "0"; percent.max = "100";
    grade.addEventListener("change", () => {
      row.grade = grade.value.trim();
      save();
      renderPointTables(project);
      renderBridge();
    });
    percent.addEventListener("change", () => {
      row.minPercent = Math.max(0, Math.min(100, numberFrom(percent.value) || 0));
      percent.value = row.minPercent;
      save();
      renderBridge();
    });
    line.append(grade, percent, removeButton("Prozentgrenze entfernen", () => { project.thresholds.splice(index, 1); persistAndRender(); })); ui.percentRows.append(line);
  });
}
function renderPointTables(project) {
  ui.pointTables.replaceChildren();
  const columns = [...project.pointTables].sort((a, b) => a.totalPoints - b.totalPoints);
  if (!columns.length) {
    const note = document.createElement("p");
    note.className = "point-table-empty";
    note.textContent = "Ohne Punktespalten gelten die allgemeinen Prozentgrenzen.";
    ui.pointTables.append(note);
    return;
  }

  const grades = [...new Set([
    ...project.thresholds.map((row) => row.grade),
    ...columns.flatMap((column) => column.rows.map((row) => row.grade)),
  ].filter(Boolean))];
  for (let offset = 0; offset < columns.length; offset += 10) {
    const block = columns.slice(offset, offset + 10);
    const wrapper = document.createElement("div");
    wrapper.className = "point-matrix-scroll";
    const table = document.createElement("table");
    table.className = "point-matrix";
    table.setAttribute("aria-label", "Mindestpunkte nach Note und Gesamtpunktzahl");
    const header = table.createTHead().insertRow();
    matrixHeading(header, "Note", "col");
    for (const column of block) {
      const total = pointLabel(column.totalPoints);
      const heading = matrixHeading(header, total, "col");
      heading.append(removeButton(`Spalte für ${total} Gesamtpunkte entfernen`, () => {
        if (!window.confirm(`Punktespalte für ${total} Gesamtpunkte entfernen?`)) return;
        project.pointTables = project.pointTables.filter((entry) => entry !== column);
        persistAndRender();
      }));
    }
    const body = table.createTBody();
    for (const grade of grades) {
      const line = body.insertRow();
      matrixHeading(line, grade, "row");
      for (const column of block) {
        const row = column.rows.find((entry) => entry.grade === grade);
        const input = inputField(row ? pointLabel(row.minPoints) : "", `Note ${grade} bei ${pointLabel(column.totalPoints)} Gesamtpunkten`);
        input.inputMode = "decimal";
        input.placeholder = "–";
        input.addEventListener("change", () => {
          const points = numberFrom(input.value);
          if (!Number.isFinite(points) || points < 0 || points > column.totalPoints) {
            input.value = row ? pointLabel(row.minPoints) : "";
            ui.pointRangeMessage.textContent = `Bitte Mindestpunkte zwischen 0 und ${pointLabel(column.totalPoints)} eingeben.`;
            return;
          }
          if (row) row.minPoints = points;
          else column.rows.push({ grade, minPoints: points });
          input.value = pointLabel(points);
          ui.pointRangeMessage.textContent = "";
          save();
          renderBridge();
        });
        line.insertCell().append(input);
      }
    }
    wrapper.append(table);
    ui.pointTables.append(wrapper);
  }
}

function pointLabel(points) {
  return String(points).replace(".", ",");
}

function matrixHeading(row, label, scope) {
  const heading = document.createElement("th");
  heading.scope = scope;
  heading.textContent = label;
  row.append(heading);
  return heading;
}
function persistAndRender() { save(); renderEngine(); renderBridge(); }
function createProject() {
  const project = normalizeProject({ id: uid("project"), name: `Projekt ${state.projects.length + 1}`, classes: [], thresholds: clone(DEFAULT_THRESHOLDS), pointTables: [] });
  while (state.projects.some((entry) => entry.id === project.id)) project.id = uid("project");
  state.projects.push(project);
  if (!state.bridgeProjectId) state.bridgeProjectId = project.id;
  selectEditorProject(project.id);
  save();
  renderBridge();
  requestAnimationFrame(() => { ui.projectNameInput.focus(); ui.projectNameInput.select(); });
}
function exportProjects(folder = null) {
  const projects = folder ? state.projects.filter((project) => project.folderId === folder.id) : state.projects;
  const folders = folder ? [folder] : state.folders;
  const blob = new Blob([JSON.stringify({ schema: "ziselin-noten-projects-v1", folders, projects }, null, 2)], { type: "application/json" });
  const name = folder?.name.replace(/[<>:"/\\|?*]/g, "-") || "notenprojekte";
  const link = document.createElement("a"); link.href = URL.createObjectURL(blob); link.download = `${name}.json`; link.click(); URL.revokeObjectURL(link.href);
}
async function importProjects(file) {
  try {
    const parsed = JSON.parse(await file.text()), incoming = Array.isArray(parsed) ? parsed : parsed.projects;
    if (!Array.isArray(incoming)) throw new Error("Keine Projektliste gefunden.");
    const folderIds = new Map(readFolders(parsed.folders).map((folder) => [
      folder.id, { id: uid("folder"), name: folder.name },
    ]));
    const projects = normalizeProjects(incoming.map((project) => ({
      ...project, id: uid("project"), folderId: folderIds.get(project.folderId)?.id || "",
    })));
    const before = { projects: state.projects, folders: state.folders };
    state.projects = [...state.projects, ...projects];
    state.folders = [...state.folders, ...folderIds.values()];
    try { save(); } catch (error) { Object.assign(state, before); throw error; }
    selectEditorProject(projects[0]?.id || state.activeProjectId);
    if (!state.bridgeProjectId) state.bridgeProjectId = projects[0]?.id || "";
    save();
    renderBridge();
  } catch (error) { window.alert(`Import nicht möglich: ${error.message}`); }
}
ui.openEngineButton.addEventListener("click", () => setWorkspace("engine")); ui.returnBridgeButton.addEventListener("click", () => setWorkspace("bridge")); ui.newProjectButton.addEventListener("click", createProject);
ui.newFolderButton.addEventListener("click", () => {
  const name = window.prompt("Name des neuen Ordners")?.trim();
  if (!name) return;
  state.folders.push({ id: uid("folder"), name });
  persistAndRender();
});
ui.projectFolderSelect.addEventListener("change", () => {
  const project = activeProject();
  if (project) moveProject(project, ui.projectFolderSelect.value);
});
ui.deleteProjectButton.addEventListener("click", () => {
  const project = activeProject(); if (!project || !window.confirm(`„${project.name}“ wirklich löschen?`)) return;
  state.projects = state.projects.filter((entry) => entry.id !== project.id);
  selectEditorProject(state.projects[0]?.id || "");
  if (state.bridgeProjectId === project.id) state.bridgeProjectId = state.projects[0]?.id || "";
  save();
  renderBridge();
});
ui.projectNameInput.addEventListener("input", () => { const project = activeProject(); if (!project) return; project.name = ui.projectNameInput.value; ui.editorProjectTitle.textContent = project.name || "Unbenanntes Projekt"; save(); });
function editProjectDetails() {
  const project = activeProject();
  if (!project) return;
  project.schoolType = ui.projectSchoolTypeInput.value.trim();
  project.classes = normalizeClasses(ui.projectClassesInput.value);
  project.performance = ui.projectPerformanceInput.value.trim();
  save();
  renderBridge();
}
for (const field of [ui.projectSchoolTypeInput, ui.projectClassesInput, ui.projectPerformanceInput]) {
  field.addEventListener("input", editProjectDetails);
}
// Update the list in place so blurring an input cannot discard a pending card click.
ui.projectEditorContent.addEventListener("change", () => {
  for (const entry of state.projects) {
    const card = projectCards.get(entry.id);
    if (!card) continue;
    card.children[0].textContent = entry.name || "Unbenanntes Projekt";
    card.children[1].textContent = entry.performance || entry.schoolType;
  }
});
ui.addPercentRowButton.addEventListener("click", () => { const project = activeProject(); if (!project) return; project.thresholds.push({ grade: "", minPercent: 0 }); persistAndRender(); });
ui.pointRangeForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const project = activeProject();
  if (!project) return;

  const start = numberFrom(ui.pointRangeStart.value);
  const hasEnd = Boolean(ui.pointRangeEnd.value.trim());
  const end = hasEnd ? numberFrom(ui.pointRangeEnd.value) : start;
  if (!Number.isFinite(start) || start <= 0 || (hasEnd &&
      (!Number.isSafeInteger(start) || !Number.isSafeInteger(end) || end < start || end - start >= 100))) {
    ui.pointRangeMessage.textContent = "Bitte eine positive Gesamtpunktzahl oder einen Bereich mit bis zu 100 ganzen Gesamtpunktzahlen eingeben.";
    return;
  }

  const thresholds = project.thresholds.filter((row) => row.grade).sort((a, b) => b.minPercent - a.minPercent);
  if (!thresholds.length) {
    ui.pointRangeMessage.textContent = "Bitte zuerst mindestens eine Prozentgrenze mit Note eintragen.";
    return;
  }

  const requestedCount = hasEnd ? end - start + 1 : 1;
  const previousColumns = project.pointTables;
  const columns = previousColumns.slice();
  const requestedTotals = [];
  for (let offset = 0; offset < requestedCount; offset++) {
    const totalPoints = start + offset;
    requestedTotals.push(totalPoints);
    if (columns.find((column) => column.totalPoints === totalPoints)) continue;
    const rows = thresholds.map(({ grade, minPercent }) => ({
      grade,
      minPoints: Math.min(totalPoints, Math.ceil(totalPoints * minPercent / 50 - 1e-9) / 2),
    }));
    columns.push({ id: uid("table"), totalPoints, rows });
  }
  const added = columns.length - previousColumns.length;
  project.pointTables = columns;
  try {
    save();
    const storedData = JSON.parse(localStorage.getItem(STORAGE_KEY));
    const storedProject = storedData.projects.find((entry) => entry.id === project.id);
    const storedColumns = storedProject?.columns ?? [];
    const savedCount = requestedTotals.filter((total) =>
      storedColumns.some(([storedTotal]) => storedTotal === total)
    ).length;
    if (savedCount !== requestedCount) {
      throw new Error(`${savedCount} von ${requestedCount} angefragten Spalten gespeichert`);
    }
  } catch (error) {
    project.pointTables = previousColumns;
    renderEngine();
    ui.pointRangeMessage.textContent = `Punktetabelle für „${project.name}“ konnte nicht gespeichert werden: ${error.message}.`;
    return;
  }
  renderEngine();
  renderBridge();
  ui.pointRangeMessage.textContent = added
    ? `${added} Punktespalten in „${project.name}“ erzeugt.`
    : `„${project.name}“ enthält bereits alle ${requestedCount} Spalten von ${start} bis ${end}.`;
});
ui.importProjectsButton.addEventListener("click", () => ui.projectImportInput.click()); ui.projectImportInput.addEventListener("change", () => { const file = ui.projectImportInput.files?.[0]; if (file) importProjects(file); ui.projectImportInput.value = ""; }); ui.exportProjectsButton.addEventListener("click", () => exportProjects());
ui.schoolTypeMenuButton.addEventListener("click", () => toggleMenu(ui.schoolTypeMenuButton, ui.schoolTypeMenu)); ui.classLevelMenuButton.addEventListener("click", () => toggleMenu(ui.classLevelMenuButton, ui.classLevelMenu)); ui.performanceMenuButton.addEventListener("click", () => toggleMenu(ui.performanceMenuButton, ui.performanceMenu));
document.addEventListener("click", (event) => { if (!event.target.closest(".selection-menu-shell")) closeSelectionMenus(); });
ui.earnedInput.addEventListener("input", () => { state.earned = ui.earnedInput.value; save(); renderBridge(); }); ui.totalInput.addEventListener("input", () => { state.total = ui.totalInput.value; save(); renderBridge(); });
ui.copyExamQrButton.addEventListener("click", copyExamQr);
ui.resetScoreButton.addEventListener("click", () => { state.earned = ""; state.total = sharedExam ? pointLabel(sharedExam.total) : ""; save(); renderBridge(); ui.earnedInput.focus(); });
function setMenu(open) { ui.sideMenu.setAttribute("aria-hidden", String(!open)); ui.sideMenu.inert = !open; ui.menuOverlay.hidden = !open; ui.menuButton.setAttribute("aria-expanded", String(open)); }
ui.menuButton.addEventListener("click", () => setMenu(ui.sideMenu.getAttribute("aria-hidden") === "true")); ui.menuCloseButton.addEventListener("click", () => setMenu(false)); ui.menuOverlay.addEventListener("click", () => setMenu(false));
document.addEventListener("keydown", (event) => { if (event.key === "Escape") { setMenu(false); closeSelectionMenus(); } });
if (sharedExam) {
  state.earned = "";
  state.total = pointLabel(sharedExam.total);
  ui.totalInput.readOnly = true;
  document.querySelector(".selection-menu").hidden = true;
  ui.menuButton.hidden = true;
  ui.openEngineButton.hidden = true;
  ui.copyExamQrButton.hidden = true;
} else {
  renderEngine();
  if (location.hash.startsWith(EXAM_HASH_PREFIX)) showQrStatus("Dieser QR-Link enthält kein gültiges Notenprofil.");
}
setWorkspace("bridge");
