// Prueba la función pura y la tabla de las papeletas de tránsito de Perú (tabla del SAT, UIT 2026).
import fs from 'fs';
const s = fs.readFileSync(new URL('../pe/papeletas-transito/index.html', import.meta.url), 'utf8');
const d = JSON.parse(fs.readFileSync(new URL('../pe/papeletas-transito/data.json', import.meta.url), 'utf8'));
const bloque = s.match(/\/\*CALC-INICIO\*\/([\s\S]*?)\/\*CALC-FIN\*\//)[1];
const { calc, totales, fmt, norm } = new Function(bloque + ';return {calc:calc,totales:totales,fmt:fmt,norm:norm};')();
let ok = 0, n = 0;
const t = (x, c) => { n++; if (c) { ok++; console.log('OK', n, x); } else console.log('FALLA', n, x); };
const nb = x => x.replace(/\u00a0/g, ' ');

// Ejemplo del texto: G46 = 8 % de S/ 5 500 = 440; 17 % = 74,80; 33 % = 145,20
let r = calc({ pct: 8, aplica: true });
t('G46: multa 440,00', r.multaC === 44000);
t('G46: 5 días hábiles 74,80', r.c5C === 7480);
t('G46: desde el 6.º día 145,20', r.c6C === 14520);
// Código excluido: se paga el 100 %
r = calc({ pct: 12, aplica: false });
t('excluido 12 %: 660,00 sin descuento', r.multaC === 66000 && r.c5C === 66000 && r.c6C === 66000);
// Bordes: 100 % UIT, 4 % UIT con redondeo, valores no válidos
t('100 % de la UIT = 5 500,00', calc({ pct: 100, aplica: false }).multaC === 550000);
t('L01 4 %: 220,00 -> 37,40 y 72,60', (r = calc({ pct: 4, aplica: true })).multaC === 22000 && r.c5C === 3740 && r.c6C === 7260);
t('5 %: 275,00 -> 46,75 y 90,75', (r = calc({ pct: 5, aplica: true })).c5C === 4675 && r.c6C === 9075);
t('sin % -> null', calc({ pct: null, aplica: true }) === null && calc({}) === null && calc(null) === null);
t('0, negativo, > 100 o NaN -> null', calc({ pct: 0 }) === null && calc({ pct: -3 }) === null && calc({ pct: 101 }) === null && calc({ pct: NaN }) === null);
// Formato en soles con coma decimal y espacio de miles
t('fmt 550000 = S/ 5 500,00', nb(fmt(550000)) === 'S/ 5 500,00');
t('fmt 7480 = S/ 74,80', nb(fmt(7480)) === 'S/ 74,80');
// Lista: totales y tope de 100 puntos
let tt = totales([{ pct: 8, aplica: true, pts: 20 }, { pct: 12, aplica: false, pts: 90 }, { pct: null, pts: 0 }]);
t('lista: multa 440 + 660 = 1 100,00', tt.multaC === 110000);
t('lista: 5 días = 74,80 + 660,00 = 734,80', tt.c5C === 73480);
t('lista: 110 puntos alcanza el tope; 1 sin importe', tt.pts === 110 && tt.llega && tt.sinImporte === 1);
t('lista: 99 puntos no alcanza el tope', !totales([{ pct: 8, aplica: true, pts: 99 }]).llega);
t('lista vacía: todo 0', (tt = totales([])).multaC === 0 && tt.pts === 0 && !tt.llega);
t('norm quita tildes y mayúsculas', norm('Semáforo') === 'semaforo');

// La tabla del HTML coincide con data.json (única fuente) y el cálculo reproduce las cifras del SAT
const filas = [...s.matchAll(/<tr data-c="([A-Z]\d\d)" data-g="(.)" data-p="([^"]*)" data-pt="([^"]*)" data-ap="(\d)"/g)];
const por = Object.fromEntries(d.codigos.map(c => [c.codigo, c]));
t('117 filas menos M40 (importe variable) = ' + (d.codigos.length - 1), filas.length === d.codigos.length - 1);
t('M40 no aparece en la tabla', !filas.some(f => f[1] === 'M40'));
let malos = [];
for (const [, cod, g, p, pt, ap] of filas) {
  const c = por[cod];
  if (!c) { malos.push(cod + ' no existe'); continue; }
  if (c.gravedad !== g) malos.push(cod + ' gravedad');
  if ((c.multa_pct_uit ?? '') !== (p === '' ? '' : Number(p))) malos.push(cod + ' %UIT');
  if ((c.puntos ?? '') !== (pt === '' ? '' : Number(pt))) malos.push(cod + ' puntos');
  if (c.pronto_pago.startsWith('aplica') !== (ap === '1')) malos.push(cod + ' descuento');
  if (p !== '') {
    const r = calc({ pct: Number(p), aplica: ap === '1' });
    if (r.multaC !== Math.round(c.multa_soles * 100)) malos.push(cod + ' multa ' + r.multaC);
    if (ap === '1' && (r.c5C !== Math.round(c.pago_5_dias_habiles_soles * 100) || r.c6C !== Math.round(c.pago_desde_6to_dia_soles * 100))) malos.push(cod + ' tramos');
  }
}
t('cada fila coincide con data.json (gravedad, % UIT, puntos, descuento, multa y tramos)' + (malos.length ? ': ' + malos.join(', ') : ''), malos.length === 0);
const excl = d.valores.descuento_pronto_pago.codigos_excluidos.map(c => c.replace(/^M(\d)$/, 'M0$1'));
t('todos los códigos excluidos presentes en la tabla no admiten descuento', filas.filter(f => excl.includes(f[1])).every(f => f[5] === '0'));
t('ningún G ni L excluido del descuento', filas.filter(f => f[2] !== 'M').every(f => f[5] === '1'));
// Sin variables de plantilla sin sustituir; filas sin importe no muestran descuento; recuento de M coherente
t('sin variables %%...%% sin sustituir', !/%%[A-Z_]+%%/.test(s));
t('FAQ: puntos "de 0 a 100" en visible y JSON-LD, nunca "de 5 a 100"', !s.includes('de 5 a 100') && s.split('Cada código lleva sus puntos, de 0 a 100').length === 3);
for (const c of ['M37', 'M38', 'M39']) t(c + ' sin importe: celda de descuento "—"', new RegExp('<tr data-c="' + c + '".*?<td>—</td></tr>').test(s));
const mImp = d.codigos.filter(c => c.codigo[0] === 'M' && c.multa_soles != null);
const mDesc = mImp.filter(c => c.pronto_pago.startsWith('aplica')).length;
t('resumen M: ' + mDesc + ' de ' + mImp.length + ' con importe', s.replace(/\u00a0/g, ' ').includes('<td>' + mImp.length + '</td><td>S/ 275,00 a S/ 5 500,00</td><td>5 a 100 %</td><td>' + mDesc + ' de ' + mImp.length + '</td>'));
// Sin cifras prohibidas ni vencidas presentadas como vigentes
t('el 90 % se presenta como vencido (23 de noviembre de 2026)', /Vencido[\s\S]{0,200}90 %/.test(s) && s.includes('23 de noviembre de 2026'));
t('un solo H1', (s.match(/<h1[\s>]/g) || []).length === 1);
t('GA4 y AdSense en el head', s.indexOf('G-230DP62TQ4') > 0 && s.indexOf('ca-pub-2830642800156066') < s.indexOf('</head>'));
t('HTML < 150 KB', Buffer.byteLength(s) < 150 * 1024);
// FAQPage idéntico a las preguntas visibles
const ld = [...s.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map(m => JSON.parse(m[1]));
const faq = ld.find(x => x['@type'] === 'FAQPage').mainEntity;
const dec = x => x.replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
const vis = [...s.matchAll(/<details class="faq"><summary>([\s\S]*?)<\/summary><p>([\s\S]*?)<\/p><\/details>/g)].map(m => [dec(m[1]), dec(m[2])]);
t('FAQ visible = FAQPage (' + faq.length + ' preguntas)', faq.length >= 4 && faq.length === vis.length && faq.every((q, i) => q.name === vis[i][0] && q.acceptedAnswer.text === vis[i][1]));
console.log(`\n${ok}/${n} correctas`);
process.exit(ok === n ? 0 : 1);
