---
name: less-is-more-website
description: Audit and rebuild a page as a bare-bones HTML5/CSS/vanilla-JS website — performance budget, critical CSS, resource hints, defer/async, images/fonts, Core Web Vitals (LCP/INP/CLS), semantic HTML readable by Google and AI systems. Use when a page is heavy, slow, framework-bloated, or invisible in rendered HTML. Companion skill to "Less Is More: The Bare-Bones Website" by Camillo Dantas.
---

# Less Is More: The Bare-Bones Website — companion skill

Goal: the smallest page that still sells, explains and can be read — by a
human on a mid-range phone, by Google's renderer, and by an AI crawler that
may never run your JavaScript. No framework is required to achieve that.

> Honesty rule: this skill improves speed, renderability and readability.
> It does **not** promise ranking, citation, traffic or revenue. Anyone who
> promises those from performance work alone is selling a guarantee nobody
> controls.

## When to use

- Page weight, LCP or INP is over budget (see `spreadsheets/performance-budget.csv`).
- Content only exists after client-side JS runs (empty HTML shell).
- A landing page, article or product page can be static HTML + a little CSS/JS.
- You need a pre-launch performance/SEO/readability audit with evidence.

## Inputs to collect first

1. URL(s) and page type (home, landing, article, product, checkout entry).
2. Primary conversion action and the one message above the fold.
3. Current numbers if available: field CWV (CrUX/Search Console), lab
   (Lighthouse/PageSpeed), total transferred bytes, request count.
4. Constraints: CMS/hosting, must-keep scripts (analytics, consent, chat),
   brand fonts, legal copy. Never delete a must-keep script silently.

## Procedure

### 1. Audit before touching anything

Fill `spreadsheets/page-audit.csv`, one row per check, with evidence
(measured value + tool + date), not opinion. Minimum checks:

- HTML response: status, size (gzip/brotli), TTFB, cache headers.
- Rendered vs raw HTML: is the main text present in the raw HTML?
  (`curl -s URL | grep -i "<h1"` — if the H1 needs JS, that is finding #1.)
- Weight by type: HTML, CSS, JS, images, fonts, third parties; request count.
- Render-blocking resources in `<head>`; JS without `defer`/`async`.
- LCP element identity (usually hero image or H1) and what delays it.
- CLS sources: images/embeds without dimensions, late fonts, injected banners.
- INP risks: long tasks > 50 ms, heavy hydration, unthrottled handlers.
- Semantic structure: one `<h1>`, heading order, landmarks
  (`header/nav/main/article/footer`), alt text, link text, form labels.
- Metadata: title, meta description, canonical, Open Graph, structured data
  that matches visible content, `lang`, viewport, charset first in `<head>`.

### 2. Set the budget, then defend it

Copy `spreadsheets/performance-budget.csv` and adjust per page type.
Default starting budget for a content/landing page (compressed, initial load):

| Resource | Budget |
|---|---|
| HTML | ≤ 50 KB |
| Critical CSS (inlined) | ≤ 14 KB |
| Total CSS | ≤ 50 KB |
| Initial JS | ≤ 100 KB (aim ≤ 35 KB for content pages) |
| Hero image | ≤ 120 KB, modern format, correctly sized |
| Fonts | ≤ 2 families, ≤ 4 files, `font-display: swap` |
| Total initial transfer | ≤ 500 KB |
| Requests (initial) | ≤ 30 |
| Third-party JS | ≤ 50 KB, each one justified in writing |

A budget is a decision tool: exceeding it requires naming what is removed
or why this page is the exception. "The plugin added it" is not a reason.

### 3. First fold first (critical rendering path)

1. Inline critical CSS for above-the-fold only (`templates/critical-css.css`
   is a starting point, not a dump of the whole stylesheet). Load the rest
   asynchronously (`media="print" onload` pattern or preload-as-style) with
   a `<noscript>` fallback.
2. The LCP element must be discoverable in the initial HTML: a real
   `<img fetchpriority="high">` (not a CSS background, not JS-injected),
   preloaded only if it is not already early in the HTML.
3. No render-blocking JS. No webfont blocking text: `font-display: swap`
   (or `optional` for non-brand text) + `size-adjust` fallback metrics to
   keep CLS near zero.
4. Reserve space for everything: `width`/`height` or `aspect-ratio` on
   images, videos, embeds and ad/consent slots.

### 4. Resource hints — few, correct, early

Use `templates/resource-hints.html`. Rules:

- `preconnect` only to origins used in the first seconds (max ~2–3),
  with `crossorigin` for font origins.
- `preload` only for the LCP image and the one critical font file,
  with correct `as`, `type` and `imagesrcset`/`imagesizes` when responsive.
- `dns-prefetch` is the cheap fallback for later third parties.
- Never preload what the browser would discover just as fast; a wrong
  preload steals bandwidth from the LCP element.
- Speculation rules / prerender only for high-confidence next pages.

### 5. JavaScript: defer by default, async with intent

- `defer`: order preserved, runs after parsing — default for your own code.
- `async`: independent scripts only (analytics beacons), order not guaranteed.
- `type="module"` is deferred by default.
- Split by need: code for below-the-fold widgets loads on interaction or
  `IntersectionObserver`, not on page load.
- Keep handlers light: break long tasks (`scheduler.yield()` /
  `setTimeout` chunks), debounce scroll/resize, prefer CSS for animation
  (`transform`/`opacity`), respect `prefers-reduced-motion`.
- The page must work with JS disabled for its core message and CTA link.

### 6. Images and fonts

- Right size first (srcset/sizes), then format (AVIF/WebP with fallback),
  then compression. A 2400px hero on a 390px phone is waste, not quality.
- `loading="lazy"` + `decoding="async"` below the fold; never lazy-load
  the LCP image.
- Self-host fonts when licensing allows; subset to used glyphs/weights;
  one variable font often replaces four static files.
- Icons: inline SVG sprite or a few inline SVGs — not an icon font,
  not 30 separate PNGs.

### 7. Semantic, machine-readable HTML

Start from `templates/index.html`:

- One `<h1>` stating the page's subject; headings in order, no skipping
  for styling.
- Landmarks and real elements: `<nav>`, `<main>`, `<article>`, `<button>`
  for actions, `<a href>` for navigation (crawlable, keyboard-safe).
- Descriptive link text ("see the performance budget", not "click here").
- Structured data (JSON-LD) describing what is visibly on the page —
  `Article`/`Product`/`FAQPage` only when that content exists. Markup that
  contradicts visible content is spam, not SEO.
- Canonical, hreflang when localized, sitemap entry, robots rules that do
  not block CSS/JS needed to render.
- `llms.txt` snippet (`llms.txt` in this repo) as a courtesy map for AI
  systems — a supplement, never a substitute for readable HTML.

### 8. Measure like you mean it

- Lab: Lighthouse/PageSpeed (mobile, throttled) for diagnosis.
- Field: CrUX / Search Console CWV at the 75th percentile — targets
  LCP ≤ 2.5 s, INP ≤ 200 ms, CLS ≤ 0.1. Lab green + field red = field wins.
- Re-measure after every change; one change per measurement when diagnosing.
- Record before/after in `spreadsheets/page-audit.csv` with dates.

## Output format

Deliver: (1) audit table with evidence, (2) budget vs actual with the
overages named, (3) prioritized fix list (impact ÷ effort), (4) the rebuilt
page or diff, (5) before/after measurements. Separate measured facts from
recommendations. State plainly what was not tested.

## Anti-patterns (reject on sight)

- SPA shell for a content page; content invisible without JS.
- Preloading everything; preconnecting to 10 origins.
- Lazy-loading the hero; CSS-background LCP image.
- 6 font weights for 2 used styles; icon fonts; un-sized images.
- Third-party tag soup nobody can attribute to revenue or law.
- Chasing a 100 Lighthouse score while field CWV fails.
- Promising ranking/citation gains from speed alone.

## Files in this skill

- `README.md` / `README.pt-BR.md` / `README.es.md` — overview in EN/PT/ES.
- `CHECKLIST.md` — pre-launch checklist.
- `spreadsheets/performance-budget.csv` — budget template.
- `spreadsheets/page-audit.csv` — audit template.
- `templates/index.html` — minimal valid semantic page.
- `templates/critical-css.css` — above-the-fold CSS starter.
- `templates/resource-hints.html` — hints snippet with rules.
- `templates/app.js` — tiny deferred vanilla JS starter.
- `llms.txt` — llms.txt snippet for the site root.

Author: Camillo Dantas — companion to *Less Is More: The Bare-Bones Website*.
