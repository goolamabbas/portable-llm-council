# Repository Instructions (`portable-llm-council`)

Standing editorial, skill, and technical rules for updating this repository and its GitHub Pages site.

## Audience, Minimum Requirement & Voice
- **Primary audience & why "portable":** Everyday AI users worldwide. Portability serves two concrete goals without splitting harnesses into rigid buckets: (1) keeping rigorous decision review accessible across purchasing power (harnesses like **OpenCode 2.x** and **Command Code** offer low-cost plans that unlock capable open-source and open-weight models for emerging-market and budget-conscious users), and (2) letting users compare how model choice changes the verdict on the exact same method, whether switching models inside one multi-model harness (such as OpenCode, Command Code, Droid, or Cursor) or running across multiple subscriptions.
- **Minimum harness requirement (stop on missing roles, no single-chat fallback):** A real blind-review council requires **both** the shared `llm-council` skill **and** the three isolated native role files (`council-advisor`, `council-reviewer`, `council-chair`, or `council_*` in Codex) on one of the **7 verified harnesses** (OpenCode 2.x, Command Code, Claude Code, Codex / ChatGPT Desktop, Droid, Cursor, Grok Build). If any role is missing, stop and report what is missing instead of falling back to an unrestricted worker; single-chat surfaces (Claude Web, Desktop Chat, Cowork, ChatGPT Web/Work, ordinary Grok chat) are unsupported and must stop cleanly rather than faking blind review or offering a single-chat substitute. Never guess sub-agent paths for unlisted harnesses. Explain this in plain English on public pages (avoid jargon like "fails closed").
- **Natural tool names:** Refer to **OpenCode**, **Command Code**, **Droid**, **Cursor**, **Claude Code**, **Codex**, and **Grok Build** naturally; add a surface qualifier (Web, Desktop, Cowork, TUI, CLI, Code tab) only when a concrete instruction, behavior, or path depends on that surface.
- **Plain, confident prose & live verification:** Lead with why blind peer review beats asking one AI (or five models in one chat). Cut repeated disclaimers and verify official vendor docs before changing onboarding paths, plan details, or sub-agent schemas (updating the check date in `llm-council/references/*.md`).

## Single Source of Truth & Skill Hygiene
- Keep one shared methodology in `llm-council/SKILL.md` and `llm-council/references/subagents.md`; keep harness-specific details in `llm-council/references/*.md` and `*-llm-council/*-subagents/`.
- Keep root `SKILL.md` lean with plain-English triggers + crisp negative triggers; never allow faking blind peer review in a single context window or running an unisolated council.
- Preserve historical run records in `examples/` unchanged; put editorial summaries in `site/templates/` and verification notes in separate files.

## Site Build, Markdown & QA Gate
- **Build & package commands:** `node site/build.mjs` builds `_site/` (no npm packages required); `python3 scripts/package-release.py` builds deterministic `dist/llm-council.zip`, `dist/portable-llm-council-bundle.zip`, and `dist/SHA256SUMS`.
- **Markdown & CSS traps:** Never put paired single tildes (`~...~`) on the same line (GFM renders `<del>`; write `about ...`). Keep `minmax(0, 1fr)` on CSS Grid tracks plus `min-width: 0` and `overflow-wrap: anywhere` on cards, grids, and code blocks.
- **Links & arrows:** Use `→` (other page), `↓`/`↑` (same-page jump or download), and `<span aria-hidden="true">↗</span><span class="sr-only"> (opens in a new tab)</span>` for external links. Point subpage back-links to their parent guide.
- **Pre-merge checks:** Verify (1) `0` broken internal links/anchors, (2) `0` unexpected `<del>` tags, (3) canonical homepage `og:url` (`.../`), (4) clean desktop (1280px) and mobile (390px, `0` px horizontal overflow) rendering in a real browser, and (5) live behavioral check after any skill/subagent edit.
- **Deployment:** Merging to `main` runs `.github/workflows/pages.yml` automatically. Do not enable GitHub's "Automatically delete head branches" repo setting.
