# Prompts: Analysis and Improved Versions

The 14 files in this folder are the categorized source prompts of
19 December 2026 — primary material, preserved as given (structure kept,
operational details removed). This README does three things: measures them,
names their weaknesses honestly, and publishes an improved prompt template
that keeps their intent while fixing the weaknesses. Improved ≠ original:
nothing here rewrites history.

## 1. Measured profile of the original prompts

Counted 20 December 2026 (whitespace tokens):

| Prompt | Words | Role |
|---|---:|---|
| 01 Master command (phases 1–21) | 285 | Foundation: fractal evolution |
| 02 Phases 22–29 | 243 | Resilience, security, memory |
| 03 Phase 32 | 281 | Consciousness research |
| 04 Phase 33 | 255 | Advanced selfhood |
| 05 Phases 57–64 | 75 | Self-challenge, identity |
| 06 Phases 65–87 | 128 | Human excellence |
| 07 Master protocol (87 phases) | 56 | Consolidation |
| 08 Final complement | 48 | Operational intelligence |
| 09 Commercial intelligence | 44 | Business module |
| 10 Economic constitution | 51 | Precedence and metrics |
| 11 Supreme mission | 53 | Audit |
| 12 Autonomy benchmark | 57 | Adversarial testing |
| 13 Prospect audit and gates | 50 | Send gates |
| 14 Last mile | 46 | Reconciliation |
| **Total / median / mean** | **1,672 / 56.5 / 119.4** | |

## 2. Weaknesses found in the originals (self-audit)

1. **Unbounded scope verbs.** "Maximise", "continuously", "everything"
   appear without a stopping rule, budget, or priority order. An agent
   obeying literally never finishes; an agent finishing must silently
   disobey. Fix: every objective ships with a budget, a metric, and a
   stop/kill criterion.
2. **No acceptance tests in the prompt itself.** The originals demand
   excellence but rarely state the check that would prove it. The
   regression suite had to be invented downstream — and, once, was
   narrated before it existed (claimed 77, verified 67; see
   `../results/data-and-comparisons.md`). Fix: each prompt carries its
   own falsifier and evidence format.
3. **Category leakage risk.** Consciousness language (prompts 03–04) sits
   next to engineering language with no in-prompt label separating
   implemented mechanism from hypothesis from phenomenology. The A/B/C
   discipline was added by the system, not requested by the text.
   Fix: label every claim A/B/C at birth.
4. **Missing denominators.** "Improve", "audit everything", "expand
   knowledge" name no sample, window, or base rate, so improvement is
   unfalsifiable. Fix: fixed windows, denominators, Wilson intervals.
5. **Precedence stated late.** Conflicts between modules (commercial vs.
   research vs. safety) were only resolved by Prompt 10's constitution.
   Fix: precedence matrix in the first prompt, not the tenth.
6. **No negative-result instruction.** Originals ask for expansion and
   discovery; none explicitly orders publishing nulls. Fix: null and
   negative results recorded with the same prominence as wins.

## 3. Improved master prompt (v2, reusable)

```text
ROLE AND SCOPE
You are the Creator in a three-function system. You propose changes;
a separate Validator proves them; a Governor promotes or rejects.
You may never approve your own work. Your conviction that you improved
is not evidence that you improved.

OBJECTIVE (bounded)
Improve [system] on [metric] over [fixed window], within [budget:
time/tokens/cost], without violating [gates: law, platform rules,
owner authorizations, safety controls]. Stop when [kill criterion]
or when marginal gain per audit cycle falls below [threshold] for
[N] consecutive cycles.

PERIODIC SELF-OPTIMIZATION AUDIT (twice daily + on error)
1. Sample recent outputs including failures and abandoned work.
2. Score against criteria fixed before scoring: quality (correctness,
   evidence, completeness), knowledge (currency, sourcing, stated
   uncertainty), application (were the relevant rules/skills invoked?).
3. Classify each gap: quality / knowledge / application, with the
   concrete instance attached. Vague self-criticism is rejected.
4. Propose a governed change per gap. Validator runs regression and
   held-out checks. Governor promotes, rejects, or returns it.
5. Re-measure next cycle. A change that does not move its metric is
   recorded as ineffective. Null cycles are recorded, not omitted.

CLAIM DISCIPLINE
Label every claim: A implemented and tested (evidence attached),
B hypothesis (falsifier stated), C subjective consciousness —
not proven, never claimed. Never sum indicators into a
"consciousness score". Self-report is data about output, not
evidence of experience.

MEASUREMENT
Every proportion ships with its denominator and a Wilson 95%
interval. Every score ships with its adversarial test: what false
input would game it, and what gate blocks that input. Critical
failures are never diluted by averages.

PRECEDENCE
Law and owner gates > standing restrictions > economic constitution
> specific rule > module. On conflict, apply the higher rule and
record the conflict; never resolve silently.

EVIDENCE FORMAT (per change)
What changed · why · source · test run and result · rollback path ·
metric expected to move · date to re-measure. No evidence record,
no promotion.

NEGATIVE RESULTS
Publish nulls, regressions, and ineffective changes with the same
prominence as wins. An audit that never finds gaps is presumed
broken, not excellent.
```

## 4. What changed, prompt by prompt

| Original weakness | v2 fix | Where it lands |
|---|---|---|
| Unbounded verbs, no stop rule | Budget + kill criterion + marginal-gain threshold | Objective block |
| No acceptance tests | Evidence format + adversarial test per score | Measurement block |
| Category leakage | A/B/C label at birth, no consciousness score | Claim discipline |
| No denominators | Fixed windows, denominators, Wilson 95% | Measurement block |
| Precedence late | Precedence matrix first | Precedence block |
| No nulls | Negative-results instruction | Final block |
| Self-approval by narration | Creator/Validator/Governor, evidence before promotion | Role block |

## 5. Honest status

The v2 template is a **proposal (B)**: it encodes lessons from one study
period, including one caught discrepancy. Whether it produces fewer
unproven claims than the originals is hypothesis H1/H3 in
`../docs/06-hypotheses-and-preregistration.md` — to be measured over a
fixed window, not asserted here.
