# Solo Consultant Retainer: 2x2 Comparison (OpenCode 2.4.3 & Codex 0.172.0)

**Fictional raw 3-sentence prompt; four real observed runs across two harnesses and two models.**

This example tests three things the earlier ClearFold Laundry runs did not:

1. **Starting from a messy 3-sentence prompt** rather than a pre-engineered decision brief, exercising Step 1 of `llm-council` (neutral brief framing with explicit conditional assumptions).
2. **Fair same-model single-prompt controls** run in separate clean directories on each harness and model, so readers can judge directly what eleven isolated workers add over one thorough reply.
3. **Apples-to-apples portability across two different harnesses and models** on the exact same question:
   - **OpenCode `2.4.3`** (`isoquant/deepseek-v4.1-flash-1017-fast`, open-weight model): `55.2 s` single prompt vs. `7.17 min` `v0.5.0` council.
   - **Codex `0.172.0`** (`gpt-6.2-sol`, `high` reasoning): `108.5 s` single prompt vs. `20.80 min` `v0.7.0` council.

All returned files are preserved verbatim without edits:

### OpenCode 2.4.3 (`isoquant/deepseek-v4.1-flash-1017-fast`)
- [Single-prompt baseline (`single-prompt-baseline.md`)](single-prompt-baseline.md)
- [Council HTML report (`council-report-20261130T222829Z.html`)](council-report-20261130T222829Z.html)
- [Council Markdown transcript (`council-transcript-20261130T222829Z.md`)](council-transcript-20261130T222829Z.md)

### Codex 0.172.0 (`gpt-6.2-sol`, `high` reasoning)
- [Codex single-prompt baseline (`codex/single-prompt-baseline.md`)](codex/single-prompt-baseline.md)
- [Codex council HTML report (`codex/council-report-20261130T234504Z.html`)](codex/council-report-20261130T234504Z.html)
- [Codex council Markdown transcript (`codex/council-transcript-20261130T234504Z.md`)](codex/council-transcript-20261130T234504Z.md)

### Side-by-side audit
- [Independent verification & 2x2 audit (`verification.md`)](verification.md)
