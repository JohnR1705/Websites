// Prueba de las funciones puras de us/guias/alternator/index.html (casos resueltos a mano)
import fs from "fs";
import assert from "assert";
const h=fs.readFileSync(new URL("../us/guias/alternator/index.html",import.meta.url),"utf8");
const src=h.split("/*CALC*/")[1].split("/*END*/")[0];
const {parse,evalCharging,evalSymptoms,tripCheck,quoteCheck}=new Function(src+";return {parse,evalCharging,evalSymptoms,tripCheck,quoteCheck}")();
const c=(off,run,kind,band)=>{const r=evalCharging(off,run);assert.equal(r.ok,true,off+"/"+run);assert.equal(r.kind,kind,off+"/"+run);if(band)assert.equal(r.band,band,off+"/"+run)};
// carga normal 13.0-14.5 V (Denso), umbral <13.2 V
c(12.6,14.1,"ok","normal");c(12.5,13.2,"ok","normal");c(12.5,14.5,"ok","normal");
// bateria baja en reposo con carga normal
c(12.1,14.2,"battery","normal");c(11.5,13.8,"battery","normal");
// alternador sospechoso (<13.0) y borde 13.0-13.2
c(12.6,12.5,"alternator","low");c(12.6,12.99,"alternator","low");c(11.8,12.0,"alternator","low");c(12.5,0,"alternator","low");
c(12.6,13.0,"retest","border");c(12.6,13.19,"retest","border");
// demasiado alto
c(12.6,14.51,"regulator","high");c(12.6,16.5,"regulator","high");c(12.6,16.51,"stop","danger");
// texto distingue bateria baja en reposo
assert.ok(/also low/.test(evalCharging(11.8,12.0).text));assert.ok(/healthy level/.test(evalCharging(12.6,12.5).text));
// entradas
assert.equal(evalCharging(-1,13).ok,false);assert.equal(evalCharging(12,21).ok,false);assert.equal(evalCharging(NaN,13).ok,false);
assert.equal(parse("13,8"),13.8);assert.equal(parse("14.2"),14.2);assert.ok(isNaN(parse("abc")));assert.ok(isNaN(parse("")));assert.ok(isNaN(parse("-1")));assert.ok(isNaN(parse("1,2,3")));
// sintomas
assert.equal(evalSymptoms([]).level,"none");assert.equal(evalSymptoms(["noise"]).level,"possible");assert.equal(evalSymptoms(["noise","elec"]).level,"possible");
assert.equal(evalSymptoms(["warn"]).level,"high");assert.equal(evalSymptoms(["noise","elec","smell"]).level,"high");
// trayecto (estimacion RepairPal: ~30 min o menos, menos de noche)
assert.equal(tripCheck(30,false).level,"inside");assert.equal(tripCheck(31,false).level,"over");assert.equal(tripCheck(5,true).level,"night");
assert.equal(tripCheck(0,false).ok,false);assert.equal(tripCheck(601,false).ok,false);assert.equal(tripCheck(1,false).level,"inside");
// presupuesto (RepairPal 809-1088 USD)
assert.equal(quoteCheck(808).level,"below");assert.equal(quoteCheck(809).level,"within");assert.equal(quoteCheck(1088).level,"within");assert.equal(quoteCheck(1088.01).level,"above");
assert.equal(quoteCheck(0).ok,false);assert.equal(quoteCheck(20001).ok,false);assert.equal(613+196,809);assert.equal(800+288,1088);
// contenido: sin cifras prohibidas
assert.ok(!/13\.8(-| to )14\.4/.test(h),"rango 13.8-14.4 presente");
console.log("test-alternator-us: OK");
