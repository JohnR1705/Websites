// Pruebas de las funciones puras de es/guias/aire-acondicionado-coche/index.html
import { readFileSync } from "node:fs";
import assert from "node:assert/strict";
const html = readFileSync(new URL("../es/guias/aire-acondicionado-coche/index.html", import.meta.url), "utf8");
const f = html.match(/\/\*<puras>\*\/([\s\S]*?)\/\*<\/puras>\*\//)[1];
const { diagnostico, gasRestante, COSTE, SINT } = new Function(f + "\nreturn {diagnostico,gasRestante,COSTE,SINT};")();
// 1. Gas restante: 0 años = 100; ejemplo resuelto 1, 2 y 3 años
assert.equal(gasRestante(0, 10), 100);
assert.ok(Math.abs(gasRestante(1, 10) - 90) < 1e-9);
assert.ok(Math.abs(gasRestante(2, 10) - 81) < 1e-9);
assert.ok(Math.abs(gasRestante(3, 10) - 72.9) < 1e-9);
// 2. Bordes: pérdida 0 % y 100 %
assert.equal(gasRestante(5, 0), 100); assert.equal(gasRestante(5, 100), 0);
// 3. Entradas inválidas
for (const [a, p] of [[-1, 10], [NaN, 10], [2, -5], [2, 101], [Infinity, 10]]) assert.ok(isNaN(gasRestante(a, p)));
// 4. Diagnóstico por síntoma
assert.equal(diagnostico("poco", true).n, "medio");
assert.equal(diagnostico("poco", false).n, "alto");
assert.equal(diagnostico("olor", false).n, "bajo");
assert.equal(diagnostico("ruido", true).n, "alto");
assert.equal(diagnostico("nada", false), null);
// 5. El olor se atribuye a filtro/moho, no al gas; el ruido no afirma causa
assert.match(diagnostico("olor", false).c, /no el gas/);
assert.match(diagnostico("ruido", false).c, /no afirmamos/);
// 6. Rangos de precio coherentes con data.json
assert.deepEqual([COSTE.r134a.mn, COSTE.r134a.mx], [50, 100]);
assert.deepEqual([COSTE.r1234yf.mn, COSTE.r1234yf.mx], [90, 170]);
assert.deepEqual([COSTE.manguera.mn, COSTE.manguera.mx], [80, 200]);
assert.equal(COSTE.compresor.mn, 600); assert.equal(COSTE.compresor.mx, null);
assert.equal(Object.keys(SINT).length, 5);
// 7. Contenido: sin multas, sin ITV afirmada, sin 2018, FAQ = JSON-LD, sellos y fecha
assert.ok(!/2018/.test(html));
assert.ok(!/multa de|euros de multa|sanción de/i.test(html));
assert.ok(/Datos consultados el 27-12-2026/.test(html));
const ld = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => JSON.parse(m[1]));
const faq = ld.find((x) => x["@type"] === "FAQPage").mainEntity;
assert.ok(faq.length >= 4 && faq.length <= 6);
for (const q of faq) { assert.ok(html.includes("<summary>" + q.name + "</summary>")); assert.ok(html.includes(q.acceptedAnswer.text)); }
assert.ok(!/%%/.test(html), "quedan marcadores %% sin sustituir");
assert.ok(!/puede ser costosa|Deja de usar el aire acondicionado hasta/.test(html));
assert.ok(/es de 2017, no es vinculante/.test(html) && /RD 1066\/2026|Real Decreto 1066\/2026/.test(html));
console.log("OK test-aire-acondicionado-coche");
