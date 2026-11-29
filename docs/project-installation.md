# Project-only installation

Choose **personal installation** ("for all my projects") when you want the council available in every folder you open on your computer. Choose **project-only installation** when you want the council limited to one repository, or shared with teammates through Git.

## Portable skill (any Agent Skills app)

Copy the complete `llm-council/` folder into `.agents/skills/llm-council/` inside your project root (or your app's native project skills folder, such as `.claude/skills/llm-council/`, `.grok/skills/llm-council/`, `.opencode/skills/llm-council/`, or `.devin/skills/llm-council/`).

## Optional native sub-agent project paths (7 verified harnesses)

Because custom sub-agent file formats and discovery directories are harness-specific, this repository bundles native `council-advisor`, `council-reviewer`, and `council-chair` definitions only for the seven verified harnesses below. All paths are relative to the **target project root**.

| Harness | Project skill destination | Project agent destination | Source role files in bundle |
| --- | --- | --- | --- |
| Claude Code (including Claude Desktop Code tab) | `.claude/skills/llm-council/` | `.claude/agents/` | `claude-llm-council/claude-subagents/*.md` |
| Codex (including ChatGPT Desktop Codex) | `.agents/skills/llm-council/` | `.codex/agents/` | `codex-llm-council/codex-subagents/*.toml` |
| OpenCode 2.x | `.agents/skills/llm-council/` | `.opencode/agents/` | `opencode-llm-council/opencode-subagents/*.md` |
| Droid (Factory) | `.agents/skills/llm-council/` | `.factory/droids/` | `droid-llm-council/droid-subagents/*.md` |
| Cursor | `.agents/skills/llm-council/` | `.cursor/agents/` | `cursor-llm-council/cursor-subagents/*.md` |
| Command Code | `.agents/skills/llm-council/` | `.commandcode/agents/` | `commandcode-llm-council/commandcode-subagents/*.md` |
| Grok Build | `.grok/skills/llm-council/` | `.grok/agents/` | `grok-llm-council/grok-subagents/*.md` |

> **Cursor CLI note:** Cursor's CLI and hosted Cloud Agents do **not** read personal subagents from `~/.cursor/agents/`. Always use `.cursor/agents/` inside the project when running Cursor from the CLI or in Cloud Agents.

Example for Droid, run from the extracted release bundle directory:

```bash
council_project="/absolute/path/to/your-project"
mkdir -p "$council_project/.agents/skills" "$council_project/.factory/droids"
cp -R -n llm-council "$council_project/.agents/skills/"
cp -n droid-llm-council/droid-subagents/*.md "$council_project/.factory/droids/"
```

`-n` skips existing files so you do not overwrite local edits; back up and replace older copies deliberately when updating.

Start your app in the target project and confirm it discovers both the `llm-council` skill and (where bundled) all three council roles. Remember that personal copies in your home directory can still load alongside project files, and precedence varies by app (for example, Claude Code gives personal skills higher priority than project skills while project agents override personal agents; Command Code gives personal agents higher priority than project agents).

## Official references (checked 2026-11-29)

- Agent Skills open standard: [agentskills.io](https://agentskills.io/).
- Claude Code: [skills](https://code.claude.com/docs/en/skills), [subagents](https://code.claude.com/docs/en/sub-agents), [Desktop](https://code.claude.com/docs/en/desktop).
- Codex / ChatGPT Desktop: [ChatGPT desktop app](https://developers.openai.com/codex/app), [subagents](https://learn.chatgpt.com/docs/agent-configuration/subagents?surface=app).
- OpenCode 2.x: [skills](https://opencode.ai/v2/docs/skills), [agents](https://opencode.ai/v2/docs/agents), [docs](https://opencode.ai/v2/docs).
- Droid (Factory): [skills](https://docs.factory.ai/harness/skills), [subagents](https://docs.factory.ai/harness/subagents).
- Cursor: [skills](https://cursor.com/docs/skills), [subagents](https://cursor.com/docs/subagents).
- Command Code: [skills](https://commandcode.ai/docs/skills), [agents](https://commandcode.ai/docs/agents), [Desktop](https://commandcode.ai/docs/desktop).
- Grok Build: [skills & plugins](https://docs.x.ai/build/features/skills-plugins-marketplaces), [subagents](https://docs.x.ai/build/features/subagents).
