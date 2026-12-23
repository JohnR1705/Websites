// Pruebas de las funciones puras de es/guias/discos-freno/index.html
import { readFileSync } from "node:fs";
import assert from "node:assert/strict";
const html = readFileSync(new URL("../es/guias/discos-freno/index.html", import.meta.url), "utf8");
const f = html.match(/\/\*FN\*\/([\s\S]*?)\/\*FN-END\*\//)[1];
const { parseMm, evaluarDisco, diagnostico, coste } = new Function(f + "\nreturn {parseMm,evaluarDisco,diagnostico,coste};")();
assert.equal(parseMm("22,4"), 22.4);
assert.ok(isNaN(parseMm("")) && isNaN(parseMm("x")) && isNaN(parseMm("-1")));
const ej = evaluarDisco("22", ["22,6", "22,4", "22,5", "22,7"]);
assert.equal(ej.nivel, "plan"); assert.equal(ej.margen, 0.4); assert.equal(ej.dif, 0.3);
assert.equal(evaluarDisco("22", ["23", "23,5", "24", "23"]).nivel, "ok");
assert.equal(evaluarDisco("22", ["23", "22", "24", "23"]).nivel, "cambiar");   // borde: igual a MIN TH
assert.equal(evaluarDisco("22", ["23", "21,9", "24", "23"]).nivel, "cambiar"); // un solo punto bajo
assert.equal(evaluarDisco("22", ["22,99", "23", "23", "23"]).nivel, "plan");   // borde 1 mm
assert.equal(evaluarDisco("22", ["23", "23", "23", "23"]).nivel, "ok");        // margen exacto 1 mm
assert.equal(evaluarDisco("", ["23", "23", "23", "23"]).nivel, "invalido");
assert.equal(evaluarDisco("22", ["23", "0", "23", "23"]).nivel, "invalido");
assert.equal(evaluarDisco("0", ["23", "23", "23", "23"]).nivel, "invalido");
assert.equal(diagnostico([]).nivel, "ok");
assert.equal(diagnostico(["volante"]).nivel, "plan");
assert.equal(diagnostico(["volante", "grieta"]).nivel, "urgente");
assert.equal(diagnostico(undefined).nivel, "ok");
assert.equal(coste("del", "solo").min, 200);
assert.equal(coste("del", "con").max, 450);
assert.equal(coste("amb", "con").min, 450);
assert.equal(coste("amb", "con").max, 850);
assert.equal(coste("xx", "solo"), null);
console.log("test-discos-freno: OK");
