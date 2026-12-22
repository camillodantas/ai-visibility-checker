# Core Web Vitals checklist — per template, before calling it done

Template: __________  URL sample: __________  Date: __________  Owner: __________

## Field verdict (p75, mobile and desktop separately)

- [ ] LCP p75 ≤ 2.5 s (source/window/date recorded in the CSV)
- [ ] INP p75 ≤ 200 ms (no FID reported anywhere)
- [ ] CLS p75 ≤ 0.1
- [ ] All three good = pass; two good + one poor = fail, stated as fail
- [ ] URLs without field data labeled as such (origin/RUM fallback named)

## CLS / monetization

- [ ] Every ad slot reserves space (`min-height`/`aspect-ratio`), tested with ads filling
- [ ] Images/embeds have `width`/`height` or `aspect-ratio`
- [ ] Nothing injected above existing content (banners, consent, promos)
- [ ] Fonts: `font-display: swap` + size-adjusted fallback, ≤ 2 families
- [ ] Viewability measured before/after (≥50% pixels, ≥1 s display)

## LCP

- [ ] LCP element identified and present in initial HTML
- [ ] Hero is a real `<img fetchpriority="high">`, sized, modern format, not lazy-loaded
- [ ] Critical CSS inlined; render-blocking resources justified or removed
- [ ] TTFB checked (cache/CDN/server) before image micro-optimization

## INP

- [ ] Long tasks > 50 ms on interaction paths identified and broken up
- [ ] Non-critical/third-party JS deferred or loaded on interaction
- [ ] Tap gives immediate visual feedback even when work finishes later
- [ ] Worst interactions measured, not the average click

## Readability for search + AI

- [ ] H1 and main text in raw HTML (no JS required to read the page)
- [ ] One H1, ordered headings, landmarks, alt text, descriptive links
- [ ] Canonical, `lang`, structured data matching visible content

## Experiment + honesty

- [ ] Baseline row exists before the change; hypothesis written down
- [ ] Guardrails watched: revenue/session, viewability, conversion
- [ ] Read date respects the 28-day CrUX window (RUM labeled as RUM)
- [ ] Claims labeled official / case study / correlation / hypothesis
- [ ] No ranking/citation/revenue promise anywhere in the report
