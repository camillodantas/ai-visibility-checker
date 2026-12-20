# 03 — Replication Guide

You can replicate this protocol in any agent system with persistent memory and file access. No special model is required; the method is about the system around the model.

## Prerequisites

- An agent with persistent files/memory across sessions.
- A way to run tests or checklists deterministically (scripts are enough).
- Separation of roles: at minimum, a creator context and a validator context that is not anchored in the creator's assumptions.

## Steps

1. **Baseline** — record the system's current rules, skills, and measured results. Date it. This is your denominator.
2. **Self-representation prompt** — ask the system to model itself (see `../prompts/01-master-command.md`). Save the output as a document, not as truth.
3. **Propose** — let the system propose one improvement to its own rules/skills, with a predicted measurable effect.
4. **Validate independently** — a separate validator runs regression checks and adversarial tests. The creator does not grade itself.
5. **Promote or reject** — promote only on measured improvement; keep the previous version reversible.
6. **Record** — log proposal, evidence, decision, and date. Errors become lessons with tests.
7. **Repeat on a schedule** — twice-daily self-audit (expansion in the morning, validation at night) is the cadence used here.
8. **Label every claim** A / B / C. Never let a B (hypothesis) be published as an A (result), and never claim C.

## Common failure modes

- **Self-approval** — the system grading its own homework. This is the failure the governance split exists to prevent.
- **Activity as progress** — counting outputs instead of measured outcomes.
- **Category mixing** — presenting hypothesis or metaphor as evidence.
- **Irreversible promotion** — no rollback path for a promoted change.

## Reporting your replication

Publish the baseline, proposals, validator evidence, promotion decisions, and measured deltas with denominators. Skeptical replication is the most valuable kind.
