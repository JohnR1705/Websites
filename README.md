# CifraTaller

Calculadora estática, en español, del coste orientativo de mantenimiento de un coche. El visitante elige marca, modelo, año y servicio, y obtiene un rango mínimo / medio / máximo con el desglose de piezas y mano de obra. El ajuste usa el segmento del modelo (económico, medio, premium o SUV/pickup) y la antigüedad.

Las cifras son un **catálogo de ejemplo**. No son tarifas de un taller.

## Estructura

```
index.html              Página única: calculadora, guía, tablas y preguntas
404.html                Página de error, con noindex
css/estilos.css         Estilos. El bloque inicial se incrusta como CSS crítico
js/calculadora.js       Fórmula, sin acceso al DOM
js/formato.js           Moneda y factores en formato español
js/app.js               Formulario, validación, enlace compartible
data/precios.json       Servicios, segmentos, antigüedad, monedas y tipos de cambio
data/vehiculos.json     Marcas, modelos y segmento de cada modelo
scripts/seo.mjs         Dominio canónico, título, descripción y textos del FAQ
scripts/fragmentos.mjs  Genera tablas, opciones y datos estructurados
scripts/sincronizar-html.mjs
scripts/verificar.mjs   Prueba todas las combinaciones y el SEO básico
robots.txt              Generado
sitemap.xml             Generado
site.webmanifest        Nombre e iconos para instalar la página
favicon.svg             Icono vectorial
favicon.ico             Icono de reserva
icons/icon-192.png
icons/icon-512.png
og-imagen.png           Imagen para Open Graph y Twitter
```

La página se lee sin JavaScript: la guía, las tablas de precios y las preguntas están en el HTML. El rango numérico se calcula en el navegador.

## Cómo editar los precios

1. Abre `data/precios.json`.
2. Cada servicio tiene `piezas` y `manoObra`, con `min`, `media` y `max`, en euros, para un coche de segmento medio y antes de antigüedad y tipo de cambio.
3. `segmentos` cambia el factor de económico, medio, premium y SUV/pickup.
4. `factoresAntiguedad` cambia el factor según los años del coche. Los tramos tienen que cubrir, sin huecos, desde 0 hasta `anioReferencia - anioMin`.
5. `monedaPorDefecto` es `EUR`. Para otra moneda de partida, cambia ese código. Para añadir una moneda, copia un objeto de `monedas` y pon su `tipoCambioDesdeEUR` (cuántas unidades de esa moneda son un euro en tu ejemplo).
6. `anioReferencia`, `anioMin` y `anioMax` marcan el calendario. Hoy la referencia es 2026 y los años van de 1995 a 2026.

Los modelos están en `data/vehiculos.json`. Cada modelo necesita `id`, `nombre` y `segmento` (`economy`, `mid`, `premium` o `suv`). El `id` se usa en el enlace (`?modelo=corolla`) y conviene no cambiarlo si ya compartiste URLs. No repitas el mismo `id` de modelo en dos marcas.

Después de editar los JSON o el CSS crítico, regenera las tablas visibles y los metadatos:

```bash
node scripts/sincronizar-html.mjs
```

Hace falta Node.js 22 o superior. No edites a mano las zonas marcadas con `<!-- ...:inicio -->` en `index.html`: el siguiente sincronizado las reescribe.

La fórmula, también visible en la página:

```text
importe = redondeo(precio base × factor de segmento × factor de antigüedad × tipo de cambio)
```

Cada columna (mínimo, media, máximo) redondea piezas y mano de obra por separado. El total de la columna es la suma de esas dos cifras, para que el desglose cuadre.

Comprueba el catálogo y todas las combinaciones de marca, modelo, año, servicio y moneda:

```bash
node scripts/verificar.mjs
```

## Cómo cambiar el dominio

El dominio de ejemplo es `https://www.ejemplo.com`. Sustitúyelo por el tuyo antes de pedir a Google que indexe el sitio.

1. Edita la constante `DOMINIO` en `scripts/seo.mjs`. Tiene que ser la origen con `https://`, sin barra final.
2. Si quieres otro título o otra meta description, cámbialos en el mismo archivo. Las preguntas frecuentes y los pasos de «cómo se calcula» también viven ahí, para que el texto visible y el JSON-LD no se desvíen.
3. Ejecuta `node scripts/sincronizar-html.mjs`.

Eso reescribe la canonical, Open Graph, Twitter, el JSON-LD, `robots.txt`, `sitemap.xml` y la nota del pie. Mientras el dominio contenga `ejemplo.com`, el pie recuerda que hay que sustituirlo.

## Cómo verla en local

Hace falta un servidor estático: los módulos y el catálogo JSON no funcionan al abrir el archivo directamente.

```bash
python3 -m http.server 8000
```

Abre `http://127.0.0.1:8000/`. Un enlace compartible tiene esta forma:

```text
?marca=toyota&modelo=corolla&anio=2018&servicio=aceite
```

También se aceptan `moneda` (EUR, USD, MXN, COP, CLP) y `año` como alias de `anio`. La canonical de la portada no incluye parámetros, a propósito: así Google indexa una sola URL y no miles de combinaciones casi vacías.

## Cómo desplegarla

Es un sitio estático. No hay compilación ni base de datos. Sirve la carpeta del repositorio como raíz del sitio.

- **Netlify o Cloudflare Pages:** directorio de publicación `.`, sin comando de build.
- **GitHub Pages:** publica la rama desde la raíz del repositorio.
- **nginx:** `root` apuntando a esta carpeta y `index index.html`. Un `error_page 404 /404.html;` usa la página de error incluida.
- **Cualquier hosting de archivos:** sube el contenido de la carpeta, incluida `data/`, `js/` y `css/`.

Antes de enlazar el sitio desde Search Console, cambia el dominio como se indica arriba y vuelve a ejecutar la verificación.

## Decisiones de SEO que ya vienen hechas

- `lang="es"`, un solo `h1` y encabezados en orden.
- Title, meta description, canonical, Open Graph y Twitter Card.
- JSON-LD de `WebApplication` / `SoftwareApplication`, `FAQPage`, `BreadcrumbList` y `HowTo`, alineado con el texto visible.
- Guía, tablas de precios, intervalos, modelos y preguntas en el HTML, sin depender de JavaScript.
- CSS crítico incrustado y el resto de la hoja en precarga, para no bloquear el primer pintado. El JavaScript va como módulo, diferido.
- Tipografía de sistema, sin imágenes de contenido, para un LCP de texto.
- `robots.txt` y `sitemap.xml` con una sola URL: la portada.
