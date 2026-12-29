// Pruebas de las funciones puras de us/guias/car-registration (casos resueltos a mano)
import { readFileSync } from "node:fs";
import assert from "node:assert/strict";
const html = readFileSync(new URL("../us/guias/car-registration/index.html", import.meta.url), "utf8");
const js = html.match(/<script>\n\(function\(\)\{\nfunction nf[\s\S]*?\n\}\)\(\);\n<\/script>/)[0];
const fn = js.match(/window\.caFees[\s\S]*?(?=var \$=)/)[0];
const w = {}; new Function("window", "function r2(n){return Math.round(n*100)/100}" + fn)(w);
assert.equal(w.caFees(30000, false).total, 437);      // 76+34+195+132
assert.equal(w.caFees(0, false).total, 143);          // 76+34+0+33
assert.equal(w.caFees(4999, false).items[3][1], 33);
assert.equal(w.caFees(5000, false).items[3][1], 66);
assert.equal(w.caFees(60000, true).total, 76 + 34 + 390 + 231 + 121); // 852
assert.equal(w.caFees(-1, false), null);
assert.equal(w.txFees(11.5, false).total, 62.25);
assert.equal(w.txFees(0, true).total, 250.75);
assert.equal(w.txFees(21.5, false).total, 72.25);
assert.equal(w.txFees(22, false), null);
assert.equal(w.flFees(3200, true, true).total, 275.5);
assert.equal(w.flFees(2499, false, false).total, 14.5);
assert.equal(w.flFees(2500, false, false).total, 22.5);
assert.equal(w.flFees(3500, false, false).total, 32.5);
console.log("OK car-registration");
