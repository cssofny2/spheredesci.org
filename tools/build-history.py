#!/usr/bin/env python3
"""Generate the full chronological history for /changelog/.

Sources (no hand-maintained entries):
  * git history of HEAD -- every commit, including merges; the pull-request
    number is read from the commit subject ("... (#123)" squash merges and
    "Merge pull request #123 ..." merge commits).
  * data/changelog.json -- the curated semantic releases, included as
    "release" entries linking to their anchors on /changelog/.

Outputs:
  * data/history.json -- committed generated data, the fallback when a
    build environment has no git checkout. In a shallow clone (the default
    CI checkout) the script first tries `git fetch --unshallow` so the
    full history is available at build/deploy time; set
    HISTORY_NO_FETCH=1 to skip that fetch (offline builds).
  * changelog/index.html -- the history list is injected between
    <!--full-history:start--> / <!--full-history:end--> markers (inserted
    before the versioning-policy section on first run). Run this after
    tools/build-changelog.py, which regenerates the page; `npm run build`
    already wires that order, so every build/deploy picks up new commits
    with no manual editing.

Each entry links to the live page most relevant to the files it touched
(content/research/<slug>.mdx -> /research/<slug>/, <dir>/index.html ->
/<dir>/, ...); when no live page can be determined it links to the commit,
and merged pull requests are linked as well.

The bot commit that refreshes data/history.json
("chore: regenerate changelog history [skip ci]") is excluded from the
list so regeneration cannot chase its own tail.

Usage:
    python3 tools/build-history.py          # regenerate data + inject page
    python3 tools/build-history.py --check  # exit non-zero if output is stale
"""
from __future__ import annotations

import calendar
import os
import html
import json
import re
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DATA = ROOT / "data" / "history.json"
CHANGELOG_DATA = ROOT / "data" / "changelog.json"
PAGE = ROOT / "changelog" / "index.html"
REPO_URL = "https://github.com/cssofny2/spheredesci.org"
BOT_SUBJECT_PREFIX = "chore: regenerate changelog history"

MARKER_START = "<!--full-history:start-->"
MARKER_END = "<!--full-history:end-->"
MARKER_RE = re.compile(re.escape(MARKER_START) + r".*?" + re.escape(MARKER_END), re.S)

TYPE_LABELS = {
    "added": "Added",
    "changed": "Changed",
    "content": "Content",
    "fixed": "Fixed",
    "merge": "Merge",
    "release": "Release",
    "security": "Security",
}

PR_SUFFIX_RE = re.compile(r"\(#(\d+)\)\s*$")
PR_MERGE_RE = re.compile(r"^Merge pull request #(\d+)\b")


def esc(value: object) -> str:
    return html.escape(str(value), quote=True)


def human_date(iso: str) -> str:
    months = [
        "January", "February", "March", "April", "May", "June", "July",
        "August", "September", "October", "November", "December",
    ]
    year, month, day = (int(part) for part in iso[:10].split("-"))
    return f"{months[month - 1]} {day}, {year}"


def git(*args: str) -> str | None:
    try:
        result = subprocess.run(
            ["git", "-C", str(ROOT), *args],
            capture_output=True, text=True, timeout=120,
        )
    except (OSError, subprocess.SubprocessError):
        return None
    if result.returncode != 0:
        return None
    return result.stdout


def live_url_for(path: str) -> tuple[int, str] | None:
    """Map a changed file to (priority, live URL); higher priority wins."""
    if path == "index.html":
        return (70, "/")
    if path == "vote/index.html" or path.startswith("vote/"):
        # Community voting is closed; the Worker returns 410 for /vote/*.
        # Never link history entries to it (fall back to the commit URL).
        return None
    match = re.fullmatch(r"content/(research|glossary|knowledge)/([^/]+)\.mdx", path)
    if match:
        section, slug = match.groups()
        # The publication builder routes by frontmatter slug when present
        # (tools/build-publication.mjs: meta.slug || basename), so resolve
        # it from the working tree; filename is the fallback for files
        # that no longer exist at HEAD.
        source = ROOT / path
        if source.is_file():
            head = source.read_text(encoding="utf-8", errors="ignore")[:4000]
            slug_match = re.search(r"^slug:\s*[\"']?([a-z0-9]+(?:-[a-z0-9]+)*)", head, re.M)
            if slug_match:
                slug = slug_match.group(1)
        return (100 if section == "research" else 90, f"/{section}/{slug}/")
    if path == "content/whitepaper.mdx":
        return (85, "/whitepaper/")
    if path == "data/changelog.json":
        return (50, "/changelog/")
    match = re.fullmatch(r"(.+)/index\.html", path)
    if match:
        directory = match.group(1)
        if directory.startswith(("assets/", "tools/", ".github/")):
            return None
        return (40 if directory == "changelog" else 80, f"/{directory}/")
    if path.endswith(".html") and "/" in path and not path.startswith(
        ("assets/", "tools/", ".github/", "docs/")
    ):
        return (60, "/" + path)
    return None


def best_live_url(changed: list[tuple[str, str]]) -> str | None:
    best: tuple[int, str] | None = None
    for status, path in changed:
        if status.startswith("D"):
            continue
        mapped = live_url_for(path)
        if mapped is None:
            continue
        score = mapped[0] + (5 if status.startswith("A") else 0)
        if best is None or score > best[0]:
            best = (score, mapped[1])
    return best[1] if best else None


def classify(subject: str, parents: int, url: str | None) -> str:
    low = subject.lower()
    if parents > 1 or low.startswith("merge "):
        return "merge"
    if re.match(r"(fix|correct|repair|hotfix)\b", low) or "redirect error" in low:
        return "fixed"
    if re.search(r"\b(security|harden|codeql|vulnerab)", low):
        return "security"
    if re.match(r"(add|create|publish|launch|introduce|initial)\b", low):
        if url and url.startswith(("/research/", "/glossary/", "/knowledge/")):
            return "content"
        return "added"
    return "changed"


def commit_files(sha: str) -> list[tuple[str, str]]:
    out = git(
        "diff-tree", "--no-commit-id", "--name-status", "-r", "--root",
        "-m", "--first-parent", sha,
    )
    files: list[tuple[str, str]] = []
    seen: set[tuple[str, str]] = set()
    for line in (out or "").splitlines():
        parts = line.split("\t")
        if len(parts) < 2:
            continue
        entry = (parts[0], parts[-1])  # renames: keep the new path
        if entry not in seen:
            seen.add(entry)
            files.append(entry)
    return files


def git_entries() -> tuple[list[dict], bool]:
    """Return (commit entries from HEAD, True if the clone is complete)."""
    log = git(
        "log", "--date=short",
        "--format=%H%x1f%ct%x1f%cd%x1f%P%x1f%s%x1e",
    )
    if not log:
        return [], False
    shallow = (git("rev-parse", "--is-shallow-repository") or "").strip() == "true"
    if shallow and os.environ.get("HISTORY_NO_FETCH") != "1":
        # Default CI checkouts are shallow (fetch-depth: 1). Deepen the
        # clone so every commit is listed; failure is non-fatal because
        # collect() then unions in the committed data/history.json.
        if git("fetch", "--unshallow", "--quiet") is not None:
            shallow = (git("rev-parse", "--is-shallow-repository") or "").strip() == "true"
            if not shallow:
                return git_entries()
    entries = []
    for record in log.split("\x1e"):
        record = record.strip("\n")
        if not record.strip():
            continue
        sha, ts, date, parents, subject = record.split("\x1f", 4)
        subject = subject.strip()
        if subject.startswith(BOT_SUBJECT_PREFIX):
            continue
        pr_match = PR_SUFFIX_RE.search(subject) or PR_MERGE_RE.match(subject)
        pr = int(pr_match.group(1)) if pr_match else None
        title = PR_SUFFIX_RE.sub("", subject).strip()
        url = best_live_url(commit_files(sha))
        entries.append({
            "date": date,
            "ts": int(ts),
            "type": classify(title, len(parents.split()), url),
            "title": title,
            "url": url or f"{REPO_URL}/commit/{sha}",
            "commit": sha,
            "commit_url": f"{REPO_URL}/commit/{sha}",
            "pr": pr,
            "pr_url": f"{REPO_URL}/pull/{pr}" if pr else None,
        })
    return entries, not shallow


def release_entries() -> list[dict]:
    try:
        data = json.loads(CHANGELOG_DATA.read_text(encoding="utf-8"))
    except (OSError, ValueError):
        return []
    entries = []
    for release in data.get("releases", []):
        version = str(release["version"]).lstrip("v")
        anchor = "v" + re.sub(r"[^a-zA-Z0-9]+", "-", version).strip("-").lower()
        date = str(release["date"])[:10]
        year, month, day = (int(part) for part in date.split("-"))
        entries.append({
            "date": date,
            "ts": calendar.timegm((year, month, day, 0, 0, 0)),
            "type": "release",
            "title": f"v{version} — {release['title']}",
            "url": f"/changelog/#{anchor}",
            "commit": None,
            "commit_url": None,
            "pr": None,
            "pr_url": None,
        })
    return entries


def committed_entries() -> list[dict]:
    try:
        data = json.loads(DATA.read_text(encoding="utf-8"))
    except (OSError, ValueError):
        return []
    entries = [e for e in data.get("entries", []) if e.get("type") != "release"]
    for entry in entries:
        # Entries recorded while /vote/ was live must not keep linking to
        # the now-closed (410) voting pages.
        if str(entry.get("url", "")).startswith("/vote"):
            entry["url"] = entry.get("commit_url") or f"{REPO_URL}/commits/main/"
    return entries


def collect() -> list[dict]:
    entries, complete = git_entries()
    if not complete:
        # No git / shallow clone: keep every entry already on record in the
        # committed data file, unioned with whatever git could see.
        known = {e["commit"] for e in entries if e.get("commit")}
        entries += [e for e in committed_entries() if e.get("commit") not in known]
    entries += release_entries()
    # Newest first by displayed date; timestamp only orders within a date
    # (curated releases carry midnight UTC, so raw-ts sorting would drop
    # them below late-evening commits from the previous day).
    entries.sort(key=lambda e: (e["date"], e["ts"], e.get("commit") or ""), reverse=True)
    return entries


def render_section(entries: list[dict]) -> str:
    items = []
    for entry in entries:
        label = TYPE_LABELS.get(entry["type"], "Changed")
        links = []
        if entry.get("pr_url"):
            links.append(
                f'<a class="cl-item-link" href="{esc(entry["pr_url"])}" '
                f'rel="noopener">PR #{entry["pr"]}</a>'
            )
        if entry.get("commit_url") and entry["url"] != entry["commit_url"]:
            links.append(
                f'<a class="cl-item-link" href="{esc(entry["commit_url"])}" '
                f'rel="noopener">commit {esc(entry["commit"][:7])}</a>'
            )
        link_html = f' <span class="cl-history-links">{" &middot; ".join(links)}</span>' if links else ""
        items.append(
            f'<li class="cl-item cl-history-item" data-change-type="{esc(entry["type"])}">'
            f'<time class="cl-history-date" datetime="{esc(entry["date"])}">'
            f'{esc(entry["date"])}</time>'
            f'<span class="cl-type cl-type-{esc(entry["type"])}">{label}</span>'
            f'<span class="cl-item-text">'
            f'<a href="{esc(entry["url"])}">{esc(entry["title"])}</a>{link_html}'
            f'</span></li>'
        )
    newest, oldest = entries[0]["date"], entries[-1]["date"]
    return (
        f"{MARKER_START}\n"
        '<section aria-labelledby="full-history">'
        '<h2 id="full-history">Full chronological history</h2>'
        f'<p>Every recorded change to spheredesci.org, newest first: '
        f'{len(entries)} entries from {human_date(oldest)} to '
        f'{human_date(newest)}, generated automatically from the '
        f'<a href="{REPO_URL}/commits/main/" rel="noopener">git commit and '
        f'merged pull-request history</a> plus the curated releases above. '
        f'New entries appear on their own with each merged change &mdash; '
        f'this list is rebuilt by <code>tools/build-history.py</code> on '
        f'every site build. Titles link to the live page where one applies, '
        f'otherwise to the commit.</p>'
        f'<ol class="cl-items cl-history-list">{"".join(items)}</ol>'
        '</section>\n'
        f"{MARKER_END}"
    )


def inject(page_html: str, section: str) -> str:
    if MARKER_START in page_html and MARKER_END in page_html:
        page_html = MARKER_RE.sub(lambda _: section, page_html, count=1)
    elif '<section aria-labelledby="versioning-policy">' in page_html:
        page_html = page_html.replace(
            '<section aria-labelledby="versioning-policy">',
            section + '\n<section aria-labelledby="versioning-policy">',
            1,
        )
    elif "</article>" in page_html:
        page_html = page_html.replace("</article>", section + "\n</article>", 1)
    else:
        raise RuntimeError("changelog/index.html has no injection point for the full history")
    toc_link = '<a href="#full-history">Full chronological history</a>'
    if toc_link not in page_html and '<a href="#versioning-policy">' in page_html:
        page_html = page_html.replace(
            '<a href="#versioning-policy">',
            toc_link + '<a href="#versioning-policy">',
            1,
        )
    return page_html


def main() -> int:
    check = "--check" in sys.argv
    entries = collect()
    if not entries:
        print("No history entries found (no git history, no committed data).", file=sys.stderr)
        return 1

    payload = {
        "description": (
            "Generated by tools/build-history.py from git history (commits and "
            "merged pull requests) plus data/changelog.json releases. Do not "
            "edit by hand; regenerated on every build from git history."
        ),
        "count": len(entries),
        "newest": entries[0]["date"],
        "oldest": entries[-1]["date"],
        "entries": entries,
    }
    data_text = json.dumps(payload, indent=2, ensure_ascii=False) + "\n"

    changed = 0
    if not DATA.exists() or DATA.read_text(encoding="utf-8") != data_text:
        changed += 1
        if not check:
            DATA.write_text(data_text, encoding="utf-8", newline="\n")
            print("wrote", DATA.relative_to(ROOT))

    if PAGE.exists():
        before = PAGE.read_text(encoding="utf-8")
        after = inject(before, render_section(entries))
        if after != before:
            changed += 1
            if not check:
                PAGE.write_text(after, encoding="utf-8", newline="\n")
                print("updated", PAGE.relative_to(ROOT))

    print(
        f"Full history: {len(entries)} entries, "
        f"{entries[-1]['date']} to {entries[0]['date']} (newest first)."
    )
    if check and changed:
        print(f"History output is stale ({changed} file(s) out of date).", file=sys.stderr)
        return 1
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
