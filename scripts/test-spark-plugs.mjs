// Pruebas de las funciones puras de us/guias/spark-plugs (estimate y dueStatus). Todo son estimaciones.
import { readFileSync } from "node:fs";
import assert from "node:assert/strict";
const html = readFileSync(new URL("../us/guias/spark-plugs/index.html", import.meta.url), "utf8");
const code = html.split("/*CALC*/")[1].split("/*END*/")[0];
const { estimate, dueStatus } = new Function(code + "; return {estimate,dueStatus};")();
// 1. Rangos por cilindros
let r = estimate(4, "");
assert.deepEqual([r.plugs, r.low, r.high, r.open, r.verdict], [4, 100, 250, false, "none"]);
r = estimate("6", null);
assert.deepEqual([r.plugs, r.low, r.high], [6, 150, 350]);
r = estimate(8, undefined);
assert.deepEqual([r.plugs, r.low, r.high, r.open], [8, 200, 500, true]);
// 2. Veredicto del presupuesto (bordes y coma decimal)
assert.equal(estimate(4, 99.99).verdict, "below");
assert.equal(estimate(4, 100).verdict, "within");
assert.equal(estimate(4, "250").verdict, "within");
assert.equal(estimate(4, "250,5").verdict, "above");
assert.equal(estimate(8, 900).verdict, "above-open");
assert.equal(estimate(6, 0).verdict, "below");
// 3. Entradas inválidas
assert.equal(estimate(5, "").ok, false);
assert.equal(estimate(4, "abc").ok, false);
assert.equal(estimate(4, -1).ok, false);
assert.equal(estimate(4, 5001).ok, false);
// 4. Intervalo por tipo
let d = dueStatus("copper", 0);
assert.deepEqual([d.state, d.left], ["below", 20000]);
assert.equal(dueStatus("copper", 20000).state, "reached");
assert.equal(dueStatus("copper", 30000).state, "reached");
d = dueStatus("copper", 35000);
assert.deepEqual([d.state, d.over], ["past", 5000]);
d = dueStatus("iridium", 70000);
assert.deepEqual([d.state, d.left], ["below", 30000]);
assert.equal(dueStatus("platinum", 60000).state, "reached");
assert.equal(dueStatus("platinum", 250000).state, "reached");
assert.equal(dueStatus("platinum", 300000).ok, true);
assert.equal(dueStatus("platinum", 300001).ok, false);
assert.equal(dueStatus("platinum", -5).ok, false);
assert.equal(dueStatus("gold", 10).ok, false);
assert.equal(dueStatus("iridium", "abc").ok, false);
console.log("test-spark-plugs: OK");
