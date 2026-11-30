# Verification & Side-by-Side Audit: Solo Consultant Retainer

**Run date:** 2026-11-30 (UTC) · **Harness:** OpenCode `v2.4.3` (`opencode run --standalone --auto --format json -m isoquant/deepseek-v4.1-flash-1017-fast`) · **Skill & role version:** `0.5.0`

Both sessions ran non-interactively in separate empty folders (`baseline/` and `council/`) so no prior transcripts or unrelated project files existed in either workspace. The raw baseline response, HTML report, and Markdown transcript are preserved verbatim.

## 1. Raw 3-sentence prompt (identical in both sessions)

> My biggest client just offered me $4,500/month for a 12-month retainer, which would cover all my living expenses, but they want 30 hours a week and a non-compete in fintech. Right now I make about $3,800/month across four smaller clients working about 35 hours, though it's bumpy. Should I take the retainer or ask for $5,500/month?

## 2. Verified runtime & token telemetry (from OpenCode `session_v2` SQLite DB)

| Metric | Session 1: Fair Single-Prompt Baseline | Session 2: Full `v0.5.0` Council |
| --- | --- | --- |
| Parent session ID | `ses_dd16ea0e6ffeRA6UOBoe8KlOGF` | `ses_dd16d7ae1ffeIb9sBzQ17u0kra` |
| Model (DB verified) | `isoquant/deepseek-v4.1-flash-1017-fast` | `isoquant/deepseek-v4.1-flash-1017-fast` (coordinator + all 11 children) |
| Wall-clock time | **55.2 s** | **429.9 s (7.17 min)** |
| Child sub-agent sessions | `0` | `11` (`5` `council-advisor`, `5` `council-reviewer`, `1` `council-chair`) |
| Input tokens | `12,039` | `28,519` (11 children) · `51,818` (total w/ coordinator) |
| Output tokens | `3,290` | `5,188` (11 children) · `56,414` (total w/ coordinator) |
| Reasoning tokens | `2,374` | `36,914` (11 children) · `47,527` (total w/ coordinator) |
| Cache-read tokens | `28,928` | `5,376` (11 children) · `2,343,552` (total w/ coordinator) |

OpenCode `v2.4.3` permissions were verified via `opencode debug agents` before dispatch: all three roles (`council-advisor`, `council-reviewer`, `council-chair`) resolved with `mode: subagent`, `portable-llm-council-version: 0.5.0`, and trailing wildcard deny (`action: "*", resource: "*", effect: "deny"`).

## 3. Honest side-by-side comparison: single prompt vs. council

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

## 4. `v0.5.0` protocol compliance & honest blemishes (originals preserved verbatim)

### Protocol checks passed

- **Step 1 framing:** Produced a neutral brief with eight explicit conditional assumptions (`A1`–`A8`) from a 3-sentence prompt.
- **Per-reviewer `A–E` relabeling:** All five reviewers received rotated canonical sequences (`12345`, `23451`, `34512`, `45123`, `51234`), each relabeled `Response A` through `Response E` in its own reading order.
- **Upgraded Reviewer Q2:** All five reviewers explicitly tested the Expansionist's unconventional *"funded audition for an $80–100k fractional role"* claim against the brief rather than lazily dismissing a dissenting lens, and the chair preserved that dissent honestly.
- **Anonymized chair + coordinator checks:** Lens names were withheld from both reviewers and the chair; the coordinator recomputed every rate/percentage deterministically, recorded SHA-256 hashes of all retained worker returns, and caught both `AD-4`'s admin-hours overstatement and the chair's `"all four reviewers"` counting slip.
- **HTML report rendering:** Verified in headless Chrome at `1280x900` and `390x844` with `0px` horizontal overflow, `11` collapsible panels, and `0` console errors.

### Minor blemishes observed in the verbatim transcript

- **Header typos by the coordinator:** Line 10 of `council-transcript-20261130T222829Z.md` mistypes the model string as `deepseek-v4.1-fast-1017-fast` (OpenCode's DB confirms the actual model across all 12 sessions was `isoquant/deepseek-v4.1-flash-1017-fast`) and writes `"all ten workers"` instead of `"all eleven workers"` (the dispatch table immediately below records all 11 child session IDs).
- **Awkward chair phrasing in Step 1:** In *The One Thing to Do First*, the chair advises asking the client *"what it currently pays — and whether that engagement is part of the $3,800"*. The owner should of course check their own records for what the client pays today while asking the client for the draft contract.
- **Descriptive word overlap:** Reviewer `RV-5` used the word `"expansionist"` descriptively without receiving any lens labels (disclosed transparently in Section 9 of the transcript).
