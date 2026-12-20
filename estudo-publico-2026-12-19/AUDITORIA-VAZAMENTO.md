# Auditoria de vazamento — antes de publicar (19/12/2026)

Método: sanitização por construção + scan independente sobre o pacote final.

## Sanitização por construção
- Prompts: resumos genéricos, sem nomes de projetos, contas ou valores.
- Regras 1–119: texto de método; 17 regras omitidas na versão pública por
  conterem referência interna a projeto/dado (princípio preservado na
  categoria). Valores monetários removidos.
- Skills: só nomes e categorias; descrições, caminhos e métricas internas
  omitidos. 3 nomes com referência interna substituídos por alias genérico.
- Mandamentos: princípios genéricos reescritos.

## Scan executado sobre o pacote
Termos de projeto/conta/plataforma, e-mails, telefones/IDs longos, valores
em moeda, caminhos internos, padrões de token/chave: **zero achados**
(único hit foi o falso positivo `pass@1`, métrica de benchmark).

## Regra permanente
Projetos e dados do dono não vão para site nem Git. Estudo público só
sanitizado e auditado antes de publicar. Histórico antigo de repositório
é questão separada, decisão do dono, sem reescrita nesta etapa.
