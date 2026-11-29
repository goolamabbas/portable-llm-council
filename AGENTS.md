# Repository Instructions (`portable-llm-council`)

Standing editorial, skill, and technical rules for updating this repository and its GitHub Pages site.

## Audience & Voice
- **Primary audience:** Everyday AI users (founders, managers, analysts, writers, and developers) running Claude Desktop/Code, ChatGPT Desktop/Codex, OpenCode 2.x, Factory Droid, Cursor, Command Code, or Grok Build.
- **Plain, confident prose:** Lead with why blind peer review beats asking one AI (or five models in one chat). Cut repeated disclaimers, textbook hedging, and unexplained developer jargon.
- **Verify live before claiming:** Check official vendor docs before changing onboarding paths, plan details, or subagent frontmatter/TOML fields, and update the check date in the matching `llm-council/references/*.md`.

## Single Source of Truth & Skill Hygiene
- Keep one shared methodology in `llm-council/SKILL.md` and `llm-council/references/subagents.md`; keep app-specific behavior in `llm-council/references/*.md` and `*-llm-council/*-subagents/`.
- Keep root `SKILL.md` lean with plain-English triggers + crisp negative triggers; never allow faking blind peer review in a single context window (offer the opt-in labeled 5-lens single-chat stress test instead).
- Preserve historical run records in `examples/` unchanged; put editorial summaries in `site/templates/` and verification notes in separate files.

## Site Build, Markdown & QA Gate
- **Build & package commands:** `node site/build.mjs` builds `_site/` (no npm packages required); `python3 scripts/package-release.py` builds deterministic `dist/llm-council.zip`, `dist/portable-llm-council-bundle.zip`, and `dist/SHA256SUMS`.
- **Markdown & CSS traps:** Never put paired single tildes (`~...~`) on the same line (GFM renders `<del>`; write `about ...`). Keep `minmax(0, 1fr)` on CSS Grid tracks plus `min-width: 0` and `overflow-wrap: anywhere` on cards, grids, and code blocks.
- **Links & arrows:** Use `→` (other page), `↓`/`↑` (same-page jump or download), and `<span aria-hidden="true">↗</span><span class="sr-only"> (opens in a new tab)</span>` for external links. Point subpage back-links to their parent guide.
- **Pre-merge checks:** Verify (1) `0` broken internal links/anchors, (2) `0` unexpected `<del>` tags, (3) canonical homepage `og:url` (`.../`), (4) clean desktop (1280px) and mobile (390px, `0` px horizontal overflow) rendering in a real browser, and (5) live behavioral check after any skill/subagent edit.
- **Deployment:** Merging to `main` runs `.github/workflows/pages.yml` automatically. Do not enable GitHub's "Automatically delete head branches" repo setting.
