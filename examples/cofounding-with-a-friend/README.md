# Co-Founding With a Close Friend (Qualitative 2-Model × 3-Tier Test)

**Run date:** 2026-12-10 (UTC) · **Skill version:** `llm-council v0.10.2` (Lite record default) · **App:** Factory Droid `1.27.0` (`tools: []`, `mcpServers: []`) · **Models:** Open-weight **GLM-5.3** (`0.56×`, `-r high`) and frontier **Gemini 4 Hydrogen** (`0.6×`, `-r medium`).

This companion example tests a **zero-math interpersonal and governance decision** to verify how `llm-council v0.10.2` handles qualitative choices where no spreadsheet formula can settle the answer, and to show how an open-weight model and a frontier model compare under the exact same method.

## Exact raw prompt (byte-identical across all 6 runs)

> A close friend wants to co-found a small product studio with me 50/50. I trust their taste and work ethic, but they avoid hard conflict, we have never shipped a stressful project together, and losing the friendship would hurt more than losing a few months of work. Should I co-found 50/50, propose a paid 60-day pilot project first, or stay friends and build solo?

All baseline/2-turn pairs and full councils ran non-interactively in separate empty folders (`baseline/` and `council/` per model) using the same 3-tier wrappers as [`examples/consultant-retainer/verification.md`](../consultant-retainer/verification.md).

**CLI commands:**
- **GLM-5.3 (open-weight, `0.56×`):** `droid exec -m glm-5.3 -r high --auto high -o json "<prompt>"` (Tier 2 resumed Tier 1 via `-s 7f877951-e706-4c7a-b8c9-8ad2165c75c5`).
- **Gemini 4 Hydrogen (frontier, `0.6×`):** `droid exec -m gemini-4-hydrogen -r medium --auto high -o json "<prompt>"` (Tier 2 resumed Tier 1 via `-s d1dd5280-9732-43a6-9a0e-e09027687309`).

## Verified runtime & token telemetry (from Droid native session logs)

| Model (Droid `1.27.0`, `v0.10.2`) | Tier 1: 1-turn | Tier 2: 2-turn pushback (cumulative) | Tier 3: Full blind council (`Status: Complete`) |
| --- | --- | --- | --- |
| **GLM-5.3** (open-weight, `0.56×`, `high`) | `51.6 s` (`26.0k` in, `6.2k` cache, `3.5k` out, `1.4k` thinking) | `+88.7 s` = `2.34 min` (`26.2k` in, `48.5k` cache, `9.4k` out, `4.2k` thinking) | **`9.07 min`** (`114.2k` in, `923.7k` cache, `79.6k` out, `24.2k` thinking; `11/11` attempt 1; `0` worker tool calls; `0` deviations) |
| **Gemini 4 Hydrogen** (frontier, `0.6×`, `medium`) | `35.9 s` (`19.4k` in, `14.7k` cache, `5.3k` out, `0.6k` thinking) | `+44.0 s` = `1.33 min` (`28.4k` in, `77.0k` cache, `11.1k` out, `1.3k` thinking) | **`6.76 min`** (`287.0k` in, `552.4k` cache, `80.0k` out, `8.9k` thinking; `11/11` attempt 1; `0` worker tool calls; `0` deviations) |

## Honest attribution (what each tier & model added)

- **Zero fake math:** Both coordinators confirmed no derived figures existed in the brief and audited qualitative cross-references instead of forcing arithmetic. Both read `references/subagents.md` and `references/factory-droid.md` unconditionally before dispatching workers.
- **Convergent blind-review catch on both models (with honest 2-turn & brief attribution):** Across all 5 Round 1 advisors on both models, conflict avoidance was treated solely as the friend's trait. Blind peer review flagged **the owner's own conflict avoidance** (5 of 5 reviewers on GLM-5.3, where the coordinator brief also listed the owner's conflict style under `UNKNOWN`; 3 of 5 reviewers on Gemini 4 Hydrogen, where the brief did not mention it) — note that **both 2-turn pushbacks also caught the owner's conflict dynamic and the 60-day honeymoon window**, while `default-to-no` (GLM) and the `honeymoon false positive` / upfront breakup-term filter (Gemini) originated in Round 1 advisors.
- **Where the two models diverged:**
  - **GLM-5.3** reframed the choice as *"a friendship-preservation decision with a business attached,"* made verifying financial runway (`A1`, quitting primary income vs. part-time) the gating first step, distinguished *decision paralysis* from *suppression-and-delay* avoidance, and proposed a `default-to-no` decision deadline.
  - **Gemini 4 Hydrogen** turned the pilot into a **14-day binary gate** (lock funding, IP/exit terms, and a concrete deliverable in 14 days or skip straight to building solo), highlighted the **"honeymoon false positive"** and post-pilot rejection sting, surfaced **capability/leverage asymmetry** (Review 3), and noted that granting the *expectation* of equal co-founder status is the real point of no return.
- **What Tier 2 pushback caught that the councils missed:** Both Tier 2 self-critiques (`1.3–2.3 min`) were strong — GLM-5.3 Tier 2 surfaced studio-specific legal traps (domain decision rights, shotgun-clause wealth asymmetry, mid-engagement client collapse, death/spouse buyout) and a fourth option (*build solo first, hire friend as contractor, convert later*), while Gemini 4 Hydrogen Tier 2 pivoted to permanent project-by-project collaboration and named the *"70% good" sunk-cost trap*.

## Verbatim files

- `glm-5-3/`: `single-prompt-baseline.md`, `two-turn-critique.md`, `council-transcript-20261210T063356Z.md`, `council-report-20261210T063356Z.html`
- `gemini-4-hydrogen/`: `single-prompt-baseline.md`, `two-turn-critique.md`, `council-transcript-20261210T065050Z.md`, `council-report-20261210T065050Z.html`
