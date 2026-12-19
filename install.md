# Install Portable LLM Council

Instructions for an AI harness receiving an installation request for `llm-council` and its three required sub-agent roles from `https://github.com/goolamabbas/portable-llm-council`.

The Council installs readable text files only. These include Markdown instructions, Markdown or TOML role definitions and YAML metadata. Your app may use commands you permit to install and check files, verify calculations, shuffle answers and save reports. The package adds no software helper or runtime dependency, creates no accounts, stores no credentials and makes no paid API calls during installation.

## 1. Check the minimum harness requirement and scope

Portable LLM Council has a clear minimum requirement: a harness and surface that can load **both** the shared `llm-council` skill **and** the three native sub-agent roles (`council-advisor`, `council-reviewer`, `council-chair`, or `council_*` in Codex). Tool restrictions vary by harness (see each adapter under `llm-council/references/`). If any role is missing or unregistered, stop and report what is missing rather than quietly falling back to an unrestricted generic sub-agent, and do not install on unsupported single-chat surfaces.

1. Identify the active harness from the current runtime (not the model name):
   - **Supported harnesses (6 of 6 with published end-to-end 3-tier Retainer runs):**
     - **Google Antigravity** (Antigravity App, CLI `agy`, and IDE; published end-to-end run on `agy 1.5.28` with `gemini-4-hydrogen-medium`)
     - **Claude Code** (including local **Code** sessions in Claude Desktop; published end-to-end run on `2.1.333`)
     - **Droid** (Factory, desktop and CLI; published end-to-end run on `1.24.0`)
     - **OpenCode 2.x** (check `opencode --version` first; proceed only on major version 2; published end-to-end run on `v2.4.3`)
     - **Codex** (Codex CLI, IDE extension, and local Codex sessions in ChatGPT Desktop; verify local `~/.codex/agents/` discovery in your active build; published end-to-end run on `codex-cli 0.172.0`)
     - **Command Code** (CLI supports full `/agents`; verify Desktop beta support in your build; published end-to-end run on `cmd 1.93.6` with `stepfun/step-5`)
   - **Paused or unsupported surfaces** (including Cursor / Grok Build while Grok Build 2.0's unified sub-agent schema settles, plus single-chat surfaces such as Claude Web, Claude Desktop Chat, Cowork, ChatGPT Web/Work, Gemini Web, or any unlisted app without verified sub-agent locations): **stop before copying files**. Explain plainly that this council currently supports the six sub-agent harnesses above with their three council role files installed, and **never guess or invent a sub-agent directory path for an unlisted app**.

2. Honor the scope the user asked for:
   - Treat **"for all my projects"** (or "personally" / "globally") as a **personal** installation for the **current harness only** (do not write into every AI app on the machine).
   - Treat **"for this project only"** as a **project** installation inside the active repository or folder.
   - If scope was not specified and a project is open, prefer personal scope for everyday decision work and state your choice clearly.

3. Use the exact verified directories for the active harness (on Windows, replace `~` with `%USERPROFILE%` / `$HOME` and avoid symlinks unless Developer Mode is enabled):

| Supported harness | Personal skill dir | Personal agents dir | Project skill dir | Project agents dir | Role files in bundle |
| --- | --- | --- | --- | --- | --- |
| Claude Code (including Claude Desktop Code tab) | `~/.claude/skills/llm-council/` (or symlink to `~/.agents/skills/llm-council/` on macOS/Linux) | `~/.claude/agents/` | `.claude/skills/llm-council/` | `.claude/agents/` | `claude-llm-council/claude-subagents/*.md` |
| Droid (Factory) | `~/.agents/skills/llm-council/` | `~/.factory/droids/` | `.agents/skills/llm-council/` | `.factory/droids/` | `droid-llm-council/droid-subagents/*.md` |
| OpenCode 2.x | `~/.agents/skills/llm-council/` | `~/.config/opencode/agents/` | `.agents/skills/llm-council/` | `.opencode/agents/` | `opencode-llm-council/opencode-subagents/*.md` |
| Command Code | `~/.agents/skills/llm-council/` | `~/.commandcode/agents/` | `.agents/skills/llm-council/` | `.commandcode/agents/` | `commandcode-llm-council/commandcode-subagents/*.md` |
| Codex (CLI, IDE, local desktop) | `~/.agents/skills/llm-council/` | `~/.codex/agents/` | `.agents/skills/llm-council/` | `.codex/agents/` | `codex-llm-council/codex-subagents/*.toml` |
| Google Antigravity (App, CLI, IDE) | `~/.gemini/config/skills/llm-council/` (or list `~/.agents/skills` in `~/.gemini/config/skills.json`, or symlink on macOS/Linux) | `~/.gemini/config/agents/` | `.agents/skills/llm-council/` | `.agents/agents/` | `antigravity-llm-council/antigravity-subagents/*.md` |

If a sandbox blocks writes to the chosen directory, request permission for that specific path using the app's normal approval prompt. Do not disable sandbox protections or silently change scope.

## 2. Download and verify the matching release

1. Download the exact release tag referenced in the user's install prompt (`v0.12.0`). Do not silently copy an untagged branch, `/releases/latest/`, or a lone `SKILL.md`.
2. Download `portable-llm-council-bundle.zip` and `SHA256SUMS` into a temporary directory using `gh release download`, the GitHub Releases API, or HTTPS:
   - `https://github.com/goolamabbas/portable-llm-council/releases/download/v0.12.0/portable-llm-council-bundle.zip`
   - `https://github.com/goolamabbas/portable-llm-council/releases/download/v0.12.0/SHA256SUMS`
3. Compute the SHA-256 hash of `portable-llm-council-bundle.zip` and verify it matches `SHA256SUMS` (and the expected checksum on the Get Started page when supplied). Stop and report if an asset is missing, unreachable, or mismatched. The checksum verifies download integrity. It cannot protect against compromise of the repository hosting the bundle, checksums and Get Started page. You can inspect the plain-text instructions, role definitions, YAML metadata, documentation and license before approving installation.
4. Inspect ZIP entries before extracting: reject absolute paths, `..` traversal, or symlinks. Confirm the archive unpacks under `portable-llm-council/` with `llm-council/SKILL.md`, `LICENSE`, and the matching `*-llm-council/` folder.

## 3. Install safely with backups and version matching

1. Check whether the destination `llm-council/` skill folder or any of the three required role files already exist (including symlinks, and watch for personal vs. project precedence).
   - If every target file already matches the verified package byte-for-byte, report that it is up to date and make no changes.
   - If any file differs (including older role files from an earlier version), copy the existing skill folder and/or role files to a timestamped backup folder **outside** active discovery directories (for example `/tmp/portable-llm-council-backup-<timestamp>/` on macOS/Linux or `$env:TEMP\portable-llm-council-backup-<timestamp>` on Windows). Ask before overwriting uncertain custom edits.
2. Install the complete verified `llm-council/` folder cleanly (on updates, replace the folder cleanly so removed files do not linger) and copy all three matching role files for the current harness so their `portable-llm-council-version` markers match `SKILL.md`.
3. Verify installed files match the extracted verified package byte-for-byte. Report the release tag, SHA-256 verification status, exact installed paths, version marker, and any backup path.

## 4. Verify discovery separately

Check that the current session discovers **both** the `llm-council` skill **and** all three required council roles (`council-advisor`, `council-reviewer`, `council-chair`, or `council_advisor`, `council_reviewer`, `council_chair` in Codex), and that the role files' `portable-llm-council-version` markers match `SKILL.md`.

- File equality confirms installation, not discovery.
- If the app needs a fresh chat/session or reload before new skills or roles appear (use `opencode debug paths` or `opencode debug agents` on OpenCode 2.4+, or `/skills` and `/droids` in Droid), tell the user clearly.
- Do not run a council merely to verify installation.
