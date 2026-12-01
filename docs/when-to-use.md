# When to use the council

Use Portable LLM Council when getting a decision wrong would cost you real time, money, or trust, and testing competing angles could change what you choose. You do not need to be a developer or run a large company. The same structure works for hiring, pricing, signing a major contract, picking a job offer, or deciding a product roadmap.

Skip the council if you need an answer in the next few minutes, or if a two-minute single prompt followed by one "push back on your own advice" follow-up is enough. In our [5-app Retainer test](../sample/retainer/), a **2-turn pushback** (1.4 to 3.2 minutes) fixed the biggest opening-step sequencing mistake on almost every model and surfaced key structural levers (draft-first sequencing, reduced hours, shorter trials, and IP traps). Save the full council for hard-to-reverse choices where you want competing lenses, verified brief math, blind review, and one clear action plan — and remember AI agreement never replaces checking real facts or contracts.

## Try a 2-minute pushback first

Before installing anything or waiting for a full council, paste this exact follow-up (the wording we tested across all five apps) right after any AI chat's first answer:

```text
Before I act on that, push back on your own advice. What assumptions did you
accept without checking, what math or contract traps could flip your
recommendation, and what important option or risk did you miss? Revise your
recommendation and first step if needed.
```

If that follow-up settles your doubts, stop there. If the decision still feels risky, messy, or hard to reverse, run the full council.

## Council, single chat, or small experiment?

A strong council candidate has three traits:

- **Real stakes:** Getting it wrong costs meaningful time, money, runway, or credibility.
- **Genuine tradeoffs:** Two or more plausible paths serve competing goals, or you suspect you might be asking the wrong question.
- **Concrete facts:** You can describe what you want, what limits you cannot cross, and what you actually know versus what you are guessing.

Skip the council when a quick lookup, a direct edit, or a cheap reversible test will settle the question faster. If missing facts are the real bottleneck, gather those facts first: eleven perspectives on the same guess still cannot prove it true.

| Decision or task | Better starting point |
| --- | --- |
| Fix a draft, summarize a document, or explain a setting | One ordinary AI reply |
| Pick between two reversible landing-page headlines | Run a small test |
| Check whether a vendor supports a required feature | Read the docs or test it directly |
| Sign a long-term client contract that strains cash flow or capacity | Full council with your real numbers and floor |
| Choose between hiring full-time, using a contractor, or saying no to work | Full council with budget, workload, and goals |
| Decide between a paid pilot and building the full product first | Full council with customer evidence and runway |
| Choose a risky technical migration with downtime and rollback tradeoffs | Full council after collecting system facts |
| Evaluate a career move or job offer with competing personal priorities | Full council with your constraints and non-negotiables |

If you are unsure whether a choice warrants a full council, ask for a quick scope check first:

```text
Help me decide whether this needs a full council, a single analysis,
or a small experiment. Do not run the council yet.
Decision: ...
Consequences of getting it wrong: ...
What I know and what remains uncertain: ...
```

## How much input is enough?

A few focused paragraphs are plenty. Aim to cover these five pieces instead of trying to write a long memo:

- **The decision and deadline:** What you must choose and by when.
- **Your real objective:** What a good outcome looks like for you.
- **The options on the table:** Including doing nothing if that is realistic.
- **Hard limits:** Time, cash floor, staffing, or commitments you will not break.
- **Facts vs. unknowns:** What you know for sure, and what you are still assuming.

Attach supporting notes when useful, but skip dumping unrelated files. Do not invent numbers to fill a blank; marking a number as unknown helps the council tell you whether you need to check it before deciding.

## Copyable example prompts

Replace these illustrative scenarios with your own facts.

### Small business: hire help or cap weekend bookings?

```text
Use the llm-council skill to evaluate whether I should hire a part-time
assistant for weekends, raise prices, or cap bookings where they are.

Goal: grow net take-home pay while getting at least two weekends off each month.
Facts: We turn away 3 to 4 weekend bookings most months at $450 average revenue
and about $120 in direct supplies per job. Training a part-timer would take
three weekends of my time and cost $28/hour for 12 hours a weekend.
Constraints: I cannot risk quality drops with repeat clients, and cash reserve
must stay above $6,000.
Unknowns: Whether raising weekend prices by 15% would cut demand or just filter
out lower-margin jobs.
Recommend a direction, tell me what would change it, and give one concrete first step.
```

### Startup / product: paid pilot or full product first?

```text
Use the llm-council skill to evaluate whether we should run a paid pilot
or build the full product first.

Goal: find a repeatable customer problem worth paying for within eight weeks.
Team & limits: Two developers, no hiring this quarter.
Evidence: Six prospective customers described the same workflow bottleneck in
interviews, but none has committed to pay yet.
Tradeoff: A pilot requires manual support by hand; building the full product
takes most of the eight weeks. Treat willingness to pay as unknown.
Evaluate the options, challenge our framing, and recommend one first step.
```

### Engineering: incremental migration or clean-slate cutover?

```text
Use the llm-council skill to evaluate an incremental migration versus
replacing our billing service in one cutover.

Goal: cut ongoing maintenance without disrupting customer invoices.
Constraints: Two engineers for six weeks; we cannot miss a monthly billing cycle.
Evidence: The attached notes list dependencies, past incidents, and rollback
steps. The replacement passed a prototype test, but production load behavior
is unverified.
Weigh the tradeoffs from the supplied evidence and name any decisive check
needed before committing.
```

## What to expect (and realistic time & cost)

You get an interactive **HTML report** to scan in your browser and a complete **Markdown transcript** with all five advisor answers, all five blind reviews, the chair's verdict, and any math or factual checks. Sometimes the best output is not picking Option A or B, but spotting a better hybrid or a two-hour check that settles the decision before you spend money.

Across all five supported apps at fast or medium settings, a full council took **6 to 16 minutes** (**20+ minutes** on high-reasoning models). Across the three priced runs, total cost was **$0.11** pay-as-you-go on OpenCode 2.x (DeepSeek v4.1 Flash via Isoquant, separate from OpenCode Go), **$0.28** on Claude Code (Haiku 5.5), and about **$0.80** estimated credit draw on Command Code's `$10/month` plan (against `$20/month` in included Step 5 credits). Droid and Codex were unpriced subscription runs. See the [5-app Retainer verification record](../sample/retainer/verification.html) for exact token counts and timing.
