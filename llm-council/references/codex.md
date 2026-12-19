# Codex execution notes

Use native subagent tools and inspect their live schema. Do not create separate user-owned tasks as a substitute. Active host permissions still apply.

## Dispatch & fresh context

- Require registered `council_advisor`, `council_reviewer`, and `council_chair` (files on disk alone do not establish registration; follow the stop rule in `SKILL.md` if any role is missing).
- Require a fresh context: when the active subagent tool exposes a history-fork control (such as `fork_turns`), set `fork_turns: "none"` and supply the complete [dispatch packet](subagents.md#dispatch-templates-and-records) explicitly.
- If parent history would expose material excluded under **Operating boundaries** in `SKILL.md`, stop. Disclose ambient context and any limits on checking it.

## Capacity & batching

- Keep five advisors and five fresh reviewers, respecting round barriers even when batching is required.
- Check available worker capacity when exposed. Limits and slot release vary by runtime and configuration. If uncertain, start with a small batch and wait for capacity before continuing.
- Idle or interrupted agents can continue occupying capacity (`agents.max_concurrent_threads_per_session`). Reclaim slots only through supported lifecycle operations; if fresh workers cannot be created, report an incomplete round rather than recycling contaminated contexts.

## Capability restrictions & MCP inheritance

- Custom agent TOML files inherit `sandbox_mode`, `approval_policy`, `model_provider`, and `mcp_servers` from the parent session and cannot override `sandbox_mode` or strip inherited `mcp_servers`.
- To minimize tool surface and context leakage with documented keys, supplied TOML roles disable `features.shell_tool`, `features.apps`, `features.plugins`, `features.memories`, `features.request_permissions_tool`, `skills.include_instructions`, and `skills.bundled.enabled`.
- Ambient workspace instructions, shared sandbox scope, and deferred MCP tool namespaces can still be advertised to workers. Inspect effective runtime settings and disclose inherited MCP servers and ambient instructions in the transcript rather than assuming enforcement from config alone.

## Shared files & timing

- Separate threads share filesystem scope. Workers analyze only supplied inputs and return text; the coordinator checks numbers and writes artifacts. Keep dispatch records outside worker access where supported; earlier transcripts in a shared folder remain readable.
- Inherit model and reasoning settings unless requested otherwise; do not edit global configuration to complete a run. Expect longer wall-clock runs under 3-worker batching than on 5-worker concurrent harnesses.

## Surface scope

- Targets local Codex workflows (Codex CLI, IDE extension, and local Codex sessions in ChatGPT Desktop — verify local `~/.codex/agents/` discovery in your active desktop build).
- ChatGPT Web and hosted ChatGPT Work do not load local role files and are unsupported.
- Reference docs: [ChatGPT desktop app](https://developers.openai.com/codex/app), [OpenAI subagents and custom-agent file schema](https://learn.chatgpt.com/docs/agent-configuration/subagents?surface=app).
