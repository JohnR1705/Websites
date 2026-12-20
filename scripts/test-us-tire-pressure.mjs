// Prueba de la función pura de us/guias/tire-pressure-tpms-light/index.html
import fs from "fs";
import assert from "assert";
const h=fs.readFileSync(new URL("../us/guias/tire-pressure-tpms-light/index.html",import.meta.url),"utf8");
const src=h.split("/*CALC*/")[1].split("/*END*/")[0];
const {parse,evalTire}=new Function(src+";return {parse,evalTire}")();
const a=evalTire(35,28,1,0);
assert.equal(a.warn,26.25);assert.equal(a.under,7);assert.equal(a.pct,20);assert.equal(a.state,"low");assert.equal(a.fuel,0.35);
const b=evalTire(35,26,1,0);assert.equal(b.state,"warn");assert.equal(b.pct,25.7);
assert.equal(evalTire(35,26.25,1,0).state,"warn");           // borde exacto
assert.equal(evalTire(35,26.26,1,0).state,"low");
const c=evalTire(35,28,4,0);assert.equal(c.fuel,1.4);
assert.equal(evalTire(35,35,4,0).state,"ok");assert.equal(evalTire(35,40,4,0).under,0);
assert.equal(evalTire(35,0,4,0).state,"warn");                // lectura 0
assert.equal(evalTire(35,28,1,40).cold,4);
assert.equal(parse("28,5"),28.5);assert.ok(isNaN(parse("abc")));assert.ok(isNaN(parse("")));
assert.equal(evalTire(10,5,1,0).ok,false);assert.equal(evalTire(35,-1,1,0).ok,false);
console.log("test-us-tire-pressure: OK");
