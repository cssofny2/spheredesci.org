# SEO guide

Publication SEO is generated from MDX frontmatter and verified during `npm run verify`.

## Per-article output

The build emits a unique title, description, canonical URL, robots directive, Open Graph and Twitter metadata, article dates and authors, publication image, keywords, and JSON-LD. Research articles include Article and BlogPosting types, WebPage, BreadcrumbList, Organization, WebSite/SearchAction, author identity. FAQ content renders as visible text only — no `FAQPage` JSON-LD is emitted (owner gate; rich results deprecated).

Set `seoTitle`, `seoDescription`, and `seoKeywords` when a focused search snippet is useful. Keep descriptions accurate, readable, and consistent with the page. The canonical URL must equal the page's official URL; alternate canonical destinations are rejected to avoid accidental duplicate or off-site canonicals. Use local images so the build remains deterministic and rights can be reviewed.

## Discovery feeds

`npm run build` updates `sitemap.xml` with articles and removes entries for pages that are no longer published. The generated research archive and category pages are indexable landing pages (unique title, description, and intro per category in `tools/build-publication.mjs`): they carry `index,follow` robots meta, self-referencing canonical and hreflang, no `X-Robots-Tag` header, and sitemap entries. The generated tag and author pages are thin listings: they carry `<meta name="robots" content="noindex,follow">`, a matching `X-Robots-Tag: noindex, follow` header in `_headers`, no hreflang, and are intentionally kept out of the sitemap. Keep those signals consistent per page family; mixing `noindex` with sitemap or hreflang entries is reported as a crawl error. Knowledge and glossary tags are plain labels, not links to `/search/?tag=` URLs, so crawlers do not discover parameterised search pages. It generates `rss.xml` from research articles and writes `assets/publication-search.json` for browser search. Do not edit these generated outputs directly.

`robots.txt` points to the sitemap. The analytics and content-insights dashboards are `noindex,follow`; they are public aggregate reports, not private administration pages.

## Validation

`npm run check` verifies generated canonical/meta tags, exactly one H1, social tags, JSON-LD, local links and fragments, automatic-link uniqueness, sitemap membership, and RSS membership. `npm test` exercises publication generation assumptions and Worker analytics. Lighthouse CI runs against representative article, archive, author, search, glossary, and home routes with performance, accessibility, best-practices, and SEO thresholds.

Search-engine scores and Core Web Vitals depend on the deployed environment and real content. CI thresholds are regression checks, not a promise of a particular ranking or Lighthouse result.

## Shared schema and metadata

After running the page generators, run `python3 tools/seo-schema.py` to ensure every page's JSON-LD graph has the shared `Organization` and `WebSite` (publisher + `SearchAction`) nodes and that Twitter Card tags mirror Open Graph. It is idempotent; `--check` reports pages that need updating. `sameAs` lists only profiles that exist (currently the GitHub repository); add social URLs to `ORG` in the script once they are published.

## hreflang (language targeting)

The site is published in English only. `tools/inject-site-metadata.mjs` (run by `npm run build`) adds two self-referencing annotations directly after the canonical link of every indexable page:

```html
<link rel="alternate" hreflang="en" href="https://spheredesci.org/<route>/">
<link rel="alternate" hreflang="x-default" href="https://spheredesci.org/<route>/">
```

Both point at the page's canonical URL, so search engines treat each URL as the single English version and the default for every other locale instead of guessing at regional variants. Pages with `noindex` or without an on-site canonical are skipped. The step strips and rewrites existing hreflang tags, so it is idempotent; do not hand-write hreflang into pages or templates. `npm run lint:html` fails when an indexable page is missing either annotation, repeats one, or points one anywhere other than its canonical URL.

If translated sections launch, add their language codes to `HREFLANG` in the script and emit the reciprocal alternates for each translated route (every language version must list all versions, including itself).

## GEO blocks, FAQ schema and social tags

- `data/geo.json` + `python3 tools/build-geo.py` inject the key-facts summary (`.geo-summary`) and the reusable FAQ section (`faq_section()` emits visible `<details>` only, no `FAQPage` node). `faqs_from_page` derives visible FAQs from a page's existing `faq-item` blocks and strips any legacy `FAQPage` node. Keep every bullet hypothesis/proposal framed.
- `python3 tools/social-meta.py` fills any missing Open Graph / Twitter Card tags and falls back to `assets/brand/sphere-og-card-1200x630-navy.webp`; existing values are never overwritten. `social_tags()` can be imported by other generators.
- `npm run build` runs all three in order. Run them after `build-directory.py`, `build-vl.py` and `build-whitepaper.mjs`, which regenerate pages.
- Interaction analytics (whitepaper, GitHub, SPHEREVL, outbound links, FAQ opens) are aggregate daily counts in `analytics_events` (migration 0004); add `data-track=\"event-name\"` to a link to override its classification.

## Lighthouse budgets

`.lighthouserc.json` fails CI on LCP above 4 s (Google's poor threshold), CLS above 0.1 and category scores below 0.9; TBT above 200 ms (the lab stand-in for INP) only warns because shared CI runners make it noisy. Target LCP is 2.5 s. The generated `research/{tag,authors}/` listing pages are intentionally `noindex`, which Lighthouse scores as not crawlable, so `assertMatrix` exempts them from the SEO category score; the indexable archive and category pages are held to the full SEO threshold while still failing on a missing title, meta description, descriptive link text or crawlable anchors, and on every performance, accessibility and best-practices threshold. The SEO score tops out at 0.92 because Lighthouse reports the Cloudflare `Content-Signal` line in robots.txt as an unknown directive; that line is intentional.
