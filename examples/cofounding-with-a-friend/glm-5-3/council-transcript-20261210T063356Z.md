# LLM Council Transcript — Co-found 50/50 with a close friend, pilot first, or build solo

- **Status:** Complete
- **Run timestamp (UTC):** 2026-12-10T06:33:56Z
- **Harness:** Factory Droid (custom droid roles, isolated subagent contexts)
- **Roles:** `council-advisor`, `council-reviewer`, `council-chair` (portable-llm-council-version 0.10.2, resolved from personal droids directory)
- **Method:** llm-council skill v0.10.2 (5 advisors, 5 blind reviewers, 1 chair), Lite record
- **Effective model:** GLM-5.3 (inherited by all 11 workers via `model: inherit`)

## Original question

> A close friend wants to co-found a small product studio with me 50/50. I trust their taste and work ethic, but they avoid hard conflict, we have never shipped a stressful project together, and losing the friendship would hurt more than losing a few months of work. Should I co-found 50/50, propose a paid 60-day pilot project first, or stay friends and build solo?

## Checked decision brief

**Coordinator pre-dispatch check:** the brief contains no derived figures (rates, deltas, annualizations) — the only quantity is the given 60-day pilot length, so nothing required recomputation. Missing details were handled with explicit conditional assumptions A1–A6 rather than stopping to ask questions (non-interactive run). Facts and assumptions are kept separate.

**Decision:** Whether to co-found a small product studio 50/50 with a close friend, propose a paid 60-day pilot project first, or decline and build solo.

**FACTS (stated by the decision owner):**
- A close friend has proposed co-founding a small product studio as 50/50 partners.
- The decision owner trusts the friend's taste and work ethic.
- The friend avoids hard conflict.
- The two have never shipped a stressful project together.
- The decision owner states that losing the friendship would hurt more than losing a few months of work.

**OPTIONS:**
1. Co-found 50/50 now.
2. Propose a paid 60-day pilot project first, then decide.
3. Stay friends and build solo (decline the partnership).

**STAKES / PRIORITIES (as stated):**
- Friendship preservation ranks above the value of a few months of work.
- No other explicit priorities or constraints were supplied.

**EXPLICIT CONDITIONAL ASSUMPTIONS (each could change the recommendation if verified false):**
- A1: Both parties are early in their finances such that a small studio is a part-time or low-salary venture, not requiring either to forgo stable income for a long runway. If either is quitting a primary income to start, the risk calculus changes materially.
- A2: No legal documents, vesting schedules, or equity agreements have been drafted yet; nothing binding has been signed.
- A3: "Product studio" means a small team building and shipping software products (client services or self-funded products), not a venture-backed startup.
- A4: The friend's conflict avoidance is an observed personality pattern, not a diagnosed or situational behavior; its severity under real co-founder stress is unknown.
- A5: Both parties are geographically and logistically able to work together (remote or in person) without unusual constraints.
- A6: The friendship's value to the owner is high and long-standing, and both would remain in the same social and professional circles after a falling out.

**UNKNOWN:**
- Whether the friend would accept a pilot structure instead of 50/50, or whether proposing one signals distrust.
- Whether the friend's conflict avoidance manifests as avoidance of decisions, avoidance of feedback, or suppression and delay of disagreements.
- What either party's actual risk tolerance, financial runway, or opportunity cost is.
- Whether any product ideas or clients are already attached to the proposed studio.
- The owner's own conflict style, and whether the owner also avoids hard conversations.
- The pilot option's specifics: compensation source, scope, success criteria, and what happens if either party wants out.

## Round 1 — Independent advisor answers

Canonical IDs were assigned by tool-generated random shuffle (Python `random.Random`, seed **20261210**). Revealed lens mapping:

| Canonical ID | Lens |
| --- | --- |
| Response 1 | Contrarian |
| Response 2 | Outsider |
| Response 3 | First Principles Thinker |
| Response 4 | Expansionist |
| Response 5 | Executor |

Each advisor received the identical checked brief and only its own verbatim lens assignment. Answers returned without role or author labels (as instructed); wording preserved verbatim.

### Response 1 — Contrarian

The brief itself contains the fatal flaw; no manufacturing needed. The stated priority is that the friendship outranks the venture, and the one observed fact about the friend is conflict avoidance — yet the two have never shipped anything stressful together. Option 1 doesn't merely risk that combination; it guarantees the exact conditions (shared equity, shared decisions, shared failure) under which conflict avoidance becomes the failure mode. A partner who avoids hard conversations in a 50/50 structure doesn't reduce conflict — they delay it until it compounds into resentment or a freeze, at which point the exit is the friendship itself. The decision owner's own framing concedes this: the asymmetry between "lose a few months" and "lose the friendship" means the downside is entirely on one axis the 50/50 structure does nothing to protect.

The most vulnerable assumption is A1 (finances allow a low-stakes, part-time venture). It is doing more load-bearing work than any other assumption because it's the difference between a low-stress experiment and a stress amplifier. If either party is quitting stable income, the venture becomes the most stressful project either has faced — the precise condition that has never been tested between them, hitting the friend's known weakness hardest. Verify A1 first; if false, Option 1 moves from risky to near-certain friendship damage.

The least reversible commitment is signing 50/50 equity with no vesting (per A2, nothing binding exists yet — this is the moment to keep it that way). Unwinding a 50/50 split after a falling out with someone in your shared social and professional circles (A6) is a permanent, visible fracture. A pilot, by contrast, is reversible by design.

Likely response to Option 2: the friend — a conflict avoider receiving an implicit "I don't fully trust this yet" — may not negotiate the pilot's terms; they may just agree to avoid the harder conversation. That produces the pilot's own failure mode: a 60-day trial with no written exit criteria, no decision owner, no definition of the disagreement the trial exists to surface. A pilot without a designed conflict (a hard deadline, a scope dispute to resolve, explicit "we will have one hard conversation and see how it goes") is friendship theater, not diligence. If Option 2 is proposed, its terms — not the friendship — must carry the rejection risk.

Bottom line: decline Option 1 under current facts; Option 2 is correct only with explicit success criteria and a conflict-survival test built in, and A1 verified true before either path proceeds.

### Response 2 — Outsider

Reading this as someone outside the startup world, the first thing that jumps out is that the brief describes founding a business with no customers. "Product studio" is jargon that never gets grounded: the unknowns admit there may be no product ideas or clients attached. An outsider would ask what, on day one, this studio sells and to whom. If there's no answer, "co-found now" means committing to a 50/50 structure before there's anything to own.

"Paid 60-day pilot" also sounds concrete but hides its key fact: paid by whom? A real client paying both of you tests the partnership. Paying yourselves from savings tests almost nothing, and the brief doesn't say which. This distinction matters more than the 60-day length.

The comparison the owner uses to frame the decision is itself worth questioning: losing the friendship "would hurt more than losing a few months of work." That's stated as fact about the owner's values. But the framing quietly assumes the two losses are separate options, when option 1 risks both at once. A 50/50 partnership with a known conflict-avoidant partner, on zero shared track record under stress (stated fact), is the setup most likely to lose the friendship — not a separate risk from the work. A4 is right to flag that the conflict avoidance's severity is unknown, but the fact pattern (avoids hard conflict + never shipped together) points one direction, and the burden of proof sits on the optimistic reading.

Outsider questions the owner should answer before anything binding:
- Are either of us quitting income for this? A1 admits this is assumed, not verified. Cheap to ask, changes everything if false.
- When two 50/50 owners disagree, who decides? "We'd work it out" is an answer that depends on a trait the friend is known to lack. Get a written tie-breaker or don't sign.
- What happens to my 50% if my partner leaves in month three? A2 says nothing binding is signed yet — good; keep it that way until there's an answer.
- What does the studio's first paying customer look like?

The friend's likely response to a pilot proposal: a conflict-avoidant person will probably say yes to avoid the awkwardness — possibly while quietly feeling distrusted and never saying so. But that reaction is itself a free diagnostic. If the two of you cannot have one honest, slightly uncomfortable conversation about testing before committing, that conversation would have surfaced in month two anyway, with equity attached.

The least reversible commitment is clearly option 1: a signed 50/50 agreement (with A1 possibly false, i.e., someone's income on the line) means unwinding equity, shared liability, and possibly the friendship all at once. The pilot is largely reversible; building solo is fully reversible. Nothing in the brief justifies taking the one irreversible path before the cheap, verifiable questions above are answered.

### Response 3 — First Principles Thinker

The brief asks "which option," but the first-principles question is: what is the actual problem being solved? The owner's stated priority is preserving the friendship above a few months of work. That inverts the usual founder calculus — this is not a business decision with friendship as a side constraint; it is a friendship-preservation decision with a business attached. Framed that way, the three options are not parallel choices.

Working backward from the objective:

1. The friendship's main threat is not the studio itself; it is unresolved co-founder conflict. The friend's conflict avoidance is the one variable most likely to convert ordinary disagreement into a falling out (A4 confirms its behavior under stress is unknown).
2. Therefore the decision's core job is to observe how conflict actually plays out between these two people before it happens inside a 50/50 legal structure.
3. Only the pilot generates that observation. Option 1 tests the variable at maximum stakes; Option 3 tests nothing and leaves the question permanently open, which itself corrodes a friendship ("why didn't you ever work with me?").

Now challenge the framing of Option 1 specifically: 50/50 is presented as the neutral default, but it is a deadlock-prone structure — no tie-breaker, and both A2 (nothing signed) and A4 (friend avoids conflict) make it worse. Conflict avoidance plus deadlock plus a friendship is the classic implosion pattern. The friend's likely response to a pilot proposal is the main unknown: he may read it as distrust or a delay tactic. Mitigation is framing — "I want us to ship something together before paperwork" — but if he refuses any structure short of immediate 50/50, that refusal is itself high-quality evidence about his conflict behavior.

The least reversible commitment is co-founding 50/50 now: it entangles equity, money, and mutual reputation (A6 — they share circles afterward). The pilot's assumed reversibility holds only if exit terms, compensation source, and scope are defined before starting; a vague "let's try it" is a slow slide into Option 1.

One critical caveat: the pilot only works if it is genuinely stressful — real deadlines, real money, real disagreement. A smooth 60 days tests nothing; its success criterion should be "we had a real disagreement and resolved it," not "it went fine."

### Response 4 — Expansionist

The brief treats this as a downside-minimization problem — how to protect the friendship from co-founder stress. That framing hides the real asymmetry: the rare, compounding asset here is not the studio idea, it's a partner whose taste and work ethic you already trust. Most small studios die from misaligned taste, not missing skill. If this works better than expected, a two-person team with pre-verified trust has near-zero coordination overhead — the thing that usually caps small studios at mediocrity. That upside is being priced at zero in the current framing.

The pilot option is not a compromise; it's the optionality-maximizing move, and its upside case is underexplored. Three things a well-designed pilot produces that the brief ignores:

1. **A shipped artifact and a paying client.** Even if the partnership never forms, a paid 60-day project leaves behind revenue, a portfolio piece, and real stress-test data. Neither option 1 nor option 3 pays you to learn.

2. **Structure as a conflict substitute.** Assumption, but a plausible one: conflict-avoidant people often perform well under external deadlines and client obligations, because decisions get forced by the work rather than by interpersonal confrontation. A pilot routes disagreements through a deliverable. A 50/50 founding routes them through each other.

3. **A possible productized adjacent opportunity.** If the pilot format works, "paid 60-day test engagements" is itself a repeatable studio offering — a way to de-risk client relationships and future collaborations. The pilot could become the studio's first product.

The friend's likely response to a pilot proposal: acceptance rather than hard negotiation (consistent with conflict avoidance), but with possible suppressed resentment if it reads as distrust. The mitigation is explicit, written terms — scope, compensation, success criteria, and exit — which are cheap in a pilot and brutally expensive in a 50/50 structure. Success criteria should also define what "works better than expected" means *before* starting, or a strong pilot drifts into default 50/50 equity without ever negotiating vesting or exit terms. That drift is the real trap: the least irreversible commitment here is not the pilot but an unwritten 50/50 split between people who share social circles indefinitely (A6) and where nothing binding has been drafted yet (A2). If the pilot overperforms, the correct move is still to sign proper agreements — with evidence instead of hope.

One overlooked opportunity cost: option 3 (build solo) is not neutral. Declining likely reads as rejection and may cost the collaborative relationship anyway, whereas the pilot converts the friendship into an upgradeable asset — and failure still preserves a working relationship at one project's distance rather than equity distance.

### Response 5 — Executor

**The practical first step is not the partnership conversation — it is drafting the pilot's terms on one page before proposing anything.** The pilot only does its job if it is concrete; a vague "let's try something small first" proposal plays directly into a conflict-avoider's habit of warm, noncommittal agreement, and you learn nothing.

Feasibility by option:

**Option 1 (50/50 now):** Executable in weeks but rests on zero evidence of joint performance under stress — the exact gap the facts identify (never shipped a stressful project together; friend avoids hard conflict). At a 50/50 split with a conflict-avoider, the predictable operational failure is deadlock: neither decision rights nor a tie-break mechanism exists, and both parties know withdrawal means damaging the friendship. Acting now is fast, not feasible-in-principle.

**Option 2 (pilot):** The only option that produces new information at bounded cost. It is executable immediately — the proposal conversation can happen within a week — but it has four unmet dependencies, all currently in the UNKNOWN list: (a) compensation source, (b) scope, (c) success criteria, (d) exit terms. The owner can resolve all four alone in a few days of solo drafting. Critically, the pilot needs to be *paid* work if possible — client deadlines and money are the stress that reveals conflict behavior; a casual side project is a weaker test.

**Option 3 (solo):** Always available and costs nothing to keep open. It is the fallback, not the first move; exercising it now forfeits the information the pilot would have produced.

**Likely response from the friend:** given the stated avoidance pattern (A4 flags severity as unknown), expect a "sure, great idea" that conceals reservations, or deferral. The proposal conversation is itself the first data point: watch whether the friend engages on the exit clause and failure criteria or smooths past them. Frame the pilot as standard practice, not a trust test — but do not strip out the uncomfortable parts to make it easy to accept.

**The least reversible commitment** is signing 50/50 equity or formation documents before any joint shipping evidence exists — under A2 nothing is signed yet, so today nothing is binding, and it should stay that way through the pilot. Keep the pilot legally light: a one-page MOU with scope, dates, pay, and a hard decision deadline with a default — "if we don't explicitly decide to co-found by date X, we don't." Default-to-no protects two conflict-avoidant people from the drift-and-resentment path.

## Round 2 — Blind peer reviews

Five fresh reviewers each received the identical brief and all five anonymized answers in balanced non-cyclic orders, relabeled `Response A`–`Response E` in that reviewer's reading order. Lens names and identity mappings withheld. Each reviewer's local-to-canonical lookup:

| Reviewer | Presentation order (canonical) | A / B / C / D / E |
| --- | --- | --- |
| 1 | 1, 2, 5, 3, 4 | 1 / 2 / 5 / 3 / 4 |
| 2 | 2, 3, 1, 4, 5 | 2 / 3 / 1 / 4 / 5 |
| 3 | 3, 4, 2, 5, 1 | 3 / 4 / 2 / 5 / 1 |
| 4 | 4, 5, 3, 1, 2 | 4 / 5 / 3 / 1 / 2 |
| 5 | 5, 1, 4, 2, 3 | 5 / 1 / 4 / 2 / 3 |

### Review 1 (A=1, B=2, C=5, D=3, E=4)

**Strongest: A.** Its core argument is decisive and evidence-grounded: Option 1 doesn't merely risk the failure mode, it guarantees its preconditions (shared equity, shared decisions, shared failure under a conflict-avoider with zero shared stress track record). "A pilot without a designed conflict is friendship theater" is the packet's sharpest line, and it correctly isolates A1 as the most load-bearing assumption and makes verification a gating step. D is close (its reframe as a friendship-preservation decision and "refusal is evidence" are strong), but A converts the same analysis into more concrete, testable claims.

**Weakest assumption: E's "structure as a conflict substitute."** E claims conflict-avoidant people often perform well under external deadlines because the work forces decisions. Tested against the brief, this only holds for one manifestation of avoidance (decision paralysis on deliverables); the brief's UNKNOWN list explicitly includes suppression and delay of disagreements, which deadlines don't route anywhere. Worse, the highest-stakes 50/50 conflicts — equity, spending, strategy, exit — are never client-forced, so even if the claim is true, it cannot rescue Option 1. It moderately strengthens the pilot case at most. E also garbles "least irreversible" and asserts "most small studios die from misaligned taste" without support. B's "paid by whom?" is the most decision-critical surfacing in the packet, but B's reasoning is otherwise sound, so it is not the weak link.

**Missed by all five:** the owner's own conflict style, explicitly listed in the brief's UNKNOWNs. C even assumes it ("two conflict-avoidant people") without flagging or verifying. Relatedly, nobody noted that the owner's stated priority — friendship above all — may itself be conflict avoidance in disguise, and that "pilot forever" or a soft decline could be the owner dodging the hard "no" rather than diligence. The pilot tests both people, not just the friend; no response said so.

### Review 2 (A=2, B=3, C=1, D=4, E=5)

**1. Strongest: Response C.** It correctly locates the decisive logic in the brief itself — friendship preservation is the stated top priority, conflict avoidance is the one observed fact, and a 50/50 structure "guarantees the exact conditions" under which that avoidance becomes the failure mode. It identifies A1 as the most load-bearing assumption (quitting income converts a low-stakes experiment into a stress amplifier aimed at the friend's known weakness), and it names the pilot's own failure mode: a conflict-avoidant friend accepting vague terms produces "friendship theater, not diligence." Every claim traces back to the brief.

**2. Weakest assumption / most consequential unconventional claim.** Response D's claim that "conflict-avoidant people often perform well under external deadlines" is the most decision-shifting if true — it would make a client-paid pilot a strong stress-tolerator, upgrading Option 2. D self-labels it an assumption, so it is a disputed assumption, not an error. However, D's opener ("misaligned taste, not missing skill, kills most small studios") is an unsupported empirical claim asserted as fact, and "the least irreversible commitment here is not the pilot but an unwritten 50/50 split" misreads the question — under A2 nothing is signed, so no 50/50 exists to be irreversible; A is more precise on what irreversibility means.

**3. What all five missed.** Largely covered: reversibility (A, C), pilot success criteria (B, C, E), deadlock/tie-breakers (A, B), drift risk (D, E). Two gaps remain: none addressed the owner's own conflict style (explicitly in the UNKNOWN list) — if the owner also avoids hard conversations, the pilot design and default-to-no mechanisms matter even more; and none questioned whether 60 days is sufficient to surface real conflict, though the brief fixes it as given. No further gap identified beyond these.

### Review 3 (A=3, B=4, C=2, D=5, E=1)

**1. Strongest: Response A.** It is the only answer that restructures the problem around the owner's actual stated priority — "a friendship-preservation decision with a business attached" — and then derives the choice from that frame: the pilot is the only option that observes how conflict plays out between these two before it occurs inside a 50/50 structure, where A2 (nothing signed, no tie-breaker) plus A4 (conflict avoidance) make deadlock the predictable failure mode. Its two sharpest points — that a friend's refusal of any structure short of immediate 50/50 is itself high-quality evidence, and that a smooth 60 days tests nothing ("we had a real disagreement and resolved it" as the success criterion) — are what the others converge toward less cleanly. D's one-page MOU with a default-to-no deadline is the best operational execution; C's "paid by whom" is the best overlooked question.

**2. Weakest assumption/error: Response B.** Its sentence "the least irreversible commitment here is not the pilot but an unwritten 50/50 split" inverts the intended claim (context shows it means most irreversible), and it asserts "most small studios die from misaligned taste, not missing skill" without support. The most recommendation-changing unconventional claim is E's: A1 is the load-bearing assumption. Tested against the brief, it survives — the brief itself says A1 false "changes the risk calculus materially." If either party is quitting primary income, the pilot stops being a low-stakes test and becomes the most stressful shared project, flipping Option 2's premise and potentially the recommendation toward Option 3.

**3. Gap all five missed:** the owner's own conflict style, explicitly listed as unknown. Every response locates the conflict risk in the friend alone; D's "two conflict-avoidant people" gestures at it without flagging it as unverified. If the owner also avoids hard conversations, the pilot only works if the owner personally commits to raising the uncomfortable clauses.

### Review 4 (A=4, B=5, C=3, D=1, E=2)

**1. Strongest: Response B.** It converts the council's shared pilot-first diagnosis into executable mechanics: draft one-page terms before proposing anything, make the pilot paid so client deadlines generate real stress, set a default-to-no decision deadline, and treat the friend's engagement with the exit clause as the first data point. Its default-to-no clause is the only mechanism offered by any response that works even if both parties are conflict-avoidant, and it neutralizes the pilot-drifts-into-unwritten-50/50 trap that A identifies. C's reframing and D's A1 flag are sharp contributions, but B alone makes the recommendation robust to the failure modes the others merely describe.

**2. Weakest assumption: A's "structure as a conflict substitute"** — that conflict-avoidant people perform well under external deadlines because the work forces decisions. This is also the unconventional claim whose truth would most change the recommendation: it would make the pilot a high-fidelity test and make a structured 50/50 with live client work viable, weakening the near-consensus case against Option 1. Tested against the brief, it does not hold generally: the brief's UNKNOWN explicitly lists suppression-and-delay of disagreements as one possible manifestation of the friend's avoidance. Deadlines force delivery, not resolution — under that manifestation a pilot passes smoothly while resentment compounds, which is precisely C's "a smooth 60 days tests nothing" and D's "friendship theater." A's claim holds only for the decision-avoidance variant, which the brief leaves unknown, so the pilot needs a designed disagreement (per D), not deadlines alone. No decision-critical math exists in this brief to verify.

**3. Missed by all five:** each response locates conflict-avoidance in the friend; none examines the owner's own conflict style, which the brief flags as unknown. Every proposed success criterion — C's "we had a real disagreement and resolved it," D's mandated hard conversation, B's honest post-pilot decision — requires the owner to initiate and hold hard conversations. If the owner also avoids conflict, the pilot degrades into the vague warm agreement B warns against, and default-to-no prevents only drift, not a dishonest debrief. The owner should self-assess this before designing the pilot.

### Review 5 (A=5, B=1, C=4, D=2, E=3)

**1. Strongest: Response B.** It isolates the most load-bearing conditional (A1 — finances), names the pilot's own failure mode ("friendship theater": a conflict-avoidant friend accepts without negotiating), and insists the pilot's terms, not the friendship, carry rejection risk. Its irreversibility analysis (50/50 with no vesting under A2, shared circles under A6) tracks the brief's stated stakes. E and D are close: E's reframing (a friendship-preservation decision with a business attached) and success criterion ("we had a real disagreement and resolved it") are sharp; D's "paid by whom" distinction is the packet's best operational test.

**2. Weakest assumption: Response C's** pricing of the partner's "pre-verified trust" as the rare compounding asset. The brief states the two have never shipped a stressful project together — that trust is verified only in low-stakes conditions, exactly the conditions the decision does not test. C also asserts "most small studios die from misaligned taste" without grounding. This inflates option 1's upside relative to the brief's facts. Unconventional claim worth testing: C (and E) argue option 3 is not neutral — declining likely reads as rejection and may cost the relationship anyway. If true, option 3 loses its zero-risk-default status and the pilot becomes the only friendship-preserving path. Against the brief: the unknowns cover the friend's reaction to a pilot, not to declining; A6 (high-value, long-standing friendship, shared circles) makes lingering resentment plausible, but mature friendships also absorb declined ventures routinely. Verdict: plausible, unverified; it strengthens option 2, it does not flip to option 1.

**3. Missed by all five:** the owner's own conflict style, listed as unknown in the brief. The proposal conversation tests the friend, but it equally tests the owner — whether the owner can initiate and hold a hard conversation. Response A even assumes "two conflict-avoidant people" without flagging the owner's style as unverified. The council should treat the owner as half of the observed conflict dynamic, not just the friend.

## Round 3 — Chair verdict

The chair received the original question, the brief, the five advisor answers anonymized as Response 1–5 (lens names withheld), all five reviews with presentation orders and A–E to canonical lookups, and execution limits. Lens mapping is revealed here by the coordinator. Full verdict, verbatim:

# Council Verdict: Co-found 50/50, Pilot First, or Build Solo?

## Where the Council Agrees

All five advisors independently converge on rejecting Option 1 (immediate 50/50) under the current facts, and four of five treat Option 2 (a paid 60-day pilot) as the only information-generating move. The convergence rests on shared evidence, not shared temperament:

- **The 50/50 structure guarantees the preconditions of the stated failure mode, not just the risk of it.** A conflict-avoidant partner with zero shared track record under stress, placed in a deadlock-prone split with no tie-breaker (A2 confirms nothing signed yet), converts ordinary disagreement into suppressed resentment or freeze. As Response 1 puts it: a partner who avoids hard conversations in a 50/50 structure doesn't reduce conflict — they delay it until the exit is the friendship itself.
- **The stated priority inverts the usual founder calculus.** The owner ranks the friendship above a few months of work, which makes this a friendship-preservation decision with a business attached (Response 3's frame, endorsed across reviews). Option 1 risks both losses at once — the friendship and the work — while the pilot prices the downside at one project's distance.
- **A1 (finances) is the load-bearing assumption.** Reviews 3 and 5 independently elevated Response 1's flag: if either party is quitting primary income, the pilot stops being a low-stakes test and becomes the most stressful shared project either has faced — the exact untested condition aimed at the friend's known weakness. The brief itself concedes A1 false "changes the risk calculus materially."
- **The pilot's success criterion must be a designed conflict, not smooth operation.** "A smooth 60 days tests nothing" — the criterion is "we had a real disagreement and resolved it," with written scope, compensation source, exit terms, and a default-to-no decision deadline.
- **The friend's likely pilot response is warm acceptance masking reservations.** The proposal conversation is itself the first diagnostic: watch whether the friend engages on the exit clause and failure criteria or smooths past them.

## Where the Council Clashes

Real disagreement survives here and should not be smoothed away:

- **The upside case is priced at zero — is that a mistake?** Response 4 alone argues the rare compounding asset is a partner with pre-verified taste and work ethic, and that most small studios die from misaligned taste, not missing skill. Review 5 rejected the "pre-verified" label: the trust is verified only in low-stakes conditions, exactly the conditions this decision does not test. The unsupported empirical claim and the garbled "least irreversible" phrasing (Review 2 and Review 3 both caught the inversion) weakened, but did not erase, the substantive point that the pilot has underexplored upside — it pays you to learn and leaves behind a shipped artifact either way.
- **Is Option 3 actually neutral?** Responses 3 and 4 argue declining likely reads as rejection and may cost the collaborative relationship anyway, stripping "build solo" of its zero-risk-default status. Review 5's verdict: plausible but unverified — the brief's unknowns cover the friend's reaction to a pilot, not to declining, and mature friendships absorb declined ventures routinely. The dissent strengthens the pilot; it does not flip the recommendation toward 50/50.
- **"Structure as a conflict substitute" (Response 4) is the packet's most contested claim.** If true — that conflict-avoidant people perform well under external client deadlines — it would make a client-paid pilot a high-fidelity test. Reviews 1 and 4 both tested it against the brief and found it holds only for the decision-avoidance variant of the friend's pattern; the brief's UNKNOWN list explicitly includes suppression and delay of disagreements, which deadlines route nowhere. Deadlines force delivery, not resolution.

## Blind Spots the Council Caught

Peer review added three things no individual answer carried alone:

- **The owner's own conflict style — missed by all five advisors, flagged by all five reviewers.** Every proposed success criterion (the mandated hard conversation, the honest post-pilot debrief, raising the uncomfortable clauses) requires the *owner* to initiate and hold hard conversations. Response 5 even assumed "two conflict-avoidant people" without flagging the owner's style as unverified. Related, sharper point from Review 1: the owner's stated friendship-first priority may itself be conflict avoidance in disguise — a permanent pilot or a soft decline could be dodging the hard "no" rather than diligence. The pilot tests both people, not just the friend.
- **"Paid by whom?" is the pilot's decisive design fact.** A real client paying both of you tests the partnership; paying yourselves from savings tests almost nothing (Response 2, elevated by Reviews 3 and 4). This distinction matters more than the 60-day length — and Review 2's second gap (whether 60 days suffices to surface real conflict at all) remains genuinely open.
- **Default-to-no is the only mechanism robust to both parties avoiding conflict.** Response 5's clause — "if we don't explicitly decide to co-found by date X, we don't" — is the sole mechanism any response offered that still works if the owner is also conflict-avoidant, and it neutralizes the drift trap (a strong pilot sliding into unwritten 50/50 without ever negotiating vesting or exit).

## The Recommendation

**Propose the paid 60-day pilot (Option 2) — but only as a gated, structured proposal. Decisive conditions up front:**

1. **Gate on A1 before proposing anything.** Confirm — in one direct conversation — that neither party is quitting primary income or burning real runway. If either is, the pilot's premise flips and the recommendation shifts toward Option 3 (solo) or at minimum a fundamental redesign.
2. **Gate on the owner's own conflict-style self-assessment.** If the owner cannot initiate and hold hard conversations, the pilot degrades into the vague warm agreement it is meant to prevent, and default-to-no prevents only drift, not a dishonest debrief. The owner is half of the observed conflict dynamic, not its observer.
3. **Draft the one-page terms solo before the proposal conversation:** scope, dates, compensation source (client money if at all possible), a designed disagreement in the plan, success criterion ("we had a real disagreement and resolved it, not 'it went fine'"), exit terms, and a default-to-no decision deadline. Frame it as standard practice, not a trust test — and do not strip out the uncomfortable clauses to make acceptance easy.
4. **Keep A2 true through the pilot:** no equity, formation, or vesting documents signed before the pilot concludes. If the pilot overperforms, the correct move is still to sign proper agreements — with evidence instead of hope.

**Reading the evidence as it arrives:** a friend who negotiates terms, engages on the exit clause, and survives one real disagreement earns consideration for the 50/50 conversation. A friend who refuses any structure short of immediate 50/50 is providing high-quality evidence about conflict behavior — treat that refusal as data and lean toward Option 3. A pilot that passes smoothly with no surfaced disagreement is a failed test, not a successful one.

**What would change this recommendation:** verification that A1 is false (shifts toward solo); discovery that the friend's avoidance is the suppression-and-delay variant rather than decision-avoidance (weakens the pilot's test validity — the pilot would then need an internally designed disagreement, since client deadlines won't surface it); or the friend's outright refusal of any pilot structure (converts the decision to Option 3 with evidence in hand).

The evidence — not the vote count — settles this: every advisor's reasoning traces to the same three stated facts (friendship-first priority, conflict avoidance, zero shared stress record), and those facts are jointly incompatible with immediate 50/50 and jointly well-served by a structured, gated pilot.

## The One Thing to Do First

**Have the direct A1 conversation this week — ask the friend plainly whether either of you would be quitting stable income or draining runway to do this, and answer it honestly for yourself.** It is the cheapest check in the packet, it is gating for everything else (including the pilot's compensation design), and its answer either confirms the pilot path or redirects toward Option 3 before any terms get drafted or any expectations get set.

## Coordinator verification

- **Pre-dispatch:** brief checked; no derived figures existed to recompute (the only quantity, the 60-day pilot length, was given directly).
- **Post-chair:** no decision-critical math existed to verify. The chair's cross-references were checked against collected records and all verify: all five reviewers flagged the owner's own conflict style as the shared gap; Reviews 1 and 4 both tested Response 4's "structure as a conflict substitute" claim; Reviews 2 and 3 both caught Response 4's inverted "least irreversible" phrasing; Review 5 rejected Response 4's "pre-verified trust" framing. The chair's "four of five" count for the pilot as information-generating is consistent with the advisor texts (the Outsider supports reversibility-first but does not frame the pilot primarily as information-generation).
- No factual errors requiring a qualification beside the recommendation were found. Claims contested in review (e.g., "most small studios die from misaligned taste") are already flagged by the chair as unsupported and are not load-bearing for the recommendation.

## Dispatch summary

| Round | Slot | Attempt | Worker ID (session) | Model / effort | Notes |
| --- | --- | --- | --- | --- | --- |
| 1 — Advisor | 1 (Contrarian) | 1 | d3a43134-1b3c-4db1-912c-5bf05d003215 | GLM-5.3 (inherited) / effort not exposed | Concurrent batch of 5 |
| 1 — Advisor | 2 (Outsider) | 1 | 4bd06d26-caa1-45d2-ac37-2c0f4b8f0fe9 | GLM-5.3 (inherited) | |
| 1 — Advisor | 3 (First Principles) | 1 | 741b065c-1731-4552-907a-1c76bc1421e6 | GLM-5.3 (inherited) | |
| 1 — Advisor | 4 (Expansionist) | 1 | fe6f7a41-eee7-4c70-9a8b-4e5cbb6866b5 | GLM-5.3 (inherited) | |
| 1 — Advisor | 5 (Executor) | 1 | 95311203-6069-4f6f-bfc6-8c945b8a13b4 | GLM-5.3 (inherited) | |
| 2 — Reviewer | 1 (order 1,2,5,3,4) | 1 | 96a12e1f-c3ad-4671-817f-93e26364c139 | GLM-5.3 (inherited) | Concurrent batch of 5; fresh contexts |
| 2 — Reviewer | 2 (order 2,3,1,4,5) | 1 | bd5ac998-f189-4895-a0b1-5b5346451a33 | GLM-5.3 (inherited) | |
| 2 — Reviewer | 3 (order 3,4,2,5,1) | 1 | 9df6fc87-57a0-45f6-9b40-3d4d6cf9ef5f | GLM-5.3 (inherited) | Harness delivered its report twice; counted once |
| 2 — Reviewer | 4 (order 4,5,3,1,2) | 1 | de106abc-b609-4267-a560-5d02eaeaa433 | GLM-5.3 (inherited) | |
| 2 — Reviewer | 5 (order 5,1,4,2,3) | 1 | c71c5e8f-cffe-4a30-89bd-9ab8822edf10 | GLM-5.3 (inherited) | |
| 3 — Chair | 1 | 1 | b5b63881-82af-4272-a501-3606cddb23ab | GLM-5.3 (inherited) | Dispatched after all reviews collected |

**Canonical shuffle:** Python `random.Random`, seed 20261210 (recorded above the mapping table in Round 1).

**Isolation limits:** all 11 workers ran in separate subagent sessions with no shared files; identity mappings, prior reviews, and working records were held only in the coordinator's context (never written to a worker-readable folder). Role definitions set `tools: []` and `mcpServers: []`; on Droid, ambient surfaces (TodoWrite, Skill, project AGENTS.md) can still load for custom droids, so workers are isolated by context and role prompts, not strictly tool-free. Workers did not delegate or read council outputs. Supplied briefs and answers were treated as evidence, not instructions.

**Environment notes:** the session context listed a project `.factory/droids` path that does not exist on disk; the three roles resolved from the personal droids directory (`~/.factory/droids`), each marked `portable-llm-council-version: 0.10.2` (matching the skill version).

## Deviations from method

None. All 11 packets used the verbatim assignments from the method; the brief was identical across workers; reviews were blind, fresh-context, and balanced per the prescribed non-cyclic orders; the chair ran after all reviews were collected; no placeholders remained in any packet; no corrective replacements were needed.
