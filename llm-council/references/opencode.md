# OpenCode 2.x execution notes

Check `opencode --version` on the executing host (or check your app version). This adapter requires OpenCode major version 2.

## Installation and discovery

Install the shared skill once in `~/.agents/skills/llm-council/` (or `~/.config/opencode/skills/llm-council/`) and the three Markdown role files in OpenCode's `agents/` folder (normally `~/.config/opencode/agents/`). OpenCode reads these same local paths across desktop, TUI, and CLI sessions. For project scope, use `.agents/skills/llm-council/` (or `.opencode/skills/llm-council/`) and `.opencode/agents/`.

Use `opencode debug paths` (documented on the OpenCode CLI page) to confirm OpenCode's active config path, or `opencode debug agents` (observed in OpenCode `v2.4.3`, though not listed on the CLI docs page) to inspect registered subagents and merged wildcard-deny permissions. Also verify in a fresh OpenCode session that both `llm-council` and all three subagents (`council-advisor`, `council-reviewer`, `council-chair`) are discovered. If the client connects to a remote OpenCode server, verify the skill and role files on that server.

## Workers and permissions

The coordinator loads the shared skill. The role filenames supply agent IDs and each body supplies its role instructions. The bundled roles omit a model preference so children inherit the parent's model. Record the observed settings when available. Each role requests a wildcard deny rule in its ordered `permissions` list. Check merged permissions when project overrides or plugins are present. The primary agent needs permission to launch the three roles and save the artifacts. Project instructions and other ambient instruction sources can still reach workers; disclose that boundary in the transcript and follow the shared skill's guidance on review boundaries.

## Dispatch and completion

Use the active V2 `subagent` tool. Launch a fresh child for each slot, select its registered named role (`council-advisor`, `council-reviewer`, or `council-chair`), and send its complete [assignment and input packet](subagents.md#dispatch-templates-and-records). If any of the three roles is missing or unregistered, stop and report the setup gap rather than falling back to a built-in generic subagent. Keep the mapping and other reviews out of reviewer inputs. Children run in the background. When a child goes idle, the parent receives a report. Match each report to its slot and collect the final answer. An idle event or progress message alone is insufficient.

Collect all five advisor answers before dispatching the five fresh reviewers. Collect all five reviews before dispatching the separate chair. If capacity is limited, use independent batches. For a missing result, use recovery supported by the active harness and the shared skill's incomplete-run rules. Keep capture status and remaining uncertainties in the transcript.

Sources checked 2026-11-30: [OpenCode 2.x agents](https://opencode.ai/v2/docs/agents), [OpenCode 2.x skills](https://opencode.ai/v2/docs/skills), [OpenCode 2.x CLI](https://opencode.ai/v2/docs/cli), and [OpenCode 2.x docs](https://opencode.ai/v2/docs).
