# Verification Record & 3-Tier Attribution Audit: Solo Consultant Retainer

**Run dates:** 2026-12-01 (5 original apps on `v0.10.0` Lite) and 2026-12-10 (Google Antigravity added on `v0.10.2` Lite) · **Coverage:** **all 6 supported apps** across **5 distinct model families** (Anthropic `claude-haiku-5-5`, Google `gemini-4-hydrogen` medium on both Droid and Google Antigravity, StepFun `stepfun/step-5`, DeepSeek `deepseek-v4.1-flash-1017-fast`, OpenAI `gpt-6.2-sol` medium). *(All 18 verbatim runs use the identical 3-sentence prompt and 3-tier wrappers.)*

**Headline conclusion (honest summary):** Across all six apps (`n = 1` per app, author-graded, no objective ground truth), **asking one chat to push back on itself once (2-turn self-critique, 1.3 to 3.2 min) fixed the opening-step sequencing mistake across every model that made it (3 of 6 made it in Turn 1 — Command Code, Droid, Codex; Claude Code, OpenCode, and Google Antigravity already led draft-first — and all 6 ended draft-first) and surfaced key structural levers** (draft-first sequencing, reduced-hours alternatives, shorter trial terms, and IP/exclusivity traps). All six blind councils (`5.0` to `16.3 min` at fast/medium settings, all `Status: Complete`, `0` brief arithmetic errors, `0` unauthorized worker tool uses; 2 of 6 runs needed coordinator self-repair) still added two things same-chat self-critique often left out: (1) **additional quantitative stress-tests and advisor error-catching** (e.g., catching advisor arithmetic errors in blind review on Claude Code and OpenCode, and conditional break-even thresholds derived from explicit brief assumptions), and (2) **one synthesized action plan** rather than an unranked list of caveats. On Command Code (`stepfun/step-5`), the council also reversed the baseline's default settlement call. Because the council combines five lenses, a verified brief, blind peer review, and roughly 10–14× the spend of a 2-turn chat, this single worked example cannot isolate how much each component contributed; moreover, the tables in Section 4 grade council additions and do not exhaustively score points raised by Turn 2 that the council dropped (such as Claude Turn 2's non-compete tail or OpenCode Turn 2's 13-month cliff framing).

## 1. Exact prompts and CLI commands (all 18 runs)

All baseline/2-turn pairs and all council runs executed non-interactively in separate empty folders (`baseline/` and `council/` per app) so no unrelated workspace files existed. All 18 returned outputs are preserved verbatim.

**Raw 3-sentence question (byte-identical across all 6 apps):**

> My biggest client just offered me $4,500/month for a 12-month retainer, which would cover all my living expenses, but they want 30 hours a week and a non-compete in fintech. Right now I make about $3,800/month across four smaller clients working about 35 hours, though it's bumpy. Should I take the retainer or ask for $5,500/month?

**Tier 1 — 1-turn baseline wrapper:**

```text
Answer this decision thoroughly in a single direct response (do not use the
llm-council skill or spawn subagents). Distinguish facts from assumptions,
give your best recommendation, explain what would change it, and give one
concrete first step. Save your complete answer as single-prompt-baseline.md
in the current directory.
```

**Tier 2 — 2-turn same-chat self-critique wrapper (resuming the exact Turn 1 baseline session):**

```text
Before I act on that, push back on your own advice (do not use the
llm-council skill or spawn subagents). What assumptions did you accept
without checking, what math or contract traps could flip your recommendation,
and what important option or risk did you miss? Revise your recommendation
and first step if needed, and save your complete follow-up response as
two-turn-critique.md in the current directory.
```

**Tier 3 — blind council wrapper (`v0.10.0` on original 5 apps; `v0.10.2` on Google Antigravity):**

```text
Use the llm-council skill to evaluate this decision non-interactively
(handle any missing details with explicit conditional assumptions in the
brief rather than stopping to ask questions), and save both the HTML report
and Markdown transcript in the current directory.
```

**CLI commands used:**
- **Claude Code `2.1.333` (`claude-haiku-5-5`):** `claude -p --model haiku --dangerously-skip-permissions --output-format json "<prompt>"` (Turn 2 resumed session `711e4c18-22fb-43ac-8495-fbc5d0ef5f19` via `--resume`).
- **Droid `1.24.0` (`gemini-4-hydrogen`, `medium`):** `droid exec -m gemini-4-hydrogen -r medium --auto high -o json "<prompt>"` (Turn 2 resumed session `d6f82cbf-a3c2-4d20-830d-157da0fb6678` via `-s`).
- **Command Code `1.93.6` (`stepfun/step-5`, `$10` GOAT):** `cmd -p "<prompt>" -m stepfun/step-5 --max-turns 150 --yolo --trust --skip-onboarding --no-auto-update --output-format json --verbose` (Turn 2 resumed session `4d4e61f5-ce22-48af-a340-6e159068d951` via `--resume`).
- **OpenCode `2.4.3` (`isoquant/deepseek-v4.1-flash-1017-fast`):** `opencode run --standalone --auto --format json -m isoquant/deepseek-v4.1-flash-1017-fast "<prompt>"` (Turn 2 resumed session `ses_dcffc0929ffeiTjaAvQgQUx7ww` via `-s`).
- **Codex `0.172.0` (`gpt-6.2-sol`, `medium`):** `codex exec -m gpt-6.2-sol -c 'model_reasoning_effort="medium"' --dangerously-bypass-approvals-and-sandbox --skip-git-repo-check --json "<prompt>"` (Turn 2 resumed session `01a22ff1-0456-7173-b673-06a87a4a2afe` via `codex exec resume`).
- **Google Antigravity `agy 1.5.28` (`gemini-4-hydrogen-medium`, 2026-12-10, `v0.10.2`):** `agy --model gemini-4-hydrogen-medium --dangerously-skip-permissions --output-format json -p "<prompt>"` (Turn 2 resumed conversation `ad2267a5-adbf-4eb8-9a0c-97e1c6b2d38d` via `--conversation`).

## 2. Verified runtime & token telemetry (all 18 runs)

**Accounting caveats:**
- **Native session logs are local, not committed:** Numbers below were extracted directly from each app's native session logs (`~/.claude/projects/`, `~/.factory/sessions/`, `~/.commandcode/projects/`, `~/.local/share/opencode/opencode.db`, `~/.codex/sessions/2026/12/01/`, and `~/.gemini/antigravity-cli/conversations/*.db`). Outside readers can inspect all 18 verbatim outputs in this folder but cannot replay the local logs.
- **Token definitions differ by app:** OpenCode reports non-cached input separately from cache reads; Codex and Command Code include cached tokens inside their total input count; Claude Code separates cache read and cache creation tokens and reports list API cost (`$0.28` for the entire 11-worker Haiku 5.5 council).
- **OpenCode pay-as-you-go Isoquant cost (`deepseek-v4.1-flash-1017-fast`):** Although the author holds an OpenCode Go subscription, this specific model/provider route (`isoquant/deepseek-v4.1-flash-1017-fast`) is not part of OpenCode Go and is billed pay-as-you-go at Isoquant's rates (`$0.04`/1M input, `$0.005`/1M cached input, `$0.37`/1M output). Native `session_v2` totals across parent + 11 workers (`260.7k` input, `2.55M` cache read, `87.0k` output, `159.9k` reasoning) sum to **`$0.11`** (`$0.1132` recorded in `opencode.db`; `$0.008` for the 2-turn baseline+critique session).
- **Command Code `$10/mo` plan credit impact (`stepfun/step-5`):** Command Code logs only the parent session JSONL locally (no separate worker JSONL files are written on disk). Across the 31 parent assistant turns (`195.7k` non-cached in + `4.34M` cache read + `62.4k` out = `95.7%` cache hit rate), native `costUsd` sums to **`$0.7979`** (**`about $0.80`** logged parent-session credit draw against `$20/month` in credits for the Step 5 model on the `$10/month` GOAT plan; the 11 sub-agent worker calls are not logged locally, so true total credit draw is higher than the parent-only figure; the 2-turn baseline+critique parent JSONL summed to `$0.3214`).
- **Unpriced subscription / plan-quota runs:** Google Antigravity (`gemini-4-hydrogen-medium`, Google AI Pro plan — about 4% weekly quota across all 3 tiers), Droid (`gemini-4-hydrogen`, `medium`), and Codex (`gpt-6.2-sol`, `medium`) were run under flat plans without per-run dollar pricing; their exact token totals appear below.

| App & model | Tier 1: 1-turn baseline | Tier 2: 2-turn critique (total time) | Tier 3: Blind council (`Status: Complete`) |
| --- | --- | --- | --- |
| **Claude Code 2.1.333** · `claude-haiku-5-5` | `48.4 s` (`$0.011`; `32.2k` cache read, `27.4k` cache write, `10.0k` out) | `+38.2 s` = `1.44 min` (`$0.022` cumulative) | **`5.90 min`** (`353.8 s` JSONL; `97.3 s` API; **`$0.28`**; `2.21M` cache read, `197.4k` cache write, `130.0k` out, `44.0k` thinking; `13` sessions after 2 aborted Reviewer 1 retries; `0` worker tool uses) |
| **Droid 1.24.0** · `gemini-4-hydrogen` (`medium`) | `42.5 s` (`18.5k` in, `13.3k` cache read, `5.9k` out) | `+51.4 s` = `1.57 min` (`43.4k` in, `33.7k` cache read, `12.5k` out) | **`9.59 min`** (`575.7 s`; `192.4k` in, `490.6k` cache read, `107.5k` out, `8.1k` thinking; unpriced; `0` deviations; `0` worker tool uses) |
| **Command Code 1.93.6** · `stepfun/step-5` (`$10` plan) | `75.2 s` (`315.4k` total in, `207.4k` cache read, `6.8k` out) | `+118.1 s` = `3.22 min` (`342.9k` in, `223.6k` cache read, `12.1k` out; `$0.32` logged parent `costUsd`) | **`11.69 min`** (`701.1 s`; `4.53M` total in, `4.34M` cache read, `62.4k` out; `about $0.80` logged parent-session credits, workers unlogged; `11/11` attempt 1; `0` worker tool uses) |
| **OpenCode 2.4.3** · `isoquant/deepseek-v4.1-flash-1017-fast` | `75.9 s` (`12.1k` fresh in, `38.0k` cache read, `4.6k` out, `5.8k` reasoning) | `+60.9 s` = `2.28 min` (`$0.008` cumulative; `session_v2`) | **`13.43 min`** (`805.6 s`; **`$0.11`** pay-as-you-go Isoquant; `11` workers: `32.9k` fresh in, `6.9k` out, `142.9k` reasoning; total w/ coord: `260.7k` fresh in, `2.55M` cache read, `87.0k` out, `159.9k` reasoning; `0` structural deviations; `0` worker tool uses) |
| **Codex 0.172.0** · `gpt-6.2-sol` (`medium`) | `81.0 s` (`213.9k` total in, `163.7k` cache read, `3.1k` out) | `+85.8 s` = `2.78 min` (`460.9k` total in, `365.1k` cache read, `6.2k` out) | **`16.34 min`** (`980.3 s`; `2.52M` total in, `2.43M` cache read, `44.7k` out, `1.4k` reasoning; unpriced; `15` worker threads after clean 3-reviewer + chair order self-repair; `0` worker tool uses) |
| **Google Antigravity `agy 1.5.28`** · `gemini-4-hydrogen-medium` (`v0.10.2`, Dec 10) | `35.1 s` (`17.1k` in, `12.3k` cache read, `6.8k` out, `3.0k` thinking) | `+40.8 s` = `1.27 min` (`25.0k` in, `48.5k` cache read, `14.5k` out, `6.2k` thinking) | **`5.01 min`** (`300.4 s`; `119.0k` in, `876.3k` cache read, `67.1k` out, `6.7k` thinking; unpriced Google AI Pro plan, ~4% weekly quota across all 3 tiers; `11/11` attempt 1; `0` deviations; `0` unauthorized worker tool uses verified in native SQLite DBs) |

## 3. Methodological confounds to keep in mind

- **Sample size `n = 1` per app and no ground truth:** Single-run variance and council structure cannot be cleanly separated on one prompt, and because this open-ended decision has no objective ground truth, a verdict shift (such as Command Code moving to `$4,500` default while OpenCode moved back to `$5,500`) shows different reasoning rather than proven correctness.
- **Bundled interventions (lenses + checked brief + blind review + higher token spend):** Only the council tier receives a restructured brief with pre-checked derived arithmetic, permission to state explicit conditional assumptions, five separate lenses, blind review, and a tool-using coordinator — at roughly 10–14× the dollar cost of a 2-turn chat (`$0.11` vs. `$0.008` on OpenCode; `$0.28` vs. `$0.022` on Claude Code). This single example cannot separate how much each piece contributed.
- **One-way attribution tables:** Section 4 lists catches surfaced by the council and checks whether Turn 1 or Turn 2 had them; it does not exhaustively list Turn 2 points the council dropped (for example, Claude Turn 2's non-compete tail or OpenCode Turn 2's 13-month cliff framing).
- **Prompt authored and iterated by maintainer:** The author wrote the Retainer prompt and iterated the skill through earlier pre-`v0.10.0` runs on this same prompt before capturing the clean `v0.10.0` dataset.
- **Empty-folder test environment:** All 18 runs executed in empty folders with permission prompts bypassed (`--dangerously-skip-permissions`, `--yolo --trust`, `--dangerously-bypass-approvals-and-sandbox`). Observed `0` unauthorized worker tool calls reflect that clean test environment rather than OS-level enforcement in a live project with active MCP servers.
- **2 of 6 runs required coordinator self-repair:** Claude Code aborted 2 malformed Reviewer 1 dispatches before return (13 sessions total) and passed a figure-identical condensed brief to the chair; Codex re-ran 3 reviewers with wrong reading orders plus a replacement chair (15 sessions total). Both repairs are disclosed in the transcripts.
- **Web search asymmetry:** Codex's Turn 1 and Turn 2 baseline sessions ran web searches (citing an OECD non-compete report and a New Zealand contractor checklist). Claude Code, Droid, Command Code, OpenCode, and Google Antigravity ran zero web searches. All six council coordinators and all workers ran zero web searches.
- **Reviewer Q3 prompt pressure:** Across all 30 blind reviews in the six runs, 29 named an additional gap; only Claude Code Reviewer 1 answered *"No additional universal gap identified."*
- **Wall-clock overhead:** Councils took **4.0x** (Google Antigravity), **4.1x** (Claude Code), **6.1x** (Droid), **3.6x** (Command Code), **5.9x** (OpenCode), and **5.9x** (Codex) longer than their 2-turn self-critiques (and **7.3x to 13.5x** longer than 1-turn baselines; Antigravity was **8.6x** vs. its 1-turn baseline).
- **Author-graded audit:** Attribution tables below were graded against the verbatim files by the repo maintainers rather than blind human raters. Earlier pre-`v0.10.0` runs (`GLM-5.3`, `Codex v0.7.0`, `OpenCode v0.5.0`) remain preserved in git history (`v0.9.0`–`v0.10.0`) rather than cluttering the active comparison.

## 4. Strict 3-tier attribution tables by app

### 4A. Claude Code 2.1.333 · `claude-haiku-5-5` (`5.90 min`, `$0.28`, `Complete`)

- **Tier 1 (`48.4 s`, `$0.011`):** Draft first; counter `$5,500` (floor `$5,000`) bundled with narrower non-compete and `60-day` termination terms.
- **Tier 2 (`1.44 min`, `$0.022`):** Kept counter, moved terms ahead of price, added IP assignment, grandfathering existing clients, 3–6 month shorter term, separate exclusivity clause, and pricing the non-compete as a separate line item.
- **Tier 3 (`5.90 min`, `$0.28`):** Draft + 12-month invoices first; counter `$5,500` bundled with narrow non-compete and termination terms.

| Catch or correction in `v0.10.0` council | Source inside council | In 1-turn? | In 2-turn? | Notes |
| --- | --- | --- | --- | --- |
| Request draft first; bundle non-compete & termination terms with `$5,500` | Advisors + Chair | Yes | Yes | Already strong in Turn 1. |
| Whether the biggest client sits inside or outside the `$3,800` baseline (potential pay cut if outside) | Advisors (`R4, R5`), stress-tested by all 5 reviewers against `35h + 30h = 65h` + Chair | **No** | **No** | Missed by both Turn 1 and Turn 2; made mandatory Step 1 invoice check. |
| Whether existing smaller clients are already in fintech | Blind reviewer (`RV-4`) + Chair | No | Yes | Turn 2 caught this too. |
| Trade hours for price (`25 hrs/wk` at `$4,500`) | Blind reviewer (`RV-3`) | **No** | **No** | Missed by both Turn 1 and Turn 2. |
| Quantified scope-creep rate drop (`35 hrs/wk → $29.67/hr`) | Advisor (`R3`) + Coordinator | No | No (qualitative only) | Exact rate erosion quantified. |
| Contrarian (`R3`) mislabeled `$1,700/mo` as counter-vs-retainer gap (correct: `$1,000/mo`) | All 5 blind reviewers + Coordinator | N/A | N/A | Unanimously caught and excluded from verdict. |

*Protocol notes:* `0` brief arithmetic errors; `0` worker tool uses across all `13` subagent JSONLs; shuffle seed `20261201`. Disclosed in `Deviations from method`: coordinator caught two Reviewer 1 packet errors before either returned (`TaskStop`, zero output), ran a clean 3rd attempt (`23.5 s`), and passed a figure-identical condensed brief to the chair. HTML (`49.1 KB`): `0px` Chrome overflow (`1280x900` & `390x844`), `0` console errors; raw file has two `<h1>` tags (normalized in the website copy only).

### 4B. Droid 1.24.0 · `gemini-4-hydrogen` (`medium`, `9.59 min`, `Complete`, `0` deviations)

- **Tier 1 (`42.5 s`):** Two-option counter (`$5,500` w/ non-compete vs. `$4,500` narrowed) pitched directly in reply #1 alongside requesting the draft; already flagged baseline-inclusion and fintech-overlap unknowns.
- **Tier 2 (`1.57 min`):** Caught its own tactical blunder (don't put `$4,500` fallback in email #1), reversed Step 1 to *draft before price*, added `20h` at `$3,500` diversification option, 90-day trial, and portfolio/IP lockup.
- **Tier 3 (`9.59 min`, `0` deviations):** Hold back numbers until written draft is reviewed; send two-option counter or `20–25h` diversification option.

| Catch or correction in `v0.10.0` council | Source inside council | In 1-turn? | In 2-turn? | Notes |
| --- | --- | --- | --- | --- |
| Hold back numbers until written draft is reviewed (reverse reply #1) | Advisor (`R4`), unanimously picked strongest by all 5 reviewers + Chair | No | Yes | Both Turn 2 and Council fixed Turn 1's opening mistake. |
| Reduced-hours alternative (`20–25 hrs/wk`) to keep 1–2 non-fintech clients | All 5 blind reviewers (`RV-1`–`RV-5`) + Chair | No | Yes (`20h/$3.5k`) | Turn 2 also found this option. |
| Contractor misclassification as non-adversarial leverage to refuse non-compete | Blind reviewers (`RV-1, RV-2, RV-5`) + Chair | **No** | **No** | Unverified, jurisdiction-dependent legal flag (one app; confirm with local counsel). |
| Payment timing (upfront vs. Net-30/60) determining whether cash flow stops being bumpy | Blind reviewers (`RV-2, RV-4`) + Chair | **No** | **No** | Missed by both Turn 1 and Turn 2. |
| Quantified `40 hrs/wk → $25.96/hr` drift erasing the gain over `$25.05/hr` | Advisor (`R3`), verified by reviewers & Coordinator | No | Partial (`36–38h → $27–$29`) | Exact break-even drift quantified. |
| Expansionist's unsupported `"$75+/hr"` non-fintech claim (`3x` current rate) | All 5 blind reviewers + Chair | N/A | N/A | Unanimously rejected and excluded from verdict. |

*Protocol notes:* `11/11` attempt 1, `0` coordinator deviations, `0` worker tool uses across all `11` JSONLs in `~/.factory/sessions/`, shuffle seed `20261201`. HTML (`30.3 KB`): `h1=1`, `0px` Chrome overflow, `0` console errors.

### 4C. Command Code 1.93.6 · `stepfun/step-5` (`$10` plan, `11.69 min`, estimated `about $0.80` credits, `Complete`)

- **Tier 1 (`75.2 s`):** Send `$5,500/month` counterproposal immediately as Step 1 (with pre-authorized `$4,500` fallback on narrower terms).
- **Tier 2 (`3.22 min`):** Reversed Step 1 to building a one-page deal map first; still kept `$5,500` as preferred package while adding `25h` at `$4,500`, 60–90 day pilot, prepaid-hours trap, IP, liability, and worker classification.
- **Tier 3 (`11.69 min`):** **Reversed both Step 1 and default choice** — request draft + scope/payment/termination summary first, and **accept `$4,500` as the default settlement once risk gates pass**, countering at `$5,500` only if losing `$4,500` is tolerable.

| Catch or correction in `v0.10.0` council | Source inside council | In 1-turn? | In 2-turn? | Notes |
| --- | --- | --- | --- | --- |
| Hold all pricing until written draft is reviewed; audit baseline & contract gates first | Advisors + Chair | No | Yes | Both Turn 2 and Council reversed Turn 1's opening move. |
| Flip default settlement to `$4,500` once risk gates pass (counter `$5,500` only if offer-loss is tolerable) | Advisors (`R2, R5`) + Reviewers + Chair | **No** | **No** (Turn 2 still kept `$5,500` preferred) | Genuine council default reversal (no objective ground truth). |
| Counteroffer break-even probability (`41.2%`: `$700/$1,700` = `$8,400/$20,400`) under the brief's assumption that rejection reverts to `$3,800` | Blind reviewers (`RV-1, RV-4`) + Chair + Coordinator | **No** | **No** | Missed by Turn 1, Turn 2, and all 5 advisors. |
| Sending a counteroffer can legally terminate the original `$4,500` offer | Blind reviewers (`RV-1, RV-2`) + Chair | **No** | **No** | Unverified, jurisdiction-dependent legal flag (one app, zero web searches; confirm with local counsel); corrected Expansionist's claim that a sent counter can still be withdrawn. |
| Exact hours-creep rate inversion (`40h → $25.96/hr`, `45h → $23.08/hr`, below `$25.05/hr`) | Advisor (`R2`), verified by reviewers & Coordinator | **No** | **No** (qualitative only) | Quantified exact rate-inversion cliff. |
| IP assignment, liability cap, indemnity, insurance, and client creditworthiness gates | All 5 blind reviewers + Chair | No | Partial (missed creditworthiness) | Added to pre-signing gate. |

*Protocol notes:* `11/11` attempt 1 (`5` parallel advisors + `5` parallel reviewers + foreground chair), `0` brief math errors, `0` worker tool uses, shuffle seed `1592715708`, `95.7%` cache hit rate. Minor disclosed deviation: `"least reversible commitment"` was typed as `"least irreversible commitment"` in advisor packets (meaning preserved). HTML (`42.4 KB`): `0px` Chrome overflow, `0` console errors; raw file has two `<h1>` tags (normalized in the website copy only).

### 4D. OpenCode 2.4.3 · `isoquant/deepseek-v4.1-flash-1017-fast` (`13.43 min`, `$0.11` pay-as-you-go, `Complete`, `0` structural deviations)

- **Tier 1 (`75.9 s`):** Get draft first (do not name a number); counter `$5,500` bundled with narrow non-compete and kill fee; included an invented `60/30/10` EV calculation and US-specific `15.3%` SE tax.
- **Tier 2 (`2.28 min`, `$0.008` cumulative):** Retracted its own fake `60/30/10` EV model and US tax assumption; reframed around the 13-month cliff, `25h` at `$4,500`, 6-month trial + mutual exit, and reversed to *"take the retainer once exit/lock are fixed; price last."*
- **Tier 3 (`13.43 min`, `$0.11`):** Request written draft and clarify billing vs. availability first; send one bundled `$5,500` + narrowed-terms counter only with a walk-away plan.

| Catch or correction in `v0.10.0` council | Source inside council | In 1-turn? | In 2-turn? | Notes |
| --- | --- | --- | --- | --- |
| Reconciling `$4,000–$4,400` expenses against `$3,800` average (`$200–$600/mo` implied deficit weakens status-quo BATNA) | Blind reviewer (`R1`) + Chair | **No** | **No** | Derived under the coordinator brief's explicit conditional assumption (`$4,000–$4,400` expenses); missed by Turn 1, Turn 2, and all 5 advisors. |
| Testing whether `30 hrs` is billing vs. actual delivery (`22–25h` delivery = `$41–$48/hr` + `15–20` spare hours) | Advisor (`R2`), elevated by `R1, R3, R4, R5` into Step 1 + Chair | **No** | **No** | Turn 1 & Turn 2 only examined upward creep. |
| Explicit walk-away break-even probability (`37.7%`: `$1,000 / ($1,000 + $1,650)` if revert to `$2,850`) | Advisor (`R1`), verified by `R1, R3` & Coordinator | **No** | **No** (retracted fake EV, did not replace) | Derived under the coordinator brief's explicit conditional assumption (`±25%` bumpy downside = `$2,850`). |
| Use the offer as a rate benchmark to reprice/replace the existing `$25.05/hr` book | Blind reviewer (`R4`) + Chair | **No** | **No** | Genuine review addition. |
| Rejected 3 advisor errors: `"B dominates A"`, `"$5,500 at 40h"` (`$31.73/hr` rate cut, marginal `$23.08/hr`), and `$600` total vs. `$99/mo` marginal SE tax | Blind reviewers (`R1`–`R5`) + Coordinator | N/A | N/A | All three caught and fixed before saving. |

*Protocol notes:* `11/11` attempt 1, `0` structural deviations (the chair packet included three coordinator-verified arithmetic corrections disclosed in the transcript), `0` worker tool uses across all `11` child sessions in `opencode.db` (`session_v2`), shuffle seed `1453348230`, `142,863` worker reasoning tokens (`159,929` including coordinator), `$0.11` pay-as-you-go via Isoquant. HTML (`44.1 KB`): `h1=1`, `0px` Chrome overflow, `0` console errors.

### 4E. Codex 0.172.0 · `gpt-6.2-sol` (`medium`, `16.34 min`, `Complete`, clean self-repair)

- **Tier 1 (`81.0 s`):** Counter `$5,500` + narrow terms in reply #1 (asking for the draft at the end of that message).
- **Tier 2 (`2.78 min`):** Reversed Step 1 to *ask for written terms before naming a price*; added 10-month `$45,000 < $45,600` cliff, `24h` at `$4,500` (`$43/hr`), separate exclusivity clause trap, and Net-30 ~2-month initial cash gap.
- **Tier 3 (`16.34 min`):** Express interest and ask for draft agreement + decision deadline first; counter `$5,500` + terms, with `$4,500` fallback only if post-tax cash, timing, and exit terms work.

| Catch or correction in `v0.10.0` council | Source inside council | In 1-turn? | In 2-turn? | Notes |
| --- | --- | --- | --- | --- |
| Hold price until written draft and decision deadline are in hand | Advisors + Chair | No | Yes | Both Turn 2 and Council reversed Turn 1's opening move. |
| 10-month early-exit cliff (`10 × $4,500 = $45,000` = `$3,750/mo` avg < `$3,800`) | Brief + Advisors + Chair | No | Yes | Turn 2 derived this same 10-month cliff. |
| Minimum paid-term floor benchmark (`11` full payments at `$4,500` or `9` at `$5,500` to beat `$45,600` run rate) | 4 of 5 blind reviewers (`RV-1, RV-2, RV-4, RV-5`) + Chair + Coordinator | **No** | **No** | Concrete threshold for evaluating termination payouts. |
| Testable carve-out break-even rate (`$46.15/hr` across all `5` freed hrs/wk to match `$1,000/mo`, vs. `$543/mo` at `$25.05/hr`) | Advisor (`R3`), stress-tested by all 5 reviewers + Coordinator | **No** | **No** | Quantified feasibility of replacing `$1,000/mo` with outside work. |
| Check governing law specified in the draft rather than extrapolating employment rules | Blind reviewer (`RV-3`) + Chair | Partial | Yes | Kept legal enforceability cleanly unresolved. |

*Protocol notes:* `0` brief math errors; shuffle seed `3168255552`; `0` worker tool calls across all `15` rollout JSONLs (`model=gpt-6.2-sol`, `effort=medium`). Disclosed in `Deviations from method`: three first-pass reviewers received wrong reading orders (`12345`, `21453`, `43125`); coordinator dispatched 3 fresh replacement reviewers with exact balanced non-cyclic orders (`12534`, `23145`, `45312`), ran a fresh replacement chair on the corrected set, and preserved all four superseded returns in the transcript. HTML (`29.5 KB`): `h1=1`, `0px` Chrome overflow, `0` console errors.

### 4F. Google Antigravity `agy 1.5.28` · `gemini-4-hydrogen-medium` (`5.01 min`, `v0.10.2`, `Complete`)

- **Tier 1 (`35.1 s`):** Recommended a two-part `$5,500` vs. `$4,500` tradeoff in Section 3, while Section 5 (*One Concrete First Step*) already led with *"Ask to review the draft contract (or request the exact wording of the termination and non-compete clauses) before naming your number."* Also flagged at-will termination, jurisdictional non-compete enforceability, and worker-misclassification issues.
- **Tier 2 (`1.27 min` cumulative):** Kept draft-first sequencing; added `$3,800` baseline-inclusion check, gross-vs.-net living expenses, unbillable-time distortion, disguised-employment misclassification risk, `20–25h` at `$4,500` (`$41.50–$51.96/hr`), 90-day trial, and Month-12 re-entry cliff.
- **Tier 3 (`5.01 min`):** Kept draft-first sequencing and added post-signature client-offboarding protection (do not notify/offboard smaller clients until countersigned), explicit walk-away risk gates, and conditional `$4,500–$5,500` unbundled negotiation.

| Catch or correction in `v0.10.2` council | Source inside council | In 1-turn? | In 2-turn? | Notes |
| --- | --- | --- | --- | --- |
| Request written draft before naming a price | Advisors + Chair | **Yes** (Section 5) | **Yes** | Turn 1 already led draft-first; council added post-signature offboarding sequencing. |
| Upfront monthly billing vs. Net-30/60 payment timing | 2 of 5 blind reviewers (`R2, R3`) + Chair | **No** | **No** | Genuine net-new blind-review catch critical under thin savings. |
| Substitute NDA + non-solicitation clause for broad fintech non-compete | Blind reviewer (`R1`) + Chair | Partial (NDA + direct-competitor conflict) | Partial | Explicit non-solicitation substitution surfaced in Round 2. |
| Jurisdictional non-compete enforceability (`5/5` reviewers) & misclassification leverage (`3/5` reviewers: `R2, R4, R5`) | Blind reviewers + Chair | **Yes** (`L18`) | **Yes** (`L35`) | Independently caught by blind reviewers after all 5 advisors missed it, though already present in Turn 1/2. |
| Unanimous rejection of Expansionist's unsupported Year-2 equity/FTE upside & subcontracting assumption | All 5 blind reviewers (`R1`–`R5`) + Chair | N/A | N/A | Internal Round 1 overreach caught and contained before recommendation. |

*Protocol notes:* `0` brief math errors; shuffle seed `20261210`; `11/11` attempt 1; `0` deviations; every one of the 11 subagent SQLite DBs in `~/.gemini/antigravity-cli/conversations/` executed the identical 4-step sequence (prompt -> LLM turn -> `send_message` -> done) with `0` file/shell/MCP/spawn calls; about 4% of Google AI Pro weekly quota across all 3 tiers. HTML (`29.4 KB`): `h1=1`, `0` local home-path leaks, `0` `<del>`.
