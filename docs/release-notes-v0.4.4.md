# Portable LLM Council v0.4.4

Replaces technical "fail closed" jargon with plain-English explanations across the guide, installer, skill, and references while keeping the exact stop-and-report behavior when any isolated role is missing.

## What changed

- **Plain-English copy across the guide and docs:** Replaced `"fails closed"` / `"fail-closed"` across the Home page, `/get-started/`, `/skill/`, `README.md`, `install.md`, `docs/project-installation.md`, `llm-council/SKILL.md`, `llm-council/references/subagents.md`, `llm-council/references/commandcode.md`, and `AGENTS.md` with clear descriptions of what actually happens (if any of the three role files is missing, your assistant stops and tells you what to install instead of quietly running a weaker review).
- **Refreshed deterministic release ZIPs:** Rebuilt `llm-council.zip`, `portable-llm-council-bundle.zip`, and `SHA256SUMS`. All 21 native sub-agent definitions are unchanged.
