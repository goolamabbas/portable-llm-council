# Portable LLM Council v0.6.0

Wave 2 release adding a second end-to-end worked example run on **OpenCode `v2.4.3`** with an open-weight model (`isoquant/deepseek-v4.1-flash-1017-fast`), starting from a messy 3-sentence prompt alongside a fair same-model single-prompt baseline.

## What changed

- **New worked example with fair single-prompt control (`examples/consultant-retainer/`, `/sample/retainer/`):**
  - Runs the exact same raw 3-sentence consultant retainer question through both a fair 55-second single-prompt baseline and a full 7.2-minute `v0.5.0` 11-worker council on **OpenCode `v2.4.3`** with **`isoquant/deepseek-v4.1-flash-1017-fast`**.
  - Publishes exact OpenCode `session_v2` DB timing and token telemetry (`55.2s` vs. `429.9s`, `1` session vs. `12` sessions), an honest side-by-side comparison of what the baseline already got right vs. the four concrete catches blind review added (baseline accounting ambiguity on whether the offering client is already inside the `$3,800`, a 60–90 day paid trial / phased exclusivity option, existing-client contract exit risk, and avoiding an unrealistic `$150/hr` overage rate while catching a `41.45 hr/wk` admin break-even error), plus transparent disclosure of three minor blemishes in the raw transcript.
- **OpenCode 2.x upgraded to Published end-to-end run:** Three of the seven supported harnesses now have published end-to-end runs in the repository (**Claude Code**, **Droid**, and **OpenCode 2.x**). Updated `llm-council/references/opencode.md` to note `opencode debug agents` as observed in `v2.4.3` (alongside documented `opencode debug paths`).
- **Release `v0.6.0` package & version sync:** Bumped `metadata.version` in `llm-council/SKILL.md` and `portable-llm-council-version` across all 21 role files to `0.6.0`, updated the pinned install prompt to `v0.6.0`, and refreshed `portable-llm-council-bundle.zip` and `SHA256SUMS`.
