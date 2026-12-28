#!/usr/bin/env python3
"""Synchronize navigation, shared footer, and self-hosted font preload across static HTML pages.

Preserves all page metadata, scripts, and main content while keeping shared chrome
and font loading consistent with tools/nav_spec.py.
"""
from __future__ import annotations

import pathlib
import re
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / "tools"))

from nav_spec import FOOTER_HTML, nav_key_for_relpath, render_nav  # noqa: E402

SKIP_DIRS = {"node_modules", ".git", ".github", ".wrangler", "tools", "data", "content", "worker", "migrations", "docs"}
SKIP_FILES = {"panton.html"}
NAV_RE = re.compile(r'<nav class="site-nav"[\s\S]*?</nav>')
FOOTER_RE = re.compile(r'<footer class="site-footer">[\s\S]*?</footer>')
FONT_LINK_RE = re.compile(
    r'(?:<link\s+rel="preconnect"\s+href="https://fonts\.g(?:oogleapis|static)\.com"[^>]*>\s*)+'
    r'(?:<link[^>]+href="https://fonts\.googleapis\.com/css2\?[^"]+"[^>]*>\s*)?'
    r'|<link[^>]+href="https://fonts\.googleapis\.com/css2\?[^"]+"[^>]*>\s*',
    re.IGNORECASE,
)
FONT_PRELOAD = '<link rel="preload" as="font" type="font/woff2" href="/assets/fonts/inter-latin.woff2" crossorigin>'
SITE_CSS_RE = re.compile(r'(<link[^>]+href="/assets/(?:tailwind|site)\.css"[^>]*>)')
THEME_COLOR_RE = re.compile(r'<meta\b[^>]*name=["\']theme-color["\'][^>]*>', re.IGNORECASE)
THEME_COLOR_TAG = '<meta name="theme-color" content="#0a0514">'  # landing-dark canonical


def main() -> int:
    updated = 0
    for path in sorted(ROOT.rglob("*.html")):
        rel = path.relative_to(ROOT)
        if any(part in SKIP_DIRS for part in rel.parts) or rel.name in SKIP_FILES or rel.parts[:2] == ("projects", "panton"):
            continue
        html = path.read_text(encoding="utf-8")
        new_html = html

        if '<nav class="site-nav"' in new_html:
            key = nav_key_for_relpath(rel.as_posix())
            new_nav = render_nav(key, include_skip=False)
            new_html, _ = NAV_RE.subn(lambda _: new_nav, new_html, count=1)

        if '<footer class="site-footer">' in new_html:
            new_html, _ = FOOTER_RE.subn(lambda _: FOOTER_HTML, new_html, count=1)

        new_html = FONT_LINK_RE.sub("", new_html)
        if "/assets/site.css" in new_html and '/assets/fonts/inter-latin.woff2' not in new_html:
            new_html, _ = SITE_CSS_RE.subn(lambda m: f"{FONT_PRELOAD}\n{m.group(1)}", new_html, count=1)

        # Landing-dark canonical theme-color on every synced page
        # (Panton is skipped above; it is a separate business).
        if THEME_COLOR_RE.search(new_html):
            seen = False
            def _theme(_m):
                nonlocal seen
                if seen:
                    return ""
                seen = True
                return THEME_COLOR_TAG
            new_html = THEME_COLOR_RE.sub(_theme, new_html)
        elif "</head>" in new_html:
            new_html = new_html.replace("</head>", THEME_COLOR_TAG + "</head>", 1)

        if new_html != html:
            path.write_text(new_html, encoding="utf-8", newline="\n")
            updated += 1
    print(f"Synced chrome & fonts across {updated} HTML file(s).")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
