# Portable LLM Council v0.9.1

Site, readability, and forensic honesty patch addressing the Round 2 cold-eyes audit.

## What changed

- **Fixed live rendering & technical bugs:** Fixed the `String.replace` `"$1"` backreference bug that turned `"$10 GOAT"` into `"(0 GOAT)"` on the Command Code HTML report banner; removed `<br>` from Markdown tables and fixed `.table-scroll` CSS so tables scroll cleanly without mid-word breaks; enforced one `<h1>` per page; updated stale 7-adapter wording in `docs/attribution.md` (`/credits/`); and dropped raw saved reports from `sitemap.xml`.
- **Forensic attribution & Command Code qualification (`examples/consultant-retainer/verification.md`):** Published exact baseline/council prompt wrappers, CLI flags, token-accounting caveats, and `$10` GOAT credit estimates; rewrote all three run comparisons with strict source attribution (`advisor / reviewer / chair / coordinator` + `Baseline already had it?`); and relabeled the Command Code run **`Complete with qualification — brief defect, not re-run`**.
- **Pyramid Principle readability & example hierarchy:** Promoted Solo Consultant Retainer to the front-door example (`/sample/retainer/`) with a clean 3-row summary + 3 per-app cards, split forensic telemetry into `/sample/retainer/verification.html`, demoted ClearFold Laundry (`/sample/`) to a secondary limits case study, stated upfront in the hero that the council runs in coding-agent apps (not ChatGPT Web or Claude Chat), and added method versions of each published run to the isolation table.
- **Docs, manual upgrade & version sync (`v0.9.1`):** Fixed `run_in_background` vs. `background` in `llm-council/references/commandcode.md`, fixed manual upgrade commands to cleanly replace `llm-council/`, added an untested Windows PowerShell snippet, added a review-before-approving note on the 1-line install prompt, and bumped `SKILL.md` and all 15 role files to `0.9.1`.

## Assets

- `portable-llm-council-bundle.zip` — shared `llm-council` skill plus required native role packs for all 5 supported apps (`15` role files)
- `SHA256SUMS` — SHA-256 checksum for verification
