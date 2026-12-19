# Changelog

## 0.12.0 — 2026-12-19

The coordinator now tracks each advisor’s answer through five shuffled blind reviews and the chair’s synthesis. One model still takes five advisor perspectives in each run.

- **Check attribution.** Compare the actual answer under each label with the saved copy where the app exposes it. Record what could be checked and disclose gaps. Keep reports provisional until the coordinator reconciles the verdict, counts and corrections.
- **Protect fresh sessions.** Use neutral task labels and wait for results without sending extra messages. Updated guidance covers all six apps. The 18 role files change only their version markers.
- **Save both files safely.** Use a reliable UTC timestamp or a shared unique label with time unavailable disclosed. Preserve existing files and permissions.
- **Installation stays text-only.** The bundle includes Markdown instructions, Markdown or TOML roles and YAML metadata. No new runtime or helper is required.

Two pre-release checks, one in OpenCode and one in Droid, each found all 25 reviewer answer placements and the chair inputs matched the intended records. These individual runs do not establish reliability across apps. The timestamp fallback was added afterward and checked statically.

To update, use the [installation instructions](https://github.com/goolamabbas/portable-llm-council/blob/v0.12.0/install.md) and refresh both the skill and the three roles for your app.

## 0.11.2 — 2026-12-12

Docs-only patch release plus website readability, Substack cross-link, and editorial social card refresh (council workflow and isolation rules are unchanged from `v0.11.1`):

- **Plain-English framing & "Polish Trap" upgrades (`README.md`, `/`, `/when-to-use/`, `/sample/`):** Reframed `README.md` and the homepage hero to lead with the single-chat "polish trap" and the 2-minute pushback credibility hook (fixing the Turn-1 blunder on every model that made it); named the three predictable failures of asking one chat to play five personas (`shared-memory anchoring`, `role-label bias`, `reading-order bias`) in `#why-not-one-chat` and `README.md`; replaced raw permutation tuples and audit jargon in `README.md` with plain English while pointing auditors to `SKILL.md` and `examples/consultant-retainer/verification.md`; elevated two core mental models (*"Eleven independent AI perspectives debating the same unverified guess still cannot prove it true"* and the *"60-day honeymoon false positive"* qualitative co-founding insight); and added a `Substack` link to site footers and `README.md`.
- **Cohesive editorial social preview card (`site/assets/social-card-v4.png`):** Updated `og:image` and `twitter:image` across the site to a `1200×630` warm ink-and-wash editorial card pairing crisp typography with a five-lens illustration matching the Substack visual identity.
- **Version & bundle sync (`v0.11.2`):** Bumped `metadata.version` in `llm-council/SKILL.md`, `portable-llm-council-version` across all 18 role files, and pinned `v0.11.2` links in `README.md` and `install.md`.

## 0.11.1 — 2026-12-10

Cold-eyes audit cleanup across the guide, verification audit, and `llm-council` skill pack following a fresh-session audit on Google Antigravity:

- **Skill pack & installer precision (`v0.11.1`):** Updated `llm-council/references/subagents.md` so the Chair packet template explicitly requests **anonymized** advisor returns (matching Round 2 with explicit role/author labels stripped) rather than `"original advisor returns"`; added shuffle seed, role-label removals, and a brief **Coordinator verification** note to the Lite record checklist in `SKILL.md` and `subagents.md`; documented `invoke_subagent`'s `TypeName`, neutral `Role`, `Model: "inherit"`, and `Prompt` parameters in `references/antigravity.md`; added `Gemini Web` to `SKILL.md`'s unsupported single-chat examples; synced `README.md` (`6-app` link, manual Step 1 Antigravity note, `cofounding-with-a-friend` example listing) and bumped `SKILL.md` + all 18 role files to `0.11.1`.
- **Guide & verification attribution fixes:** Corrected the Retainer Turn-1 price-counter count from `4 of 6` to **`3 of 6`** (Antigravity's Turn-1 Section 5 first step already led draft-first); fixed Antigravity's exact blind-reviewer counts (`5/5` enforceability, `3/5` misclassification, `2/5` payment timing) and net-new additions beyond Turn 2; added Section `4F. Google Antigravity` and reconciled all `18 runs / 6 apps / 30 blind reviews` counts in `examples/consultant-retainer/verification.md` and `README.md`; added explicit 2-turn & brief-seeding attribution on `/sample/cofounding/`; resolved duplicate `"Fastest full council"` card headings on `/sample/retainer/`; added Google Antigravity to Manual Install Step 1 on `/get-started/`; and updated remaining stale `5-app` / `1.4–3.2` / `6 to 16` strings across `docs/` and `site/`.

## 0.11.0 — 2026-12-10

Adds **Google Antigravity** (App, CLI `agy`, and IDE) as the **6th supported app** (`18` native role files total across 6 apps), backed by a live end-to-end 3-tier Retainer benchmark on `agy 1.5.28` (`gemini-4-hydrogen-medium`):

- **Google Antigravity adapter & isolated role files (`antigravity-llm-council/`, `llm-council/references/antigravity.md`):** Added `council-advisor.md`, `council-reviewer.md`, and `council-chair.md` using Antigravity's documented `tools: []`, `mcpServers: []`, `skills: []`, `subagent: true`, `mainAgent: false`, `model: inherit`, and `commandExecutionPolicy: off` frontmatter. Documented unified personal paths (`~/.gemini/config/skills/llm-council/` or `~/.gemini/config/skills.json`, and `~/.gemini/config/agents/`), workspace paths (`.agents/skills/` and `.agents/agents/`), and exact empirically verified boundaries (`send_message` and `manage_task` remain available; workspace `AGENTS.md` and `GEMINI.md` load under `<user_rules>`).
- **Live end-to-end 3-tier Retainer verification (`examples/consultant-retainer/antigravity/`):** Verified on `agy 1.5.28` (`gemini-4-hydrogen-medium`): Tier 1 `35.1 s`, Tier 2 `1.27 min` cumulative, and Tier 3 full 11-worker blind council in **`5.01 min`** (fastest full council across all 6 apps; `11/11` attempt 1; `0` deviations; `0` unauthorized worker tool calls verified in all 11 native SQLite conversation DBs; ~4% of Google AI Pro weekly quota across all 3 tiers).
- **6-app guide, packaging & version sync (`v0.11.0`):** Updated `scripts/package-release.py` (6 harnesses, 18 role files), bumped `SKILL.md` and all 18 role files to `0.11.0`, updated `README.md`, `install.md`, `docs/project-installation.md`, `docs/when-to-use.md`, `AGENTS.md`, `/`, `/get-started/`, `/sample/retainer/` (6 apps, 18 runs, 4 of 6 Turn-1 price counters), and `/skill/antigravity.html`.

## 0.10.2 — 2026-12-04

Pass 3 Agent-Skill pack audit cleanup, README/installer parity fixes, and live behavioral verification on Claude Code `2.1.334` (`claude-haiku-5-5`):

- **Skill scannability & unconditional adapter read (`llm-council/SKILL.md`, `llm-council/references/*.md`):** Made reading the matching harness adapter unconditional before dispatching workers (`SKILL.md` Prepare step 2); split 120+ word instruction blocks in `SKILL.md`, `references/subagents.md`, `codex.md`, `commandcode.md`, and `factory-droid.md` into scannable checklists; consolidated repeated missing-role stop rules into `SKILL.md`; added a qualitative-decision qualifier (`when the brief includes numbers or dates`) to the pre-dispatch arithmetic check; and removed historical benchmark telemetry (`ClearFold`, Retainer cache/cost numbers, and static `Sources checked` date stamps) from runtime harness adapters.
- **Aligned role-file safeguards & version sync (`0.10.2`):** Synced Droid's methodological safeguards (`separate facts from assumptions`, `omit your role label`, `do not invent an omission`, `or advisor identities were supplied`, `state decisive conditions`, `rather than inventing completed rounds`) across all 15 role files while keeping `load additional skills or context` Droid-specific; bumped `metadata.version` and all 15 `portable-llm-council-version` markers to `0.10.2`.
- **README, installer & site parity (`README.md`, `install.md`, `site/templates/`, `docs/when-to-use.md`):** Fixed the OpenCode `$0.11` Isoquant pricing contradiction in `README.md`, clarified CLI-verified runs vs. doc-mapped Desktop/IDE surfaces and Command Code's parent-only credit logging, added Claude Code's `.claude\skills\` note to the Windows PowerShell snippet and `sha256sum` for Linux, pinned install links to `v0.10.2`, and tightened the `#fit-check-prompt` on `/` and `/when-to-use/` to use a single static URL with an explicit `"or say none if none fit"` option.
- **Live behavioral verification (`v0.10.2`):** Verified end-to-end on Claude Code `2.1.334` (`claude-haiku-5-5`, non-interactive in an isolated `/tmp/` workspace using the packaged `v0.10.2` bundle): `Status: Complete` in `8.37 min` (`$0.32`), deterministic pre-dispatch math check, Python-seeded canonical shuffle (`20261204`), exact balanced non-cyclic reviewer orders (`12534`–`51423`) with per-reviewer `A–E` relabeling, `0` worker tool calls across all 14 worker JSONL logs, `0` named `Agent` spawns, clean single-slot self-repair on 3 defective attempt-1 reviewer packets (triggered by the aligned role-file gap checks and disclosed in `Deviations from method`), and valid self-contained HTML + Lite Markdown outputs.

## 0.10.1 — 2026-12-01

Docs-only patch release plus website presentation, mobile layout, and claim-vs-evidence polish following two independent cold-eyes audits (council workflow and role instructions are unchanged from `v0.10.0`, which produced all 15 published Retainer runs):

- **Docs & installer accuracy (`v0.10.1`):** Synced `README.md`, `install.md`, `llm-council/references/commandcode.md`, `llm-council/references/codex.md`, and `SKILL.md`'s runtime heads-up parenthetical with the uniform 5-app `v0.10.0` Retainer runs; removed the `/releases/latest/` fallback from `install.md`; added explicit checksum-scope and app-level isolation disclosures; bumped `metadata.version` in `SKILL.md` and `portable-llm-council-version` across all 15 role files to `0.10.1`.
- **Responsive table & visual payoff fixes:** Removed `min-width: 580px` clipping on 2-column desktop/mobile tables, converted multi-column comparison and isolation tables into clean stacked cards on phones, improved mobile word-wrapping in saved report tables, added a crisp `site/assets/report-preview.png` screenshot of the Command Code verdict card on the homepage and Retainer example, and featured Command Code's report first.
- **Claim-vs-evidence precision & beginner onboarding:** Dropped the underived `"70% to 80%"` estimate; stated plainly that one run uses one AI model wearing five lenses; replaced `"Blind reviewers caught..."` with accurate attribution and a confound note; scoped baseline-inclusion and paid-months examples accurately; labeled `$0.28` / `about $0.80` as the two priced apps; disclosed `n = 1`, author grading, no ground truth, conditional assumptions, and 2-of-5 coordinator repairs upfront; used the verbatim tested 2-turn prompt on `/when-to-use/`; added direct app download links and moved the macOS/untested-Windows notice to the top of `/get-started/`.

## 0.10.0 — 2026-12-01

Methodology upgrades in `llm-council/SKILL.md` and `llm-council/references/subagents.md`, verified live on Command Code `1.93.6` (`zai-org/GLM-5.3`, `$10/mo` GOAT plan):

- **Deterministic pre-dispatch brief arithmetic check + interactive duration heads-up (Prepare Step 4):** Coordinators now compute and check every derived number in the shared brief deterministically before spawning any advisor, and give interactive users a brief duration heads-up (~7–30 min across 11 workers) before launch. Verified live: `0` brief arithmetic errors (`5 hrs/wk = 260 hrs/yr`, `$25.05 / $34.62 / $42.31` verified via `python3` before Round 1).
- **Balanced non-cyclic reviewer orders + recorded shuffle seed:** Replaced cyclic rotations (`12345`–`51234`, which kept adjacent pairs identical) with balanced non-cyclic orders (`12534`, `23145`, `34251`, `45312`, `51423`) and required a tool-generated canonical shuffle with a recorded seed (verified live: `python3 random.Random(20261201)`).
- **Verbatim template dispatch & Lite record default (Forensic mode opt-in):** Coordinators must pass full verbatim dispatch templates (no ad-hoc compressed paraphrases). Everyday runs now default to **Lite record** (compact dispatch summary + required `Deviations from method` block), saving **31% pre-resume input tokens** (`2.61M` vs. `3.80M`) and **34% output tokens** (`67.4k` vs. `102.1k`) vs. the `v0.8.0` forensic run on the same app/model; full SHA-256 packet hashes and capture-level forensic tables remain available in opt-in **Forensic audit mode**.
- **Explicit shared-brief defect status rule:** When a shared-brief defect surfaces after Round 1, coordinators must either perform a full corrective re-run from Round 1 or explicitly label the run **`Complete with qualification — brief defect, not re-run`** (never plain `Complete`). Verified live: the coordinator conservatively self-flagged not stating whether the offeror already sits inside the `$3,800` base.
- **Primary Command Code run updated (`v0.10.0` Lite record) & archived `v0.8.0` preserved:** Publishes `commandcode/council-report-20261201T022146Z.html` and `council-transcript-20261201T022146Z.md` (with full disclosure of the network transport drop + `--resume` completion and the minor sign typo in Deviations item 1) alongside the preserved historical `v0.8.0` files.
- **Version & release sync (`v0.10.0`):** Bumped `SKILL.md` (`metadata.version: "0.10.0"`) and all 15 role files across all 5 apps (`portable-llm-council-version: 0.10.0`), updated `commandcode.md`, `README.md`, `install.md`, `AGENTS.md`, site templates, and deterministic `portable-llm-council-bundle.zip` + `SHA256SUMS`.

## 0.9.1 — 2026-12-01

Site, readability, and forensic honesty patch addressing the Round 2 cold-eyes audit:

- **Fixed three live site bugs:** Passed callback functions to `String.prototype.replace` in `site/build.mjs` (`decorateSavedReport`) so `"$10 GOAT"` no longer renders as `"(0 GOAT)"`; removed `<br>` from Markdown table cells and fixed `.table-scroll` CSS (`word-break: normal` + `min-width`) to eliminate mid-word breaking on desktop and phone widths; normalized embedded Markdown heading levels so every page has exactly one `<h1>`; updated stale 7-adapter wording on `/credits/` (`docs/attribution.md`); and removed raw saved HTML reports (which lack canonical tags) from `sitemap.xml`.
- **Forensic honesty & strict attribution rewrite (`examples/consultant-retainer/verification.md`):** Added exact baseline/council prompt wrappers, CLI commands, app-native token accounting caveats, and `$10` plan credit impact; replaced loose `"council caught"` claims with strict source-attributed tables (`advisor / reviewer / chair / coordinator` + `Baseline already had it?`), fixing misquotes and attribution slips; and relabeled the Command Code run **`Complete with qualification — brief defect, not re-run`** rather than an unqualified complete run.
- **Pyramid Principle readability & example hierarchy overhaul:** Promoted the 3-app Solo Consultant Retainer comparison as the primary front-door example (`/sample/retainer/`), splitting the scannable reader comparison (3-row table + 3 per-app cards) from the detailed forensic record (`/sample/retainer/verification.html`); demoted ClearFold Laundry (`/sample/`) cleanly to a secondary *"what two councils both missed"* limits case study; tightened the homepage hero to state upfront that this runs inside coding-agent apps (not ChatGPT Web or Claude Chat), replaced `"five well-isolated apps"` with `"five apps, each restricted as tightly as it allows"`, and added a `"Published run & method version"` column to the isolation table.
- **Adapter, manual upgrade & Windows accuracy:** Fixed `llm-council/references/commandcode.md` (`background: true` frontmatter vs. `run_in_background: true` tool parameter); updated manual upgrade commands to replace `llm-council/` cleanly so removed files do not linger; added Windows PowerShell commands honestly labeled untested; added a review-before-approving note on the 1-line install prompt; and synced version markers to `0.9.1`.

## 0.9.0 — 2026-12-01

Adds a live end-to-end Command Code `1.93.6` (`zai-org/GLM-5.3` on the `$10/mo` GOAT plan) single-prompt baseline + 11-worker council run on the Solo Consultant Retainer prompt, reaching **5 of 5 supported harnesses (100% published end-to-end coverage across 5 distinct model families)**:

- **3×2 comparison in `examples/consultant-retainer/` and `/sample/retainer/`:** Publishes the verbatim Command Code `1.93.6` single-prompt baseline (`111.9 s`), full `v0.8.0` council HTML report (`commandcode/council-report-20261201T061158Z.html`), and transcript (`27.61 min`) alongside OpenCode `2.4.3` (`deepseek-v4.1-flash-1017-fast`) and Codex `0.172.0` (`gpt-6.2-sol`, `high`). Shows how the council overturned two risky calls in `GLM-5.3`'s own single-prompt baseline (request draft + legal check before countering; walk away from a hollow term at any price in favor of a `20–25 hr` smaller retainer), how blind Reviewer 4 caught the coordinator's own `~10` vs. `5` freed-hours brief error in real time, and how all five blind reviewers surfaced distinct blind spots (known counterparty history, coterminous non-compete lapse on early termination/non-payment, decline risking existing revenue, the brief defect, and the partial-retainer structure).
- **Command Code upgraded to Published end-to-end run (`llm-council/references/commandcode.md`):** Documents verified `cmd 1.93.6` behavior (`agent` / `agent_output` live schemas, parallel background batches `5` -> `2+3` -> foreground chair, `11/11` first-attempt completion, `0` worker tool uses with omitted `tools`, headless `--yolo` requirement, and honest disclosure that per-worker model IDs and mechanical parent-history proof are not exposed in `agent_output`).
- **Version & release sync (`v0.9.0`):** Updated `SKILL.md`, all 15 role files (`portable-llm-council-version: 0.9.0`), pinned `install.md` links, runtime notes, site templates, `sitemap.xml`, and deterministic `portable-llm-council-bundle.zip` + `SHA256SUMS`.

## 0.8.0 — 2026-12-01

Adds a live end-to-end Codex `0.172.0` (`gpt-6.2-sol`, `high` reasoning) single-prompt baseline + 11-worker council run on the exact same Solo Consultant Retainer prompt, upgrading **Codex** to **Published end-to-end run** (4 of 5 supported harnesses = 80%):

- **2×2 comparison in `examples/consultant-retainer/` and `/sample/retainer/`:** Publishes the verbatim Codex `0.172.0` single-prompt baseline (`108.5 s`), full `v0.7.0` council HTML report (`codex/council-report-20261130T234504Z.html`), and transcript (`20.80 min`) alongside OpenCode `2.4.3` (`deepseek-v4.1-flash-1017-fast`, `55.2 s` vs. `7.17 min`). Shows both how model choice changes the verdict (`$5,000` structure-first + 60–90 day trial vs. `$5,500` counter or `24–25 hr` fallback) and four concrete blind spots blind peer review caught that even Codex's strong single prompt missed (fallback break-even hurdle rate of `$38.46–$46.15/hr`, 10-month termination cliff, transition/renewal timing, and protecting `$4,500` before countering).
- **Codex upgraded to Published end-to-end run (`llm-council/references/codex.md`):** Documents verified `codex-cli 0.172.0` behavior (`fork_turns: "none"`, 4 concurrent threads total = coordinator + 3 workers with automatic slot reclamation, `0` tool calls across all 11 workers, and honest disclosure that ambient instructions and deferred MCP namespaces remain advertised in worker config).
- **Realistic runtime guidance & version sync (`v0.8.0`):** Updated runtime notes across `README.md`, `AGENTS.md`, `docs/when-to-use.md`, and the site (5–8 min on fast/5-worker setups; up to about 20 min with high reasoning under 3-worker batching), bumped `SKILL.md` and all 15 role files to `0.8.0`, and updated pinned `install.md` links and deterministic bundle outputs.

## 0.7.0 — 2026-12-01

- **Pause Cursor and Grok Build while Grok Build 2.0 settles (`5` supported harnesses / `15` role files):** Following Cursor's renaming to Grok Build on November 30, 2026, Grok Build currently splits sub-agents across Agents Window (`.cursor/agents/`, inheriting all parent tools/MCP) and Terminal UI (`.grok/agents/`, migrating from `1.x` to `2.0` with an undocumented subagent frontmatter schema and newly added agent-to-agent messaging). Removed `cursor-llm-council/`, `grok-llm-council/`, `llm-council/references/cursor.md`, and `llm-council/references/grok-build.md`, and added a transparent pause note on `/get-started/`, `README.md`, `install.md`, and `docs/project-installation.md`.
- **Stronger 5-harness matrix:** All five remaining harnesses (**Claude Code**, **Droid**, **OpenCode 2.x**, **Command Code**, and **Codex**) disable file-read and shell tools in their worker role definitions, with three of five (60%) backed by published end-to-end runs.
- **Version & release sync (`v0.7.0`):** Updated `SKILL.md`, all 15 remaining role files (`portable-llm-council-version: 0.7.0`), `scripts/package-release.py`, pinned `install.md` prompt, and deterministic `portable-llm-council-bundle.zip` + `SHA256SUMS`.

## 0.6.0 — 2026-12-01

Wave 2 release adding a raw-prompt open-weight worked example with a fair same-model single-prompt baseline on OpenCode `v2.4.3`:

- **New worked example (`examples/consultant-retainer/`, `/sample/retainer/`):** Runs the exact same messy 3-sentence consultant retainer question through a fair 55-second single-prompt baseline and a full 7.2-minute `v0.5.0` 11-worker council on **OpenCode `v2.4.3`** (`isoquant/deepseek-v4.1-flash-1017-fast`). Publishes exact OpenCode `session_v2` timing/token telemetry, an honest side-by-side comparison of what the baseline already got right vs. the four concrete catches blind review added, and transparent disclosure of three minor transcript blemishes.
- **OpenCode 2.x upgraded to Published end-to-end run:** Three of seven supported harnesses now have published end-to-end runs (Claude Code, Droid, OpenCode 2.x). Documented `opencode debug agents` as observed in `v2.4.3` alongside `opencode debug paths` in `llm-council/references/opencode.md`.
- **Version & release sync (`v0.6.0`):** Updated `SKILL.md`, all 21 role files, pinned `install.md` prompt, and deterministic `portable-llm-council-bundle.zip` + `SHA256SUMS`.

## 0.5.0 — 2026-11-30

Comprehensive Wave 1 response to an independent cold-eyes external audit:

- **Honest isolation & verification status:** Replace overstated "enforced worker isolation" / "cannot peek at files" claims across the site, `README.md`, and `install.md` with per-harness isolation grades (including disclosing Cursor's full parent-tool/MCP inheritance in `cursor.md`, Codex `mcp_servers` inheritance, Grok Build `Read`, Droid `TodoWrite`/`Skill`/`AGENTS.md`, OpenCode project instructions, and Claude Code ambient environment context). Distinguish clearly between harnesses with published end-to-end runs (Claude Code, Droid) and harnesses schema-checked against live vendor docs (OpenCode 2.x, Command Code, Codex, Cursor, Grok Build).
- **Methodological upgrades (`SKILL.md`, `references/subagents.md`):** Reword reviewer question 2 so reviewers test both the weakest assumption and the most consequential unconventional claim rather than systematically penalizing divergent lenses; relabel each reviewer's rotated packet `A-E` in its own reading order ("balances reading position", not "cancels position bias"); give the chair anonymized answers (`Response 1-5`) and reviews before the coordinator reveals lens labels; add counterparty response and least-reversible commitment prompts to the shared advisor template; add packet integrity hash guidance and accurately attribute math checking and artifact saving to the coordinator.
- **ClearFold audit corrections (`/sample/`, `publication-review.md`):** Surface two independently verified misses across both historical runs and the original audit note without altering historical transcripts: (1) Option B + prospects is feasible via the hotel-permitted peak partner (`$13,525` for B + 1 prospect, `$16,380` for B + 2 prospects, staying above `$19,200` cash), and (2) the weeks 14–26 Option A ceiling threshold is `6,000 lb`, not `6,500 lb`. Render all 11 Factory Droid returned answers inline on `/sample/` alongside Claude Code's, add a back-to-site strip and mobile table scroll wrapper on rendered report copies, and credit Maya's brief constraint honestly (noting no single-prompt control is published yet).
- **Installer security, version matching & UX polish:** Pin the copy-paste install prompt to release tag `v0.5.0` and display the exact `portable-llm-council-bundle.zip` SHA-256 on `/get-started/`; drop the unused standalone `llm-council.zip` archive; add `metadata.version: "0.5.0"` to `SKILL.md` and `portable-llm-council-version: 0.5.0` markers to all 21 role files (enforced by `scripts/package-release.py`); switch manual shell commands from `cp -n` to `cp -i` with individual per-harness copy buttons and a Windows note; state realistic runtime/token costs (about 5–8 minutes, roughly 150k+ tokens); move the homepage CTA above the fold; unify top navigation; increase copy button touch height; generate `robots.txt` and `sitemap.xml`; and update stale docs (`opencode debug paths`, `examples/workshop-or-course/README.md`).

## 0.4.6 — 2026-11-29

- Refine the "Why portable?" copy in the homepage hero, `README.md`, and `AGENTS.md` so all seven harnesses are listed together rather than split into two buckets, making clear that model comparison works both by switching models inside multi-model harnesses (like OpenCode 2.x, Command Code, Droid, and Cursor) and by running across multiple subscriptions.

## 0.4.5 — 2026-11-29

- Explain **why "portable"** directly in the homepage hero and `README.md` (and document both goals in `AGENTS.md`): low-cost plans on **OpenCode 2.x** and **Command Code** unlock capable open-source and open-weight models so readers everywhere (including in emerging markets) are not priced out, while multi-subscription users can run the exact same council across different apps and models to see how model choice changes the verdict.

## 0.4.4 — 2026-11-29

- Replace terse security jargon ("fails closed") with plain English across the guide, `README.md`, `install.md`, `docs/project-installation.md`, `llm-council/SKILL.md`, `llm-council/references/subagents.md`, `llm-council/references/commandcode.md`, and `AGENTS.md`, keeping the exact stop-and-report behavior when any role file is missing.

## 0.4.3 — 2026-11-29

- State the minimum harness requirement explicitly across the skill, adapters, `install.md`, `README.md`, `AGENTS.md`, and the website: a full isolated blind-review council requires a supported sub-agent harness with both `llm-council` and its three isolated role files installed.
- Remove the opt-in single-chat stress-test fallback and Claude Web/Cowork ZIP upload path so unsupported single-chat surfaces stop cleanly instead of faking or approximating a council.
- Highlight **OpenCode 2.x** and **Command Code** alongside the other supported harnesses so users worldwide (including in emerging markets) can run the real isolated council on the best open-source or open-weight models they can afford.

## 0.4.2 — 2026-11-29

- Enforce fail-closed sub-agent isolation across all seven supported harnesses (`claude-code.md`, `codex.md`, `cursor.md`, `opencode.md`, `grok-build.md`, matching `factory-droid.md` and `commandcode.md`, plus `SKILL.md` and `subagents.md`): if the three isolated council roles are missing or unregistered, stop and report the setup gap rather than silently falling back to an unrestricted generic sub-agent.
- Make unmistakable across the guide, `README.md`, `install.md`, `docs/project-installation.md`, and `AGENTS.md` which seven harnesses currently support the full isolated blind-review council (skill + required native sub-agents), while keeping the optional Claude ZIP upload path transparent as a labeled opt-in single-chat stress test.

## 0.4.1 — 2026-11-29

- Reorder installation around two universal methods (point-and-click ZIP upload and local file access) instead of a closed app list, and clearly separate the open Agent Skills core (`SKILL.md`) from the seven optional bundled native sub-agent packs whose exact directories and schemas are verified.
- Update `install.md` so any Agent Skills app with local file access installs the portable `llm-council` skill cleanly without guessing unverified sub-agent directories for unlisted tools.
- Standardize natural tool names (`OpenCode`, `Command Code`, `Droid`, `Cursor`, `Claude Code`, `Codex`, `Grok Build`) across the site, skill, references, and `AGENTS.md`, keeping surface qualifiers only where behavior or paths actually differ.

## 0.4.0 — 2026-11-29

- Fix Codex custom-agent isolation: replace ignored `sandbox_mode = "read-only"` with documented `[features]` and `[skills]` disable keys in all three Codex TOML definitions and update `references/codex.md`.
- Broaden `llm-council/SKILL.md` frontmatter triggers for everyday phrasing, trim forensic repetition out of the root skill, relax reviewer target length to 150-250 words for arithmetic verification, and add an explicit opt-in labeled 5-lens single-chat stress test fallback when subagent isolation is unavailable.
- Harmonize Factory Droid subagent prompt bodies and refresh adapter docs against live official vendor documentation (Cursor CLI project-only agent scope, Grok Build `run_in_background`, Claude synced skills, OpenCode Desktop, Factory pin fallback).
- Add root `install.md`, root `AGENTS.md`, and deterministic `scripts/package-release.py` shipping `llm-council.zip`, `portable-llm-council-bundle.zip`, and `SHA256SUMS`.
- Overhaul the GitHub Pages site for everyday users: sharper hero and comparison card, consolidated ClearFold section, non-programmer onboarding first, rendered subpages (`when-to-use`, `skill`, `credits`, `license`, verification checks) inside site chrome with parent back-links, rendered Markdown for embedded brief/answers, standardized arrows/accessibility, and clean `minmax(0, 1fr)` responsive CSS.

## 0.3.0 — 2026-11-20

- OpenCode now requires 2.x. Package the V2 council roles and use background child reports to collect each round. Update the shared skill alongside existing role files when upgrading.

## 0.2.7 — 2026-11-20

- Rename the Claude Code adapter reference to avoid instruction-file discovery on case-insensitive volumes. When upgrading an existing skill, remove the previous package-owned `references/claude.md` after backing up any local edits.
- Follow the active Factory task lifecycle and collect each final answer before the next round.
- Connect the Outsider’s observations to the owner’s decision and correct the Get Started link to the ClearFold brief.

## 0.2.6 — 2026-09-29

- Give advisors a 200–400 word target, with up to 500 for consequential detail; retain concise reviews.
- Review different contributions fairly and check factual criticisms and claims of missing coverage.
- Carry decisive conditions into the chair’s opening verdict and qualify unresolved feasibility.
- Strengthen packet assembly checks and bounded recovery for material input defects across all roles.
- Check decision-critical arithmetic, dates, units, and agreement before delivery while preserving original outputs.
- Keep native role definitions and historical website examples unchanged.

## 0.2.5 — 2026-09-28

- Lead with business and technical decisions and use AI-assistant terminology.
- Clarify Codex desktop/CLI/IDE scope and distinguish unverified ChatGPT Work package compatibility.
- Update website sharing imagery and Codex adapter documentation; method and native roles unchanged.

## 0.2.4 — 2026-09-27

- Allow deduplicated dispatch records with explicit capture status while retaining complete worker inputs.
- Preserve reviewer-slot order across retries and allow unexposed worker IDs.
- Clarify historical report links and future phone-width output requirements; improve mobile navigation targets.
- Remove redundant Droid wording, link adapters to dispatch templates, and clarify Claude git-status context.

## 0.2.3 — 2026-09-27

- Add complete dispatch templates, exact packet records, minimal anonymization, and balanced reviewer presentation order.
- Reinforce supplied-input boundaries across all 21 role definitions; request Claude instruction omission and Codex read-only execution, with runtime limits explicit.
- Make adapter notes easier to scan and clarify shared-filesystem exposure.
- Clarify the website introduction, installation journey, navigation, example provenance, and sharing metadata; link the preserved original report unchanged.

## 0.2.2 — 2026-09-12

- Narrow council triggers and clarify when missing context requires a question.
- Recover outstanding results before reporting an incomplete round; preserve both artifacts with an explicit incomplete status when recovery is impossible.
- Reuse current-session capability checks while retaining reviewer-input checks and honest isolation reporting.
- Clarify adapter-specific fallback boundaries and ordinary host approvals without policy bypasses.
- Preserve the five-advisor, five-reviewer, separate-chair method, both output formats, and all native agent definitions.

## 0.2.1 — 2026-09-07

- Add a copyable prompt for installing the skill and relevant agents through your AI assistant.
- Explain backups, file-change approval, discovery checks, and when a new session may be needed.
- Documentation only; council behavior and native agent definitions are unchanged.

## 0.2.0 — 2026-09-07

- Add Claude Code support, including local Code sessions in Claude Desktop, with three native roles and one conditional execution reference: seven adapters and 21 role definitions in total.
- Keep one shared SKILL.md and unchanged council assignments; document fresh non-fork dispatch, text-only workers, model inheritance, and ambient-instruction limits.
- Add personal copy/symlink installation options, project installation paths, and Claude design decisions.
- Keep Claude scope explicit: Claude Code and local Desktop Code sessions; Cowork, ordinary Chat, and cloud deployment are outside this adapter's scope.
- Simplify public documentation around installation, usage, and compatibility; keep development and test records outside the package.
- Clarify current adapter coverage and welcome contributions for future harness support.

## 0.1.0

- Package one shared LLM Council skill with native Codex, Cursor, Command Code, Grok Build, OpenCode, and Factory Droid subagents: three role definitions per harness, 18 total.
- Add conditional execution references for each harness, covering discovery, dispatch, completion, model selection, permissions, and known limitations.
- Provide five advisors, five fresh blind reviewers, one chair, and matching HTML/Markdown artifacts.
- Document personal installation, model and execution requirements, compatibility guidance, and when to invoke the council with example prompts.
- Credit Ole Lehmann's lens-based adaptation and Andrej Karpathy's original council concept.
- Add MIT licensing for the maintainer's contributions, with an explicit upstream-terms limitation.
- Exclude personal backups, historical working documents, and installation state from the release.

Version 0.1.0 did not include a Claude Code adapter.
