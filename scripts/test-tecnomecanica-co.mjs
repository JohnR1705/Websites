import fs from 'fs';
const s=fs.readFileSync(new URL('../co/calculadora-precio-tecnomecanica/index.html',import.meta.url),'utf8');
const d=JSON.parse(fs.readFileSync(new URL('../co/calculadora-precio-tecnomecanica/data.json',import.meta.url),'utf8'));
const pure=s.match(/\/\*PURE\*\/([\s\S]*?)\/\*FINPURE\*\//)[1];
const F=new Function(pure+';return {UVB,IVA,RUNT,ANIO,RANGO,BANDAS,TIPOS,calcular,enPunto,subtotales,primera,ansv,pesos,sumar,antig,bandas}')();
let ok=0,n=0;const t=(m,c)=>{n++;if(c)ok++;console.log(c?'OK':'FALLA',n,m)};
// Parámetros coinciden con data.json (verificado: true)
t('UVB 2026 = 12.110 y coincide con data.json',F.UVB===12110&&d.parametros.uvb_2026_cop.valor===12110&&d.parametros.uvb_2026_cop.verificado===true);
t('IVA 19 % y RUNT $5.600 coinciden con data.json',F.IVA===d.parametros.iva_tarifa_general.valor&&F.RUNT===d.runt.valor_cop&&d.runt.verificado===true);
t('rangos UVB de la página = data.json',['moto','liviano','pesado'].every(k=>F.RANGO[k][0]===d.rango_cda_uvb_2024.valores[k].inferior&&F.RANGO[k][1]===d.rango_cda_uvb_2024.valores[k].superior));
const col=['moto','liviano_particular','liviano_publico','pesado_particular','pesado_publico'];
const mapa={a:'0-2',b:'3-7',c:'8-17',d:'17 o más'};
t('coeficientes ANSV de la página = data.json',Object.keys(mapa).every(k=>F.BANDAS[k].every((v,i)=>v===d.ansv_uvb_2024.bandas[mapa[k]][i]))&&col.length===5);
t('toda cifra legal usada está verificada',[d.parametros.uvb_2026_cop,d.parametros.iva_tarifa_general,d.rango_cda_uvb_2024,d.ansv_uvb_2024,d.runt,d.periodicidad.primera_particular_no_moto_anos,d.periodicidad.primera_moto_y_servicio_publico_anos,d.periodicidad.despues_anual].every(x=>x.verificado===true&&/^https?:/.test(x.fuente)&&x.fecha_consulta));
t('las cifras eliminadas no tienen valor',d.eliminadas_no_verificadas.every(x=>x.valor===null&&x.verificado===false));
// Cálculos resueltos a mano
t('moto mín: 10,96 × 12.110 = 132.726',F.pesos(10.96)===132726);
t('moto máx: 12,98 × 12.110 = 157.188',F.pesos(12.98)===157188);
t('liviano: 216.042 y 258.670',F.pesos(17.84)===216042&&F.pesos(21.36)===258670);
t('pesado: 350.221 y 422.155',F.pesos(28.92)===350221&&F.pesos(34.86)===422155);
t('ANSV 0,765 UVB = 9.264,15 → 9.300 (centena siguiente)',F.ansv(0.765)===9300);
t('ANSV 0,701 UVB = 8.489,11 → 8.500',F.ansv(0.701)===8500);
t('ningún coeficiente cae en múltiplo exacto de 100 (regla "siguiente" sin ambigüedad)',Object.values(F.BANDAS).flat().every(c=>Math.round(c*F.UVB*1000)%100000!==0));
const r=F.calcular('carro',2020);
t('carro 2020: antigüedad 6, CDA 216.042-258.670',r.ant===6&&r.cda[0]===216042&&r.cda[1]===258670);
t('carro 2020: IVA 41.048-49.147',r.iva[0]===41048&&r.iva[1]===49147);
t('carro 2020: ANSV 9.300, RUNT 5.600',r.ansv[0]===9300&&r.ansv[1]===9300&&r.runt===5600&&!r.ambiguo);
t('carro 2020: subtotal 271.990-322.717',JSON.stringify(F.subtotales(r))==='[271990,322717]');
t('moto 2022: subtotal 172.344-201.454 (ANSV 8.800)',JSON.stringify(F.subtotales(F.calcular('moto',2022)))==='[172344,201454]');
t('pesado particular 2020: 431.163-516.764',JSON.stringify(F.subtotales(F.calcular('pesp',2020)))==='[431163,516764]');
t('taxi 2020 usa ANSV de liviano público, tramo 3-7: 0,718 UVB = 8.695 → 8.700',F.calcular('taxi',2020).ansv[0]===8700);
// Bordes
t('modelo 2026 → antigüedad 0, banda 0-2',F.calcular('carro',2026).ant===0&&F.ansv(F.BANDAS.a[1])===9000);
t('modelo 2027 (año siguiente) → antigüedad 0, sin error',F.calcular('carro',2027).ant===0);
t('modelo 2028 = null (fuera de rango)',F.calcular('carro',2028)===null);
t('modelo 1949 = null',F.calcular('carro',1949)===null);
t('modelo con decimales o NaN = null',F.calcular('carro',2020.5)===null&&F.calcular('carro',NaN)===null);
t('tipo inexistente = null',F.calcular('avion',2020)===null);
t('tramos: 2, 3, 7, 8, 16 no son ambiguos',[2,3,7,8,16].every(a=>F.bandas(a).length===1));
t('17 años: dos tramos → rango y ambiguo=true',F.bandas(17).length===2&&F.calcular('carro',2009).ambiguo===true&&JSON.stringify(F.calcular('carro',2009).ansv)==='[9300,9700]');
t('18 años o más: tramo d',JSON.stringify(F.bandas(18))==='["d"]'&&F.calcular('carro',1950).ant===76);
t('deslizador 0 % = mínimo y 100 % = máximo',F.enPunto(r,0).total===271990&&F.enPunto(r,1).total===322717);
t('deslizador 50 % = punto medio del CDA',F.enPunto(r,.5).cda===237356);
t('total = CDA + IVA + ANSV + RUNT',(x=>x.total===x.cda+x.iva+x.ansv+x.runt)(F.enPunto(r,.3)));
// Primera revisión
const H='2026-12-19';
t('moto matriculada 15-01-2025 → 15-01-2027 (2 años, futura 27 días)',(x=>x.anos===2&&x.fecha==='2027-01-15'&&x.dias===27&&x.estado==='futura')(F.primera('moto','2025-01-15',H)));
t('servicio público 2 años',F.primera('taxi','2024-12-19',H).anos===2&&F.primera('taxi','2024-12-19',H).estado==='hoy');
t('particular 10-03-2021 → 5 años, vencida',(x=>x.anos===5&&x.fecha==='2026-03-10'&&x.estado==='vencida')(F.primera('carro','2021-03-10',H)));
t('excepción: 20-05-2017 → 6 años',F.primera('carro','2017-05-20',H).anos===6&&F.primera('carro','2018-05-19',H).anos===6);
t('fuera de la excepción: 19-05-2017 y 20-05-2018 → 5 años',F.primera('carro','2017-05-19',H).anos===5&&F.primera('carro','2018-05-20',H).anos===5);
t('la excepción no aplica a motos ni a servicio público',F.primera('moto','2017-08-01',H).anos===2&&F.primera('taxi','2017-08-01',H).anos===2);
t('matrícula 29-02-2024 + 5 años → 01-03-2029 (sin fecha inexistente)',F.primera('carro','2024-02-29',H).fecha==='2029-03-01');
t('matrícula futura, vacía o mal formada = null',F.primera('carro','2027-01-01',H)===null&&F.primera('carro','',H)===null&&F.primera('carro','10/03/2021',H)===null);
// Contenido
t('el HTML cita los mismos totales del ejemplo resuelto',s.includes('$271.990')&&s.includes('$322.717'));
t('FAQ del JSON-LD = FAQ visible',(()=>{const ld=[...s.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/g)].map(m=>JSON.parse(m[1])).find(x=>x['@type']==='FAQPage');const vis=[...s.matchAll(/<details><summary>(.*?)<\/summary><p>(.*?)<\/p><\/details>/g)];const un=h=>h.replace(/&lt;/g,'<').replace(/&amp;/g,'&');return ld.mainEntity.length===vis.length&&ld.mainEntity.every((q,i)=>q.name===un(vis[i][1])&&q.acceptedAnswer.text===un(vis[i][2]))})());
console.log(ok+'/'+n);process.exit(ok===n?0:1);
