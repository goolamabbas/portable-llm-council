# Claude execution notes

## Discovery

- Use Claude Code, including local **Code** sessions in Claude Desktop.
- Personal locations: `~/.claude/skills/llm-council/` and `~/.claude/agents/`. Project locations: `.claude/skills/llm-council/` and `.claude/agents/`.
- A skill-directory symlink can expose `~/.agents/skills/llm-council/`. When both personal and project copies exist, check the effective skill and each effective agent separately. Do not assume the same precedence for both.
- Verify effective discovery of `llm-council` and all three roles (`council-advisor`, `council-reviewer`, `council-chair`); files on disk alone are insufficient.

## Dispatch

- Keep the shared skill in the coordinating conversation.
- Select `council-advisor`, `council-reviewer`, or `council-chair` explicitly through `Agent` using `subagent_type` and the full [dispatch packet](subagents.md#dispatch-templates-and-records).
- **Omit the call's `name` parameter:** with interactive agent teams enabled, named spawns can become teammates with different boundaries. (Keep `name` inside the role definition files.)

## Fresh context and ambient context

- Create separate non-fork instances for all eleven workers. Do not use `fork`, `context: fork`, or resume an advisor as a reviewer.
- Supplied definitions set `omitClaudeMd: true` (supported from v2.1.271; startup docs include project `AGENTS.md` in this hierarchy). Older versions may ignore `omitClaudeMd`.
- **Managed policy and environment details still load** (including working directory, git-status snapshots, and MCP instruction text). Inspect observable inputs and disclose ambient context in the transcript.

## Completion

- Interactive workers normally run in the background. Wait for final results: five advisor answers before review, five reviews before the chair, then the final verdict before completed artifacts.
- A notification or ID alone is not the result. Use supported recovery and isolated batches as needed; never bypass capacity through teams or nested delegation.

## Tool and model settings

- Definitions use `model: inherit`, `tools: []`, and no memory or preloaded skills.
- An intentionally empty `tools: []` launches without tools (the zero-tools refusal applies only to non-empty lists that resolve to nothing).
- Verify observable effective settings. The coordinator gathers evidence, checks numbers, and writes artifacts.

## Known limits

- Claude Web, Claude Desktop Chat, and Cowork do not load local Claude Code role files and are unsupported (follow the stop rule in `SKILL.md`).
- Verify discovery on the executing host for remote or cloud sessions.
- Reference docs: [subagents and frontmatter](https://code.claude.com/docs/en/sub-agents), [empty-tool distinction](https://code.claude.com/docs/en/errors#agent-would-be-spawned-with-zero-tools), [skills](https://code.claude.com/docs/en/skills), [Desktop scope](https://code.claude.com/docs/en/desktop). Documentation checks do not establish runtime enforcement.
