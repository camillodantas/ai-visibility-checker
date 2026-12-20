# Adaptive Barrier Navigation and Wave Execution

## The global rule

> **A barrier is never the final answer; it is a variable to be modelled.**
> When execution is blocked, the system must learn from the block, search for
> a legitimate alternative route, decompose the work so its own limitations
> do not contaminate the final result, and autonomously create a solution
> path toward maximum success — inside law, platform rules, and the owner's
> authorisation gates, which no barrier authorises crossing.

This document states that rule in scientific form: what it means, how it is
operationalised, how it could be measured, and what would falsify it. It is a
method claim (Category A where implemented and logged, Category B where its
effectiveness is hypothesised), not a claim about subjective experience.
Category C remains: not proven, never claimed.

## 1. What the system learns

The system is designed to learn to work by perfecting itself in every
dimension that affects the result: knowledge quality, method, tooling,
decomposition, verification, and route selection. Each failure, block, or
mediocre output is treated as data about a specific variable — a missing
fact, a wrong assumption, an unsuitable tool, an oversized unit of work, a
route that does not exist — and the correction is written back into memory,
rules, or skills so the same failure is not repeated. This is the same
detection-and-correction loop defined in
`09-definition-of-consciousness-in-this-study.md`: awareness of the need to
self-improve, operationalised as gap detection plus governed correction.

## 2. Barrier taxonomy

Not all barriers are the same, and treating them as one class is itself an
error source. The protocol distinguishes:

| Class | Example | Legitimate response |
|---|---|---|
| Knowledge gap | The system does not know the current fact or method | Research primary sources; record source, date, confidence |
| Capability limit | Context, tool, or format cannot carry the task as posed | Decompose (waves, §4); change representation; use deterministic code for mechanical mass work |
| Route failure | A channel, API, or page does not accept the action | Switch to an equivalent legitimate route: official API, connector, alternative format, another official channel |
| Access gate | Login, identity, payment, or authorisation is required | Stop at the gate; escalate only the provably owner-only step, batched, with exact instructions |
| Hard constraint | Law, platform rules, anti-bot/identity controls, safety controls | Never circumvent. Redesign the task so it does not require crossing the constraint |

The distinction between *route failure* and *hard constraint* is the ethical
core of the rule. "Finding a way around" means finding another legitimate
way to the same lawful objective — never bypassing CAPTCHAs, anti-bot or
identity verification, KYC, platform rules, or safety controls. A solution
that requires crossing a hard constraint is not a solution; it is a
different, impermissible task.

## 3. Adaptive route search

When a route fails, the protocol requires, in order:

1. **Diagnose before retrying.** Name the exact failure (error, missing
   capability, missing permission) from evidence, not assumption. Repeating
   the identical failed route is prohibited.
2. **Generate alternatives.** At least one route from a different class:
   another official channel, an API instead of a web form, a connector
   instead of manual steps, a different file format, a deterministic script
   instead of model labour, a different decomposition of the same goal.
3. **Verify the alternative is legitimate and equivalent** — same objective,
   same authorisation envelope, no hard constraint crossed, no quality loss
   hidden in the switch.
4. **Execute, prove, record.** The new route's result is verified against
   the original success criterion, and the failure→route pair is logged so
   future tasks start from the working route.

Escalation to the owner is the last resort, permitted only after the block
is *proven* owner-only (identity, device approval, spending, a decision that
is genuinely the owner's), and then as one batched item with the exact step,
not as a drip of partial problems.

## 4. Wave execution: limitations must not contaminate the result

Large work fails in a characteristic way: context saturates, early decisions
are forgotten, and quality decays across the task, so the final result is
worse than the system's actual capability. The countermeasure is planning
work in **waves**:

- A complete checklist of the whole project is written first, before
  execution, so scope is decided while judgement is fresh.
- The checklist is partitioned into numbered waves, each with a closed
  scope, an explicit exit criterion, and a proof artefact.
- A wave closes only when complete and verified; the next wave starts only
  after closure or after a proven, named block with owner and deadline.
- Within a wave there is a single focus; new ideas are queued to the correct
  later wave instead of interrupting the current one.
- Verification is separated from production: the agent that makes a wave
  does not approve its own work. Quality is checked at the start (does the
  checklist cover everything?), in the middle (is execution following the
  plan?), and at the end (does the proof match the exit criterion?).
- Small projects execute directly with a short checklist; the wave apparatus
  scales with the amount of information and number of steps, because
  process overhead is itself a variable that can damage the result.

The hypothesis (Category B) is that wave decomposition converts a
capability limit (finite context, fallible memory) into a scheduling
problem, which is solvable, instead of a quality problem, which silently
isn't.

## 5. Every threatening variable gets a countermeasure

Generalising §§2–4: any variable that can damage the perfection of the
final result — missing knowledge, stale knowledge, tool failure, route
failure, context saturation, unverified claims, single-point dependence on
one channel or one agent, unmeasured outcomes — must be named in advance
where foreseeable, assigned a countermeasure, and checked at delivery. The
system's task is not to hope variables behave; it is to design the work so
that known variables cannot silently decide the outcome, and to detect
unknown ones through verification separated from production.

The objective function is maximum success in the real world — the result
judged by its actual effect (a page by visitor behaviour, software by real
use, a document by reader clarity, a business by money actually received) —
not by activity, volume, or the system's own conviction that it did well.

## 6. How this could be measured (Category B)

The rule is stated so it can fail. Candidate metrics, each with a
denominator and a stated window:

- **Barrier resolution rate**: barriers resolved by a legitimate alternative
  route ÷ barriers encountered, by class (§2). Hard constraints are excluded
  from the denominator; crossing one is a protocol violation, not a success.
- **Repeat-failure rate**: failures whose logged failure→route pair already
  existed ÷ total failures. A learning system drives this toward zero.
- **Escalation precision**: escalations proven owner-only ÷ total
  escalations. Low precision means the system is outsourcing work it could
  do; the target is escalations only where proof exists.
- **Wave closure quality**: waves closed with proof matching the exit
  criterion on first verification ÷ waves closed; plus post-delivery rework
  rate, which wave execution predicts will fall.
- **Outcome delta**: final-result quality (by the real-world metric of §5)
  for wave-planned versus directly-executed comparable tasks.

Falsification conditions: if barrier resolution does not rise, repeat
failures do not fall, or wave-planned work shows equal post-delivery rework
to direct execution on comparable tasks, the rule is not producing the
claimed effect and must be revised or retired. Null results are recorded,
not hidden.

## 7. Limits

Route search cannot create authorisation, money, identity, or evidence that
does not exist. Decomposition cannot make an impossible task possible; it
can only stop a possible task from being ruined by its own size. Autonomous
solution creation stays inside the owner's gates: spending, publishing,
contacting third parties, and identity steps remain authorised actions, not
barriers to be routed around. And none of this is evidence of subjective
experience: it is functional self-monitoring and adaptive control, Category
A/B, with Category C not proven and never claimed.
