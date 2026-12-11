---
name: llm-council
description: "Run a five-advisor council with blind peer review for consequential decisions. Use when the user asks for a council, wants to pressure-test a decision, weigh major tradeoffs, stress-test a plan, or get a devil's advocate view on a hard-to-reverse choice; skip quick critiques, simple pros/cons, and routine factual or writing tasks."
metadata:
  version: "0.11.2"
---

# LLM Council

Help the user examine a consequential decision beyond the framing and assumptions in their question. Use five independent advisor perspectives, five blind peer reviews, and a separate chair's synthesis. The goal is sharper judgment, not a vote or guaranteed correctness.

## Prepare

1. **Frame a neutral decision brief** from the user's question and available context: objective, options, constraints, stakes, facts, and unknowns. Ask only when a missing detail would materially change the choice and cannot be handled with an explicit conditional assumption. Keep facts clearly separate from assumptions.
2. **Load the method and matching harness adapter before dispatching workers.**
   - Read [subagent assignments and dispatch templates](references/subagents.md) for the roles, lenses, packet templates, and recording rules.
   - Identify the active harness from the current runtime (not the model name) and **read its matching adapter before spawning any worker**: [Claude Code](references/claude-code.md), [Codex](references/codex.md), [Command Code](references/commandcode.md), [Factory Droid](references/factory-droid.md), [Google Antigravity](references/antigravity.md), or [OpenCode 2.x](references/opencode.md).
3. **Verify the minimum harness requirement and role versions.**
   - This council requires **both** this skill and three registered isolated council roles (`council-advisor`, `council-reviewer`, `council-chair`, or `council_advisor`, `council_reviewer`, `council_chair` in Codex).
   - Confirm all three roles are discoverable before starting (reusing checks already established in the current session unless runtime or config changes).
   - When role files are inspectable on disk, check that their `portable-llm-council-version` marker matches `0.11.2` and warn the user if older role files are still installed.
   - **Stop cleanly on missing roles or unsupported surfaces:** If any role is missing or unregistered on a supported harness, stop and name what is missing (or tell the user to restart/open a fresh session). On single-chat or unlisted surfaces (such as Claude Web, Claude Desktop Chat, Cowork, ChatGPT Web/Work, or Gemini Web), stop and state the supported harness requirement. Never substitute an unrestricted generic subagent or roleplay a council in one chat.
4. **Pre-dispatch brief check & duration heads-up.**
   - When the brief includes numbers or dates, deterministically recompute every derived figure (rates, deltas, annualizations, capacity or hours differences) using available tools before spawning any advisor. Never rely on mental arithmetic in the shared brief.
   - In interactive sessions, show the checked brief and expected runtime (roughly 5 to 16 minutes on fast or medium setups; 20+ minutes on high-reasoning models) so the user can confirm or switch models before dispatch.

## Run the council

Follow the verbatim dispatch packets and wording in [references/subagents.md](references/subagents.md) for every worker:

1. **Round 1 — Independent perspectives (5 advisors).**
   - Spawn five separate advisor instances, one per lens: Contrarian, First Principles Thinker, Expansionist, Outsider, and Executor.
   - Give each the identical checked brief and its verbatim assigned lens instructions only, with no peer answers or preferred conclusion.
   - Run concurrently where supported (isolated batches are fine), and wait for all five answers before starting Round 2.
2. **Round 2 — Blind peer review (5 fresh reviewers).**
   - Strip explicit role/author labels (recording any removals), keeping wording and formatting intact.
   - Assign the five answers to canonical slots `1` through `5` using a tool-generated random shuffle (recording the seed) when available.
   - Spawn five **fresh** reviewers with the same brief and all five anonymized answers in balanced non-cyclic orders (`12534`, `23145`, `34251`, `45312`, `51423`).
   - **Label each reviewer's five blocks `Response A` through `Response E` in that reviewer's reading order** and record each reviewer's local-to-canonical mapping.
   - Withhold lens names, identity mappings, advisor histories, and other reviews; wait for all five reviews before starting Round 3.
3. **Round 3 — Anonymized synthesis (1 separate chair).**
   - Give a separate chair the original question, brief, anonymized advisor answers (`Response 1` through `Response 5`, without lens names), all five reviews mapped to those canonical IDs with presentation orders, and any execution limits.
   - Wait for the chair's five-section verdict; the coordinator pairs revealed lens names with `Response 1` through `Response 5` only in the saved report and transcript.

## Operating boundaries

- **Complete verbatim packets:** Send every worker its full template from `references/subagents.md` after checking that no placeholder remains. Never replace worker text with coordinator summaries or compressed paraphrases.
- **Protect review boundaries:** Keep mappings, prior reviews, and working records outside worker-readable project folders where supported, and write public artifacts only after the chair finishes. Disclose the active harness's actual tool, MCP, and ambient-instruction boundaries honestly.
- **Separate contexts beat speed:** Never reuse an advisor context as a reviewer or let reviewers inherit coordinator preferences.
- **Recover cleanly, never fabricate:** Recover outstanding worker results through the active harness's lifecycle before marking a round incomplete. Apply the defect-recovery rules in `references/subagents.md`; if a round still cannot complete, report the blocker rather than inventing missing reviews or a chair verdict.

## Deliver

1. **Coordinator checks decision-critical math and claims first.**
   - Shared-model agreement is not factual proof. Before writing final files, the coordinator (not the tool-less chair) verifies calculations, dates, units, and agreement claims against the brief and returned analyses using deterministic tools when available.
   - Keep worker text unchanged; place any errors or unresolved checks in a clearly labeled qualification beside the recommendation, and do not present an undermined recommendation as ready to act on.
2. **Coordinator saves both artifacts** in the requested folder (default: current project) using matching UTC timestamps (for example `council-report-20261201T120000Z.html` and `council-transcript-20261201T120000Z.md`) without overwriting prior runs.
   - **Explicit status label (choose exactly one):** **Complete**, **Complete with qualification — brief defect, not re-run** (required whenever a shared-brief defect was found post-dispatch and not re-run), or **Incomplete** (with collected material and blocker).
   - **HTML report:** self-contained, escaped, readable on desktop and phone widths (wrap long text, wrap or scroll wide tables), with a scannable question and verdict, real agreement and disagreement, revealed lens mapping, and collapsible advisor answers and review highlights. Preview at desktop and phone widths when supported.
   - **Markdown transcript (Lite default; Forensic opt-in):** original question, checked brief and sources, all complete returned answers and reviews, canonical `1-5` and per-reviewer `A-E` mappings, shuffle seed (and any explicit role-label removals), full chair verdict, a brief **Coordinator verification** note (confirming what was checked or noting `"no decision-critical math to verify"`), compact dispatch summary (models if known, batching, worker IDs, isolation limits), and a required **Deviations from method** block (`None` when clean). Include SHA-256 hashes, component IDs, and capture-level tables only when the user requests forensic audit mode (per `references/subagents.md`). Record returned analyses, not hidden internal reasoning.
3. **Reply concisely** with the recommendation (or blocker if incomplete), any material qualification from verification, and links or paths to both saved files.
