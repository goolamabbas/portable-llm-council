# Portable LLM Council v0.4.3

States the minimum harness requirement plainly, removes the single-chat fallback completely, and highlights global open-weight model accessibility via OpenCode 2.x and Command Code.

## What changed

- **No single-chat fallback (clean fail-closed stop everywhere):** Removed the opt-in single-chat stress-test fallback and Claude Web/Cowork ZIP upload path from `llm-council/SKILL.md`, `references/claude-code.md`, `references/codex.md`, `install.md`, `README.md`, `AGENTS.md`, and the website. When isolated sub-agent roles are unavailable (including on single-chat web/desktop/Cowork surfaces), the skill stops cleanly and states the minimum harness requirement.
- **Explicit minimum harness requirement & global model access:** Updated the Home page, `/get-started/`, `README.md`, and `install.md` to explain clearly why isolated sub-agent harnesses are required, list the seven supported harnesses, and highlight **OpenCode 2.x** and **Command Code** so users worldwide (including in emerging markets) can run the full isolated blind council on the best open-source or open-weight models they can afford.
- **Refreshed deterministic release ZIPs:** Rebuilt `llm-council.zip`, `portable-llm-council-bundle.zip`, and `SHA256SUMS`. All 21 native sub-agent definitions are unchanged.
