<p align="center"><img src="assets/banner.svg" alt="AI Visibility Checker" width="100%"></p>

<h1 align="center">AI Visibility Checker</h1>

<p align="center"><strong>Pega una URL pública. Comprueba si los rastreadores de IA leen la página.</strong><br><strong>Las notas quedan separadas. Cada prueba muestra su evidencia.</strong></p>

<p align="center"><a href="LICENSE"><img alt="License: MIT" src="https://img.shields.io/github/license/camillodantas/ai-visibility-checker"></a> <a href="https://github.com/camillodantas/ai-visibility-checker/stargazers"><img alt="Stars" src="https://img.shields.io/github/stars/camillodantas/ai-visibility-checker"></a> <a href="https://github.com/camillodantas/ai-visibility-checker/commits"><img alt="Last commit" src="https://img.shields.io/github/last-commit/camillodantas/ai-visibility-checker"></a></p>

<p align="center"><a href="README.md">English</a> · <a href="README.pt.md">Português</a> · <strong>Español</strong></p>

En vivo: https://checker.camillodantas.com (EN / PT-BR). Gratis. Sin registro.

## Qué hace

| Comprobación | Qué recibes |
|---|---|
| Rastreo | 13 rastreadores de IA con nombre, leídos de robots.txt con la regla RFC 9309 |
| Lectura por IA | Título, H1, canonical, JSON-LD, Open Graph y llms.txt revisados en la página |
| Señales de confianza | Señales de autor y de entidad leídas de la propia página |
| Confianza | Parte de las comprobaciones que la evidencia resolvió. Lo desconocido nunca cuenta como fallo |

## Comparado con una página de nota simple

| | Página de nota simple | Este repositorio |
|---|---|---|
| Número | Una nota mezclada | Notas separadas, con evidencia por prueba |
| Desconocido | Cuenta como fallo | Marcado como desconocido, nunca como fallo |

## Cómo funciona

```mermaid
flowchart LR
  A[Public URL] --> B[Crawler rules]
  B --> C[Page evidence]
  C --> D[Separate scores]
  D --> E[Fix-first list]
```

## Pruébalo

```bash
python3 -m http.server
npm test
```
La suite tiene 58 pruebas en los módulos centrales, como consta en el README actual. Un benchmark con 50 sitios SaaS trae los datos brutos en `benchmark-50.json`.

## Úsalo ahora

Abre https://checker.camillodantas.com y pega una URL pública. El resultado lista cada prueba con su evidencia. Lo desconocido queda marcado como desconocido.

Para ejecutar el código en tu máquina, clona el repositorio y corre la suite. Funciona sin conexión.

```bash
npm test
```

Salida real de una ejecución local el 21/12/2026, resumida:

```text
16 tests green
5 rescue tests green
8 eeat/explain tests passed
11 saas tests green
```

La suite completa tiene 58 pruebas. Todas pasaron en esa ejecución.

## Límites

La herramienta mide preparación. No mide verdad. No promete posición ni cita.

## Autor

[Camillo Dantas](https://camillodantas.com) trabaja con SEO para sistemas de IA. Dirige Success Makers. Creó Citation Share y LLM Seeding. Escribió *SEO para Inteligências Artificiais*.

## Licencia

MIT. See [LICENSE](LICENSE).
