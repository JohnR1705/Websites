// Pruebas de la lógica de /es/calculadora-prestamo-coche/ (node scripts/test-prestamo-coche.mjs)
// Los valores esperados están resueltos a mano o con fórmula cerrada, no copiados de la propia función.
import fs from 'node:fs';
const html = fs.readFileSync(new URL('../es/calculadora-prestamo-coche/index.html', import.meta.url), 'utf8');
const src = html.slice(html.indexOf('function num('), html.indexOf('/*ENDLOGIC*/'));
const { num, calcular, comparar, taeBiseccion, cuadro } = new Function(src + ';return{num,calcular,comparar,taeBiseccion,cuadro}')();
const base = { precio: '', entrada: '', financiado: '', n: '', tin: '', apertura: '', estudio: '', uApertura: 'pct', uEstudio: 'pct' };
const T = [];
const cl = (a, b, tol = 0.005) => Math.abs(a - b) <= tol;
const t = (nombre, inp, chk) => {
  let ok = false, msg = '';
  try { ok = chk(calcular({ ...base, ...inp })); } catch (e) { msg = e.message; }
  T.push(ok); console.log((ok ? 'OK   ' : 'FAIL ') + nombre + (msg ? ' ' + msg : ''));
};
const u = (nombre, ok) => { T.push(!!ok); console.log((ok ? 'OK   ' : 'FAIL ') + nombre); };

// 1. 10.000 € a 12 meses, TIN 6 %: i = 0,005; C = 10000·0,005/(1−1,005^−12) = 860,6643; total 10.327,97; intereses 327,97; TAE ≈ 1,005^12 − 1 = 6,1678 %
t('1 cuota 10.000 € / 12 m / 6 %', { financiado: '10000', n: '12', tin: '6' },
  r => r.ok && cl(r.cuota, 860.66) && cl(r.intereses, 327.97, 0.06) && cl(r.tae, 6.1678, 0.01) && cl(r.comisiones, 0));
// 2. Sin intereses: 12.000 / 24 = 500 exactos, TAE 0
t('2 TIN 0: 12.000 € / 24 m = 500 €, TAE 0', { financiado: '12000', n: '24', tin: '0' },
  r => r.ok && r.cuota === 500 && r.intereses === 0 && r.tae === 0 && r.totalAdeudado === 12000);
// 3. TIN 12 %, sin comisiones, la TAE es 1,01^12 − 1 = 12,6825 % sea cual sea el plazo; cuota 10.000 € / 36 m = 332,14
t('3 TIN 12 % → TAE 12,6825 % y cuota 332,14', { financiado: '10000', n: '36', tin: '12' },
  r => r.ok && cl(r.cuota, 332.14) && cl(r.tae, 12.6825, 0.01));
// 4. 12.000 € a 5 años y 5 %: cuota 226,45 (fórmula cerrada)
t('4 12.000 € / 60 m / 5 % → 226,45 €', { financiado: '12000', n: '60', tin: '5' },
  r => r.ok && cl(r.cuota, 226.45) && cl(r.tae, 5.1162, 0.01));
// 5. Una sola cuota con comisión de 12 €: 1000 = 12 + 1000·(1+X)^(−1/12) → X = 0,988^−12 − 1 = 15,5890 %
t('5 n = 1, TIN 0, comisión 12 € → TAE 15,589 %', { financiado: '1000', n: '1', tin: '0', apertura: '12', uApertura: 'eur' },
  r => r.ok && r.cuota === 1000 && cl(r.tae, 15.589, 0.001) && r.comisiones === 12 && r.totalAdeudado === 1012);
// 6. Comisiones 1 % + 0,5 % (150 €) sobre 10.000 € a 12 meses sin interés: TAE 2,8356 % (bisección independiente)
t('6 comisiones 1 % + 0,5 %, TIN 0, 12 m → TAE 2,8356 %', { financiado: '10000', n: '12', tin: '0', apertura: '1', estudio: '0,5' },
  r => r.ok && cl(r.comisiones, 150) && cl(r.costeTotal, 150) && cl(r.tae, 2.8356, 0.005) && cl(r.totalAdeudado, 10150));
// 7. Precio y entrada: financiado = precio − entrada
t('7 financiado = 19.000 − 4.000 = 15.000', { precio: '19000', entrada: '4000', n: '48', tin: '7' },
  r => r.ok && r.P === 15000 && r.entrada === 4000 && r.precio === 19000);
// 8. Coma decimal y miles
u('8 num("12.000,50") = 12000,5 y num("12.000") = 12000 y num("7,5") = 7,5',
  num('12.000,50') === 12000.5 && num('12.000') === 12000 && num('7,5') === 7.5 && isNaN(num('')) && isNaN(num('abc')) && num('1.234.567,89') === 1234567.89);
t('9 acepta coma decimal en TIN y comisión', { financiado: '10000', n: '12', tin: '6,0', apertura: '1,5' },
  r => r.ok && cl(r.comisiones, 150) && cl(r.cuota, 860.66));
// 10. La tabla cierra: suma de capital = P, saldo final 0, cuota constante salvo la última
t('10 tabla de amortización cuadra (capital = P, saldo 0)', { financiado: '15000', n: '48', tin: '7' },
  r => r.ok && r.filas.length === 48 && cl(r.filas.reduce((a, f) => a + f.capital, 0), 15000, 0.001) && r.filas[47].saldo === 0 && cl(r.filas[0].interes, 87.5) && cl(r.filas[0].saldo, 14728.31) && cl(r.cuota, 359.19));
// 11. Ejemplo de la página (resuelto): 15.000 €, 48 m, 7 %, 1 % → coste 2.391,30 y TAE 7,78 %
t('11 ejemplo de la página: coste total 2.391,30 y TAE 7,78 %', { financiado: '15000', n: '48', tin: '7', apertura: '1' },
  r => r.ok && cl(r.intereses, 2241.3, 0.05) && cl(r.costeTotal, 2391.3, 0.05) && cl(r.tae, 7.78, 0.005) && cl(taeBiseccion(15000, r.filas.map(f => f.cuota), 0).tae, 7.2289, 0.01));
// 12. Bordes
t('12 error: entrada mayor que el precio', { precio: '5000', entrada: '6000', n: '12', tin: '5' }, r => !r.ok && !!r.errores.entrada);
t('13 error: plazo 0, 121 y 12,5', { financiado: '1000', n: '0', tin: '5' }, r => !r.ok && !!r.errores.n);
t('14 error: plazo 121', { financiado: '1000', n: '121', tin: '5' }, r => !r.ok && !!r.errores.n);
t('15 error: plazo decimal', { financiado: '1000', n: '12,5', tin: '5' }, r => !r.ok && !!r.errores.n);
t('16 error: importe 0 y sin precio', { financiado: '0', n: '12', tin: '5' }, r => !r.ok && !!r.errores.financiado);
t('17 error: TIN vacío y TIN negativo', { financiado: '1000', n: '12' }, r => !r.ok && !!r.errores.tin);
t('18 error: TIN negativo', { financiado: '1000', n: '12', tin: '-1' }, r => !r.ok && !!r.errores.tin);
t('19 error: comisión en % mayor que 20', { financiado: '1000', n: '12', tin: '5', apertura: '25' }, r => !r.ok && !!r.errores.apertura);
t('20 error: comisión en € mayor que el importe', { financiado: '1000', n: '12', tin: '5', estudio: '2000', uEstudio: 'eur' }, r => !r.ok && !!r.errores.estudio);
t('21 máximo: 10.000.000 € / 120 m / 60 % es finito', { financiado: '10000000', n: '120', tin: '60', apertura: '20', estudio: '20' },
  r => r.ok && Number.isFinite(r.cuota) && Number.isFinite(r.tae) && r.tae > 60 && cl(r.filas[119].saldo, 0));
t('22 mínimo: 1 € a 1 mes, TIN 0', { financiado: '1', n: '1', tin: '0' }, r => r.ok && r.cuota === 1 && r.tae === 0);
t('23 cuota con céntimos: 100 € / 3 m / TIN 0 → 33,33 + 33,33 + 33,34', { financiado: '100', n: '3', tin: '0' },
  r => r.ok && r.cuota === 33.33 && r.ultima === 33.34 && cl(r.pagadoCuotas, 100, 0.0001));
// 24. Comparación de plazos: mismo importe y comisiones, la cuota baja y el coste sube al alargar
const cmp = comparar({ ...base, financiado: '15000', n: '48', tin: '7', apertura: '1' }, [36, 48, 60, 72]);
u('24 comparar: cuotas decrecen, coste total crece, TAE decrece con comisión fija',
  cmp.length === 4 && cmp.every((c, i) => i === 0 || (c.cuota < cmp[i - 1].cuota && c.costeTotal > cmp[i - 1].costeTotal && c.tae < cmp[i - 1].tae)) && cl(cmp[0].cuota, 463.16) && cl(cmp[3].cuota, 255.74));
u('25 comparar con datos inválidos devuelve lista vacía', comparar({ ...base, n: '12' }, [24, 36]).length === 0);
// 26. Las cifras del HTML coinciden con la función
const eurEs = x => new Intl.NumberFormat('es-ES', { style: 'currency', currency: 'EUR', useGrouping: 'always' }).format(x).replace(/\u00a0/g, ' ');
const ej = calcular({ ...base, financiado: '15000', n: '48', tin: '7', apertura: '1' });
u('26 las cifras del ejemplo resuelto del HTML coinciden con el cálculo',
  [eurEs(ej.cuota), eurEs(ej.intereses), eurEs(ej.costeTotal), eurEs(ej.totalAdeudado)].every(s => html.includes(s)));
// 27. Los datos de data.json y de la página coinciden (TAE media del Banco de España)
const data = JSON.parse(fs.readFileSync(new URL('../es/calculadora-prestamo-coche/data.json', import.meta.url), 'utf8'));
const bde = data.banco_de_espana.tae_credito_consumo;
u('27 la TAE media del BdE de la página es la de data.json, verificada y con fecha',
  bde.verificado === true && /^https:\/\/www\.bde\.es\//.test(bde.fuente) && !!bde.fecha_consulta && html.includes('const BDE={"tae":' + bde.ultimo_dato.valor + ','));
u('28 el TIN no está precargado con ninguna cifra de mercado', data.banco_de_espana.tin_precargado === null);
// 29. FAQ: el JSON-LD coincide con el HTML visible
const ld = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map(m => JSON.parse(m[1]));
const faq = ld.find(d => d['@type'] === 'FAQPage').mainEntity;
u('29 FAQPage: 4-6 preguntas, idénticas a las visibles', faq.length >= 4 && faq.length <= 6 && faq.every(q => html.includes('<h3>' + q.name + '</h3>\n<p>' + q.acceptedAnswer.text + '</p>')));
const pasan = T.filter(Boolean).length;
console.log(`\n${pasan}/${T.length} pruebas correctas`);
process.exit(pasan === T.length ? 0 : 1);
