# Portable LLM Council v0.7.0

Focuses the package on **five well-isolated harnesses** (three with published end-to-end runs) by pausing Cursor and Grok Build while Grok Build 2.0's unified sub-agent schema and isolation boundaries settle.

## What changed

- **Paused Cursor and Grok Build (`5` harnesses / `15` role files):** Following Cursor's renaming to Grok Build on November 30, 2026, Grok Build currently splits custom sub-agents across two different surfaces (Agents Window `.cursor/agents/` with full parent tool/MCP inheritance, and Terminal UI `.grok/agents/` migrating from `1.x` to `2.0` with an undocumented subagent frontmatter schema and newly introduced agent-to-agent messaging). Removed `cursor-llm-council/`, `grok-llm-council/`, `llm-council/references/cursor.md`, and `llm-council/references/grok-build.md`, and added a transparent pause note on `/get-started/`, `README.md`, `install.md`, and `docs/project-installation.md`.
- **Stronger, cleaner 5-harness matrix:** All five remaining harnesses (**Claude Code**, **Droid**, **OpenCode 2.x**, **Command Code**, and **Codex**) disable file-read and shell tools in their role definitions, and three of the five (60%) have published end-to-end council runs in this repository.
- **Version & release sync (`v0.7.0`):** Updated `llm-council/SKILL.md`, all 15 remaining role files (`portable-llm-council-version: 0.7.0`), `scripts/package-release.py`, pinned `install.md` prompt, and deterministic `portable-llm-council-bundle.zip` + `SHA256SUMS`.
