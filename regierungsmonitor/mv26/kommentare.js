"use strict";

function renderMvComments(item) {
  const service = document.querySelector('meta[name="mv-comments-api"]')?.content;
  if (!URL.canParse(service) || new URL(service).protocol !== "https:") return;
  const endpoint = new URL(service);
  endpoint.searchParams.set("goal", item.id);

  const section = element("details", "", "detail-comments");
  section.append(element("summary", "Kommentare zum Vorhaben"));
  const list = element("ul", "", "comment-list");
  const notice = element("p", "", "meta");
  notice.setAttribute("role", "status");
  const more = button("Ältere Kommentare anzeigen", () => load());
  more.hidden = true;
  section.append(list, notice, more);

  const form = element("form", "", "comment-form");
  const comment = element("textarea");
  comment.required = true;
  comment.maxLength = 2000;
  comment.rows = 4;
  const source = element("input");
  source.type = "url";
  source.maxLength = 1000;
  const commentLabel = element("label", "Dein Kommentar");
  const sourceLabel = element("label", "Quellenlink (optional)");
  commentLabel.append(comment);
  sourceLabel.append(source);
  const submit = element("button", "Zur Prüfung einreichen");
  submit.type = "submit";
  const feedback = element("p", "", "meta");
  feedback.setAttribute("role", "status");
  form.append(commentLabel, sourceLabel, element("p", "Kommentare werden vor der Veröffentlichung geprüft. Bitte gib keine personenbezogenen Daten an.", "meta"), submit, feedback);
  section.append(form);

  let next = null;
  let loaded = false;
  let loading = false;
  async function load() {
    if (loading) return;
    loading = true;
    more.disabled = true;
    notice.textContent = "Kommentare werden geladen …";
    try {
      if (next) endpoint.searchParams.set("before", next);
      const response = await fetch(endpoint, {credentials: "omit"});
      if (!response.ok) throw new Error();
      const data = await response.json();
      for (const entry of data.entries) {
        const row = element("li");
        const time = element("time", formatDate(entry.published_at), "meta");
        time.dateTime = entry.published_at;
        row.append(time, element("p", entry.body, "comment-text"));
        if (URL.canParse(entry.source_url) && ["https:", "http:"].includes(new URL(entry.source_url).protocol)) {
          const sourceLink = link("Quelle zum Kommentar", entry.source_url);
          sourceLink.rel = "noreferrer";
          row.append(sourceLink);
        }
        list.append(row);
      }
      next = data.next;
      loaded = true;
      more.hidden = !next;
      notice.textContent = list.childElementCount ? "" : "Zu diesem Vorhaben gibt es noch keine veröffentlichten Kommentare.";
    } catch {
      notice.textContent = "Kommentare sind gerade nicht verfügbar.";
      more.textContent = "Erneut versuchen";
      more.hidden = false;
    } finally {
      loading = false;
      more.disabled = false;
      if (loaded && next && !notice.textContent) more.textContent = "Ältere Kommentare anzeigen";
    }
  }

  section.addEventListener("toggle", () => {
    if (section.open && !loaded) load();
  });
  form.addEventListener("submit", async event => {
    event.preventDefault();
    if (submit.disabled) return;
    const body = comment.value.trim();
    if (!body) {
      feedback.textContent = "Bitte schreibe zuerst einen Kommentar.";
      comment.focus();
      return;
    }
    submit.disabled = true;
    feedback.textContent = "Kommentar wird übermittelt …";
    try {
      const response = await fetch(service, {
        method: "POST",
        credentials: "omit",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({goal: item.id, body, source: source.value.trim()})
      });
      const data = await response.json();
      if (!response.ok) {
        feedback.textContent = data.error || "Die Einreichung ist gerade nicht möglich.";
        return;
      }
      form.reset();
      feedback.textContent = "Danke. Dein Kommentar wartet auf Freigabe.";
    } catch {
      feedback.textContent = "Die Einreichung ist gerade nicht möglich. Dein Text steht noch im Formular.";
    } finally {
      submit.disabled = false;
    }
  });
  return section;
}
