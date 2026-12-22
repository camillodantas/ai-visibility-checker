---
name: ai-visibility-for-saas
description: Make funded software findable, understood and citable by AI systems. Runs the absence check, the crawler test (JavaScript rendering, robots/bot access, login-walled docs, thin marketing pages, gated PDFs), builds the SaaS buyer question map, measures a frozen 50-100 question baseline before fixing, audits citable pages (category, honest comparison, integration, open docs, readable pricing, security, changelog/status, schema), and fixes entity/proof consistency. Use when a SaaS or software company asks why ChatGPT, Gemini, Perplexity, Claude or Copilot never shortlist them, or how to be cited in AI answers. Companion skill to "AI Visibility for SaaS" (AI Visibility Series Vol. 16) by Camillo Dantas. Never promise citation, ranking, traffic, pipeline or revenue.
version: 1.0.0
author: Camillo Dantas
license: MIT
---

# AI Visibility for SaaS — get found, understood and cited

Companion skill to *AI Visibility for SaaS: How Funded Software Gets
Found, Understood and Cited* (AI Visibility Series Vol. 16), by Camillo
Dantas. The skill runs the procedure; the book carries the full method,
the forty-question bank and judgment.

**Hard rule: this skill fixes what the company controls — readability,
entity facts, citable pages, honest proof. It never promises citation,
ranking, recommendation, traffic, pipeline or revenue.** Never
manipulate review sites, invent customers/metrics, or build doorway
pages. Brand searches hide the problem; measure category questions.

## Inputs to collect first

1. Company and product: exact names, domain, category in buyer words,
   funding/founder facts that must not freeze wrong.
2. Money pages: category, pricing, comparison/alternatives,
   integrations, docs, security, changelog/status, about.
3. Buyer questions from sales/support/win-loss, labelled decision vs
   information. The shortlist is small; know who occupies it.
4. Named owner for measurement inside the company. No owner, no cadence.

## Procedure

### 1. The absence check

Ask the category questions buyers ask AI systems. Classify the company
per question: absent / wrong / present for the wrong buyer. Record who
is named instead. This is the shortlist you do not see; brand-name
answers looking fine prove nothing about category visibility.

### 2. Test like a crawler

The site your buyer sees is not the site a crawler reads. Check the
five blocks on money pages, with evidence per page:
1. JavaScript rendering — facts present in raw HTML, or only after JS?
2. Robots rules and bot access — per bot, search vs training vs fetch.
3. Login walls around docs — your most citable asset, probably locked.
4. Thin marketing pages — claims without checkable detail.
5. PDF decks and gated assets — proof nobody can quote.
Record pass/weak/fail/not verified in `templates/crawler-test.csv`.

### 3. Build the buyer question map

Seven families: category, comparison/alternatives, pricing, integration,
security/compliance, migration/implementation, proof/results. Source
real questions first; turn raw questions into a map with owner page per
question. Common mistake: mapping questions nobody asks while the
decision questions stay unanswered.

### 4. Measure before you fix

Freeze 50–100 questions, version them, never edit mid-round. Run each
3 times per platform in clean sessions; record date, platform,
model/version if shown, country/language, logged-in or out, full answer
and cited URLs. Code mention, source citation, recommendation
(decision only) and accuracy separately; denominators explicit;
citation `NA` when no sources shown, never 0; Wilson 95% intervals;
report by platform, never blended. Small samples get wide intervals —
say so. Baseline first, fixes second, or nothing is provable.

### 5. Pages AI can cite

Audit and fix, in buyer-impact order: category page in buyer words;
honest comparison page; one integration page per integration with real
detail; open documentation; readable pricing a stranger can quote;
security page that answers the questionnaire before it is sent;
changelog/status as proof the product is alive; schema matching
visible text. No doorway pages, no manufactured citability.

### 6. Entity and proof

One company, one set of facts across site, G2/Capterra-type review
sites (never manipulated), directories, funding/founder records.
Customers and proof only with permission; self-reported numbers
labelled self-reported with date and method. Consistency of facts is
the quiet multiplier; contradictions are fixed before new content.

### 7. Seed without spam, then run the cadence

Canonical sentences repeated literally on owned surfaces; answer
blocks per sub-question; legitimate distribution with affiliation
declared. Ninety-day operating cadence: foundation (readability/entity),
citation (citable pages/corroboration), authority (original evidence),
remeasure the frozen set, decide kill/scale/hold by pre-written rules.

## Output contract

Deliver: (1) absence check with shortlist occupants, (2) crawler test
scorecard, (3) buyer question map with owner pages, (4) frozen baseline
measurement, (5) citable-pages fix list with owners/dates, (6) 90-day
cadence. No outcome guarantees, ever.
