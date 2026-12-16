import { readFileSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { calcular, integridadCatalogo } from "../js/calculadora.js";
import { aplicarFragmentos, robotsTxt, sitemapXml } from "./fragmentos.mjs";
import { DESCRIPCION, DISCLAIMER, DOMINIO, FAQ, H1, HOWTO_NOMBRE, PASOS, TITULO } from "./seo.mjs";

const raiz = join(dirname(fileURLToPath(import.meta.url)), "..");
const leer = (ruta) => readFileSync(join(raiz, ruta), "utf8");
const precios = JSON.parse(leer("data/precios.json"));
const vehiculos = JSON.parse(leer("data/vehiculos.json"));
const css = leer("css/estilos.css");
const html = leer("index.html");

let fallos = 0;
function afirmar(condicion, mensaje) {
  if (!condicion) {
    fallos += 1;
    console.error(`FALLO: ${mensaje}`);
  }
}

const integridad = integridadCatalogo(precios, vehiculos);
for (const mensaje of integridad) afirmar(false, mensaje);

const catalogo = (entrada) => calcular(entrada, precios, vehiculos);

const corolla = catalogo({ marca: "toyota", modelo: "corolla", anio: 2018, servicio: "aceite", moneda: "EUR" });
afirmar(corolla.ok, "El caso Corolla 2018 debería ser válido");
if (corolla.ok) {
  afirmar(corolla.resultado.total.media === 96, `Media Corolla esperada 96, obtenida ${corolla.resultado.total.media}`);
  afirmar(corolla.resultado.total.min === 54, `Mínimo Corolla esperado 54, obtenido ${corolla.resultado.total.min}`);
  afirmar(corolla.resultado.total.max === 165, `Máximo Corolla esperado 165, obtenido ${corolla.resultado.total.max}`);
  afirmar(corolla.resultado.piezas.media === 58 && corolla.resultado.manoObra.media === 38, "Desglose medio del Corolla");
  afirmar(corolla.resultado.edad === 8 && corolla.resultado.factorSegmento === 1 && corolla.resultado.factorAntiguedad === 1, "Factores del Corolla 2018");
}

const bmw = catalogo({ marca: "BMW", modelo: "Serie-3", anio: "2011", servicio: "aceite", moneda: "eur" });
afirmar(bmw.ok, "Mayúsculas y año en texto deberían normalizarse");
if (bmw.ok) {
  afirmar(bmw.resultado.piezas.media === 132, `Piezas medias BMW esperadas 132, obtenidas ${bmw.resultado.piezas.media}`);
  afirmar(bmw.resultado.manoObra.media === 86, `Mano de obra media BMW esperada 86, obtenida ${bmw.resultado.manoObra.media}`);
  afirmar(bmw.resultado.total.media === 218, `Total medio BMW esperado 218, obtenido ${bmw.resultado.total.media}`);
  afirmar(bmw.resultado.edad === 15, "Edad del BMW 2011");
}

// Solo euros: una conversión de moneda no es un precio local (SEO_STANDARDS.md, sección 5).
afirmar(precios.monedas.length === 1 && precios.monedas[0].codigo === "EUR", "El catálogo solo debe ofrecer euros");
const mxn = catalogo({ marca: "toyota", modelo: "corolla", anio: 2018, servicio: "aceite", moneda: "MXN" });
afirmar(!mxn.ok && mxn.errores.some((error) => error.campo === "moneda"), "MXN ya no debe calcularse");

const hilux = catalogo({ marca: "toyota", modelo: "hilux", anio: 2026, servicio: "alineacion", moneda: "EUR" });
afirmar(hilux.ok && hilux.resultado.piezas.min === 0, "La alineación puede tener piezas a cero en el mínimo");
afirmar(hilux.ok && hilux.resultado.segmento.id === "suv", "Hilux debe ser SUV/pickup");

const premiumSuv = catalogo({ marca: "toyota", modelo: "land-cruiser", anio: 2020, servicio: "frenos", moneda: "EUR" });
afirmar(premiumSuv.ok && premiumSuv.resultado.segmento.id === "premium", "Land Cruiser está en premium");

const invalidos = [
  [{}, "marca"],
  [{ marca: "toyota", modelo: "golf", anio: 2018, servicio: "aceite", moneda: "EUR" }, "modelo"],
  [{ marca: "toyota", modelo: "corolla", anio: 1994, servicio: "aceite", moneda: "EUR" }, "anio"],
  [{ marca: "toyota", modelo: "corolla", anio: 2027, servicio: "aceite", moneda: "EUR" }, "anio"],
  [{ marca: "toyota", modelo: "corolla", anio: 2018, servicio: "no-existe", moneda: "EUR" }, "servicio"],
  [{ marca: "<script>", modelo: "corolla", anio: 2018, servicio: "aceite", moneda: "EUR" }, "marca"],
];
for (const [entrada, campo] of invalidos) {
  const respuesta = catalogo(entrada);
  afirmar(!respuesta.ok, `Debería fallar: ${JSON.stringify(entrada)}`);
  afirmar(respuesta.errores.some((error) => error.campo === campo), `Falta el error de ${campo}`);
  afirmar(respuesta.errores.every((error) => !error.mensaje.includes("<")), "Un mensaje de error refleja HTML");
}

let combinaciones = 0;
for (const marca of vehiculos.marcas) {
  for (const modelo of marca.modelos) {
    for (let anio = precios.anioMin; anio <= precios.anioMax; anio += 1) {
      for (const servicio of precios.servicios) {
        for (const moneda of precios.monedas) {
          const respuesta = catalogo({
            marca: marca.id,
            modelo: modelo.id,
            anio,
            servicio: servicio.id,
            moneda: moneda.codigo,
          });
          combinaciones += 1;
          if (!respuesta.ok) {
            afirmar(false, `Combinación inválida ${marca.id} ${modelo.id} ${anio} ${servicio.id} ${moneda.codigo}`);
            continue;
          }
          const { piezas, manoObra, total } = respuesta.resultado;
          const cuadra = (parte) => parte.min <= parte.media && parte.media <= parte.max;
          if (!cuadra(piezas) || !cuadra(manoObra) || !cuadra(total)) {
            afirmar(false, `Rango desordenado ${marca.id} ${modelo.id} ${anio} ${servicio.id} ${moneda.codigo}`);
          }
          if (total.min !== piezas.min + manoObra.min || total.media !== piezas.media + manoObra.media || total.max !== piezas.max + manoObra.max) {
            afirmar(false, `El total no suma el desglose ${marca.id} ${modelo.id} ${anio} ${servicio.id}`);
          }
          if (![total.min, total.media, total.max].every((n) => Number.isFinite(n) && n >= 0)) {
            afirmar(false, `Importe no finito ${marca.id} ${modelo.id} ${anio}`);
          }
        }
      }
    }
  }
}
afirmar(combinaciones > 1000, "Se han probado muy pocas combinaciones");

const sincronizado = aplicarFragmentos(html, css, precios, vehiculos);
afirmar(sincronizado === html, "index.html no está sincronizado. Ejecuta node scripts/sincronizar-html.mjs");
afirmar(leer("robots.txt").includes(`Sitemap: ${DOMINIO}/sitemap.xml`), "robots.txt no apunta al sitemap del dominio");
afirmar(leer("sitemap.xml").includes(`<loc>${DOMINIO}/</loc>`), "sitemap.xml no incluye la portada");

afirmar(html.includes(`<html lang="es">`), "Falta lang=es");
afirmar((html.match(/<h1[\s>]/g) || []).length === 1, "Debe haber un solo h1");
afirmar(html.includes(H1), "El h1 no coincide");
afirmar(html.includes(TITULO), "Falta el title");
afirmar(html.includes(DESCRIPCION), "Falta la meta description");
afirmar(html.includes(`<link rel="canonical" href="${DOMINIO}/">`), "Falta la canonical");
afirmar(html.includes('property="og:title"'), "Falta Open Graph");
afirmar(html.includes('name="twitter:card" content="summary_large_image"'), "Falta Twitter Card");
afirmar(html.includes(DISCLAIMER), "Falta el aviso visible");
afirmar(html.split(DISCLAIMER).length - 1 >= 3, "El aviso debe verse en el hero, el resultado y la tabla");
afirmar(html.includes(HOWTO_NOMBRE), "Falta el título del HowTo");
for (const paso of PASOS) {
  afirmar(html.includes(paso.nombre) && html.includes(paso.texto), `Falta el paso visible: ${paso.nombre}`);
}
for (const item of FAQ) {
  afirmar(html.includes(item.pregunta) && html.includes(item.respuesta), `Falta la pregunta visible: ${item.pregunta}`);
}

const jsonld = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
afirmar(jsonld, "Falta JSON-LD");
if (jsonld) {
  const datos = JSON.parse(jsonld[1]);
  const tipos = datos["@graph"].map((nodo) => (Array.isArray(nodo["@type"]) ? nodo["@type"] : [nodo["@type"]])).flat();
  for (const tipo of ["WebApplication", "SoftwareApplication", "FAQPage", "BreadcrumbList", "HowTo", "WebPage"]) {
    afirmar(tipos.includes(tipo), `JSON-LD sin ${tipo}`);
  }
  afirmar(datos["@context"] === "https://schema.org", "JSON-LD sin contexto schema.org");
  const faq = datos["@graph"].find((nodo) => nodo["@type"] === "FAQPage");
  afirmar(faq.mainEntity.length === FAQ.length, "El FAQPage no tiene todas las preguntas");
  const howto = datos["@graph"].find((nodo) => nodo["@type"] === "HowTo");
  afirmar(howto.step.length === PASOS.length, "El HowTo no tiene todos los pasos");
  afirmar(howto.name === HOWTO_NOMBRE, "El nombre del HowTo no coincide");
}

afirmar((html.match(/\son[a-z]+=/gi) || []).length === 1, "Solo se admite el onload de la hoja de estilos");
afirmar(html.includes('type="module" src="js/app.js"'), "El JavaScript de la página debe ir diferido como módulo");
afirmar(!html.includes("<img"), "No hay imágenes de contenido; no debe haber img sin alt");

const app = leer("js/app.js");
const calculadora = leer("js/calculadora.js");
for (const [nombre, fuente] of [["app.js", app], ["calculadora.js", calculadora]]) {
  afirmar(!fuente.includes("innerHTML"), `${nombre} usa innerHTML`);
  afirmar(!fuente.includes("insertAdjacentHTML"), `${nombre} inserta HTML`);
  afirmar(!fuente.includes("eval("), `${nombre} usa eval`);
  afirmar(!fuente.includes("document.write"), `${nombre} usa document.write`);
  afirmar(!fuente.includes("console."), `${nombre} escribe en la consola`);
}

for (const archivo of [
  "favicon.svg",
  "favicon.ico",
  "icons/icon-192.png",
  "icons/icon-512.png",
  "og-imagen.png",
  "site.webmanifest",
  "404.html",
  "css/estilos.css",
  "js/app.js",
  "js/calculadora.js",
  "js/formato.js",
  "data/precios.json",
  "data/vehiculos.json",
  "README.md",
]) {
  afirmar(existsSync(join(raiz, archivo)), `Falta el archivo ${archivo}`);
}

const manifiesto = JSON.parse(leer("site.webmanifest"));
afirmar(manifiesto.lang === "es", "El manifiesto no está en español");
afirmar(Array.isArray(manifiesto.icons) && manifiesto.icons.length >= 2, "Faltan iconos en el manifiesto");

const tituloLargo = TITULO.length;
const descripcionLarga = DESCRIPCION.length;
afirmar(tituloLargo >= 35 && tituloLargo <= 65, `Title con longitud rara: ${tituloLargo}`);
afirmar(descripcionLarga >= 120 && descripcionLarga <= 170, `Description con longitud rara: ${descripcionLarga}`);

if (fallos > 0) {
  console.error(`${fallos} comprobaciones fallidas. Combinaciones probadas: ${combinaciones}.`);
  process.exit(1);
}
console.log(`OK. ${combinaciones} combinaciones de marca, modelo, año, servicio y moneda.`);
