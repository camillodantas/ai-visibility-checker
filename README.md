<p align="center"><img src="assets/banner.svg" alt="AI Visibility Checker" width="100%"></p>

<h1 align="center">AI Visibility Checker</h1>

<p align="center"><strong>Paste a public URL. See whether AI crawlers can read the page.</strong><br><strong>Scores stay separate. Each test shows its evidence.</strong></p>

<p align="center"><a href="LICENSE"><img alt="License: MIT" src="https://img.shields.io/github/license/camillodantas/ai-visibility-checker"></a> <a href="https://github.com/camillodantas/ai-visibility-checker/stargazers"><img alt="Stars" src="https://img.shields.io/github/stars/camillodantas/ai-visibility-checker"></a> <a href="https://github.com/camillodantas/ai-visibility-checker/commits"><img alt="Last commit" src="https://img.shields.io/github/last-commit/camillodantas/ai-visibility-checker"></a></p>

<p align="center"><strong>English</strong> · <a href="README.pt.md">Português</a> · <a href="README.es.md">Español</a></p>

Live: https://checker.camillodantas.com (EN / PT-BR). Free. No login.

## What it does

| Check | What you get |
|---|---|
| Crawlability | 13 named AI crawlers read from robots.txt with RFC 9309 longest-match rules |
| AI Readability | Title, H1, canonical, JSON-LD, Open Graph and llms.txt checked on the page |
| Trust signals | Author and entity signals read from the page itself |
| Confidence | Share of checks the evidence could settle. Unknown never counts as failure |

## Compared with a plain score page

| | Plain score page | This repository |
|---|---|---|
| Number | One blended grade | Separate scores with evidence per test |
| Unknown | Counted as failure | Labeled unknown, never as failure |

## How it works

```mermaid
flowchart LR
  A[Public URL] --> B[Crawler rules]
  B --> C[Page evidence]
  C --> D[Separate scores]
  D --> E[Fix-first list]
```

## Try it

```bash
python3 -m http.server
npm test
```
The test suite holds 58 tests across the core modules, as stated in the current README. A 50-site SaaS benchmark ships with raw data in `benchmark-50.json`.

## Use it now

Open https://checker.camillodantas.com and paste a public URL. The result lists each check with its evidence. Unknown stays labeled unknown.

To run the code yourself, clone the repository and run the suite. It works offline.

```bash
npm test
```

Real output from a local run on 2026-12-21, trimmed:

```text
16 tests green
5 rescue tests green
8 eeat/explain tests passed
11 saas tests green
```

The full suite holds 58 tests. All of them passed in that run.

## Limits

This tool measures readiness. It does not measure truth. It offers no ranking promise and no citation promise.

## Author

[Camillo Dantas](https://camillodantas.com) works on SEO for AI systems. He leads Success Makers. He created Citation Share and LLM Seeding. He wrote *SEO para Inteligências Artificiais*.

## License

MIT. See [LICENSE](LICENSE).
