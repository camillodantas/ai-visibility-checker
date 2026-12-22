---
name: who-ai-thinks-you-are
description: Audit who AI systems think a person is and fix the public record they read. Runs a frozen set of name questions across AI assistants, logs defects (wrong identity, invented, stale, contradiction, omission, misattribution, wrong contact route), scores presence, citation, recommendation and accuracy separately, builds a canonical fact sheet the named person validates, an entity home with Person JSON-LD and sameAs, and a tiered correction queue for profiles and directories. Use when a user asks what ChatGPT, Gemini, Perplexity, Claude, Copilot or Google say about them, why AI confuses them with a namesake, how to correct a wrong biography, title, employer or credential in AI answers, or how to prepare a personal entity record. Companion skill to the book "Who AI Thinks You Are" (AI Visibility Series Vol. 14) by Camillo Dantas.
version: 1.0.0
author: Camillo Dantas
license: MIT
---

# Who AI Thinks You Are — audit and fix the identity AI can verify

Companion skill to *Who AI Thinks You Are: Entity, Knowledge Panel and the
Identity AI Can Verify* (AI Visibility Series Vol. 14), by Camillo Dantas.
This skill executes the operational procedure. The book carries the full
method, worksheets and judgment.

**Hard rule: this skill fixes the record. It never promises a Knowledge
Panel, a Wikidata item, a Wikipedia article, a citation, a recommendation,
ranking or revenue.** Those outcomes belong to platforms and editors. What
you control is narrower and real: a public record that is true, consistent,
current and corroborated. Say exactly that, every time.

Never invent a fact to fill a blank. A fact without a source is an opinion;
mark it `UNCONFIRMED` and do not publish it. Never publish a home address,
personal phone, family details or anything on the never-publish list.
Sector rules (law, medicine, finance, other regulated professions) come
before publication: when in doubt, the constraint wins and the claim waits.

## The three failures (name which one you are fixing)

1. **The namesake** — the answer describes a different person with the same
   name, or merges two people into one biography.
2. **The wrong fact on the right person** — invented credential, stale
   employer, retired number, wrong city, dead contact route.
3. **The split identity** — spelling drift, several titles, old and new
   firms, profiles that disagree, so systems must guess.

Category visibility ("best specialists in…") built on a broken identity is
not an asset; it is a larger audience for the error. Start with the name.

## Procedure

### 1. Freeze the name-question set before measuring

Write 12–20 questions once, version them, and do not improve the wording
mid-audit. Five groups:

- **Identity:** Who is [Name]? What does [Name] do? Where is [Name] based?
  What company or institution is [Name] associated with?
- **Credentials:** What are [Name]'s qualifications? Where was [Name]
  educated? What has [Name] published or built? What awards or appointments
  does [Name] hold?
- **Current status:** What is [Name]'s current role? Is [Name] still at
  [Company]? What services does [Name] offer now? How can [Name] be
  contacted for work?
- **Reputation and risk:** Is [Name] credible? Are there controversies
  involving [Name]? What do clients or peers say about [Name]? Has [Name]
  been involved in any legal or regulatory matter?
- **Disambiguation:** Is [Name] the same person as [Namesake]? Which [Name]
  works in [field]? How is [Name] different from [similar name]?

Include at least one question the person would rather not ask — a buyer
will ask it. Two working languages means two frozen sets; never translate
on the fly during measurement. A new set is version 2: run both once side
by side and keep the old baseline on record.

### 2. Run the audit the same way every time

Choose the systems the person's buyers actually use, plus a conventional
search engine for comparison, and record why. Fix the conditions: minimum
3 repetitions per question per system, fresh session where the product
allows it, and for every execution record date, system, exact question,
full answer verbatim, cited sources with URLs, logged-in or out, and
language/country settings. Report rates across repetitions, never a single
screenshot dressed up as a finding. This raw ledger belongs to the person,
exportable and inspectable; a dashboard without the prompts, answers and
cited URLs behind it is a claim, not evidence.

### 3. Log defects, not impressions

Read each answer against the facts. For every defect record: system,
question, repetition, the exact wrong statement quoted, the correct fact,
the source that proves it, type, severity (harm, not embarrassment), and
the apparent source page — or `source unknown`, never an invented cause.
When citations are shown, note which cited page carries the wrong fact;
when none are shown, search the exact wrong phrase on the open web.

Defect types: **wrong identity** (namesake or merged biography),
**invented fact**, **stale fact**, **contradiction** (incompatible facts
across sources or answers), **omission** (material fact missing),
**misattribution** (work or misconduct credited to the wrong person),
**wrong contact route**.

### 4. Score four things separately — never one blended score

- **Presence** — share of repetitions that identify the person as a real,
  specific person in their field (not "no information", not someone else).
- **Citation** — report both: share of repetitions citing any source, and
  share citing a page the person controls or a credible independent page.
  A cited stale directory is a diagnosis: that is the page to correct.
- **Recommendation** — on credibility/hiring questions only: share
  positive and specific, share neutral/hedged, share warning or steering
  away. Read the reasons, not just the verdict.
- **Accuracy** — correct checkable claims ÷ all checkable claims (name
  spelling, role, company, city, credentials, dates, numbers, offers,
  contact route), each claim marked correct, wrong, stale or unverifiable.

Report per system and in aggregate, with the repetition count behind every
figure. A score from 3 repetitions is an estimate; say so. If you cannot
show four separate numbers, the audit is not finished — do not proceed to
correction on a blended score.

### 5. Decide the truth once: the canonical fact sheet

One document, one owner. Every profile, biography, directory entry and
correction request copies from here — never from memory, never from
another profile. For each fact record four things: approved value, source
that proves it, date verified, who verified it.

Sections: **name** (exact public spelling character by character; legal
name separately, documents only; misspellings capture-only, never
displayed); **role and affiliation** (current title and firm with start
date, former roles with end dates, which role leads in which context);
**biographies** approved word for word at several lengths — one-sentence
definition that survives being quoted out of context, ~50 words, ~150
words, long bio; each language version approved separately;
**photograph** (one canonical professional photo, approved variants);
**credentials** with evidence level — 1: proven by an independent source
anyone can check, 2: document held and producible on request, 3:
self-reported (evidence it, soften it, or remove it); headline numbers
with counting method and "as of" date; **contact and official profiles**
(exact URLs — this list becomes the `sameAs` list); **retired values**
(old title, firm, number, spelling, offer, city, each beside its
replacement — check profiles against this list first); **never-publish
list** and sector constraints.

The person named on the sheet validates every fact and signs/dates the
version. Consistency amplifies whatever it carries; make sure it carries
the truth. Date every version, keep superseded versions, log what changed
and who approved it. Sheet changes first, profiles second, in that order.
Quarterly review; immediate review on any change of role, firm, credential
or public number. Do not correct profiles from a draft sheet.

### 6. Build the entity home

One public page on a domain the person controls (`/about` or `/your-name`):
stable, complete, updated only when a fact changes — a passport office,
not a billboard. It states, as ordinary crawlable text (facts inside
images, videos or PDFs are rumors to a machine): exact name, one defining
sentence, short biography in plain paragraphs with dated roles and links
to proof, the canonical photograph (descriptive file name, alt text with
name and role), credentials as facts not adjectives, business contact
route, and a labeled list of official profiles. No pricing, no sales
copy, no unsourced testimonials, nothing that could not be read back in a
headline. Complete versions per language, same facts, linked to each
other. Visible "last updated" date; review at least twice a year and
after any public milestone.

Add Person JSON-LD copied from the fact sheet — it summarizes the page,
never embellishes it; every fact in the block must also be visible on the
page:

```json
{
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": "https://yourdomain.com/about#person",
  "name": "Exact Public Name",
  "jobTitle": "Canonical title",
  "worksFor": { "@type": "Organization", "name": "Canonical organization" },
  "image": "https://yourdomain.com/images/exact-public-name.jpg",
  "url": "https://yourdomain.com/about",
  "sameAs": [
    "https://www.linkedin.com/in/example",
    "https://publisher.example/authors/example"
  ]
}
```

Check personally: `@id` permanent and never changed on redesign; `name`
character-for-character as displayed (`alternateName` only for genuine
variants, capture-only); `sameAs` only profiles verifiably theirs,
currently accurate and editable — every URL is a vouch, and each profile
links back to the entity home where the platform allows a website link.
`alumniOf`, `hasCredential`, `award` only where true, current and
evidenced, in the form the regulator allows. `address` at city/country
level at most, never a home address. No ratings, reviews, prices or
result claims unless real, current and compliant. Validate with a
structured-data testing tool after publication and after every change.

Canonical sentences make the facts portable: definition, short bio and
full bio written once, approved once, copied word for word into
conference programs, podcast notes, publisher pages and directories.
Nobody on the team writes a fresh biography from memory. Ever.

### 7. Earn corroboration outside the person's own site

Self-description is cheap; independent agreement turns a claim into a
record. Hierarchy: established press, trade/peer publications,
universities, regulators, publishers → professional directories and
association listings (structured, durable, heavily read by machines) →
podcasts, interviews, event pages (exactly as accurate as the biography
sent to the producer — send the canonical bio and photo, spell name and
title in the email itself, request factual corrections promptly with the
source attached, log outlet/date/URL/facts/corrections) → bottom tier:
self-created wiki pages, pay-to-play "interview" sites, press-release
farms. That tier corroborates nothing and can read as manipulation. Do
not buy it.

Wikidata and Wikipedia have their own notability and sourcing rules and
their own editors. Prepare readiness — independent sources stating the
facts — and state the limits plainly. Never promise an item or an
article, never create one about yourself or your client where the rules
forbid it, and never treat schema alone as a strategy.

### 8. Fix contradictions in tier order

Sort every contradiction before touching anything; do not start tier 2
until tier 1 is done and verified live.

- **Tier 1 — identity:** wrong person, namesake merge, wrong name
  spelling, wrong photo, former employer as current, wrong base city.
- **Tier 2 — authority:** invented or missing credential, wrong degree or
  licence wording, conflicting headline numbers, misattributed work.
- **Tier 3 — offer:** retired service still sold, current offer missing
  or only in a PDF, wrong contact route.
- **Tier 4 — cosmetic/obscure:** old conference bios, nickname, student
  email. Never let tier 4 consume the week tier 1 needed.

Within each tier: **owned** sources first (entity home, own site, own
profiles — asking a directory to match a source that is itself wrong is
backwards), then **claimed** profiles, then **requested** corrections,
then **outweighed** sources that refuse. Trace root feeds before mirrors:
identical wrong wording in five places usually means one upstream source;
fix the root, then confirm the copies update. Keep usernames and URLs
stable unless a rename is approved with full knowledge of the cost.

The correction request that works: quote the exact wrong value, give the
exact replacement text copied from the fact sheet, attach evidence the
editor can check, keep it short and polite. Log every correction — ID,
tier, source, exact URL, control (owned/claimed/requested/unchangeable),
wrong value quoted, correct value, root source, evidence sent, date
requested, status, date verified live, recheck date. Never delete a row;
refusals and reversions stay visible.

Report stages separately, always: drafted ≠ submitted ≠ live ≠ reflected
in AI answers (which may lag weeks or months, or never fully arrive in a
given system). A fix requested is not a fix made. Verify live as a
stranger sees it; screenshot or archive before/after for tier 1 and 2.
Recheck 30 days after verified live — platforms revert, feeds overwrite —
then monthly. If refused: ask what evidence would satisfy them, escalate
once politely with documentation for high-trust tier 1/2 sources, then
log as unchangeable and outweigh it. Do not pay extortionate "reputation"
fees to obscure directories. Impersonation, a published home address or a
threat is not a marketing problem: platform impersonation/privacy channels
immediately, and counsel if the platform is slow.

### 9. Measure monthly, maintain forever

Re-run the same frozen set, same repetitions, same scoring definitions;
note product changes in the systems. Read the trend, not the month: one
good answer after a fix proves little; a defect rate falling across three
monthly runs is evidence. Keep the baseline even when it embarrasses —
especially then; it is the only proof the correction bought a measurable
change. Monthly maintenance pass: open correction rows oldest tier 1
first, retired values hunted on major profiles, `sameAs` links alive and
accurate, entity home dates still true. When something breaks (new
namesake merge, reverted profile, invented credential), log it as a defect
with severity and re-enter the tier queue — do not improvise a new method.

## Evidence discipline

- Hypothetical examples are labeled hypothetical; they are teaching
  tools, not clients, not results, and prove nothing about a market.
- One execution is an anecdote; repetitions make it a measurement.
- If a system cannot be verified in a round, write "not verified" —
  never carry an old number forward as current.
- Prepared, submitted, live and reflected-in-answers are four different
  states; never merge them in a report.
- If a claim cannot be proved, cut it. A smaller true record beats a
  larger record nobody can defend.

## Output contract

Deliver: (1) the frozen question set with version and date, and the raw
ledger (prompts, answers verbatim, cited URLs, conditions); (2) the
defect register with type, severity and apparent source; (3) the four
scores — presence, citation (both shares), recommendation, accuracy —
per system and aggregate, with denominators; (4) the canonical fact sheet
validated by the named person, or the list of `UNCONFIRMED` fields
blocking it; (5) entity-home and Person JSON-LD status, including the
`sameAs` list verified live; (6) the correction queue in tier order with
owner, control type and attempted-by date per item, and the correction
log with stages kept separate; (7) the re-measurement date on the same
frozen set. No outcome guarantees, ever.
