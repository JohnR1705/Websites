// Pruebas de las funciones puras de es/guias/catalizador-coche/index.html
import { readFileSync } from "node:fs";
import assert from "node:assert/strict";
const html = readFileSync(new URL("../es/guias/catalizador-coche/index.html", import.meta.url), "utf8");
const f = html.match(/\/\*<puras>\*\/([\s\S]*?)\/\*<\/puras>\*\//)[1];
const { num, gases, diagnostico, coste } = new Function(f + "\nreturn {num,gases,diagnostico,coste};")();
// 1. Coma decimal y entradas inválidas
assert.equal(num("0,15"), 0.15); assert.equal(num("0.15"), 0.15); assert.equal(num(" 1 "), 1);
assert.ok(isNaN(num("")) && isNaN(num("abc")) && isNaN(num("-1")) && isNaN(num("1,2,3")));
// 2. Ejemplo resuelto: matriculado 2010, CO 0,18 / 0,25, lambda 1,02 -> segunda serie
let r = gases(true, 0.18, 0.25, 1.02);
assert.equal(r.a, "ok"); assert.equal(r.b, "sobre"); assert.equal(r.c, "ok"); assert.equal(r.k, "segunda");
// 3. Bordes del límite: exactamente el límite pasa; 50 % por encima exacto no rechaza; más, sí
assert.equal(gases(true, 0.3, 0.2, 1.03).k, "dentro"); assert.equal(gases(true, 0.3, 0.2, 0.97).k, "dentro");
assert.equal(gases(true, 0.45, 0.2, 1).k, "segunda"); assert.equal(gases(true, 0.46, 0.2, 1).k, "rechazo");
// 4. Antes de julio de 2002: 0,5 y 0,3
assert.equal(gases(false, 0.5, 0.3, 1).k, "dentro"); assert.equal(gases(false, 0.76, 0.1, 1).k, "rechazo");
assert.equal(gases(false, 0.4, 0.31, 1).k, "segunda");
// 5. Lambda fuera de 1 +- 0,03
assert.equal(gases(true, 0, 0, 1.04).c, "fuera"); assert.equal(gases(true, 0, 0, 1.04).k, "segunda");
// 6. Cero y entradas inválidas
assert.equal(gases(true, 0, 0, 1).k, "dentro");
assert.equal(gases(true, NaN, 0, 1), null); assert.equal(gases(true, -1, 0, 1), null); assert.equal(gases(true, 0, 0, 0), null); assert.equal(gases(true, Infinity, 0, 1), null);
// 7. Diagnóstico: prioridades y sin afirmar avería segura
assert.equal(diagnostico(["pot"], "rojo").n, "alto");
assert.equal(diagnostico(["p0420"], "no").n, "medio");
assert.equal(diagnostico(["ruido", "pot"], "no").n, "medio");
assert.equal(diagnostico([], "motor").n, "medio"); assert.equal(diagnostico([], "no").n, "bajo");
assert.equal(diagnostico(["cons"], "no").n, "bajo");
// 8. Costes: pieza + mano de obra (80-200)
assert.deepEqual(coste("aft"), { min: 330, max: 900, maxOem: 900 });
assert.equal(coste("uni").min, 200); assert.equal(coste("uni").max, 500);
assert.equal(coste("oem").min, 680); assert.equal(coste("oem").max, null);
assert.equal(coste("__proto__"), null); assert.equal(coste("x"), null);
// 9. Peso y estructura
assert.ok(Buffer.byteLength(html) < 150 * 1024);
assert.equal((html.match(/<h1[ >]/g) || []).length, 1);
console.log("test-catalizador-coche: OK");
