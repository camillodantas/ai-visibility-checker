---
name: core-web-vitals
description: Measure, diagnose and fix Core Web Vitals (LCP, INP, CLS) in the field at p75, protect monetization (ad viewability, conversion) and AI-citation readability, and prove the result with a baseline/experiment ledger. Use when a page fails CWV in Search Console/CrUX, ads shift layout, taps feel dead, or revenue leaks on slow templates. Companion skill to "Core Web Vitals That Pay" by Camillo Dantas.
---

# Core Web Vitals That Pay — companion skill (the P75 Method)

Goal: close the three leaks bad Core Web Vitals open at once — (1) weaker
competitiveness when content ties on relevance, (2) fewer pageviews, less
viewable ad inventory and lower conversion, (3) content that search engines
and AI systems struggle to render, read and cite. Fix with minimal
HTML/CSS/JS, measure in the field (p75), prove with an experiment.

> Honesty rule: this skill improves field metrics, viewability and
> readability. It does **not** promise ranking, AI citation, traffic or
> revenue. Core Web Vitals are used by Google's ranking systems, but good
> scores do not guarantee top rankings (Google Search Central, "Understanding
> Core Web Vitals and Google search results"). Label every claim:
> **official / case study / correlation / hypothesis**.

## Thresholds (field, p75, mobile and desktop separately)

| Metric | Good | Needs improvement | Poor |
|---|---:|---:|---:|
| LCP — Largest Contentful Paint | ≤ 2.5 s | > 2.5–4.0 s | > 4.0 s |
| INP — Interaction to Next Paint | ≤ 200 ms | > 200–500 ms | > 500 ms |
| CLS — Cumulative Layout Shift | ≤ 0.1 | > 0.1–0.25 | > 0.25 |

A page passes only when **all three** are good at the 75th percentile of real
visits (CrUX / Search Console / RUM). Lab scores (Lighthouse/PageSpeed lab)
are diagnosis, not the verdict: lab ≠ field. INP replaced FID on 2024-03-12;
never report FID as a current Core Web Vital.

## Inputs to collect first

1. URL set by template (home, article, product, category, landing) — CWV is
   assessed per page; template fixes scale, one-off fixes do not.
2. Field data: CrUX/Search Console p75 per metric, per form factor, 28-day
   window, with the date pulled. If a URL has no field data (low traffic),
   say so and use origin-level data or RUM — never substitute lab silently.
3. Monetization surface: ad slots (sizes, lazy-load, refresh), affiliate/
   checkout/lead actions, primary conversion and its current rate.
4. Constraints: CMS/hosting, must-keep third parties (ads, consent,
   analytics, chat), brand fonts. Never remove a revenue script silently —
   price its cost in ms/CLS first, then decide with the owner.

## Procedure

### 1. Baseline before touching anything

Copy `templates/baseline-experiment.csv`. One row per URL × metric × form
factor: p75 value, verdict, source, window, date. Add the money columns:
sessions, pageviews/session, viewable impressions (≥50% of pixels for ≥1 s
display — MRC/Active View), conversion rate, revenue/session if available.
No baseline row = no claim of improvement later.

### 2. Diagnose by metric, in money order

**CLS first when ads are present** (it destroys viewability and trust):
reserve space for every ad slot, image, embed and banner (`width`/`height`
or `aspect-ratio`, `min-height` on ad containers); never inject content above
existing content; `font-display: swap` with size-adjusted fallbacks; test
with ads actually filling — an empty slot in staging hides the shift. Note:
iframe behavior counts toward the host page, so a third-party ad that shifts
layout worsens the publisher's CLS.

**LCP**: identify the LCP element (usually hero image or H1). It must be in
the initial HTML as a real `<img fetchpriority="high">` (not a CSS background,
not JS-injected), correctly sized, modern format, preloaded only if it is
truly the LCP. Cut render-blocking CSS/JS, inline critical CSS, fix TTFB
(cache, CDN, server) before micro-optimizing images.

**INP**: find long tasks (> 50 ms) and heavy handlers on the main thread.
Break up work (`yield`/`setTimeout`/`scheduler`), defer non-critical JS,
remove or delay third parties until interaction, keep the visual response to
a tap immediate even if the work finishes later. Measure the worst
interactions, not the average click.

### 3. AI-citation readability pass (same fixes, second ruler)

- Main text present in the raw HTML (`curl -s URL | grep -i "<h1"`): if the
  headline needs client-side JS, many AI crawlers never see it.
- Semantic structure: one `<h1>`, ordered headings, landmarks, descriptive
  link text, alt text, `lang`, canonical, structured data matching visible
  content.
- Fast, stable pages are easier to render and quote; that raises the
  *chance* of being read and cited. It never guarantees citation.

### 4. Experiment, not opinion

One change set per experiment row in the CSV: hypothesis, pages/templates
affected, ship date, guardrail metrics (revenue/session, viewability,
conversion must not drop), read date (allow the 28-day CrUX window to roll;
use RUM for faster reads and label it). Compare like with like: same form
factor, same window length, note seasonality/traffic-mix changes. If the
metric improves and money does not, report both — that is a result, not a
failure to hide.

### 5. Report

Use `templates/report-template.md`. Every number carries source + date +
window. Separate: field verdict (pass/fail per metric), what changed, money
effect measured vs hypothesized, next fix in money order.

## Anti-patterns (reject on sight)

- "Score 100 in Lighthouse = passed Core Web Vitals." (Lab ≠ field.)
- Promising ranking, citation or revenue from a CWV fix.
- Quoting a vendor case study ("+42% conversions") as the reader's expected
  result.
- Lazy-loading the LCP image; preloading everything; reserving no space for
  ads; testing CLS with ad blockers on.
- Deleting consent/analytics/ads to win a metric without pricing the loss.
- FID reported as a current metric; averages reported instead of p75.

## Output

Baseline/experiment CSV filled, checklist (`CHECKLIST.md`) signed per
template, and a report that a publisher can act on: verdict, leaks found,
fixes shipped, money measured, next step with owner and date.
