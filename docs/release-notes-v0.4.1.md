# Portable LLM Council v0.4.1

Clarifies portable Agent Skills compatibility, reorders installation around universal methods instead of a closed app list, and standardizes natural tool naming across the site, skill, and installation docs.

## What changed

- **Method-first installation:** Reordered `/get-started/` and `README.md` to lead with (1) **Point-and-click ZIP upload** (Claude Web, Desktop, or Cowork including Free plans, or any GUI app accepting skill ZIPs) and (2) **Any app or agent with local file access** (OpenCode, Command Code, Claude Code, Codex, ChatGPT Desktop, Cursor, Droid, Windsurf, or any other Agent Skills app across desktop, TUI, or CLI).
- **Clear split between portable skill and bundled native sub-agents:** Made explicit across the Hero, `/get-started/`, `/skill/`, `SKILL.md`, `README.md`, `install.md`, and `docs/project-installation.md` that the core `llm-council` skill follows the open Agent Skills standard (`SKILL.md`), while the seven bundled sub-agent packs are optional native role definitions for harnesses whose exact sub-agent schemas and locations are verified. Updated `install.md` so other Agent Skills apps install the portable skill cleanly without ever guessing unverified sub-agent directories.
- **Natural tool names:** Removed awkward repeated surface qualifiers ("OpenCode Desktop", "Factory Desktop / Droid CLI", "Cursor Desktop Editor") across the site, references, and `AGENTS.md`, keeping surface qualifiers only where behavior or paths actually depend on the surface.
- **Refreshed deterministic release ZIPs:** Rebuilt `llm-council.zip`, `portable-llm-council-bundle.zip`, and `SHA256SUMS` to match updated `SKILL.md`, `references/`, and `install.md`. All 21 native sub-agent definitions are unchanged.
