# Core Web Vitals report — [site] — [date]

Companion to *Core Web Vitals That Pay* by Camillo Dantas (the P75 Method).
Every number below carries source + window + date. Claims are labeled
**official / case study / correlation / hypothesis**. No ranking, citation
or revenue outcome is promised by this work.

## 1. Field verdict (p75)

| Template | Form factor | LCP (≤2.5 s) | INP (≤200 ms) | CLS (≤0.1) | Verdict | Source / window / date |
|---|---|---:|---:|---:|---|---|
|  | mobile |  |  |  | pass/fail | CrUX, 28 d,  |
|  | desktop |  |  |  | pass/fail | CrUX, 28 d,  |

URLs without field data: [list, and fallback used — origin data or RUM].

## 2. Leaks found (money order)

1. [CLS from ad slots / LCP element delayed by X / INP long task Y] —
   evidence: [measured value, tool, date]; money at stake: [viewable
   impressions / conversion / revenue per session, measured or hypothesized].

## 3. Fixes shipped

| Date | Template | Change | Hypothesis | Guardrails watched |
|---|---|---|---|---|
|  |  |  |  | revenue/session, viewability, conversion |

## 4. Result (read after the window rolled)

| Metric | Baseline p75 | After p75 | Δ | Money Δ (measured) | Label |
|---|---:|---:|---:|---|---|
| LCP |  |  |  |  |  |
| INP |  |  |  |  |  |
| CLS |  |  |  |  |  |

If a metric improved and money did not (or the reverse), say so plainly and
note confounders: seasonality, traffic mix, ad demand, other releases.

## 5. AI-citation readability

- Main text in raw HTML: yes/no (evidence: `curl` check, date)
- Semantic structure / canonical / structured data matching visible content:
- What still blocks rendering or reading by search/AI crawlers:

## 6. Next step

[One fix, owner, date, expected metric movement labeled as hypothesis, and
the read date when field data will judge it.]
