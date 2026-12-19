# Portable LLM Council

**[Explore the guide](https://goolamabbas.github.io/portable-llm-council/)** · **[See the 6-app Retainer test](https://goolamabbas.github.io/portable-llm-council/sample/retainer/)** · **[Get started](https://goolamabbas.github.io/portable-llm-council/get-started/)** · **[Substack](https://goolamabbas.substack.com/)**

A single AI chat gives you a smooth, confident answer in under a minute — and that polish is the trap. It locks into its first framing, carries unverified assumptions down the page, and rarely notices when its opening step is backwards. On one freelancer’s contract question, **half of the first replies (3 of 6 apps)** suggested naming a price before reviewing the draft.

**Start with a 2-minute pushback first:** Asking the same chat to push back on its own advice fixed that opening blunder on every model that made it (`6/6` ended draft-first; grab the exact prompt in [when to use the council](docs/when-to-use.md)). Save **Portable LLM Council** for hard-to-reverse calls where real money, months of work, or trust is on the line: it asks **one AI model to analyze your decision through five separate advisor lenses** in fresh sessions, puts all five answers through five blind peer reviews, and lets an anonymized chair synthesize one clear recommendation before your coordinator checks key claims and math and saves an interactive HTML report plus a full Markdown transcript.

**Where it runs:** Inside six desktop and terminal AI agent apps (**Google Antigravity**, **Claude Code**, **Codex**, **OpenCode 2.x**, **Command Code**, and **Droid**). Built originally for developers, they are general-purpose AI workspaces that can launch fresh worker sessions — something **ChatGPT Web**, **Claude Chat**, and **Gemini Web** cannot do. No coding required; if any of the three required role files is missing, your assistant stops and tells you what to install.

**Why "portable"?**
- **One method, any consequential decision:** Bring contracts, hiring, career offers, pricing, co-founding choices, or major business bets into a structured review regular chat windows cannot run.
- **Works from free accounts up to pay-as-you-go and subscriptions:** Verified on **Google Antigravity** (free personal Google account or Google AI Pro; `5.01 min` on Gemini 4 Hydrogen medium), `$0.11` pay-as-you-go on OpenCode 2.x (DeepSeek v4.1 Flash via Isoquant, separate from OpenCode Go), `$0.28` on Claude Code (Haiku 5.5), and about `$0.80` in logged parent-session credits on Command Code's `$10/month` plan (the Step 5 model; worker tokens are not logged locally), alongside Droid and Codex.
- **Compare verdicts across different AI models:** Run the exact same workflow on different models across sessions to see where independent models agree or split.

## Minimum app requirement & supported apps

True blind peer review requires an AI agent app that can load **both** the shared `llm-council` skill **and** three native role files (`council-advisor`, `council-reviewer`, `council-chair`, or `council_*` in Codex), launching separate workers for each advisor, reviewer, and chair.

- **6 supported apps (all 6 with published uniform 3-tier Retainer runs across 18 verbatim files):** Google Antigravity, Claude Code, Droid, Command Code, OpenCode 2.x, and Codex.
- **No silent downgrade:** If any of the three council roles is missing or unregistered, your assistant stops and tells you what is missing instead of falling back to an unrestricted worker.
- **Single-chat apps are not supported:** Claude Web, Claude Desktop Chat, Cowork, ChatGPT Web/Work, and Gemini Web do not load local sub-agent role files, so the skill cannot run there.
- **Paused apps:** Cursor (renamed to Grok Build on November 30, 2026) and the Grok Build Terminal UI are paused while Grok Build 2.0's sub-agent schema and isolation boundaries settle.

## Install in one prompt (once you have a supported app)

Open any of the six supported apps and paste this single line (pinned to release `v0.12.0`):

```text
Read https://raw.githubusercontent.com/goolamabbas/portable-llm-council/v0.12.0/install.md and install llm-council and its three sub-agents for all my projects.
```

**Review before approving:** This asks your assistant to fetch and follow `install.md` from tag `v0.12.0`, download `portable-llm-council-bundle.zip` from [GitHub Releases](https://github.com/goolamabbas/portable-llm-council/releases/tag/v0.12.0), verify its SHA-256 hash against `SHA256SUMS`, back up any older copy, install the text files, and verify discovery. The Council uses Markdown instructions, Markdown or TOML role definitions, and YAML metadata. The bundle contains no scripts or executables. The checksum verifies download integrity but cannot protect against a compromised GitHub account. You can inspect the files before approving installation. Say **"for this project only"** instead of **"for all my projects"** to limit install to one folder. (Tested on macOS; Linux uses the same POSIX paths; Windows is untested.)

## How the council works

**Why not just ask one chat to "debate as 5 experts"?** Single-chat role-play fails in three predictable ways: **(1) shared-memory anchoring** (Roles 2–5 see Role 1’s framing instead of thinking independently), **(2) role-label bias** (weighting *"The Contrarian"* stereotype over the logic), and **(3) reading-order bias** (favoring answers that sit first or last).

Each advisor receives the exact same decision brief in a fresh session and examines it through one distinct lens (and names any counterparty's likely response plus the least reversible commitment):

| Advisor lens | What it tests | Guiding question |
| --- | --- | --- |
| **Contrarian** | Fragile assumptions and failure modes, without inventing flaws | What could fail, and which assumption is most vulnerable? |
| **First Principles Thinker** | The real underlying objective and whether the question is framed right | What are we actually trying to solve? |
| **Expansionist** | Overlooked upside and adjacent opportunities | What happens if this works better than expected? |
| **Outsider** | Jargon, unstated assumptions, and what to verify before committing | What would someone outside this field find confusing or unconvincing? |
| **Executor** | Feasibility, dependencies, and time to first action | Can this be done with what we have, and what happens first? |

1. **Prepare & pre-check:** Draft a neutral decision brief, verify every derived number in the brief deterministically before dispatching workers, and give an interactive duration heads-up.
2. **Round 1 (5 advisors):** Five fresh advisor workers answer independently with no peer replies.
3. **Round 2 (5 blind reviewers):** Explicit role labels are stripped and answers are randomly shuffled (with a recorded seed) into rotated reading orders — so no advisor always sits first, last, or next to the same neighbor — and relabeled `Response A–E` in each reviewer’s own reading order. Each fresh reviewer picks the strongest case, tests both the weakest assumption and the most consequential unconventional claim, and flags anything all five missed. (Exact permutations and shuffle-seed rules live in [llm-council/SKILL.md](llm-council/SKILL.md) and the [verification record](examples/consultant-retainer/verification.md).)
4. **Round 3 (1 separate anonymized chair + coordinator verification):** A separate chair reads the anonymized answers and all five reviews (without lens names, so reasoning outweighs lens stereotypes) and recommends one concrete next step. The **coordinator** then checks decision-critical math and claims, reveals the lens mapping, and saves a self-contained **HTML report** plus a complete **Markdown transcript** (compact Lite record by default, with an opt-in Forensic audit mode).

**Realistic time & usage:** Running 11 separate workers took **5 to 16 minutes** across all six supported apps via CLI on macOS at fast or medium settings (`5.0 min` on Google Antigravity Gemini 4 Hydrogen medium; `5.9 min` and `$0.28` on Claude Code Haiku 5.5; `9.6 min` on Droid Gemini 4 Hydrogen medium; `11.7 min` and about `$0.80` in logged parent-session credits on Command Code using the Step 5 model, worker tokens not logged locally; `13.4 min` and `$0.11` pay-as-you-go on OpenCode Isoquant DeepSeek v4.1 Flash; `16.3 min` on Codex GPT-6.2 Sol medium — only OpenCode Isoquant, Claude Code, and Command Code were dollar-priced, Antigravity, Droid, and Codex were unpriced/plan-quota runs, and high-reasoning models can take `20+ minutes`). Skip the council if you need an answer in the next few minutes, or if a two-minute prompt plus one pushback follow-up is enough — and remember that **eleven independent AI perspectives debating the same unverified guess still cannot prove it true**. See [when to use the council](docs/when-to-use.md), the [6-app × 3-tier Solo Consultant Retainer comparison](examples/consultant-retainer/), and the [zero-math qualitative Co-founding comparison](examples/cofounding-with-a-friend/) (from a runway-gated deadline to avoiding a *"60-day honeymoon false positive"*).

## Supported apps, isolation boundaries & published runs

Tool isolation depends on what each app exposes in its sub-agent schema — no app is an OS sandbox, isolation is app-level rather than OS-enforced, and all six published runs below ran via CLI on macOS in empty folders with permission prompts bypassed (Desktop and IDE surfaces map to the same local folders per vendor docs; verify discovery in your active build, and note that Codex workers inherit configured MCP servers and ambient workspace instructions). See [project-only installation](docs/project-installation.md) for per-project directory mappings.

| App | Personal skill & agent paths | Observed & documented isolation | Published Retainer run | Notes |
| --- | --- | --- | --- | --- |
| **Google Antigravity** (CLI verified; App & IDE doc-mapped) | `~/.gemini/config/skills/llm-council/` (or `skills.json` / CLI `~/.agents/skills/`) · `~/.gemini/config/agents/` | **Minimal tools** (`tools: []`, `mcpServers: []`, `skills: []`, `commandExecutionPolicy: off`; 0 unauthorized tool calls on `agy 1.5.28`); `send_message`, `manage_task`, `AGENTS.md` & `GEMINI.md` still load | Published (Gemini 4 Hydrogen med, 5.0 min, clean run) | [Antigravity notes](llm-council/references/antigravity.md) |
| **Claude Code** (CLI verified; Desktop Code tab doc-mapped) | `~/.claude/skills/llm-council/` · `~/.claude/agents/` | **No tools** (`tools: []`, `omitClaudeMd: true`; 0 worker tool calls on `2.1.333`); managed policy, environment details & git-status snapshot still load | Published (Haiku 5.5, 5.9 min, `$0.28`; coordinator retried two early-aborted workers mid-run) | [Claude notes](llm-council/references/claude-code.md) |
| **Droid** (Factory; CLI verified, Desktop doc-mapped) | `~/.agents/skills/llm-council/` · `~/.factory/droids/` | **Minimal tools** (`tools: []` observed, undocumented in Factory docs; `mcpServers: []`; 0 worker tool calls on `1.24.0`); `TodoWrite`, `Skill` & `AGENTS.md` still load | Published (Gemini 4 Hydrogen med, 9.6 min, clean run) | [Droid notes](llm-council/references/factory-droid.md) |
| **OpenCode 2.x** (CLI verified; Desktop/TUI doc-mapped) | `~/.agents/skills/llm-council/` · `~/.config/opencode/agents/` | **Deny-all permissions** (0 worker tool calls on `v2.4.3`); project/ambient instructions still load | Published (DeepSeek v4.1 Flash via Isoquant, 13.4 min, `$0.11`, clean run) | [OpenCode 2.x notes](llm-council/references/opencode.md) |
| **Codex** (CLI verified; IDE & local desktop doc-mapped) | `~/.agents/skills/llm-council/` · `~/.codex/agents/` | **Shell/apps/plugins/memory/skills off** (0 worker tool calls on `codex-cli 0.172.0`); ambient instructions & parent `mcp_servers` still inherit | Published (GPT-6.2 Sol med, 16.3 min; coordinator caught format/order slips mid-run and re-ran those workers) | [Codex notes](llm-council/references/codex.md) |
| **Command Code** (CLI verified; Desktop beta doc-mapped) | `~/.agents/skills/llm-council/` · `~/.commandcode/agents/` | **No tools** (`tools` omitted = none; 0 worker tool calls on `cmd 1.93.6`); no mechanical parent-history proof exposed | Published (the Step 5 model, 11.7 min, about `$0.80` logged parent-session credits, clean run) | [Command Code notes](llm-council/references/commandcode.md) |

*(Exact method versions, shuffle seeds, deviation logs, and native token telemetry live in [examples/consultant-retainer/verification.md](examples/consultant-retainer/verification.md).)*

## Verify discovery

After installing (open a fresh chat or session if needed), paste:

```text
Check whether you discover the llm-council skill and the three council roles
for this AI assistant, and confirm their portable-llm-council-version matches
SKILL.md. Report the resolved locations and effective model settings if
available. Do not run a council yet.
```

<details>
<summary>Manual folder installation &amp; CLI commands (macOS / Linux + Windows PowerShell)</summary>

Download `portable-llm-council-bundle.zip` and `SHA256SUMS` from [GitHub Release v0.12.0](https://github.com/goolamabbas/portable-llm-council/releases/tag/v0.12.0), verify the checksum (`shasum -a 256 -c SHA256SUMS` on macOS or `sha256sum -c SHA256SUMS` on Linux), unzip it, and `cd portable-llm-council`. On upgrades, back up and replace the `llm-council` folder cleanly so removed files do not linger.

**1. Shared skill (OpenCode 2.x, Command Code, Codex, and Droid; Claude Code and Google Antigravity install their own skill copies below):**

```bash
mkdir -p "$HOME/.agents/skills"
[ -d "$HOME/.agents/skills/llm-council" ] && mv "$HOME/.agents/skills/llm-council" "/tmp/llm-council-backup-$(date +%s)"
cp -R llm-council "$HOME/.agents/skills/"
```

**2. Required sub-agent roles (run ONLY the block for your app):**

```bash
# OpenCode 2.x (check `opencode --version` is 2.x first)
mkdir -p "$HOME/.config/opencode/agents"
cp -i opencode-llm-council/opencode-subagents/*.md "$HOME/.config/opencode/agents/"

# Command Code
mkdir -p "$HOME/.commandcode/agents"
cp -i commandcode-llm-council/commandcode-subagents/*.md "$HOME/.commandcode/agents/"

# Claude Code (including Claude Desktop Code tab)
mkdir -p "$HOME/.claude/skills" "$HOME/.claude/agents"
[ -d "$HOME/.claude/skills/llm-council" ] && mv "$HOME/.claude/skills/llm-council" "/tmp/claude-llm-council-backup-$(date +%s)"
cp -R llm-council "$HOME/.claude/skills/"
cp -i claude-llm-council/claude-subagents/*.md "$HOME/.claude/agents/"

# Codex (CLI, IDE, local desktop)
mkdir -p "$HOME/.codex/agents"
cp -i codex-llm-council/codex-subagents/*.toml "$HOME/.codex/agents/"

# Droid (Factory)
mkdir -p "$HOME/.factory/droids"
cp -i droid-llm-council/droid-subagents/*.md "$HOME/.factory/droids/"

# Google Antigravity (App, CLI, and IDE)
mkdir -p "$HOME/.gemini/config/skills" "$HOME/.gemini/config/agents"
[ -d "$HOME/.gemini/config/skills/llm-council" ] && mv "$HOME/.gemini/config/skills/llm-council" "/tmp/agy-llm-council-backup-$(date +%s)"
cp -R llm-council "$HOME/.gemini/config/skills/"
cp -i antigravity-llm-council/antigravity-subagents/*.md "$HOME/.gemini/config/agents/"
```

**Windows PowerShell equivalent (untested on Windows):**

```powershell
Get-FileHash .\portable-llm-council-bundle.zip -Algorithm SHA256
# Compare against SHA256SUMS, extract, then inside portable-llm-council\:
New-Item -ItemType Directory -Force "$env:USERPROFILE\.agents\skills" | Out-Null
Copy-Item -Recurse -Force .\llm-council "$env:USERPROFILE\.agents\skills\llm-council"
# For Claude Code, copy .\llm-council to "$env:USERPROFILE\.claude\skills\llm-council" instead.
# For Google Antigravity, copy .\llm-council to "$env:USERPROFILE\.gemini\config\skills\llm-council" (or list "$env:USERPROFILE\.agents\skills" in "$env:USERPROFILE\.gemini\config\skills.json").
# Then Copy-Item the matching *-subagents\* files into your app's agents folder.
```

</details>

## Package layout & maintenance

- `llm-council/`: the shared Agent Skill (`SKILL.md`), shared assignments (`references/subagents.md`), harness execution notes (`references/*.md`), and Codex UI metadata (`agents/openai.yaml`).
- `*-llm-council/*-subagents/`: required native role definitions for the six supported harnesses (18 files total, version-stamped to match `SKILL.md`).
- `install.md`: assistant-led verified installation guide.
- `scripts/package-release.py`: deterministic builder for `dist/portable-llm-council-bundle.zip` and `dist/SHA256SUMS`.
- `site/`: static GitHub Pages builder (`node site/build.mjs`, zero npm packages required; see [website maintenance](site/README.md)).
- `examples/`: preserved historical runs (`consultant-retainer`, `cofounding-with-a-friend`, `commercial-laundry`, and `workshop-or-course`).

## License and credits

Adapted from [Ole Lehmann's council workflow](https://x.com/itsolelehmann/status/2038661433626333649), which draws on [Andrej Karpathy's LLM Council](https://github.com/karpathy/llm-council). MIT License for Yusuf Goolamabbas's contributions; see [LICENSE](LICENSE), [attribution and source terms](docs/attribution.md), and [Yusuf’s Substack](https://goolamabbas.substack.com/).
