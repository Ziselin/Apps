import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {DatabaseSync} from "node:sqlite";
import {test} from "node:test";
import worker from "./worker.mjs";

const origin = "https://ziselin.com";
const service = "https://comments.example.workers.dev";
const goal = "MV26-03-073";
const stGoal = "ST26-01-013";

function setup(t, beforeMigration) {
  const sqlite = new DatabaseSync(":memory:");
  t.after(() => sqlite.close());
  sqlite.exec(readFileSync(new URL("./migrations/0001_kommentare.sql", import.meta.url), "utf8"));
  beforeMigration?.(sqlite);
  sqlite.exec(readFileSync(new URL("./migrations/0002_bundeslaender.sql", import.meta.url), "utf8"));
  const DB = {
    prepare(sql) {
      const statement = sqlite.prepare(sql);
      return {
        bind(...args) {
          return {
            all: () => ({results: statement.all(...args)}),
            run: () => ({meta: statement.run(...args)})
          };
        }
      };
    }
  };
  const env = {DB, ACCESS_AUDIENCE: "redaktion", ADMIN_EMAIL: "admin@example.test", COMMENT_RATE_SECRET: "test-secret"};
  const access = {aud: "redaktion", getIdentity: async () => ({email: env.ADMIN_EMAIL})};
  const request = (path, init = {}, ctx = {}) => worker.fetch(new Request(service + path, init), env, ctx);
  const submit = (body, extra = {}) => request("/api/comments", {
    method: "POST",
    headers: {Origin: origin, "Content-Type": "application/json", "CF-Connecting-IP": "192.0.2.1"},
    body: JSON.stringify({goal, body, ...extra})
  });
  const moderate = (action, status = "pending", trusted = true, country = "", id = 1) =>
    request("/admin?status=" + status + (country ? "&land=" + country : ""), {
    method: "POST",
    headers: {Origin: trusted ? service : origin},
    body: new URLSearchParams({action, id: String(id)})
  }, {access});
  const published = async (item = goal) => {
    const response = await request("/api/comments?goal=" + item);
    assert.equal(response.status, 200);
    return (await response.json()).entries;
  };
  return {request, submit, moderate, published, access, sqlite, env};
}

test("Einreichungen sind bis zur Freigabe privat und lassen sich wieder ausblenden", async t => {
  const {request, submit, moderate, published, access} = setup(t);
  const body = "Neuer Hinweis <script> mit Beleg";
  assert.equal((await submit(body, {source: "https://example.test/bericht"})).status, 201);
  assert.deepEqual(await published(), []);
  assert.equal((await request("/admin", {headers: {"CF-Access-Jwt-Assertion": "fake"}})).status, 403);
  assert.equal((await request("/admin", {}, {access: {...access, aud: "wrong"}})).status, 403);
  assert.equal((await request("/admin", {}, {access: {...access, getIdentity: async () => ({email: "others@example.test"})}})).status, 403);
  const admin = await request("/admin", {}, {access});
  assert.equal(admin.status, 200);
  const html = await admin.text();
  assert.match(html, /Neuer Hinweis &lt;script&gt;/);
  assert.doesNotMatch(html, /<script>/);
  assert.equal((await moderate("publish", "pending", false)).status, 403);
  assert.deepEqual(await published(), []);
  assert.match((await moderate("publish")).headers.get("Location"), /result=published$/);
  const [comment] = await published();
  assert.equal(comment.body, body);
  assert.equal(comment.source_url, "https://example.test/bericht");
  assert.ok(comment.published_at);
  assert.match((await moderate("publish")).headers.get("Location"), /result=already-reviewed$/);
  assert.match((await moderate("reject", "published")).headers.get("Location"), /result=rejected$/);
  assert.deepEqual(await published(), []);
});

test("Akzeptiert nur gültige Vorhaben und begrenzt Einreichungen", async t => {
  const {request, submit, sqlite, env} = setup(t);
  assert.equal((await submit("Hinweis", {goal: "MV26-99-999"})).status, 400);
  assert.equal((await submit("Hinweis", {goal: "ST26-99-999"})).status, 400);
  assert.equal((await submit("Hinweis", {source: "javascript:alert(1)"})).status, 400);
  assert.equal((await submit("Hinweis", {source: {trim: 1}})).status, 400);
  assert.equal((await submit(" ")).status, 400);
  assert.equal((await submit("x".repeat(2001))).status, 400);
  assert.equal((await submit("x".repeat(13_000))).status, 413);
  assert.equal((await request("/api/comments", {method: "POST", headers: {Origin: service}})).status, 403);
  const options = await request("/api/comments", {method: "OPTIONS", headers: {Origin: origin}});
  assert.equal(options.headers.get("Access-Control-Allow-Origin"), origin);
  for (let n = 0; n < 5; n++) assert.equal((await submit("Hinweis " + n)).status, 201);
  assert.equal((await submit("Sechster Hinweis")).status, 429);
  sqlite.exec("UPDATE comments SET created_at = '2020-01-01'");
  await worker.scheduled(null, env);
  assert.equal(sqlite.prepare("SELECT COUNT(*) AS n FROM comments WHERE rate_key IS NOT NULL").get().n, 0);
});

test("Bestehende MV-Kommentare bleiben erhalten; die Länderfilter trennen Anzeige und Freigabe", async t => {
  const {request, submit, moderate, published, access} = setup(t, sqlite => {
    sqlite.prepare("INSERT INTO comments (goal, body, created_at) VALUES (?, ?, ?)")
      .run(goal, "Bereits in MV vorhanden", new Date().toISOString());
  });
  assert.equal((await submit("Neu in Sachsen-Anhalt", {goal: stGoal})).status, 201);
  const admin = async (query = "") => {
    const response = await request("/admin" + query, {}, {access});
    assert.equal(response.status, 200);
    return response.text();
  };
  const both = await admin();
  assert.match(both, /Bereits in MV vorhanden/);
  assert.match(both, /Neu in Sachsen-Anhalt/);
  const mv = await admin("?land=mv");
  assert.match(mv, /Bereits in MV vorhanden/);
  assert.doesNotMatch(mv, /Neu in Sachsen-Anhalt/);
  const st = await admin("?land=st");
  assert.doesNotMatch(st, /Bereits in MV vorhanden/);
  assert.match(st, /st26\/#vorhaben\/ST26-01-013/);
  assert.match(st, /status=published&amp;land=st/);
  assert.equal((await request("/admin?land=be", {}, {access})).status, 400);
  assert.match((await moderate("publish", "pending", true, "mv", 2)).headers.get("Location"), /result=already-reviewed$/);
  assert.deepEqual(await published(stGoal), []);
  assert.match((await moderate("publish", "pending", true, "st", 2)).headers.get("Location"), /land=st&result=published$/);
  assert.equal((await published(stGoal))[0].body, "Neu in Sachsen-Anhalt");
  assert.deepEqual(await published(), []);
  assert.match(await admin("?status=published&land=st"), /Neu in Sachsen-Anhalt/);
});

test("Passwortzugang verlangt die konfigurierte E-Mail und ein gültiges Passwort", async t => {
  const {request, env} = setup(t);
  const password = "test-password";
  const hash = new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(password)));
  env.ACCESS_AUDIENCE = "";
  env.ADMIN_PASSWORD_SHA256 = Array.from(hash, byte => byte.toString(16).padStart(2, "0")).join("");
  const authenticate = (email, value) => request("/admin", {
    headers: {Authorization: "Basic " + btoa(email + ":" + value)}
  });
  assert.equal((await request("/admin")).status, 401);
  assert.equal((await authenticate(env.ADMIN_EMAIL, "wrong")).status, 401);
  assert.equal((await authenticate("other@example.test", password)).status, 401);
  assert.equal((await authenticate(env.ADMIN_EMAIL, password)).status, 200);
});
