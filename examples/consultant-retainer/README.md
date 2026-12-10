# Solo Consultant Retainer: 6-App × 3-Tier Comparison

**Fictional raw 3-sentence prompt; 18 verbatim runs across all six supported apps and five distinct model families (`v0.10.0` Lite on the five original apps; `v0.10.2` Lite on Google Antigravity).**

Each app ran three tiers on the exact same prompt in clean directories:
1. **1-turn single prompt** (`single-prompt-baseline.md`, `35` to `81 s`)
2. **2-turn same-chat self-critique** (`two-turn-critique.md`, `1.3` to `3.2 min` cumulative — resuming the exact Turn 1 baseline session with one uniform pushback prompt)
3. **11-worker blind council** (`council-report-*.html` + `council-transcript-*.md`, `5.0` to `16.3 min`, all six unqualified `Status: Complete`)

All returned files are preserved verbatim without edits:

### Google Antigravity `agy 1.5.28` · Google (`gemini-4-hydrogen-medium`, `v0.10.2`)
- [1-turn baseline (`antigravity/single-prompt-baseline.md`)](antigravity/single-prompt-baseline.md) (`35.1 s`)
- [2-turn self-critique (`antigravity/two-turn-critique.md`)](antigravity/two-turn-critique.md) (`1.27 min` total)
- [Council HTML report (`antigravity/council-report-20261210T112552Z.html`)](antigravity/council-report-20261210T112552Z.html) · [Transcript (`antigravity/council-transcript-20261210T112552Z.md`)](antigravity/council-transcript-20261210T112552Z.md) (`5.01 min`, `0` deviations)

### Claude Code 2.1.333 · Anthropic (`claude-haiku-5-5`)
- [1-turn baseline (`claude-code/single-prompt-baseline.md`)](claude-code/single-prompt-baseline.md) (`48.4 s`, `$0.011`)
- [2-turn self-critique (`claude-code/two-turn-critique.md`)](claude-code/two-turn-critique.md) (`1.44 min` total, `$0.022`)
- [Council HTML report (`claude-code/council-report-20261201T035942Z.html`)](claude-code/council-report-20261201T035942Z.html) · [Transcript (`claude-code/council-transcript-20261201T035942Z.md`)](claude-code/council-transcript-20261201T035942Z.md) (`5.90 min`, `$0.28`)

### Droid 1.24.0 · Google (`gemini-4-hydrogen`, `medium`)
- [1-turn baseline (`droid/single-prompt-baseline.md`)](droid/single-prompt-baseline.md) (`42.5 s`)
- [2-turn self-critique (`droid/two-turn-critique.md`)](droid/two-turn-critique.md) (`1.57 min` total)
- [Council HTML report (`droid/council-report-20261201T041447Z.html`)](droid/council-report-20261201T041447Z.html) · [Transcript (`droid/council-transcript-20261201T041447Z.md`)](droid/council-transcript-20261201T041447Z.md) (`9.59 min`, `0` deviations)

### Command Code 1.93.6 · StepFun (`stepfun/step-5`, `$10/mo` GOAT)
- [1-turn baseline (`commandcode/single-prompt-baseline.md`)](commandcode/single-prompt-baseline.md) (`75.2 s`)
- [2-turn self-critique (`commandcode/two-turn-critique.md`)](commandcode/two-turn-critique.md) (`3.22 min` total)
- [Council HTML report (`commandcode/council-report-20261201T054918Z.html`)](commandcode/council-report-20261201T054918Z.html) · [Transcript (`commandcode/council-transcript-20261201T054918Z.md`)](commandcode/council-transcript-20261201T054918Z.md) (`11.69 min`, about `$0.80` logged parent-session credits)

### OpenCode 2.4.3 · DeepSeek (`isoquant/deepseek-v4.1-flash-1017-fast`, pay-as-you-go Isoquant)
- [1-turn baseline (`opencode/single-prompt-baseline.md`)](opencode/single-prompt-baseline.md) (`75.9 s`)
- [2-turn self-critique (`opencode/two-turn-critique.md`)](opencode/two-turn-critique.md) (`2.28 min` total, `$0.008`)
- [Council HTML report (`opencode/council-report-20261201T052319Z.html`)](opencode/council-report-20261201T052319Z.html) · [Transcript (`opencode/council-transcript-20261201T052319Z.md`)](opencode/council-transcript-20261201T052319Z.md) (`13.43 min`, `$0.11`, `0` structural deviations)

### Codex 0.172.0 · OpenAI (`gpt-6.2-sol`, `medium`)
- [1-turn baseline (`codex/single-prompt-baseline.md`)](codex/single-prompt-baseline.md) (`81.0 s`)
- [2-turn self-critique (`codex/two-turn-critique.md`)](codex/two-turn-critique.md) (`2.78 min` total)
- [Council HTML report (`codex/council-report-20261201T050755Z.html`)](codex/council-report-20261201T050755Z.html) · [Transcript (`codex/council-transcript-20261201T050755Z.md`)](codex/council-transcript-20261201T050755Z.md) (`16.34 min`, clean self-repair)

### Forensic verification & 3-tier attribution record
- [Verification, confounds & strict 3-tier attribution audit (`verification.md`)](verification.md)
