# Factory Droid execution notes

This adapter maps the shared council assignments to Droid capabilities across desktop and CLI sessions. The requirements are independent advisor inputs, blind fresh reviews, a separate synthesis, complete round results, and coordinator-owned artifacts. A tool-free runtime is not a methodological requirement.

## Dispatch and fresh context

Select registered `council-advisor`, `council-reviewer`, and `council-chair` through `Task`, supplying `subagent_type`, `description`, and a self-contained `prompt`. Check the active tool schema for supported parameters and how final results arrive. Start a fresh task for each worker and omit `resume`, which preserves history. Dispatch independent tasks in the same round concurrently where supported. [Subagents](https://docs.factory.ai/harness/subagents)

## Completion

Send the complete relevant [assignment](subagents.md#dispatch-templates-and-records) and required inputs every time. Create five advisors, five new reviewers, then one chair, respecting round barriers. Keep each task ID the host exposes and collect the final text for every slot before starting the next round. If the host delivers final answers automatically, wait for that delivery. If a call returns the answer directly, use it. When a result is missing, use the status or retrieval mechanism documented by the active tools. An ID, progress notice, or timeout alone leaves the slot outstanding. Batch when capacity requires it; no fixed concurrency limit is assumed. Never resume an advisor into review. If roles or isolation are unavailable, report the incomplete stage rather than substituting an unrestricted worker.

## Model settings

Definitions use `model: inherit`. Omit dispatch `complexity` to avoid tier routing. Optional per-role pins use public model IDs or `custom:` plus the exact listed BYOK model ID; if a pinned model is unavailable or blocked, Droid tries configured `modelFallbacks` and otherwise returns an error rather than silently inheriting the parent model. `reasoningEffort` is ignored with inheritance. Record effective models. [Model selection](https://docs.factory.ai/harness/subagents#model-selection)

## Tool settings and limits

Definitions set `tools: []` (observed to omit optional tools on tested Droid releases; Factory's docs explicitly document omitting `tools`, a category string, or a tool array, not empty-list semantics) and `mcpServers: []` (documented to exclude every MCP server). `TodoWrite` and `Skill` are always included for every custom droid, and project `AGENTS.md` still loads, so workers are not strictly tool- or instruction-free. Inspect the observable effective tool list, reusing current-session checks under the shared skill's rule. [Tool policy](https://docs.factory.ai/harness/subagents#configuration)

The role prompts prohibit loading additional skills or context to preserve input boundaries, without forbidding routine task tracking. Mandatory tools do not require their use, and prompt boundaries are not enforced isolation. The coordinator gathers evidence, checks numbers, loads references, and writes artifacts. Keep identity mappings and previous reviews out of shared `AGENTS.md` instructions and skill content. Confirm actual reviewer inputs before claiming blind review.

Subagent autonomy defaults to inheritance, can be configured separately, and is capped by organization policy. Spec Mode restricts writes. Autonomy governs approvals, not tool availability; sandbox and policy checks remain separate. Do not raise autonomy or bypass policy. If the host requires approval for an otherwise authorized action, use its normal approval flow; complete unaffected work first. This council does not require Factory Missions. [Autonomy](https://docs.factory.ai/autonomy-and-safety/auto-run)

## Discovery

Droid discovers the shared `~/.agents/skills/llm-council/`. Alternatives include project `.agents/skills/`, `.factory/skills/`, or personal `~/.factory/skills/`. Use `/skills` to inspect the effective copy and overrides. The shared uppercase `SKILL.md` supplies the required name and description; supporting references load only when requested. Skill `allowed-tools` is metadata, not a sandbox. [Skills](https://docs.factory.ai/harness/skills)

Native Markdown/YAML role files belong directly in `.factory/droids/` or `~/.factory/droids/`; `/droids` shows resolved definitions (project droids override personal droids with the same name). [Discovery](https://docs.factory.ai/harness/subagents#where-they-live)

## Host limits

Run on the requested host. Local filesystem operations occur where Droid runs, while model requests follow configured inference routing. Remote Droid Computers need discovery verified on the executing machine; this package does not transfer personal files. Do not switch hosts or provision remote execution merely to finish. [Security](https://docs.factory.ai/enterprise/security), [Droid Computers](https://docs.factory.ai/droid-computers/overview)

Sources checked 2026-11-30.
