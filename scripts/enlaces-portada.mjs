// Mantiene en la portada la sección "Otras calculadoras y guías" con un enlace a cada
// página de /<pais>/..., la más nueva primero. Así Google descubre cada página nueva
// desde una URL que ya rastrea a menudo. Lo llama sitemap.mjs: no hace falta ejecutarlo aparte.
import { readdirSync, readFileSync, statSync, writeFileSync, existsSync } from "node:fs";
import { join } from "node:path";
import { execFileSync } from "node:child_process";

const raiz = new URL("..", import.meta.url).pathname;
const INI = "<!-- enlaces-paginas:inicio -->";
const FIN = "<!-- enlaces-paginas:fin -->";

function fechaAlta(ruta) {
  try {
    const f = execFileSync("git", ["log", "--diff-filter=A", "--format=%cI", "--", ruta], { cwd: raiz }).toString().trim().split("\n").pop();
    return f || new Date().toISOString();
  } catch { return new Date().toISOString(); }
}
const limpiar = s => s.replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();
const esc = s => s.replace(/&(?!\w+;|#\d+;)/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");

const paginas = [];
function recorrer(dir, rel) {
  for (const nombre of readdirSync(dir)) {
    const ruta = join(dir, nombre);
    if (!statSync(ruta).isDirectory()) continue;
    const html = join(ruta, "index.html");
    if (existsSync(html)) {
      const t = readFileSync(html, "utf8");
      const h1 = limpiar((t.match(/<h1[^>]*>([\s\S]*?)<\/h1>/) || [, nombre])[1]);
      const desc = (t.match(/<meta name="description" content="([^"]*)"/) || [, ""])[1];
      const tipo = rel.includes("guias/") ? "Guía" : "Calculadora";
      paginas.push({ url: `/${rel}${nombre}/`, h1, desc, tipo, alta: fechaAlta(html) });
    }
    recorrer(ruta, `${rel}${nombre}/`);
  }
}
for (const pais of readdirSync(raiz)) {
  if (/^[a-z]{2}$/.test(pais) && statSync(join(raiz, pais)).isDirectory()) recorrer(join(raiz, pais), `${pais}/`);
}
paginas.sort((a, b) => b.alta.localeCompare(a.alta) || a.url.localeCompare(b.url));

const bloque = `${INI}
        <ul class="otras-lista">
${paginas.map(p => `          <li><a href="${p.url}"><span class="otras-tipo">${p.tipo}</span><strong>${esc(p.h1)}</strong><span class="otras-desc">${esc(p.desc)}</span></a></li>`).join("\n")}
        </ul>
        ${FIN}`;

const portada = join(raiz, "index.html");
const html = readFileSync(portada, "utf8");
const i = html.indexOf(INI), j = html.indexOf(FIN);
if (i < 0 || j < 0) { console.error("Faltan los marcadores enlaces-paginas en index.html"); process.exit(1); }
const nuevo = html.slice(0, i) + bloque + html.slice(j + FIN.length);
if (nuevo !== html) writeFileSync(portada, nuevo);
console.log(`portada: ${paginas.length} enlaces a calculadoras y guías`);
