# Portable LLM Council v0.4.0

A full editorial, onboarding, skill, and sub-agent overhaul built for everyday decision-makers and developers alike.

## What changed

- **Fixed Codex sub-agent isolation:** Replaced ignored `sandbox_mode = "read-only"` in `codex-llm-council/codex-subagents/council_*.toml` with OpenAI's documented custom-agent restriction keys (`features.shell_tool = false`, `features.apps = false`, `features.plugins = false`, `features.memories = false`, `features.request_permissions_tool = false`, `skills.include_instructions = false`, `skills.bundled.enabled = false`).
- **Sharper skill triggers and honest single-chat fallback:** Broadened `llm-council/SKILL.md` frontmatter with plain-English triggers alongside crisp negative triggers, streamlined root instructions, relaxed reviewer target length to 150-250 words so arithmetic checks are never truncated, and added an explicit opt-in **5-lens single-chat stress test (not a blind council)** fallback when run in single-chat apps without subagent support.
- **Harmonized Factory Droid roles and live-verified adapter notes:** Trimmed redundant wording in `droid-llm-council/droid-subagents/council-*.md`, updated Cursor CLI `.cursor/agents/` scope, Grok Build `run_in_background` parameter name, Claude claude.ai synced-skills note, OpenCode Desktop coverage, and Factory pinned-model fallback behavior.
- **Verified release packages & 1-line `install.md`:** Added deterministic `scripts/package-release.py` shipping `llm-council.zip` (for Claude Web/Desktop upload or cross-app skill install), `portable-llm-council-bundle.zip` (shared skill + all 7 sub-agent adapters), and `SHA256SUMS`, plus a root `install.md` for verified 1-line assistant installation.
- **Website overhaul:** Rewrote the guide around non-programmer clarity, consolidated duplicate ClearFold sections, added clean Markdown rendering for the embedded decision brief and transcript answers, rendered `when-to-use`, `skill`, `credits`, `license`, and verification notes inside site chrome with parent breadcrumbs, and rebuilt `style.css` with `minmax(0, 1fr)` and zero mobile overflow.
