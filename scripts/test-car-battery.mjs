// Prueba de la función pura de us/guias/car-battery/index.html (casos resueltos a mano)
import fs from "fs";
import assert from "assert";
const h=fs.readFileSync(new URL("../us/guias/car-battery/index.html",import.meta.url),"utf8");
const src=h.split("/*CALC*/")[1].split("/*END*/")[0];
const {parse,evalBattery}=new Function(src+";return {parse,evalBattery}")();
const t=(m,v,lvl,state,est)=>{const r=evalBattery(m,v);assert.equal(r.ok,true);assert.equal(r.level,lvl,m+v);assert.equal(r.state,state,m+v);assert.equal(r.est,est,m+v)};
// reposo: puntos verificados sin sello
t("rest",12.6,"About 100%","ok",false);t("rest",13.2,"About 100%","ok",false);
t("rest",12.4,"About 75%","ok",false);t("rest",12.2,"About 50%","low",false);
t("rest",11.79,"Under 25%","crit",false);t("rest",0,"Under 25%","crit",false);
// reposo: bandas interpoladas con sello
t("rest",12.5,"About 75-100%","ok",true);t("rest",12.59,"About 75-100%","ok",true);
t("rest",12.3,"About 50-75%","low",true);t("rest",12.41,"About 75-100%","ok",true);t("rest",12.39,"About 50-75%","low",true);
t("rest",12.0,"About 25-50%","low",true);t("rest",11.8,"About 25-50%","low",true);
// arranque: 9.6 V mínimo (Bosch)
t("crank",9.6,"Meets minimum","ok",false);t("crank",9.2,"Below minimum","crit",false);
// motor en marcha: solo Haynes, siempre estimación
t("run",14.1,"Typical charging","ok",true);t("run",13.8,"Typical charging","ok",true);t("run",14.4,"Typical charging","ok",true);
t("run",13.0,"Below typical","low",true);t("run",15.0,"Above typical","crit",true);
// entradas
assert.equal(evalBattery("rest",17).ok,false);assert.equal(evalBattery("rest",-1).ok,false);assert.equal(evalBattery("rest",NaN).ok,false);
assert.equal(parse("12,3"),12.3);assert.equal(parse("12.3"),12.3);assert.ok(isNaN(parse("abc")));assert.ok(isNaN(parse("")));assert.ok(isNaN(parse("123")));
console.log("test-car-battery: OK");
