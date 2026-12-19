# Factory Droid execution notes

This adapter maps the shared council assignments to Droid across desktop and CLI sessions. A tool-free runtime is not a methodological requirement, but boundaries must be verified and disclosed honestly.

## Dispatch & fresh context

- Before dispatch, check that the active model and mode expose `Task` with all three registered role choices. A generic `SpawnAgent`, installed files or a successful CLI exit cannot establish this. If unavailable, stop and identify the missing capability. Do not broaden the tool list.
- Select registered `council-advisor`, `council-reviewer`, and `council-chair` through `Task`, supplying `subagent_type`, `description`, and a self-contained `prompt`.
- Check the active tool schema for supported parameters and result delivery. Start a fresh task for each worker and omit `resume` (which preserves history).
- Dispatch independent tasks in the same round concurrently where supported. [Subagents](https://docs.factory.ai/harness/subagents)

## Completion

- Send the complete relevant [assignment](subagents.md#dispatch-templates-and-records) and required inputs every time: five advisors, five fresh reviewers, then one chair, respecting round barriers.
- Retain each task ID the host exposes and collect the final text for every slot before starting the next round (wait for automatic delivery when backgrounded, or use direct returns or `TaskOutput` where exposed).
- An ID, progress notice, or timeout alone leaves the slot outstanding. Batch when capacity requires it; never resume an advisor into review.

## Model settings

- Definitions use `model: inherit`. Omit dispatch `complexity` to avoid tier routing.
- Optional per-role pins use public model IDs or `custom:` plus the exact listed BYOK model ID; if a pinned model is unavailable or blocked, Droid tries configured `modelFallbacks` and otherwise errors rather than silently inheriting the parent model.
- `reasoningEffort` is ignored with inheritance. Record effective models. [Model selection](https://docs.factory.ai/harness/subagents#model-selection)

## Tool settings & limits

- Definitions set `tools: []` (observed to omit optional tools on tested Droid releases, though Factory docs explicitly document omitting `tools`, a category string, or a non-empty array rather than empty-list semantics) and `mcpServers: []` (documented to exclude all MCP servers).
- `TodoWrite`, `Skill`, and project `AGENTS.md` still load for every custom droid, so workers are not strictly tool- or instruction-free. Inspect observable effective tools (reusing current-session checks).
- Role prompts prohibit loading additional skills or context without forbidding routine task tracking. Keep identity mappings and prior reviews out of shared `AGENTS.md` and skill files; confirm actual reviewer inputs before claiming blind review. [Tool policy](https://docs.factory.ai/harness/subagents#configuration)
- Subagent autonomy inherits by default and is capped by organization policy; Spec Mode restricts writes. Do not raise autonomy or bypass policy. This council does not require Factory Missions. [Autonomy](https://docs.factory.ai/autonomy-and-safety/auto-run)

## Discovery & host limits

- Shared skill path: `~/.agents/skills/llm-council/` (alternatives: `.agents/skills/`, `.factory/skills/`, `~/.factory/skills/`; inspect with `/skills`). Role files live in `.factory/droids/` or `~/.factory/droids/` (inspect with `/droids`; project droids override personal droids). [Skills](https://docs.factory.ai/harness/skills), [Discovery](https://docs.factory.ai/harness/subagents#where-they-live)
- Run on the requested host. Remote Droid Computers require discovery verified on the executing machine; do not switch hosts or provision remote execution merely to finish. [Security](https://docs.factory.ai/enterprise/security), [Droid Computers](https://docs.factory.ai/droid-computers/overview)
