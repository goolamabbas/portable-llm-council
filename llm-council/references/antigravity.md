# Google Antigravity execution notes

This adapter maps the shared council assignments to Google Antigravity across Antigravity App, Antigravity CLI (`agy`), and Antigravity IDE.

## Discovery

- **Personal locations (shared across App, CLI, and IDE):** `~/.gemini/config/skills/llm-council/` (or list `~/.agents/skills` in `~/.gemini/config/skills.json`, or symlink `~/.gemini/config/skills/llm-council` on macOS/Linux) and `~/.gemini/config/agents/council-{advisor,reviewer,chair}.md`. When using the shared personal skill, check which copy the active surface loads. A Gemini-specific copy can take precedence.
- **Workspace locations:** `.agents/skills/llm-council/` and `.agents/agents/council-{advisor,reviewer,chair}.md`.
- Verify discovery of `llm-council` and all three custom agents (`council-advisor`, `council-reviewer`, `council-chair`) in the active session (or via `/agents` in CLI / Customizations in IDE); files on disk alone are insufficient.

## Dispatch & completion

- Select registered `council-advisor`, `council-reviewer`, and `council-chair` through `invoke_subagent`, passing `TypeName` (`"council-advisor"`, `"council-reviewer"`, or `"council-chair"`), a neutral `Role` (for example `"Council Advisor 1"`, `"Blind Reviewer 1"`, or `"Council Chair"` — never leak lens names or canonical slot order in reviewer `Role` labels), `Model: "inherit"`, and the complete [dispatch packet](subagents.md#dispatch-templates-and-records) in `Prompt`.
- Subagents start with a clean-slate context window (no parent conversation history) and run concurrently in the background.
- Wait for every worker's final `send_message` result across round barriers: five advisor answers before Round 2, five fresh blind reviews before Round 3, and the chair verdict before saving final artifacts.
- Never re-awaken an advisor into a reviewer via direct messaging; always spawn fresh subagent sessions for Round 2 and Round 3.

## Tool, MCP & ambient boundaries

- Definitions set `tools: []`, `mcpServers: []`, `skills: []`, `subagent: true`, `mainAgent: false`, `model: inherit`, and `commandExecutionPolicy: off`.
- Verify observable tools and the return channel on the executing surface. The expected built-ins include `send_message` and `manage_task`. Preserve the default return channel. Report unexpected capabilities or settings you cannot inspect.
- **Ambient instructions still load:** Workspace `AGENTS.md` and `GEMINI.md` files load into subagents under `<user_rules>`. Keep identity mappings, prior reviews, and working records out of shared instruction files and worker-readable project folders, and disclose this ambient boundary honestly in the transcript.

## Model settings & surface scope

- Definitions use `model: inherit` so workers inherit the active session model (for example `gemini-4-hydrogen-medium` on free personal Google accounts or paid plans).
- In non-interactive CLI mode, put `-p` immediately before the prompt string. Keep existing permission controls in place.
- Reference docs: [custom subagents](https://antigravity.google/docs/subagents/), [agent skills](https://antigravity.google/docs/skills/), [customization discovery](https://antigravity.google/docs/customization-discovery/).
