# Portable LLM Council

**[Explore the guide](https://goolamabbas.github.io/portable-llm-council/)** · **[See a real worked example](https://goolamabbas.github.io/portable-llm-council/sample/)** · **[Get started](https://goolamabbas.github.io/portable-llm-council/get-started/)**

Ask one AI "How much of a discount should I offer to win this client?" and it will happily calculate 10% off your margin without ever asking whether price is the real problem.

**Portable LLM Council** runs your consequential decision through **five independent AI advisors**, **five blind peer reviews** (with rotated reading order to cancel position bias), and **one separate chair** that weighs the arguments and recommends a concrete next step. It pairs one shared [Agent Skill](https://agentskills.io/) (`SKILL.md`) with three isolated native sub-agent roles (`council-advisor`, `council-reviewer`, `council-chair`) so reviewers cannot peek at files, memory, or who wrote each answer.

**Why "portable"?** You are not locked into one AI vendor, app, or price tier. The same council runs across seven apps: **OpenCode 2.x**, **Command Code**, **Claude Code**, **Codex / ChatGPT Desktop**, **Droid**, **Cursor**, and **Grok Build**. Low-cost plans on harnesses like **OpenCode 2.x** and **Command Code** unlock capable open-source and open-weight models so readers everywhere (including in emerging markets) are not priced out. And whether you switch models inside one multi-model harness or run across multiple subscriptions, you can test the exact same method on different models and see how model choice changes the verdict.

## Minimum harness requirement & supported harnesses

True blind peer review has a clear minimum requirement: a harness and surface that can load **both** the shared `llm-council` skill **and** three isolated native sub-agent role files, launching 11 separate blank-slate workers.

- **7 verified harnesses:**
  - **OpenCode 2.x** (desktop, TUI, and CLI) and **Command Code** (CLI; Desktop beta does not yet include `/agents`): low-cost plans unlock capable open-source and open-weight models globally, including for emerging-market users
  - **Claude Code** (including Claude Desktop's **Code** tab)
  - **Codex** (including **ChatGPT Desktop Codex**, Codex CLI, and IDE extension)
  - **Droid** (Factory, desktop and CLI)
  - **Cursor** (editor and CLI)
  - **Grok Build**
- **No silent downgrade:** If any of the three council roles is missing or unregistered, your assistant stops and tells you what is missing instead of falling back to an unrestricted worker.
- **Single-chat apps are not supported:** Claude Web, Claude Desktop Chat, Cowork, ChatGPT Web/Work, and ordinary Grok chat do not load isolated sub-agent role files. Rather than faking blind review or substituting a single-chat prompt, the skill stops cleanly and points to the supported harnesses above.

Additional harnesses may be added in future releases once their sub-agent schemas, isolation controls, and file locations are verified.

## Install in two minutes

Open any of the seven supported harnesses above and paste this single line:

```text
Read https://raw.githubusercontent.com/goolamabbas/portable-llm-council/main/install.md and install llm-council and its three sub-agents for all my projects.
```

Your assistant downloads `portable-llm-council-bundle.zip` from [GitHub Releases](https://github.com/goolamabbas/portable-llm-council/releases/latest), checks its SHA-256 hash against `SHA256SUMS`, backs up any older copy, installs the shared `llm-council` skill plus the three required isolated role files for your harness, and checks discovery. Say **"for this project only"** instead of **"for all my projects"** if you only want it inside one folder.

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

## Supported harness installation paths

Install **both** the shared skill (`llm-council/`) **and** the three required native role files (advisor, reviewer, chair) for your harness. See [project-only installation](docs/project-installation.md) for per-project directory mappings.

| Supported harness | Personal skill directory | Personal agent directory (required) | Execution notes |
| --- | --- | --- | --- |
| **OpenCode 2.x** | `~/.agents/skills/llm-council/` | `~/.config/opencode/agents/` | [OpenCode 2.x notes](llm-council/references/opencode.md) |
| **Command Code** | `~/.agents/skills/llm-council/` | `~/.commandcode/agents/` | [Command Code notes](llm-council/references/commandcode.md) |
| **Claude Code** (including Claude Desktop Code tab) | `~/.claude/skills/llm-council/` (or symlink to `~/.agents/skills/llm-council/`) | `~/.claude/agents/` | [Claude notes](llm-council/references/claude-code.md) |
| **Codex** (including ChatGPT Desktop Codex) | `~/.agents/skills/llm-council/` | `~/.codex/agents/` | [Codex notes](llm-council/references/codex.md) |
| **Droid** (Factory) | `~/.agents/skills/llm-council/` | `~/.factory/droids/` | [Droid notes](llm-council/references/factory-droid.md) |
| **Cursor** | `~/.agents/skills/llm-council/` | `~/.cursor/agents/` (editor; CLI uses project `.cursor/agents/`) | [Cursor notes](llm-council/references/cursor.md) |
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

**1. Shared skill (for OpenCode 2.x, Command Code, Codex, Droid, Cursor, Grok Build):**

```bash
mkdir -p "$HOME/.agents/skills"
cp -R -n llm-council "$HOME/.agents/skills/"
```

**2. Required isolated sub-agent roles (run the block for your harness):**

```bash
# OpenCode 2.x (check `opencode --version` is 2.x first)
mkdir -p "$HOME/.config/opencode/agents"
cp -n opencode-llm-council/opencode-subagents/*.md "$HOME/.config/opencode/agents/"

# Command Code
mkdir -p "$HOME/.commandcode/agents"
cp -n commandcode-llm-council/commandcode-subagents/*.md "$HOME/.commandcode/agents/"

# Claude Code (including Claude Desktop Code tab)
mkdir -p "$HOME/.claude/skills" "$HOME/.claude/agents"
cp -R -n llm-council "$HOME/.claude/skills/"
cp -n claude-llm-council/claude-subagents/*.md "$HOME/.claude/agents/"

# Codex (including ChatGPT Desktop Codex)
mkdir -p "$HOME/.codex/agents"
cp -n codex-llm-council/codex-subagents/*.toml "$HOME/.codex/agents/"

# Droid (Factory)
mkdir -p "$HOME/.factory/droids"
cp -n droid-llm-council/droid-subagents/*.md "$HOME/.factory/droids/"

# Cursor editor (for Cursor CLI or Cloud Agents, copy into <project>/.cursor/agents/ instead)
mkdir -p "$HOME/.cursor/agents"
cp -n cursor-llm-council/cursor-subagents/*.md "$HOME/.cursor/agents/"

# Grok Build
mkdir -p "$HOME/.grok/agents"
cp -n grok-llm-council/grok-subagents/*.md "$HOME/.grok/agents/"
```

`-n` skips existing files so you do not overwrite customizations; back up and replace existing files deliberately when upgrading.

</details>

## Package layout & maintenance

- `llm-council/`: the shared Agent Skill (`SKILL.md`), shared assignments (`references/subagents.md`), harness execution notes (`references/*.md`), and Codex UI metadata (`agents/openai.yaml`).
- `*-llm-council/*-subagents/`: required isolated native role definitions for the seven supported harnesses (21 files total).
- `install.md`: assistant-led verified installation guide.
- `scripts/package-release.py`: deterministic builder for `dist/llm-council.zip`, `dist/portable-llm-council-bundle.zip`, and `dist/SHA256SUMS`.
- `site/`: static GitHub Pages builder (`node site/build.mjs`, zero npm packages required; see [website maintenance](site/README.md)).
- `examples/`: preserved historical runs (`commercial-laundry` and `workshop-or-course`).

## License and credits

Adapted from [Ole Lehmann's council workflow](https://x.com/itsolelehmann/status/2038661433626333649), which draws on [Andrej Karpathy's LLM Council](https://github.com/karpathy/llm-council). MIT License for Yusuf Goolamabbas's contributions; see [LICENSE](LICENSE) and [attribution and source terms](docs/attribution.md).
