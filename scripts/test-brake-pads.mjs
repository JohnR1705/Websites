// Pruebas de las funciones puras de us/guias/brake-pads (veredicto de grosor, millas restantes, síntomas, tipo).
import { readFileSync } from "node:fs";
import assert from "node:assert/strict";
const html = readFileSync(new URL("../us/guias/brake-pads/index.html", import.meta.url), "utf8");
const code = html.split("/*CALC*/")[1].split("/*END*/")[0];
const { toMm, padVerdict, milesLeft, symptomLevel, typeFor } = new Function(code + "; return {toMm,padVerdict,milesLeft,symptomLevel,typeFor};")();
// Conversión (coma decimal y pulgadas)
assert.equal(toMm("4,5", "mm"), 4.5);
assert.equal(toMm("0.125", "in"), 3.175);
assert.ok(Number.isNaN(toMm("abc", "mm")));
// Veredicto
assert.equal(padVerdict(0).state, "replace");
assert.equal(padVerdict(3.1).state, "replace");
assert.equal(padVerdict(3.175).state, "plan");
assert.equal(padVerdict(6.3).state, "plan");
assert.equal(padVerdict(6.35).state, "ok");
assert.equal(padVerdict(12).state, "ok");
assert.equal(padVerdict(-1).ok, false);
assert.equal(padVerdict(21).ok, false);
assert.equal(padVerdict(NaN).ok, false);
// Millas restantes (hechos a mano: 38000*(4-3.175)/7 = 4475 -> 4500)
assert.equal(milesLeft(11, 4, 38000), 4500);
assert.equal(milesLeft(11, 3, 38000), 0);
assert.equal(milesLeft(11, 11, 38000), null);
assert.equal(milesLeft(11, 4, 0), null);
assert.equal(milesLeft(12, 6.35, 30000), 16900);
console.log("test-brake-pads: OK");
