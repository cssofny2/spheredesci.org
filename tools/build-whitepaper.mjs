// Builds /whitepaper/index.html from content/whitepaper.mdx.
// Usage: npm i --no-save katex@0.16.11 marked@12 && node tools/build-whitepaper.mjs
import fs from 'node:fs';
import katex from 'katex';
import {marked} from 'marked';

const SRC = 'content/whitepaper.mdx', OUT = 'whitepaper/index.html', MD_OUT = 'assets/whitepaper/SPHERE-WP-001-v2.0.md', TPL = 'protocol/index.html';
const URL = 'https://spheredesci.org/whitepaper/';
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const citationMeta = [
  '<meta name="citation_title" content="Project S.P.H.E.R.E. Whitepaper (SPHERE-WP-001 v2.0): Open Resonance Metrology, Experimental Controls, and Accountable Research Infrastructure">',
  '<meta name="citation_author" content="Goodman, Michael P.">',
  '<meta name="citation_author_institution" content="SPHERE Research, LLC">',
  '<meta name="citation_publication_date" content="2026/11/24">',
  '<meta name="citation_doi" content="10.5281/zenodo.23583932">',
  '<link rel="cite-as" href="https://doi.org/10.5281/zenodo.23583932">',
  '<link rel="related" href="https://osf.io/5b6mj/overview" title="Protocol LOC-1 preregistration (OSF)">',
  '<meta name="citation_fulltext_html_url" content="https://spheredesci.org/whitepaper/">',
  '<meta name="citation_keywords" content="Decentralized Science (DeSci); Precision Metrology; Acoustic Resonance; Laser Doppler Vibrometry; GUM Uncertainty; TOST Equivalence Testing; LOC-1; ANT-B-01">'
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
const body = src.slice(src.indexOf('# Project S.P.H.E.R.E.'));
const fm = {};
for (const m of src.matchAll(/^(title|description|version|date|updated|status|subtitle): "(.*)"$/gm)) fm[m[1]] = m[2];

const noPrivate = body.replace(/[ \t]*\[pplxfilegitgateway[^\]]*\]\(https:\/\/pplxfilegitgateway[^)]*\)/g, '');
const cleaned = noPrivate.replace(/[ \t]*(\[\d+\])+(?=[\s.,;:)<|]|$)/gm, "");

// Write clean standalone Markdown export for archival & download (pure Markdown, no raw HTML figure tags).
const mdExport = cleaned.replace(
  /<figure\b[^>]*>\s*<img\b[^>]*\bsrc="([^"]+)"[^>]*\balt="([^"]*)"[^>]*>\s*(?:<figcaption>([\s\S]*?)<\/figcaption>\s*)?<\/figure>/gi,
  (_, src, alt, caption) => {
    const absSrc = src.startsWith('/') ? `https://spheredesci.org${src}` : src;
    const cap = caption ? `\n\n*${caption.trim()}*` : '';
    return `![${alt}](${absSrc})${cap}`;
  },
);
fs.mkdirSync('assets/whitepaper', { recursive: true });
fs.writeFileSync(MD_OUT, mdExport.replace(/\r\n/g, '\n'));

const renderer = new marked.Renderer();
renderer.code = (code, lang) => lang === 'math'
  ? `<div class="math-display">${math(code, true)}</div>`
  : `<pre class="vl-code"><code>${esc(code)}</code></pre>`;
renderer.codespan = code => {
  const t = code.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, '&');
  return !/^https?:\/\//.test(t) && /[\\^_=]/.test(t) && !/^[\w./-]+$/.test(t) && !/^[A-Z0-9_-]+$/.test(t) ? math(t, false) : `<code class="inline-code">${code}</code>`;
};
const toc = [];
renderer.heading = (text, level) => {
  const id = slug(text);
  if (level === 2) toc.push([id, text]);
  return `<h${level} id="${id}">${text}</h${level}>`;
};
renderer.table = (h, b) => `<div class="table-wrap"><table><thead>${h}</thead><tbody>${b}</tbody></table></div>`;
marked.setOptions({renderer, gfm: true});

const firstH2 = cleaned.indexOf('\n## ');
const intro = cleaned.slice(0, firstH2);
const main = marked.parse(cleaned.slice(firstH2));
const meta = marked.parse(intro.replace(/^# [^\r\n]*\r?\n/, '')).replace(/<p>/, '<p class="page-lede">');

let tpl = fs.readFileSync(TPL, 'utf8');
const pre = tpl.slice(0, tpl.indexOf('<main'));
const post = tpl.slice(tpl.lastIndexOf('</main>') + '</main>'.length);
const title = 'Whitepaper v2.0: Open Resonance Metrology | S.P.H.E.R.E.';
const desc = fm.description || 'Project S.P.H.E.R.E. Technical Whitepaper Version 2.0 (SPHERE-WP-001).';
const academicByline = '<div class="academic-byline" style="margin-bottom: 2rem; border-bottom: 1px solid var(--border-color, #e2e8f0); padding-bottom: 1rem;"><p style="margin: 0; font-size: 1.1rem;"><strong>Michael P. Goodman</strong><br><em>SPHERE Research, LLC, Rochester, NY</em><br><a href="https://orcid.org/0009-0008-3796-5857" target="_blank" rel="noopener noreferrer">ORCID: 0009-0008-3796-5857</a> | <a href="https://spheredesci.org">spheredesci.org</a> | <strong>SPHERE-WP-001 Version 2.0</strong> (2026-11-24)</p></div>';
const publicationActions = '<div class="whitepaper-actions no-print"><button id="download-pdf-btn" type="button" onclick="window.print()"><svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line></svg>Print / Save PDF</button><a class="whitepaper-md-link" href="/assets/whitepaper/SPHERE-WP-001-v2.0.md" download>Download Markdown (v2.0)</a><span>Prior v1.0 archived at Zenodo DOI 10.5281/zenodo.23583932</span></div>';
const printStyles = `<style>
@page { margin: 1in; }
.whitepaper-actions { display: flex; flex-wrap: wrap; gap: 1rem; align-items: center; margin: 1.5rem 0 2.5rem; }
.whitepaper-actions button, .whitepaper-md-link { display: inline-flex; align-items: center; gap: .5rem; border: 0; border-radius: 6px; padding: .6rem 1.2rem; background: #1e293b; color: #fff; font-weight: 600; cursor: pointer; text-decoration: none; transition: background .2s; }
.whitepaper-actions button:hover, .whitepaper-md-link:hover { background: #334155; }
.whitepaper-actions button:focus-visible, .whitepaper-md-link:focus-visible { outline: 3px solid #22d3ee; outline-offset: 3px; }
.whitepaper-actions span { color: var(--muted); font-size: .9rem; }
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
const updated = fm.updated || fm.date || '2026-12-03';
const ld = {'@context': 'https://schema.org', '@graph': [
  {'@type': 'WebSite', '@id': 'https://spheredesci.org/#website', url: 'https://spheredesci.org/', name: 'Project S.P.H.E.R.E.'},
  {'@type': 'WebPage', '@id': URL + '#webpage', url: URL, name: title, description: desc, isPartOf: {'@id': 'https://spheredesci.org/#website'}, inLanguage: 'en', dateModified: updated},
  {'@type': 'ScholarlyArticle', '@id': URL + '#article', headline: 'Project S.P.H.E.R.E. Whitepaper (SPHERE-WP-001 v2.0): Open Resonance Metrology, Experimental Controls, and Accountable Research Infrastructure', description: desc, url: URL, mainEntityOfPage: [{'@id': URL + '#webpage'}, 'https://doi.org/10.5281/zenodo.23583932'], inLanguage: 'en', version: fm.version || '2.0', datePublished: '2026-10-22', dateModified: updated, identifier: 'SPHERE-WP-001-v2.0', sameAs: ['https://doi.org/10.5281/zenodo.23583932'], citation: ['https://osf.io/5b6mj/overview'], author: {'@type': 'Person', '@id': 'https://michaelpgoodman.com/#person', name: 'Michael P. Goodman', url: 'https://michaelpgoodman.com/', sameAs: 'https://orcid.org/0009-0008-3796-5857', affiliation: {'@id': 'https://spheredesci.org/#organization'}}, publisher: {'@type': 'Organization', '@id': 'https://spheredesci.org/#organization', name: 'Project S.P.H.E.R.E.', legalName: 'SPHERE Research, LLC', url: 'https://spheredesci.org/'}, isAccessibleForFree: true, license: 'https://creativecommons.org/licenses/by/4.0/'},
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
<div class="eyebrow">Research / Whitepaper · SPHERE-WP-001 v2.0</div><h1 class="page-title">Open resonance metrology, experimental controls, and accountable infrastructure.</h1>${academicByline}${publicationActions}
<div class="whitepaper-meta">${meta}</div>
<div class="article-layout"><article class="article-body">${main}</article>${aside}</div>
</main>${post}`;
fs.writeFileSync(OUT, page.replace(/\r\n/g, '\n'));
console.log('wrote', OUT, page.length, 'bytes and', MD_OUT, ';', toc.length, 'sections');
