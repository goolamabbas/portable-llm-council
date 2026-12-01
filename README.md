# Portable LLM Council

**[Explore the guide](https://goolamabbas.github.io/portable-llm-council/)** · **[See the 3-app Retainer test](https://goolamabbas.github.io/portable-llm-council/sample/retainer/)** · **[Get started](https://goolamabbas.github.io/portable-llm-council/get-started/)**

Ask five independent AI advisors instead of one, put all five answers through five blind peer reviews, and let an anonymized chair weigh the debate before your coordinator checks key math and saves an interactive HTML report plus a full Markdown transcript.

**Where it runs:** Inside coding-agent apps (**OpenCode 2.x**, **Command Code**, **Claude Code**, **Codex**, and **Droid**), each restricted as tightly as it allows. **Does not run in ChatGPT Web or Claude Chat** — if any of the three required role files is missing, your assistant stops and tells you what to install.

**Why "portable"?**
- **Catches framing and math blind spots:** Five fresh reviewers challenge assumptions and arithmetic without seeing who wrote each answer.
- **Works on `$10/month` open-weight plans:** Runs on **OpenCode 2.x** and **Command Code** so global readers are not priced out.
- **Compare models on the exact same method:** Switch models inside one app or across all five supported apps to see when model choice changes the verdict.

## Minimum app requirement & supported apps

True blind peer review requires a coding-agent app that can load **both** the shared `llm-council` skill **and** three native role files (`council-advisor`, `council-reviewer`, `council-chair`, or `council_*` in Codex), launching 11 separate workers.

- **5 supported apps (all 5 with published end-to-end runs across 5 distinct model families):** Claude Code (Anthropic), Droid (Google), OpenCode 2.x (DeepSeek), Codex (OpenAI), and Command Code (Z.ai, `v0.10.0` Lite record; self-qualified on baseline framing).
- **No silent downgrade:** If any of the three council roles is missing or unregistered, your assistant stops and tells you what is missing instead of falling back to an unrestricted worker.
- **Single-chat apps are not supported:** Claude Web, Claude Desktop Chat, Cowork, and ChatGPT Web/Work do not load local sub-agent role files, so the skill stops cleanly.
- **Paused apps:** Cursor (renamed to Grok Build on November 30, 2026) and the Grok Build Terminal UI are paused while Grok Build 2.0's sub-agent schema and isolation boundaries settle.

## Install in two minutes

Open any of the five supported apps and paste this single line (pinned to release `v0.10.0`):

```text
Read https://raw.githubusercontent.com/goolamabbas/portable-llm-council/v0.10.0/install.md and install llm-council and its three sub-agents for all my projects.
```

**Review before approving:** This asks your assistant to fetch and follow `install.md` from tag `v0.10.0`, download `portable-llm-council-bundle.zip` from [GitHub Releases](https://github.com/goolamabbas/portable-llm-council/releases/tag/v0.10.0), verify its SHA-256 hash against `SHA256SUMS`, back up any older copy, install the skill and matching role files, and verify discovery. Inspect the file paths and changes your assistant proposes before approving. Say **"for this project only"** instead of **"for all my projects"** to limit install to one folder. (Tested on macOS; Linux uses the same POSIX paths; Windows is untested.)

## How the council works

Each advisor receives the exact same decision brief and examines it through one distinct lens (and names any counterparty's likely response plus the least reversible commitment):

| Advisor lens | What it tests | Guiding question |
| --- | --- | --- |
| **Contrarian** | Fragile assumptions and failure modes, without inventing flaws | What could fail, and which assumption is most vulnerable? |
| **First Principles Thinker** | The real underlying objective and whether the question is framed right | What are we actually trying to solve? |
| **Expansionist** | Overlooked upside and adjacent opportunities | What happens if this works better than expected? |
| **Outsider** | Jargon, unstated assumptions, and what to verify before committing | What would someone outside this field find confusing or unconvincing? |
| **Executor** | Feasibility, dependencies, and time to first action | Can this be done with what we have, and what happens first? |

1. **Prepare & pre-check:** Draft a neutral decision brief, verify every derived number in the brief deterministically before dispatching workers, and give an interactive duration heads-up.
2. **Round 1 (5 advisors):** Five fresh advisor workers answer independently with no peer replies.
3. **Round 2 (5 blind reviewers):** Explicit role labels are stripped and answers are assigned to canonical slots `1-5` via a tool-generated shuffle with a recorded seed. Five fresh reviewers read all five answers in balanced non-cyclic orders (`12534`, `23145`, `34251`, `45312`, `51423`), relabeled `Response A-E` in each reviewer's own reading order to balance reading position and adjacent pairs. Each reviewer picks the strongest case, tests both the weakest assumption and the most consequential unconventional claim, and flags anything all five missed.
4. **Round 3 (1 separate anonymized chair + coordinator verification):** A separate chair reads the anonymized answers and all five reviews (without lens names, so reasoning outweighs lens stereotypes) and recommends one concrete next step. The **coordinator** then checks decision-critical math and claims, reveals the lens mapping, and saves a self-contained **HTML report** plus a complete **Markdown transcript** (Lite record by default with a `Deviations from method` block; Forensic audit mode on request).

**Realistic time & usage:** Running 11 separate workers takes roughly **7 minutes** on fast open-weight setups (OpenCode / DeepSeek v4.1 Flash vs. 55 s baseline) and roughly **20 to 28 minutes** on deep-reasoning setups (Codex / GPT-6.2 Sol; Command Code / GLM-5.3), with heavy cached context (2.3M–3.8M total input tokens including coordinator turns — about `$1.55` of a `$70/month` GLM-5.3 allowance on Command Code's `$10` GOAT plan). Skip it if you need an answer in the next half hour, or if a two-minute prompt plus one *"what did you miss?"* follow-up is enough. See [when to use the council](docs/when-to-use.md), the primary [Solo Consultant Retainer 3x2 comparison](examples/consultant-retainer/), and the secondary [ClearFold Laundry limits case study](examples/commercial-laundry/).

## Supported apps, isolation boundaries & published runs

Tool isolation depends on what each app exposes in its sub-agent schema — no app is an OS sandbox, and ambient instructions or inherited MCP settings still vary. See [project-only installation](docs/project-installation.md) for per-project directory mappings.

| App | Personal skill & agent paths | Observed & documented isolation | Published run & method version | Notes |
| --- | --- | --- | --- | --- |
| **Claude Code** (including Desktop Code tab) | `~/.claude/skills/llm-council/` · `~/.claude/agents/` | **No tools** (`tools: []`, `omitClaudeMd: true`); managed policy, environment details & git-status snapshot still load | Published (**v0.2.6**, pre-v0.5.0) | [Claude notes](llm-council/references/claude-code.md) |
| **Droid** (Factory) | `~/.agents/skills/llm-council/` · `~/.factory/droids/` | **Minimal tools** (`tools: []` observed, undocumented in Factory docs; `mcpServers: []`); `TodoWrite`, `Skill` & `AGENTS.md` still load | Published (**v0.3.x**, pre-v0.5.0) | [Droid notes](llm-council/references/factory-droid.md) |
| **OpenCode 2.x** | `~/.agents/skills/llm-council/` · `~/.config/opencode/agents/` | **Deny-all permissions** (verified via `opencode debug agents` on v2.4.3); project/ambient instructions still load | Published (**v0.5.0**) | [OpenCode 2.x notes](llm-council/references/opencode.md) |
| **Codex** (CLI, IDE, local desktop) | `~/.agents/skills/llm-council/` · `~/.codex/agents/` | **Shell/apps/plugins/memory/skills disabled** (0 worker tool calls on `codex-cli 0.172.0`); ambient instructions & parent `mcp_servers` still inherit | Published (**v0.7.0**) | [Codex notes](llm-council/references/codex.md) |
| **Command Code** | `~/.agents/skills/llm-council/` · `~/.commandcode/agents/` | **No tools** (`tools` omitted = none; 0 worker tool calls on `cmd 1.93.6`); no mechanical parent-history proof exposed | Published, **v0.10.0 Lite** (self-qualified on baseline framing) | [Command Code notes](llm-council/references/commandcode.md) |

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

Download `portable-llm-council-bundle.zip` and `SHA256SUMS` from [GitHub Releases](https://github.com/goolamabbas/portable-llm-council/releases/latest), verify the checksum (`shasum -a 256 -c SHA256SUMS`), unzip it, and `cd portable-llm-council`. On upgrades, back up and replace the `llm-council` folder cleanly so removed files do not linger.

**1. Shared skill (for OpenCode 2.x, Command Code, Codex, and Droid):**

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
```

**Windows PowerShell equivalent (untested on Windows):**

```powershell
Get-FileHash .\portable-llm-council-bundle.zip -Algorithm SHA256
# Compare against SHA256SUMS, extract, then inside portable-llm-council\:
New-Item -ItemType Directory -Force "$env:USERPROFILE\.agents\skills" | Out-Null
Copy-Item -Recurse -Force .\llm-council "$env:USERPROFILE\.agents\skills\llm-council"
# Then Copy-Item the matching *-subagents\* files into your app's agents folder.
```

</details>

## Package layout & maintenance

- `llm-council/`: the shared Agent Skill (`SKILL.md`), shared assignments (`references/subagents.md`), harness execution notes (`references/*.md`), and Codex UI metadata (`agents/openai.yaml`).
- `*-llm-council/*-subagents/`: required native role definitions for the five supported harnesses (15 files total, version-stamped to match `SKILL.md`).
- `install.md`: assistant-led verified installation guide.
- `scripts/package-release.py`: deterministic builder for `dist/portable-llm-council-bundle.zip` and `dist/SHA256SUMS`.
- `site/`: static GitHub Pages builder (`node site/build.mjs`, zero npm packages required; see [website maintenance](site/README.md)).
- `examples/`: preserved historical runs (`commercial-laundry`, `consultant-retainer`, and `workshop-or-course`).

## License and credits

Adapted from [Ole Lehmann's council workflow](https://x.com/itsolelehmann/status/2038661433626333649), which draws on [Andrej Karpathy's LLM Council](https://github.com/karpathy/llm-council). MIT License for Yusuf Goolamabbas's contributions; see [LICENSE](LICENSE) and [attribution and source terms](docs/attribution.md).
