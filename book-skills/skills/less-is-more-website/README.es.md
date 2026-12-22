# Less Is More: The Bare-Bones Website — skill compañera

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

Skill ejecutable para agentes + plantillas para construir y auditar sitios
rápidos y legibles con HTML5, CSS y JavaScript vanilla — sin framework.
Compañera del libro *Less Is More: The Bare-Bones Website*, de Camillo Dantas.

**Qué hace:** auditar la página con evidencia, definir un presupuesto de
peso, insertar CSS crítico, usar resource hints correctamente, aplicar
defer/async con intención, corregir imágenes/fuentes, alcanzar las metas
de Core Web Vitals (LCP ≤ 2,5 s, INP ≤ 200 ms, CLS ≤ 0,1 en el percentil 75)
y entregar HTML semántico que Google y las IA leen sin ejecutar tus scripts.

**Qué no hace:** prometer posicionamiento, citación, tráfico o ingresos.
La velocidad y la legibilidad quitan obstáculos; no compran posiciones.

## Contenido

| Ruta | Qué |
|---|---|
| `SKILL.md` | La skill ejecutable (procedimiento, presupuestos, antipatrones) |
| `CHECKLIST.md` | Lista de verificación previa al lanzamiento |
| `spreadsheets/performance-budget.csv` | Plantilla de presupuesto por tipo de recurso |
| `spreadsheets/page-audit.csv` | Plantilla de auditoría con columnas de evidencia |
| `templates/index.html` | Página semántica mínima y válida |
| `templates/critical-css.css` | CSS inicial de la primera pantalla |
| `templates/resource-hints.html` | Fragmento de resource hints + reglas |
| `templates/app.js` | JS vanilla mínimo con defer |
| `llms.txt` | Fragmento de llms.txt para la raíz del sitio |

## Inicio rápido

1. Copia `templates/index.html` y reemplaza el contenido de ejemplo.
2. Inserta solo el CSS crítico necesario en la primera pantalla.
3. Completa la hoja de presupuesto; elimina hasta encajar.
4. Ejecuta la lista de verificación; mide laboratorio + campo antes de decir "listo".
