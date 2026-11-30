# Claude execution notes

## Discovery

Use Claude Code, including local **Code** sessions in Claude Desktop. Personal locations are `~/.claude/skills/llm-council/` and `~/.claude/agents/`; project locations are `.claude/skills/llm-council/` and `.claude/agents/`. A skill-directory symlink can expose the shared `~/.agents/skills/llm-council/` installation. Note that personal skills take priority over same-named project skills, while project agents override personal agents.

Verify effective discovery of both `llm-council` and all three local role files (`council-advisor`, `council-reviewer`, `council-chair`); files on disk alone are insufficient.

## Dispatch

Keep the shared skill in the coordinating conversation. Select `council-advisor`, `council-reviewer`, or `council-chair` explicitly through `Agent` using `subagent_type` and the full [dispatch packet](subagents.md#dispatch-templates-and-records). Omit the call's `name`: with interactive agent teams enabled, named spawns can become teammates with different boundaries. This does not mean removing `name` from the role definitions.

## Fresh context and ambient context

Create separate non-fork instances for all eleven workers. Do not use `fork`, `context: fork`, or resume an advisor as a reviewer. Supplied definitions set `omitClaudeMd: true`, supported from v2.1.271. Current startup documentation includes project `AGENTS.md` in the instruction hierarchy this setting omits. However, **managed policy and environment details still load** (including working directory, git status snapshots, and MCP instruction text, as observed in the published Sep 28, 2026 ClearFold transcript); inspect observable inputs and disclose ambient context in the transcript. Older versions may ignore `omitClaudeMd`.

## Completion

Interactive workers normally run in the background. Wait for final results: five advisor answers before review, five reviews before the chair, then the final verdict before completed artifacts. A notification or ID alone is not the result. Use supported recovery and isolated batches as needed; never bypass capacity through teams or nested delegation. Follow the shared incomplete-artifact rule when recovery is impossible.

## Tool and model settings

Definitions use `model: inherit`, `tools: []`, and no memory or preloaded skills. An intentionally empty tool list launches without tools; the zero-tools refusal concerns non-empty lists that resolve to nothing. Verify observable effective settings. The coordinator gathers evidence, checks numbers, and writes artifacts.

## Known limits

Ordinary Claude Web, Claude Desktop Chat, and Cowork conversations do not load the three local Claude Code role files for isolated blind review. Those single-chat surfaces are unsupported; stop cleanly and state the minimum harness requirement rather than faking a blind council or running a single-chat substitute. Verify discovery on the executing host for remote or cloud sessions. If `council-advisor`, `council-reviewer`, or `council-chair` are missing or unregistered in Claude Code, stop and report the setup gap rather than falling back to a generic unrestricted subagent. If fresh review inputs or completion cannot be established, report an incomplete stage.

Sources checked 2026-11-30: [subagents and frontmatter](https://code.claude.com/docs/en/sub-agents), [empty-tool distinction](https://code.claude.com/docs/en/errors#agent-would-be-spawned-with-zero-tools), [skills](https://code.claude.com/docs/en/skills), [Desktop scope](https://code.claude.com/docs/en/desktop). Documentation checks do not establish runtime enforcement.
