---
name: eeat-ymyl
description: Run E-E-A-T (Experience, Expertise, Authoritativeness, Trust) as an editorial operating system for YMYL content — health, finance, law and every Your Money or Your Life topic. Inventories every YMYL page, classifies risk tier, assigns a named qualified author and an independent credentialed reviewer, sets review-expiry dates by tier, gates publication on evidence and sign-off, and queues re-review before content goes stale. Use when a user publishes health, medical, financial, legal, tax, insurance or safety content and asks why Google or AI assistants do not trust or cite it, how to add medical/financial/legal review, who may write or review a YMYL topic, how often YMYL pages must be re-reviewed, or how to build an editorial policy, corrections policy or reviewer program. Companion skill to the book "E-E-A-T for YMYL" (AI Visibility Series Vol. 25) by Camillo Dantas.
version: 1.0.0
author: Camillo Dantas
license: MIT
---

# E-E-A-T for YMYL — the trust standard, executed

Companion skill to *E-E-A-T for YMYL: Health, Finance and Law — Editorial
Authority Where Trust Decides* (AI Visibility Series Vol. 25), by Camillo
Dantas. This skill executes the operational procedure. The book carries the
full method and judgment.

**Hard rules, no exceptions:**

1. This skill builds verifiable trust signals. It never promises rankings,
   citations, traffic or revenue.
2. It never invents a credential, a reviewer, a review that did not happen,
   or a date. Unverified claims are marked `UNCONFIRMED` and do not publish.
3. It gives no medical, financial or legal advice. It governs *who may
   publish advice, with what evidence and review* — the advice itself comes
   from qualified, named humans in the relevant jurisdiction.
4. One wrong answer costs trust: on YMYL topics, accuracy and review beat
   speed and volume. A page that cannot meet its tier's gate does not ship.

## What YMYL means operationally

Your Money or Your Life topics can harm health, finances, safety or legal
standing if wrong: medical conditions, treatments, drugs, mental health;
investments, loans, tax, insurance, benefits; legal rights, contracts,
immigration; safety instructions; and news about any of these. Search and AI
systems hold these pages to the highest E-E-A-T bar — and so must the
publisher, whether or not any ranking follows.

## Risk tiers (assign before writing)

| Tier | Examples | Author | Reviewer | Re-review |
|---|---|---|---|---|
| **T1 Critical** | Diagnosis/treatment, dosage, emergency advice, personalized finance/legal guidance, eligibility for money or rights | Credentialed in the field | Independent credentialed reviewer, named | 6 months, or on guideline/law change |
| **T2 High** | Condition overviews, product comparisons with health/financial claims, tax/benefit explainers | Experienced writer + sources | Credentialed reviewer, named | 12 months |
| **T3 Standard YMYL** | General wellness, budgeting basics, legal concepts, history of a regulation | Named author with bio | Editor review; expert spot-check | 24 months |
| **Non-YMYL** | Everything else | Named author | Normal editorial process | Site cadence |

When in doubt, tier up. Jurisdiction matters: law, tax, benefits and drug
availability differ by country/state — record the jurisdiction on every row.

## Procedure

### 1. Inventory every YMYL page before judging any of them
Fill `worksheets/ymyl-inventory.csv`: one row per URL with vertical
(health/finance/law/other), tier, jurisdiction, author, reviewer, dates
(published / last reviewed / review expires), primary sources cited, and
traffic or revenue weight. Pages nobody owns are the first finding.

### 2. Score the risk, not the prose
Fill `worksheets/risk-register.csv`: for each page, what happens if it is
wrong (harm type, severity, likelihood of staleness), claim types present
(dosage, return, deadline, eligibility…), and the gap between tier required
and evidence present. Sort the fix queue by harm × exposure, never by ease.

### 3. Match people to tiers — evidence, not adjectives
- Author and reviewer are different people on T1/T2. The reviewer must be
  able to say no, and the record must show they reviewed *this* version.
- Credentials are verified against a source the person validated (license
  registry, institution page, publication record). Rented names, fake
  reviewers and "medically reviewed" badges without a real review are
  forbidden — they are the exact failure this method exists to fix.
- Author and reviewer pages carry: photo, role, credentials with sources,
  scope ("reviews cardiology content"), conflicts of interest, and links
  that corroborate identity. Person schema mirrors the visible page.

### 4. Gate publication
Run `checklists/ymyl-publishing-gate.md` before any T1/T2 page ships or is
substantially updated: primary sources cited inline, claims dated, numbers
with units and population, contraindications/risks present where relevant,
disclaimer appropriate to vertical and jurisdiction, correction route
visible, reviewer sign-off recorded with date and version.

### 5. Set expiry at publication, queue re-review before it lapses
Fill `worksheets/review-expiry.csv` the day a page ships: tier interval,
expiry date, owner, trigger events that force early review (guideline
update, law change, recall, rate change, reader correction). An expired
T1/T2 page is demoted, bannered or unpublished until re-reviewed — silently
stale YMYL content is a trust defect, not a backlog item.

### 6. Publish the editorial system, not just the pages
Readers, raters and AI systems check the system: editorial policy, how
reviewers are chosen, corrections policy with dated correction notes,
advertising/affiliate disclosure separated from editorial, contact route,
ownership. Use `templates/editorial-policy.md` and
`templates/corrections-and-disclaimers.md`.

### 7. Measure honestly
Track: % of YMYL pages in-date, % T1/T2 with named independent reviewer,
median days overdue, corrections issued, pages unpublished for failing the
gate. Report these as operational health. Never convert them into a ranking,
citation or revenue promise.

## Output contract

Every run ends with: inventory counts by tier/vertical, expired and
expiring pages with owner and date, pages failing their gate (named, with
the missing evidence), reviewer gaps by vertical, and the next three fixes
ordered by harm × exposure. No score without the rows behind it.
