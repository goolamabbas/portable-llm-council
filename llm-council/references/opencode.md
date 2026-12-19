# OpenCode 2.x execution notes

Check `opencode --version` on the executing host (or check your app version). This adapter requires OpenCode major version 2.

## Installation & discovery

- Personal paths: `~/.agents/skills/llm-council/` (or `~/.config/opencode/skills/llm-council/`) and `~/.config/opencode/agents/`. Project paths: `.agents/skills/llm-council/` (or `.opencode/skills/llm-council/`) and `.opencode/agents/`. OpenCode reads these same paths across desktop, TUI, and CLI.
- Where supported, use `opencode debug paths` and `opencode debug agents` on the executing host to inspect active paths, role registration and merged permissions.
- Verify discovery of `llm-council` and all three roles (`council-advisor`, `council-reviewer`, `council-chair`) in a fresh session (and on the remote server when connected remotely).

## Workers & permissions

- The coordinator loads the shared skill; role filenames supply agent IDs and bodies supply role instructions.
- Bundled roles omit a model preference so children inherit the parent model. Record observed settings when available.
- Each role sets a wildcard deny rule in its ordered `permissions` list; inspect the final matching rules on the executing server, including any later overrides from projects or plugins.
- Project instructions and ambient instruction sources can still reach workers; disclose that boundary in the transcript.

## Dispatch & completion

- Use the active V2 `subagent` tool to launch a fresh child for each slot with its registered role (`council-advisor`, `council-reviewer`, or `council-chair`) and complete [dispatch packet](subagents.md#dispatch-templates-and-records).
- Retain each child ID and wait for its final report. A background launch, idle event or progress message alone is insufficient. Never send a follow-up to a child ID to check progress, even an empty message, `noop` or `placeholder`. That is new input.
- Enforce round barriers (five advisors -> five fresh reviewers -> one separate chair) using independent batches if capacity is limited.
- Reference docs: [OpenCode 2.x agents](https://opencode.ai/docs/agents), [OpenCode 2.x skills](https://opencode.ai/docs/skills), [OpenCode 2.x CLI](https://opencode.ai/docs/cli), [OpenCode 2.x docs](https://opencode.ai/docs).
