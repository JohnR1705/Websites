// Pruebas de las funciones puras de es/guias/correa-accesorios/index.html
import { readFileSync } from "node:fs";
import assert from "node:assert/strict";
const html = readFileSync(new URL("../es/guias/correa-accesorios/index.html", import.meta.url), "utf8");
const f = html.match(/\/\*<puras>\*\/([\s\S]*?)\/\*<\/puras>\*\//)[1];
const { diagnostico, SINT } = new Function(f + "\nreturn {diagnostico,SINT};")();
// 1. Sin síntomas o ids inválidos
assert.equal(diagnostico([]), null);
assert.equal(diagnostico(["zzz", "__proto__"]), null);
// 2. Un chirrido en frío: bajo, señala el tensor
let r = diagnostico(["frio"]); assert.equal(r.nivel, "bajo"); assert.deepEqual(r.zonas, ["ten"]);
// 3. Chirrido constante: medio
assert.equal(diagnostico(["siempre"]).nivel, "medio");
// 4. Grietas + brillo = 5 puntos: alto
assert.equal(diagnostico(["grietas", "brillo"]).nivel, "alto");
// 5. Temperatura: siempre urgente, ilumina la bomba de agua
r = diagnostico(["temp"]); assert.equal(r.nivel, "urgente"); assert.deepEqual(r.zonas, ["bomba"]);
// 6. Testigo y dirección (solos o combinados): urgente
for (const c of [["testigo"],["direccion"],["testigo","direccion"],["testigo","frio"],["direccion","grietas","ac"]]) assert.equal(diagnostico(c).nivel, "urgente", c.join());
r = diagnostico(["testigo", "direccion"]); assert.equal(r.nivel, "urgente"); assert.deepEqual(r.zonas.sort(), ["alt", "dir"]);
// 7. Duplicados no suman dos veces; borde 4 puntos = medio, 5 = alto
assert.equal(diagnostico(["frio", "frio"]).puntos, 1);
assert.equal(diagnostico(["frio", "ac", "frio"]).nivel, "medio");
assert.equal(diagnostico(["frio", "siempre", "ac"]).nivel, "medio"); // 4 puntos
assert.equal(diagnostico(["frio", "siempre", "ac", "brillo"]).nivel, "alto"); // 6
assert.equal(Object.keys(SINT).length, 8);
assert.match(html, /Para en un lugar seguro y llama a asistencia/);
assert.ok(!/4 años o 100\.000/.test(html));
console.log("OK: todas las pruebas de correa-accesorios pasan");
