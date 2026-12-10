#!/usr/bin/env python3
"""Static QA checks for the built _site/ output and repository Markdown files.

Run after:
  python3 scripts/package-release.py
  node site/build.mjs
"""

from __future__ import annotations

import glob
import html.parser
import os
import re
import sys
from pathlib import Path
from urllib.parse import urldefrag, urljoin

REPO = Path(__file__).resolve().parent.parent
SITE = REPO / "_site"

SAVED_REPORTS = {
    "sample/retainer/claude-report.html",
    "sample/retainer/report.html",
    "sample/retainer/droid-report.html",
    "sample/retainer/codex-report.html",
    "sample/retainer/commandcode-report.html",
    "sample/retainer/antigravity-report.html",
    "sample/cofounding/glm-report.html",
    "sample/cofounding/gemini-report.html",
}


class HtmlAuditor(html.parser.HTMLParser):
    def __init__(self) -> None:
        super().__init__()
        self.ids: set[str] = set()
        self.h1 = 0
        self.del_count = 0
        self.canonical: str | None = None
        self.og_url: str | None = None
        self.og_image: str | None = None
        self.twitter_card: str | None = None
        self.twitter_image: str | None = None
        self.links: list[str] = []
        self.raw_license_links: list[str] = []

    def handle_starttag(self, tag: str, attrs: list[tuple[str, str | None]]) -> None:
        d = {k: v for k, v in attrs if v is not None}
        if "id" in d:
            self.ids.add(d["id"])
        if tag == "h1":
            self.h1 += 1
        if tag == "del":
            self.del_count += 1
        if tag == "link" and d.get("rel") == "canonical":
            self.canonical = d.get("href")
        if tag == "meta":
            prop = d.get("property")
            name = d.get("name")
            if prop == "og:url":
                self.og_url = d.get("content")
            elif prop == "og:image":
                self.og_image = d.get("content")
            elif name == "twitter:card":
                self.twitter_card = d.get("content")
            elif name == "twitter:image":
                self.twitter_image = d.get("content")
        if tag == "a" and "href" in d:
            href = d["href"]
            if not href.startswith(("http://", "https://", "mailto:", "data:", "javascript:")):
                path_part, _ = urldefrag(href)
                if path_part == "LICENSE" or path_part.endswith("/LICENSE"):
                    self.raw_license_links.append(href)
        if tag in ("a", "link") and "href" in d:
            self.links.append(d["href"])
        if tag in ("img", "script") and "src" in d:
            self.links.append(d["src"])


def main() -> int:
    errors: list[str] = []

    if not SITE.is_dir():
        print("ERROR: _site/ does not exist. Run `node site/build.mjs` first.", file=sys.stderr)
        return 1

    html_files = sorted(glob.glob(str(SITE / "**" / "*.html"), recursive=True))
    if not html_files:
        print("ERROR: No HTML files found in _site/.", file=sys.stderr)
        return 1

    id_map: dict[str, set[str]] = {}
    links_to_check: list[tuple[str, str]] = []

    for f in html_files:
        rel = os.path.relpath(f, SITE)
        txt = Path(f).read_text(encoding="utf-8")
        if "(0 GOAT)" in txt:
            errors.append(f"{rel}: contains corrupted '(0 GOAT)'")
        if "&lt;br&gt;" in txt:
            errors.append(f"{rel}: contains literal '&lt;br&gt;'")
        if "/Users/" in txt:
            errors.append(f"{rel}: contains local '/Users/' path leak")

        auditor = HtmlAuditor()
        auditor.feed(txt)
        id_map[rel] = auditor.ids

        if auditor.del_count > 0:
            errors.append(f"{rel}: found {auditor.del_count} <del> tag(s) (check for paired single tildes; write 'about ...')")
        if auditor.h1 != 1:
            errors.append(f"{rel}: h1={auditor.h1} (expected 1)")
        if auditor.raw_license_links:
            errors.append(f"{rel}: raw extensionless LICENSE link(s): {auditor.raw_license_links}")
        if rel not in SAVED_REPORTS:
            if not auditor.canonical:
                errors.append(f"{rel}: missing <link rel='canonical'>")
            elif auditor.canonical.endswith("/index.html"):
                errors.append(f"{rel}: canonical URL ends with /index.html ({auditor.canonical!r})")
            if not auditor.og_image:
                errors.append(f"{rel}: missing og:image meta tag")
            if auditor.twitter_card != "summary_large_image":
                errors.append(f"{rel}: twitter:card={auditor.twitter_card!r} (expected 'summary_large_image')")
            if not auditor.twitter_image:
                errors.append(f"{rel}: missing twitter:image meta tag")
        if rel == "index.html" and auditor.og_url != "https://goolamabbas.github.io/portable-llm-council/":
            errors.append(f"index.html: og:url={auditor.og_url!r}")

        for href in auditor.links:
            if href.startswith(("http://", "https://", "mailto:", "data:", "javascript:")):
                continue
            links_to_check.append((rel, href))

    # Validate all internal links and fragment anchors
    for src_rel, href in links_to_check:
        base_url = "/" + src_rel
        target_url, frag = urldefrag(urljoin(base_url, href))
        target_rel = target_url.lstrip("/")
        if target_rel == "" or target_rel.endswith("/"):
            target_rel += "index.html"
        full = SITE / target_rel
        if not full.exists():
            errors.append(f"{src_rel} -> {href}: missing target {target_rel}")
        elif frag and target_rel in id_map and frag not in id_map[target_rel]:
            errors.append(f"{src_rel} -> {href}: missing anchor #{frag} in {target_rel}")

    # Verify sitemap.xml excludes raw saved HTML reports
    sitemap_path = SITE / "sitemap.xml"
    if not sitemap_path.exists():
        errors.append("sitemap.xml missing")
    else:
        sitemap = sitemap_path.read_text(encoding="utf-8")
        for sr in SAVED_REPORTS:
            if sr in sitemap:
                errors.append(f"sitemap.xml includes saved report {sr}")

    # Verify get-started page matches SKILL.md version and dist/SHA256SUMS
    skill_text = (REPO / "llm-council" / "SKILL.md").read_text(encoding="utf-8")
    m = re.search(r'^\s*version:\s*"([^"]+)"', skill_text, re.M)
    if not m:
        errors.append("llm-council/SKILL.md: missing metadata.version")
    else:
        version = m.group(1)
        gs_html = (SITE / "get-started" / "index.html").read_text(encoding="utf-8")
        if f"v{version}" not in gs_html:
            errors.append(f"get-started/index.html missing release tag v{version}")
        sums_path = REPO / "dist" / "SHA256SUMS"
        if sums_path.exists():
            sha = sums_path.read_text(encoding="utf-8").split()[0]
            if sha not in gs_html:
                errors.append(f"get-started/index.html missing bundle SHA-256 {sha}")
        for pinned in ("README.md", "install.md"):
            content = (REPO / pinned).read_text(encoding="utf-8")
            if f"v{version}" not in content:
                errors.append(f"{pinned} missing pinned release tag v{version}")

    # Verify no paired single tildes (~...~) on the same Markdown line outside examples/
    for md in sorted(glob.glob(str(REPO / "**" / "*.md"), recursive=True)):
        rel_md = os.path.relpath(md, REPO)
        if rel_md.startswith(("_site/", "examples/", "dist/")):
            continue
        for lineno, line in enumerate(Path(md).read_text(encoding="utf-8").splitlines(), 1):
            stripped = re.sub(r"`[^`]*`", "", line)
            if re.search(r"~[^~\s][^~]*~", stripped):
                errors.append(f"{rel_md}:{lineno}: paired single tilde triggers GFM <del>: {line.strip()[:80]}")

    print(f"Checked {len(html_files)} HTML files in _site/ and repository Markdown files.")
    if errors:
        print(f"FAILED with {len(errors)} error(s):", file=sys.stderr)
        for e in errors:
            print(f"  - {e}", file=sys.stderr)
        return 1

    print("ALL STATIC QA CHECKS PASSED.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
