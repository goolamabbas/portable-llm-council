# Portable LLM Council v0.4.2

Enforces fail-closed sub-agent isolation across all seven supported harnesses and makes harness coverage unmistakably clear across the guide and installer.

## What changed

- **Fail-closed across all 7 harnesses (no silent generic-worker fallback):** Updated `llm-council/SKILL.md`, `llm-council/references/subagents.md`, `claude-code.md`, `codex.md`, `cursor.md`, `opencode.md`, and `grok-build.md` (matching `factory-droid.md` and `commandcode.md`) so the coordinator always requires the three registered isolated council roles and stops to report a setup gap if any role is missing rather than silently running unrestricted generic sub-agents.
- **Crystal-clear harness coverage:** Updated the Home page, `/get-started/`, `/skill/`, `README.md`, `install.md`, `docs/project-installation.md`, and `AGENTS.md` to state clearly which seven harnesses currently ship verified isolated sub-agents for the full blind-review council (Claude Code, Codex / ChatGPT Desktop, OpenCode 2.x, Droid, Cursor, Command Code, and Grok Build), while keeping the single-chat ZIP upload path honest as an opt-in labeled 5-lens stress test.
- **Refreshed deterministic release ZIPs:** Rebuilt `llm-council.zip`, `portable-llm-council-bundle.zip`, and `SHA256SUMS`. All 21 native sub-agent definitions are unchanged.
