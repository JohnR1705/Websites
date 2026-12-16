import { calcular } from "../js/calculadora.js";
import { formatearFactor, formatearFechaISO, formatearImporte } from "../js/formato.js";
import { DESCRIPCION, DISCLAIMER, DOMINIO, FAQ, H1, HOWTO_NOMBRE, PASOS, TITULO } from "./seo.mjs";

export function escapar(texto) {
  return String(texto)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function region(id, inner) {
  const cuerpo = inner.trim();
  if (!cuerpo.includes("\n")) {
    return `<!-- ${id}:inicio -->${cuerpo}<!-- ${id}:fin -->`;
  }
  return `<!-- ${id}:inicio -->\n${cuerpo}\n<!-- ${id}:fin -->`;
}

function reemplazar(html, id, inner) {
  const patron = `<!-- ${id}:inicio -->[\\s\\S]*?<!-- ${id}:fin -->`;
  if (!new RegExp(patron).test(html)) throw new Error(`Falta la región ${id} en index.html`);
  return html.replace(new RegExp(patron, "g"), region(id, inner));
}

function extraerCritico(css) {
  const inicio = css.indexOf("/* @critico");
  const cierreComentario = css.indexOf("*/", inicio);
  const fin = css.indexOf("/* @fin-critico */");
  if (inicio < 0 || cierreComentario < 0 || fin < 0 || fin < cierreComentario) {
    throw new Error("No están los marcadores de CSS crítico en css/estilos.css");
  }
  return css.slice(cierreComentario + 2, fin).trim();
}

function euros(valor) {
  return formatearImporte(valor, "EUR");
}

function triple(rango) {
  return `${euros(rango.min)} / ${euros(rango.media)} / ${euros(rango.max)}`;
}

function opcion(valor, texto, seleccionado = false) {
  const selected = seleccionado ? " selected" : "";
  return `<option value="${escapar(valor)}"${selected}>${escapar(texto)}</option>`;
}

function filasServicios(precios) {
  return precios.servicios.map((servicio) => `          <tr>
            <th scope="row">${escapar(servicio.nombre)}</th>
            <td>${escapar(triple(servicio.piezas))}</td>
            <td>${escapar(triple(servicio.manoObra))}</td>
            <td>${escapar(servicio.incluye)}</td>
          </tr>`).join("\n");
}

function filasSegmentos(precios) {
  return precios.segmentos.map((segmento) => `          <tr>
            <th scope="row">${escapar(segmento.nombre)}</th>
            <td>${escapar(formatearFactor(segmento.factor))}</td>
            <td>${escapar(segmento.descripcion)}</td>
          </tr>`).join("\n");
}

function filasAntiguedad(precios) {
  return precios.factoresAntiguedad.map((banda) => `          <tr>
            <th scope="row">${escapar(banda.etiqueta)}</th>
            <td>${escapar(formatearFactor(banda.factor))}</td>
            <td>${escapar(banda.nota)}</td>
          </tr>`).join("\n");
}

function filasPeriodicidad(precios) {
  return precios.servicios.map((servicio) => `          <tr>
            <th scope="row">${escapar(servicio.nombre)}</th>
            <td>${escapar(servicio.periodicidad)}</td>
          </tr>`).join("\n");
}

function listaModelos(precios, vehiculos) {
  const nombres = new Map(precios.segmentos.map((segmento) => [segmento.id, segmento.nombre]));
  return vehiculos.marcas.map((marca) => {
    const items = marca.modelos.map((modelo) => `            <li>${escapar(modelo.nombre)} <span class="seg">${escapar(nombres.get(modelo.segmento) ?? modelo.segmento)}</span></li>`).join("\n");
    return `        <section>
          <h3>${escapar(marca.nombre)}</h3>
          <ul>
${items}
          </ul>
        </section>`;
  }).join("\n");
}

function opcionesMarca(vehiculos) {
  return vehiculos.marcas.map((marca) => `            ${opcion(marca.id, marca.nombre)}`).join("\n");
}

function opcionesModelo(vehiculos) {
  return vehiculos.marcas.map((marca) => {
    const opciones = marca.modelos.map((modelo) => `              ${opcion(modelo.id, modelo.nombre)}`).join("\n");
    return `            <optgroup label="${escapar(marca.nombre)}" data-marca="${escapar(marca.id)}">
${opciones}
            </optgroup>`;
  }).join("\n");
}

function opcionesAnio(precios) {
  const lineas = [];
  for (let anio = precios.anioMax; anio >= precios.anioMin; anio -= 1) {
    lineas.push(`            ${opcion(String(anio), String(anio))}`);
  }
  return lineas.join("\n");
}

function opcionesServicio(precios) {
  return precios.servicios.map((servicio) => `            ${opcion(servicio.id, servicio.nombre)}`).join("\n");
}

function opcionesMoneda(precios) {
  return precios.monedas.map((moneda) => `            ${opcion(moneda.codigo, `${moneda.nombre} (${moneda.codigo})`, moneda.codigo === precios.monedaPorDefecto)}`).join("\n");
}

function ejemploCalculo(precios, vehiculos) {
  const base = calcular({ marca: "toyota", modelo: "corolla", anio: 2018, servicio: "aceite", moneda: "EUR" }, precios, vehiculos);
  const premium = calcular({ marca: "bmw", modelo: "serie-3", anio: 2011, servicio: "aceite", moneda: "EUR" }, precios, vehiculos);
  if (!base.ok || !premium.ok) {
    throw new Error("No se pudo calcular el ejemplo de la guía. Revisa marcas, modelos y el servicio aceite.");
  }
  const b = base.resultado;
  const p = premium.resultado;
  const media = (resultado, parte) => euros(resultado[parte].media);
  return `        <p>Ejemplo con este catálogo: un ${escapar(b.marca.nombre)} ${escapar(b.modelo.nombre)} de ${b.anio} (segmento ${escapar(b.segmento.nombre)}, factor ${escapar(formatearFactor(b.factorSegmento))}; ${b.edad} años, banda ${escapar(b.banda.etiqueta)}, factor ${escapar(formatearFactor(b.factorAntiguedad))}) en un cambio de aceite queda en una media de ${escapar(euros(b.total.media))}, con un mínimo de ${escapar(euros(b.total.min))} y un máximo de ${escapar(euros(b.total.max))}. Esa media se reparte en ${escapar(media(b, "piezas"))} de piezas y ${escapar(media(b, "manoObra"))} de mano de obra. Con factores 1,00 el redondeo no altera el precio base.</p>
        <p>El mismo cambio de aceite en un ${escapar(p.marca.nombre)} ${escapar(p.modelo.nombre)} de ${p.anio} (segmento ${escapar(p.segmento.nombre)}, factor ${escapar(formatearFactor(p.factorSegmento))}; ${p.edad} años, factor ${escapar(formatearFactor(p.factorAntiguedad))}) sube a una media de ${escapar(euros(p.total.media))} (${escapar(media(p, "piezas"))} de piezas y ${escapar(media(p, "manoObra"))} de mano de obra). La diferencia sale de los factores de segmento y antigüedad aplicados al mismo precio base.</p>`;
}

function pasosHtml() {
  return PASOS.map((paso, indice) => `        <li class="paso">
          <span class="paso-num" aria-hidden="true">${indice + 1}</span>
          <div>
            <h3>${escapar(paso.nombre)}</h3>
            <p>${escapar(paso.texto)}</p>
          </div>
        </li>`).join("\n");
}

function faqHtml() {
  return FAQ.map((item) => `      <article class="faq-item">
        <h3>${escapar(item.pregunta)}</h3>
        <p>${escapar(item.respuesta)}</p>
      </article>`).join("\n");
}

function datosEstructurados(precios) {
  const url = `${DOMINIO}/`;
  const imagen = `${DOMINIO}/og-imagen.png`;
  const grafo = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${url}#sitio`,
        "name": "CifraTaller",
        "url": url,
        "inLanguage": "es",
        "description": DESCRIPCION,
      },
      {
        "@type": "WebPage",
        "@id": `${url}#pagina`,
        "url": url,
        "name": TITULO,
        "description": DESCRIPCION,
        "inLanguage": "es",
        "dateModified": precios.actualizado,
        "isPartOf": { "@id": `${url}#sitio` },
        "primaryImageOfPage": { "@type": "ImageObject", "url": imagen },
        "breadcrumb": { "@id": `${url}#migas` },
        "mainEntity": { "@id": `${url}#aplicacion` },
      },
      {
        "@type": ["WebApplication", "SoftwareApplication"],
        "@id": `${url}#aplicacion`,
        "name": "CifraTaller",
        "applicationCategory": "UtilitiesApplication",
        "operatingSystem": "Web",
        "url": url,
        "inLanguage": "es",
        "isAccessibleForFree": true,
        "offers": { "@type": "Offer", "price": "0", "priceCurrency": "EUR" },
        "description": DESCRIPCION,
        "browserRequirements": "Requiere JavaScript para calcular. La guía, los precios base y las preguntas frecuentes se leen sin JavaScript.",
        "featureList": "Rango mínimo, medio y máximo; desglose de piezas y mano de obra; ajuste por segmento y antigüedad; importes en euros con referencia España.",
        "image": imagen,
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#migas`,
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Inicio", "item": url },
          { "@type": "ListItem", "position": 2, "name": "Calculadora de mantenimiento", "item": `${url}#calculadora` },
        ],
      },
      {
        "@type": "HowTo",
        "name": HOWTO_NOMBRE,
        "description": "Pasos para obtener un rango orientativo de mantenimiento con CifraTaller.",
        "inLanguage": "es",
        "totalTime": "PT2M",
        "step": PASOS.map((paso, indice) => ({
          "@type": "HowToStep",
          "position": indice + 1,
          "name": paso.nombre,
          "text": paso.texto,
          "url": `${url}#como-funciona`,
        })),
      },
      {
        "@type": "FAQPage",
        "inLanguage": "es",
        "mainEntity": FAQ.map((item) => ({
          "@type": "Question",
          "name": item.pregunta,
          "acceptedAnswer": { "@type": "Answer", "text": item.respuesta },
        })),
      },
    ],
  };
  const json = JSON.stringify(grafo, null, 2).replaceAll("<", "\\u003c");
  return `<script type="application/ld+json">\n${json}\n</script>`;
}

function metas(precios) {
  const url = `${DOMINIO}/`;
  const imagen = `${DOMINIO}/og-imagen.png`;
  const alt = "CifraTaller, calculadora de coste de mantenimiento del coche";
  return `<title>${escapar(TITULO)}</title>
  <meta name="description" content="${escapar(DESCRIPCION)}">
  <link rel="canonical" href="${url}">
  <link rel="alternate" hreflang="es" href="${url}">
  <link rel="alternate" hreflang="x-default" href="${url}">
  <meta name="robots" content="index, follow, max-image-preview:large">
  <meta name="author" content="CifraTaller">
  <meta name="theme-color" content="#1c1712">
  <meta property="og:type" content="website">
  <meta property="og:locale" content="es_ES">
  <meta property="og:site_name" content="CifraTaller">
  <meta property="og:title" content="${escapar(TITULO)}">
  <meta property="og:description" content="${escapar(DESCRIPCION)}">
  <meta property="og:url" content="${url}">
  <meta property="og:image" content="${imagen}">
  <meta property="og:image:alt" content="${escapar(alt)}">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${escapar(TITULO)}">
  <meta name="twitter:description" content="${escapar(DESCRIPCION)}">
  <meta name="twitter:image" content="${imagen}">
  <meta name="twitter:image:alt" content="${escapar(alt)}">
  <!-- fecha de contenido: ${precios.actualizado} -->`;
}

export function aplicarFragmentos(html, css, precios, vehiculos) {
  const regiones = {
    "metas": metas(precios),
    "jsonld": datosEstructurados(precios),
    "h1": escapar(H1),
    "titulo-como": escapar(HOWTO_NOMBRE),
    "aviso-hero": escapar(DISCLAIMER),
    "aviso-resultado": escapar(DISCLAIMER),
    "aviso-tabla": escapar(DISCLAIMER),
    "num-servicios": String(precios.servicios.length),
    "num-marcas": String(vehiculos.marcas.length),
    "num-modelos": String(vehiculos.marcas.reduce((total, marca) => total + marca.modelos.length, 0)),
    "num-anio-min": String(precios.anioMin),
    "num-anio-max": String(precios.anioMax),
    "num-anio-ref": String(precios.anioReferencia),
    "fecha-catalogo": escapar(formatearFechaISO(precios.actualizado)),
    "opciones-marca": opcionesMarca(vehiculos),
    "opciones-modelo": opcionesModelo(vehiculos),
    "opciones-anio": opcionesAnio(precios),
    "opciones-servicio": opcionesServicio(precios),
    "opciones-moneda": opcionesMoneda(precios),
    "tabla-servicios": filasServicios(precios),
    "tabla-segmentos": filasSegmentos(precios),
    "tabla-antiguedad": filasAntiguedad(precios),
    "tabla-periodicidad": filasPeriodicidad(precios),
    "lista-modelos": listaModelos(precios, vehiculos),
    "ejemplo-calculo": ejemploCalculo(precios, vehiculos),
    "pasos": pasosHtml(),
    "faq": faqHtml(),
    "nota-dominio": DOMINIO.includes("ejemplo.com")
      ? `Dominio de ejemplo en los metadatos SEO: ${escapar(DOMINIO)}. Cámbialo en scripts/seo.mjs (constante DOMINIO) y vuelve a sincronizar antes de posicionar el sitio.`
      : `Dirección canónica de este sitio: ${escapar(DOMINIO)}.`,
  };

  let salida = html;
  for (const [id, inner] of Object.entries(regiones)) {
    salida = reemplazar(salida, id, inner);
  }

  const critico = extraerCritico(css);
  const estilo = `<style id="css-critico">\n${critico}\n</style>`;
  if (!/<style id="css-critico">[\s\S]*?<\/style>/.test(salida)) {
    throw new Error("Falta <style id=\"css-critico\"> en index.html");
  }
  salida = salida.replace(/<style id="css-critico">[\s\S]*?<\/style>/, estilo);
  return salida.endsWith("\n") ? salida : `${salida}\n`;
}

export function robotsTxt() {
  return `User-agent: *\nAllow: /\nDisallow: /scripts/\n\nSitemap: ${DOMINIO}/sitemap.xml\n`;
}

export function sitemapXml(fecha) {
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${DOMINIO}/</loc>
    <lastmod>${fecha}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>1.0</priority>
  </url>
</urlset>
`;
}
