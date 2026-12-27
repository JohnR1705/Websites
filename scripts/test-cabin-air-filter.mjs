// Pruebas de las funciones puras de us/guias/cabin-air-filter (dueCheck, symptomVerdict, saving).
import { readFileSync } from "node:fs";
import assert from "node:assert/strict";
const html = readFileSync(new URL("../us/guias/cabin-air-filter/index.html", import.meta.url), "utf8");
const code = html.split("/*CALC*/")[1].split("/*END*/")[0];
const { dueCheck, symptomVerdict, saving } = new Function(code + "; return {dueCheck,symptomVerdict,saving};")();
// Kia 24 mo / 16,000 mi: 10,000 mi (62.5%) y 18 mo (75%) -> 75% usado, quedan 6,000 mi y 6 mo, antes los meses
let r = dueCheck("kia", 10000, 18);
assert.deepEqual([r.due, r.used, r.remMi, r.remMo, r.first], [false, 75, 6000, 6, "months"]);
r = dueCheck("kia", 16000, 0);
assert.deepEqual([r.due, r.used, r.remMi], [true, 100, 0]);
r = dueCheck("kia", 0, 0);
assert.deepEqual([r.due, r.used], [false, 0]);
// Ford solo millas
r = dueCheck("ford", 14999, 120);
assert.deepEqual([r.due, r.remMo, r.first], [false, null, "miles"]);
assert.equal(dueCheck("ford", 15000, 0).due, true);
// Tesla solo meses; HEPA 36
r = dueCheck("tesla", 90000, 23);
assert.deepEqual([r.due, r.remMi, r.remMo], [false, null, 1]);
assert.equal(dueCheck("teslah", 0, 24).due, false);
assert.equal(dueCheck("teslah", 0, 36).due, true);
// AAA 30,000: 15,000 mi -> 50 %
assert.equal(dueCheck("aaah", 15000, 0).used, 50);
// Entradas invalidas
assert.equal(dueCheck("xx", 0, 0).ok, false);
assert.equal(dueCheck("kia", -1, 0).ok, false);
assert.equal(dueCheck("kia", 1.5, 0).ok, false);
assert.equal(dueCheck("kia", 0, 241).ok, false);
assert.equal(dueCheck("kia", NaN, 0).ok, false);
// Sintomas
assert.equal(symptomVerdict(false, false, false).state, "none");
assert.equal(symptomVerdict(true, false, false).state, "check");
r = symptomVerdict(true, true, true);
assert.deepEqual([r.state, r.n], ["replace", 3]);
// Ahorro (hecho a mano: 100 - 30 = 70)
assert.deepEqual(saving(30, 100), { ok: true, save: 70, worse: false });
assert.equal(saving(45.5, 100).save, 54.5);
assert.equal(saving(0, 0).save, 0);
assert.equal(saving(120, 100).worse, true);
assert.equal(saving(-1, 100).ok, false);
assert.equal(saving(30, 1001).ok, false);
console.log("test-cabin-air-filter: OK");
