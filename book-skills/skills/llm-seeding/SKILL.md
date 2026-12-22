---
name: llm-seeding
description: Plant the canonical answer before the buyer question splits. Maps query fan-out (one question becoming predictable sub-queries), writes canonical sentences that travel without drift, builds standalone answer blocks, covers the four single-brand searches (pricing, alternatives, worth it, complaints), and structures pillar/support pages with legitimate distribution. Use when a user asks about LLM Seeding, query fan-out, canonical sentences, answer blocks, or being cited for the sub-questions behind a buyer question. Companion skill to "LLM Seeding & Query Fan-Out" (AI Visibility Series Vol. 03) by Camillo Dantas. Never promise citation, ranking, traffic or revenue; seeding is publishing true, checkable answers, never manipulation.
version: 1.0.0
author: Camillo Dantas
license: MIT
---

# LLM Seeding & Query Fan-Out — plant the canonical answer first

Companion skill to *LLM Seeding & Query Fan-Out: Plant the Canonical
Answer Before the Question Splits* (AI Visibility Series Vol. 03), by
Camillo Dantas. The skill runs the procedure; the book carries the full
method, worked maps and judgment.

**Hard rule: seeding is publishing true, checkable answers where the
question splits. It is never manipulation** — no fake reviews, no
disguised paid placement, no hidden instructions for models, no
doorway pages, no invented proof. This skill never promises citation,
ranking, recommendation, traffic or revenue.

## Inputs to collect first

1. Entity: exact name, official domain, category in the buyer's words.
2. One target question a real buyer asks (decision or information,
   labelled). Start with one; a map of everything maps nothing.
3. Existing pages that should answer it, and the facts that must not
   drift: identity, offer, price basis, exclusions, definitions.
4. Real questions from buyers (sales calls, support, search data)
   before inventing any.

## Procedure

### 1. Map the fan-out

One buyer question becomes many predictable sub-queries. For the target
question, list the sub-query families (definition, comparison, price,
alternatives, risk/complaints, how-to, who-it-is-for, proof) and mark
each: answered by us / answered by a competitor / answered by nobody /
contradicted by our own pages. Record it in
`templates/fan-out-map.csv`. Audit what exists before writing anything;
fix contradictions first, write second.

### 2. Write the canonical sentences

About twelve, in order: identity first, then offer, method, price
basis, exclusions, definitions. Each sentence: named subject, one fact,
its limits, and for numbers the source, date and method. Repeat them
**literally** everywhere the fact appears; paraphrase drift is how
contradictions start. Date the last verification of each sentence.

### 3. Build answer blocks that stand alone

One block per sub-question: direct answer first (40–80 words that
survive being quoted alone), then source/date/method, then detail.
Cover price, who it is for and not for, alternatives, errors and
limits honestly — the block that admits limits is the one that can be
trusted. Structured data must match the visible text. Run the five
editing tests: standalone, specific, checkable, current, no claim
without its limit.

### 4. Cover the four single-brand searches

Buyers also search one brand at a time. Prepare honest pages/blocks for:
"[Brand] pricing", "Alternatives to [Brand]", "Is [Brand] worth it?",
"[Brand] complaints". A "vs" page alone is weak; the four together are
the record an AI system reads. Never disparage competitors with
unverifiable claims; win by being the source both sides can trust.

### 5. Pillar, support, legitimate distribution

Pillar page holds the target question whole; support pages answer one
sub-question each; descriptive-anchor links connect them. Distribute
legitimately: canonical sentences repeated on owned profiles and
directories, your own community with affiliation declared, earned
mentions. What never to do is part of the method — if a tactic needs
hiding, it is not seeding.

### 6. Measure, correct, remeasure

Freeze the question set before measuring; run each question 3+ times
per platform in clean sessions; code mention, source citation,
recommendation (decision only) and accuracy separately, with
denominators and Wilson 95% intervals; citation `NA` when no sources
are shown, never 0. Read the trend, not the number. When a rate will
not move, diagnose in layers: readable → entity → citable material →
recommended → accurate. The measurement ledger is the deliverable.
Kill/scale criteria are written before results arrive.

## Output contract

Deliver: (1) fan-out map with gaps and owners, (2) canonical sentence
bank with verification dates, (3) answer blocks ready to publish,
(4) four single-brand search coverage, (5) 30-day seeding plan
(`templates/seeding-plan-template.md`), (6) measurement baseline or
frozen set. No outcome guarantees, ever.
