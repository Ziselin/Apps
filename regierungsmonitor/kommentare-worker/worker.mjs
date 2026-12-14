import goals from "./ziele.generated.json" with {type: "json"};
import {countries, renderAdmin} from "./admin.mjs";

const publicOrigin = "https://ziselin.com";
const statuses = new Set(["pending", "published", "rejected"]);
const pageSize = 30;
const bodyLimit = 12_000;

function reply(body, status = 200, headers = {}) {
  return new Response(body, {
    status,
    headers: {
      "Cache-Control": "no-store",
      "Content-Type": "text/plain; charset=utf-8",
      "X-Content-Type-Options": "nosniff",
      ...headers
    }
  });
}

function json(body, status = 200) {
  return reply(JSON.stringify(body), status, {
    "Content-Type": "application/json; charset=utf-8",
    "Access-Control-Allow-Origin": publicOrigin
  });
}

async function readBody(request) {
  const reader = request.body?.getReader();
  if (!reader) return null;
  const decoder = new TextDecoder();
  let size = 0;
  let body = "";
  while (true) {
    const {value, done} = await reader.read();
    if (done) return body + decoder.decode();
    size += value.byteLength;
    if (size > bodyLimit) {
      await reader.cancel();
      return null;
    }
    body += decoder.decode(value, {stream: true});
  }
}

function cursor(value) {
  if (value === null) return Number.MAX_SAFE_INTEGER;
  const number = Number(value);
  return /^\d+$/.test(value) && Number.isSafeInteger(number) && number > 0 ? number : null;
}

function normaliseLink(value) {
  if (value == null || value === "") return null;
  if (typeof value !== "string" || value.length > 1000 || !URL.canParse(value)) return false;
  const url = new URL(value);
  if (!["http:", "https:"].includes(url.protocol) || url.username || url.password) return false;
  return url.href;
}

function page(results) {
  const entries = results.slice(0, pageSize);
  return {entries, next: results.length > pageSize ? entries.at(-1).id : null};
}

async function readComments(url, env) {
  const goal = url.searchParams.get("goal");
  const before = cursor(url.searchParams.get("before"));
  if (!Object.hasOwn(goals, goal) || before === null) return json({error: "Ungültiges Vorhaben oder Seitenziel."}, 400);
  const {results} = await env.DB.prepare(
    "SELECT id, body, source_url, reviewed_at AS published_at FROM comments " +
    "WHERE goal = ? AND status = 'published' AND id < ? ORDER BY id DESC LIMIT ?"
  ).bind(goal, before, pageSize + 1).all();
  return json(page(results));
}

async function rateKey(secret, ip, date) {
  const encoder = new TextEncoder();
  const key = await crypto.subtle.importKey("raw", encoder.encode(secret), {name: "HMAC", hash: "SHA-256"}, false, ["sign"]);
  const bytes = await crypto.subtle.sign("HMAC", key, encoder.encode(date + "|" + ip));
  return Array.from(new Uint8Array(bytes), byte => byte.toString(16).padStart(2, "0")).join("");
}

async function submitComment(request, env) {
  if (request.headers.get("Origin") !== publicOrigin) return json({error: "Einreichung bitte im Regierungsmonitor öffnen."}, 403);
  if (request.headers.get("Content-Type")?.split(";")[0] !== "application/json") {
    return json({error: "Ungültiges Datenformat."}, 415);
  }
  const raw = await readBody(request);
  if (raw === null) return json({error: "Die Einreichung ist zu groß."}, 413);
  let input;
  try { input = JSON.parse(raw); } catch { return json({error: "Ungültige Einreichung."}, 400); }
  const body = typeof input?.body === "string" ? input.body.trim() : "";
  const source = normaliseLink(typeof input?.source === "string" ? input.source.trim() : input?.source);
  if (!Object.hasOwn(goals, input?.goal) || !body || body.length > 2000 || source === false) {
    return json({error: "Bitte prüfe den Kommentar und den optionalen Quellenlink."}, 400);
  }
  const ip = request.headers.get("CF-Connecting-IP");
  if (!env.COMMENT_RATE_SECRET || !ip) return json({error: "Die Einreichung ist vorübergehend nicht verfügbar."}, 503);
  const now = new Date().toISOString();
  const key = await rateKey(env.COMMENT_RATE_SECRET, ip, now.slice(0, 10));
  const result = await env.DB.prepare(
    "INSERT INTO comments (goal, country, body, source_url, created_at, rate_key) " +
    "SELECT ?, ?, ?, ?, ?, ? WHERE (SELECT COUNT(*) FROM comments WHERE rate_key = ?) < 5 " +
    "AND (SELECT COUNT(*) FROM comments WHERE rate_key IS NOT NULL AND created_at >= ?) < 150"
  ).bind(input.goal, goals[input.goal], body, source, now, key, key, now.slice(0, 10)).run();
  if (result.meta.changes === 0) return json({error: "Das Tageslimit für Einreichungen ist erreicht. Bitte versuche es später erneut."}, 429);
  return json({received: true}, 201);
}

async function publicRequest(request, url, env) {
  if (request.method === "OPTIONS") {
    if (request.headers.get("Origin") !== publicOrigin) return reply(null, 403);
    return reply(null, 204, {
      "Access-Control-Allow-Origin": publicOrigin,
      "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type"
    });
  }
  if (request.method === "GET") return readComments(url, env);
  if (request.method === "POST") return submitComment(request, env);
  return json({error: "Methode nicht verfügbar."}, 405);
}

async function passwordMatches(request, email, expected) {
  const encoded = request.headers.get("Authorization")?.match(/^Basic ([A-Za-z0-9+/=]+)$/i)?.[1];
  if (!encoded || encoded.length > 1024 || !/^[a-f0-9]{64}$/.test(expected ?? "")) return false;
  let credentials;
  try { credentials = atob(encoded); } catch { return false; }
  const separator = credentials.indexOf(":");
  if (separator <= 0 || credentials.slice(0, separator).toLowerCase() !== email) return false;
  const digest = new Uint8Array(await crypto.subtle.digest("SHA-256",
    new TextEncoder().encode(credentials.slice(separator + 1))));
  let difference = 0;
  for (const [index, byte] of digest.entries()) {
    difference |= byte ^ Number.parseInt(expected.slice(2 * index, 2 * index + 2), 16);
  }
  return difference === 0;
}

async function adminRequest(request, url, env, access) {
  const denied = "Diese Ansicht ist für die Redaktion geschützt.";
  const email = env.ADMIN_EMAIL?.trim().toLowerCase();
  if (!email) return reply(denied, 403);
  if (env.ACCESS_AUDIENCE) {
    if (access?.aud !== env.ACCESS_AUDIENCE || (await access.getIdentity())?.email?.toLowerCase() !== email) {
      return reply(denied, 403);
    }
  } else {
    if (!env.ADMIN_PASSWORD_SHA256) return reply(denied, 403);
    if (!(await passwordMatches(request, email, env.ADMIN_PASSWORD_SHA256))) {
      return reply(denied, 401, {"WWW-Authenticate": 'Basic realm="Regierungsmonitor Redaktion", charset="UTF-8"'});
    }
  }
  const status = url.searchParams.get("status") ?? "pending";
  const country = url.searchParams.get("land") ?? "";
  const before = cursor(url.searchParams.get("before"));
  if (!statuses.has(status) || before === null || (country && !Object.hasOwn(countries, country))) {
    return reply("Ungültige Auswahl.", 400);
  }
  const countryFilter = country ? " AND country = ?" : "";
  const countryArgs = country ? [country] : [];
  if (request.method === "GET") {
    const {results} = await env.DB.prepare(
      "SELECT id, goal, country, body, source_url, created_at FROM comments WHERE status = ? AND id < ?" +
      countryFilter + " ORDER BY id DESC LIMIT ?"
    ).bind(status, before, ...countryArgs, pageSize + 1).all();
    return reply(renderAdmin({
      status, country, ...page(results), result: url.searchParams.get("result"),
      before: url.searchParams.has("before") ? before : null
    }), 200, {
      "Content-Type": "text/html; charset=utf-8",
      "Content-Security-Policy": "default-src 'none'; style-src 'unsafe-inline'; frame-ancestors 'none'; base-uri 'none'; form-action 'self'",
      "Referrer-Policy": "no-referrer",
      "X-Robots-Tag": "noindex"
    });
  }
  if (request.method !== "POST") return reply("Methode nicht verfügbar.", 405);
  if (request.headers.get("Origin") !== url.origin) return reply("Aktion bitte auf der Admin-Seite ausführen.", 403);
  if (request.headers.get("Content-Type")?.split(";")[0] !== "application/x-www-form-urlencoded") {
    return reply("Ungültiges Datenformat.", 415);
  }
  const raw = await readBody(request);
  if (raw === null) return reply("Die Anfrage ist zu groß.", 413);
  const form = new URLSearchParams(raw);
  const id = form.get("id") && cursor(form.get("id"));
  const action = form.get("action");
  const next = action === "publish" && status === "pending" ? "published"
    : action === "reject" && status !== "rejected" ? "rejected" : null;
  if (!id || !next) return reply("Ungültige Aktion.", 400);
  const result = await env.DB.prepare(
    "UPDATE comments SET status = ?, reviewed_at = ? WHERE id = ? AND status = ?" + countryFilter
  ).bind(next, new Date().toISOString(), id, status, ...countryArgs).run();
  const redirect = new URL("/admin", url);
  redirect.searchParams.set("status", status);
  if (country) redirect.searchParams.set("land", country);
  if (before !== Number.MAX_SAFE_INTEGER) redirect.searchParams.set("before", before);
  redirect.searchParams.set("result", result.meta.changes ? next : "already-reviewed");
  return reply(null, 303, {Location: redirect.href});
}

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    const isPublic = url.pathname === "/api/comments";
    try {
      if (isPublic) return await publicRequest(request, url, env);
      if (url.pathname === "/admin" || url.pathname === "/admin/") {
        return await adminRequest(request, url, env, ctx.access);
      }
      return reply("Seite nicht gefunden.", 404);
    } catch (error) {
      console.error("Kommentare", error.name);
      return isPublic ? json({error: "Kommentare sind vorübergehend nicht verfügbar."}, 503)
        : reply("Die Redaktion ist vorübergehend nicht erreichbar.", 503);
    }
  },
  async scheduled(_event, env) {
    const today = new Date().toISOString().slice(0, 10);
    await env.DB.prepare(
      "UPDATE comments SET rate_key = NULL WHERE rate_key IS NOT NULL AND created_at < ?"
    ).bind(today).run();
  }
};
