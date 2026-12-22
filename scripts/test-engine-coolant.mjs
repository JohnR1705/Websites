// Pruebas de las funciones puras de us/guias/engine-coolant (nivel, intervalos, mezcla 50/50).
import { readFileSync } from "node:fs";
import assert from "node:assert/strict";
const html = readFileSync(new URL("../us/guias/engine-coolant/index.html", import.meta.url), "utf8");
const code = html.split("/*CALC*/")[1].split("/*END*/")[0];
const { levelVerdict, dueCheck, mixCalc } = new Function(code + "; return {levelVerdict,dueCheck,mixCalc};")();
// Nivel
assert.equal(levelVerdict(50, false).state, "ok");
assert.equal(levelVerdict(25, false).state, "ok");
assert.equal(levelVerdict(75, false).state, "ok");
assert.equal(levelVerdict(24, false).state, "low");
assert.equal(levelVerdict(76, false).state, "high");
assert.equal(levelVerdict(0, false).state, "empty");
assert.equal(levelVerdict(50, true).state, "hot");
assert.equal(levelVerdict(0, true).state, "hot");
assert.equal(levelVerdict(101, false).ok, false);
assert.equal(levelVerdict(NaN, false).ok, false);
// Intervalos (hechos a mano)
let r = dueCheck("toy", "later", 40000, 30);
assert.deepEqual([r.due, r.remMi, r.remMo, r.first], [false, 10000, 30, "miles"]);
r = dueCheck("toy", "first", 100000, 0);
assert.equal(r.due, true);
r = dueCheck("kia", "later", 5000, 24);
assert.equal(r.due, true);
r = dueCheck("ford", "first", 0, 0);
assert.deepEqual([r.remMi, r.remMo, r.due], [105000, 72, false]);
r = dueCheck("gm", "later", 149999, 59);
assert.equal(r.due, false);
r = dueCheck("aaa", "first", 20000, 1);
assert.deepEqual([r.remMi, r.remMo, r.first], [10000, 23, "miles"]);
assert.equal(dueCheck("aaa", "first", -1, 0).ok, false);
assert.equal(dueCheck("aaa", "first", 1.5, 0).ok, false);
assert.equal(dueCheck("xx", "first", 0, 0).ok, false);
assert.equal(dueCheck("aaa", "zz", 0, 0).ok, false);
// Mezcla 50/50
r = mixCalc(10);
assert.deepEqual([r.conc, r.water, r.gal, r.jugs], [5, 5, 1.25, 2]);
r = mixCalc(7.5);
assert.deepEqual([r.conc, r.jugs], [3.75, 1]);
assert.equal(mixCalc(0.5).ok, false);
assert.equal(mixCalc(61).ok, false);
assert.equal(mixCalc(NaN).ok, false);
console.log("test-engine-coolant: todo OK");
