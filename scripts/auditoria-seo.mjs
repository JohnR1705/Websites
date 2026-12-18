// Auditoría técnica de SEO_STANDARDS.md sobre todas las páginas del sitio.
// Uso: node scripts/auditoria-seo.mjs   (sale con código 1 si hay errores)
import { readdirSync, readFileSync, statSync, existsSync } from "node:fs";
import { join, relative } from "node:path";

const raiz = new URL("..", import.meta.url).pathname;
const DOMINIO = "https://costetaller.com";
const IGNORAR = new Set([".git", "node_modules", "scripts", "docs", ".claude", ".github", "css", "js", "data", "icons"]);
const paginas = [];
(function buscar(dir) {
  for (const n of readdirSync(dir)) {
    const r = join(dir, n);
    if (statSync(r).isDirectory()) { if (!IGNORAR.has(n)) buscar(r); }
    else if (n === "index.html") paginas.push(r);
  }
})(raiz);

const sitemap = readFileSync(join(raiz, "sitemap.xml"), "utf8");
const errores = [], avisos = [];
const titulos = new Map(), descripciones = new Map(), entrantes = new Map();
const url = (p) => `${DOMINIO}/${relative(raiz, p).replace(/index\.html$/, "")}`;
const legales = ["/aviso-legal/", "/privacidad/", "/contacto/", "/sobre-nosotros/"];

for (const p of paginas) {
  const s = readFileSync(p, "utf8"), u = url(p), ruta = u.replace(DOMINIO, "");
  const e = (m) => errores.push(`${ruta}: ${m}`), a = (m) => avisos.push(`${ruta}: ${m}`);
  const uno = (re) => (s.match(re) || [])[1];
  const titulo = uno(/<title>([^<]*)<\/title>/), desc = uno(/<meta name="description" content="([^"]*)"/);
  if (!titulo || titulo.length > 60) e(`title ausente o > 60 (${titulo?.length})`);
  if (!desc || desc.length < 120 || desc.length > 160) e(`description fuera de 120-160 (${desc?.length})`);
  if (titulos.has(titulo)) e(`title repetido con ${titulos.get(titulo)}`); titulos.set(titulo, ruta);
  if (descripciones.has(desc)) e(`description repetida con ${descripciones.get(desc)}`); descripciones.set(desc, ruta);
  const h1 = (s.match(/<h1[\s>]/g) || []).length; if (h1 !== 1) e(`${h1} H1`);
  const niveles = [...s.replace(/<script[\s\S]*?<\/script>/g, "").matchAll(/<h([1-6])[\s>]/g)].map((m) => +m[1]);
  niveles.forEach((n, i) => { if (i && n > niveles[i - 1] + 1) e(`salto de encabezado H${niveles[i - 1]} → H${n}`); });
  if (uno(/<link rel="canonical" href="([^"]*)"/) !== u) e("canonical no apunta a su propia URL");
  if (/name="robots" content="[^"]*noindex/.test(s)) e("noindex");
  for (const m of ['property="og:title"', 'property="og:description"', 'property="og:image"', 'property="og:url"', 'name="twitter:card"'])
    if (!s.includes(m)) e(`falta ${m}`);
  const lds = [...s.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
  const tipos = new Set();
  for (const m of lds) {
    let d;
    try { d = JSON.parse(m[1]); JSON.stringify(d, (k, v) => { if (k === "@type") [].concat(v).forEach((t) => tipos.add(t)); return v; }); }
    catch { e("JSON-LD no válido"); continue; }
    // Google marca como no válida una ruta de exploración con elementos sin URL (p. ej. "@id": null).
    if (d["@type"] === "BreadcrumbList") (d.itemListElement || []).forEach((it, i, a) => {
      const id = it.item && typeof it.item === "object" ? it.item["@id"] : it.item;
      if (!id && i < a.length - 1) e(`BreadcrumbList: el elemento ${it.position} no tiene URL`);
      if (it.position !== i + 1) e("BreadcrumbList: posiciones no consecutivas");
    });
  }
  if (!legales.includes(ruta)) {
    if (!tipos.has("BreadcrumbList")) e("falta BreadcrumbList");
    if (!tipos.has("FAQPage")) e("falta FAQPage");
    const esCalc = tipos.has("WebApplication") || tipos.has("SoftwareApplication") || ruta === "/";
    if (!esCalc && !tipos.has("Article") && !tipos.has("HowTo") && !tipos.has("BlogPosting")) e("falta WebApplication / Article / HowTo");
    if (esCalc && !s.includes("calculadora_uso")) e("falta el evento GA4 calculadora_uso");
    if (!/<time datetime="\d{4}-\d{2}-\d{2}"/.test(s) && !/dateModified/.test(s)) e("falta fecha de actualización visible o dateModified");
    if (!s.includes('href="/sobre-nosotros/"')) a("no enlaza a /sobre-nosotros/");
  }
  if ((s.match(/ca-pub-8890553883160723/g) || []).length !== 1) e("AdSense ausente o duplicado");
  if ((s.match(/gtag\/js\?id=G-230DP62TQ4/g) || []).length !== 1) e("GA4 ausente o duplicado");
  for (const m of s.matchAll(/<img\b[^>]*>/g)) if (!/\balt=/.test(m[0])) e("imagen sin alt");
  if (!sitemap.includes(`<loc>${u}</loc>`)) e("no está en sitemap.xml");
  const kb = Buffer.byteLength(s) / 1024; if (kb > 150) a(`HTML de ${kb.toFixed(0)} KB (> 150)`);
  for (const m of s.matchAll(/href="(\/[^"#?]*)"/g)) {
    const destino = m[1];
    if (/\.(svg|png|ico|css|js|json|webmanifest|txt|xml)$/.test(destino)) continue;
    const archivo = join(raiz, destino, destino.endsWith("/") ? "index.html" : "");
    if (!existsSync(archivo)) e(`enlace roto ${destino}`);
    if (destino !== ruta) entrantes.set(destino, (entrantes.get(destino) || 0) + 1);
  }
}
for (const p of paginas) { const r = url(p).replace(DOMINIO, ""); if (r !== "/" && !entrantes.get(r)) errores.push(`${r}: página huérfana (nadie la enlaza)`); }

avisos.forEach((m) => console.log("AVISO", m));
errores.forEach((m) => console.log("ERROR", m));
console.log(`${paginas.length} páginas, ${errores.length} errores, ${avisos.length} avisos`);
process.exit(errores.length ? 1 : 0);
