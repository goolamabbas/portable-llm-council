# Install Portable LLM Council

Instructions for an AI app or agent receiving an installation request for `llm-council` (and, where bundled, its optional native sub-agent role files) from `https://github.com/goolamabbas/portable-llm-council`.

This package installs plain Markdown and TOML instruction files only. It does not install runtime packages, create accounts, store credentials, or run paid API calls.

## 1. Identify the active environment and scope

1. Check whether this session has local filesystem access:
   - If the session has **no local filesystem access** (for example, a web-only chat), **stop before trying to copy files**. Point the user to `llm-council.zip` on [GitHub Releases](https://github.com/goolamabbas/portable-llm-council/releases/latest) so they can upload it via their app's GUI (in Claude Web, Desktop, or Cowork — including Free plans — turn on **Settings -> Capabilities -> Create and edit files**, then open **Customize -> Skills -> + Create skill -> Upload a skill**).

2. Honor the scope the user asked for:
   - Treat **"for all my projects"** (or "personally" / "globally") as a **personal** installation for the **current application only** (do not write into every AI app on the machine).
   - Treat **"for this project only"** as a **project** installation inside the active repository or folder.
   - If scope was not specified and a project is open, ask or prefer personal scope for everyday decision work and state your choice clearly (note: Cursor CLI requires project `.cursor/agents/` for sub-agents).

3. Separate the **portable core skill** from **optional bundled native sub-agent files**:
   - **Portable skill (`llm-council/`):** Follows the open Agent Skills standard (`SKILL.md`). Install it into the current app's documented skill folder (`~/.agents/skills/llm-council/` for personal scope or `.agents/skills/llm-council/` for project scope by default, or the app's native skills folder such as `~/.claude/skills/llm-council/` for Claude Code).
   - **Optional native sub-agent files (`council-advisor`, `council-reviewer`, `council-chair`):** Custom sub-agent file formats and discovery folders are harness-specific. This repository ships verified native role files **only** for the seven harnesses in the table below.
     - If the active environment matches one of those seven harnesses, install both the portable `llm-council/` skill folder and its three matching role files.
     - For **OpenCode**, check `opencode --version` first and install the OpenCode role files only on major version 2.
     - For **Cursor**, personal `~/.cursor/agents/` loads in the Cursor editor; Cursor CLI and hosted Cloud Agents require project `.cursor/agents/`.
     - If the active app is **another Agent Skills app** with local file access (for example Windsurf / Devin Local, VS Code, Gemini CLI, or Goose), install **only** the verified portable `llm-council/` skill folder into that app's documented skills directory. **Do not guess or invent a custom sub-agent directory path for an unlisted app.** Tell the user the portable skill is installed and note whether their app can run full blind review with generic fresh sub-agents or will use the labeled single-chat 5-lens fallback.

| Harness with bundled native roles | Personal skill dir | Personal agents dir | Project skill dir | Project agents dir | Role files in bundle |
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
2. Download the matching archive and `SHA256SUMS` into a temporary directory using `gh release download`, the GitHub Releases API, or HTTPS:
   - For any of the seven harnesses with bundled native roles: `portable-llm-council-bundle.zip` (`https://github.com/goolamabbas/portable-llm-council/releases/latest/download/portable-llm-council-bundle.zip`)
   - For any other Agent Skills app (portable skill only): `llm-council.zip` (`https://github.com/goolamabbas/portable-llm-council/releases/latest/download/llm-council.zip`)
   - Checksums: `https://github.com/goolamabbas/portable-llm-council/releases/latest/download/SHA256SUMS`
3. Compute the SHA-256 hash of the downloaded ZIP and verify it matches `SHA256SUMS`. Stop and report if an asset is missing, unreachable, or mismatched.
4. Inspect ZIP entries before extracting: reject absolute paths, `..` traversal, or symlinks. Confirm the archive contains `llm-council/SKILL.md` and `LICENSE` (and the matching `*-llm-council/` folder when installing from the bundle).

## 3. Install safely with backups

1. Check whether the destination `llm-council/` skill folder or any matching council role files already exist (including symlinks).
   - If every target file already matches the verified package, report that it is up to date and make no changes.
   - If any file differs, copy the existing skill folder and/or role files to a timestamped backup folder **outside** active discovery directories (for example `/tmp/portable-llm-council-backup-<timestamp>/`). Ask before overwriting uncertain custom edits.
2. Install the complete verified `llm-council/` folder cleanly (on updates, replace the folder cleanly so removed files do not linger). If installing for one of the seven bundled harnesses, copy only its three matching role files.
3. Verify installed files match the extracted verified package byte-for-byte. Report the release tag, SHA-256 verification status, exact installed paths, and any backup path.

## 4. Verify discovery separately

Check that the current session discovers the `llm-council` skill (and all three council roles where bundled: `council-advisor`, `council-reviewer`, `council-chair`, or `council_advisor`, `council_reviewer`, `council_chair` in Codex).

- File equality confirms installation, not discovery.
- If the app needs a fresh chat/session or reload before new skills or roles appear (or `opencode debug agents` in OpenCode 2.x, `/skills` and `/droids` in Droid), tell the user clearly.
- Do not run a council merely to verify installation.
