// Regenera sitemap.xml y robots.txt con la portada y cada /<pais>/<slug>/index.html
import { readdirSync, statSync, writeFileSync, existsSync } from "node:fs";
import { join } from "node:path";
import { DOMINIO } from "./seo.mjs";

const raiz = new URL("..", import.meta.url).pathname;
const hoy = new Date().toISOString().slice(0, 10);
const urls = [{ loc: `${DOMINIO}/`, prioridad: "1.0" }];

for (const fija of ["aviso-legal", "privacidad", "contacto"]) {
  if (existsSync(join(raiz, fija, "index.html"))) urls.push({ loc: `${DOMINIO}/${fija}/`, prioridad: "0.3" });
}

for (const pais of readdirSync(raiz)) {
  if (!/^[a-z]{2}$/.test(pais) || !statSync(join(raiz, pais)).isDirectory()) continue;
  for (const slug of readdirSync(join(raiz, pais))) {
    const html = join(raiz, pais, slug, "index.html");
    if (!existsSync(html)) continue;
    urls.push({ loc: `${DOMINIO}/${pais}/${slug}/`, prioridad: "0.8", lastmod: statSync(html).mtime.toISOString().slice(0, 10) });
  }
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
