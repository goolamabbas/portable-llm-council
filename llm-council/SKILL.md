---
name: llm-council
description: "Run a five-advisor council with blind peer review for consequential decisions. Use when the user asks for a council, wants to pressure-test a decision, weigh major tradeoffs, stress-test a plan, or get a devil's advocate view on a hard-to-reverse choice; skip quick critiques, simple pros/cons, and routine factual or writing tasks."
---

# LLM Council

Help the user examine a consequential decision beyond the framing and assumptions in their question. Use five independent advisor perspectives, five blind peer reviews, and a separate chair's synthesis. The goal is sharper judgment, not a vote or guaranteed correctness.

## Prepare

1. **Frame a neutral decision brief** from the user's question and available context: objective, options, constraints, stakes, facts, and unknowns. Ask only when a missing detail would materially change the choice and cannot be handled with an explicit conditional assumption. Keep facts clearly separate from assumptions.
2. **Load the method and matching harness adapter.** Read [subagent assignments and dispatch templates](references/subagents.md) for the roles, lenses, packet templates, and recording rules. Identify the active harness from the current runtime (not the selected model) and read the matching adapter when dispatch, isolation, or capacity needs clarification: [Claude Code](references/claude-code.md), [Codex](references/codex.md), [Cursor](references/cursor.md), [Command Code](references/commandcode.md), [Factory Droid](references/factory-droid.md), [Grok Build](references/grok-build.md), or [OpenCode 2.x](references/opencode.md).
3. **Require isolated council roles (fail closed).** A full blind-review council requires **both** this skill and the three registered isolated council roles (`council-advisor`, `council-reviewer`, `council-chair`, or `council_advisor`, `council_reviewer`, `council_chair` in Codex). Verify that all three roles are discoverable before starting (reusing checks already established in the current session unless runtime or config changes). **If any role is missing or unregistered, stop and report the setup gap** — never silently fall back to an unrestricted generic subagent.

## If isolated council roles are unavailable

True blind peer review requires isolated worker contexts with tool and memory boundaries so reviewers cannot see who wrote each answer, read prior runs, or see each other's critiques.

- **Missing roles on a supported harness:** Stop and tell the user which role files are missing (or to restart/open a fresh session after installing them). Do not silently substitute a generic unrestricted subagent.
- **Single-chat apps or unsupported surfaces without isolated council roles** (for example Claude Web, Desktop Chat, or Cowork): **Never fake a blind council** in one context window. State plainly that a full blind-review council requires one of the supported sub-agent harnesses (Claude Code, Codex / ChatGPT Desktop, OpenCode 2.x, Droid, Cursor, Command Code, or Grok Build) with its three isolated role files installed.
- Offer an explicit opt-in substitute only if the user wants a quick alternative right now: ask whether they want a clearly labeled **5-lens single-chat stress test (not a blind council)**, and run it only if they say yes.

## Run the council

1. **Independent perspectives (5 advisors).** Spawn five separate advisor instances, one per lens: Contrarian, First Principles Thinker, Expansionist, Outsider, and Executor. Give each the same neutral brief and its assigned lens only, with no peer answers or preferred conclusion. Run concurrently where supported; isolated batches are fine.
2. **Blind peer review (5 fresh reviewers).** Once all five advisor answers arrive, strip explicit role/author labels (recording any removals) and shuffle them into Response A through E while preserving wording and formatting. Retain the mapping for the chair and transcript. Spawn five fresh reviewers with the same brief and all five anonymized answers, without the mapping or other reviews. Keep letter identities fixed and rotate presentation order across reviewers: `ABCDE`, `BCDEA`, `CDEAB`, `DEABC`, `EABCD`. Record each reviewer's order; this balances reading position, not identities or factual accuracy. Each reviewer identifies the strongest argument, the biggest blind spot, and anything important all five missed.
3. **Synthesis (1 separate chair).** Give a separate chair the original question, brief, named advisor answers, A-E mapping, all five reviews with their presentation orders, and any execution limits. Ask for agreement, disagreement, blind spots caught in review, a clear recommendation (strong reasoning can outweigh a majority vote), and one concrete first step.

## Preserve what makes this useful

- **Complete packets, intact answers.** Assemble every worker packet from the shared templates and check all required inputs before sending. Never replace worker text with coordinator summaries.
- **Protect review boundaries.** Keep mappings, prior reviews, and working records outside worker-readable locations where supported, and write public artifacts after the chair finishes. Disclose any remaining shared-file or ambient-instruction access.
- **Separate contexts beat speed.** Never reuse an advisor context as a reviewer or let reviewers inherit the coordinator's preferred answer.
- **Verify consequential facts and numbers.** Shared-model agreement is not factual proof. Use available tools to check decision-critical facts or flag them as unresolved.
- **Recover cleanly, never fabricate.** Recover outstanding worker results through the app's supported lifecycle before marking a round incomplete. Fix material packet defects using the replacement rule in `references/subagents.md`. If a round still cannot complete, report the blocker rather than inventing missing reviews or a chair verdict.

## Deliver

1. **Check decision-critical math and claims first.** Before writing the final files, verify calculations, dates, units, and claims of agreement against the brief and returned analyses (using deterministic tools when available). Keep worker text unchanged; place any errors or unresolved checks in a clearly labeled qualification beside the recommendation, and do not present a recommendation undermined by those checks as ready to act on.
2. **Save both artifacts** in the requested folder (default: current project) using matching UTC timestamps such as `council-report-20261129T120000Z.html` and `council-transcript-20261129T120000Z.md` without overwriting prior runs. If a run could not finish, save both files with a prominent **Incomplete** status, the material collected, and the blocker.
   - **HTML report:** self-contained, escaped, readable on desktop and phone widths (wrap long text, wrap or scroll wide tables), with a scannable question and verdict, real agreement and disagreement, and collapsible advisor answers and review highlights. Preview at desktop and phone widths when supported.
   - **Markdown transcript:** original question, brief and sources, all complete returned answers and reviews, revealed A-E mapping, full chair verdict, dispatch records with capture status and reviewer orders (per `references/subagents.md`), and actual execution details (models if known, batching, isolation limits, and any gaps). Record returned analyses, not hidden internal reasoning.
3. **Reply concisely** with the recommendation (or blocker if incomplete), any material qualification from your verification check, and links or paths to both saved files.
