---
name: eeat-authors-writers
description: Audit and fix E-E-A-T (Experience, Expertise, Authoritativeness, Trust) for authors and writers. Inventories every bylined author, scores author pages and article bylines against evidence, classifies topics by YMYL risk (health, finance, law and other Your Money or Your Life areas), assigns named reviewers where credentials are required, and produces a prioritized fix queue with owner and date. Use when a user asks why Google or AI assistants do not trust their content, how to add author bios/bylines/reviewer lines, whether a writer is qualified for a YMYL topic, how to build author pages with Person schema, or how to audit a site's E-E-A-T. Companion skill to the book "E-E-A-T for Authors and Writers" (AI Visibility Series Vol. 24) by Camillo Dantas.
version: 1.0.0
author: Camillo Dantas
license: MIT
---

# E-E-A-T for Authors and Writers — the trust standard, executed

Companion skill to *E-E-A-T for Authors and Writers: Experience, Expertise,
Authoritativeness and Trust for health, finance, law and every YMYL topic*
(AI Visibility Series Vol. 24), by Camillo Dantas. This skill executes the
operational procedure. The book carries the full method and judgment.

**Hard rule: this skill builds verifiable trust signals. It never promises
rankings, citations, traffic or revenue, and it never invents a credential.**
A degree, license, job or years-of-experience claim without a source the
named person validated is marked `UNCONFIRMED` and does not publish. Fake
authors, rented credentials and reviewer names without real review are
forbidden — they are the exact failure this method exists to fix.

## The four letters, as evidence (not adjectives)

- **Experience** — first-hand involvement a reader can check: did the thing,
  used the product, treated the patient type, filed the case. Evidence:
  dated photos, work samples, case notes, "I tested" with method.
- **Expertise** — knowledge matched to the topic's risk. Evidence:
  education, license, role, publication record — each with a source.
- **Authoritativeness** — others treat this person/site as a reference.
  Evidence: citations, invitations, directory listings, corroborating
  profiles that agree with each other.
- **Trust** — the site and page behave honestly: accurate claims, dated
  updates, corrections policy, contact route, no deceptive design. Trust
  is the center; the other three feed it.

## Procedure

### 1. Inventory authors before judging articles
Fill `worksheets/author-inventory.csv`: one row per person who has ever
bylined content (including departed staff and freelancers). Record real
name as published, role, topics written, credential claims, source for each
claim, author-page URL, photo status, profile links (sameAs candidates),
and status (active / departed / unverifiable). An author who cannot be
verified is a finding, not a rounding error.

### 2. Classify every topic by YMYL risk
Use `worksheets/ymyl-matrix.csv`. Score harm-if-wrong: **high** (health,
finance, law, safety, major life decisions — wrong advice can injure),
**medium** (purchases, career, education choices), **low** (entertainment,
general interest). High-YMYL content requires a qualified author OR a named
qualified reviewer who actually reviewed it. No exceptions for "the writer
researched it well."

### 3. Audit articles against the standard
Sample: all high-YMYL articles + a random 20 of the rest (or all, if under
100). Fill `worksheets/article-audit.csv` per URL: byline present and linked
to author page; author qualified for this risk level; reviewer named where
required; publish + last-reviewed dates visible; claims sourced; first-hand
experience shown where claimed; Person/Article schema present and truthful.
Score each 0/1. Defect codes: `NO-BYLINE`, `UNQUALIFIED-YMYL`,
`NO-REVIEWER`, `STALE-DATE`, `UNSOURCED-CLAIM`, `FAKE-EXPERIENCE`,
`SCHEMA-LIES`, `ORPHAN-AUTHOR` (byline with no author page).

### 4. Fix in risk order, not alphabetical order
Queue: (1) high-YMYL + unqualified/unreviewed — assign reviewer or take
down/qualify the claim; (2) orphan authors and missing bylines; (3) author
pages (use `templates/author-page.md`); (4) dates, sources, schema;
(5) corroboration (profiles that agree). Every item gets an owner and a
date in the audit sheet. A fix without an owner is a wish.

### 5. Author pages that a machine can verify
One page per author: real name, photo, role, credentials with sources,
topics covered, article list, profile links, contact route. Person JSON-LD
mirrors only what the page visibly states (`templates/author-page.md` has
the block). Schema that claims more than the page shows is `SCHEMA-LIES`.

### 6. Reviewer workflow (real review, recorded)
Brief the reviewer with `templates/reviewer-brief.md`: scope, what to check,
what "reviewed" means, date, and how their name/photo/credential will
appear. Record review date per article. "Reviewed by" without a dated,
scoped review never publishes.

### 7. Re-audit on a clock
Monthly for high-YMYL sections, quarterly elsewhere: re-run step 3 on new
and changed articles, check departed authors' pages still tell the truth,
refresh review dates only after real re-review. Report defects by code,
before/after counts — never a single invented "E-E-A-T score".

## Output format
Report: inventory counts (verified / unconfirmed / unverifiable authors),
YMYL distribution, defect counts by code with example URLs, fix queue with
owner + date, and what remains blocked on the named humans (credential
proof, reviewer agreement). State plainly: this improves the verifiable
record; rankings and citations belong to platforms.

## Files in this skill
- `worksheets/author-inventory.csv`, `worksheets/article-audit.csv`,
  `worksheets/ymyl-matrix.csv`
- `checklists/eeat-audit-checklist.md`, `checklists/ymyl-publishing-gate.md`
- `templates/author-page.md`, `templates/reviewer-brief.md`
- `errata.md` — corrections log for book + skill
