// Prueba de fluidStatus() de us/guias/transmission-fluid/index.html
import { readFileSync } from "node:fs";
import assert from "node:assert/strict";
const s = readFileSync(new URL("../us/guias/transmission-fluid/index.html", import.meta.url), "utf8");
const m = s.match(/var RANGES=[\s\S]*?window\.fluidStatus=function[\s\S]*?\n\};/);
const w = {}; new Function("window", m[0])(w);
const f = w.fluidStatus;
assert.equal(f("auto", 0).status, "below");
assert.equal(f("auto", 60000).status, "inside");
assert.equal(f("cvt", 100000).status, "inside");
assert.equal(f("cvt", 100001).status, "above");
assert.equal(f("dct", 29999).status, "below");
assert.equal(f("manual", 45000).status, "inside");
assert.equal(f("auto", 400000).pos, 100);
assert.equal(f("auto", 75000).pos, 50);
assert.equal(f("xx", 10), null);
assert.equal(f("auto", -1), null);
assert.equal(f("auto", NaN), null);
console.log("OK: 11 casos");
