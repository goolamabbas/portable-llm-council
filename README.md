# Portable LLM Council

**[Explore the guide](https://goolamabbas.github.io/portable-llm-council/)** · **[See a real worked example](https://goolamabbas.github.io/portable-llm-council/sample/)** · **[Get started](https://goolamabbas.github.io/portable-llm-council/get-started/)**

Ask one AI "How much of a discount should I offer to win this client?" and it will happily calculate 10% off your margin without ever asking whether price is the real problem.

**Portable LLM Council** runs your consequential decision through **five independent AI advisors**, **five blind peer reviews** (with rotated reading order to cancel position bias), and **one separate chair** that weighs the arguments and recommends a concrete next step. Built on the open [Agent Skills](https://agentskills.io/) standard (`SKILL.md`), it works with **one AI subscription and one model** across compatible AI apps — from point-and-click ZIP upload to any desktop, TUI, or CLI agent with local file access.

## Install in two minutes

### 1. Point-and-click ZIP upload (GUI apps, including Free plans)

For **Claude** (Web, Desktop, or Cowork — including Free plans) or any GUI app that accepts single-skill ZIP uploads:

1. Download [`llm-council.zip`](https://github.com/goolamabbas/portable-llm-council/releases/latest/download/llm-council.zip) (checksums in [`SHA256SUMS`](https://github.com/goolamabbas/portable-llm-council/releases/latest/download/SHA256SUMS)).
2. In Claude, open **Settings -> Capabilities** and turn on **Create and edit files** (called **Code execution and file creation** on some accounts).
3. Go to **Customize -> Skills -> + Create skill -> Upload a skill** and upload `llm-council.zip`, then toggle **llm-council** on.

Because single-chat surfaces without custom sub-agents cannot run isolated hidden reviewers, the skill never fakes blind review: it explains that honestly and offers an opt-in, clearly labeled **5-lens single-chat stress test** instead. Uploading on claude.ai also syncs the skill into Claude Code (v2.1.273+).

### 2. Any app or agent with local file access (1-line prompt)

Paste this one line into **OpenCode**, **Command Code**, **Claude Code**, **Codex**, **ChatGPT Desktop**, **Cursor**, **Droid**, **Windsurf**, or any other Agent Skills app across desktop, TUI, or CLI:

```text
Read https://raw.githubusercontent.com/goolamabbas/portable-llm-council/main/install.md and install llm-council and its three sub-agents for all my projects.
```

Your assistant downloads the verified release archive from [GitHub Releases](https://github.com/goolamabbas/portable-llm-council/releases/latest), checks its SHA-256 hash against `SHA256SUMS`, backs up any older copy, installs the portable `llm-council` skill (plus the three matching native sub-agent roles when your app is one of the seven harnesses with bundled profiles below), and checks discovery. Say **"for this project only"** instead of **"for all my projects"** if you only want it inside one folder.

## Portable skill vs. optional native sub-agents

- **Portable core skill (`llm-council/`):** Follows the open Agent Skills standard (`SKILL.md` + `references/subagents.md`). Works in any compatible app.
- **Optional bundled native sub-agent roles (7 verified harnesses):** Custom sub-agent file formats and discovery directories are harness-specific, so this repository ships pre-tuned `council-advisor`, `council-reviewer`, and `council-chair` files only for the seven harnesses whose exact schemas and locations we have verified (listed below). Other Agent Skills apps with generic sub-agent delegation can still run the full council directly from `references/subagents.md` without guessing unverified role directories; single-chat surfaces use the opt-in labeled 5-lens fallback.

## How the council works

Each advisor receives the exact same decision brief and examines it through one distinct lens:

| Advisor lens | What it tests | Guiding question |
| --- | --- | --- |
| **Contrarian** | Fragile assumptions and failure modes, without inventing flaws | What could fail, and which assumption is most vulnerable? |
| **First Principles Thinker** | The real underlying objective and whether the question is framed right | What are we actually trying to solve? |
| **Expansionist** | Overlooked upside and adjacent opportunities | What happens if this works better than expected? |
| **Outsider** | Jargon, unstated assumptions, and what to verify before committing | What would someone outside this field find confusing or unconvincing? |
| **Executor** | Feasibility, dependencies, and time to first action | Can this be done with what we have, and what happens first? |

1. **Round 1 (5 advisors):** Five fresh advisor workers answer independently with no peer replies.
2. **Round 2 (5 blind reviewers):** Explicit role labels are stripped and answers are shuffled into Response A-E. Five fresh reviewers read the brief and all five anonymous answers in rotated reading order (`ABCDE`, `BCDEA`, `CDEAB`, `DEABC`, `EABCD`) to cancel position bias, answering which argument is strongest, which has the biggest blind spot, and what all five missed.
3. **Round 3 (1 chair):** A separate chair weighs the named answers and all five reviews (strong reasoning can outweigh a majority vote), verifies decision-critical arithmetic before delivery, and saves a self-contained **HTML report** plus a complete **Markdown transcript**.

See [when to use the council and example prompts](docs/when-to-use.md) and the [ClearFold Laundry worked example](examples/commercial-laundry/) (two full observed runs in Claude Code and Droid).

## Optional native sub-agent profiles (7 verified harnesses)

Install **one shared skill** (`llm-council/`) plus **three optional native role files** (advisor, reviewer, chair) if you use one of the harnesses below. See [project-only installation](docs/project-installation.md) for per-project directory mappings.

| Harness | Personal skill directory | Personal agent directory | Execution notes |
| --- | --- | --- | --- |
| **Claude Code** (including Claude Desktop Code tab) | `~/.claude/skills/llm-council/` (or symlink to `~/.agents/skills/llm-council/`) | `~/.claude/agents/` | [Claude notes](llm-council/references/claude-code.md) |
| **Codex** (including ChatGPT Desktop Codex) | `~/.agents/skills/llm-council/` | `~/.codex/agents/` | [Codex notes](llm-council/references/codex.md) |
| **OpenCode 2.x** | `~/.agents/skills/llm-council/` | `~/.config/opencode/agents/` | [OpenCode 2.x notes](llm-council/references/opencode.md) |
| **Droid** (Factory) | `~/.agents/skills/llm-council/` | `~/.factory/droids/` | [Droid notes](llm-council/references/factory-droid.md) |
| **Cursor** | `~/.agents/skills/llm-council/` | `~/.cursor/agents/` (editor; CLI uses project `.cursor/agents/`) | [Cursor notes](llm-council/references/cursor.md) |
| **Command Code** | `~/.agents/skills/llm-council/` | `~/.commandcode/agents/` | [Command Code notes](llm-council/references/commandcode.md) |
| **Grok Build** | `~/.agents/skills/llm-council/` | `~/.grok/agents/` | [Grok Build notes](llm-council/references/grok-build.md) |

## Verify discovery

After installing (open a fresh chat or session if needed), paste:

```text
Check whether you discover the llm-council skill and the three council roles
for this AI assistant. Report the resolved locations and effective model settings
if available. Do not run a council yet.
```

<details>
<summary>Manual folder installation &amp; CLI commands (macOS / Linux)</summary>

Download `portable-llm-council-bundle.zip` and `SHA256SUMS` from [GitHub Releases](https://github.com/goolamabbas/portable-llm-council/releases/latest), verify the checksum (`shasum -a 256 -c SHA256SUMS`), unzip it, and `cd portable-llm-council`:

**1. Shared portable skill (standard `~/.agents/skills/` location read by Codex, OpenCode, Droid, Cursor, Command Code, Grok Build, Windsurf / Devin Local, and other Agent Skills tools):**

```bash
mkdir -p "$HOME/.agents/skills"
cp -R -n llm-council "$HOME/.agents/skills/"
```

**2. Optional native sub-agents (run only the block for your harness, if listed):**

```bash
# Claude Code (including Claude Desktop Code tab)
mkdir -p "$HOME/.claude/skills" "$HOME/.claude/agents"
cp -R -n llm-council "$HOME/.claude/skills/"
cp -n claude-llm-council/claude-subagents/*.md "$HOME/.claude/agents/"

# Codex (including ChatGPT Desktop Codex)
mkdir -p "$HOME/.codex/agents"
cp -n codex-llm-council/codex-subagents/*.toml "$HOME/.codex/agents/"

# OpenCode 2.x (check `opencode --version` is 2.x first)
mkdir -p "$HOME/.config/opencode/agents"
cp -n opencode-llm-council/opencode-subagents/*.md "$HOME/.config/opencode/agents/"

# Droid (Factory)
mkdir -p "$HOME/.factory/droids"
cp -n droid-llm-council/droid-subagents/*.md "$HOME/.factory/droids/"

# Cursor editor (for Cursor CLI or Cloud Agents, copy into <project>/.cursor/agents/ instead)
mkdir -p "$HOME/.cursor/agents"
cp -n cursor-llm-council/cursor-subagents/*.md "$HOME/.cursor/agents/"

# Command Code
mkdir -p "$HOME/.commandcode/agents"
cp -n commandcode-llm-council/commandcode-subagents/*.md "$HOME/.commandcode/agents/"

# Grok Build
mkdir -p "$HOME/.grok/agents"
cp -n grok-llm-council/grok-subagents/*.md "$HOME/.grok/agents/"
```

`-n` skips existing files so you do not overwrite customizations; back up and replace existing files deliberately when upgrading.

</details>

## Package layout & maintenance

- `llm-council/`: the portable Agent Skill (`SKILL.md`), shared assignments (`references/subagents.md`), optional app execution notes (`references/*.md`), and Codex UI metadata (`agents/openai.yaml`).
- `*-llm-council/*-subagents/`: optional native role definitions for the seven verified harnesses (21 files total).
- `install.md`: assistant-led verified installation guide.
- `scripts/package-release.py`: deterministic builder for `dist/llm-council.zip`, `dist/portable-llm-council-bundle.zip`, and `dist/SHA256SUMS`.
- `site/`: static GitHub Pages builder (`node site/build.mjs`, zero npm packages required; see [website maintenance](site/README.md)).
- `examples/`: preserved historical runs (`commercial-laundry` and `workshop-or-course`).

## License and credits

Adapted from [Ole Lehmann's council workflow](https://x.com/itsolelehmann/status/2038661433626333649), which draws on [Andrej Karpathy's LLM Council](https://github.com/karpathy/llm-council). MIT License for Yusuf Goolamabbas's contributions; see [LICENSE](LICENSE) and [attribution and source terms](docs/attribution.md).
