# AI Visibility Checker — Citation Rescue OS

## Featured research

**[The Camillo Dantas Autonomous Agent Consciousness & Self-Evolution Protocol](https://github.com/camillodantas/camillodantas/tree/main/autonomous-agent-consciousness-self-evolution-protocol)** — an open research protocol in 87 phases on fractal AI self-improvement, independent validation and artificial consciousness (category C: not proven, never claimed). Study page: https://camillodantas.com/research/fractal-self-improvement/


**Live:** https://checker.camillodantas.com · App: https://checker.camillodantas.com/checker.html (EN / PT-BR)

Free, no-login check: **can AI crawlers read your site, and is it ready to be
cited by AI answers?** Paste a public URL and get separated scores, evidence
per test, and a fix-first list ordered by impact — in seconds.

## Scores (separate, never one hidden number)

- **Crawlability** — 13 AI crawlers (GPTBot, OAI-SearchBot, ChatGPT-User,
  ClaudeBot, Claude-SearchBot, PerplexityBot/User, Google-Extended,
  Applebot-Extended, meta-externalagent, CCBot, Bytespider, cohere-ai) in
  robots.txt (RFC 9309 longest-match), meta/header noindex, sitemap declared
  and live, HTTPS and clean URLs.
- **AI Readability** — title, meta description, single H1, canonical, parsed
  JSON-LD types/author, Open Graph, llms.txt, readable text volume.
- **Trust & Authority (E-E-A-T)** — author/entity signals, about/contact,
  structured data identity.
- **Confidence** — share of checks verifiable from the evidence. Unknown
  (CORS/network/unreadable page) is **never counted as failure**; low
  confidence is labeled provisional, and an unreadable page gets
  "not enough evidence", not a fake grade.

Methodology is public and auditable (`methodology.html`): exact formula,
weights, thresholds and grade bands. A 50-site SaaS benchmark ships with raw
data (`benchmark-50.json`).

Measures **readiness, not truth, ranking, or guaranteed citation.**

## App experience

App-style shell (same design system as
[TrustLens](https://trustlens.camillodantas.com)): bottom navigation,
onboarding, result on its own screen, local history, share/deep-link
(`?url=`), embeddable badge, public API + embed docs, installable PWA with
honest offline behavior (saved reports keep their date; a new check needs
network).

**Assistive AI (Groq)**, server-side only, explains measured findings citing
the evidence — it never changes a score. Without a key, a labeled local
fallback explains instead.

## Run / test

```bash
python3 -m http.server        # static pages
npm test                      # 58 tests across core modules
```

Server-side `/api/check?url=...` is SSRF-safe (private IPs blocked, redirects
re-validated, timeout/size cap, rate limit). Optional assistive AI: set
`GROQ_API_KEY` as a server-side secret (see `.env.example`); never commit a
real key.

## Author

[Camillo Dantas](https://camillodantas.com) — SEO-for-AI specialist, CEO of
Success Makers, creator of Citation Share™ and LLM Seeding™, author of
*SEO para Inteligências Artificiais* (1,000+ WordPress plugins, 3,000+ students).
[LinkedIn](https://www.linkedin.com/in/camillodantas)

Related open project: [Open Citation Share](https://github.com/camillodantas/open-citation-share).

## License

MIT — see [LICENSE](LICENSE).
