---
name: ai-search-visibility-audit
description: Audit why AI answers leave a brand out and fix it in the right order. Runs eligibility first, then the eight-item checklist (crawler access and readable HTML, entity consistency, contradictions and dated numbers, answer pages, structured data vs visible text, E-E-A-T readable proof, third-party corroboration, baseline measurement), writes findings as tickets with evidence levels and buyer-impact severity, and sequences a 90-day plan. Use when a user asks for an AI search / GEO visibility audit, why ChatGPT, Gemini, Perplexity, Claude or Copilot do not cite them, or what to fix first. Companion skill to "AI Search Visibility Audit" (AI Visibility Series Vol. 02) by Camillo Dantas. Never promise ranking, citation, traffic or revenue.
version: 1.0.0
author: Camillo Dantas
license: MIT
---

# AI Search Visibility Audit — find why AI answers leave the brand out

Companion skill to *AI Search Visibility Audit: Find Why AI Answers Leave
Your Brand Out — Then Fix It in the Right Order* (AI Visibility Series
Vol. 02), by Camillo Dantas. The skill runs the procedure; the book carries
the full method, worked findings and judgment.

**Hard rule: this skill audits and sequences. It never promises ranking,
citation, recommendation, traffic or revenue.** Analyze, plan, verify —
the client team implements unless separately contracted. Never invent a
fact, customer, number or credential to fill a gap; mark it `UNCONFIRMED`.

## Inputs to collect first

1. Entity: exact brand/person name and variants, official domain(s),
   category in the buyer's words, named author/organization.
2. The money pages: home, category/offer, pricing, comparison, about,
   contact — the pages a buyer decision depends on.
3. Buyer questions: decision ("who should I hire/buy") and information,
   labelled separately. Real questions beat invented ones.
4. Access facts: robots.txt, sitemap, analytics/search-console exports if
   available, server logs if available. Missing access is a finding,
   not a reason to guess.

## Procedure

### 1. Eligibility before content

Before judging content, check the gate: is the entity eligible to be
considered at all — indexable, reachable, unambiguous, in-category?
A brand that fails eligibility does not have a content problem yet.
Freeze the baseline (step 8) before changing anything, or every later
"improvement" is unfalsifiable.

### 2. What the crawler actually sees

- Permission is per bot, and bots have different jobs (search/indexing
  vs training vs user-triggered fetch). Read robots.txt bot by bot;
  blocking search bots while allowing training is a named defect.
- Compare raw HTML against rendered HTML on money pages. State
  JavaScript dependence as a ratio: facts visible only after JS ÷
  facts a buyer needs. Blank-without-JS money pages fail here.
- Logs are proof of visit; absence of logs is absence of evidence,
  label it so. Check login walls, gated PDFs and thin pages in front
  of the claim.

### 3. Entity and readable proof

- One company, one set of facts: name, offer, price basis, location,
  credentials, dates — identical on site, profiles and directories.
- Hunt contradictions inside the site first (price, numbers, titles);
  dated numbers carry source, date and method or they are retired.
- Structured data must match the visible page. Schema claiming what
  the page does not show is a defect, not a shortcut.
- E-E-A-T is readable proof, not a score: named author/organization
  pages, canonical biography, evidence a stranger can verify.
- Owned proof and third-party proof are different assets; label
  evidence levels on every claim, including the client's own.

### 4. Run the eight-item checklist

Score each item **pass / weak / fail / not verified**, with quoted
evidence (URL + what was observed + date), never impressions:

1. Crawler access and readable HTML
2. Entity consistency
3. Factual contradictions and dated numbers
4. Answer pages for buyer questions
5. Structured data against visible text
6. E-E-A-T readable proof: author and organization
7. Third-party corroboration and the sources already cited
8. Baseline measurement and verification

Use `CHECKLIST.md` and record scores in `templates/audit-scorecard.csv`.
Fix in chain order: the earliest broken link first; later items rarely
compensate for an earlier failure.

### 5. Write findings like an auditor

One ticket per finding (`templates/findings-ticket-template.md`):
evidence, root layer, buyer impact, fix, owner, verification test.
Severity means buyer impact, not tool color. A stale `llms.txt`
proves nothing; say so instead of scoring it as progress.

### 6. Sequence ninety days

- Days 1–30 Foundation: eligibility, crawler/readability, entity facts.
- Days 31–60 Citation: answer pages, structured data, corroboration.
- Days 61–90 Authority: original evidence, distribution, remeasurement.
Every item has an owner and a date; cadence and gates are written
before work starts, including what happens when evidence disagrees.

### 7. Verify, then decide

Verify the implementation lot before measuring anything. Remeasure the
same frozen question set, platform by platform, minimum 3 repetitions
in clean sessions; code mention, source citation, recommendation
(decision questions only) and accuracy separately, with denominators
and Wilson 95% intervals; citation `NA` when no sources are shown,
never 0. Kill, scale or hold by rules written in advance.

## Output contract

Deliver: (1) eligibility verdict, (2) eight-item scorecard with quoted
evidence, (3) findings tickets ordered by chain position and buyer
impact, (4) 90-day plan with owners/dates, (5) baseline measurement or
the frozen set ready to run, (6) what was not verified, named plainly.
No outcome guarantees, ever.
