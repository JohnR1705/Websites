# Estándar SEO y técnico de la granja de webs

Reglas permanentes para crear o actualizar cualquier página de cualquier nicho. Se aplican junto con `CLAUDE.md` (reglas del sitio y estructura obligatoria de cada página); si algo choca, manda la regla más estricta.

Lo que se puede comprobar con código lo comprueba `node scripts/auditoria-seo.mjs` (sale con error si algo falla). El resto lo revisa el agente `revisor`. Nada se da por "optimizado", "indexado" o "validado" sin haberlo comprobado.

Objetivo: páginas útiles, rápidas, fiables y técnicamente correctas. Ningún estándar garantiza la primera posición en Google; esto pone a cada página en condiciones de competir. Mejor 30 páginas útiles que 3.000 casi iguales.

## 1. SEO técnico (auditoría automática)

- `<title>` ≤ 60 caracteres y meta description de 120-160, únicos en todo el sitio.
- Un solo H1; después H2, H3 dentro de H2, H4 dentro de H3. Sin saltos de nivel.
- URL corta, en minúsculas, con guiones, sin tildes, con la palabra clave.
- Canonical absoluta a su propia URL. Las URL con parámetros (enlaces de resultados compartidos) no se indexan aparte: canonical a la URL limpia.
- `meta robots` index,follow salvo motivo documentado.
- Open Graph (`og:title`, `og:description`, `og:url`, `og:image`) y `twitter:card` en todas las páginas.
- `alt` descriptivo en toda imagen; las decorativas, `alt=""`.
- Sin enlaces internos rotos. Si una URL cambia, redirección 301 en el hosting.
- Ninguna página huérfana: cada página recibe al menos un enlace interno.
- `sitemap.xml` solo con URL canónicas e indexables, con `lastmod` real (fecha de git), regenerado con `node scripts/sitemap.mjs`. `robots.txt` permite el contenido y apunta al sitemap.
- HTTPS en todo el sitio.

## 2. Contenido

- Original y escrito para la intención de búsqueda concreta: la respuesta, arriba; el contexto, después.
- Sin relleno, sin párrafos genéricos y sin reutilizar párrafos de otras páginas.
- Conceptos técnicos explicados en llano, con un ejemplo resuelto con números reales.
- Tablas cuando ayuden a comparar. Preguntas frecuentes reales (4-6), idénticas a las del FAQPage.
- Distinguir siempre **dato oficial**, **dato oficial medio** y **estimación orientativa**, y decir cuál es el de la página.
- Nunca generar en serie páginas casi iguales cambiando una palabra (política de Google contra el *scaled content abuse*).

## 3. Estructura de cada página

La de `CLAUDE.md` (15 puntos). En resumen y en este orden cuando aporte valor: H1, introducción, herramienta o contenido principal (visible en el primer pantallazo del móvil), cómo funciona, ejemplo resuelto, tablas, preguntas frecuentes, fuentes con fecha de consulta, enlaces relacionados. No se fuerza un bloque que no aporte nada.

## 4. Calculadoras y herramientas

- Interfaz sencilla, móvil primero, resultado en vivo sin recargar.
- Valida las entradas y muestra mensajes de error claros junto al campo.
- Unidades y moneda visibles en cada resultado.
- Explica cómo sale cada resultado (fórmula y factores).
- Diferencia valores exactos de aproximados; avisa cuando los datos no bastan.
- Pruebas automáticas del cálculo (`scripts/test-<calculadora>.mjs`) con casos resueltos a mano.
- El contenido SEO esencial (texto, tablas, FAQ) está en el HTML, no generado solo con JavaScript.
- Una herramienta es funcional, no decorativa.

## 5. Varios países e idiomas

- No se mezclan precios, impuestos, monedas ni normas de países distintos.
- Cada país: su moneda, sus impuestos, sus unidades, su formato de fecha y su vocabulario.
- **Una conversión de moneda no es un precio local.** No se ofrecen importes convertidos con un tipo de cambio como si fueran el precio de otro país.
- Si no hay datos fiables de un país, la página lo dice o no se publica.
- Versiones por país con `hreflang` recíproco (y `x-default`) solo entre páginas que existen de verdad.

## 6. Confianza (E-E-A-T)

- Páginas fijas en cada sitio: sobre nosotros y metodología, contacto, privacidad y cookies, aviso legal.
- Cada página: fecha de revisión visible (`<time datetime>`) y `dateModified` en el JSON-LD; fuentes enlazadas con fecha de consulta; límites del cálculo.
- Temas fiscales, legales, financieros, médicos o de seguridad: solo fuentes oficiales o especializadas, y revisión adicional.
- Nunca inventar autores, credenciales, testimonios, experiencias, reseñas ni referencias. Se dice con honestidad que las páginas se preparan con ayuda de IA y cómo se verifican.

## 7. Datos estructurados

- Solo tipos que correspondan al contenido visible: Organization y WebSite (portada o página sobre nosotros), WebApplication/SoftwareApplication (calculadoras), Article/BlogPosting o HowTo (artículos y guías), FAQPage y BreadcrumbList (todas las de contenido).
- Solo propiedades respaldadas por información visible. Sin reseñas ni valoraciones falsas.
- JSON-LD que parsea (la auditoría lo comprueba). Antes de publicar una plantilla nueva, probarla en la Prueba de resultados enriquecidos de Google.

## 8. Rendimiento

- Objetivos de Core Web Vitals: LCP ≤ 2,5 s, INP ≤ 200 ms, CLS ≤ 0,1.
- HTML de cada página < 150 KB; sin librerías ni frameworks si no hacen falta.
- Imágenes en WebP o AVIF con `width` y `height`, y `loading="lazy"` fuera del primer pantallazo.
- Fuentes web con `display=swap` y como mucho dos familias; si se puede, fuente del sistema.
- Sin scripts externos innecesarios. Nada que provoque saltos de diseño (reservar el espacio de anuncios y resultados).
- No sacrificar una función importante por una puntuación.

## 9. Móvil y accesibilidad

- Funciona a 360 px sin desplazamiento horizontal.
- Botones y campos de al menos 44 px; `label` en cada campo; navegación con teclado y foco visible.
- Contraste WCAG AA; respeta `prefers-reduced-motion` y el modo oscuro si se usa.
- Errores y resultados comprensibles y anunciados (`aria-live` en el resultado).

## 10. Arquitectura y enlazado interno

- Contenido organizado por país y tipo (`/<pais>/<slug>/`, `/<pais>/guias/<slug>/`).
- Cada página enlaza a la portada y a 2-3 páginas relacionadas; las guías enlazan a su calculadora y la calculadora a sus guías.
- Migas de pan visibles o en BreadcrumbList.
- Textos de enlace descriptivos (nunca "haz clic aquí").
- Cuando una categoría tenga 5 o más páginas, crear una página pilar que las ordene.

## 11. Indexación y Search Console

- Cada página nueva: 200, indexable, canonical, en el sitemap y con enlaces internos.
- Aviso a Bing y Yandex por IndexNow al publicar (ya automatizado).
- No usar la Indexing API de Google para contenido que no sea de empleo o retransmisiones (política de Google), ni prometer indexación automática.
- Enviar una URL al sitemap no significa que Google la haya indexado: el agente `indexador` comprueba en Search Console qué está indexado, descubierto sin indexar o con errores, y reporta impresiones, clics, CTR y posición.

## 12. Analítica

- Una sola etiqueta GA4 por página (ID del sitio en `CLAUDE.md`). Sin duplicados.
- Evento `calculadora_uso` la primera vez que alguien usa una herramienta en la página. Otros eventos (envío de formularios, descargas, clics clave) solo si existen esos elementos.
- Consentimiento: el aviso de privacidad de Google (AdSense) en la UE y el Reino Unido; no se activan cookies no necesarias sin consentimiento.

## 13. Código y seguridad

- Código limpio y legible; reutilizar componentes solo si no uniforma el diseño entre páginas.
- Validar entradas; nada de `innerHTML` con datos del usuario.
- Sin claves, tokens ni contraseñas en el repositorio (es público).
- Sin dependencias innecesarias. Cero errores de consola.
- No romper lo que funciona: las pruebas existentes (`scripts/verificar.mjs`, `scripts/test-*.mjs`) siguen pasando.

## 14. Reglas del nicho automotriz

- Catálogo de marcas y modelos ordenado; precios y tarifas separados por país.
- Explicar cada operación mecánica y los factores que cambian el precio (vehículo, taller, región, recambio).
- Distinguir mantenimiento preventivo y correctivo.
- Las estimaciones nunca se presentan como presupuesto definitivo.
- Impuestos y seguros: solo con fuente oficial verificable.
- Guías sin consejos peligrosos y con fuentes fiables (manual del fabricante, DGT u organismo equivalente).

En otro nicho, esta sección se sustituye por las reglas propias de ese nicho (ver `docs/fabrica/PLAYBOOK-nuevo-nicho.md`).

## 15. Antes de cambiar una página que ya existe

1. Leer su estructura, su tecnología y sus funciones.
2. Revisar su SEO actual y sus errores.
3. Hacer un plan de cambios.
4. No quitar funciones ni cambiar cálculos sin comprobar antes cómo funcionan y justificar el cambio en el commit.

## 16. Después de cada cambio

1. `node scripts/sitemap.mjs`
2. `node scripts/auditoria-seo.mjs` sin errores
3. `node scripts/verificar.mjs` y los `scripts/test-*.mjs` afectados
4. Comprobación en navegador a 360 px y en escritorio, sin errores de consola
5. Documentar el cambio en el commit o en el pull request

## 17. Proyectos futuros

Este archivo se copia a cada sitio nuevo y se adapta (dominio, IDs de Analytics y AdSense, sección 14). Cada nicho tiene su propia estrategia: se investiga la intención de búsqueda y las palabras clave de ese nicho, y no se copia la estructura de contenido de otro.
