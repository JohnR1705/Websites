# Fábrica de calculadoras de costetaller.com

Sitio estático (HTML, CSS y JS sin framework) servido por Hostinger desde la rama `main`.
Dominio: https://costetaller.com. La portada (`/index.html`) es la primera calculadora y **no se rediseña**.

## Reglas que no se saltan

1. **Nada de datos inventados.** Cada cifra fiscal o de precio lleva fuente (URL) y fecha en `data/` de su página. Si una cifra no tiene fuente oficial verificada, la página no se publica.
2. **Una página solo existe si aporta algo propio**: datos de ese país o región, cálculo distinto o casos que la competencia no cubre. Clonar una página cambiando el nombre del país está prohibido (política de Google contra el *scaled content abuse*).
3. **Nunca se fusiona a `main` sin aprobación humana.** La rutina abre un pull request; la persona lo revisa y lo fusiona.
4. Sin contraseñas, tokens ni claves en el repositorio (es público).
5. Español natural del país de destino (vosotros/ustedes, moneda, términos locales: ITV, verificación vehicular, tenencia, SOAT, RTM…).

## Estructura de URLs

```
/                         portada (España, mantenimiento)
/<pais>/<slug>/index.html una calculadora; <pais> = código ISO en minúsculas (es, mx, co, ar, cl, pe, us…)
/<pais>/<slug>/data.json  datos con fuente y fecha
```
Slug en minúsculas, con guiones, sin tildes, que contenga la palabra clave principal.

## Flujo de una página (lo orquesta la rutina, ver docs/fabrica/rutina-claude.md)

Tarea (issue con etiqueta `nueva-calculadora`, normalmente creada por Grok Bot)
→ `investigador-datos` → `disenador` + `constructor` → `seo` → `revisor` → `indexador` → pull request.

Los subagentes están en `.claude/agents/` y usan el modelo Sonnet. El agente principal solo coordina.

## Comprobaciones antes del pull request

- `node scripts/sitemap.mjs` regenera `sitemap.xml` con todas las páginas.
- `node scripts/verificar.mjs` sigue pasando (portada).
- Cada página nueva: un H1, title ≤ 60, description 120-160, canonical absoluta a su propia URL, JSON-LD válido, funciona a 360 px y sin errores de consola.
