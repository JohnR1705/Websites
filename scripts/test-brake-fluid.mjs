// Pruebas de las funciones puras de us/guias/brake-fluid (compatibilidad DOT, intervalo, síntomas).
import { readFileSync } from "node:fs";
import assert from "node:assert/strict";
const html = readFileSync(new URL("../us/guias/brake-fluid/index.html", import.meta.url), "utf8");
const code = html.split("/*CALC*/")[1].split("/*END*/")[0];
const { compat, intervalStatus, symptomLevel, RULES } = new Function(code + "; return {compat,intervalStatus,symptomLevel,RULES};")();
// Compatibilidad
assert.equal(compat("dot3", "dot4").state, "ok");
assert.equal(compat("dot4", "dot51").state, "ok");
assert.equal(compat("dot51", "dot3").state, "ok");
assert.equal(compat("dot4", "dot4").head, "Same fluid: fine");
assert.equal(compat("dot4", "dot5").state, "no");
assert.equal(compat("dot5", "dot3").state, "no");
assert.equal(compat("dot5", "dot5").state, "ok");
assert.equal(compat("unknown", "dot4").state, "plan");
assert.equal(compat("dot9", "dot4").ok, false);
assert.equal(compat("dot4", "unknown").ok, false);
// Intervalo (hechos a mano: 3/2=150%, 18000/20000=90%)
let r = intervalStatus(3, 18000, RULES.jd);
assert.deepEqual([r.due, r.by, r.pctYears, r.pctMiles], [true, "years", 150, 90]);
r = intervalStatus(1, 25000, RULES.jd);
assert.deepEqual([r.due, r.by, r.pctYears, r.pctMiles], [true, "miles", 50, 125]);
r = intervalStatus(0, 0, RULES.jd);
assert.deepEqual([r.due, r.by], [false, "none"]);
r = intervalStatus(2, 20000, RULES.jd);
assert.deepEqual([r.due, r.by], [true, "both"]);
r = intervalStatus("2,5", "30000", RULES.nor);
assert.deepEqual([r.due, r.by, r.pctYears, r.pctMiles], [true, "both", 125, 100]);
r = intervalStatus(0.5, 7500, RULES.sev);
assert.deepEqual([r.due, r.pctYears, r.pctMiles], [false, 50, 50]);
assert.equal(intervalStatus(-1, 100, RULES.jd).ok, false);
assert.equal(intervalStatus("abc", 100, RULES.jd).ok, false);
assert.equal(intervalStatus(1, 100, { y: 0, m: 100 }).ok, false);
assert.equal(intervalStatus(61, 100, RULES.jd).ok, false);
// Síntomas
assert.equal(symptomLevel([]), "none");
assert.equal(symptomLevel(["spongy"]), "soon");
assert.equal(symptomLevel(["spongy", "light"]), "urgent");
assert.equal(symptomLevel(["below"]), "urgent");
assert.equal(symptomLevel(["dark", "smell"]), "soon");
console.log("test-brake-fluid: OK");
