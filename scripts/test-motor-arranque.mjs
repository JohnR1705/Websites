// Prueba la función evaluar() de es/guias/motor-de-arranque con casos resueltos a mano (umbrales Bosch).
import { readFileSync } from "node:fs";
import assert from "node:assert/strict";
const html = readFileSync(new URL("../es/guias/motor-de-arranque/index.html", import.meta.url), "utf8");
const src = html.split("/*EVAL:INI*/")[1].split("/*EVAL:FIN*/")[0];
const { aNumero, evaluar } = new Function(src + "; return {aNumero, evaluar};")();
assert.equal(aNumero("12,6"), 12.6);
assert.equal(aNumero("12.6"), 12.6);
assert.equal(aNumero(""), null);
assert.equal(aNumero("abc"), null);
assert.equal(evaluar(12.1, 10).c, "amb");      // reposo < 12,4: recargar
assert.equal(evaluar(12.6, null).c, "ok");     // solo reposo correcto
assert.equal(evaluar(12.6, 10.2).c, "ok");     // >= 9,6
assert.equal(evaluar(12.6, 9.6).c, "ok");      // borde
assert.equal(evaluar(12.6, 8.9).c, "mal");     // < 9,6
assert.equal(evaluar(12.6, 7.5).t, "Caída muy fuerte al arrancar"); // < 8
assert.equal(evaluar(12.4, 9.6).c, "ok");      // borde reposo
assert.equal(evaluar(0, 0).c, "amb");
assert.equal(evaluar(20, 5).c, "err");
assert.equal(evaluar(12.6, -1).c, "err");
console.log("test-motor-arranque: OK");
