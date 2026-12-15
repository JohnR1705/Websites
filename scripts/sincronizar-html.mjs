import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { aplicarFragmentos, robotsTxt, sitemapXml } from "./fragmentos.mjs";

const raiz = join(dirname(fileURLToPath(import.meta.url)), "..");
const precios = JSON.parse(readFileSync(join(raiz, "data/precios.json"), "utf8"));
const vehiculos = JSON.parse(readFileSync(join(raiz, "data/vehiculos.json"), "utf8"));
const css = readFileSync(join(raiz, "css/estilos.css"), "utf8");
const htmlPath = join(raiz, "index.html");
const actual = readFileSync(htmlPath, "utf8");
const siguiente = aplicarFragmentos(actual, css, precios, vehiculos);

if (siguiente !== actual) {
  writeFileSync(htmlPath, siguiente);
  console.log("index.html actualizado");
} else {
  console.log("index.html ya estaba sincronizado");
}

writeFileSync(join(raiz, "robots.txt"), robotsTxt());
writeFileSync(join(raiz, "sitemap.xml"), sitemapXml(precios.actualizado));
await import("./sitemap.mjs"); // sitemap y robots con todas las páginas
console.log("robots.txt y sitemap.xml escritos");
