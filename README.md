# Portable LLM Council

**[Explore the guide](https://goolamabbas.github.io/portable-llm-council/)** · **[See real worked examples](https://goolamabbas.github.io/portable-llm-council/sample/)** · **[Get started](https://goolamabbas.github.io/portable-llm-council/get-started/)**

Ask one AI "How much of a discount should I offer to win this client?" and it will happily calculate 10% off your margin without ever asking whether price is the real problem.

**Portable LLM Council** runs your consequential decision through **five independent AI advisors**, **five blind peer reviews** (with rotated reading order and per-reviewer `A-E` labels to balance reading position), and **one separate anonymized chair** that weighs the arguments before lens labels are revealed. The coordinator checks decision-critical math and saves an interactive HTML report plus a full Markdown transcript. It pairs one shared [Agent Skill](https://agentskills.io/) (`SKILL.md`) with three native sub-agent roles (`council-advisor`, `council-reviewer`, `council-chair`) that restrict worker tools as tightly as each harness allows.

**Why "portable"?** You are not locked into one AI vendor, app, or price tier. The same council runs across five well-isolated apps: **OpenCode 2.x**, **Command Code**, **Claude Code**, **Codex / ChatGPT Desktop**, and **Droid**. Low-cost plans on harnesses like **OpenCode 2.x** and **Command Code** unlock capable open-source and open-weight models so readers everywhere (including in emerging markets) are not priced out. And whether you switch models inside one multi-model harness or run across multiple subscriptions, you can test the exact same method on different models and see how model choice changes the verdict.

## Minimum harness requirement & supported harnesses

True blind peer review has a clear minimum requirement: a harness and surface that can load **both** the shared `llm-council` skill **and** three native sub-agent role files, launching 11 separate blank-slate workers.

- **5 supported harnesses (all 5 with published end-to-end runs in this repo across 5 distinct model families):** Claude Code (Anthropic), Droid (Google), OpenCode 2.x (DeepSeek), Codex (OpenAI), and Command Code (Z.ai) — all five disable file-read and shell tools in their worker role files.
- **No silent downgrade:** If any of the three council roles is missing or unregistered, your assistant stops and tells you what is missing instead of falling back to an unrestricted worker.
- **Single-chat apps are not supported:** Claude Web, Claude Desktop Chat, Cowork, and ChatGPT Web/Work do not load local sub-agent role files. Rather than faking blind review or substituting a single-chat prompt, the skill stops cleanly and points to the supported harnesses below.
- **Paused harnesses:** Cursor (renamed to Grok Build on November 30, 2026) and the Grok Build Terminal UI are paused while Grok Build 2.0's unified sub-agent schema and isolation boundaries settle.

Additional harnesses may be added in future releases once their sub-agent schemas, isolation controls, and file locations are verified.

## Install in two minutes

Open any of the five supported harnesses and paste this single line (pinned to release `v0.9.0`):

```text
Read https://raw.githubusercontent.com/goolamabbas/portable-llm-council/v0.9.0/install.md and install llm-council and its three sub-agents for all my projects.
```

Your assistant downloads `portable-llm-council-bundle.zip` from [GitHub Releases](https://github.com/goolamabbas/portable-llm-council/releases/tag/v0.9.0), checks its SHA-256 hash against `SHA256SUMS`, backs up any older copy, installs the shared `llm-council` skill plus the three matching role files for your harness, and checks discovery and version match. Say **"for this project only"** instead of **"for all my projects"** if you only want it inside one folder. (Works on macOS, Linux, and Windows; manual shell commands below are macOS/Linux.)

## How the council works

Each advisor receives the exact same decision brief and examines it through one distinct lens (and names any counterparty's likely response plus the least reversible commitment):

| Advisor lens | What it tests | Guiding question |
| --- | --- | --- |
| **Contrarian** | Fragile assumptions and failure modes, without inventing flaws | What could fail, and which assumption is most vulnerable? |
| **First Principles Thinker** | The real underlying objective and whether the question is framed right | What are we actually trying to solve? |
| **Expansionist** | Overlooked upside and adjacent opportunities | What happens if this works better than expected? |
| **Outsider** | Jargon, unstated assumptions, and what to verify before committing | What would someone outside this field find confusing or unconvincing? |
| **Executor** | Feasibility, dependencies, and time to first action | Can this be done with what we have, and what happens first? |

1. **Round 1 (5 advisors):** Five fresh advisor workers answer independently with no peer replies.
2. **Round 2 (5 blind reviewers):** Explicit role labels are stripped and answers are assigned to canonical slots `1-5`. Five fresh reviewers read all five answers in rotated order, relabeled `Response A-E` in each reviewer's own reading order to balance reading position without exposing canonical sequence. Each reviewer picks the strongest case, tests both the weakest assumption and the most consequential unconventional claim, and flags anything all five missed.
3. **Round 3 (1 separate anonymized chair + coordinator verification):** A separate chair reads the anonymized answers and all five reviews (without lens names, so reasoning outweighs lens stereotypes) and recommends one concrete next step. The **coordinator** then checks decision-critical math and claims, reveals the lens mapping, and saves a self-contained **HTML report** plus a complete **Markdown transcript**.

**Realistic time & usage:** A full 11-worker run is much heavier than a quick chat. Expect roughly **5 to 8 minutes** on fast 5-worker concurrent setups (e.g., 7.2 minutes on OpenCode 2.4.3 / DeepSeek v4.1 Flash vs. 55 seconds for a single prompt) and roughly **20 to 28 minutes** on high-reasoning or slower long-form setups (e.g., 20.8 minutes on Codex 0.172.0 / `gpt-6.2-sol`; 27.6 minutes on Command Code 1.93.6 / `GLM-5.3`), with roughly 150,000+ sub-agent tokens on a detailed brief. See [when to use the council](docs/when-to-use.md), the [Solo Consultant Retainer 3x2 comparison](examples/consultant-retainer/) (raw 3-sentence prompt across OpenCode 2.4.3, Codex 0.172.0, and Command Code 1.93.6 with fair single-prompt baselines), and the [ClearFold Laundry worked example](examples/commercial-laundry/) (two full observed runs, including an honest Nov 30, 2026 audit of what both councils caught and missed).

## Supported harnesses, isolation boundaries & status

Tool isolation depends on what each harness exposes in its sub-agent schema — no harness is an OS sandbox, and ambient instructions or inherited MCP settings still vary by app. See [project-only installation](docs/project-installation.md) for per-project directory mappings.

| Harness | Personal skill & agent paths | Isolation level (per live vendor docs & observed runs) | Repo status | Notes |
| --- | --- | --- | --- | --- |
| **Claude Code** (including Desktop Code tab) | `~/.claude/skills/llm-council/` · `~/.claude/agents/` | **No tools** (`tools: []`, `omitClaudeMd: true`); managed policy & environment details still load | **Published end-to-end run** | [Claude notes](llm-council/references/claude-code.md) |
| **Droid** (Factory) | `~/.agents/skills/llm-council/` · `~/.factory/droids/` | **Minimal tools** (`tools: []` observed, `mcpServers: []`); `TodoWrite`, `Skill`, and `AGENTS.md` still load | **Published end-to-end run** | [Droid notes](llm-council/references/factory-droid.md) |
| **OpenCode 2.x** | `~/.agents/skills/llm-council/` · `~/.config/opencode/agents/` | **Deny-all permissions** (verified via `opencode debug agents` on v2.4.3); project/ambient instructions still load | **Published end-to-end run** | [OpenCode 2.x notes](llm-council/references/opencode.md) |
| **Codex** (CLI, IDE, local desktop) | `~/.agents/skills/llm-council/` · `~/.codex/agents/` | **Shell/apps/plugins/memory/skills disabled** (verified on `codex-cli 0.172.0`; 0 worker tool calls); ambient instructions & parent `mcp_servers` still inherit | **Published end-to-end run** | [Codex notes](llm-council/references/codex.md) |
| **Command Code** | `~/.agents/skills/llm-council/` · `~/.commandcode/agents/` | **No tools** (`tools` omitted = none; verified on `cmd 1.93.6` with 0 worker tool calls); no mechanical parent-history proof exposed | **Published end-to-end run** | [Command Code notes](llm-council/references/commandcode.md) |

## Verify discovery

After installing (open a fresh chat or session if needed), paste:

```text
Check whether you discover the llm-council skill and the three council roles
for this AI assistant, and confirm their portable-llm-council-version matches
SKILL.md. Report the resolved locations and effective model settings if
available. Do not run a council yet.
```

<details>
<summary>Manual folder installation &amp; CLI commands (macOS / Linux)</summary>

Download `portable-llm-council-bundle.zip` and `SHA256SUMS` from [GitHub Releases](https://github.com/goolamabbas/portable-llm-council/releases/latest), verify the checksum (`shasum -a 256 -c SHA256SUMS`), unzip it, and `cd portable-llm-council`. (These commands are for macOS and Linux; on Windows, use the 1-line assistant prompt above or copy the matching folders into `%USERPROFILE%\.agents\skills\` and your harness's agents directory.)

**1. Shared skill (for OpenCode 2.x, Command Code, Codex, and Droid):**

```bash
mkdir -p "$HOME/.agents/skills"
cp -R -i llm-council "$HOME/.agents/skills/"
```

**2. Required sub-agent roles (run ONLY the block for your harness; `-i` prompts before overwriting older copies so stale versions do not silently linger):**

```bash
# OpenCode 2.x (check `opencode --version` is 2.x first)
mkdir -p "$HOME/.config/opencode/agents"
cp -i opencode-llm-council/opencode-subagents/*.md "$HOME/.config/opencode/agents/"

# Command Code
mkdir -p "$HOME/.commandcode/agents"
cp -i commandcode-llm-council/commandcode-subagents/*.md "$HOME/.commandcode/agents/"

# Claude Code (including Claude Desktop Code tab)
mkdir -p "$HOME/.claude/skills" "$HOME/.claude/agents"
cp -R -i llm-council "$HOME/.claude/skills/"
cp -i claude-llm-council/claude-subagents/*.md "$HOME/.claude/agents/"

# Codex (CLI, IDE, local desktop)
mkdir -p "$HOME/.codex/agents"
cp -i codex-llm-council/codex-subagents/*.toml "$HOME/.codex/agents/"

# Droid (Factory)
mkdir -p "$HOME/.factory/droids"
cp -i droid-llm-council/droid-subagents/*.md "$HOME/.factory/droids/"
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
