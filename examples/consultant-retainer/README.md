# Solo Consultant Retainer: 3x2 Comparison (OpenCode, Codex & Command Code)

**Fictional raw 3-sentence prompt; real observed runs across three apps and three distinct model families.**

This example tests three things the earlier ClearFold Laundry runs did not:

1. **Starting from a messy 3-sentence prompt** rather than a pre-engineered decision brief, exercising Step 1 of `llm-council` (neutral brief framing with explicit conditional assumptions).
2. **Same-model single-prompt controls** run in separate clean directories on each app and model, so readers can compare one thorough reply against an 11-worker council.
3. **Portability across three apps and three model families** on the same question:
   - **OpenCode `2.4.3`** (DeepSeek v4.1 Flash, open-weight): `55.2 s` single prompt vs. `7.17 min` council (`v0.5.0`).
   - **Codex `0.172.0`** (GPT-6.2 Sol, `high` reasoning): `108.5 s` single prompt vs. `20.80 min` council (`v0.7.0`).
   - **Command Code `1.93.6`** (GLM-5.3, open-weight on the `$10/mo` GOAT plan): `111.9 s` single prompt vs. **`v0.10.0` Lite-record council** (plus the preserved historical `v0.8.0` forensic run for comparison).

All returned files are preserved verbatim without edits:

### OpenCode 2.4.3 (`isoquant/deepseek-v4.1-flash-1017-fast`)
- [Single-prompt baseline (`single-prompt-baseline.md`)](single-prompt-baseline.md)
- [Council HTML report (`council-report-20261130T222829Z.html`)](council-report-20261130T222829Z.html)
- [Council Markdown transcript (`council-transcript-20261130T222829Z.md`)](council-transcript-20261130T222829Z.md)

### Codex 0.172.0 (`gpt-6.2-sol`, `high` reasoning)
- [Codex single-prompt baseline (`codex/single-prompt-baseline.md`)](codex/single-prompt-baseline.md)
- [Codex council HTML report (`codex/council-report-20261130T234504Z.html`)](codex/council-report-20261130T234504Z.html)
- [Codex council Markdown transcript (`codex/council-transcript-20261130T234504Z.md`)](codex/council-transcript-20261130T234504Z.md)

### Command Code 1.93.6 (`zai-org/GLM-5.3`, `$10/mo` GOAT plan)
- [Command Code single-prompt baseline (`commandcode/single-prompt-baseline.md`)](commandcode/single-prompt-baseline.md)
- **Primary (`v0.10.0` Lite record):** [HTML report (`commandcode/council-report-20261201T022146Z.html`)](commandcode/council-report-20261201T022146Z.html) · [Markdown transcript (`commandcode/council-transcript-20261201T022146Z.md`)](commandcode/council-transcript-20261201T022146Z.md)
- **Archived (`v0.8.0` Forensic record, brief arithmetic defect):** [HTML report (`commandcode/council-report-20261201T061158Z.html`)](commandcode/council-report-20261201T061158Z.html) · [Markdown transcript (`commandcode/council-transcript-20261201T061158Z.md`)](commandcode/council-transcript-20261201T061158Z.md)

### Forensic audit & attribution record
- [Verification, confounds & strict attribution audit (`verification.md`)](verification.md)
