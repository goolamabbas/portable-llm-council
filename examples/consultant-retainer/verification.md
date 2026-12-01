# Verification & 3x2 Audit: Solo Consultant Retainer

**Run dates:** 2026-11-30 to 2026-12-01 (UTC) · **Harnesses:** OpenCode `v2.4.3` (`isoquant/deepseek-v4.1-flash-1017-fast`, skill `v0.5.0`), Codex `v0.172.0` (`gpt-6.2-sol` at `high` reasoning, skill `v0.7.0`), and Command Code `v1.93.6` (`zai-org/GLM-5.3` on the `$10/mo` GOAT plan, skill `v0.8.0`)

All six sessions ran non-interactively in separate empty directories (`baseline/` and `council/` per harness) with no prior transcripts or unrelated project files. All returned baseline responses, HTML reports, and Markdown transcripts are preserved verbatim.

## 1. Raw 3-sentence prompt (identical across all six sessions)

> My biggest client just offered me $4,500/month for a 12-month retainer, which would cover all my living expenses, but they want 30 hours a week and a non-compete in fintech. Right now I make about $3,800/month across four smaller clients working about 35 hours, though it's bumpy. Should I take the retainer or ask for $5,500/month?

## 2. Verified 3x2 runtime & token telemetry

OpenCode telemetry comes from OpenCode's native `session_v2` SQLite database. Codex telemetry comes from all 12 native rollout JSONL logs in `~/.codex/sessions/2026/12/01/`. Command Code telemetry comes from `cmd -p --output-format json` final usage records and the native session JSONL under `~/.commandcode/projects/`.

| Run | Harness & model | Wall-clock | Threads / workers | Verified tokens |
| --- | --- | --- | --- | --- |
| **OpenCode baseline** | OpenCode `2.4.3` · `deepseek-v4.1-flash-1017-fast` | **55.2 s** | `1` | `12,039` in (`28,928` cache) · `3,290` out (`2,374` reasoning) |
| **OpenCode `v0.5.0` council** | OpenCode `2.4.3` · `deepseek-v4.1-flash-1017-fast` | **7.17 min** (`429.9 s`) | `12` (`1 + 11`) | 11 workers: `28,519` in (`5,376` cache) · `5,188` out (`36,914` reasoning)<br>Total w/ coordinator: `51,818` in (`2,343,552` cache) · `56,414` out (`47,527` reasoning) |
| **Codex baseline** | Codex `0.172.0` · `gpt-6.2-sol` (`high`) | **108.5 s** (`1.81 min`) | `1` | `385,520` in (`319,232` cache) · `4,526` out (`1,074` reasoning) |
| **Codex `v0.7.0` council** | Codex `0.172.0` · `gpt-6.2-sol` (`high`) | **20.80 min** (`1,247.8 s`) | `12` (`1 + 11`) | 11 workers: `184,119` in (`118,656` cache) · `9,133` out (`5,100` reasoning)<br>Coordinator: `2,868,694` in (`2,780,800` cache) · `36,696` out (`2,940` reasoning) |
| **Command Code baseline** | Command Code `1.93.6` · `zai-org/GLM-5.3` (`$10` GOAT) | **111.9 s** (`1.87 min`) | `1` | `312,471` in (`267,968` cache) · `14,118` out |
| **Command Code `v0.8.0` council** | Command Code `1.93.6` · `zai-org/GLM-5.3` (`$10` GOAT) | **27.61 min** (`1,656.5 s`) | `12` (`1 + 11`) | Parent session total: `3,795,803` in (`3,694,272` cache) · `102,127` out (workers logged 3.4k–6.5k advisor, 20k–32k reviewer, 36k chair; `0` tool uses) |

Session IDs verified in native logs:
- OpenCode baseline: `ses_dd16ea0e6ffeRA6UOBoe8KlOGF` · OpenCode council: `ses_dd16d7ae1ffeIb9sBzQ17u0kra` (`opencode debug agents` confirmed `mode: subagent`, `portable-llm-council-version: 0.5.0`, and trailing wildcard deny).
- Codex baseline: `01a22ec5-ba08-7032-93a6-90586ef3ce11` · Codex council: `01a22ec7-aa86-79b1-ba2a-e14fdd2e3fd4` (`discovery-check` confirmed `llm-council` and all three `council_*.toml` roles at `0.7.0`, `fork_turns: "none"`, `4` concurrent slots max).
- Command Code baseline: `76d88a5c-d8f7-4c6f-8e0b-d5776ad691b4` · Command Code council: `85c8d24c-bfe4-448f-be54-1bcfa42ecd0d` (`discovery-check` session `2a9688bd-95e1-468a-a73e-83c2deb9e101` confirmed `llm-council` and all three `council-*.md` roles at `0.8.0` registered in `agent.subagent_type`).

## 3. How model choice changed the verdict (why portability matters)

Running the exact same 3-sentence prompt across three distinct model families produced three meaningfully different strategic playbooks:

- **OpenCode / DeepSeek v4.1 Flash:** Advised **against** sending a bare `$5,500` ask. Recommended getting the draft contract first, testing a 60–90 day paid trial before locking in a 12-month non-compete, and anchoring any price counter around **`$5,000`** bundled with narrow exclusivity and termination protection.
- **Codex / `gpt-6.2-sol` (`high`):** Recommended **countering at `$5,500`** for a firm 30-hour weekly cap while explicitly protecting `$4,500` as a fallback, or offering a **reduced `24–25 hr/wk` package at `$4,500`** to preserve the `$42/hr` rate.
- **Command Code (`$10/mo` GOAT) / `zai-org/GLM-5.3`:** Refused to treat the decision as `$4,500 vs. $5,500`. Recommended requesting the draft agreement first (plus one hour of legal review), then countering once at `$5,500` packaged with four non-negotiable protections (including **exclusivity coterminous with payment**), and **walking away from a hollow 12-month term at any price** in favor of a smaller `20–25 hr` retainer (`$3,000–$3,750/month`) while keeping part of the book.
- **Speed vs. reasoning depth:** OpenCode's fast open-weight council ran 5 advisors concurrently and finished in **7.2 minutes**, vs. **20.8 minutes** on Codex (`high` reasoning with 3-worker batching) and **27.6 minutes** on Command Code (`GLM-5.3` with parallel background workers and long-form analysis). Every single council caught concrete blind spots that its own model's single-prompt baseline missed.

## 4. OpenCode 2.4.3 (`deepseek-v4.1-flash-1017-fast`): single prompt vs. council

### What the 55-second single-prompt baseline got right

The baseline was genuinely strong and is not a strawman. On the exact same messy 3-sentence prompt, a single thorough reply:

- Rejected the `"$4,500 vs. $5,500"` binary and reframed the choice around structure (exclusivity, commitment, downside protection) before price.
- Computed exact effective hourly rates (`$25.05/hr` current vs. `$34.62/hr` offered, `+18.4%` income on `-14.3%` hours, `+38%` hourly jump, `$1,243/month` above current income-equivalent at 30 hours).
- Identified the fintech non-compete (and any post-term tail) as the #1 risk, noted gross-vs-net tax erosion, flagged scope creep and early-termination asymmetry, recommended a bundled counter (`$5,000` + narrowed non-compete + kill fee + overage rate + Net-15), and gave a strong first step (ask for the draft contract before quoting a price).

### What the 7.2-minute `v0.5.0` blind council caught that the single prompt missed

1. **A glaring baseline accounting ambiguity (missed by both the single prompt and all 5 advisors):** Two blind reviewers (`RV-2` and `RV-4`) independently spotted that the prompt says *"My biggest client just offered me $4,500/month"* alongside *"Right now I make about $3,800/month across four smaller clients."* Neither the baseline nor any advisor verified whether the offering client is already included inside the `$3,800` base (or is a 5th client), or what share of revenue each client represents.
2. **A bounded 60–90 day paid trial / phased exclusivity option:** Two blind reviewers (`RV-1` and `RV-5`) proposed testing the 30-hour floor, payment reliability, and fit for 60–90 days before dismantling the 4-client book and locking into an irreversible 12-month non-compete. The single-prompt baseline never suggested a trial or phased ramp.
3. **Existing-client contract exit risk:** `RV-3` flagged checking current client contracts for notice periods, minimum commitments, or conflicting restrictive covenants before assuming the four smaller clients can be wound down cleanly.
4. **Arithmetic & realism checks:** The single-prompt baseline suggested a **$150/hr** overage rate on a **$34.62/hr** retainer (`4.3x` base rate, unrealistic for that client tier). Inside the council, blind reviewer `RV-2` caught advisor `AD-4` claiming 5–8 admin hours makes the `+38%` hourly gain "disappear" and proved the true break-even is **`41.45 hrs/week`** (confirmed deterministically by the coordinator).

### OpenCode protocol compliance & honest blemishes

- **Passed:** Neutral brief with eight explicit conditional assumptions (`A1`–`A8`), per-reviewer `A–E` relabeling across all 5 rotations, upgraded Reviewer Q2 testing the Expansionist's unconventional *"funded audition"* claim, anonymized chair, coordinator SHA-256 verification and deterministic math checks, and `0px` horizontal overflow in headless Chrome (`1280x900` and `390x844`, `11` `<details>`, `0` console errors).
- **Minor blemishes preserved verbatim:** Line 10 of `council-transcript-20261130T222829Z.md` mistypes the model string as `deepseek-v4.1-fast-1017-fast` and writes `"all ten workers"` instead of `"all eleven workers"` (the dispatch table immediately below records all 11 child session IDs). In *The One Thing to Do First*, the chair advises asking the client *"what it currently pays — and whether that engagement is part of the $3,800"* (the owner should verify that in their own ledger while asking the client for the draft contract). Reviewer `RV-5` used the word `"expansionist"` descriptively without receiving lens labels (disclosed in Section 9).

## 5. Codex 0.172.0 (`gpt-6.2-sol`, `high` reasoning): single prompt vs. council

### What the 108.5-second Codex single-prompt baseline already got right

Codex's single-prompt baseline was noticeably sharper than DeepSeek's single prompt:

- Spotted on the first pass the ambiguity over whether the offering client already contributes to the `$3,800/month`.
- Checked legal context via Parallel (linking FTC non-compete rule status and Section 27 of the Indian Contract Act as examples of why governing law matters).
- Proposed `$5,500/month` for 30 hours or `$4,500/month` for up to 25 hours if `$4,500` is a firm ceiling, plus 60 days' paid notice or exit payment and a warm counter draft.

### What the 20.8-minute `v0.7.0` Codex blind council caught that Codex's own baseline missed

1. **Exact break-even math on the `24–25 hr/wk` fallback (`RV-1`, `RV-4`):** Codex's single prompt casually suggested dropping to 25 hours at `$4,500` without checking what those freed hours must earn. Blind reviewers calculated that `24.55 hrs/wk` is the exact rate-equivalent cap, and recovering the `$1,000/month` gap against `$5,500` requires billing **`$38.46–$46.15/hr` across 100% of the 5–6 freed hours** (far above the current `$25.05/hr` average, and higher still if any freed hours go unbilled).
2. **The 10-month early-termination cliff (`RV-5`):** While Codex's single prompt computed only a 6-month exit (`$27,000`), blind reviewer `RV-5` proved that **ten payments at `$4,500` total `$45,000`**, falling `$600` below the existing portfolio's `$45,600/year` if the client exits after month 10 with no replacement work.
3. **Transition schedule & advance renewal decision date (`RV-2`, `RV-3`):** Aligning the retainer start date and first invoice with existing client commitments to avoid an overloaded overlap week or cash gap, and setting an advance renewal decision date before month 12 even if all 12 payments arrive.
4. **Protecting `$4,500` before countering (`RV-2`, `RV-3` -> Chair):** Codex's baseline draft email immediately led with a `$5,500` counter. After reviewers flagged withdrawal risk, the council chair changed *The One Thing to Do First* to asking for the draft agreement **and** asking whether the `$4,500` offer stays open while discussing price and scope.

### Codex `0.172.0` protocol compliance & real isolation observations

- **Passed:** All 11 workers ran with `fork_turns="none"`, verified `0.7.0` TOML roles, exact SHA-256 capture of all 11 worker finals, rotated per-reviewer `A–E` relabeling, anonymized chair synthesis, and **0 tool calls across all 11 workers** verified directly from Codex's rollout JSONLs. The HTML report (`codex/council-report-20261130T234504Z.html`) rendered cleanly in headless Chrome at `1280x900` and `390x844` (`0px` horizontal overflow, `10` collapsible `<details>`, `0` console errors).
- **Concurrency observed:** `codex-cli 0.172.0` caps active threads at **4 total** (coordinator + up to **3 concurrent workers**) and automatically reclaimed slots as completed workers dropped from the active roster (no explicit close tool was exposed in the schema).
- **Real isolation limits confirmed in rollout logs:** Even with `features.shell_tool`, `apps`, `plugins`, `memories`, `request_permissions_tool`, and `skills` disabled in the TOML role files, worker logs confirmed that ambient workspace/harness instructions, shared sandbox scope, and deferred MCP tool namespaces (Exa, Perplexity, X API, etc.) were still advertised in worker config (none were called).
- **Minor nuance preserved verbatim:** The Codex coordinator's web search cited general UK Small Business Commissioner payment-practice guidance (transparently labeled non-jurisdictional in the transcript), and the replay logs encrypt the raw dispatch body so packet hashes verify coordinator copies while return hashes verify exact worker output text.

## 6. Command Code 1.93.6 (`zai-org/GLM-5.3`, `$10/mo` GOAT plan): single prompt vs. council

### What the 111.9-second Command Code single-prompt baseline got right (and where it went wrong)

`GLM-5.3`'s single-prompt baseline framed the `$5,500` counter as pricing the fintech non-compete rather than the hours, computed exact hourly rates (`$25/hr` vs. `$35/hr` vs. `$42/hr`), and flagged the risk of a 30-day convenience exit. **However, it recommended two risky moves:** sending the `$5,500` counter immediately *before* reading the draft agreement, and telling the consultant *"if they refuse everything, take the deal anyway at `$4,500`."* It also missed self-employment tax erosion, whether the offering client already sits inside the `$3,800` book, coterminous non-compete lapse, and a smaller partial-retainer structure.

### What the 27.6-minute `v0.8.0` Command Code blind council changed and caught

1. **Reversed both risky baseline recommendations:** Instead of leading with a `$5,500` ask and accepting a hollow term anyway, the council chair advised requesting the draft contract and one hour of legal review first, packaging price with four non-negotiable terms, and **refusing to sign at any price if the 12-month term is hollow and unfixable** — countering instead with a smaller `20–25 hr` retainer (`$3,000–$3,750/month`) plus partial book retention.
2. **Blind peer review caught the coordinator's own brief error in real time (`RV-4`):** When drafting the shared brief, the coordinator accidentally wrote *"about 10 fewer hours/week"* (`A8`) instead of `5 hrs/week` (`35 - 30 = 5`). All five advisors missed the error (two repeated the inflated side-work hours). **Blind Reviewer 4** caught the brief defect (`1,820 − 1,560 = 260 hrs/yr`, proving freed capacity was half what the brief claimed: `$543–$750/month`, not `$1,000–$1,430/month`). The coordinator disclosed its own defect to the chair and recorded it transparently in Section 10 of the transcript and in the HTML report.
3. **Every single blind reviewer caught a distinct blind spot missed by the baseline and all five advisors:**
   - **`RV-1`:** The offeror is already the consultant's biggest client, so payment promptness, real hours consumed, and scope creep are already observable in existing records.
   - **`RV-2`:** Require the **non-compete to lapse automatically on early termination or payment default** (exclusivity coterminous with payment).
   - **`RV-3`:** Declining is not risk-free — a client seeking 30 dedicated hours may hire someone else and pull its current share of the `$3,800`.
   - **`RV-4`:** Caught the coordinator's `10` vs. `5` freed-hours brief defect.
   - **`RV-5`:** Proposed the `20–25 hr` smaller retainer + partial book retention fallback adopted by the chair.
4. **Quantified self-employment tax on the living-expense floor:** Verified `14.13%` effective SE tax (`$636/month` on `$4,500`), leaving about **`$3,864/month` net before income tax** — showing that `$4,500` gross may not actually clear living expenses.

### Command Code `1.93.6` protocol compliance & observed runtime behavior

- **Passed:** `11 of 11` workers completed on attempt 1 in clean parallel background batches (`5` advisors in one turn via `run_in_background: true` -> `agent_output`; `5` reviewers in `2 + 3` parallel batches -> `agent_output`; `1` foreground chair). Verified exact `0.8.0` role markers, per-reviewer `A–E` relabeling across all 5 rotations, anonymized chair (`Response 1–5`), SHA-256 hashes of all 11 returns, deterministic Python verification, and **0 tool uses across all 11 workers**. The HTML report (`commandcode/council-report-20261201T061158Z.html`) rendered cleanly in headless Chrome at `1280x900` and `390x844` (`0px` horizontal overflow, `5` `<details>`, `2` tables, `0` console errors).
- **Observed runtime boundaries:** Headless CLI runs (`cmd -p`) require `--yolo` to inspect `~/.commandcode/agents/` outside the working directory and save output files. Command Code does not expose per-worker model IDs or a mechanical parent-history proof in `agent_output` results, so reviewer isolation rests on fresh invocations plus omitted `tools` (disclosed honestly in the transcript and `references/commandcode.md`).
- **Transparent defect disclosure:** The coordinator's own `~10` vs. `5` freed-hours brief error (and its detection by Reviewer 4) is preserved verbatim and documented in Section 10 of `commandcode/council-transcript-20261201T061158Z.md`.
