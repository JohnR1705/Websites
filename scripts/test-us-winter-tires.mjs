// Prueba de las funciones puras de us/guias/winter-tires/index.html
import fs from "fs";
import assert from "assert";
const h=fs.readFileSync(new URL("../us/guias/winter-tires/index.html",import.meta.url),"utf8");
const src=h.split("/*CALC*/")[1].split("/*END*/")[0];
const {studs,annual,parseNum,parseInt0}=new Function(src+";return {studs,annual,parseNum,parseInt0}")();
const a=studs("WA",3,15);assert.equal(a.legal,true);assert.equal(a.next,16);assert.equal(a.len,151);
const b=studs("WA",4,10);assert.equal(b.legal,false);assert.equal(b.next,205);
assert.equal(studs("WA",11,1).legal,true);assert.equal(studs("WA",3,31).legal,true);   // bordes
assert.equal(studs("WA",3,31).next,0);assert.equal(studs("WA",4,1).legal,false);assert.equal(studs("WA",10,31).legal,false);
assert.equal(studs("ID",4,30).legal,true);assert.equal(studs("ID",5,1).legal,false);
assert.equal(studs("UT",10,14).legal,false);assert.equal(studs("UT",10,15).legal,true);
assert.equal(studs("MT",5,31).legal,true);assert.equal(studs("MT",6,1).legal,false);
assert.equal(studs("WA",2,30).ok,false);assert.equal(studs("XX",1,1).ok,false);assert.equal(studs("WA",1,0).ok,false);
assert.equal(annual(700,0,4,60).v,295);assert.equal(annual(700,400,4,30).v,335);
assert.equal(annual(700,0,0,60).ok,false);assert.equal(annual(-1,0,4,60).ok,false);
assert.equal(parseNum("70,5"),70.5);assert.ok(isNaN(parseNum("abc")));assert.ok(isNaN(parseInt0("1.5")));
console.log("test-us-winter-tires: OK");
