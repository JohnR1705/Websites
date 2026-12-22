import fs from 'fs';
const s=fs.readFileSync(new URL('../co/guias/pico-y-placa/index.html',import.meta.url),'utf8');
const pure=s.match(/\/\*PURE\*\/([\s\S]*?)\/\*FINPURE\*\//)[1];
const F=new Function(pure+';return {evaluar,CIUDADES,ORDEN}')();
const d=JSON.parse(fs.readFileSync(new URL('../co/guias/pico-y-placa/data.json',import.meta.url),'utf8'));
const v=id=>d.valores.find(x=>x.id===id);
let ok=0,n=0;const t=(m,c)=>{n++;if(c)ok++;console.log(c?'OK':'FALLA',n,m)};
const k=(...a)=>{const r=F.evaluar(...a);return r&&(r.e+':'+(r.dia||r.paridad||''))};
t('Bogotá carro 3 (grupo 1-5): días pares',k('bog','carro',3)==='restr:pares');
t('Bogotá carro 0 (borde): días impares',k('bog','carro',0)==='restr:impares');
t('Bogotá moto: exenta',k('bog','moto',7)==='exenta:');
t('Medellín carro 3: jueves; 8: lunes; 0: miércoles',k('med','carro',3)==='restr:jue'&&k('med','carro',8)==='restr:lun'&&k('med','carro',0)==='restr:mie');
t('Medellín moto usa misma tabla',k('med','moto',9)==='restr:vie');
t('Cali carro 0: lunes; 4: miércoles; moto exenta',k('cal','carro',0)==='restr:lun'&&k('cal','carro',4)==='restr:mie'&&k('cal','moto',4)==='exenta:');
t('Bucaramanga carro 5: lunes; 0: miércoles; moto 2: jueves',k('buc','carro',5)==='restr:lun'&&k('buc','carro',0)==='restr:mie'&&k('buc','moto',2)==='restr:jue');
t('entradas inválidas = null',F.evaluar('bog','carro',10)===null&&F.evaluar('bog','carro',-1)===null&&F.evaluar('bog','carro',2.5)===null&&F.evaluar('bog','carro','5')===null&&F.evaluar('xx','carro',5)===null&&F.evaluar('bog','bici',5)===null);
t('cada dígito cae en un solo día (Medellín, Cali, Bucaramanga) y en una paridad (Bogotá)',['med','cal','buc'].every(c=>[0,1,2,3,4,5,6,7,8,9].every(x=>F.ORDEN.filter(o=>F.CIUDADES[c].carro.dias[o].includes(x)).length===1))&&[0,1,2,3,4,5,6,7,8,9].every(x=>F.CIUDADES.bog.carro.pares.includes(x)!==F.CIUDADES.bog.carro.impares.includes(x)));
// Datos de la página = data.json
const mp={lun:'lun',mar:'mar',mie:'mie',jue:'jue',vie:'vie'};
for(const [c,id] of [['med','med_rotacion'],['cal','cal_rotacion'],['buc','buc_rotacion_oct_dic']])
  t('tabla '+c+' = data.json',F.ORDEN.every(o=>JSON.stringify(F.CIUDADES[c].carro.dias[o])===JSON.stringify(v(id).valor[o])));
t('Bogotá = data.json',JSON.stringify(F.CIUDADES.bog.carro.pares)===JSON.stringify(v('bog_regla_diciembre_2026').valor.pares_restringidos)&&JSON.stringify(F.CIUDADES.bog.carro.impares)===JSON.stringify(v('bog_regla_diciembre_2026').valor.impares_restringidos));
// Bogotá contra el calendario oficial de diciembre de 2026 (pueden circular 1-5 en impares, 6-0 en pares)
const pueden={1:'1-5',2:'6-0',3:'1-5',4:'6-0',7:'1-5',9:'1-5',10:'6-0',11:'1-5',14:'6-0',15:'1-5',16:'6-0',17:'1-5',18:'6-0',21:'1-5',22:'6-0',23:'1-5',24:'6-0',28:'6-0',29:'1-5',30:'6-0',31:'1-5'};
t('Bogotá: paridad coincide con 21 días del calendario SDM de dic-2026',Object.entries(pueden).every(([dia,p])=>{const par=dia%2===0?'pares':'impares';const lo=p==='1-5'?[6,7,8,9,0]:[1,2,3,4,5];return lo.every(x=>F.evaluar('bog','carro',x).paridad===par)}));
t('cifras no verificadas fuera de la página (Cali 2027, Medellín suspensión): marcadas sin verificar',v('cal_2027_prensa').verificado===false&&v('med_suspension_dic_2026').verificado===false&&/Sin confirmar/.test(s));
t('la página no publica multas en pesos',!/\$\s?\d[\d.]*\s*(por multa|de multa)/i.test(s));
t('toda cifra verificada tiene fuente y fecha',d.valores.filter(x=>x.verificado).every(x=>x.fuente&&x.fecha_consulta));
t('Cali: moto exenta con matiz 1.er semestre + comunicado de agosto',/primer semestre de 2026 y el comunicado de agosto/.test(F.CIUDADES.cal.moto.por)&&/Secretaría de Movilidad/.test(F.CIUDADES.cal.moto.por)&&/cal_excepciones/.test(JSON.stringify(d))&&/12-15 ago 2026/.test(v('cal_excepciones').descripcion));
t('Bucaramanga: resultado menciona sábados 9:00-13:00',/sábados/.test(F.CIUDADES.buc.sab)&&/9:00/.test(F.CIUDADES.buc.sab)&&/1:00/.test(F.CIUDADES.buc.sab));
t('sin tasa por congestión caducada ni "Mande" ni "área metropolitana" en Medellín',!/2\.920\.000|480\.000|121\.000|tasa por congestión/i.test(s)&&!/tasa_congestion|2920000/.test(JSON.stringify(d))&&!/Mande el calendario/.test(s)&&!/área metropolitana/.test(s));
console.log(ok+'/'+n);process.exit(ok===n?0:1);
