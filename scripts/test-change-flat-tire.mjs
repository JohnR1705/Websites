// Prueba de la funcion pura de us/guias/change-flat-tire/index.html (casos resueltos a mano)
import fs from "fs";
import assert from "assert";
const h=fs.readFileSync(new URL("../us/guias/change-flat-tire/index.html",import.meta.url),"utf8");
const src=h.split("/*CALC*/")[1].split("/*END*/")[0];
const {parse,evalSpare}=new Function(src+";return {parse,evalSpare}")();
const t=(ty,v,m,state)=>{const r=evalSpare(ty,v,m);assert.equal(r.ok,true);assert.equal(r.state,state,ty+v+"/"+m)};
t("spare",45,20,"ok");t("spare",50,20,"low");t("spare",55,10,"crit");t("spare",45,60,"low");t("spare",45,71,"crit");t("spare",45,50,"ok");
t("kit",45,100,"ok");t("kit",45,121,"crit");t("kit",51,1,"crit");
t("runflat",45,50,"ok");t("runflat",45,51,"crit");t("runflat",0,0,"ok");
assert.equal(evalSpare("spare",121,0).ok,false);assert.equal(evalSpare("spare",-1,0).ok,false);assert.equal(evalSpare("spare",40,1001).ok,false);assert.equal(evalSpare("x",40,1).ok,false);
assert.equal(parse("45,5"),45.5);assert.ok(isNaN(parse("abc")));assert.ok(isNaN(parse("")));assert.ok(isNaN(parse("12345")));
console.log("test-change-flat-tire: OK");
