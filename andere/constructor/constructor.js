const form = document.getElementById("argument-form");
const exportButton = document.getElementById("export-argument");
const status = document.getElementById("export-status");
const fields = [
  ["question", "Fragestellung"],
  ["thesis", "These"],
  ["reason", "Begründung"],
  ["objection", "Einwand"],
  ["response", "Erwiderung"],
];

function syncExportButton() {
  exportButton.disabled = !fields.some(([name]) => form.elements[name].value.trim());
}

form.addEventListener("input", () => {
  syncExportButton();
  status.textContent = "";
});
window.addEventListener("pageshow", syncExportButton);

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const sections = fields.flatMap(([name, heading]) => {
    const text = form.elements[name].value.trim();
    return text ? [`## ${heading}\n\n${text}`] : [];
  });
  if (!sections.length) return;

  const content = ["# Argumentationskette", ...sections].join("\n\n") + "\n";
  const url = URL.createObjectURL(new Blob([content], { type: "text/markdown;charset=utf-8" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = "argumentationskette.md";
  document.body.append(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  status.textContent = "Markdown-Download gestartet.";
});

syncExportButton();
