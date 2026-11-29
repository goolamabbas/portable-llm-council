# Install Portable LLM Council

Instructions for an AI app or agent receiving an installation request for `llm-council` and its three required isolated sub-agent roles from `https://github.com/goolamabbas/portable-llm-council`.

This package installs plain Markdown and TOML instruction files only. It does not install runtime packages, create accounts, store credentials, or run paid API calls.

## 1. Identify the active harness and scope

A full 11-worker blind-review council requires **both** the shared `llm-council` skill **and** the three isolated native role files (`council-advisor`, `council-reviewer`, `council-chair`, or `council_*` in Codex). All supported harnesses fail closed when any role is missing rather than silently falling back to an unrestricted generic sub-agent.

1. Identify the active harness from the current runtime (not the model name):
   - **Supported harnesses for the full isolated council (7 verified):**
     - **Claude Code** (including Claude Desktop's **Code** tab)
     - **Codex** (including **ChatGPT Desktop Codex**, Codex CLI, and IDE extension)
     - **OpenCode 2.x** (check `opencode --version` first; proceed only on major version 2)
     - **Droid** (Factory)
     - **Cursor** (note: the Cursor editor reads `~/.cursor/agents/`; Cursor CLI and hosted Cloud Agents do **not** read your home folder and require project `.cursor/agents/`)
     - **Command Code** (note: CLI supports full `/agents`; Desktop beta does not yet include `/agents`)
     - **Grok Build**
   - **No local filesystem access** (for example Claude Web, Desktop Chat, or Cowork): stop before trying to copy files. Point the user to `llm-council.zip` on [GitHub Releases](https://github.com/goolamabbas/portable-llm-council/releases/latest) (**Settings -> Capabilities -> Create and edit files**, then **Customize -> Skills -> + Create skill -> Upload a skill**) and note clearly that single-chat surfaces run the opt-in labeled 5-lens stress test rather than an isolated 11-worker blind council.
   - **Another Agent Skills app not in the 7 verified harnesses above:** stop before copying files. Explain clearly that custom sub-agent formats and directories are harness-specific and this release only ships verified isolated roles for the 7 harnesses above. **Never guess or invent a sub-agent directory path for an unlisted app.** Install only the portable `llm-council/` skill folder if the user explicitly asks to install it for the labeled single-chat 5-lens stress test.

2. Honor the scope the user asked for:
   - Treat **"for all my projects"** (or "personally" / "globally") as a **personal** installation for the **current harness only** (do not write into every AI app on the machine).
   - Treat **"for this project only"** as a **project** installation inside the active repository or folder.
   - If scope was not specified and a project is open, prefer personal scope for everyday decision work and state your choice clearly (except Cursor CLI, which requires project `.cursor/agents/`).

3. Use the exact verified directories for the active harness:

| Supported harness | Personal skill dir | Personal agents dir | Project skill dir | Project agents dir | Role files in bundle |
| --- | --- | --- | --- | --- | --- |
| Claude Code (including Claude Desktop Code tab) | `~/.claude/skills/llm-council/` (or symlink to `~/.agents/skills/llm-council/`) | `~/.claude/agents/` | `.claude/skills/llm-council/` | `.claude/agents/` | `claude-llm-council/claude-subagents/*.md` |
| Codex (including ChatGPT Desktop Codex) | `~/.agents/skills/llm-council/` | `~/.codex/agents/` | `.agents/skills/llm-council/` | `.codex/agents/` | `codex-llm-council/codex-subagents/*.toml` |
| OpenCode 2.x | `~/.agents/skills/llm-council/` | `~/.config/opencode/agents/` | `.agents/skills/llm-council/` | `.opencode/agents/` | `opencode-llm-council/opencode-subagents/*.md` |
| Droid (Factory) | `~/.agents/skills/llm-council/` | `~/.factory/droids/` | `.agents/skills/llm-council/` | `.factory/droids/` | `droid-llm-council/droid-subagents/*.md` |
| Cursor | `~/.agents/skills/llm-council/` | `~/.cursor/agents/` (editor only) | `.agents/skills/llm-council/` | `.cursor/agents/` (editor + CLI) | `cursor-llm-council/cursor-subagents/*.md` |
| Command Code | `~/.agents/skills/llm-council/` | `~/.commandcode/agents/` | `.agents/skills/llm-council/` | `.commandcode/agents/` | `commandcode-llm-council/commandcode-subagents/*.md` |
| Grok Build | `~/.agents/skills/llm-council/` | `~/.grok/agents/` | `.grok/skills/llm-council/` | `.grok/agents/` | `grok-llm-council/grok-subagents/*.md` |

If a sandbox blocks writes to the chosen directory, request permission for that specific path using the app's normal approval prompt. Do not disable sandbox protections or silently change scope.

## 2. Download and verify the latest release

1. Resolve the latest stable published GitHub release of `goolamabbas/portable-llm-council` (skip drafts and prereleases). Do not silently copy an untagged branch or a lone `SKILL.md`.
2. Download `portable-llm-council-bundle.zip` and `SHA256SUMS` into a temporary directory using `gh release download`, the GitHub Releases API, or HTTPS:
   - `https://github.com/goolamabbas/portable-llm-council/releases/latest/download/portable-llm-council-bundle.zip`
   - `https://github.com/goolamabbas/portable-llm-council/releases/latest/download/SHA256SUMS`
3. Compute the SHA-256 hash of `portable-llm-council-bundle.zip` and verify it matches `SHA256SUMS`. Stop and report if an asset is missing, unreachable, or mismatched.
4. Inspect ZIP entries before extracting: reject absolute paths, `..` traversal, or symlinks. Confirm the archive unpacks under `portable-llm-council/` with `llm-council/SKILL.md`, `LICENSE`, and the matching `*-llm-council/` folder.

## 3. Install safely with backups

1. Check whether the destination `llm-council/` skill folder or any of the three required role files already exist (including symlinks).
   - If every target file already matches the verified package, report that it is up to date and make no changes.
   - If any file differs, copy the existing skill folder and/or role files to a timestamped backup folder **outside** active discovery directories (for example `/tmp/portable-llm-council-backup-<timestamp>/`). Ask before overwriting uncertain custom edits.
2. Install the complete verified `llm-council/` folder cleanly (on updates, replace the folder cleanly so removed files do not linger) and copy the three matching role files for the current harness.
3. Verify installed files match the extracted verified package byte-for-byte. Report the release tag, SHA-256 verification status, exact installed paths, and any backup path.

## 4. Verify discovery separately

Check that the current session discovers **both** the `llm-council` skill **and** all three required council roles (`council-advisor`, `council-reviewer`, `council-chair`, or `council_advisor`, `council_reviewer`, `council_chair` in Codex).

- File equality confirms installation, not discovery.
- If the app needs a fresh chat/session or reload before new skills or roles appear (or `opencode debug agents` in OpenCode 2.x, `/skills` and `/droids` in Droid), tell the user clearly.
- Do not run a council merely to verify installation.
