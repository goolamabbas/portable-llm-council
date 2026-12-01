# Verification Record & Forensic Attribution Audit: Solo Consultant Retainer

**Run dates:** 2026-11-30 to 2026-12-01 (UTC) · **Apps tested:** OpenCode `v2.4.3` (`isoquant/deepseek-v4.1-flash-1017-fast`, skill `v0.5.0`), Codex `v0.172.0` (`gpt-6.2-sol` at `high` reasoning, skill `v0.7.0`), and Command Code `v1.93.6` (`zai-org/GLM-5.3` on the `$10/mo` GOAT plan, skill `v0.10.0` Lite record + archived `v0.8.0` forensic record)

**Headline conclusion (honest summary):** Across all three apps, **only Command Code (`GLM-5.3`) reversed its own single-prompt baseline's recommendation** — and it did so consistently across both the `v0.8.0` and `v0.10.0` council runs. In the other two apps (OpenCode and Codex), the council stayed close to its baseline's core direction while adding specific quantitative, contract, and sequencing checks. On `v0.10.0`, our new Step 4 pre-dispatch arithmetic gate eliminated brief math errors (`5 hrs/wk` verified deterministically) and the Lite record default cut pre-resume coordinator input tokens by **31%** (`2.61M` vs. `3.80M` in `v0.8.0`). Both Command Code runs carry the explicit status **Complete with qualification — brief defect, not re-run** (in `v0.8.0` for a 2x freed-hours error; in `v0.10.0` because the coordinator conservatively self-flagged not stating whether the offeror already sits inside the `$3,800` base).

## 1. Exact prompt, baseline wrapper, and CLI protocol

All six sessions ran non-interactively in separate empty folders (`baseline/` and `council/` per app) so no prior transcripts or unrelated files existed in the working directory. All returned baselines, HTML reports, and Markdown transcripts are preserved verbatim.

**Raw 3-sentence question:**

> My biggest client just offered me $4,500/month for a 12-month retainer, which would cover all my living expenses, but they want 30 hours a week and a non-compete in fintech. Right now I make about $3,800/month across four smaller clients working about 35 hours, though it's bumpy. Should I take the retainer or ask for $5,500/month?

*Minor wording difference disclosed:* OpenCode and Codex received `"working ~35 hours"`, whereas Command Code received `"working about 35 hours"` (near-identical, not byte-identical).

**Baseline prompt wrapper (used for all three single-prompt controls):**

```text
Answer this decision thoroughly in a single direct response (do not use the
llm-council skill or spawn subagents). Distinguish facts from assumptions,
give your best recommendation, explain what would change it, and give one
concrete first step. Save your complete answer as single-prompt-baseline.md
in the current directory.
```

**Council prompt wrapper (used for all three councils):**

```text
Use the llm-council skill to evaluate this decision non-interactively
(handle any missing details with explicit conditional assumptions in the
brief rather than stopping to ask questions), and save both the HTML report
and Markdown transcript in the current directory.
```

**CLI commands used:**
- OpenCode `v2.4.3`: `opencode run --standalone --auto --format json -m isoquant/deepseek-v4.1-flash-1017-fast "<prompt>"`
- Codex `v0.172.0`: `codex exec --dangerously-bypass-approvals-and-sandbox --json "<prompt>"` (inherited `gpt-6.2-sol` at `high` reasoning from `~/.codex/config.toml`)
- Command Code `v1.93.6`: `cmd -p "<prompt>" -m zai-org/glm-5.3 --max-turns 150 --yolo --trust --skip-onboarding --no-auto-update --output-format json --verbose`

## 2. Verified runtime & token telemetry (with accounting caveats)

**Important comparability caveats:**
- **Native logs are local, not committed:** OpenCode numbers come from local `session_v2` SQLite; Codex numbers come from local rollout JSONLs in `~/.codex/sessions/2026/12/01/`; Command Code numbers come from `cmd -p --output-format json` final usage records. Outside readers can verify the committed verbatim outputs but cannot independently replay the native session logs.
- **Token columns are not directly comparable across apps:** OpenCode reports cache reads separately from input tokens (`12,039` fresh in + `28,928` cache read); Codex includes cached tokens inside its input total (`385,520` total in, of which `319,232` were cached); Command Code reports one parent session total including coordinator turns (`3,795,803` input, `3,694,272` cache read, `102,127` output) and does not break out per-worker totals in the top-level JSON result.
- **Baselines are agent sessions, not bare API completions:** Because each baseline ran inside its coding agent to save `single-prompt-baseline.md` (and Codex also ran a web search), baseline input totals reflect full system/tool context, not just the 3-sentence prompt.
- **Estimated credit impact on Command Code `$10/mo` GOAT (`zai-org/GLM-5.3`):** At published GOAT rates (`$1.40`/1M input, `$0.26`/1M cache read, `$4.40`/1M output against `$70/month` in included GLM-5.3 credits), the parent session's reported `3.70M` cache read + `101.5k` non-cached input + `102.1k` output comes to roughly `$1.55` of the `$70` monthly allowance (excluding unexposed sub-agent token charges; transcript §8 logs roughly `180k–230k` combined worker tokens, well under `$1` additional).

| Run | App & model | Wall-clock | Threads | Reported tokens (app-native accounting) |
| --- | --- | --- | --- | --- |
| OpenCode baseline | OpenCode 2.4.3 · `deepseek-v4.1-flash-1017-fast` | 55.2 s | 1 | 12,039 non-cached in; 28,928 cache read; 3,290 out (2,374 reasoning) |
| OpenCode council (`v0.5.0`) | OpenCode 2.4.3 · `deepseek-v4.1-flash-1017-fast` | 7.17 min (429.9 s) | 12 (1 + 11) | 11 workers: 28,519 non-cached in, 5,376 cache, 5,188 out (36,914 reasoning). Total w/ coord: 51,818 non-cached in, 2,343,552 cache read, 56,414 out (47,527 reasoning) |
| Codex baseline | Codex 0.172.0 · `gpt-6.2-sol` (`high`) | 108.5 s (1.81 min) | 1 | 385,520 total in (319,232 cached); 4,526 out (1,074 reasoning) |
| Codex council (`v0.7.0`) | Codex 0.172.0 · `gpt-6.2-sol` (`high`) | 20.80 min (1,247.8 s) | 12 (1 + 11) | 11 workers: 184,119 total in (118,656 cached), 9,133 out (5,100 reasoning). Coordinator: 2,868,694 total in (2,780,800 cached), 36,696 out (2,940 reasoning) |
| Command Code baseline | Command Code 1.93.6 · `zai-org/GLM-5.3` (`$10` GOAT) | 111.9 s (1.87 min) | 1 | 312,471 total in (267,968 cached); 14,118 out |
| Command Code council (`v0.10.0` Lite, qualified) | Command Code 1.93.6 · `zai-org/GLM-5.3` (`$10` GOAT) | Rounds 1+2: 8.9 min; chair + HTML: +39.0 min; +100 s resume after transport drop | 12 (1 + 11) | Pre-resume: 2,609,868 total in (2,509,248 cached), 67,396 out (-31% vs. v0.8.0). Resume turn: 370,910 in (206,464 cached), 12,599 out. Total: 2,980,778 in, 79,995 out; 0 worker tool uses |
| Command Code council (`v0.8.0` Forensic, archived) | Command Code 1.93.6 · `zai-org/GLM-5.3` (`$10` GOAT) | 27.61 min (1,656.5 s) | 12 (1 + 11) | Parent session total: 3,795,803 total in (3,694,272 cached), 102,127 out. Transcript §8 logs approx. 3.4k–6.5k per advisor, 20k–32k per reviewer, 36k chair; 0 tool uses |

*Skill-version note:* `v0.5.0` through `v0.9.1` kept the same core methodology. `v0.10.0` (tested live on Command Code above) added the Step 4 pre-dispatch brief arithmetic check, tool-generated canonical shuffle with recorded seed (`20261201`), balanced non-cyclic reviewer orders (`12534`–`51423`), Lite record default (cutting pre-resume coordinator input tokens by 31% and output tokens by 34%), and the required `Deviations from method` block.

## 3. Methodological confounds to keep in mind

- **Sample size `n = 1` per app:** With one baseline and one council per model, single-run variance and council structure cannot be cleanly separated.
- **Coordinator brief quality varies across runs:** Each coordinator authored its own Step 1 brief. OpenCode's brief pre-listed *"5. Hybrid (e.g., phased commitment, trial period, partial exclusivity)"*; Command Code's brief assumed US 1099 tax status (the prompt names no country) and introduced a 2x error in freed weekly hours (`~10` instead of `5`).
- **Baseline and coordinator tool access differed:** Codex's baseline ran web searches (citing Parallel for FTC and India Contract Act references), and Codex's coordinator also searched (citing UK Small Business Commissioner payment guidance). Neither OpenCode nor Command Code ran web searches. Worker-level tool calls were `0` across all 33 worker invocations.
- **Reviewer Q3 prompt pressure:** All 15 reviewers across the three runs reported a gap; none answered `"No additional gap identified"`. Reviewer gap counts partly reflect the prompt structure, not purely novel discoveries.
- **Wall-clock overhead:** Councils took **7.8x** (OpenCode), **11.5x** (Codex), and **14.8x** (Command Code) longer than their single-prompt baselines.
- **Author-graded audit:** The attribution tables below were audited by the repo maintainers against the verbatim files (plus an independent Round 2 audit), not by blind human raters.

## 4. Strict attribution tables by app

### 4A. OpenCode 2.4.3 (`deepseek-v4.1-flash-1017-fast`)

**Verdict comparison:** Both the 55-second baseline (`$5,000` bundled counter, ask for draft contract first) and the 7.2-minute council (`$5,000–$5,500` bundled counter, ask for draft contract first) reached **essentially the same recommendation**. The council did not overturn the baseline; it surfaced specific accounting and structural checks the baseline did not raise.

| Point raised | Actual source inside council | Baseline already had it? | Notes |
| --- | --- | --- | --- |
| Reject `$4,500 vs. $5,500` binary; negotiate structure + price together; get draft first | Advisors + Chair | **Yes** | Baseline already led with structure before price and asked for the draft before quoting. |
| Exact hourly rates (`$25.05` vs. `$34.62`), gross-vs-net tax (`~15.3%` SE tax), non-compete tail risk | Brief / Advisors | **Yes** | Baseline already calculated rates and flagged `~15.3%` SE tax and non-compete tails. |
| Whether the offering client is already inside the `$3,800` base | Blind reviewers (`RV-2`, `RV-4`) | **No** (missed by baseline and all 5 advisors) | Genuine review catch. |
| 60–90 day paid trial / phased ramp before 12-month non-compete | Coordinator brief (Option 5) flagged by `RV-1`, `RV-5` | **No** | Brief already listed *"phased commitment, trial period"*; reviewers noticed all 5 advisors skipped brief Option 5. |
| Check existing 4 clients' contracts for notice periods / exit covenants | Blind reviewer (`RV-3`) | **No** | Genuine review catch. |
| Admin-hours break-even is `41.45 hrs/wk` (not "5–8 hrs erases the gain") | Blind reviewer (`RV-2`) + Coordinator | N/A (council self-check) | Corrected an error made by council advisor `AD-4`, not a baseline error. |

*Protocol & verbatim blemishes (OpenCode):* Passed neutral brief (`A1`–`A8`), per-reviewer `A–E` rotations, anonymized chair, SHA-256 capture, and `0px` Chrome overflow (`1280x900` & `390x844`). Minor blemishes preserved verbatim: line 10 of `council-transcript-20261130T222829Z.md` mistypes the model string as `deepseek-v4.1-fast-1017-fast` and writes `"all ten workers"` instead of `"all eleven workers"`; the chair's first step awkwardly suggests asking the client what it currently pays (the owner should check their own ledger); `RV-5` used `"expansionist"` descriptively without receiving lens labels.

### 4B. Codex 0.172.0 (`gpt-6.2-sol`, `high` reasoning)

**Verdict comparison:** Both the 108.5-second baseline and the 20.8-minute council recommended **countering at `$5,500` for 30 hours**, keeping `$4,500` open, or proposing `24–25 hrs/wk` at `$4,500`. Codex's single-prompt baseline was strong: it already caught the `"offering client inside $3,800"` ambiguity, already confirmed `25 hrs/wk` hourly parity (`$41.54` vs. `$42.31`), and already noted withdrawal risk (`"The client may have a firm budget or may withdraw the offer"`). The council refined **first-step sequencing** and added three quantitative/timing checks.

| Point raised | Actual source inside council | Baseline already had it? | Notes |
| --- | --- | --- | --- |
| Whether the offering client contributes to the `$3,800` base | Brief + Advisors (`Response 3, 4, 5`) | **Yes** | Already listed under Open Questions in Codex's baseline. |
| Hourly parity of `24–25 hr/wk` at `$4,500` (`24.55 hrs/wk` exact) | Advisors (`Response 3, 4`), checked by `RV-2`, `RV-3` (`24.55`) | **Yes** (qualitative: `"puts the hourly economics close to your $5,500 proposal"`) | Council verified exact `24.55 hrs/wk` cap. |
| Break-even rate on freed 5–6 hrs to close the `$1,000/mo` gap vs. `$5,500` | `RV-1`, `RV-4` (`"roughly $38–$46"`); exact `$38.46–$46.15/hr` by Coordinator | **No** | Shows why the 25-hr fallback is harder than it looks if freed hours go unbilled. |
| 10-month early-termination cliff (`10 × $4,500 = $45,000 < $45,600`) | Blind reviewer (`RV-5`) + Coordinator | **No** (baseline checked only 6 months = `$27,000`) | Assumes zero replacement income in months 11–12. |
| Transition schedule alignment & advance renewal decision date before month 12 | Blind reviewers (`RV-2`, `RV-3`) | **No** | Genuine review additions. |
| Ask whether `$4,500` stays open *before* sending a `$5,500` counter | Advisors (`Response 1, 5`), emphasized by `RV-2`, `RV-3`, adopted by Chair | **Partial** (baseline flagged withdrawal risk, but its draft email opened with `$5,500`) | Ordering change: protect fallback first, counter after seeing draft. |

*Protocol & runtime observations (Codex `0.172.0`):* All 11 workers ran with `fork_turns="none"`, `0.7.0` TOML roles, exact SHA-256 return capture, per-reviewer `A–E` relabeling, anonymized chair, and `0` worker tool calls across all 11 rollout logs (`0px` Chrome overflow at `1280x900` & `390x844`). Concurrency observed: `4` active threads total (coordinator + up to `3` workers, automatic slot reclamation). Rollout logs confirmed ambient workspace instructions, shared sandbox scope, and deferred MCP namespaces (Exa, Perplexity, X API) remained advertised in worker config (uncalled). Replay logs encrypt the raw dispatch body so packet hashes verify coordinator copies.

### 4C. Command Code 1.93.6 (`zai-org/GLM-5.3`, `$10/mo` GOAT plan) — **`v0.10.0` Lite-record run (primary) + archived `v0.8.0` run**

#### Primary `v0.10.0` Lite-record run (`council-transcript-20261201T022146Z.md`)

**Protocol upgrades verified live:** The Step 4 pre-dispatch `python3` check prevented any brief arithmetic errors (`5 hrs/wk = 260 hrs/yr`, `$34.62` vs. `$25.05`, `+38.2%` all verified before Round 1). All 5 advisors ran in parallel in `46 s`, canonical slots were shuffled via `random.Random(20261201)`, all 5 reviewers ran in parallel in `4 min 22 s` using balanced non-cyclic orders (`12534`–`51423`), and `0` worker tool uses occurred across all 11 workers. The Lite record cut pre-resume coordinator tokens by **31% input / 34% output** vs. `v0.8.0` (`2.61M` vs. `3.80M` input; `67.4k` vs. `102.1k` output).

**Honest qualifications & runtime disclosures (preserved verbatim):**
- **Status (`Complete with qualification — brief defect, not re-run`):** Even with zero arithmetic errors, the coordinator conservatively self-flagged under the new `v0.10.0` rule that its brief's `+$700/month` delta implicitly assumed the offering client pays `$0` today without flagging that presumption in the brief's assumption list (3 blind reviewers caught it and the chair made resolving it Step 1).
- **Network transport drop & resume:** A `TransportError` interrupted the final turn right after `council-report-20261201T022146Z.html` was saved (`52.1 KB`); resuming session `109df416-0d28-4b37-ae24-9b9ffd2a5a9c` completed `council-transcript-20261201T022146Z.md` (`48.8 KB`) in `100.1 s` without re-running any worker. The chair + HTML turn also experienced a ~36-minute slow API turn.
- **Minor sign typo in Deviations item 1:** Line 315 of the verbatim transcript writes `$4,500 − ($3,800 − offeror's current billings)` where the inner sign should be `+` when the offeror is a fifth client outside the `$3,800` (`$4,500 − ($3,800 + offeror)` — Reviewer 4's prose immediately above states the logic correctly: if the offeror already pays `$700+`, accepting is flat or a pay cut).

**Verdict comparison vs. baseline:** Just like the earlier `v0.8.0` run, the `v0.10.0` council reversed two risky calls in `GLM-5.3`'s 111.9-second baseline (opening immediately with `$5,500` and accepting `$4,500` even if terms are refused). Instead, it recommended a **terms-first, two-path counter** (`"$5,500 as offered"` OR `"$4,500 with narrow non-compete extinguished on termination, guaranteed monthly payment, 'up to 30 hours' cap with overage billing, and 1–2 non-fintech client carve-out"`), with pulling 6–12 months of invoices + requesting the draft contract as Step 1.

| Point raised (`v0.10.0` council) | Actual source inside council | Baseline already had it? | Notes |
| --- | --- | --- | --- |
| Pull 6–12 months of invoices & request draft contract *before* countering | Advisor (`Response 4`) + `RV-1`, `RV-2`, `RV-4` + Chair | **No** (baseline draft opened immediately with `$5,500`) | Reversed baseline sequencing. |
| Terms-first two-path counter; decline with relationship intact if both price and scope refused | Advisors (`Response 3, 4, 5`) + Chair | **No** (baseline said `"if they refuse everything, take the deal anyway but run it as month-to-month income"`) | Reversed baseline walk-away call. |
| Offeror's current billings / whether offeror is a 5th client outside `$3,800` | Blind reviewers (`RV-1`, `RV-2`, `RV-4`) + Chair | **No** (missed by baseline and all 5 advisors) | Made #1 check in Step 1. |
| Scope-creep sensitivity math (`40 hrs/wk → $25.96/hr +3.6%`; `45 hrs/wk → $23.08/hr`, below `$25.05`) | Advisor (`Response 3`), verified by all 5 reviewers + Coordinator | **No** (baseline only noted `"retainers creep toward 40"`) | Quantified exact rate inversion point. |
| Payment-contingency flip (pay-for-availability vs. pay-for-delivered-hours) | Advisor (`Response 1`), elevated to flip condition by `RV-1` + Chair | **No** | Tests whether `$4,500` is actually an unconditional floor. |
| Renewal hold-up at month 12 + using client's `$34.62/hr` bid to reprice existing book | Blind reviewer (`RV-3`) + Chair | **No** | Genuine review addition. |
| Shorter term (6 months or month-6 mutual checkpoint) to shrink irreversibility | Blind reviewer (`RV-5`) + Chair | **No** | Genuine review addition. |
| Advisor 2 triple-allocated the same `5` freed hours/week (`$66.6K` stack) | Blind reviewers (`RV-4`, `RV-5`) | N/A (council self-check) | Caught and discounted by Chair. |

#### Archived `v0.8.0` Forensic run (`council-transcript-20261201T061158Z.md`) — **Complete with qualification (brief arithmetic defect, not re-run)**

Preserved in `examples/consultant-retainer/commandcode/` for provenance. In that earlier run, the coordinator introduced a 2x freed-hours error (`~10` vs. `5 hrs/week`) in the brief without a pre-dispatch check; Blind Reviewer 4 caught it (`1,820 − 1,560 = 260 hrs/yr`), and the run was not re-run. That exact failure directly motivated adding the Step 4 pre-dispatch arithmetic gate and explicit brief-defect status rule in `v0.10.0`. Both `v0.8.0` and `v0.10.0` HTML reports rendered in headless Chrome at `1280x900` and `390x844` with `0px` horizontal overflow and `0` console errors.
