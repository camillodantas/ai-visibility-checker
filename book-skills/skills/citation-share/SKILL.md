---
name: citation-share
description: Measure whether AI systems cite a brand. Runs a frozen prompt set across AI platforms, codes four events (mention, source citation, recommendation, accuracy) with explicit denominators, repeats each prompt, and reports rates with Wilson confidence intervals. Use when a user asks how often ChatGPT, Gemini, Perplexity, Claude, Copilot or AI Overviews mention, cite or recommend their brand versus competitors. Companion skill to the book "Citation Share" (AI Visibility Series Vol. 01) by Camillo Dantas.
version: 1.0.0
author: Camillo Dantas
license: MIT
---

# Citation Share — measure whether AI systems cite your brand

Companion skill to *Citation Share: Measuring Whether AI Systems Cite Your Brand*
(AI Visibility Series Vol. 01), by Camillo Dantas. This skill executes the
operational procedure. The book carries the full method, data and judgment.

**Hard rule: this skill measures. It never promises ranking, citation,
traffic or revenue.** Report rates with denominators and uncertainty, or do
not report them.

## The four events (code each answer separately)

1. **Mention** — the brand name appears in the answer text.
2. **Source citation** — the brand's own domain/URL is cited as a source.
   If the platform shows no sources for that answer, code `NA` and exclude
   it from the citation denominator. Never code `NA` as 0.
3. **Recommendation** — only on decision prompts ("who should I hire/buy"):
   the brand is named as a recommended option. Information prompts never
   enter this denominator.
4. **Accuracy** — factual claims about the brand are correct (name, offer,
   price, location, credentials). Code per claim; report correct/total.

Mention ≠ citation ≠ recommendation. A brand can be mentioned without being
cited, and cited without being recommended. Never merge the four into one
score without showing the components.

## Procedure

1. **Freeze the prompt set before measuring.** Write the prompts down,
   version them, and do not edit them mid-round. Mix decision prompts and
   information prompts; label each. A practical baseline is 50 prompts.
   Changing prompts between rounds destroys comparability — start a new
   baseline instead.
2. **Define the entity.** Brand name variants, official domain(s), and the
   competitor set, written down before the first run.
3. **Run each prompt on each platform, repeated.** AI answers vary run to
   run. Minimum 3 repetitions per prompt per platform. Record date, time,
   platform, model/version if shown, country/language settings, and whether
   the session was logged in. Full load example: 50 prompts × 6 platforms ×
   3 repetitions = 900 executions. Say the load out loud before starting;
   a smaller pilot (e.g. 12 prompts, 1 repetition) is a pilot, label it so.
4. **Code with the coding sheet** (`templates/coding-sheet.csv`). One row per
   execution. Code blind to previous rounds when possible.
5. **Aggregate with denominators.** For each platform and event:
   `rate = events / eligible executions`. Citation denominator excludes
   `NA`. Recommendation denominator includes decision prompts only.
6. **Report uncertainty.** Wilson score interval (95%) for every rate:

   ```
   p = events/n,  z = 1.96
   denominator = 1 + z²/n
   centre = (p + z²/(2n)) / denominator
   margin = z × sqrt(p(1−p)/n + z²/(4n²)) / denominator
   interval = centre ± margin
   ```

   Small n means wide intervals. A single run of 12 prompts cannot support
   a precise claim; say so.
7. **Classify presence per prompt:** consistent (event in ≥2 of 3
   repetitions), occasional (1 of 3), absent (0 of 3).
8. **Competitive share:** brand mentions ÷ mentions of the whole defined
   competitor set, same prompts, same round. State the set; changing the
   set changes the number.
9. **Report with the template** (`templates/reporting-template.md`):
   baseline version, dates, platforms, repetitions, denominators, rates
   with intervals, consistent/occasional/absent counts, accuracy errors
   listed verbatim, and what changed since the previous round.
10. **Interpret in layers, in this order:** can crawlers read the site →
    is the entity unambiguous → is there citable source material → is the
    brand recommended on decision prompts → are claims accurate. Fix the
    earliest broken layer first; later layers rarely compensate.

## Evidence discipline

- A web-search proxy is **not** Citation Share. Label proxies as proxies.
- One execution is an anecdote; repetitions make it a measurement.
- Screenshots of single answers are illustrations, never proof.
- If a platform cannot be verified in a round, write "not verified" —
  never carry an old number forward as current.

## Output contract

Deliver: (1) the coded sheet, (2) the report from the template,
(3) the three highest-leverage fixes in layer order, (4) the date and
prompt-set version for the next round. No outcome guarantees, ever.
