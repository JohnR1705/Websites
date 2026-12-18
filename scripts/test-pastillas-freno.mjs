// Pruebas de las funciones puras de es/guias/pastillas-freno/index.html
import { readFileSync } from "node:fs";
import assert from "node:assert/strict";
const html = readFileSync(new URL("../es/guias/pastillas-freno/index.html", import.meta.url), "utf8");
const f = html.match(/\/\*FN\*\/([\s\S]*?)\/\*FN-END\*\//)[1];
const { parseMm, evaluarEspesor, diagnostico, coste, anchoFric } = new Function(f + "\nreturn {parseMm,evaluarEspesor,diagnostico,coste,anchoFric};")();
assert.equal(parseMm("3,5"), 3.5);                                  // coma decimal
assert.ok(isNaN(parseMm("")) && isNaN(parseMm("abc")) && isNaN(parseMm("-2")));
assert.equal(evaluarEspesor(6).nivel, "ok");
assert.equal(evaluarEspesor(4.5).nivel, "ok");
assert.equal(evaluarEspesor(4).nivel, "plan");                      // borde Bosch
assert.equal(evaluarEspesor(3.5).nivel, "plan");
assert.equal(evaluarEspesor(3).nivel, "cambiar");                   // borde Kia/Brembo
assert.equal(evaluarEspesor(0.5).nivel, "cambiar");
assert.equal(evaluarEspesor(0).nivel, "agotado");                   // borde 0
assert.equal(evaluarEspesor(12).nivel, "ok");                       // máximo
assert.equal(evaluarEspesor(12.5).nivel, "invalido");               // sobre pastilla nueva
assert.equal(evaluarEspesor(parseMm("3,5")).nivel, "plan");
assert.equal(evaluarEspesor(NaN).nivel, "invalido");
assert.equal(diagnostico([]).nivel, "ok");
assert.equal(diagnostico(["testigo", "chirrido"]).nivel, "plan");
assert.equal(diagnostico(["testigo", "roce"]).nivel, "urgente");
assert.equal(diagnostico(["tira"]).nivel, "urgente");
assert.equal(diagnostico(undefined).nivel, "ok");
assert.equal(coste("pastillasEje").min, 200);
assert.equal(coste("pastillasDiscos").max, 1300);
assert.match(coste("pastillasDiscos").rango, /^500\s€ - 1\.300\s€$/);
assert.equal(coste("xx"), null);
assert.equal(anchoFric(0), 0);
assert.equal(anchoFric(12), 100);
assert.equal(anchoFric(99), 100);
assert.equal(anchoFric(6), 50);
console.log("OK: todas las pruebas pasan");
