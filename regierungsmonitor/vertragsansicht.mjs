import {GlobalWorkerOptions, TextLayer, getDocument} from "./vendor/pdfjs/pdf.mjs";

GlobalWorkerOptions.workerSrc = new URL("./vendor/pdfjs/pdf.worker.mjs", import.meta.url).href;
const defaultPdfUrl = new URL("./koalitionsvertrag-mv-2026-2031.pdf", import.meta.url).href;
const form = document.getElementById("contract-page-form");
const input = document.getElementById("contract-page");
const previous = document.getElementById("contract-prev");
const next = document.getElementById("contract-next");
const paper = document.getElementById("contract-paper");
const status = document.getElementById("contract-status");
const zoom = document.getElementById("contract-zoom");
const documentPromises = new Map();
let current;
let resize;

function goTo(number) {
  if (!current || location.hash !== current.hash || !Number.isInteger(number) || number < 1 || number > current.total ||
      number === current.number) return;
  const suffix = current.itemId ? "/" + current.itemId : "";
  location.replace(current.pageRoute + number + suffix);
}

form.addEventListener("submit", event => {
  event.preventDefault();
  goTo(input.valueAsNumber);
});
previous.addEventListener("click", () => goTo(current.number - 1));
next.addEventListener("click", () => goTo(current.number + 1));
zoom.addEventListener("click", () => {
  const enlarged = paper.classList.toggle("contract-enlarged");
  zoom.setAttribute("aria-pressed", String(enlarged));
});

function highlight(page, rectangles) {
  for (const [left, top, right, bottom] of rectangles) {
    const mark = document.createElement("span");
    mark.className = "contract-mark";
    mark.setAttribute("aria-hidden", "true");
    mark.style.left = `${left * 100}%`;
    mark.style.top = `${top * 100}%`;
    mark.style.width = `${(right - left) * 100}%`;
    mark.style.height = `${(bottom - top) * 100}%`;
    page.append(mark);
  }
}

export async function showPage(requested, itemId, highlights, opening, {
  pdfUrl = defaultPdfUrl, markLabel = "Vertragsstelle gelb markiert", pageRoute = "#vertrag/"
} = {}) {
  const hash = location.hash;
  const view = {hash, itemId, pageRoute};
  current = view;
  const isCurrent = () => current === view && location.hash === hash;
  if (opening) {
    paper.classList.remove("contract-enlarged");
    zoom.setAttribute("aria-pressed", "false");
  }
  paper.setAttribute("aria-busy", "true");
  try {
    if (!documentPromises.has(pdfUrl)) {
      const pending = getDocument({url: pdfUrl, useWasm: false, isEvalSupported: false}).promise.catch(error => {
        documentPromises.delete(pdfUrl);
        throw error;
      });
      documentPromises.set(pdfUrl, pending);
    }
    const pdf = await documentPromises.get(pdfUrl);
    if (!isCurrent()) return;
    const number = Math.min(requested, pdf.numPages);
    Object.assign(view, {number, total: pdf.numPages});
    const page = await pdf.getPage(number);
    if (!isCurrent()) return;

    const viewport = page.getViewport({scale: 1});
    const bitmap = page.getViewport({scale: 2});
    const sheet = document.createElement("div");
    sheet.className = "contract-page";
    sheet.setAttribute("role", "region");
    sheet.setAttribute("aria-label", `${document.getElementById("contract-title").textContent}, Seite ${number}`);
    sheet.style.aspectRatio = `${viewport.width} / ${viewport.height}`;
    const canvas = document.createElement("canvas");
    canvas.width = Math.ceil(bitmap.width);
    canvas.height = Math.ceil(bitmap.height);
    canvas.setAttribute("aria-hidden", "true");
    sheet.append(canvas);
    highlight(sheet, highlights[number] ?? []);
    const text = document.createElement("div");
    text.className = "contract-text-layer";
    sheet.append(text);
    const layer = new TextLayer({textContentSource: page.streamTextContent(), container: text, viewport});
    await Promise.all([
      page.render({canvas, viewport: bitmap}).promise,
      layer.render()
    ]);
    if (!isCurrent()) return;

    resize?.disconnect();
    paper.replaceChildren(sheet);
    const scaleText = () => text.style.setProperty("--total-scale-factor", sheet.clientWidth / viewport.width);
    scaleText();
    resize = new ResizeObserver(scaleText);
    resize.observe(sheet);
    input.value = number;
    input.max = pdf.numPages;
    document.getElementById("contract-original").hash = "page=" + number;
    document.getElementById("contract-page-total").textContent = `von ${pdf.numPages}`;
    previous.disabled = number === 1;
    next.disabled = number === pdf.numPages;
    form.hidden = false;
    zoom.hidden = false;
    const marked = sheet.querySelector(".contract-mark");
    status.textContent = marked ? `Seite ${number} · ${markLabel}` :
      itemId ? `Seite ${number} · Keine Markierung auf dieser Seite` : `Seite ${number}`;
    if (marked) marked.scrollIntoView({block: "center", inline: "nearest"});
    else if (!opening) sheet.scrollIntoView({block: "start"});
  } catch {
    if (!isCurrent()) return;
    paper.replaceChildren();
    form.hidden = true;
    zoom.hidden = true;
    status.textContent = "Die Leseansicht konnte nicht geladen werden. Die Fundstelle lässt sich im Original-PDF öffnen.";
  } finally {
    if (isCurrent()) paper.removeAttribute("aria-busy");
  }
}
