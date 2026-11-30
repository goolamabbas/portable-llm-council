# Project-only installation

Choose **personal installation** ("for all my projects") when you want the council available in every folder you open on your computer. Choose **project-only installation** when you want the council limited to one repository, or shared with teammates through Git.

## Required project paths (7 supported harnesses)

A full isolated blind-review council requires **both** the shared `llm-council/` skill folder **and** the three native role files (`council-advisor`, `council-reviewer`, `council-chair`, or `council_*` in Codex) for your harness. If any of the three roles is missing or unregistered, your assistant stops and reports what is missing rather than quietly falling back to an unrestricted worker.

All paths below are relative to the **target project root**.

| Supported harness | Project skill destination | Project agent destination (required) | Source role files in bundle |
| --- | --- | --- | --- |
| Claude Code (including Claude Desktop Code tab) | `.claude/skills/llm-council/` | `.claude/agents/` | `claude-llm-council/claude-subagents/*.md` |
| Codex (including ChatGPT Desktop Codex) | `.agents/skills/llm-council/` | `.codex/agents/` | `codex-llm-council/codex-subagents/*.toml` |
| OpenCode 2.x | `.agents/skills/llm-council/` | `.opencode/agents/` | `opencode-llm-council/opencode-subagents/*.md` |
| Droid (Factory) | `.agents/skills/llm-council/` | `.factory/droids/` | `droid-llm-council/droid-subagents/*.md` |
| Cursor | `.agents/skills/llm-council/` | `.cursor/agents/` | `cursor-llm-council/cursor-subagents/*.md` |
| Command Code | `.agents/skills/llm-council/` | `.commandcode/agents/` | `commandcode-llm-council/commandcode-subagents/*.md` |
| Grok Build | `.grok/skills/llm-council/` | `.grok/agents/` | `grok-llm-council/grok-subagents/*.md` |

> **Cursor CLI note:** Cursor's CLI and hosted Cloud Agents do **not** read personal subagents from `~/.cursor/agents/`. Always use `.cursor/agents/` inside the project when running Cursor from the CLI or in Cloud Agents.

Example for Droid (macOS / Linux; on Windows, use the 1-line assistant prompt in `README.md`), run from the extracted release bundle directory:

```bash
council_project="/absolute/path/to/your-project"
mkdir -p "$council_project/.agents/skills" "$council_project/.factory/droids"
cp -R -i llm-council "$council_project/.agents/skills/"
cp -i droid-llm-council/droid-subagents/*.md "$council_project/.factory/droids/"
```

`-i` prompts before overwriting existing files so older role versions do not silently linger during upgrades.

Start your harness in the target project and confirm it discovers both the `llm-council` skill and all three required council roles (matching the `portable-llm-council-version` marker in `SKILL.md`). Remember that personal copies in your home directory can still load alongside project files, and precedence varies by harness (for example, Claude Code gives personal skills higher priority than project skills while project agents override personal agents; Command Code gives personal agents higher priority than project agents; Cursor also reads `~/.claude/agents/`).

## Official references (checked 2026-11-30)

- Agent Skills open standard: [agentskills.io](https://agentskills.io/).
- Claude Code: [skills](https://code.claude.com/docs/en/skills), [subagents](https://code.claude.com/docs/en/sub-agents), [Desktop](https://code.claude.com/docs/en/desktop).
- Codex / ChatGPT Desktop: [ChatGPT desktop app](https://developers.openai.com/codex/app), [subagents](https://learn.chatgpt.com/docs/agent-configuration/subagents?surface=app).
- OpenCode 2.x: [skills](https://opencode.ai/v2/docs/skills), [agents](https://opencode.ai/v2/docs/agents), [docs](https://opencode.ai/v2/docs).
- Droid (Factory): [skills](https://docs.factory.ai/harness/skills), [subagents](https://docs.factory.ai/harness/subagents).
- Cursor: [skills](https://cursor.com/docs/skills), [subagents](https://cursor.com/docs/subagents).
- Command Code: [skills](https://commandcode.ai/docs/skills), [agents](https://commandcode.ai/docs/agents), [Desktop](https://commandcode.ai/docs/desktop).
- Grok Build: [skills & plugins](https://docs.x.ai/build/features/skills-plugins-marketplaces), [subagents](https://docs.x.ai/build/features/subagents).
