// Pruebas de es/guias/puntos-carnet-conducir/index.html
import { readFileSync } from "node:fs";
import assert from "node:assert/strict";
const html = readFileSync(new URL("../es/guias/puntos-carnet-conducir/index.html", import.meta.url), "utf8");
const f = html.match(/\/\*FN\*\/([\s\S]*?)\/\*FN-END\*\//)[1];
const { simularSaldo, INF } = new Function(f + "; return { simularSaldo, INF };")();
const ix = (re) => INF.findIndex((i) => re.test(i.t));
const alc6 = ix(/más de 0,50/), alc4 = ix(/de 0,25/), movil = ix(/móvil sujetándolo/), semaf = ix(/semáforo/), aur = ix(/Auriculares/), v100 = ix(/100 euros/), v300 = ix(/300 euros/), v600 = ix(/600 euros/);
// 1. Sin infracciones
assert.deepEqual(simularSaldo(12, [], true, false), { suma: 0, perdida: 0, tope: false, excepcion: false, saldo: 12, bonus: 0, sinVigencia: false });
// 2. Una infracción simple
assert.equal(simularSaldo(12, [movil], true, false).saldo, 6);
assert.equal(simularSaldo(12, [aur], true, false).saldo, 9);
assert.equal(simularSaldo(12, [v100], true, false).saldo, 12);
assert.equal(simularSaldo(12, [v300], true, false).saldo, 10);
// 3. Tope de 8 al día (ejemplo de la página: 14, semáforo 4 + móvil 6 = 10 -> pierde 8)
let r = simularSaldo(14, [semaf, movil], true, false);
assert.equal(r.suma, 10); assert.equal(r.perdida, 8); assert.equal(r.saldo, 6); assert.equal(r.tope, true);
// 4. Distintos días: sin tope
r = simularSaldo(14, [semaf, movil], false, false);
assert.equal(r.perdida, 10); assert.equal(r.saldo, 4); assert.equal(r.tope, false);
// 5. Excepción muy grave: sin tope
r = simularSaldo(15, [alc6, movil, aur], true, false);
assert.equal(r.suma, 15); assert.equal(r.perdida, 15); assert.equal(r.saldo, 0); assert.equal(r.sinVigencia, true); assert.equal(r.excepcion, true);
// 6. Nunca por debajo de cero
r = simularSaldo(8, [alc6, alc6, v600], false, false);
assert.equal(r.saldo, 0); assert.equal(r.perdida, 8);
// 7. Bonificación del curso: +2, máximo 15, solo con saldo positivo
assert.equal(simularSaldo(14, [semaf, movil], true, true).saldo, 8);
assert.equal(simularSaldo(15, [], true, true).saldo, 15);
assert.equal(simularSaldo(14, [], true, true).saldo, 15);
assert.equal(simularSaldo(12, [alc6, alc6], false, true).saldo, 0);
// 8. Entradas inválidas
assert.equal(simularSaldo(10, [], true, false), null);
assert.equal(simularSaldo(12, [999], true, false), null);
// 9. Datos del BOE (data.json): 22 supuestos del anexo II y exceso de velocidad
assert.equal(INF.length, 27);
assert.equal(INF[alc4].p, 4); assert.equal(INF[alc6].p, 6);
assert.deepEqual(INF.slice(22).map((i) => i.p), [0, 2, 4, 6, 6]);
const filas = html.split(/id="h-an"/)[1].match(/<tr><td>[^<]+<\/td><th scope="row" class="n">\d<\/th><\/tr>/g);
assert.equal(filas.length, 22);
INF.slice(0, 22).forEach((it, k) => assert.ok(filas[k].includes(`class="n">${it.p}<`)));
// 9b. Flag x (excepción del tope, art. 64.4: 77.a muy grave, c, d, e, f, g, h, i) de cada supuesto
const ex = new Set([0, 1, 2, 3, 4, 5, 6, 26]);
INF.forEach((it, k) => assert.equal(it.x, ex.has(k) ? 1 : 0, `x de ${it.t}`));
assert.equal(INF[alc4].x, 1); assert.equal(INF[v600].x, 1); assert.equal(INF[v300].x, 0);
// 9c. Alcohol 0,25-0,50 (4) + otras infracciones el mismo día: sin tope
r = simularSaldo(15, [alc4, movil, semaf], true, false);
assert.equal(r.suma, 14); assert.equal(r.perdida, 14); assert.equal(r.saldo, 1); assert.equal(r.tope, false); assert.equal(r.excepcion, true);
r = simularSaldo(15, [alc4, movil, semaf], false, false);
assert.equal(r.perdida, 14);
// sin alcohol, las mismas otras infracciones sí topan
r = simularSaldo(15, [movil, semaf, aur], true, false);
assert.equal(r.perdida, 8); assert.equal(r.tope, true);
// 10. Reglas editoriales: nada eliminado, FAQ idéntico al JSON-LD
assert.ok(/27-12-2026/.test(html));
assert.ok(!/teléfono de la DGT|lo que resume la DGT|supuestos que la DGT|anexo IIII/.test(html));
assert.ok(/art\. 77/.test(html) && /párrafos a\), c\), d\), e\), f\), g\), h\) e i\)/.test(html));
assert.ok(!/delito|prisión|Código Penal|XX,XX|€\s*de tasa/i.test(html.replace(/<script[\s\S]*?<\/script>/g, "")));
const ld = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => JSON.parse(m[1]));
const faq = ld.find((x) => x["@type"] === "FAQPage").mainEntity;
assert.ok(faq.length >= 4 && faq.length <= 6);
const vis = [...html.matchAll(/<details><summary>([\s\S]*?)<\/summary><p>([\s\S]*?)<\/p><\/details>/g)];
const un = (s) => s.replace(/&quot;/g, '"').replace(/&#x27;/g, "'").replace(/&amp;/g, "&");
assert.equal(vis.length, faq.length);
faq.forEach((q, k) => { assert.equal(un(vis[k][1]), q.name); assert.equal(un(vis[k][2]), q.acceptedAnswer.text); });
assert.equal((html.match(/<h1[ >]/g) || []).length, 1);
console.log("test-puntos-carnet: OK");
