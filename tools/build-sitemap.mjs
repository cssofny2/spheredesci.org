import { access, readdir, readFile, writeFile } from "node:fs/promises";
import { execFileSync } from "node:child_process";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SITE = "https://spheredesci.org";
const SKIP_DIRS = new Set([
  "node_modules",
  ".git",
  ".github",
  ".wrangler",
  "tools",
  "data",
  "content",
  "worker",
  "migrations",
  "docs",
  "admin",
  "projects",
  "analytics",
]);
const SKIP_FILES = new Set(["panton.html", "404.html"]);
const ISO_DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

const xml = (value = "") => String(value)
  .replaceAll("&", "&amp;")
  .replaceAll("<", "&lt;")
  .replaceAll(">", "&gt;")
  .replaceAll('"', "&quot;")
  .replaceAll("'", "&apos;");

const decodeEntities = (value = "") => String(value)
  .replace(/&quot;/g, '"')
  .replace(/&#39;|&apos;|&#x27;/gi, "'")
  .replace(/&rsquo;/gi, "\u2019")
  .replace(/&lsquo;/gi, "\u2018")
  .replace(/&ldquo;/gi, "\u201c")
  .replace(/&rdquo;/gi, "\u201d")
  .replace(/&ndash;/gi, "\u2013")
  .replace(/&mdash;/gi, "\u2014")
  .replace(/&nbsp;/gi, " ")
  .replace(/&middot;/gi, "\u00b7")
  .replace(/&lt;/g, "<")
  .replace(/&gt;/g, ">")
  .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
  .replace(/&amp;/g, "&");

const attr = (tag, name) => tag.match(new RegExp(`\\s${name}\\s*=\\s*(?:"([^"]*)"|'([^']*)')`, "i"))?.slice(1).find((v) => v !== undefined);

const isIsoDate = (value) => typeof value === "string" && ISO_DATE_RE.test(value) && Number.isFinite(Date.parse(`${value}T00:00:00Z`));

function collectSchemaDates(node, modifiedAcc, publishedAcc) {
  if (Array.isArray(node)) {
    for (const item of node) collectSchemaDates(item, modifiedAcc, publishedAcc);
    return;
  }
  if (!node || typeof node !== "object") return;
  if (isIsoDate(node.dateModified)) modifiedAcc.push(node.dateModified);
  if (isIsoDate(node.datePublished)) publishedAcc.push(node.datePublished);
  for (const val of Object.values(node)) {
    if (val && typeof val === "object") collectSchemaDates(val, modifiedAcc, publishedAcc);
  }
}

function extractLastmod(html, rel) {
  for (const tag of html.match(/<meta\b[^>]*>/gi) || []) {
    if ((attr(tag, "property") || "").toLowerCase() === "article:modified_time") {
      const content = attr(tag, "content");
      if (isIsoDate(content)) return content;
    }
  }
  const modifiedDates = [];
  const publishedDates = [];
  for (const [, rawJson] of html.matchAll(/<script\b[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script\b[^>]*>/gi)) {
    try {
      collectSchemaDates(JSON.parse(rawJson), modifiedDates, publishedDates);
    } catch {
      // ignore invalid JSON-LD blocks here; lint-html validates them
    }
  }
  if (modifiedDates.length) return modifiedDates.sort().at(-1);
  if (publishedDates.length) return publishedDates.sort().at(-1);

  try {
    const gitDate = execFileSync("git", ["log", "-1", "--format=%cs", "--", rel], { cwd: ROOT, encoding: "utf8" }).trim();
    if (isIsoDate(gitDate)) return gitDate;
  } catch {
    // fall through if git history is unavailable
  }
  return new Date().toISOString().slice(0, 10);
}

async function loadVoteImageMetadata() {
  const byImgPath = new Map();
  try {
    const projects = JSON.parse(await readFile(path.join(ROOT, "data", "vote", "projects.json"), "utf8"));
    for (const project of projects) {
      const items = JSON.parse(await readFile(path.join(ROOT, "data", "vote", project.items), "utf8"));
      for (const item of items) {
        const imgPath = `/assets/vote/${project.slug}/${item.slug}.svg`;
        byImgPath.set(imgPath, {
          title: `${item.name} logo concept`,
          caption: `${item.name} logo concept for Project S.P.H.E.R.E.`,
        });
      }
    }
  } catch (error) {
    if (error.code !== "ENOENT") throw error;
  }
  return byImgPath;
}

async function extractMainImages(html, voteImageMeta, isVoteProjectRoute) {
  const mainMatch = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i);
  if (!mainMatch) return [];
  const mainBody = mainMatch[1];
  const seen = new Set();
  const images = [];

  for (const tag of mainBody.match(/<img\b[^>]*>/gi) || []) {
    const rawSrc = attr(tag, "src");
    if (!rawSrc || rawSrc.startsWith("data:")) continue;
    let url;
    try {
      url = new URL(decodeEntities(rawSrc), SITE);
    } catch {
      continue;
    }
    if (url.origin !== SITE) continue;
    const pathname = decodeURIComponent(url.pathname);
    if (!pathname.startsWith("/") || pathname.includes("nav-logo") || pathname.includes("nav-icons.svg")) continue;
    const diskPath = path.join(ROOT, pathname.slice(1));
    try {
      await access(diskPath);
    } catch {
      continue;
    }
    const loc = `${SITE}${pathname}`;
    if (seen.has(loc)) continue;
    seen.add(loc);

    const voteMeta = isVoteProjectRoute ? voteImageMeta.get(pathname) : null;
    const altText = decodeEntities(attr(tag, "alt") || "").trim().replace(/\s+/g, " ");
    const title = voteMeta?.title || "";
    const caption = voteMeta?.caption || altText;
    images.push({ loc, title, caption });
  }
  return images;
}

async function* walkHtml(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    if (entry.isDirectory()) {
      if (!SKIP_DIRS.has(entry.name) && !entry.name.startsWith(".")) yield* walkHtml(path.join(dir, entry.name));
    } else if (entry.name.endsWith(".html") && !SKIP_FILES.has(entry.name)) {
      yield path.join(dir, entry.name);
    }
  }
}

export async function buildSitemap() {
  const voteImageMeta = await loadVoteImageMetadata();
  const entries = [];

  for await (const file of walkHtml(ROOT)) {
    const rel = path.relative(ROOT, file).split(path.sep).join("/");
    if (rel === "panton.html" || rel === "404.html" || rel.startsWith("projects/")) continue;
    const html = await readFile(file, "utf8");
    if (/<meta\b[^>]*name=["']robots["'][^>]*noindex/i.test(html)) continue;

    let canonical = "";
    for (const tag of html.match(/<link\b[^>]*>/gi) || []) {
      if ((attr(tag, "rel") || "").toLowerCase() === "canonical") {
        canonical = decodeEntities(attr(tag, "href") || "");
        break;
      }
    }
    if (!canonical || !canonical.startsWith(`${SITE}/`)) continue;

    const routePath = canonical.slice(SITE.length);
    const lastmod = extractLastmod(html, rel);
    const isVoteProjectRoute = /^\/vote\/[^/]+\/$/.test(routePath);
    const images = await extractMainImages(html, voteImageMeta, isVoteProjectRoute);
    entries.push({ loc: canonical, routePath, lastmod, images });
  }

  // Keep collection hub lastmod dates aligned with their latest indexed item.
  const maxByPrefix = (prefix) => entries
    .filter((entry) => entry.routePath.startsWith(prefix) && entry.routePath !== prefix)
    .map((entry) => entry.lastmod)
    .sort()
    .at(-1);

  const latestResearch = maxByPrefix("/research/");
  const latestKnowledge = maxByPrefix("/knowledge/");
  const latestGlossary = maxByPrefix("/glossary/");
  const latestAllPubs = [latestResearch, latestKnowledge, latestGlossary].filter(Boolean).sort().at(-1);

  for (const entry of entries) {
    if (entry.routePath === "/knowledge/" && latestKnowledge && latestKnowledge > entry.lastmod) {
      entry.lastmod = latestKnowledge;
    } else if (entry.routePath === "/glossary/" && latestGlossary && latestGlossary > entry.lastmod) {
      entry.lastmod = latestGlossary;
    } else if (entry.routePath === "/search/" && latestAllPubs && latestAllPubs > entry.lastmod) {
      entry.lastmod = latestAllPubs;
    }
  }

  entries.sort((a, b) => {
    if (a.routePath === "/") return -1;
    if (b.routePath === "/") return 1;
    return a.loc.localeCompare(b.loc);
  });

  const lines = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">',
  ];
  for (const entry of entries) {
    lines.push("  <url>");
    lines.push(`    <loc>${xml(entry.loc)}</loc>`);
    lines.push(`    <lastmod>${entry.lastmod}</lastmod>`);
    for (const image of entry.images) {
      lines.push("    <image:image>");
      lines.push(`      <image:loc>${xml(image.loc)}</image:loc>`);
      if (image.title) lines.push(`      <image:title>${xml(image.title)}</image:title>`);
      if (image.caption) lines.push(`      <image:caption>${xml(image.caption)}</image:caption>`);
      lines.push("    </image:image>");
    }
    lines.push("  </url>");
  }
  lines.push("</urlset>");

  await writeFile(path.join(ROOT, "sitemap.xml"), `${lines.join("\n")}\n`, "utf8");
  console.log(`Generated sitemap.xml with ${entries.length} URLs.`);
  return entries.length;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  await buildSitemap();
}
