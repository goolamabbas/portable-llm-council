# Portable LLM Council v0.9.0

Upgrades **Command Code** to **Published end-to-end run**, achieving **5 of 5 supported harnesses (100% published end-to-end coverage across 5 distinct model families: Anthropic, Google, DeepSeek, OpenAI, and Z.ai)**, and expands the Solo Consultant Retainer showcase into a **3×2 comparison**.

## What changed

- **Live Command Code `1.93.6` A/B run (`examples/consultant-retainer/commandcode/`, `/sample/retainer/`):** Ran the exact same raw 3-sentence Solo Consultant Retainer prompt on Command Code's `$10/mo` GOAT plan (`zai-org/GLM-5.3`) through a fair `111.9 s` single-prompt baseline and a full `27.61 min` 11-worker `v0.8.0` council in clean isolated folders, verified via `cmd -p --output-format json` and the native session JSONL.
- **Standout empirical findings:**
  - **Overturned `GLM-5.3`'s own baseline:** The single prompt advised countering immediately and accepting `$4,500` even if the client refused all protections; the council reversed both calls (request the draft contract and legal review first, and refuse to sign a hollow 12-month term at any price in favor of a smaller `20–25 hr` retainer + partial book retention).
  - **Real-time self-correction:** Blind Reviewer 4 caught an arithmetic defect in the coordinator's own brief (`~10` vs. `5` freed hours/week), which the coordinator disclosed to the chair and documented in Section 10 of the transcript.
  - **Five distinct blind-review catches:** Known counterparty history, exclusivity coterminous with payment (non-compete lapsing on early exit/payment default), decline risking the offeror's current revenue share, the brief defect, and the `20–25 hr` partial-retainer fallback — plus verified `14.13%` self-employment tax math (`$4,500` gross -> `$3,864` net before income tax).
- **Verified Command Code runtime notes (`llm-council/references/commandcode.md`):** Documented `agent` and `agent_output` live schemas, parallel background dispatch (`5` advisors -> `2 + 3` reviewers -> `1` foreground chair, `11/11` first-attempt completion), `0` tool uses across all 11 workers with omitted `tools`, headless `--yolo` requirement, and honest disclosure that per-worker model IDs and mechanical parent-history proof are not exposed in `agent_output`.
- **Version & release sync (`v0.9.0`):** Updated `llm-council/SKILL.md`, all 15 role files (`portable-llm-council-version: 0.9.0`), pinned `install.md` links, site templates, `sitemap.xml`, and deterministic `portable-llm-council-bundle.zip` + `SHA256SUMS`.

## Assets

- `portable-llm-council-bundle.zip` — shared `llm-council` skill plus required native role packs for all 5 supported harnesses (`15` role files)
- `SHA256SUMS` — SHA-256 checksum for verification
