# Cursor execution notes

## Discovery and dispatch

Select registered `council-advisor`, `council-reviewer`, and `council-chair`. Send the full relevant [assignment](subagents.md#dispatch-templates-and-records) in each invocation; the role files alone do not contain the five lenses or verdict structure. If any of the three custom roles is missing or unregistered, stop and report the setup gap rather than falling back to an unrestricted generic subagent or code-search worker.

**Important scope and precedence notes:**
- Cursor loads personal subagents from `~/.cursor/agents/` in the **Cursor editor** and on self-hosted workers, but **Cursor CLI and hosted Cloud Agents do not read `~/.cursor/agents/`**. For CLI or Cloud Agent runs, install the three role files inside the project's `.cursor/agents/` folder.
- Cursor also reads `~/.claude/agents/` (and `.claude/agents/`, plus `.grok/agents/` when third-party imports are enabled). If you also have Claude Code roles installed, verify which file Cursor resolved (`.cursor/` takes precedence over `.claude/` and `.grok/`). [Cursor subagent file locations](https://cursor.com/docs/subagents#file-locations)

## Fresh context and isolation limits

Cursor starts subagents with fresh conversation contexts. Resuming an agent restores its history, so always create new reviewer instances and never resume an advisor into review.

**Important tool and MCP inheritance limit:** Cursor subagents **inherit all tools from the parent session, including configured MCP servers**, and custom subagent frontmatter does not support a `tools` deny list. Setting `readonly: true` restricts only file edits and state-changing shell commands; workers still have read access to the workspace and inherited MCP tools. Keep working records, identity mappings, and prior reviews outside the workspace folder whenever possible, delay writing council artifacts until the chair finishes, and disclose this read-only/MCP boundary honestly in the transcript. [Cursor subagents](https://cursor.com/docs/subagents#faq)

## Completion

The supplied advisors and reviewers run in the background (`is_background: true`); collect all five final results before advancing each round. An acknowledgement or progress message is not a completed answer. The chair runs in the foreground (`is_background: false`). Use isolated batches if capacity requires them; do not bypass limits through nested delegation.

## Tool and model settings

All three definitions request `model: inherit` and `readonly: true`. Read-only workers return text; the coordinator checks numbers and writes the report and transcript. Verify actual model use when exposed, since Cursor may substitute a model under plan or administrator restrictions. [Model configuration](https://cursor.com/docs/subagents#model-configuration)

## Known limits

Do not change the user's settings or move execution into the cloud merely to finish a council. If fresh workers cannot run, report the incomplete stage. Preview artifacts through an available viewer and provide their paths when a preview is unavailable.

Sources checked 2026-11-30.
