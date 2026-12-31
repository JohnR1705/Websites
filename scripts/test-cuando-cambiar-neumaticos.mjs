// Pruebas de las funciones puras de es/guias/cuando-cambiar-neumaticos/index.html
import { readFileSync } from "node:fs";
import assert from "node:assert/strict";
const html = readFileSync(new URL("../es/guias/cuando-cambiar-neumaticos/index.html", import.meta.url), "utf8");
const f = html.match(/\/\*<puras>\*\/([\s\S]*?)\/\*<\/puras>\*\//)[1];
const { num, leerDot, edadAnios, estado } = new Function(f + "\nreturn {num,leerDot,edadAnios,estado};")();
const ref = new Date(Date.UTC(2026, 11, 31));
// 1. Coma decimal, miles y entradas inválidas
assert.equal(num("1,6"), 1.6); assert.equal(num("2.4"), 2.4); assert.equal(num("3 mm"), 3);
assert.ok(isNaN(num("")) && isNaN(num("abc")) && isNaN(num("1,2,3")) && isNaN(num(null)));
// 2. DOT valido: ejemplo resuelto 2714 = semana 27 de 2014, unos 12,4 anos a 31-12-2026
let d = leerDot("2714", ref); assert.ok(d.ok); assert.equal(d.semana, 27); assert.equal(d.anio, 2014);
assert.equal(new Date(d.fab).toISOString().slice(0, 10), "2014-07-02");
assert.equal(edadAnios(d, ref), 12.4);
// 3. DOT con texto alrededor, semana 1 y semana 53
assert.equal(leerDot("DOT 1824", ref).semana, 18); assert.equal(leerDot("0100", ref).semana, 1);
assert.equal(leerDot("5320", ref).semana, 53);
// 4. DOT invalidos: semana 00 y 54, futuro, longitud, vacio, formato anterior a 2000
assert.equal(leerDot("0014", ref).ok, false); assert.equal(leerDot("5414", ref).ok, false);
assert.equal(leerDot("0127", ref).ok, false); assert.equal(leerDot("5226", new Date(Date.UTC(2026, 0, 5))).ok, false);
assert.equal(leerDot("12345", ref).ok, false); assert.equal(leerDot("", ref).vacio, true); assert.equal(leerDot("279", ref).antiguo, true);
// 5. Estado por profundidad: bordes 1,6 y 3
assert.equal(estado(1.59, null).nivel, "ilegal"); assert.equal(estado(1.6, null).nivel, "considerar");
assert.equal(estado(2.99, null).nivel, "considerar"); assert.equal(estado(3, null).nivel, "ok"); assert.equal(estado(0, null).nivel, "ilegal");
// 6. Estado por antigüedad: borde 10 anos y combinacion (gana la peor)
assert.equal(estado(null, 9.9).nivel, "ok"); assert.equal(estado(null, 10).nivel, "cambiar");
assert.equal(estado(5, 12.5).nivel, "cambiar"); assert.equal(estado(1, 12.5).nivel, "ilegal"); assert.equal(estado(2, 2).nivel, "considerar");
// 7. Entradas inválidas de estado
assert.equal(estado(-1, null), null); assert.equal(estado(13, null), null); assert.equal(estado(null, null), null); assert.equal(estado(NaN, -2), null);
// 8. Peso y textos prohibidos en la página
assert.ok(Buffer.byteLength(html) < 150 * 1024);
assert.ok(!/por rueda|moneda|puntos|\bpuntos\b/i.test(html.replace(/<script[\s\S]*?<\/script>/g, "")));
console.log("OK: todas las pruebas pasan");
