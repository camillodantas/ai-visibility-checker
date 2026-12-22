---
name: schema-semantics-entities
description: "Audit a website's Schema.org markup for named defects first, then fix the entity graph: schema vs visible content, dead types (FAQPage/HowTo rich results retired by Google), self-serving reviews, fragmented @id/sameAs, missing required properties, types outside Google's current search gallery. Then generate corrected JSON-LD from templates. Use when structured data is missing, fragmented, contradictory or promising what Google retired. Never invent facts/reviews/ratings; structured data makes a page eligible for rich results and declares/disambiguates the entity - it does not guarantee display, ranking, featured snippet or AI citation."
---

# Schema, Semantics and Entities — companion skill (defect auditor)

Book + AI Agent Skill. Companion to *Schema, Semantics and Entities* by Camillo Dantas.
**This skill audits first and generates second.** A generator that only emits
schema competes with free plugins; the value is finding what is wrong,
invisible, dead or lying on the site today.

## Honest thesis (never violate)
- Structured data makes a page **eligible** for rich results; Google does not
  guarantee display even when markup is correct (Search Central, general
  structured data guidelines).
- Google's generative-AI guide states structured data is **not required** for
  generative AI search and there is no special schema.org markup to add.
  Never sell schema as a citation/ranking mechanism. For other AI systems,
  say "not documented" instead of inventing a mechanism.
- **Featured snippet != rich result.** No markup requests a featured snippet;
  Google selects visible text. FAQ/HowTo markup does not create one.
- **The cemetery:** FAQ rich result restricted Aug 2023, ended for everyone
  2026-05-07, docs removed Jun 2026; HowTo deprecated Sep 2023. FAQPage is
  still valid schema.org vocabulary and FAQ as visible content still helps
  readers — but never present it as a SERP tactic. (Verify dates against
  Google's documentation changelog before quoting them to a client.)

## Inputs (ask only for what is missing; never guess)
Site URL(s)/HTML, language/country, true identity (names, official profiles,
logo), real products/services/prices if public, pages in scope.

## Phase 1 — Defect audit (always first, even if asked only to "add schema")
Extract every JSON-LD/microdata block per page and test, naming each defect
with severity (critical / major / minor) and evidence (page, block, field):
a) **Gallery check** — is each @type in Google's current search gallery
   (record verification date)? Outside = "semantics without rich result":
   may aid disambiguation, never sold as display.
b) **Required properties** — missing required property = ineligible; list them.
c) **Schema x visible** — every marked value must match visible page content:
   price, availability, dates, author, address, hours, FAQ text. Divergence
   is the critical defect class (price in schema != price on page,
   priceValidUntil expired, dateModified auto-bumped, invisible FAQ).
d) **Self-serving review** — AggregateRating/Review on the entity's own
   Organization/LocalBusiness is ineligible for stars (rule since 2019);
   legitimate stars belong to Product, SoftwareApplication, Course, Book etc.
   Flag stars on Organization/SaaS home and on the institution instead of the course.
e) **Identity fragmentation** — different @id per page for the same entity,
   name spelled differently across pages/profiles, sameAs to profiles the
   entity does not control or that do not resolve, generic author ("Redação"/"Team").
f) **Dead types as promise** — FAQPage/HowTo sold or reported as rich-result
   tactics; any type retired from the gallery still in a sales deck/report.
g) **Feed x schema** (e-commerce) — price/shipping/returns divergence between
   merchant feed, page and markup; invented or missing GTIN; AggregateOffer
   where Offer belongs.
Output: defect table (page | type | defect | severity | evidence | fix),
ordered by money proximity (e-commerce > SaaS > local high-ticket >
publisher > education), not alphabetically.

## Phase 2 — Fix: design the entity graph
- One canonical @id per entity (`https://example.com/#organization`,
  `#person-<slug>`, `#website`); other blocks reference by @id, never
  re-describe with drift. sameAs only to real, controlled profiles.
- Pick types by niche with `matriz-tipos-nicho.csv` (money-prioritized).
- Generate corrected JSON-LD from `templates/`; replace every placeholder;
  markup describes visible content only. **There is deliberately no FAQPage
  template** — see the cemetery above; keep FAQ as visible content.
- Frontier: this skill writes identity in valid code; who the entity is and
  external corroboration belong to the companion volume *Who AI Thinks You Are*.

## Phase 3 — Validate (blocking)
- Run `checklists/auditoria-defeitos.md` and `checklists/validacao-schema.md`.
- Parse every block as JSON; recommend Rich Results Test + schema.org
  validator; report results honestly — valid markup is eligibility, not a
  display/ranking/citation promise.

## Phase 4 — Report
Defect table with severities, entity graph map, corrected JSON-LD per page,
validation results, gallery verification date, and open items only the owner
can supply. Close with what to keep, what to remove, and what is costing money.

## Hard rules
Never invent facts, reviews, ratings, GTINs, credentials, prices or dates.
Never mark up invisible/misleading content. Never promise ranking, rich-result
display, featured snippet, AI citation, traffic or revenue.
