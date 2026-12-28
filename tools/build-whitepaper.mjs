// Builds /whitepaper/index.html from content/whitepaper.mdx.
// Usage: npm i --no-save katex@0.16.11 marked@12 && node tools/build-whitepaper.mjs
import fs from 'node:fs';
import katex from 'katex';
import {marked} from 'marked';

const SRC = 'content/whitepaper.mdx', OUT = 'whitepaper/index.html', MD_OUT = 'assets/whitepaper/SPHERE-WP-001-v2.3.md', TPL = 'protocol/index.html';
const APPROVED_SHA256 = '4dc2b9bed469c280a5de65d1de34d7d02746c4ba1f4177234ddf619e6204ab75';
const URL = 'https://spheredesci.org/whitepaper/';
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const citationMeta = [
  '<meta name="citation_title" content="SPHERE-WP-001 v2.3 — LOC-1: A Pre-Results Test for a Position-Associated Resonance Residual in a Thin Hollow Copper Sphere">',
  '<meta name="citation_author" content="Goodman, Michael P.">',
  '<meta name="citation_author_institution" content="SPHERE Research, LLC">',
  '<meta name="citation_publication_date" content="2026/12/20">',
  '<link rel="related" href="https://osf.io/5b6mj/overview" title="SPHERE OSF project">',
  '<link rel="related" href="https://osf.io/pd3st" title="Sealed historical LOC-1 registration (OSF)">',
  '<link rel="related" href="https://doi.org/10.5281/zenodo.23583932" title="Prior whitepaper v1.0 only, archived at Zenodo">',
  '<meta name="citation_fulltext_html_url" content="https://spheredesci.org/whitepaper/">',
  '<meta name="citation_keywords" content="spherical shell; breathing mode; resonance metrology; twin differential measurement; vacuum chamber; Faraday enclosure; laser Doppler vibrometry; preregistration; equivalence testing; uncertainty budget; qualification">'
].join('\n');
const math = (t, display) => katex.renderToString(t, {displayMode: display, throwOnError: true, trust: false, output: 'htmlAndMathml'});
const stripTags = s => {
  let previous;
  do {
    previous = s;
    s = s.replace(/<[^>]+>/g, '');
  } while (s !== previous);
  return s;
};
const slug = s => stripTags(s.toLowerCase()).replace(/&amp;/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

let src = fs.readFileSync(SRC, 'utf8');
const body = src.slice(src.indexOf('# SPHERE-WP-001'));
const fm = {};
for (const m of src.matchAll(/^(title|description|version|date|updated|status|subtitle): "(.*)"$/gm)) fm[m[1]] = m[2];

const noPrivate = body.replace(/[ \t]*\[pplxfilegitgateway[^\]]*\]\(https:\/\/pplxfilegitgateway[^)]*\)/g, '');
const cleaned = noPrivate.replace(/[ \t]*(\[\d+\])+(?=[\s.,;:)<|]|$)/gm, "");

// Write the downloadable Markdown: the exact approved v2.3 candidate bytes
// (SHA-256 APPROVED_SHA256), unmodified. Rendering transforms below apply
// only to the HTML rendering, never to this file.
fs.mkdirSync('assets/whitepaper', { recursive: true });
fs.writeFileSync(MD_OUT, body);

const renderer = new marked.Renderer();
renderer.code = (code, lang) => lang === 'math'
  ? `<div class="math-display">${math(code, true)}</div>`
  : `<pre class="vl-code"><code>${esc(code)}</code></pre>`;
renderer.codespan = code => {
  const t = code.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, '&');
  return !/^https?:\/\//.test(t) && /[\\^_=]/.test(t) && !/^[\w./-]+$/.test(t) && !/^[A-Z0-9_-]+$/.test(t) ? math(t, false) : `<code class="inline-code">${code}</code>`;
};
const toc = [];
const seenSlugs = new Map();
renderer.heading = (text, level) => {
  let id = slug(text);
  const n = (seenSlugs.get(id) || 0) + 1;
  seenSlugs.set(id, n);
  if (n > 1) id = `${id}-${n}`;
  if (level === 2) toc.push([id, text]);
  return `<h${level} id="${id}">${text}</h${level}>`;
};
renderer.table = (h, b) => `<div class="table-wrap"><table><thead>${h}</thead><tbody>${b}</tbody></table></div>`;
marked.setOptions({renderer, gfm: true});

// Render $...$ / $$...$$ math with KaTeX. Money amounts ($0, $105,000) are
// not math: an inline span counts as math only if it carries TeX markup
// (\\, ^, _) or is a bare variable / comparison.
const mathHtml = [];
const stashMath = (tex, display) => {
  mathHtml.push(display ? `<div class="math-display">${math(tex.trim(), true)}</div>` : math(tex.trim(), false));
  return `\u0001MATH${mathHtml.length - 1}\u0001`;
};
const isMathSpan = s => /^[A-Za-z0-9\\\\^_{}()+\-=<>|.,;:! /]+$/.test(s)
  && (/[\\\\^_]/.test(s) || /^[A-Za-z]$/.test(s) || /[=<>]/.test(s));
let renderSrc = cleaned.replace(/^# [^\r\n]*\r?\n/, '');
renderSrc = renderSrc.replace(/\$\$([\s\S]*?)\$\$/g, (_, tex) => stashMath(tex, true));
renderSrc = renderSrc.replace(/\$([^$\n]+?)\$/g, (m, tex) => isMathSpan(tex) ? stashMath(tex, false) : m);
const main = marked.parse(renderSrc)
  .replace(/\u0001MATH(\d+)\u0001/g, (_, i) => mathHtml[Number(i)]);
const banner = '<div class="whitepaper-banner" role="note"><p><strong>Version 2.3.1 (2026-12-20) supersedes v2.0 (2026-11-24). Pre-results: no measurement taken, no apparatus owned or built, $0 raised. Geometry frozen 2026-12-19; swap kinematics = whole-platform rail exchange (Gate 1 buildability pending); confirmatory separation, SESOI, uncertainty budget and thresholds qualification-gated for LOC-1A. Prior v1.0 archived at Zenodo DOI <a href="https://doi.org/10.5281/zenodo.23583932" rel="noopener">10.5281/zenodo.23583932</a> (v1.0 only); current archived version v2.3.1 at Zenodo DOI <a href="https://doi.org/10.5281/zenodo.25469288" rel="noopener">10.5281/zenodo.25469288</a>.</strong></p>'
  + `<p>Exact text approved by the author 2026-12-20. The downloadable Markdown below is that approved text byte for byte (SHA-256 <code>${APPROVED_SHA256}</code>); its in-text &ldquo;final candidate / pending sign-off&rdquo; wording is part of the approved text and is superseded by this banner and the recorded approval.</p></div>`;
const plainSummary = '<section class="whitepaper-summary" aria-label="Plain-English summary"><h2>Plain-English summary</h2><p>Does every object contain its location? LOC-1 tests one narrow version: do two identical hollow copper spheres resonate at measurably different frequencies at two positions 0.40 m apart, measured simultaneously in twin vacuum/Faraday platforms with swapped assignments? Standard physics predicts no difference. Nothing is built and nothing has been measured; this version freezes the design, the estimator, and the qualification gates that must pass before any confirmatory data. Money: $0 raised; public-price floor $105,000&ndash;$123,000 excluding quote-only items &mdash; not a total or an ask; re-costed from vendor quotes after design freeze, staged qualification first.</p></section>';

let tpl = fs.readFileSync(TPL, 'utf8');
const pre = tpl.slice(0, tpl.indexOf('<main'));
const post = tpl.slice(tpl.lastIndexOf('</main>') + '</main>'.length);
const title = 'Whitepaper v2.3: LOC-1 Pre-Results Protocol & Qualification Plan | SPHERE Research, LLC';
const desc = fm.description || 'SPHERE-WP-001 v2.3: LOC-1 pre-results protocol and qualification plan.';
const academicByline = '<div class="academic-byline" style="margin-bottom: 2rem; border-bottom: 1px solid var(--line, #3b2560); padding-bottom: 1rem;"><p style="margin: 0; font-size: 1.1rem;"><strong>Michael P. Goodman</strong><br><em>SPHERE Research, LLC, Rochester, NY</em><br><a href="https://orcid.org/0009-0008-3796-5857" target="_blank" rel="noopener noreferrer">ORCID: 0009-0008-3796-5857</a> | <a href="https://spheredesci.org">spheredesci.org</a> | <strong>SPHERE-WP-001 Version 2.3</strong> (2026-12-20)</p></div>';
const publicationActions = '<div class="whitepaper-actions no-print"><button id="download-pdf-btn" type="button" onclick="window.print()"><svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line></svg>Print / Save PDF</button><a class="whitepaper-md-link" href="/assets/whitepaper/SPHERE-WP-001-v2.3.md" download>Download Markdown (v2.3, exact approved text)</a><a href="/assets/whitepaper/SPHERE-WP-001-v2.0.md" download>Prior v2.0 Markdown</a><span>Prior v1.0 archived at Zenodo DOI 10.5281/zenodo.23583932 (v1.0 only); current archived version v2.3.1 at Zenodo DOI <a href="https://doi.org/10.5281/zenodo.25469288" rel="noopener">10.5281/zenodo.25469288</a>.</span></div>';
const printStyles = `<style>
@page { margin: 1in; }
.whitepaper-actions { display: flex; flex-wrap: wrap; gap: 1rem; align-items: center; margin: 1.5rem 0 2.5rem; }
.whitepaper-actions button, .whitepaper-md-link { display: inline-flex; align-items: center; gap: .5rem; border: 0; border-radius: 8px; padding: .6rem 1.2rem; background: linear-gradient(105deg,#b45309,#c2410c 52%,#9333ea); color: #fff; font-weight: 600; cursor: pointer; text-decoration: none; transition: background .2s; }
.whitepaper-actions button:hover, .whitepaper-md-link:hover { filter: brightness(1.12); }
.whitepaper-actions button:focus-visible, .whitepaper-md-link:focus-visible { outline: 2px solid #d8b4fe; outline-offset: 3px; }
.whitepaper-actions span { color: var(--muted); font-size: .9rem; }
.whitepaper-banner { border: 2px solid #b45309; border-radius: 8px; padding: 1rem 1.25rem; margin: 1.5rem 0; background: var(--surface, #180c2a); }
.whitepaper-banner p { margin: .5rem 0; overflow-wrap: anywhere; }
.whitepaper-summary { border: 1px solid var(--line, #3b2560); border-radius: 8px; padding: 1rem 1.25rem; margin: 1.5rem 0; }
.article-body .math-display { overflow-x: auto; padding: .5rem 0; }
.article-body .table-wrap { max-width: 100%; overflow-x: auto; -webkit-overflow-scrolling: touch; }
.article-body table { width: 100%; border-collapse: collapse; }
.article-body th, .article-body td { padding: .65rem .75rem; overflow-wrap: anywhere; vertical-align: top; }
@media print {
  body { background: #ffffff !important; color: #000000 !important; font-family: serif; font-size: 11pt; line-height: 1.6; }
  header, footer, nav, .site-nav, .no-print, button, .whitepaper-actions, .skip-link, .breadcrumbs, .eyebrow, .article-aside { display: none !important; }
  main, article, .whitepaper-container { width: 100% !important; max-width: none !important; margin: 0 !important; padding: 0 !important; }
  a[href^="http"]:after { content: " (" attr(href) ")"; color: #444; font-size: 85%; overflow-wrap: anywhere; }
  h1, h2, h3 { break-after: avoid-page; page-break-after: avoid; color: #000000 !important; }
  .table-wrap { overflow: visible !important; border: 0; break-inside: auto; }
  table { width: 100% !important; table-layout: fixed; page-break-inside: auto; }
  thead { display: table-header-group; }
  tr { break-inside: avoid; page-break-inside: avoid; }
  th, td { overflow-wrap: anywhere; }
}
</style>`;
const updated = fm.updated || fm.date || '2026-12-20';
const ld = {'@context': 'https://schema.org', '@graph': [
  {'@type': 'WebSite', '@id': 'https://spheredesci.org/#website', url: 'https://spheredesci.org/', name: 'Project S.P.H.E.R.E.'},
  {'@type': 'WebPage', '@id': URL + '#webpage', url: URL, name: title, description: desc, isPartOf: {'@id': 'https://spheredesci.org/#website'}, inLanguage: 'en', dateModified: updated},
  {'@type': 'ScholarlyArticle', '@id': URL + '#article', headline: 'SPHERE-WP-001 v2.3.1 — LOC-1: A Pre-Results Test for a Position-Associated Resonance Residual in a Thin Hollow Copper Sphere', description: desc, url: URL, mainEntityOfPage: {'@id': URL + '#webpage'}, inLanguage: 'en', version: fm.version || '2.3.1', datePublished: '2026-12-20', dateModified: updated, identifier: 'SPHERE-WP-001-v2.3.1', citation: ['https://osf.io/pd3st', 'https://osf.io/5b6mj/overview', 'https://doi.org/10.5281/zenodo.25469288', 'https://doi.org/10.5281/zenodo.23583932'], author: {'@type': 'Person', '@id': 'https://michaelpgoodman.com/#person', name: 'Michael P. Goodman', url: 'https://michaelpgoodman.com/', sameAs: 'https://orcid.org/0009-0008-3796-5857', affiliation: {'@id': 'https://spheredesci.org/#organization'}}, publisher: {'@type': 'Organization', '@id': 'https://spheredesci.org/#organization', name: 'Project S.P.H.E.R.E.', legalName: 'SPHERE Research, LLC', url: 'https://spheredesci.org/'}, isAccessibleForFree: true, license: 'https://creativecommons.org/licenses/by/4.0/'},
  {'@type': 'BreadcrumbList', itemListElement: [{'@type': 'ListItem', position: 1, name: 'Home', item: 'https://spheredesci.org/'}, {'@type': 'ListItem', position: 2, name: 'Whitepaper', item: URL}]}
]};
let head = pre
  .replace(/<title>.*?<\/title>/, `<title>${title}</title>`)
  .replace(/(<meta name="description" content=")[^"]*"/, `$1${esc(desc)}"`)
  .replace(/(<link rel="canonical" href=")[^"]*"/, `$1${URL}"`)
  .replace(/(<link rel="alternate" hreflang="en" href=")[^"]*"/, `$1${URL}"`)
  .replace(/(<link rel="alternate" hreflang="x-default" href=")[^"]*"/, `$1${URL}"`)
  .replace(/(<meta property="og:title" content=")[^"]*"/, `$1${title}"`)
  .replace(/(<meta property="og:description" content=")[^"]*"/, `$1${esc(desc)}"`)
  .replace(/(<meta property="og:url" content=")[^"]*"/, `$1${URL}"`)
  .replace(/(<meta name="twitter:title" content=")[^"]*"/, `$1${title}"`)
  .replace(/(<meta name="twitter:description" content=")[^"]*"/, `$1${esc(desc)}"`)
  .replace(/<script type="application\/ld\+json">.*?<\/script>/s, `<script type="application/ld+json">${JSON.stringify(ld)}</script>`)
  .replace(/ aria-current="page"/g, '')
  .replace('<link href="/assets/site.css" rel="stylesheet">', '<link href="/assets/vendor/katex/katex.min.css" rel="stylesheet"><link href="/assets/site.css" rel="stylesheet">')
  .replace(/<link rel="related" href="https:\/\/(?:osf\.io|doi\.org)\/[^>]*>/g, '')
  .replace('</head>', `${citationMeta}\n${printStyles}\n</head>`);

const aside = `<aside class="article-aside" aria-label="On this page"><p class="aside-title">On this page</p>${toc.map(([id, t]) => `<a href="#${id}">${t}</a>`).join('')}</aside>`;
const page = `${head}<main id="main-content" class="content-shell">
<div class="breadcrumbs"><a href="/">Home</a> / Whitepaper</div>
<div class="eyebrow">Research / Whitepaper · SPHERE-WP-001 v2.3</div><h1 class="page-title">LOC-1: A Pre-Results Test for a Position-Associated Resonance Residual in a Thin Hollow Copper Sphere</h1>${academicByline}${banner}${plainSummary}${publicationActions}
<div class="article-layout"><article class="article-body"><span id="appendix-a-draft-amendment-loc-1a"></span><span id="appendix-c-galvanic-rf-isolation-lc-impedance-matching-thermal-vacuum-reference-architecture"></span><span id="7-instrumentation-4-layer-synchronization-gum-uncertainty"></span><span id="10-digital-twin-vvuq-capability-ladder-ai-governance-firewall"></span>${main}</article>${aside}</div>
</main>${post}`;
fs.writeFileSync(OUT, page.replace(/\r\n/g, '\n'));
console.log('wrote', OUT, page.length, 'bytes and', MD_OUT, ';', toc.length, 'sections');

