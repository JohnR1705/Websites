// Pruebas de las funciones puras de es/guias/adblue/index.html
import { readFileSync } from "node:fs";
import assert from "node:assert/strict";
const html = readFileSync(new URL("../es/guias/adblue/index.html", import.meta.url), "utf8");
const f = html.match(/\/\*<puras>\*\/([\s\S]*?)\/\*<\/puras>\*\//)[1];
const { num, estado, reposicion, orienta } = new Function(f + "\nreturn {num,estado,reposicion,orienta};")();
// 1. Coma decimal y separador de miles
assert.equal(num("2.400"), 2400); assert.equal(num("1,5"), 1.5); assert.equal(num("2.400,5 km"), 2400.5);
assert.ok(isNaN(num("")) && isNaN(num("abc")) && isNaN(num("1,2,3")));
// 2. Tramos y bordes de la cuenta atrás
assert.equal(estado(2401), "sin_aviso"); assert.equal(estado(2400), "aviso");
assert.equal(estado(601), "aviso"); assert.equal(estado(600), "urgente");
assert.equal(estado(0.5), "urgente"); assert.equal(estado(0), "vacio");
// 3. Entradas inválidas
assert.equal(estado(-1), null); assert.equal(estado(NaN), null); assert.equal(estado(Infinity), null); assert.equal(estado("100"), null);
// 4. Reposición: ejemplo resuelto 2.400 km, 1 L/1.000 km, 1,0 a 1,5 EUR/L
let r = reposicion(2400, 1, 1, 1.5);
assert.ok(Math.abs(r.litros - 2.4) < 1e-9 && Math.abs(r.min - 2.4) < 1e-9 && Math.abs(r.max - 3.6) < 1e-9);
assert.equal(r.pocoParaManual, true);                       // 2,4 L < 3,8 L del manual DS3/308
r = reposicion(2400, 2, 1, 1.5); assert.ok(Math.abs(r.litros - 4.8) < 1e-9); assert.equal(r.pocoParaManual, false);
// 5. Bordes de reposición: 0 km, valores grandes, entradas inválidas
r = reposicion(0, 1, 1, 1.5); assert.equal(r.litros, 0); assert.equal(r.pocoParaManual, false);
r = reposicion(20000, 1, 1, 1.5); assert.ok(Math.abs(r.litros - 20) < 1e-9);
assert.equal(reposicion(-5, 1, 1, 1.5), null); assert.equal(reposicion(100, 1, 1.5, 1), null); assert.equal(reposicion(NaN, 1, 1, 1.5), null);
// 6. Selector de síntoma y textos prohibidos
assert.equal(orienta("no_rearranque").n, "alto"); assert.equal(orienta("inexistente"), null); assert.equal(orienta("__proto__"), null);
const txt = JSON.stringify(f);
assert.ok(!/800/.test(txt) && !/dosis/i.test(orienta("aditivo").p.join(" ")));
assert.ok(!/cristaliz/i.test(orienta("marca_vacio").p.join(" ")));
// 7. Peso y estructura
assert.ok(Buffer.byteLength(html) < 150 * 1024);
assert.equal((html.match(/<h1[ >]/g) || []).length, 1);
console.log("test-adblue: OK");
