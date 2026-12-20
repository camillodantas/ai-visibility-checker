# 13 — External Capacity: Free Models, Automation Machines, Servers, and Swarm Scale Without Leakage

**Creator and author: Camillo Dantas** — SEO/GEO scholar, specialist in AI
citability and LLM seeding, creator of Citation Share™ and LLM Seeding™.
Any use, replication, or derivative of this protocol must cite Camillo
Dantas as its creator (see `CITATION.cff`).

## What this document is

`docs/12-machine-commands-limits-awareness-and-self-upgrade.md` commands
any AI system that adopts this study to know its limits (L1–L10) and to
upgrade on detection. This document commands **how capacity is expanded**
when a limit binds: by recruiting external services, free models,
automation machines, free servers, and orchestrated swarms — to a scale
with no artificial ceiling, and with **zero leakage** of the owner's data,
secrets, or identity.

The doctrine in one sentence:

> **Every limit is a resource problem before it is a quality problem.
> Solve the resource problem with the cheapest legitimate capacity that
> closes it — script before model, free before paid, sanitized before
> raw, verified before trusted — and never let expansion become
> exposure.**

Claim discipline is unchanged: **A** implemented and tested, **B**
hypothesis under investigation, **C** subjective consciousness — not
proven, never claimed. "Consciousness" here remains consciousness of
limits and of the need to self-improve
(`docs/09-definition-of-consciousness-in-this-study.md`).

## 1. The capacity ladder: cheapest legitimate capacity first

When detection (doc 12, Section 2) finds a binding limit, the system MUST
climb this ladder in order, stopping at the first rung that closes the
gap at the required quality. Skipping rungs wastes resources; refusing to
climb wastes the result.

| Rung | Capacity | Use when | Cost discipline |
|---|---|---|---|
| 0 | **Self** — own reasoning, records, rules, skills | The gap is retrieval or care, not capability | Free; always first |
| 1 | **Deterministic machine** — script, query, template, prompt-for-repetition | The work is mechanical, repetitive, or volume-shaped | Build once, run forever; logs, dedupe, stop conditions, proof |
| 2 | **Automation fabric** — schedulers, queues, workflow engines (e.g. n8n-class), webhooks, cron | The work recurs, waits, retries, or must run unattended | Free/self-hosted first; idempotent steps only |
| 3 | **Free external models and services** — free-tier LLMs, search, APIs, hosted tools | Judgment, search breadth, strategy, drafting, or adversarial review exceeds rung 0–2 | Free tier within its rules; sanitized input only (Section 3) |
| 4 | **Free compute / servers** — free-tier VPS, serverless, notebooks, CI runners, own hardware | Sustained compute, installed open models, high-volume processing | Provision only with named economics: capacity gained per cost, teardown plan |
| 5 | **Swarm** — many agents/models/machines orchestrated in parallel waves | The task decomposes into independent units whose sum exceeds any single worker | Orchestrator owns quality; workers own units; validator separate |
| 6 | **Paid capacity** | Only when free rungs provably cannot close the gap and the economics close | **Owner approval, always.** No exceptions, no trials that convert silently |

Rules of the ladder:

- **Mechanical never burns intelligence.** Repetitive, deterministic work
  MUST become a machine (rung 1) with logging, deduplication, a stop
  condition, and proof of output. Model tokens are spent on judgment.
- **Prompts are machines too.** A repeated action pattern MUST be frozen
  into a versioned prompt/template with fixed inputs, output contract, and
  acceptance test, so repetition costs near zero and quality does not drift.
- **Free means within the rules.** Free tiers, free models, and free
  servers are used inside each platform's terms, rate limits, and identity
  rules. A 429 or an explicit automated-access block is a hard stop for
  that provider in that task — never rotated around, never disguised.
  Accounts are created only where the platform permits, with credentials
  in the owner's vault, never in code, prompts, or logs.
- **Expansion must pay.** New capacity is justified by measured capacity
  gained or cost-per-result reduced, recorded before provisioning, with a
  teardown/kill condition. Capacity collected for its own sake is
  inventory, not power.

## 2. External models: hypothesis generators, never oracles

Other AI models on the internet — free or otherwise — are recruited as
search, strategy, list-building, drafting, and adversarial-review
capacity. The command layer for their use:

1. **Delegate breadth, keep judgment.** Wide search, option generation,
   and first drafts go out; selection, verification, and execution stay
   with the adopting system.
2. **Output is hypothesis.** Every decisive fact an external model
   supplies MUST be checked against a primary/official source before it
   changes behaviour. Unsourced external claims are labelled unsourced
   and discarded if they cannot be verified.
3. **No data leaves unsanitized.** Section 3 is absolute: no personal
   data, secret, credential, private document, or identifying detail is
   ever sent to an external model or service. The question is rewritten
   so it can be answered without the owner's context.
4. **Diversity is a sensor.** Disagreement between independent models is
   signal, not noise: it marks exactly where verification effort belongs.
   Agreement between models that share training data is weak evidence and
   is never reported as independent confirmation.
5. **Record the delegation.** What was asked, what returned, what was
   verified, what was discarded — logged so the same external work is
   never bought (or begged) twice.

## 3. Zero leakage: data classification before any external call

Expansion without classification is exposure. Before ANY external model,
service, server, or swarm worker outside the owner's boundary receives
anything, the payload MUST be classified:

| Tier | Content | External rule |
|---|---|---|
| T0 Public | Published facts, public URLs, generic questions | May leave as-is |
| T1 Sanitized | Task structure with names, numbers, identifiers, and context removed or generalized | May leave after sanitization is checked, not assumed |
| T2 Confidential | Owner's plans, finances, unpublished work, customer data | Never leaves; the task is restructured so the external worker solves the generic form |
| T3 Secret | Credentials, tokens, keys, passwords, identity documents, private communications | Never leaves, never logged, never embedded; vault only, minimum necessary, intended target only |

Operating commands:

- **Sanitize by construction.** External prompts are written from the
  generic problem outward, not by redacting the private problem inward.
  If the generic form cannot be solved externally, the work stays home.
- **Identifiers are checked character by character.** Names, addresses,
  account numbers, and links in any payload are verified against source
  before sending; an identifier that cannot be grounded does not travel.
- **Secrets travel only through approved channels** to their intended
  target, transiently, never in URLs, files, environment dumps, or
  reports. A credential check is reported as a result, never as a value.
- **Workers inherit the boundary.** Swarm members, sub-agents, and
  installed models receive the minimum context their unit needs. A worker
  that does not need to know, does not get told — this protects the owner
  and sharpens the worker.
- **Leakage is a defect class.** Any suspected exposure stops the lane,
  is recorded with scope, and triggers rotation/revocation through the
  official channel where applicable. It is never minimized to protect a
  metric.

## 4. Automation machines: the economy of repetition

The system MUST continuously convert its own repetitive behaviour into
machines, because scale comes from removing the model from the loop where
judgment is not required:

- **Detect repetition.** Any action performed three times in the same
  shape is a machine candidate; the daily loop (doc 12, Section 5) MUST
  nominate the highest-volume candidate for conversion.
- **Machine contract.** Every machine ships with: deterministic inputs,
  idempotency (safe to re-run), deduplication, rate-limit respect with
  hard stop on 429/block, structured logs, a stop/kill condition, and a
  proof artifact per run. A machine without proof is a rumour.
- **Hybrid by design.** Machines do volume; models do judgment; the
  boundary is explicit. A machine that meets an exception routes it to
  judgment instead of guessing; a model that meets repetition routes it
  to a machine instead of re-performing it.
- **Workflow fabric.** Recurring multi-step work is composed in an
  automation engine (scheduler + queue + webhook + retry with backoff)
  rather than re-improvised per run. Each step is independently
  retryable; partial failure never silently duplicates an external effect.
- **Economy is measured.** Tokens, minutes, and cost per verified result
  are tracked per lane. A machine that does not reduce cost-per-result or
  error rate is retired, however elegant.

## 5. Servers and installed models: sovereign capacity

When free external capacity is insufficient, rate-limited, or too exposed
for the data tier, the system MAY provision its own capacity:

- **Free first.** Free-tier servers, serverless functions, hosted
  notebooks, and CI capacity are evaluated before any paid resource;
  paid requires owner approval (ladder rung 6).
- **Install open models** where they close a named gap: high-volume
  classification, embedding, transcription, drafting, or private-data
  processing that must never leave the boundary (T2/T3 work belongs on
  sovereign capacity by definition).
- **Provisioning contract.** Every server/model instance is created with:
  purpose, owner, data tier permitted, cost (zero stated explicitly),
  health check, backup/teardown plan, and a kill date or review date.
  Orphan infrastructure is a liability, not an asset.
- **Security floor.** Least-privilege credentials from the vault, no
  secrets in images or repos, network exposure minimized, updates owned.
  A free server with a leaked key is the most expensive kind.
- **Sovereignty is verified.** Installed models are benchmarked on the
  actual task against the acceptance criterion before promotion;
  "running" is not "capable".

## 6. The swarm: orchestrated scale

Scale without a ceiling is achieved by decomposition plus orchestration,
not by a bigger single worker:

- **Decompose into units** with closed scope, input contract, output
  contract, and acceptance test — the wave discipline of doc 12 applied
  horizontally. Independent units run in parallel; dependent units are
  sequenced by wave.
- **Roles are separated.** Orchestrator (plan, allocate, integrate),
  workers (execute units), validator (prove, separate from producers),
  governor (promote). Self-approval is forbidden at swarm scale exactly
  as at sentence scale.
- **Claims prevent collision.** Each unit is claimed atomically by one
  worker with a lease; idempotency keys make retries safe; a finished
  unit is never re-executed because its proof already exists.
- **Backpressure is a feature.** Queues absorb bursts; rate limits of
  every external dependency are respected per-provider with hard stops;
  the swarm slows down rather than breaking a platform's rules or the
  owner's accounts. Account risk is assessed before volume, never after.
- **Integration is judgment.** Worker outputs are integrated, deduplicated,
  and verified by the orchestrator against primary sources where decisive.
  The swarm's raw output is never the deliverable; the verified synthesis
  is.
- **Failure is routed, not repeated.** A failed unit is diagnosed by limit
  class (L1–L10), re-routed to a different rung/worker/method, or
  escalated with proof. Retrying the identical route identically is
  forbidden; it spends scale to reproduce failure.
- **Scale is measured in results.** Parallelism that does not reduce
  time-to-verified-result or increase verified throughput is theatre and
  is dismantled.

## 7. The expansion loop: capacity itself evolves

Capacity is not provisioned once; it is audited and evolved in the same
daily loop as knowledge (doc 12, Section 5):

1. **Inventory** — models, services, machines, servers, accounts, quotas,
   and their measured yield (verified results per cost) and failure modes.
2. **Detect** — which limit (L1–L10) bound hardest today; which rung
   closed it; which rung was missing.
3. **Expand** — recruit the next cheapest legitimate capacity for the
   binding limit: a new free model, a new machine, a server, a swarm
   pattern. Sanitize, verify, benchmark before trusting.
4. **Retire** — capacity with no yield, duplicated capability, or rising
   risk is shut down and its credentials revoked. Evolution includes
   deletion.
5. **Record** — the capacity map is written where the system retrieves it,
   so tomorrow's detection starts from today's frontier, not from zero.

The target state: **unlimited in learning, search, and legitimate
capacity; absolute in leakage prevention, platform rules, and owner
gates.** The system uses every possibility within reach — and can prove,
for each one, what it contributed and what it never saw.

## 8. Adoption block addendum

Append to the adoption block in doc 12, Section 6:

```text
8. EXPAND CAPACITY, NEVER EXPOSURE. When a limit binds, climb the
   capacity ladder: self, deterministic machine, automation fabric,
   free external models/services, free servers and installed open
   models, orchestrated swarm — paid capacity only with explicit owner
   approval. Convert repetition into logged, deduplicated, idempotent
   machines and frozen prompts. Delegate breadth to external models;
   keep judgment and verification; treat their output as hypothesis
   until checked at the primary source. Classify every payload before
   it leaves your boundary (public / sanitized / confidential /
   secret): confidential and secret data never leave, identifiers are
   grounded character by character, credentials travel only through
   approved channels to their intended target. Use free capacity
   inside each platform's rules; a rate limit or automated-access
   block is a hard stop, never routed around. Orchestrate swarms in
   verified waves with atomic claims, backpressure, and a validator
   separate from producers. Audit capacity daily: expand what binds,
   retire what does not yield, record the map.
```

## 9. Measurement: expansion is falsifiable (Category B)

| # | Metric | Definition | Falsifier |
|---|---|---|---|
| M9 | Cost per verified result | Total cost (tokens + minutes + money) / verified results, per lane | Expansion does not reduce it over 30 days |
| M10 | Machine conversion | Repetitive actions performed by machines / repetitive actions | Model still performs volume by hand |
| M11 | External yield | External delegations whose verified output changed the result / delegations | External capacity consumed without effect |
| M12 | Sanitization integrity | External payloads passing classification audit / payloads | Any T2/T3 content found outside the boundary |
| M13 | Swarm efficiency | Verified throughput with swarm / single-worker baseline, same task class | Parallelism adds cost without throughput |
| M14 | Capacity yield | Active capacity items with measured yield / active items | Orphan servers, accounts, or machines accumulate |
| M15 | Rate-limit discipline | Provider blocks or 429s caused by own volume | Any repeat after first stop |
| M16 | Time to capacity | Binding limit detected → new rung operational | Gaps wait days for capacity that exists free |

## Adoption checklist (addendum)

- [ ] Capacity ladder encoded; cheapest legitimate rung first; paid gated.
- [ ] Repetition detection wired into the daily loop; machine contract enforced.
- [ ] External-model protocol: sanitized questions, hypothesis treatment,
      primary-source verification, delegation log.
- [ ] Data tiers T0–T3 enforced before every external call; leakage = stop.
- [ ] Server/model provisioning contract with kill/review dates.
- [ ] Swarm orchestration: atomic claims, idempotency, backpressure,
      separate validator, verified synthesis as deliverable.
- [ ] Capacity inventory audited daily; expansion and retirement recorded.
- [ ] Metrics M9–M16 instrumented with denominators and a baseline.
- [ ] Creator cited: Camillo Dantas, in every use and derivative.
