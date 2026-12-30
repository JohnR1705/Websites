import fs from 'fs';
import assert from 'assert';
const h=fs.readFileSync(new URL('../pe/guias/revision-tecnica-peru/index.html',import.meta.url),'utf8');
const src=h.split('/*LOGIC*/')[1].split('/*FIN*/')[0];
const L=new Function(src+';return{ultimoDigito,mesesPrimera,parseNumero,multaM27,perfil,linea};')();
const casos=[
 ['placa ABC-123 -> 3',()=>assert.equal(L.ultimoDigito('ABC-123'),3)],
 ['sin dígitos -> null',()=>assert.equal(L.ultimoDigito('ABC'),null)],
 ['dígito 5 -> julio y agosto',()=>assert.deepEqual(L.mesesPrimera(5),[7,8])],
 ['dígito 0 -> enero y febrero',()=>assert.deepEqual(L.mesesPrimera(0),[1,2])],
 ['dígito 9 -> diciembre; 10 y -1 -> null',()=>{assert.deepEqual(L.mesesPrimera(9),[12]);assert.equal(L.mesesPrimera(10),null);assert.equal(L.mesesPrimera(-1),null)}],
 ['M27 con UIT 5500 = 2750',()=>assert.equal(L.multaM27(5500),2750)],
 ['M27 con 0 y negativo = null',()=>{assert.equal(L.multaM27(0),null);assert.equal(L.multaM27(-5),null)}],
 ['coma decimal 5.500,50 -> 5500.5; M27 = 2750.25',()=>{assert.equal(L.parseNumero('5.500,50'),5500.5);assert.equal(L.multaM27(5500.5),2750.25)}],
 ['"5500", "5,5", "S/ 5 500", "abc"',()=>{assert.equal(L.parseNumero('5500'),5500);assert.equal(L.parseNumero('5,5'),5.5);assert.equal(L.parseNumero('S/ 5 500'),5500);assert.equal(L.parseNumero('abc'),null)}],
 ['particular 2022 en 2026: edad 4, toca, cada año',()=>{const p=L.perfil(2022,'part',2026);assert.equal(p.edad,4);assert.equal(p.estado,'toca');assert.equal(p.frecuencia,'cada año')}],
 ['particular 2023: límite; 2026: aún no',()=>{assert.equal(L.perfil(2023,'part',2026).estado,'limite');assert.equal(L.perfil(2026,'part',2026).estado,'aun')}],
 ['servicio 2023: edad 3 toca, cada 6 meses; 2005: cada 4 meses',()=>{assert.equal(L.perfil(2023,'serv',2026).estado,'toca');assert.equal(L.perfil(2023,'serv',2026).frecuencia,'cada 6 meses');assert.match(L.perfil(2005,'serv',2026).frecuencia,/4 meses/)}],
 ['año fuera de rango -> null (2027, 1900, texto)',()=>{assert.equal(L.perfil(2027,'part',2026),null);assert.equal(L.perfil(1900,'part',2026),null);assert.equal(L.perfil('x','part',2026),null)}],
 ['línea: 13 casillas, primera en 4 (particular)',()=>{const l=L.linea('part',4);assert.equal(l.length,13);assert.equal(l[4].tipo,'primera');assert.equal(l[3].tipo,'libre');assert.equal(l[5].tipo,'periodica');assert.ok(l[4].hoy)}],
];
let f=0;for(const[n,fn]of casos){try{fn();console.log('OK  ',n)}catch(e){f++;console.log('FALLA',n,e.message)}}
process.exit(f?1:0);
