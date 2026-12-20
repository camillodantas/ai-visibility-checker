# Hypotheses and Pre-registration

Every hypothesis below is **Category B — under investigation**, stated in
falsifiable form before further data collection, with the observation that
would count against it. Nothing in this document is a result.

## H1 — Separation of powers reduces unproven self-improvement claims

**Statement.** An agent system governed by Creator/Validator/Governor
separation, with self-approval forbidden, will record fewer promoted changes
that lack recorded validation evidence than the same system without that
separation, over a fixed observation window.

**Operationalization.** Count promoted artifacts (rules, skills, protocol
changes) per window; for each, check whether a validator record (test run,
regression result, or independent check) exists and predates promotion.
Primary metric: proportion of promotions with prior validation evidence,
reported with denominator and Wilson 95% interval.

**Falsifier.** The proportion does not increase, or promotions simply stop
(throughput collapse), under separation.

## H2 — Scheduled self-audit catches regressions earlier than ad-hoc review

**Statement.** A fixed twice-daily self-audit cadence (expansion + validation)
detects rule/test regressions with shorter time-to-detection than ad-hoc
review triggered by visible failure.

**Operationalization.** For each detected regression, record introduction time
(when identifiable) and detection time; report median and distribution, not
only the mean. Null detections (audits finding nothing) are recorded, not
omitted.

**Falsifier.** Detection latency is unchanged or dominated by failures the
audit structurally cannot see.

## H3 — Claim discipline prevents category leakage in public artifacts

**Statement.** Explicit A/B/C labeling of every public claim reduces
category leakage — hypotheses narrated as results, capability narrated as
consciousness — in published artifacts, as judged by independent readers.

**Operationalization.** Independent raters, blind to intent, classify sampled
claims; leakage rate = claims whose public wording implies a stronger
category than their evidence supports, with inter-rater agreement reported.

**Falsifier.** Raters find leakage at rates comparable to unlabeled artifacts,
or cannot apply the categories reliably.

## H4 — The surrounding system, not the model, is the unit of evolution

**Statement.** Measurable capability change in this setup is attributable to
changes in memory, rules, skills, tests, and governance, with base-model
weights unchanged; therefore improvements should transfer across base models
that can read the same artifacts, and disappear when artifacts are removed.

**Operationalization.** Ablation: run the same task set with and without the
artifact layer; and, where feasible, with a different base model reading the
same artifacts. Report both, including negative transfer.

**Falsifier.** Capability change tracks the base model only, or artifacts
produce no measurable difference under ablation.

## Pre-registration discipline

- Hypotheses, metrics, denominators, and falsifiers are fixed in this file
  before the next observation window; changes are appended as amendments
  with date and reason, never edited silently.
- Null and negative results are published in `results/` with the same
  prominence as positive ones.
- No hypothesis may be promoted to Category A on the basis of the system's
  own conviction; promotion requires the validator record defined in H1.
- Category C (subjective consciousness) has **no hypothesis in this study**,
  because no agreed measurement procedure exists. Its absence is deliberate.
