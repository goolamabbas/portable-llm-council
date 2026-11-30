---
name: llm-council
description: "Run a five-advisor council with blind peer review for consequential decisions. Use when the user asks for a council, wants to pressure-test a decision, weigh major tradeoffs, stress-test a plan, or get a devil's advocate view on a hard-to-reverse choice; skip quick critiques, simple pros/cons, and routine factual or writing tasks."
metadata:
  version: "0.5.0"
---

# LLM Council

Help the user examine a consequential decision beyond the framing and assumptions in their question. Use five independent advisor perspectives, five blind peer reviews, and a separate chair's synthesis. The goal is sharper judgment, not a vote or guaranteed correctness.

## Prepare

1. **Frame a neutral decision brief** from the user's question and available context: objective, options, constraints, stakes, facts, and unknowns. Ask only when a missing detail would materially change the choice and cannot be handled with an explicit conditional assumption. Keep facts clearly separate from assumptions.
2. **Load the method and matching harness adapter.** Read [subagent assignments and dispatch templates](references/subagents.md) for the roles, lenses, packet templates, and recording rules. Identify the active harness from the current runtime (not the selected model) and read the matching adapter when dispatch, isolation, or capacity needs clarification: [Claude Code](references/claude-code.md), [Codex](references/codex.md), [Cursor](references/cursor.md), [Command Code](references/commandcode.md), [Factory Droid](references/factory-droid.md), [Grok Build](references/grok-build.md), or [OpenCode 2.x](references/opencode.md).
3. **Verify the minimum harness requirement and role versions.** This council requires **both** this skill and the three registered isolated council roles (`council-advisor`, `council-reviewer`, `council-chair`, or `council_advisor`, `council_reviewer`, `council_chair` in Codex). Verify that all three roles are discoverable before starting (reusing checks already established in the current session unless runtime or config changes). When role files are inspectable on disk, check that their `portable-llm-council-version` marker matches this skill's version (`0.5.0`) and warn the user if older role files are still installed. **If any role is missing, unregistered, or unsupported by the active surface, stop cleanly and tell the user what is missing** instead of falling back to an unrestricted generic subagent or roleplaying a council in a single chat window.

## Minimum harness requirement

True blind peer review requires isolated worker contexts with tool and memory restrictions (where the harness supports them) so reviewers do not inherit prior runs, identity labels, or peer critiques.

- **Missing roles on a supported harness:** Stop and tell the user which role files are missing (or to restart or open a fresh session after installing them). Never silently substitute a generic unrestricted subagent.
- **Single-chat apps or unsupported surfaces** (for example Claude Web, Claude Desktop Chat, Cowork, ChatGPT Web/Work, or ordinary Grok chat): **Stop cleanly** rather than faking a blind council or running a single-chat substitute. State clearly that this skill requires a supported sub-agent harness with its three council role files installed (OpenCode 2.x, Command Code, Claude Code, Codex / ChatGPT Desktop, Droid, Cursor, or Grok Build).

## Run the council

1. **Independent perspectives (5 advisors).** Spawn five separate advisor instances, one per lens: Contrarian, First Principles Thinker, Expansionist, Outsider, and Executor. Give each the same neutral brief and its assigned lens only, with no peer answers or preferred conclusion. Run concurrently where supported; isolated batches are fine.
2. **Blind peer review (5 fresh reviewers).** Once all five advisor answers arrive, strip explicit role/author labels (recording any removals) and assign them to canonical anonymous slots `1` through `5` in random order while preserving wording and formatting. Spawn five fresh reviewers with the same brief and all five anonymized answers, without the identity mapping or other reviews. Rotate the presentation order across all five slots (`12345`, `23451`, `34512`, `45123`, `51234`) and **label each reviewer's five blocks `Response A` through `Response E` in that reviewer's reading order** (so no reviewer sees out-of-sequence letters). Record each reviewer's local-to-canonical mapping; this balances reading position, not factual accuracy. Each reviewer identifies the strongest argument, tests the weakest assumption and the most consequential unconventional claim, and notes anything important all five missed.
3. **Synthesis (1 separate chair).** Give a separate chair the original question, brief, **anonymized** advisor answers (labeled `Response 1` through `Response 5`, without lens names), all five reviews mapped to those same anonymous IDs with their presentation orders, and any execution limits. Weighing arguments before seeing lens labels prevents dismissing divergent lenses by stereotype. Ask for agreement, disagreement, blind spots caught in review, a clear recommendation (strong reasoning can outweigh a majority vote), and one concrete first step. The coordinator pairs the revealed lens names with `Response 1` through `Response 5` in the saved report and transcript.

## Preserve what makes this useful

- **Complete packets, intact answers.** Assemble every worker packet from the shared templates and check all required inputs before sending. Never replace worker text with coordinator summaries. Where deterministic tools are available, verify advisor answer integrity (for example by SHA-256 hash) before sending packets to reviewers and the chair.
- **Protect review boundaries.** Keep mappings, prior reviews, and working records outside worker-readable project folders where supported (especially on read-only harnesses such as Cursor and Grok Build), and write public artifacts only after the chair finishes. Disclose the active harness's actual tool, MCP, and ambient-instruction boundaries honestly.
- **Separate contexts beat speed.** Never reuse an advisor context as a reviewer or let reviewers inherit the coordinator's preferred answer.
- **Verify consequential facts and numbers.** Shared-model agreement is not factual proof. The coordinator (not the tool-less chair) uses available tools to check decision-critical facts and calculations or flags them as unresolved.
- **Recover cleanly, never fabricate.** Recover outstanding worker results through the app's supported lifecycle before marking a round incomplete. Fix material packet defects using the replacement rule in `references/subagents.md`. If a round still cannot complete, report the blocker rather than inventing missing reviews or a chair verdict.

## Deliver

1. **Coordinator checks decision-critical math and claims first.** Before writing the final files, the coordinator verifies calculations, dates, units, and claims of agreement against the brief and returned analyses (using deterministic tools when available). Keep worker text unchanged; place any errors or unresolved checks in a clearly labeled qualification beside the recommendation, and do not present a recommendation undermined by those checks as ready to act on.
2. **Coordinator saves both artifacts** in the requested folder (default: current project) using matching UTC timestamps such as `council-report-20261130T120000Z.html` and `council-transcript-20261130T120000Z.md` without overwriting prior runs. If a run could not finish, save both files with a prominent **Incomplete** status, the material collected, and the blocker.
   - **HTML report:** self-contained, escaped, readable on desktop and phone widths (wrap long text, wrap or scroll wide tables), with a scannable question and verdict, real agreement and disagreement, revealed lens mapping, and collapsible advisor answers and review highlights. Preview at desktop and phone widths when supported.
   - **Markdown transcript:** original question, brief and sources, all complete returned answers and reviews, canonical `1-5` and per-reviewer `A-E` mappings, full chair verdict, dispatch records with capture status and integrity hashes (per `references/subagents.md`), and actual execution details (models if known, batching, isolation limits, and any gaps). Record returned analyses, not hidden internal reasoning.
3. **Reply concisely** with the recommendation (or blocker if incomplete), any material qualification from your verification check, and links or paths to both saved files.
