# Solo Consultant Retainer: OpenCode 2.4.3 + Single-Prompt Baseline

**Fictional raw 3-sentence prompt; real observed OpenCode 2.4.3 runs on an open-weight model (`isoquant/deepseek-v4.1-flash-1017-fast`).**

This example tests two things the earlier ClearFold Laundry runs did not:

1. **Starting from a messy 3-sentence prompt** rather than a pre-engineered decision brief, exercising Step 1 of `llm-council` (neutral brief framing with explicit conditional assumptions).
2. **A fair same-model single-prompt control** run in a separate clean directory on the exact same harness (`opencode v2.4.3`) and open-weight model (`isoquant/deepseek-v4.1-flash-1017-fast`), so readers can judge directly what eleven isolated workers add over one thorough reply.

All returned files are preserved verbatim without edits:

- [Single-prompt baseline (`single-prompt-baseline.md`)](single-prompt-baseline.md)
- [Council HTML report (`council-report-20261130T222829Z.html`)](council-report-20261130T222829Z.html)
- [Council Markdown transcript (`council-transcript-20261130T222829Z.md`)](council-transcript-20261130T222829Z.md)
- [Independent verification & A/B audit (`verification.md`)](verification.md)
