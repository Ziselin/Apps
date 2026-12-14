const labels = {pending: "Zur Sichtung", published: "Veröffentlicht", rejected: "Ausgeblendet"};
export const countries = {
  mv: {name: "Mecklenburg-Vorpommern", route: "mv26"},
  st: {name: "Sachsen-Anhalt", route: "st26"}
};
const messages = {
  published: "Der Kommentar wurde veröffentlicht.",
  rejected: "Der Kommentar ist ausgeblendet.",
  "already-reviewed": "Der Kommentar wurde inzwischen anderweitig bearbeitet."
};
const entity = {"&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"};
const escape = value => String(value).replace(/[&<>"']/g, char => entity[char]);
const date = new Intl.DateTimeFormat("de-DE", {dateStyle: "medium", timeStyle: "short", timeZone: "Europe/Berlin"});

function adminUrl(status, country, before) {
  const params = new URLSearchParams({status});
  if (country) params.set("land", country);
  if (before) params.set("before", before);
  return escape("/admin?" + params);
}

function renderComment(comment, status, formUrl) {
  const {id, goal, country, body, source_url: source, created_at: submitted} = comment;
  const {name, route} = countries[country];
  const url = "https://ziselin.com/regierungsmonitor/" + route + "/#vorhaben/" + encodeURIComponent(goal);
  const link = source ? `<p><a href="${escape(source)}" rel="noreferrer">Eingereichte Quelle öffnen</a></p>` : "";
  const actions = status === "rejected" ? "" : `<form method="post" action="${formUrl}">
      <input type="hidden" name="id" value="${id}">
      ${status === "pending" ? '<button name="action" value="publish">Freigeben</button>' : ""}
      <button name="action" value="reject">${status === "pending" ? "Ablehnen" : "Ausblenden"}</button>
    </form>`;
  return `<article>
    <header><span class="country">${name}</span> <a href="${escape(url)}">${escape(goal)}</a>
      <time datetime="${escape(submitted)}">${date.format(new Date(submitted))}</time></header>
    <p class="comment">${escape(body)}</p>${link}${actions}
  </article>`;
}

export function renderAdmin({status, country, entries, next, result, before}) {
  const tabs = Object.entries(labels).map(([key, title]) =>
    `<a href="${adminUrl(key, country)}"${key === status ? ' aria-current="page"' : ""}>${title}</a>`).join("");
  const filters = [["", "Alle Bundesländer"], ...Object.entries(countries).map(([key, {name}]) => [key, name])];
  const countryTabs = filters.map(([key, name]) =>
    `<a href="${adminUrl(status, key)}"${key === country ? ' aria-current="page"' : ""}>${name}</a>`).join("");
  const formUrl = adminUrl(status, country, before);
  return `<!doctype html>
<html lang="de">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Kommentare prüfen · Regierungsmonitor</title>
  <style>
    body{margin:0;background:#f5f2eb;color:#173246;font:1rem/1.5 system-ui,sans-serif}
    main{max-width:48rem;margin:auto;padding:2rem 1rem}
    h1{font:700 clamp(2rem,6vw,3rem)/1.07 Georgia,serif;margin:.65rem 0 1.3rem}
    a{color:#006d64;text-underline-offset:.2em}
    nav,article header,form{display:flex;flex-wrap:wrap;gap:.55rem 1rem}
    nav{margin-bottom:1.25rem}
    nav [aria-current]{font-weight:750;text-decoration-thickness:2px}
    article{background:#fffcf6;border-top:2px solid #006d64;padding:1rem;margin:0 0 1rem}
    article time{color:#4b606c}
    .country{background:#e5eee7;padding:0 .4rem}
    .comment{white-space:pre-wrap;overflow-wrap:anywhere}
    button{font:inherit;padding:.45rem .8rem;background:#fff;border:1px solid #006d64;border-radius:.2rem;color:#006d64;cursor:pointer}
    button[value=publish]{color:#fff;background:#006d64}
  </style>
</head>
<body>
<main>
  <a href="https://ziselin.com/regierungsmonitor/">Zum Regierungsmonitor</a>
  <h1>Kommentare prüfen</h1>
  <nav aria-label="Kommentarstatus">${tabs}</nav>
  <nav aria-label="Nach Bundesland filtern">${countryTabs}</nav>
  ${Object.hasOwn(messages, result) ? `<p role="status">${messages[result]}</p>` : ""}
  ${entries.length ? entries.map(comment => renderComment(comment, status, formUrl)).join("") : "<p>In dieser Ansicht liegen keine Kommentare vor.</p>"}
  ${next ? `<a href="${adminUrl(status, country, next)}">Ältere Kommentare</a>` : ""}
</main>
</body>
</html>`;
}
