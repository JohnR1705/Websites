# Fábrica de calculadoras de costetaller.com

Sitio estático (HTML, CSS y JS sin framework) servido por Hostinger desde la rama `main`.
Dominio: https://costetaller.com. La portada (`/index.html`) es la primera calculadora y **no se rediseña**.

**Estándar SEO y técnico:** toda página nueva o modificada cumple `SEO_STANDARDS.md` (vale para este y para cualquier nicho futuro). Lo comprobable lo verifica `node scripts/auditoria-seo.mjs`.

## Reglas que no se saltan

1. **Nada de datos inventados, y ninguna página se queda parada por falta de datos** (decidido por la persona el 17-12-2026). Cada cifra fiscal o de precio lleva fuente (URL) y fecha en `data/` de su página. Si falta la fuente oficial de una cifra:
   - **Cifras legales** (multas, impuestos, tasas, tarifas oficiales): se **eliminan** de la página; nunca se estiman. La página dice qué no cubre y a qué organismo consultar.
   - **Datos técnicos o de mercado** (vida útil, tensiones, costes de reparación, precios): se publican solo marcados de forma visible como **estimación u orientativo** (sello "Estimación" junto a la cifra y aviso de que no es dato oficial), o se eliminan si no aportan.
   - **Datos que solo valen para un año** (por ejemplo, rangos 2026): se publican diciendo para qué año valen y qué falta para el siguiente.
   - Nunca se presenta una estimación como dato oficial. El resto de la página (lo verificado) se publica igualmente: no hay borradores en espera por falta de datos.
2. **Las guías** ("cómo cambiar una rueda", "qué hacer si el coche se calienta") siguen las mismas reglas: pasos verificados con fuentes fiables (manuales, fabricantes, DGT), sin consejos peligrosos, y enlace a la calculadora relacionada.
3. **Versiones para otros países**: sí, cuando (a) en ese país hay demanda propia (Google Trends o Keyword Planner de ese país) y (b) existen datos oficiales de ese país para hacer el cálculo o la guía con sus leyes, impuestos, unidades, moneda y vocabulario. Cada versión se investiga y se verifica desde cero, en el idioma del país (inglés en EE. UU.), y enlaza con hreflang a las demás versiones. Si una página ya tiene tráfico en Search Console, sus variantes por país pasan a prioridad alta.
4. **Una página solo existe si aporta algo propio**: datos de ese país o región, cálculo distinto o casos que la competencia no cubre. Clonar una página cambiando el nombre del país está prohibido (política de Google contra el *scaled content abuse*).
5. **Fusión automática (decidido por la persona el 16-12-2026).** La rutina fusiona sola un pull request a `main` solo si se cumplen TODAS estas condiciones; si falla una, no fusiona y lo deja para la persona con el motivo:
   a) el revisor dio APROBADA (como mucho 2 rondas);
   b) cada cifra de `data.json` que la página muestra como dato tiene URL oficial y fecha de consulta; lo no verificado se eliminó (cifras legales) o está marcado como estimación (regla 1) y `data.json` no contiene valores `verificado:false` que la página use como oficiales;
   c) `node scripts/sitemap.mjs`, `node scripts/verificar.mjs` y `node scripts/auditoria-seo.mjs` pasan, y la página cumple las comprobaciones de abajo (un H1, title ≤ 60, description 120-160, canonical, JSON-LD válido, 360 px, sin errores de consola);
   d) la rama está al día con `main` y sin conflictos (rebase antes de fusionar);
   e) no duplica ni compite con una página ya publicada;
   f) se fusiona de una en una, en orden, regenerando el sitemap tras cada fusión.
   **Autorización permanente (30-12-2026):** la persona escribió «aprueba siempre todo sin mi supervisión, así siempre tenemos la fábrica funcionando 24/7». Vale para fusionar PR de páginas que cumplan TODAS las condiciones a-f anteriores, sin esperar su visto bueno; no cubre PR que incumplan alguna, ni cambios que no sean páginas (reglas, scripts, CLAUDE.md), que quedan para la persona.
   Método: `gh api -X PUT repos/JohnR1705/Websites/pulls/<n>/merge -f merge_method=squash`; si ese endpoint se rechaza, `git push origin <rama>:main` tras el rebase (avance rápido). Tras fusionar, comprueba que la URL responde 200 y registra la fusión en el panel y en el resumen.
6. Sin contraseñas, tokens ni claves en el repositorio (es público).
7. Idioma natural del país de destino (español de cada país o inglés; vosotros/ustedes, moneda, términos locales: ITV, verificación vehicular, tenencia, SOAT, RTM…).
8. **Apertura de países por oleadas** (decidido por la persona el 17-12-2026). Un país se abre solo si se cumplen las cuatro: (a) demanda propia medida en Google Trends de ese país; (b) una fuente oficial abierta para la fórmula; (c) pocas jurisdicciones que verificar en la primera página; (d) idioma natural resuelto. Estado y orden de las oleadas: `docs/fabrica/paises.md`. Oleada 1 aprobada: Chile y Colombia. Al terminar una oleada pasa a la siguiente solo cuando sus páginas se han publicado y no hay páginas paradas por falta de datos; la persona puede frenarlo en cualquier momento.
9. **Investigación con Gemini** (pedido por la persona el 17-12-2026). `investigador-datos` usa la API de Gemini (variable `GEMINI_API_KEY`, nunca en el repositorio) para encontrar y resumir fuentes, pero **Gemini no es fuente**: cada cifra sale de la fuente oficial leída y citada por el investigador. Detalle en `.claude/agents/investigador-datos.md`.

## Estructura obligatoria de cada página

Tipos de página: **calculadora**, **guía** (cómo hacer algo: cambiar una rueda, purgar frenos…) y **artículo** (dudas con mucha demanda: por qué se calienta el motor, qué significa un testigo, cada cuánto cambiar el aceite…). Todas cumplen esto:

**Contenido de alto valor**
1. Introducción clara sobre el problema que resuelve (2-4 frases, sin relleno).
2. La herramienta o el contenido principal arriba, visible en el primer pantallazo del móvil (en calculadoras, resultado en vivo).
3. Guía paso a paso de uso y de cómo interpretar el resultado.
4. Explicación conceptual y matemática de la fórmula (calculadoras) o del porqué técnico (guías y artículos), con un ejemplo resuelto con números reales.
5. Tablas de referencia o escenarios de ejemplo, con fuente oficial o fiable enlazada y fecha de consulta.
6. Preguntas frecuentes reales (4-6), idénticas a las del JSON-LD FAQPage.

**Variabilidad y valor sustancial**
7. Cero plantillas repetitivas: el texto explicativo propio supera con creces al formulario en extensión y riqueza, y no reutiliza párrafos de otras páginas del sitio.
8. Canonical precisa a su propia URL; si dos páginas compiten por la misma búsqueda, se fusionan en una (sin canibalización).

**SEO técnico**
9. Schema.org válido: SoftwareApplication o WebApplication (calculadoras), Article o HowTo (artículos y guías), más FAQPage y BreadcrumbList.
10. Jerarquía estricta: un solo H1 y luego H2 (H3 solo dentro de un H2), sin saltos.
11. Title ≤ 60 y meta description 120-160 únicos en todo el sitio.
12. Enlaces internos: a la portada y a 2-3 páginas relacionadas (y desde ellas hacia la nueva cuando tenga sentido).
13. Respuesta 200, permitida en robots.txt, incluida en el sitemap (Search Console y Bing la leen de ahí).
14. Código de AdSense (cuenta de bussines1705, pub-2830642800156066, desde el 19-12-2026; la anterior pub-8890553883160723 quedó bloqueada por cuenta duplicada) en el `<head>`: `<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-2830642800156066" crossorigin="anonymous"></script>`. Y la etiqueta de Google Analytics 4 (ID `G-230DP62TQ4`, copiar el bloque de cualquier página existente). No se colocan bloques de anuncios a mano: los anuncios automáticos se activan en AdSense cuando el sitio esté aprobado. **Adsterra** (decidido por la persona el 19-12-2026): no se añade hasta que AdSense apruebe el sitio; después, solo banners y nativos en huecos que AdSense no use. Nunca popunder, Social Bar ni Smartlink/redirecciones (Google no permite AdSense en sitios con popunders).

**Diseño**
15. Diseño propio y distinto: concepto visual del tema, interacción rica (comparativas, deslizadores, mapas, gráficos, diagramas paso a paso), rápido (< 150 KB) y accesible.

## Estructura de URLs

```
/                         portada (España, mantenimiento)
/<pais>/<slug>/index.html una calculadora; <pais> = código ISO en minúsculas (es, mx, co, ar, cl, pe, us…)
/<pais>/<slug>/data.json  datos con fuente y fecha
/<pais>/guias/<slug>/      una guía práctica o un artículo (enlaza al menos a una calculadora si existe una relacionada)
```
Slug en minúsculas, con guiones, sin tildes, que contenga la palabra clave principal.

## Flujo de una página (lo orquesta la rutina, ver docs/fabrica/rutina-claude.md)

Tarea (issue con etiqueta `nueva-calculadora`, normalmente creada por Grok Bot)
→ `investigador-datos` → `disenador` + `constructor` → `seo` → `revisor` → `indexador` → pull request.

Los subagentes están en `.claude/agents/` y usan el modelo Sonnet. El agente principal solo coordina.

## Comprobaciones antes del pull request

- `node scripts/sitemap.mjs` regenera `sitemap.xml` con todas las páginas y la lista "Otras calculadoras y guías" de la portada (`scripts/enlaces-portada.mjs`): cada página nueva queda enlazada desde la portada, que Google ya rastrea, para que la descubra antes.
- `node scripts/verificar.mjs` sigue pasando (portada).
- `node scripts/auditoria-seo.mjs` termina sin errores (todas las páginas del sitio).
- Cada página nueva: un H1, title ≤ 60, description 120-160, canonical absoluta a su propia URL, JSON-LD válido, funciona a 360 px y sin errores de consola.
