// Post-build step: adds the global RSS discovery link, self-referencing hreflang
// annotations and Organization/WebSite sameAs entity links to every published
// HTML page. Idempotent.
import { readFile, writeFile, readdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SITE = "https://spheredesci.org";
const FEED_LINK = '<link rel="alternate" type="application/rss+xml" title="Project S.P.H.E.R.E. RSS Feed" href="/rss.xml" />';
const SKIP = new Set(["node_modules", ".git", ".github", "tools", "data", "content", "worker", "migrations", "admin", "docs", "temp2"]);
// Landing-dark canonical theme-color (2026-12-27). Applied to every
// published page except the separate Panton business pages.
export const THEME_COLOR = "#0a0514";
const THEME_COLOR_RE = /<meta\b[^>]*name=["']theme-color["'][^>]*>/gi;

// The site is published in one language. Each indexable page declares itself as
// the English version and as the x-default fallback, pointing at its canonical
// URL, so search engines never infer a language/region variant that does not
// exist. Add entries here (e.g. ["es", "/es"]) if translated sections launch.
export const HREFLANG = ["en", "x-default"];

const HREFLANG_RE = /<link\b(?=[^>]*\brel=["']alternate["'])(?=[^>]*\bhreflang=)[^>]*>/gi;
const CANONICAL_RE = /<link\b[^>]*rel=["']canonical["'][^>]*>/i;

const ROBOTS_RE = /<meta\b[^>]*name=["']robots["'][^>]*>/i;
const ROBOTS_TAG = '<meta name="robots" content="index, follow, max-image-preview:large">';

export function applyRobots(html) {
  if (ROBOTS_RE.test(html)) return html;
  const descTag = html.match(/<meta\b[^>]*name=["']description["'][^>]*>/i)?.[0];
  if (descTag) return html.replace(descTag, `${descTag}\n${ROBOTS_TAG}`);
  return html.replace(/<\/head>/i, `${ROBOTS_TAG}</head>`);
}

export function applyHreflang(html) {
  const stripped = html.replace(HREFLANG_RE, "");
  const canonicalTag = stripped.match(CANONICAL_RE)?.[0];
  const href = canonicalTag?.match(/\bhref=["']([^"']+)["']/i)?.[1];
  const noindex = /<meta\b[^>]*name=["']robots["'][^>]*noindex/i.test(stripped);
  if (!href || noindex || !href.startsWith(`${SITE}/`)) return stripped;
  const links = HREFLANG.map((lang) => `<link rel="alternate" hreflang="${lang}" href="${href}">`).join("");
  return stripped.replace(canonicalTag, `${canonicalTag}${links}`);
}

export async function loadSameAs() {
  const profiles = JSON.parse(await readFile(path.join(ROOT, "data", "entity-profiles.json"), "utf8"));
  const urls = [...profiles.github, ...profiles.orcid, ...profiles.registries, ...profiles.social];
  return [...new Set(urls.filter((u) => typeof u === "string" && /^https:\/\//i.test(u)))];
}

export function applyThemeColor(html) {
  const tag = `<meta name="theme-color" content="${THEME_COLOR}">`;
  if (THEME_COLOR_RE.test(html)) { THEME_COLOR_RE.lastIndex = 0; let seen = false;
    return html.replace(THEME_COLOR_RE, () => (seen ? "" : ((seen = true), tag))); }
  return html.replace(/<\/head>/i, `${tag}</head>`);
}

export function applyFeedLink(html) {
  const re = /<link\b[^>]*type=["']application\/rss\+xml["'][^>]*>/gi;
  if (!re.test(html)) return html.replace(/<\/head>/i, `${FEED_LINK}</head>`);
  re.lastIndex = 0;
  let seen = false;
  return html.replace(re, () => (seen ? "" : ((seen = true), FEED_LINK)));
}

// Google Analytics 4 (measurement ID G-TXWT8JMRC1). The gtag.js loader tag is
// injected here; its configuration lives in /assets/ga4.js, an external
// same-origin script, so the homepage's strict Content-Security-Policy
// (script-src without 'unsafe-inline') keeps working. Idempotent.
export const GA4_ID = "G-TXWT8JMRC1";
const GA4_TAGS = `<script async src="https://www.googletagmanager.com/gtag/js?id=${GA4_ID}"></script><script src="/assets/ga4.js" defer></script>`;

export function applyGa4(html) {
  if (html.includes(GA4_ID)) return html;
  return html.replace(/<\/head>/i, `${GA4_TAGS}</head>`);
}

function enrichNode(node, sameAs) {
  if (Array.isArray(node)) return node.forEach((n) => enrichNode(n, sameAs));
  if (!node || typeof node !== "object") return;
  const types = [].concat(node["@type"] || []);
  const id = String(node["@id"] || "");
  if (types.includes("Organization") && id === `${SITE}/#organization`) {
    node.sameAs = [...sameAs];
  } else if (types.includes("WebSite") && id === `${SITE}/#website`) {
    delete node.sameAs;
  }
  if (Array.isArray(node["@graph"])) {
    const graph = node["@graph"];
    const hasOrg = graph.some((n) => n && n["@id"] === `${SITE}/#organization`);
    const site = graph.find((n) => n && n["@id"] === `${SITE}/#website`);
    if (site && !hasOrg) {
      graph.push({ "@type": "Organization", "@id": `${SITE}/#organization`, name: "Project S.P.H.E.R.E.", url: `${SITE}/` });
      site.publisher = site.publisher || { "@id": `${SITE}/#organization` };
    }
    enrichNode(graph, sameAs);
  }
}

export function applySameAs(html, sameAs) {
  return html.replace(/(<script type="application\/ld\+json">)([\s\S]*?)(<\/script>)/g, (m, open, body, close) => {
    let data;
    try { data = JSON.parse(body); } catch { return m; }
    enrichNode(data, sameAs);
    return `${open}${JSON.stringify(data)}${close}`;
  });
}

async function* walk(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    const rel = path.relative(ROOT, full).split(path.sep).join("/");
    if (rel === "panton.html" || rel === "projects/panton" || rel.startsWith("projects/panton/")) continue;
    if (entry.isDirectory()) { if (!SKIP.has(entry.name)) yield* walk(full); }
    else if (entry.name.endsWith(".html")) yield full;
  }
}

async function* walkTheme(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) yield* walkTheme(full);
    else if (entry.name.endsWith(".html")) yield full;
  }
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const sameAs = await loadSameAs();
  let changed = 0;
  for await (const file of walk(ROOT)) {
    const before = await readFile(file, "utf8");
    if (!/<\/head>/i.test(before)) continue;
    const after = applyGa4(applyThemeColor(applySameAs(applyHreflang(applyFeedLink(applyRobots(before))), sameAs)));
    if (after !== before) { await writeFile(file, after); changed++; }
  }
  for (const extra of ["admin", "temp", "temp2", "test", "research/loc-1-audit"]) {
    const dir = path.join(ROOT, extra);
    let files = [];
    try { for await (const f of walkTheme(dir)) files.push(f); } catch { continue; }
    for (const file of files) {
      const before = await readFile(file, "utf8");
      if (!/<\/head>/i.test(before)) continue;
      const after = applyThemeColor(before);
      if (after !== before) { await writeFile(file, after); changed++; }
    }
  }
  console.log(`Site metadata applied; ${changed} page(s) updated.`);
}
