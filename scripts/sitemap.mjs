// Regenera sitemap.xml y robots.txt con la portada y cada /<pais>/<slug>/index.html
import { readdirSync, statSync, writeFileSync, existsSync } from "node:fs";
import { join } from "node:path";
import { execFileSync } from "node:child_process";
import { DOMINIO } from "./seo.mjs";
import "./enlaces-portada.mjs"; // enlaza cada página nueva desde la portada

const raiz = new URL("..", import.meta.url).pathname;
const hoy = new Date().toISOString().slice(0, 10);
const urls = [{ loc: `${DOMINIO}/`, prioridad: "1.0" }];

for (const fija of ["sobre-nosotros", "aviso-legal", "privacidad", "contacto"]) {
  if (existsSync(join(raiz, fija, "index.html"))) urls.push({ loc: `${DOMINIO}/${fija}/`, prioridad: "0.3" });
}

// Fecha real de la última modificación (git), no la del clon; si no hay git, hoy.
function fechaGit(ruta) {
  try { return execFileSync("git", ["log", "-1", "--format=%cs", "--", ruta], { cwd: raiz }).toString().trim() || hoy; }
  catch { return hoy; }
}

// Recorre /<pais>/ en profundidad: calculadoras (/es/slug/) y guías (/es/guias/slug/).
function recorrer(dir, rel) {
  for (const nombre of readdirSync(dir)) {
    const ruta = join(dir, nombre);
    if (!statSync(ruta).isDirectory()) continue;
    const html = join(ruta, "index.html");
    if (existsSync(html)) urls.push({ loc: `${DOMINIO}/${rel}${nombre}/`, prioridad: "0.8", lastmod: fechaGit(html) });
    recorrer(ruta, `${rel}${nombre}/`);
  }
}
for (const pais of readdirSync(raiz)) {
  if (!/^[a-z]{2}$/.test(pais) || !statSync(join(raiz, pais)).isDirectory()) continue;
  recorrer(join(raiz, pais), `${pais}/`);
}

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(u => `  <url>
    <loc>${u.loc}</loc>
    <lastmod>${u.lastmod || hoy}</lastmod>
    <priority>${u.prioridad}</priority>
  </url>`).join("\n")}
</urlset>
`;
writeFileSync(join(raiz, "sitemap.xml"), xml);
writeFileSync(join(raiz, "robots.txt"), `User-agent: *\nAllow: /\nDisallow: /scripts/\nDisallow: /docs/\n\nSitemap: ${DOMINIO}/sitemap.xml\n`);
console.log(`sitemap.xml: ${urls.length} URL`);
