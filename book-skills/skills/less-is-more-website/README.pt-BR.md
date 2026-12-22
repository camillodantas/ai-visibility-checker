# Less Is More: The Bare-Bones Website — skill companheira

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

Skill executável para agente + templates para construir e auditar sites
rápidos e legíveis com HTML5, CSS e JavaScript vanilla — sem framework.
Companheira do livro *Less Is More: The Bare-Bones Website*, de Camillo Dantas.

**O que faz:** auditar a página com evidência, definir orçamento de peso,
inlinar CSS crítico, usar resource hints corretamente, aplicar defer/async
com intenção, corrigir imagens/fontes, atingir as metas de Core Web Vitals
(LCP ≤ 2,5 s, INP ≤ 200 ms, CLS ≤ 0,1 no percentil 75) e entregar HTML
semântico que Google e IAs leem sem executar seus scripts.

**O que não faz:** prometer ranking, citação, tráfego ou receita.
Velocidade e legibilidade removem obstáculos; não compram posições.

## Conteúdo

| Caminho | O quê |
|---|---|
| `SKILL.md` | A skill executável (procedimento, orçamentos, anti-padrões) |
| `CHECKLIST.md` | Checklist pré-lançamento |
| `spreadsheets/performance-budget.csv` | Modelo de orçamento por tipo de recurso |
| `spreadsheets/page-audit.csv` | Modelo de auditoria com colunas de evidência |
| `templates/index.html` | Página semântica mínima e válida |
| `templates/critical-css.css` | CSS inicial da primeira dobra |
| `templates/resource-hints.html` | Trecho de resource hints + regras |
| `templates/app.js` | JS vanilla mínimo com defer |
| `llms.txt` | Trecho de llms.txt para a raiz do site |

## Início rápido

1. Copie `templates/index.html` e troque o conteúdo de exemplo.
2. Inline só o CSS crítico necessário na primeira dobra.
3. Preencha a planilha de orçamento; apague até caber.
4. Rode o checklist; meça laboratório + campo antes de dizer "pronto".
