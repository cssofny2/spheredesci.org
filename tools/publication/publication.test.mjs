import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";
import worker from "../../worker/index.js";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const SITE = "https://spheredesci.org";

class Database {
  statements = [];

  prepare(sql) {
    const statement = {
      sql,
      values: [],
      bind: (...values) => {
        statement.values = values;
        return statement;
      },
      first: async () => (statement.sql.includes("RETURNING n") ? { n: 1 } : { total: 3 }),
      all: async () => ({ results: [] }),
    };
    this.statements.push(statement);
    return statement;
  }

  async batch(statements) {
    this.statements.push(...statements);
    return statements.map(() => ({ success: true }));
  }
}

function eventRequest(body, origin = SITE) {
  return new Request(`${SITE}/api/analytics/event`, {
    method: "POST",
    headers: { origin, "content-type": "application/json" },
    body: JSON.stringify(body),
  });
}

test("MDX build emits metadata, table of contents, citations, and no FAQPage schema", async () => {
  const article = await readFile(path.join(ROOT, "research", "uncertainty-budget-for-resonance", "index.html"), "utf8");
  assert.match(article, /rel="canonical" href="https:\/\/spheredesci\.org\/research\/uncertainty-budget-for-resonance\/"/);
  assert.match(article, /id="references-title"/);
  assert.match(article, /href="#ref-gum"/);
  assert.match(article, /aria-label="Table of contents"/);
  assert.match(article, /class="research-disclaimer"/);
  assert.match(article, /class="publication-share"/);
  assert.match(article, /class="author-panel"/);
  assert.match(article, /"@type":\["Article","BlogPosting"\]/);
  assert.doesNotMatch(article, /"@type":"FAQPage"/);
  assert.doesNotMatch(article, /<a\b[^>]*>(?:(?!<\/a>)[\s\S])*<a\b/i);
});

test("TOST article distinguishes illustrative tests from the proposed LOC-1A estimand", async () => {
  const article = await readFile(path.join(ROOT, "research", "tost-equivalence-testing-bounded-null-resonance", "index.html"), "utf8");
  assert.match(article, /raw-frequency examples below illustrate TOST; they are not the LOC-1 decision rule/);
  assert.match(article, /α = 0\.05 for illustration, not as a registered or proposed LOC-1 threshold/);
  assert.match(article, /baseline-normalized contrast/);
  assert.match(article, /not a raw-Hz margin/);
  assert.match(article, /draft amendment has not been submitted or filed/);
  assert.match(article, /α = 0\.01 would correspond to a central 98% interval for TOST/);
  assert.match(article, /t_\(0\.95, ν\)/);
  assert.doesNotMatch(article, /t_\(0\.05, ν\)/);
  assert.match(article, /No numerical contrast from that material is established here/);
  assert.match(article, /more independent placements may reduce the repeat-scatter contribution/);
  assert.match(article, /either Quadrant 1 or 2 is equivalent/);
  assert.match(article, /Unmodeled systematic effects may survive these controls/);
  const register = await readFile(path.join(ROOT, "research", "loc-1-confound-register", "index.html"), "utf8");
  assert.match(register, /it does not rule out confounds/);
  const margin = await readFile(path.join(ROOT, "glossary", "equivalence-margin", "index.html"), "utf8");
  assert.match(margin, /current combined uncertainty may leave a study underpowered, but is not automatically invalid/);
  assert.match(margin, /Residual differential systematic uncertainty may not average down/);
});

test("knowledge and glossary routes are indexed and discoverable", async () => {
  const index = JSON.parse(await readFile(path.join(ROOT, "assets", "publication-search.json"), "utf8"));
  const routes = new Set(index.map((item) => item.url));
  for (const route of ["/knowledge/metrology/", "/knowledge/quantum-field-theory/", "/glossary/metrology/", "/glossary/resonance/"]) {
    assert.ok(routes.has(route), `${route} should be in search index`);
  }
  const glossary = await readFile(path.join(ROOT, "glossary", "index.html"), "utf8");
  assert.match(glossary, /aria-label="Glossary letters"/);
  assert.match(glossary, /id="letter-M"/);
  const term = await readFile(path.join(ROOT, "glossary", "metrology", "index.html"), "utf8");
  assert.match(term, /Related terms/);
  assert.doesNotMatch(term, /href="\/glossary\/metrology\/"/);
  const legacyArticle = await readFile(path.join(ROOT, "research", "record-replay-resonance", "index.html"), "utf8");
  assert.match(legacyArticle, /Related concepts/);
  assert.match(legacyArticle, /href="\/knowledge\/resonance\/"/);
  assert.ok(index.find((item) => item.url === "/research/uncertainty-budget-for-resonance/").authors.includes("Project S.P.H.E.R.E."));
  for (const route of ["/research/archive/", "/research/category/measurement-methods/", "/research/tag/metrology/", "/research/authors/project-sphere/"]) {
    assert.ok((await readFile(path.join(ROOT, route.slice(1), "index.html"), "utf8")).includes("<h1"));
  }
});

test("analytics event collection aggregates without storing IP addresses", async () => {
  const db = new Database();
  const response = await worker.fetch(eventRequest({
    type: "page-view",
    path: "/research/uncertainty-budget-for-resonance/",
    referrer: "https://spheredesci.org/research/?campaign=private",
  }), { ANALYTICS_ENABLED: "true", DB: db });
  assert.equal(response.status, 202);
  assert.ok(db.statements.some((statement) => statement.sql.includes("analytics_page_views")));
  const referrer = db.statements.find((statement) => statement.sql.includes("analytics_referrers"));
  assert.deepEqual(referrer.values, [new Date().toISOString().slice(0, 10), "/research/"]);
  assert.ok(db.statements.every((statement) => !statement.sql.toLowerCase().includes("ip")));
});

test("analytics records named interactions as daily counts without full URLs", async () => {
  const db = new Database();
  const ok = await worker.fetch(eventRequest({ type: "interaction", name: "repository-click", target: "github.com" }), {
    ANALYTICS_ENABLED: "true", DB: db,
  });
  assert.equal(ok.status, 202);
  const stored = db.statements.find((statement) => statement.sql.includes("INSERT INTO analytics_events"));
  assert.deepEqual(stored.values.slice(1), ["repository-click", "github.com"]);
  for (const body of [
    { type: "interaction", name: "unknown-event", target: "github.com" },
    { type: "interaction", name: "outbound-click", target: "https://example.test/?q=private" },
  ]) {
    const rejected = await worker.fetch(eventRequest(body), { ANALYTICS_ENABLED: "true", DB: new Database() });
    assert.equal(rejected.status, 400);
  }
});

test("GEO summaries, no FAQPage schema, and social tags are present on core routes", async () => {
  for (const route of ["", "about/", "protocol/", "vl/", "research/", "whitepaper/", "faq/"]) {
    const page = await readFile(path.join(ROOT, route, "index.html"), "utf8");
    if (route !== "faq/") assert.match(page, /class="geo-summary"/, `${route || "/"} should have a key-facts summary`);
    if (route === "protocol/") {
      assert.match(page, /Protocol LOC-1 is officially registered and live/, "protocol summary should reflect the official registration");
      assert.doesNotMatch(page, /LOC-1 is a <strong>draft<\/strong>/, "protocol summary must not describe LOC-1 as a draft");
      assert.match(page, /<p class="footer-records-label">Permanent research records<\/p>/, "protocol footer should identify permanent records");
      assert.match(page, /<span class="record-badge-key">OSF · LIVE<\/span>/, "protocol footer should mark the OSF registration live");
      assert.match(page, /10\.5281\/zenodo\.23583932 · Archived whitepaper/, "protocol footer should identify the Zenodo archive");
    }
    for (const key of ["og:title", "og:description", "og:image", "og:url", "twitter:card", "twitter:image"]) {
      assert.match(page, new RegExp(`<meta (?:property|name)="${key}"`), `${route || "/"} missing ${key}`);
    }
  }
  const faq = await readFile(path.join(ROOT, "faq", "index.html"), "utf8");
  const ld = [...faq.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)].map((m) => JSON.parse(m[1]));
  const node = ld.flatMap((d) => d["@graph"] || []).find((n) => n["@type"] === "FAQPage");
  assert.equal(node, undefined, "FAQPage schema removed (rich results deprecated); visible FAQs remain");
  const visible = (faq.match(/<details class="faq-item">/g) || []).length;
  assert.ok(visible >= 5);
});

test("analytics rejects cross-origin requests and is disabled by default", async () => {
  const db = new Database();
  const crossOrigin = await worker.fetch(eventRequest({ type: "page-view", path: "/research/" }, "https://attacker.example"), {
    ANALYTICS_ENABLED: "true", DB: db,
  });
  assert.equal(crossOrigin.status, 403);
  assert.equal(db.statements.length, 0);
  const disabled = await worker.fetch(eventRequest({ type: "page-view", path: "/research/" }), { DB: db });
  assert.equal(disabled.status, 404);
});

test("analytics redacts email and URL values from stored search aggregates", async () => {
  const db = new Database();
  const response = await worker.fetch(eventRequest({
    type: "search",
    path: "/search/",
    query: "Calibration example@example.com https://example.test/private",
  }), { ANALYTICS_ENABLED: "true", DB: db });
  assert.equal(response.status, 202);
  const search = db.statements.find((statement) => statement.sql.includes("analytics_searches"));
  assert.deepEqual(search.values.slice(1), ["calibration [email] [url]"]);
});

test("analytics stores only daily duration and coarse scroll aggregates", async () => {
  const db = new Database();
  const response = await worker.fetch(eventRequest({
    type: "engagement",
    path: "/research/category/metrology/",
    seconds: 42,
    scrollDepth: 63,
  }), { ANALYTICS_ENABLED: "true", DB: db });
  assert.equal(response.status, 202);
  const engagement = db.statements.find((statement) => statement.sql.includes("analytics_engagement"));
  assert.deepEqual(engagement.values, [new Date().toISOString().slice(0, 10), "/research/category/metrology/", 42, 75]);
  assert.doesNotMatch(engagement.sql.toLowerCase(), /visitor|ip|identifier/);
});
