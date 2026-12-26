// Prueba de la función pura triage de us/guias/check-engine-light/index.html (casos resueltos a mano)
import fs from "fs";
import assert from "assert";
const h=fs.readFileSync(new URL("../us/guias/check-engine-light/index.html",import.meta.url),"utf8");
const src=h.split("/*CALC*/")[1].split("/*END*/")[0];
const {triage}=new Function(src+";return {triage}")();
const t=(o,level,reason)=>{const r=triage(o);assert.equal(r.ok,true);assert.equal(r.level,level,JSON.stringify(o));assert.equal(r.reason,reason,JSON.stringify(o))};
t({light:"flash"},"stop","flash");
t({light:"flash",cap:true},"stop","flash");            // parpadeo manda sobre el tapón
t({light:"solid"},"soon","solid");
t({light:"solid",smoke:true},"stop","symptom");
t({light:"solid",hot:true},"stop","symptom");
t({light:"solid",shake:true},"stop","symptom");
t({light:"off"},"watch","off");
t({light:"off",smoke:true},"stop","symptom");
assert.equal(triage({light:"solid",cap:true}).cap,true);
assert.equal(triage({light:"flash",cap:true}).cap,false);
assert.equal(triage({light:"x"}).ok,false);assert.equal(triage().ok,false);assert.equal(triage({}).ok,false);
console.log("test-check-engine-light: OK");
