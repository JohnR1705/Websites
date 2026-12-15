# Fábrica de calculadoras de costetaller.com

Sitio estático (HTML, CSS y JS sin framework) servido por Hostinger desde la rama `main`.
Dominio: https://costetaller.com. La portada (`/index.html`) es la primera calculadora y **no se rediseña**.

## Reglas que no se saltan

1. **Nada de datos inventados.** Cada cifra fiscal o de precio lleva fuente (URL) y fecha en `data/` de su página. Si una cifra no tiene fuente oficial verificada, la página no se publica.
2. **Las guías** ("cómo cambiar una rueda", "qué hacer si el coche se calienta") siguen las mismas reglas: pasos verificados con fuentes fiables (manuales, fabricantes, DGT), sin consejos peligrosos, y enlace a la calculadora relacionada.
3. **Una página solo existe si aporta algo propio**: datos de ese país o región, cálculo distinto o casos que la competencia no cubre. Clonar una página cambiando el nombre del país está prohibido (política de Google contra el *scaled content abuse*).
4. **Nunca se fusiona a `main` sin aprobación humana.** La rutina abre un pull request; la persona lo revisa y lo fusiona.
5. Sin contraseñas, tokens ni claves en el repositorio (es público).
6. Español natural del país de destino (vosotros/ustedes, moneda, términos locales: ITV, verificación vehicular, tenencia, SOAT, RTM…).

## Estructura obligatoria de cada página

1. **Calculadora interactiva arriba**, visible en el primer pantallazo del móvil, con resultado en vivo.
2. **Cómo se calcula**: la fórmula explicada paso a paso, con un ejemplo resuelto con números reales.
3. **Tablas de datos** con su fuente oficial enlazada y la fecha de consulta.
4. **Preguntas frecuentes** reales (4-6), que coincidan palabra por palabra con el JSON-LD FAQPage.
5. **Schema.org** válido: WebApplication + FAQPage + BreadcrumbList (y HowTo en las guías).
6. **Meta únicas**: title ≤ 60 y description 120-160 que no se repitan en ninguna otra página del sitio.
7. **Encabezados ordenados**: un solo H1 y luego H2/H3 sin saltos de nivel.
8. **Canonical** a su propia URL, respuesta HTTP 200, permitida en robots.txt y presente en el sitemap.
9. **Diseño propio y distinto**: nada de plantillas genéricas; cada página tiene su concepto visual, interacción rica (comparativas, deslizadores, mapas, gráficos) y sigue siendo rápida y accesible.

## Estructura de URLs

```
/                         portada (España, mantenimiento)
/<pais>/<slug>/index.html una calculadora; <pais> = código ISO en minúsculas (es, mx, co, ar, cl, pe, us…)
/<pais>/<slug>/data.json  datos con fuente y fecha
/<pais>/guias/<slug>/      una guía práctica (siempre enlaza al menos a una calculadora)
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
