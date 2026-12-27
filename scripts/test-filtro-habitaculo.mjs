// Pruebas de las funciones puras de es/guias/filtro-habitaculo/index.html
import { readFileSync } from "node:fs";
import assert from "node:assert/strict";
const html = readFileSync(new URL("../es/guias/filtro-habitaculo/index.html", import.meta.url), "utf8");
const f = html.match(/\/\*<puras>\*\/([\s\S]*?)\/\*<\/puras>\*\//)[1];
const { diagnostico, meses, coste, TIPOS, COSTE } = new Function(f + "\nreturn {diagnostico,meses,coste,TIPOS,COSTE};")();
// 1. Plazo: 25.000 km/año -> 7,2 meses (ejemplo resuelto); 8.000 km -> tope de 12 meses
assert.ok(Math.abs(meses(25000, false) - 7.2) < 1e-9);
assert.equal(meses(8000, false), 12);
assert.equal(meses(15000, false), 12);
// 2. Entorno duro: tope de 6 meses, sin subir un plazo ya menor
assert.equal(meses(8000, true), 6);
assert.ok(Math.abs(meses(40000, true) - 4.5) < 1e-9);
// 3. Entradas inválidas y bordes
for (const v of [0, -5, NaN, Infinity, 100001, "12000", null]) assert.ok(isNaN(meses(v, false)));
assert.ok(Math.abs(meses(100000, false) - 1.8) < 1e-9);
// 4. Diagnóstico por número de síntomas
assert.equal(diagnostico(["", "", "", "", ""]).nivel, "ok");
assert.equal(diagnostico(["olor", "", "", "", ""]).nivel, "medio");
assert.match(diagnostico(["olor", "", "", "", ""]).l.join(" "), /conducto/);
assert.equal(diagnostico(["olor", "caudal", "", "", ""]).nivel, "alto");
assert.equal(diagnostico(["olor", "caudal", "vaho", "polvo", "alergia"]).n, 5);
// 5. Coste: rangos de data.json y suma de mano de obra
assert.deepEqual(coste("part", false), { mn: 10, mx: 30 });
assert.deepEqual(coste("part", true), { mn: 30, mx: 80 });
assert.deepEqual(coste("carb", true), { mn: 30, mx: 100 });
assert.equal(coste("otro", false), null);
// 6. Tipos: el estándar no retiene gases, el carbón sí
assert.equal(TIPOS.part.g, 0); assert.equal(TIPOS.carb.g, 100);
// 7. Contenido: FAQ = JSON-LD, sin cifras legales, sellos, fecha, enlaces
const ld = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => JSON.parse(m[1]));
assert.ok(ld.some((x) => x["@type"] === "HowTo") && ld.some((x) => x["@type"] === "BreadcrumbList"));
const faq = ld.find((x) => x["@type"] === "FAQPage").mainEntity;
assert.ok(faq.length >= 4 && faq.length <= 6);
for (const q of faq) { assert.ok(html.includes("<summary>" + q.name + "</summary>")); assert.ok(html.includes("<p>" + q.acceptedAnswer.text + "</p>")); }
assert.ok(!/multa|sanción|sancion/i.test(html));
assert.ok(/Datos consultados el 27-12-2026/.test(html) && /class="sello">Estimación/.test(html));
for (const h of ['href="/"', 'href="/es/guias/cambio-aceite-coche/"', 'href="/es/guias/bujias-coche/"', 'href="/es/guias/aire-acondicionado-coche/"']) assert.ok(html.includes(h), h);
assert.equal((html.match(/<h1[ >]/g) || []).length, 1);
console.log("OK test-filtro-habitaculo");
