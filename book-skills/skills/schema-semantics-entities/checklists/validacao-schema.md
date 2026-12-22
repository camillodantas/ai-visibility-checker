# Checklist de validação — Schema / entidades (pré-publicação)

## Identidade
- [ ] Um único `@id` canônico por entidade (Organization, Person, WebSite)
- [ ] Nome idêntico, caractere a caractere, em site, perfis e markup
- [ ] `sameAs` só com perfis reais/controlados; nenhum URL inventado
- [ ] Logo real, acessível e com URL absoluta

## Conteúdo visível
- [ ] Todo markup descreve conteúdo visível na página
- [ ] FAQPage só com perguntas/respostas visíveis
- [ ] Preço/estoque do Product/Offer iguais aos da página, hoje
- [ ] Nenhum review/rating sem coleta real verificável

## Técnica
- [ ] JSON válido (parse sem erro) em todos os blocos
- [ ] `@context` = https://schema.org; tipos/propriedades existem no Schema.org
- [ ] Referências por `@id` resolvem dentro do grafo (sem @id órfão)
- [ ] Sem blocos duplicados contraditórios na mesma página
- [ ] URLs absolutas; datas ISO 8601; moeda ISO 4217

## Validação externa
- [ ] Google Rich Results Test sem erros críticos (registrar resultado)
- [ ] Schema.org validator sem erros (registrar resultado)
- [ ] Search Console: sem novo erro de dados estruturados após publicar

## Honestidade
- [ ] Nenhum fato, credencial, prêmio ou número inventado
- [ ] Nenhuma promessa de ranking, citação em IA, tráfego ou receita
- [ ] Itens não verificáveis removidos e sinalizados ao dono
