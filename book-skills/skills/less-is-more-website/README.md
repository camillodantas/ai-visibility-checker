# Less Is More: The Bare-Bones Website — companion skill

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

An executable agent skill + templates for building and auditing fast,
readable websites with plain HTML5, CSS and vanilla JavaScript — no
framework required. Companion to the book *Less Is More: The Bare-Bones
Website* by Camillo Dantas.

**What it does:** audit a page with evidence, set a performance budget,
inline critical CSS, use resource hints correctly, defer/async JS with
intent, fix images/fonts, hit Core Web Vitals targets (LCP ≤ 2.5 s,
INP ≤ 200 ms, CLS ≤ 0.1 at the 75th percentile) and ship semantic HTML
that Google and AI systems can read without running your scripts.

**What it does not do:** promise ranking, citation, traffic or revenue.
Speed and readability remove obstacles; they do not buy positions.

## Contents

| Path | What |
|---|---|
| `SKILL.md` | The executable skill (procedure, budgets, anti-patterns) |
| `CHECKLIST.md` | Pre-launch checklist |
| `spreadsheets/performance-budget.csv` | Budget template by resource type |
| `spreadsheets/page-audit.csv` | Audit template with evidence columns |
| `templates/index.html` | Minimal valid semantic page |
| `templates/critical-css.css` | Above-the-fold CSS starter |
| `templates/resource-hints.html` | Resource-hints snippet + rules |
| `templates/app.js` | Tiny deferred vanilla-JS starter |
| `llms.txt` | llms.txt snippet for the site root |

## Quick start

1. Copy `templates/index.html`, replace the placeholder content.
2. Inline the critical CSS you actually need above the fold.
3. Fill the budget spreadsheet; delete until you fit it.
4. Run the checklist; measure lab + field before calling it done.
