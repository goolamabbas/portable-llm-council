# Release Notes — v0.10.0 (2026-12-01)

## What's new in `v0.10.0`

`v0.10.0` delivers the second half of our Round 2 audit response: five concrete methodology upgrades inside `llm-council/SKILL.md` and `llm-council/references/subagents.md`, verified end-to-end on a live **Command Code `1.93.6`** (`zai-org/GLM-5.3`, `$10/mo` GOAT plan) council run.

### Methodology upgrades (`SKILL.md` + `references/subagents.md`)
1. **Deterministic pre-dispatch brief arithmetic check + interactive duration heads-up (Prepare Step 4):** Every derived figure in the shared decision brief is checked deterministically (e.g., via Python or shell math) *before* spawning Round 1 advisors. Interactive sessions also give a concise duration heads-up (`~7–30 min` across 11 workers) before launching.
2. **Balanced non-cyclic reviewer orders + recorded shuffle seed:** Canonical slots `1–5` are assigned via a tool-generated shuffle with the seed recorded, and reviewers now read balanced non-cyclic orders (`12534`, `23145`, `34251`, `45312`, `51423`) relabeled `A–E` in reading order so adjacent pairs do not stay fixed across reviewers.
3. **Verbatim template dispatch:** Coordinators must copy the shared advisor, reviewer, and chair templates verbatim rather than compressing them into ad-hoc paraphrases.
4. **Lite record by default (Forensic audit mode opt-in):** Default transcripts now write a compact dispatch summary plus a required `Deviations from method` block instead of SHA-256 packet-hash tables, keeping full SHA-256 / capture-level logging opt-in for forensic audits.
5. **Explicit shared-brief defect status rule:** If a defect in the shared brief surfaces after Round 1, the coordinator must either re-run cleanly from advisors or label the run **`Complete with qualification — brief defect, not re-run`** (never plain `Complete`).

### Live verification on Command Code `1.93.6` (`zai-org/GLM-5.3`)
- **Zero brief arithmetic errors:** Pre-dispatch `python3` verified `5 hrs/wk = 260 hrs/yr`, `$25.05 / $34.62 / $42.31` before Round 1.
- **Full 5-way parallelism & zero worker tool uses:** All 5 advisors completed in 1 turn (`46 s`), canonical shuffle used `random.Random(20261201)`, all 5 reviewers completed in 1 turn (`4 min 22 s`) using exact non-cyclic orders `12534`–`51423`, and all 11 workers recorded `0` tool uses.
- **Measured Lite-record token savings:** `2.61M` pre-resume input tokens / `67.4k` output tokens — **31% fewer input tokens and 34% fewer output tokens** than the `v0.8.0` forensic run (`3.80M` in / `102.1k` out), and **21.5% fewer total input tokens** (`2.98M`) even including the `--resume` turn after a transient network transport error.
- **Consistent verdict reversal & honest self-qualification:** Again overturned `GLM-5.3`'s 111.9-second baseline with a terms-first two-path counter after pulling 6–12 months of invoices and the draft contract, while conservatively self-qualifying on the unstated offeror-billing assumption. Historical `v0.8.0` Command Code artifacts remain preserved alongside the new `v0.10.0` files in `examples/consultant-retainer/commandcode/`.

### Release assets
- `portable-llm-council-bundle.zip` (shared `llm-council/` skill + all 15 version-matched role files across Claude Code, Droid, OpenCode 2.x, Codex, and Command Code, all stamped `0.10.0`)
- `SHA256SUMS`
