# Auditoria de defeitos — schema × visível (rodar antes de gerar qualquer bloco)

Severidade: **crítico** = inelegível, mentindo ou promessa morta · **maior** =
elegível mas fraco/fragmentado · **menor** = higiene.

## Críticos
- [ ] Preço/disponibilidade no schema ≠ página (ou `priceValidUntil` vencido)
- [ ] FAQ/HowTo vendido/reportado como tática de rich result (mortos: FAQ encerrado 07/05/2026; HowTo deprecado set/2023)
- [ ] Estrela self-serving: AggregateRating em Organization/LocalBusiness próprio (inelegível desde 2019)
- [ ] Conteúdo marcado invisível na página (FAQ, review, oferta)
- [ ] Propriedade obrigatória ausente para o tipo/feature pretendida
- [ ] GTIN/review/rating/credencial inventado
- [ ] Feed × página × schema divergentes (preço/frete/devolução) no e-commerce
- [ ] `dateModified` automático mentindo; autor genérico ("Redação")

## Maiores
- [ ] @id diferente por página para a mesma entidade (fragmentação)
- [ ] Nome grafado diferente entre site, perfis e markup
- [ ] sameAs para perfil não controlado, morto ou que não resolve
- [ ] Tipo genérico onde existe específico verdadeiro (LocalBusiness genérico, Thing)
- [ ] Tipo fora da galeria vigente vendido como exibição (registrar data de verificação da galeria)
- [ ] Endereço/horário schema × Google Business Profile divergentes (local)
- [ ] Preço de plano SaaS só em imagem/JS, sem Offer legível; sem applicationCategory

## Menores
- [ ] Blocos duplicados contraditórios na mesma página
- [ ] URLs relativas, datas fora de ISO 8601, moeda fora de ISO 4217
- [ ] Logo fora do padrão/URL inacessível
- [ ] Breadcrumb diferente da navegação visível

## Fechamento
- [ ] Tabela de defeitos por severidade e proximidade do dinheiro (e-commerce > SaaS > local high-ticket > publisher > educação)
- [ ] Veredito em três listas: manter / arrancar / está custando dinheiro
- [ ] Nenhuma promessa de exibição, ranking, featured snippet ou citação em IA no relatório
