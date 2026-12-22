# Schema, Semantics and Entities — companion skill

**BOOK + AI AGENT SKILL** · **LIVRO + SKILL DE AGENTE IA** · **LIBRO + SKILL DE AGENTE IA**

Companion executable skill for the book *Schema, Semantics and Entities* by
Camillo Dantas (AI Visibility Series). It helps an AI agent audit defects in a site's schema (schema vs visible, dead types,
self-serving reviews), then fix its entity graph: Schema.org JSON-LD with stable `@id`s, `sameAs` identity
links, and a type-by-niche matrix — Structured data makes pages eligible for rich results and declares/
disambiguates the entity; it does not guarantee display, ranking,
featured snippet or AI citation, and Google states it is not required
for generative AI search. No invented facts, reviews or ratings.

## Contents
- `SKILL.md` — executable agent instructions (audit → graph → validate)
- `templates/` — JSON-LD templates (entity graph, Product, Article, LocalBusiness, BreadcrumbList; deliberately no FAQPage template — dead rich result)
- `matriz-tipos-nicho.csv` — Schema type × niche matrix (worksheet)
- `checklists/auditoria-defeitos.md` — defect audit (run first)
- `checklists/validacao-schema.md` — pre-publish validation checklist
- `llms.txt` — machine-readable summary

## Use
Point your AI agent at `SKILL.md`, give it the site URL and the true facts
(name, profiles, products), and review every generated block before publishing.
Placeholders like `https://example.com/#organization` must be replaced with
real, verifiable values. Never publish markup that describes content the page
does not show.
