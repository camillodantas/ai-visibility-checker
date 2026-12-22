# Pre-launch checklist — Less Is More website

Check only with evidence (measurement, screenshot, validator). "Looks fine"
is not a check.

## HTML / readability
- [ ] `<!doctype html>`, charset first in `<head>`, `lang` correct, viewport set
- [ ] One `<h1>`; headings in order; landmarks header/nav/main/footer
- [ ] Main text present in raw HTML (works with JS disabled)
- [ ] Title + meta description unique; canonical correct; OG tags present
- [ ] JSON-LD matches visible content; validated, no invented ratings/reviews
- [ ] Alt text on informative images; empty alt on decorative ones
- [ ] Link text descriptive; buttons are `<button>`, navigation is `<a href>`
- [ ] Form fields have `<label>`; focus visible; keyboard path works

## Performance budget
- [ ] Total initial transfer within budget (see spreadsheet)
- [ ] Critical CSS inlined ≤ 14 KB; rest loaded async with noscript fallback
- [ ] No render-blocking JS; own code `defer`, independent tags `async`
- [ ] LCP element is a real `<img fetchpriority="high">` in initial HTML
- [ ] Hero not lazy-loaded; below-fold images `loading="lazy"`
- [ ] All images/embeds have width+height or aspect-ratio (CLS guard)
- [ ] srcset/sizes correct; AVIF/WebP with fallback; hero ≤ budget
- [ ] Fonts: ≤ 2 families, subset, `font-display: swap`, fallback metrics set
- [ ] Resource hints: ≤ 2–3 preconnects, preload only LCP + critical font
- [ ] Every third-party script justified (revenue or legal) in writing

## Core Web Vitals (field, 75th percentile)
- [ ] LCP ≤ 2.5 s
- [ ] INP ≤ 200 ms
- [ ] CLS ≤ 0.1
- [ ] Lab (mobile throttled) run recorded with date and URL

## SEO / AI readability
- [ ] Robots does not block CSS/JS needed to render
- [ ] Sitemap includes the URL; hreflang set when localized
- [ ] llms.txt at root, links resolve
- [ ] No promise of ranking/citation anywhere in copy or report

## Resilience
- [ ] Page core message + CTA usable with JS off and CSS off
- [ ] `prefers-reduced-motion` respected
- [ ] 360px wide: no horizontal scroll, tap targets ≥ 44px
- [ ] Tested on a mid-range Android profile, not only desktop fibre
