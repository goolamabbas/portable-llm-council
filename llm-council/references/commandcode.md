# Command Code execution notes

Use only in Command Code. This adapter preserves the shared [assignments](subagents.md#dispatch-templates-and-records) and round structure.

## Discovery and dispatch

Select registered `council-advisor`, `council-reviewer`, and `council-chair` through `agent` using `subagent_type`, a short `description`, and a self-contained `prompt`. Inspect the live schema first (verified on `cmd 1.93.6`, where `agent.subagent_type` lists all three roles alongside `general`, `explore`, and `plan`). If roles are missing, report the setup gap; do not silently fall back to the unrestricted General agent. [Tool reference](https://commandcode.ai/docs/reference/tools)

## Round structure

Send the complete relevant assignment and inputs each time. Create five separate advisor runs, then five new reviewer runs, then a separate chair. Full 5-way parallel calls are verified on `cmd 1.93.6` (`5` background advisors in one turn, `5` background reviewers in one turn, and `1` foreground chair). Batch if capacity requires it; never weaken the round barriers to fit capacity.

## Completion

Advisor and reviewer role files set `background: true` in frontmatter, and the coordinator passes `run_in_background: true` on the `agent` tool call; retain every returned `agent_id`. Collect final results with `agent_output` (`agent_id`, `action: wait`), or poll with `action: status`. An ID or status alone is not an answer. Parent interruption stops a wait without stopping the worker; inspect outstanding runs before retrying. The chair requests foreground execution (`background: false`). Recover outstanding results through the supported lifecycle before declaring a failed or missing result an incomplete round; report a blocker when recovery is unavailable. [Completion handling](https://commandcode.ai/docs/reference/tools)

## Fresh context

Command Code documents separate contexts per invocation, but does not expose per-worker model IDs or a mechanical parent-history proof inside `agent_output` results (observed on `cmd 1.93.6`). Use new invocations and only the prescribed inputs, and disclose in the transcript that reviewer isolation rests on fresh invocations plus omitted `tools` rather than mechanical runtime proof. If unsupplied parent history, identities, or prior reviews are inherited, report reduced isolation; if fresh reviewers cannot be obtained, report the stage incomplete. [Custom agents](https://commandcode.ai/docs/agents)

## Tool and model settings

These files deliberately omit `tools`: Command Code documents that as granting none, and live end-to-end verification on `cmd 1.93.6` confirmed **zero tool uses across all 11 workers**. Workers return text; the coordinator gathers evidence and writes artifacts. Models inherit via `model: inherit`; pin a supported `/model` ID only when requested. Omitted `reasoningEffort` uses the model default, not necessarily the session effort. Leave `permissionMode` unset to inherit session policy. [Agent settings](https://commandcode.ai/docs/agents)

## Known limits

Subagents retain deny rules and plan restrictions; safety-sensitive actions are blocked when approval would be needed. This is not an OS sandbox guarantee. Do not change permissions to complete a council. In headless CLI mode (`cmd -p`), file writes and reading `~/.commandcode/agents/` outside the working directory require `--yolo` (or interactive approval). Runtime scales strongly with model choice: the published `v0.10.0` Lite-record run on `cmd 1.93.6` with `stepfun/step-5` completed in `11.7 minutes` (`11/11` workers on attempt 1, `0` worker tool uses, `95.7%` cache hit rate, estimated `about $0.80` against `$20/month` in Step 5 credits on Command Code's `$10/month` plan), while slower deep-thinking models can take 20 to 30+ minutes (`cmd -p --resume <session_id>` can finish artifact saving without re-running workers if a session drops). [Permissions](https://commandcode.ai/docs/permissions), [Headless mode](https://commandcode.ai/docs/headless)

Keep execution on the requested host. Remote/SSH IDE support does not establish automatic transfer of these files; verify discovery on that host separately. Local file operation also does not imply offline inference: provider API requests use the network. [IDE integration](https://commandcode.ai/docs/ide-integration), [network access](https://commandcode.ai/docs/resources/security#network-access)

Sources & runtime checked 2026-12-01 (live end-to-end `v0.10.0` Lite-record verification on `cmd 1.93.6` with `stepfun/step-5`, published in `examples/consultant-retainer/commandcode/`).
