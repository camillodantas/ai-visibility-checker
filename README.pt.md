<p align="center"><img src="assets/banner.svg" alt="AI Visibility Checker" width="100%"></p>

<h1 align="center">AI Visibility Checker</h1>

<p align="center"><strong>Cole uma URL pública. Veja se os crawlers de IA leem a página.</strong><br><strong>As notas ficam separadas. Cada teste mostra a evidência.</strong></p>

<p align="center"><a href="LICENSE"><img alt="License: MIT" src="https://img.shields.io/github/license/camillodantas/ai-visibility-checker"></a> <a href="https://github.com/camillodantas/ai-visibility-checker/stargazers"><img alt="Stars" src="https://img.shields.io/github/stars/camillodantas/ai-visibility-checker"></a> <a href="https://github.com/camillodantas/ai-visibility-checker/commits"><img alt="Last commit" src="https://img.shields.io/github/last-commit/camillodantas/ai-visibility-checker"></a></p>

<p align="center"><a href="README.md">English</a> · <strong>Português</strong> · <a href="README.es.md">Español</a></p>

Ao vivo: https://checker.camillodantas.com (EN / PT-BR). Grátis. Sem login.

## O que faz

| Verificação | O que você recebe |
|---|---|
| Crawlability | 13 crawlers de IA nomeados, lidos do robots.txt com a regra RFC 9309 |
| Leitura por IA | Título, H1, canonical, JSON-LD, Open Graph e llms.txt conferidos na página |
| Sinais de confiança | Sinais de autor e de entidade lidos da própria página |
| Confiança | Parte das verificações que a evidência resolveu. Desconhecido nunca conta como falha |

## Comparado com uma página de nota simples

| | Página de nota simples | Este repositório |
|---|---|---|
| Número | Uma nota misturada | Notas separadas, com evidência por teste |
| Desconhecido | Conta como falha | Marcado como desconhecido, nunca como falha |

## Como funciona

```mermaid
flowchart LR
  A[Public URL] --> B[Crawler rules]
  B --> C[Page evidence]
  C --> D[Separate scores]
  D --> E[Fix-first list]
```

## Teste

```bash
python3 -m http.server
npm test
```
A suíte tem 58 testes nos módulos centrais, como consta no README atual. Um benchmark com 50 sites SaaS traz os dados brutos em `benchmark-50.json`.

## Use agora

Abra https://checker.camillodantas.com e cole uma URL pública. O resultado lista cada teste com a evidência dele. Desconhecido continua marcado como desconhecido.

Para rodar o código na sua máquina, clone o repositório e rode a suíte. Funciona offline.

```bash
npm test
```

Saída real de uma execução local em 21/12/2026, resumida:

```text
16 tests green
5 rescue tests green
8 eeat/explain tests passed
11 saas tests green
```

A suíte completa tem 58 testes. Todos passaram nessa execução.

## Limites

A ferramenta mede prontidão. Não mede verdade. Não promete posição nem citação.

## Autor

[Camillo Dantas](https://camillodantas.com) trabalha com SEO para sistemas de IA. Lidera a Success Makers. Criou o Citation Share e o LLM Seeding. Escreveu *SEO para Inteligências Artificiais*.

## Licença

MIT. See [LICENSE](LICENSE).
