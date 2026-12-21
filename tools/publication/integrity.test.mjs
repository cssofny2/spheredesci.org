import assert from "node:assert/strict";
import { access, readdir, readFile } from "node:fs/promises";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const SKIP_DIRS = new Set([
  ".git",
  ".github",
  "node_modules",
  "docs",
  "data",
  "content",
  "tools",
  "worker",
]);

async function collectPublicHtml(dir, acc = []) {
  const entries = await readdir(dir, { withFileTypes: true });
  for (const entry of entries) {
    if (dir === ROOT && SKIP_DIRS.has(entry.name)) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      await collectPublicHtml(full, acc);
    } else if (entry.name.endsWith(".html") && entry.name !== "panton.html") {
      acc.push(full);
    }
  }
  return acc;
}

test("public HTML excludes private EIN, unverified LLC File No., unrelated landscaping domain, and stale copyright", async () => {
  const htmlFiles = await collectPublicHtml(ROOT);
  assert.ok(htmlFiles.length > 100, `Expected >100 public HTML files, found ${htmlFiles.length}`);

  for (const file of htmlFiles) {
    const rel = path.relative(ROOT, file);
    const html = await readFile(file, "utf8");
    assert.doesNotMatch(html, /43-2602592/, `${rel} must not expose private EIN`);
    assert.doesNotMatch(html, /File\s+No\.?\s*2358393\b/i, `${rel} must not publish unverified LLC File No.`);
    assert.doesNotMatch(html, /fieldsofgreenrochester\.com/i, `${rel} must not link unrelated landscaping domain`);
    assert.doesNotMatch(
      html,
      /(?:©|&copy;)\s*2026\s+Project\s+S\.P\.H\.E\.R\.E\./i,
      `${rel} must unify footer copyright under SPHERE Research, LLC`,
    );
  }

  const related = await readFile(path.join(ROOT, "data/related-properties.json"), "utf8");
  assert.doesNotMatch(related, /fieldsofgreenrochester\.com/i);
});

test("homepage and explainer captions enforce theory-neutral framing and frozen 4 in geometry wording", async () => {
  const indexHtml = await readFile(path.join(ROOT, "index.html"), "utf8");
  const vtt = await readFile(path.join(ROOT, "assets/video/locational-variable-explainer-v2.en.vtt"), "utf8");

  for (const [label, text] of [
    ["index.html", indexHtml],
    ["explainer VTT", vtt],
  ]) {
    assert.doesNotMatch(text, /230 kHz/i, `${label} must not carry the superseded >230 kHz test band`);
    assert.doesNotMatch(text, /Bashar|channeling|teleport/i, `${label} must not carry source-attribution or speculative-extrapolation wording`);
    assert.match(text, /21 kHz/, `${label} must state the frozen shell's expected ~21 kHz breathing mode`);
    assert.doesNotMatch(text, /encoded inside the matter itself/i, `${label} must use theory-neutral residual framing`);
    assert.doesNotMatch(text, /6\s*[\u2013-]\s*10\s*ft[^<]{0,40}table/i, `${label} must not present the superseded table as apparatus`);
    assert.match(text, /twin identical/i, `${label} must state the twin-platform apparatus correction`);
  }

  assert.match(indexHtml, /id="stewardship"/);
  assert.match(indexHtml, /Level 0 educational simulator/i);
});

test("equipment guide contains no commercial rental or revenue-plan pitches", async () => {
  const html = await readFile(path.join(ROOT, "resources/equipment/index.html"), "utf8");
  assert.doesNotMatch(html, /Income opportunities/i);
  assert.doesNotMatch(html, /\brevenue plan\b/i);
});

test("entity separation disclosure and domain hygiene rules hold for /about/, /projects/, and /projects/panton/", async () => {
  const aboutHtml = await readFile(path.join(ROOT, "about/index.html"), "utf8");
  assert.match(aboutHtml, /id="entity-separation"/);
  assert.match(aboutHtml, /SPHERE Research, LLC/);

  const projectsHtml = await readFile(path.join(ROOT, "projects/index.html"), "utf8");
  assert.match(projectsHtml, /<meta[^>]+name="robots"[^>]+noindex/i);

  const robots = await readFile(path.join(ROOT, "robots.txt"), "utf8");
  assert.doesNotMatch(robots, /Allow:\s*\/projects\//i);

  const sitemap = await readFile(path.join(ROOT, "sitemap.xml"), "utf8");
  assert.doesNotMatch(sitemap, /https:\/\/spheredesci\.org\/projects\//);
  assert.match(sitemap, /https:\/\/spheredesci\.org\/search\//);

  const pantonHtml = await readFile(path.join(ROOT, "projects/panton/index.html"), "utf8");
  assert.match(pantonHtml, /noindex,\s*nofollow/i);
  for (const forbidden of [
    "footer-version",
    "footer-records",
    "footer-entity-attribution",
    "analytics.js",
    "osf.io",
    "zenodo",
    "spheredesci.org/#organization",
    "rss.xml",
  ]) {
    assert.ok(
      !pantonHtml.includes(forbidden),
      `projects/panton/index.html must not contain S.P.H.E.R.E. artifact "${forbidden}"`,
    );
  }
});

test("Whitepaper v2.3, exact approved Markdown export, LOC-1A anchor, and 5 SVG diagrams are published", async () => {
  const wpHtml = await readFile(path.join(ROOT, "whitepaper/index.html"), "utf8");
  assert.match(wpHtml, /Version 2\.3 \(2026-12-20\) supersedes v2\.0/);
  assert.match(wpHtml, /id="2-2-relationship-to-the-osf-registration"/);
  assert.match(wpHtml, /\/assets\/whitepaper\/SPHERE-WP-001-v2\.3\.md/);
  // The v1.0 Zenodo DOI must not be presented as the v2.3 citation DOI.
  assert.doesNotMatch(wpHtml, /name="citation_doi"/);

  const mdPath = path.join(ROOT, "assets/whitepaper/SPHERE-WP-001-v2.3.md");
  const md = await readFile(mdPath, "utf8");
  assert.ok(md.length > 100000, "Expected complete Markdown export for SPHERE-WP-001 v2.3");
  const { createHash } = await import("node:crypto");
  assert.equal(
    createHash("sha256").update(md).digest("hex"),
    "4dc2b9bed469c280a5de65d1de34d7d02746c4ba1f4177234ddf619e6204ab75",
    "Downloadable v2.3 Markdown must be the exact approved text",
  );

  for (const svg of [
    "assets/diagrams/document-authority-hierarchy.svg",
    "assets/diagrams/stage-gates-qualification-replication.svg",
    "assets/diagrams/raw-to-inference-pipeline.svg",
    "assets/diagrams/loc1-apparatus-schematic.svg",
    "assets/diagrams/control-matrix-overview.svg",
  ]) {
    await access(path.join(ROOT, svg));
  }
});

test("all 22 canonical glossary pages exist and appear in sitemap.xml", async () => {
  const requiredSlugs = [
    "loc-1",
    "ant-b-01",
    "vna",
    "ldv",
    "emat",
    "frf",
    "mac",
    "gum",
    "tost-equivalence-testing",
    "estimand",
    "qualification-confirmation-replication",
    "digital-twin",
    "fair-principles",
    "preregistration",
  ];
  const sitemap = await readFile(path.join(ROOT, "sitemap.xml"), "utf8");
  for (const slug of requiredSlugs) {
    await access(path.join(ROOT, "glossary", slug, "index.html"));
    assert.ok(
      sitemap.includes(`https://spheredesci.org/glossary/${slug}/`),
      `sitemap.xml missing glossary route /glossary/${slug}/`,
    );
  }
});

test("SPHEREVL is classified as Level 0 educational simulation and repo-only files stay ignored by .assetsignore", async () => {
  const vlHtml = await readFile(path.join(ROOT, "vl/index.html"), "utf8");
  assert.match(vlHtml, /Level\s*(?:&nbsp;|\s)0/i);
  assert.match(vlHtml, /Not a Validated Digital Twin/i);

  const schema = await readFile(path.join(ROOT, "schema.json"), "utf8");
  assert.doesNotMatch(schema, /Acoustic Levitation/i);
  assert.doesNotMatch(schema, /\bDAO-lite\b|\bFormal DAO\b/i);

  const assetsIgnore = await readFile(path.join(ROOT, ".assetsignore"), "utf8");
  for (const entry of ["docs", "CITATION.cff", "data", "content", "tools", "schema.json", "SECURITY.md"]) {
    assert.match(assetsIgnore, new RegExp(`^${entry.replaceAll(".", "\\.")}$`, "m"));
  }
});

test("all local links, assets, and fragment targets resolve across all public HTML pages", async () => {
  const htmlFiles = await collectPublicHtml(ROOT);
  const idsByFile = new Map();
  const contentsByFile = new Map();

  for (const file of htmlFiles) {
    const html = await readFile(file, "utf8");
    contentsByFile.set(file, html);
    const ids = new Set();
    for (const m of html.matchAll(/\bid="([^"]+)"/g)) ids.add(m[1]);
    idsByFile.set(file, ids);
  }

  const errors = [];
  for (const file of htmlFiles) {
    const rel = path.relative(ROOT, file);
    const html = contentsByFile.get(file);
    for (const m of html.matchAll(/\b(?:href|src)="(\/[^"]*)"/g)) {
      const raw = m[1];
      if (raw.startsWith("//") || raw.startsWith("/api/") || raw.startsWith("/cdn-cgi/")) continue;
      const [noHash, hash] = raw.split("#");
      const cleanPath = noHash.split("?")[0];
      const target =
        cleanPath === "/"
          ? path.join(ROOT, "index.html")
          : cleanPath.endsWith("/")
            ? path.join(ROOT, cleanPath.slice(1), "index.html")
            : path.join(ROOT, cleanPath.slice(1));
      try {
        await access(target);
      } catch {
        errors.push(`${rel}: broken local path ${raw}`);
        continue;
      }
      if (hash && target.endsWith(".html")) {
        const ids = idsByFile.get(target);
        if (ids && !ids.has(hash)) errors.push(`${rel}: missing fragment target ${raw}`);
      }
    }
  }

  assert.deepEqual(errors, []);
});

