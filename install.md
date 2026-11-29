# Install Portable LLM Council

Instructions for the AI assistant receiving an installation request for `llm-council` and its three matching subagent roles from `https://github.com/goolamabbas/portable-llm-council`.

This package installs plain Markdown and TOML instruction files only. It does not install runtime packages, create accounts, store credentials, or run paid API calls.

## 1. Identify the active AI app and scope

1. Identify which AI application and surface is running this session from the active environment (not the model name):
   - **Claude Code / Claude Desktop (Code tab)**
   - **Codex (ChatGPT Desktop Codex tab, Codex CLI, or IDE extension)**
   - **OpenCode 2.x (OpenCode Desktop or CLI)** — check `opencode --version` first and proceed only on major version 2.
   - **Factory Droid (Factory Desktop or Droid CLI)**
   - **Cursor (Cursor Editor or Cursor CLI)** — note: Cursor CLI and hosted Cloud Agents do **not** read `~/.cursor/agents/`; use project scope (`.cursor/agents/`) for Cursor CLI.
   - **Command Code (CLI or Desktop)**
   - **Grok Build**
   - If the active environment is unclear or has no local subagent support (for example, ordinary Claude Web/Desktop Chat or ChatGPT Chat), **stop before copying files**. Explain plainly that full blind peer review requires an app with separate subagent workers, and point Claude Web/Desktop users to `llm-council.zip` on [GitHub Releases](https://github.com/goolamabbas/portable-llm-council/releases/latest) so they can upload it via **Settings -> Capabilities -> Create and edit files** and **Customize -> Skills -> + Create skill -> Upload a skill**.

2. Honor the scope the user asked for:
   - Treat **"for all my projects"** (or "personally" / "globally") as a **personal** installation for the **current application only** (do not write into every AI app on the machine).
   - Treat **"for this project only"** as a **project** installation inside the active repository/folder.
   - If scope was not specified and a project is open, ask or prefer personal scope for everyday decision work and state your choice clearly (except Cursor CLI, which requires project `.cursor/agents/`).

3. Use only the matching directories for the active application:

| App | Personal skill dir | Personal agents dir | Project skill dir | Project agents dir | Role files in bundle |
| --- | --- | --- | --- | --- | --- |
| Claude Code / Desktop Code | `~/.claude/skills/llm-council/` (or symlink to `~/.agents/skills/llm-council/`) | `~/.claude/agents/` | `.claude/skills/llm-council/` | `.claude/agents/` | `claude-llm-council/claude-subagents/*.md` |
| Codex / ChatGPT Desktop | `~/.agents/skills/llm-council/` | `~/.codex/agents/` | `.agents/skills/llm-council/` | `.codex/agents/` | `codex-llm-council/codex-subagents/*.toml` |
| OpenCode 2.x | `~/.agents/skills/llm-council/` | `~/.config/opencode/agents/` | `.agents/skills/llm-council/` | `.opencode/agents/` | `opencode-llm-council/opencode-subagents/*.md` |
| Factory Droid | `~/.agents/skills/llm-council/` | `~/.factory/droids/` | `.agents/skills/llm-council/` | `.factory/droids/` | `droid-llm-council/droid-subagents/*.md` |
| Cursor | `~/.agents/skills/llm-council/` | `~/.cursor/agents/` (editor only) | `.agents/skills/llm-council/` | `.cursor/agents/` (editor + CLI) | `cursor-llm-council/cursor-subagents/*.md` |
| Command Code | `~/.agents/skills/llm-council/` | `~/.commandcode/agents/` | `.agents/skills/llm-council/` | `.commandcode/agents/` | `commandcode-llm-council/commandcode-subagents/*.md` |
| Grok Build | `~/.agents/skills/llm-council/` | `~/.grok/agents/` | `.grok/skills/llm-council/` | `.grok/agents/` | `grok-llm-council/grok-subagents/*.md` |

If a sandbox blocks writes to the chosen directory, request permission for that specific path using the app's normal approval prompt. Do not disable sandbox protections or silently change scope.

## 2. Download and verify the latest release

1. Resolve the latest stable published GitHub release of `goolamabbas/portable-llm-council` (skip drafts and prereleases). Do not silently copy an untagged branch or a lone `SKILL.md`.
2. Download `portable-llm-council-bundle.zip` and `SHA256SUMS` into a temporary directory using `gh release download`, the GitHub Releases API, or HTTPS:
   - `https://github.com/goolamabbas/portable-llm-council/releases/latest/download/portable-llm-council-bundle.zip`
   - `https://github.com/goolamabbas/portable-llm-council/releases/latest/download/SHA256SUMS`
3. Compute the SHA-256 hash of `portable-llm-council-bundle.zip` and verify it matches the entry in `SHA256SUMS`. Stop and report if an asset is missing, unreachable, or mismatched.
4. Inspect ZIP entries before extracting: reject absolute paths, `..` traversal, or symlinks. Confirm the archive unpacks under `portable-llm-council/` with `llm-council/SKILL.md`, `LICENSE`, and the matching `*-llm-council/` folder.

## 3. Install safely with backups

1. Check whether the destination `llm-council/` skill folder or any of the three council role files already exist (including symlinks).
   - If every file already matches the verified package, report that it is up to date and make no changes.
   - If any file differs, copy the existing skill folder and/or role files to a timestamped backup folder **outside** active discovery directories (for example `/tmp/portable-llm-council-backup-<timestamp>/`). Ask before overwriting uncertain custom edits.
2. Install the complete verified `llm-council/` folder cleanly (on updates, replace the folder cleanly so removed files do not linger, and ensure `LICENSE` is kept or check package parity) and copy only the three matching role files for the current application.
3. Verify installed files match the extracted verified package byte-for-byte. Report the release tag, SHA-256 verification status, exact installed paths, and any backup path.

## 4. Verify discovery separately

Check that the current session discovers the `llm-council` skill and all three council roles (`council-advisor`, `council-reviewer`, `council-chair`, or `council_advisor`, `council_reviewer`, `council_chair` in Codex).

- File equality confirms installation, not discovery.
- If the app needs a fresh chat/session or reload before new skills or roles appear (or `opencode debug agents` in OpenCode 2.x, `/skills` and `/droids` in Factory Droid), tell the user clearly.
- Do not run a council merely to verify installation.
