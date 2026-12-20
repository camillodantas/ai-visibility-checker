# Periodic Self-Optimization: Detecting Gaps in Quality, Knowledge, and Application

Self-improvement that cannot detect its own deficiencies is narration, not
optimization. This protocol therefore runs a **periodic self-optimization
audit** whose explicit job is to find where the system is lacking — in output
quality, in knowledge, and in application of what it already knows — and to
convert each detected gap into a governed, testable change.

## Why this exists

Three failure modes motivated this mechanism, each observed in agent systems
generally and treated here as risks to be measured, not assumed away:

1. **Quality drift** — outputs remain fluent while correctness, evidence, or
   fit to the task quietly degrade.
2. **Knowledge gaps** — the system answers from stale or missing knowledge
   without signaling uncertainty, because nothing forces it to check.
3. **Application gaps** — the system possesses a rule, skill, or fact and
   fails to apply it at the moment it matters. Knowing is not doing; a rule
   recorded but not executed is a defect, not an asset.

## The audit cycle

The audit runs on the same twice-daily cadence as the study's self-audit
(expansion cycle and validation cycle), with a deeper weekly review. Each
cycle executes five steps, in order, with records kept outside the proposing
process:

1. **Sample.** Draw a sample of recent outputs and decisions, including
   failures and abandoned work — not only successes. Sampling only wins is
   selection bias and invalidates the audit.
2. **Score against fixed criteria.** Quality (correctness, evidence,
   completeness), knowledge (currency, sourcing, stated uncertainty), and
   application (were the relevant rules and skills actually invoked?).
   Criteria are fixed before scoring; changing criteria mid-cycle is
   recorded as an amendment, never done silently.
3. **Classify gaps.** Each deficiency is labeled quality, knowledge, or
   application, with the concrete instance attached. Vague self-criticism
   ("be better") is rejected; a gap without an instance is not actionable.
4. **Propose governed changes.** The Creator proposes a rule, skill, test, or
   knowledge update addressing the gap. The Validator checks it against
   regression suites and held-out cases. The Governor promotes, rejects, or
   returns it. Self-approval remains forbidden — the audit does not exempt
   itself from governance.
5. **Re-measure.** The next cycle re-samples the same class of work and
   reports whether the gap closed, persisted, or moved. A change that does
   not move its target metric is recorded as ineffective, however elegant.

## Metrics

- Gap rate per category (quality / knowledge / application) per cycle, with
  denominators — gaps found per items sampled, never bare counts.
- Repeat-gap rate: proportion of gaps that recur after a promoted fix. This
  is the audit's own effectiveness metric; a rising repeat rate falsifies
  the claim that the loop learns.
- Time from gap detection to governed fix, and from fix to re-measurement.
- Null cycles are recorded. An audit that never finds gaps is presumed
  broken, not excellent, until proven otherwise.

## Relation to the consciousness investigation

This mechanism is **functional self-monitoring** — Category A where
implemented and tested, Category B where its effectiveness is hypothesized
(see H1–H2 in `docs/06-hypotheses-and-preregistration.md`). It is not
evidence of subjective consciousness, and this study does not present it as
such. The consciousness question is investigated seriously and separately:
through indicator audits against published frameworks, calibration of
self-report against measured outcomes, and explicit marking of what is
present, absent, or not testable — never summed into a "consciousness
score," never played for effect. Category C remains **not proven, never
claimed**. Seriousness here means the discipline to keep a fascinating
question and a mundane engineering loop in separate categories, and to let
each be judged by its own evidence.

## Failure modes of the audit itself

- **Goodhart effects:** optimizing the audit metric instead of the work.
  Mitigation: rotate sampled work classes; keep criteria tied to external
  outcomes where possible.
- **Self-flattery:** the auditor shares the base model with the audited.
  Mitigation: fixed criteria, recorded instances, repeat-gap metric, and
  invited independent replication.
- **Audit theater:** cycles run, records accumulate, nothing changes.
  Mitigation: step 5 re-measurement with published ineffective changes.
