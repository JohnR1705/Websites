// Pruebas de las funciones puras de es/guias/bomba-de-agua-coche (diagnóstico bomba/termostato y ventana de cambio).
import { readFileSync } from "node:fs";
import assert from "node:assert/strict";
const html = readFileSync(new URL("../es/guias/bomba-de-agua-coche/index.html", import.meta.url), "utf8");
const code = html.split("/*CALC*/")[1].split("/*END*/")[0];
const { diagnostico, ventana } = new Function(code + "; return {diagnostico,ventana};")();
const base = { fuga:false, ruido:false, nivel:false, sube:false, frio:false, vapor:false };
const d = (o) => diagnostico({ ...base, ...o });
// Sin síntomas
assert.equal(d({}).v, null);
// Fuga + ruido: bomba 6, termo 0
let r = d({ fuga:true, ruido:true });
assert.deepEqual([r.b, r.t, r.v, r.urgente], [6, 0, "bomba", true]);
// Fuga sola y nivel bajo solo: urgente
assert.equal(d({ fuga:true }).urgente, true);
assert.equal(d({ nivel:true }).urgente, true);
// Solo ruido o solo frío: no urgente
assert.equal(d({ ruido:true }).urgente, false);
assert.equal(d({ frio:true }).urgente, false);
// Solo frío: termostato 4
r = d({ frio:true });
assert.deepEqual([r.b, r.t, r.v], [0, 4, "termostato"]);
// Sube de temperatura solo: b1 t2 -> diferencia 1 = mixto, urgente
r = d({ sube:true });
assert.deepEqual([r.b, r.t, r.v, r.urgente], [1, 2, "mixto", true]);
// Fuga + sube: b4 t2 -> bomba
assert.equal(d({ fuga:true, sube:true }).v, "bomba");
// Vapor solo: b1 t1 mixto urgente
r = d({ vapor:true });
assert.deepEqual([r.v, r.urgente], ["mixto", true]);
// Nivel + frío: b2 t4 -> termostato (borde diferencia 2)
assert.equal(d({ nivel:true, frio:true }).v, "termostato");
// Ventana: ejemplo resuelto 120000 km, 9 años
r = ventana(120000, 9);
assert.deepEqual([r.ok, r.estado, r.restKm, r.restAnos], [true, "dentro", 40000, 1]);
// Bordes
assert.equal(ventana(0, 0).estado, "antes");
assert.deepEqual([ventana(0, 0).faltaKm, ventana(0, 0).faltaAnos], [80000, 7]);
assert.equal(ventana(79999, 6.9).estado, "antes");
assert.equal(ventana(80000, 0).estado, "dentro");
assert.equal(ventana(0, 7).estado, "dentro");
assert.equal(ventana(160000, 1).estado, "superada");
assert.equal(ventana(1000, 10).estado, "superada");
assert.equal(ventana(-1, 3).ok, false);
assert.equal(ventana(NaN, 3).ok, false);
console.log("OK test-bomba-agua-coche");
