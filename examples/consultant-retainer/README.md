# Solo Consultant Retainer: 5x2 Comparison (All 5 Supported Apps & 5 Model Families)

**Fictional raw 3-sentence prompt; real observed runs across all five supported apps and five distinct model families.**

This example tests three things on the exact same messy 3-sentence prompt:

1. **Starting from a raw 3-sentence prompt** rather than a pre-engineered decision brief, exercising Step 1 of `llm-council` (neutral brief framing with explicit conditional assumptions).
2. **Same-model single-prompt controls** run in separate clean directories on every app and model, so readers can compare one thorough reply against an 11-worker blind-reviewed council.
3. **Full portability across all 5 supported apps and 5 distinct model families:**
   - **Claude Code `2.1.333`** (Anthropic `claude-haiku-5-5`, `v0.10.0` Lite): `48.4 s` single prompt (`$0.011`) vs. `5.90 min` council (`$0.28`, unqualified `Complete`).
   - **OpenCode `2.4.3`** (DeepSeek `deepseek-v4.1-flash-1017-fast`, open-weight, `v0.5.0`): `55.2 s` single prompt vs. `7.17 min` council (`Complete`).
   - **Droid `1.24.0`** (Google `gemini-4-hydrogen`, `medium` reasoning, `v0.10.0` Lite): `42.5 s` single prompt vs. `9.59 min` council (`Complete`, `0` coordinator deviations).
   - **Codex `0.172.0`** (OpenAI `gpt-6.2-sol`, `high` reasoning, `v0.7.0`): `108.5 s` single prompt vs. `20.80 min` council (`Complete`).
   - **Command Code `1.93.6`** (Z.ai `zai-org/GLM-5.3`, open-weight on `$10/mo` GOAT, `v0.10.0` Lite + archived `v0.8.0`): `111.9 s` single prompt vs. `8.9 min` (Rounds 1–2) + chair (`self-qualified on baseline framing`).

All returned files are preserved verbatim without edits:

### Claude Code 2.1.333 (`claude-haiku-5-5`, `v0.10.0` Lite)
- [Claude Code single-prompt baseline (`claude-code/single-prompt-baseline.md`)](claude-code/single-prompt-baseline.md)
- [Claude Code council HTML report (`claude-code/council-report-20261201T035942Z.html`)](claude-code/council-report-20261201T035942Z.html)
- [Claude Code council Markdown transcript (`claude-code/council-transcript-20261201T035942Z.md`)](claude-code/council-transcript-20261201T035942Z.md)

### OpenCode 2.4.3 (`isoquant/deepseek-v4.1-flash-1017-fast`, `v0.5.0`)
- [Single-prompt baseline (`single-prompt-baseline.md`)](single-prompt-baseline.md)
- [Council HTML report (`council-report-20261130T222829Z.html`)](council-report-20261130T222829Z.html)
- [Council Markdown transcript (`council-transcript-20261130T222829Z.md`)](council-transcript-20261130T222829Z.md)

### Droid 1.24.0 (`gemini-4-hydrogen`, `medium` reasoning, `v0.10.0` Lite)
- [Droid single-prompt baseline (`droid/single-prompt-baseline.md`)](droid/single-prompt-baseline.md)
- [Droid council HTML report (`droid/council-report-20261201T041447Z.html`)](droid/council-report-20261201T041447Z.html)
- [Droid council Markdown transcript (`droid/council-transcript-20261201T041447Z.md`)](droid/council-transcript-20261201T041447Z.md)

### Codex 0.172.0 (`gpt-6.2-sol`, `high` reasoning, `v0.7.0`)
- [Codex single-prompt baseline (`codex/single-prompt-baseline.md`)](codex/single-prompt-baseline.md)
- [Codex council HTML report (`codex/council-report-20261130T234504Z.html`)](codex/council-report-20261130T234504Z.html)
- [Codex council Markdown transcript (`codex/council-transcript-20261130T234504Z.md`)](codex/council-transcript-20261130T234504Z.md)

### Command Code 1.93.6 (`zai-org/GLM-5.3`, `$10/mo` GOAT plan)
- [Command Code single-prompt baseline (`commandcode/single-prompt-baseline.md`)](commandcode/single-prompt-baseline.md)
- **Primary (`v0.10.0` Lite record):** [HTML report (`commandcode/council-report-20261201T022146Z.html`)](commandcode/council-report-20261201T022146Z.html) · [Markdown transcript (`commandcode/council-transcript-20261201T022146Z.md`)](commandcode/council-transcript-20261201T022146Z.md)
- **Archived (`v0.8.0` Forensic record, brief arithmetic defect):** [HTML report (`commandcode/council-report-20261201T061158Z.html`)](commandcode/council-report-20261201T061158Z.html) · [Markdown transcript (`commandcode/council-transcript-20261201T061158Z.md`)](commandcode/council-transcript-20261201T061158Z.md)

### Forensic audit & attribution record
- [Verification, confounds & strict attribution audit (`verification.md`)](verification.md)
