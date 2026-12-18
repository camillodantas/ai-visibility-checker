# AI Visibility Checker — API pública e embed

Base: https://ai-visibility-checker-six-rosy.vercel.app

## API (grátis, sem login, rate-limited)
`GET /api/check?url=https://example.com` → JSON com score/grade,
scores separados (readability, crawler access, citation readiness),
confidence, evidências por checagem e fix-first por impacto.
`GET /api/health` → status.
SSRF-safe: IPs privados/metadata bloqueados, redirects revalidados,
timeout e teto de tamanho. Mede prontidão, não verdade nem citação garantida.

## Permalink de relatório
`https://ai-visibility-checker-six-rosy.vercel.app/?url=https://seu-site.com`

## Embed (widget para agência/publisher)
```html
<iframe src="https://ai-visibility-checker-six-rosy.vercel.app/?url=https://seu-site.com"
  width="100%" height="720" loading="lazy" title="AI Visibility Checker"></iframe>
```

## Badge (site checado linka de volta)
```html
<a href="https://ai-visibility-checker-six-rosy.vercel.app/?url=https://seu-site.com">
  AI Visibility checked — Citation Share™</a>
```

Built for Merry Shipmas 2026 by Camillo Dantas. Método Citation Share /
Open Citation Share pré-existente declarado; checker criado no evento.
