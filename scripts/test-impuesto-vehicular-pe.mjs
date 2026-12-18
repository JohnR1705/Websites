// Prueba la función pura del impuesto vehicular de Perú (SAT Lima, ejercicio 2026).
import fs from 'fs';
const s = fs.readFileSync(new URL('../pe/impuesto-vehicular/index.html', import.meta.url), 'utf8');
const bloque = s.match(/\/\*CALC-INICIO\*\/([\s\S]*?)\/\*CALC-FIN\*\//)[1];
const { calc, num, fmt } = new Function(bloque + ';return {calc:calc,num:num,fmt:fmt};')();
let ok = 0, n = 0;
const t = (d, c) => { n++; if (c) { ok++; console.log('OK', n, d); } else console.log('FALLA', n, d); };
const nbsp = x => x.replace(/\u00a0/g, ' ');

// Ejemplo de data.json: tabla 52 170, adquisición 48 000 -> base 52 170, 1 % = 521,70, cuota 130,43
let r = calc({ adq: 48000, tabla: 52170, anio: 2025 });
t('ejemplo: base = tabla 52 170', r.baseC === 5217000 && r.manda === 'tabla');
t('ejemplo: impuesto 521,70 (> mínimo)', r.totalC === 52170 && !r.usaMin);
t('ejemplo: cuota 130,43', r.cuotaC === 13043);
// Gana la adquisición cuando es mayor que la tabla
r = calc({ adq: 60000, tabla: 52170, anio: 2024 });
t('adquisición mayor: base 60 000, impuesto 600,00', r.manda === 'adq' && r.totalC === 60000);
// Mínimo: 1 % de 5 000 = 50 < 82,50
r = calc({ adq: 5000, tabla: 0, anio: 2025 });
t('mínimo S/ 82,50 cuando el 1 % es menor', r.totalC === 8250 && r.usaMin && r.sinTabla);
// Borde del mínimo: base 8 250 -> 1 % = 82,50 exacto; base 8 249 -> mínimo
t('borde: base 8 250 da 82,50 sin usar mínimo', calc({ adq: 8250, tabla: 0, anio: 2025 }).totalC === 8250 && !calc({ adq: 8250, tabla: 0, anio: 2025 }).usaMin);
t('borde: base 8 249 aplica el mínimo', calc({ adq: 8249, tabla: 0, anio: 2025 }).usaMin === true);
t('cuota mínima 82,50/4 = 20,63', calc({ adq: 1000, tabla: 0, anio: 2025 }).cuotaC === 2063);
// Solo tabla
r = calc({ adq: 0, tabla: 52170, anio: 2025 });
t('solo tabla: base 52 170 y aviso sinAdq', r.totalC === 52170 && r.sinAdq);
// Plazo de 3 años
t('inscrito 2025: paga 2026 y hasta 2028', calc({ adq: 1e5, tabla: 0, anio: 2025 }).estado === 'afecto' && calc({ adq: 1e5, tabla: 0, anio: 2025 }).ultimo === 2028 && calc({ adq: 1e5, tabla: 0, anio: 2025 }).quedan === 2);
t('inscrito 2023: último año 2026', calc({ adq: 1e5, tabla: 0, anio: 2023 }).quedan === 0);
t('inscrito 2022: fuera', calc({ adq: 1e5, tabla: 0, anio: 2022 }).estado === 'fuera');
t('inscrito 2026: aún no (empieza 2027)', calc({ adq: 1e5, tabla: 0, anio: 2026 }).estado === 'aun');
// Entradas inválidas y límites
t('sin valores -> null', calc({ adq: 0, tabla: 0, anio: 2025 }) === null && calc({ adq: NaN, tabla: NaN, anio: 2025 }) === null);
t('negativos -> null', calc({ adq: -5, tabla: -1, anio: 2025 }) === null);
t('más de 1 000 millones -> null', calc({ adq: 2e9, tabla: 0, anio: 2025 }) === null);
// Parseo de números (coma o punto decimal, separadores de miles)
t('num "52 170" = 52170', num('52 170') === 52170);
t('num "82,50" = 82.5 (coma decimal)', num('82,50') === 82.5);
t('num "82.50" = 82.5 (punto decimal)', num('82.50') === 82.5);
t('num "48,000" = 48000 (miles)', num('48,000') === 48000);
t('num "1.234.567,89"', num('1.234.567,89') === 1234567.89);
t('num "S/ 48 000,5"', num('S/ 48 000,5') === 48000.5);
t('num texto inválido = NaN', isNaN(num('abc')) && isNaN(num('12,3456')) && isNaN(num('')));
// Formato en soles
t('fmt 52170 céntimos = S/ 521,70', nbsp(fmt(52170)) === 'S/ 521,70');
t('fmt 8250 = S/ 82,50 y 0 = S/ 0,00', nbsp(fmt(8250)) === 'S/ 82,50' && nbsp(fmt(0)) === 'S/ 0,00');
t('fmt 5217000 = S/ 52 170,00', nbsp(fmt(5217000)) === 'S/ 52 170,00');
// FAQ idéntica en HTML y JSON-LD
const ld = [...s.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map(m => JSON.parse(m[1])).find(j => j['@type'] === 'FAQPage');
const htmlFaq = [...s.matchAll(/<details class="faq"><summary>([\s\S]*?)<\/summary><p>([\s\S]*?)<\/p><\/details>/g)].map(m => [m[1], m[2]]);
const un = x => x.replace(/&amp;/g, '&').replace(/&lt;/g, '<');
t('FAQ: 4-6 preguntas y coinciden con JSON-LD', htmlFaq.length >= 4 && htmlFaq.length <= 6 && htmlFaq.length === ld.mainEntity.length &&
  ld.mainEntity.every((q, i) => q.name === un(htmlFaq[i][0]) && q.acceptedAnswer.text === un(htmlFaq[i][1])));
console.log(ok + '/' + n + ' casos correctos');
process.exit(ok === n ? 0 : 1);
