# Portable LLM Council v0.8.0

Upgrades **Codex** to **Published end-to-end run** (4 of 5 supported harnesses = 80%) and expands the Solo Consultant Retainer showcase into a **2×2 comparison** across **OpenCode `2.4.3`** (`deepseek-v4.1-flash-1017-fast`) and **Codex `0.172.0`** (`gpt-6.2-sol`, `high` reasoning).

## What changed

- **Live Codex `0.172.0` A/B run (`examples/consultant-retainer/codex/`, `/sample/retainer/`):** Ran the exact same raw 3-sentence Solo Consultant Retainer prompt through a fair `108.5 s` single-prompt baseline and a full `20.80 min` 11-worker `v0.7.0` council in clean isolated folders, verified across all 12 native rollout JSONLs in `~/.codex/sessions/2026/12/01/`.
- **Empirical 2×2 findings:**
  - **Model choice changes the verdict:** OpenCode / DeepSeek recommended getting the contract first, considering a 60–90 day paid trial, and bundling structure around `$5,000`; Codex / `gpt-6.2-sol` recommended countering at `$5,500` for 30 hours while protecting `$4,500` or trading down to `24–25 hrs/wk` at `$4,500`.
  - **What blind review added even over Codex's strong baseline:** Quantified the `$38.46–$46.15/hr` break-even hurdle rate for the `24–25 hr/wk` fallback, flagged the 10-month early-termination cliff (`$45,000` vs. `$45,600`), added transition/renewal timing, and changed the first step to confirming whether `$4,500` stays open before countering.
- **Verified Codex runtime notes (`llm-council/references/codex.md`):** Documented `fork_turns: "none"`, `4` concurrent slots (coordinator + up to `3` workers with automatic slot reclamation), `0` tool calls across all 11 workers, and confirmed that ambient instructions and deferred MCP tool namespaces remain advertised in worker config.
- **Version & release sync (`v0.8.0`):** Updated `llm-council/SKILL.md`, all 15 role files (`portable-llm-council-version: 0.8.0`), pinned `install.md` prompt, site templates, `sitemap.xml`, and deterministic `portable-llm-council-bundle.zip` + `SHA256SUMS`.

## Assets

- `portable-llm-council-bundle.zip` — shared `llm-council` skill plus required native role packs for all 5 supported harnesses (`15` role files)
- `SHA256SUMS` — SHA-256 checksum for verification
