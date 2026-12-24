import fs from 'fs';
const s=fs.readFileSync(new URL('../mx/guias/cambio-de-propietario-coche/index.html',import.meta.url),'utf8');
const pure=s.split('/*PURE*/')[1].split('/*FIN*/')[0];
const {sumarDias,difDias}=new Function(pure+';return {sumarDias,difDias}')();
let fallos=0;
function eq(a,b,m){if(a!==b){fallos++;console.error('FALLO',m,a,b);}else console.log('ok',m);}
eq(sumarDias('2026-03-10',15),'2026-03-25','compra 10-mar +15');
eq(sumarDias('2026-12-20',15),'2027-01-04','cruza de año');
eq(sumarDias('2028-02-20',15),'2028-03-06','año bisiesto');
eq(sumarDias('2026-02-20',15),'2026-03-07','febrero no bisiesto');
eq(sumarDias('2026-05-05',0),'2026-05-05','0 días');
eq(difDias('2026-03-28','2026-03-25'),-3,'3 días de retraso');
eq(difDias('2026-03-10','2026-03-25'),15,'15 días restantes');
eq(sumarDias('basura',15),null,'entrada inválida');
const d=JSON.parse(fs.readFileSync(new URL('../mx/guias/cambio-de-propietario-coche/data.json',import.meta.url),'utf8'));
const v=d.valores.find(x=>x.id==='cdmx_derechos_cambio_propietario');
eq(v.valor,433,'derecho CDMX en data.json');
eq(s.includes('433 pesos'),true,'página muestra 433');
process.exit(fallos?1:0);
