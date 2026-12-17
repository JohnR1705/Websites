// Pruebas de las funciones puras de es/guias/tipos-seguro-coche/index.html
import { readFileSync } from "node:fs";
import assert from "node:assert/strict";
const html = readFileSync(new URL("../es/guias/tipos-seguro-coche/index.html", import.meta.url), "utf8");
const js = html.match(/<script>\n\(function\(\)\{[\s\S]*?<\/script>/)[0].replace(/<\/?script>/g, "");
const f = js.match(/function num\([\s\S]*?\n\/\* Función pura 1[\s\S]*?\nwindow\.__seg/)[0].replace(/\nwindow\.__seg$/, "");
const { num, siniestro, orientar } = new Function(f + "\nreturn {num,siniestro,orientar};")();
assert.equal(num("1.800,50"), 1800.5);
assert.equal(num("3.500"), 3500);
assert.ok(isNaN(num("")) && isNaN(num("abc")));
assert.deepEqual(siniestro(3500, 1800, 300), { terceros: 1800, conFranquicia: 300, sinFranquicia: 0, ahorro: 1500, superaValor: false });
assert.equal(siniestro(1000, 200, 500).conFranquicia, 200);   // franquicia mayor que el daño
assert.equal(siniestro(1000, 0, 300).ahorro, 0);               // sin daño
assert.equal(siniestro(1000, 1500, 0).superaValor, true);      // supera valor
assert.equal(siniestro(-1, 10, 10), null);
assert.equal(orientar(2, 0, 1, 0).nivel, 3);                   // financiado
assert.equal(orientar(0, 2, 0, 0).tipo, "Todo riesgo con franquicia");
assert.equal(orientar(1, 1, 0, 0).tipo, "Terceros ampliado");
assert.equal(orientar(2, 0, 0, 0).nivel, 1);
assert.equal(orientar(2, 0, 0, 1).nivel, 2);
console.log("test-tipos-seguro-coche: OK");
