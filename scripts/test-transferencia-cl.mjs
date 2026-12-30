// Prueba la fórmula pura de cl/transferencia-auto/index.html (bloque /*LOGIC*/.../*FIN*/).
// Cifras de cl/transferencia-auto/data.json: 1,5 %, anotación $39.240, consensual $9.610.
import { readFileSync } from "node:fs";
import assert from "node:assert/strict";
const html = readFileSync(new URL("../cl/transferencia-auto/index.html", import.meta.url), "utf8");
const logica = html.split("/*LOGIC*/")[1].split("/*FIN*/")[0];
const { calcular, num } = new Function(logica + "; return {calcular, num};")();
const casos = [];
const t = (n, f) => { try { f(); casos.push(["OK", n]); } catch (e) { casos.push(["FALLO", n + " -> " + e.message]); process.exitCode = 1; } };
t("1. precio 0: error", () => assert.equal(calcular({ precio: "0" }).estado, "error"));
t("2. vacío o texto: faltan", () => { assert.equal(calcular({ precio: "" }).estado, "faltan"); assert.equal(calcular({ precio: "abc" }).estado, "faltan"); });
t("3. ejemplo: 8.000.000 y tasación 7.000.000, consensual = 168.850", () => { const r = calcular({ precio: "8.000.000", tasacion: "7.000.000", via: "consensual" }); assert.equal(r.impuesto, 120000); assert.equal(r.total, 168850); assert.equal(r.baseDe, "precio"); });
t("4. tasación mayor: 5.500.000 y 6.200.000 -> impuesto 93.000, total 141.850", () => { const r = calcular({ precio: 5500000, tasacion: 6200000, via: "consensual" }); assert.equal(r.impuesto, 93000); assert.equal(r.total, 141850); assert.equal(r.baseDe, "tasacion"); });
t("5. notarial: sin $9.610, notaría pendiente: 132.240", () => { const r = calcular({ precio: 5500000, tasacion: 6200000, via: "notarial" }); assert.equal(r.total, 132240); assert.equal(r.notariaPendiente, true); assert.equal(r.consensual, 0); });
t("6. sin tasación: base = precio", () => { const r = calcular({ precio: 1000000, tasacion: "" }); assert.equal(r.impuesto, 15000); assert.equal(r.total, 15000 + 39240 + 9610); assert.equal(r.tasacion, null); });
t("7. precio $1 (borde inferior): impuesto redondeado 0, total 48.850", () => assert.equal(calcular({ precio: 1 }).total, 48850));
t("8. máximo 1e11 calcula; por encima, error", () => { assert.equal(calcular({ precio: 1e11 }).impuesto, 1.5e9); assert.equal(calcular({ precio: 1e11 + 1 }).estado, "error"); });
t("9. coma decimal y miles: '1.250.000,5' y '$ 8000000'", () => { assert.equal(num("1.250.000,5"), 1250000.5); assert.equal(calcular({ precio: "$ 8000000", via: "notarial" }).impuesto, 120000); });
t("10. tasación inválida: error; negativa: error; igual al precio", () => { assert.equal(calcular({ precio: 1e6, tasacion: "xx" }).estado, "error"); assert.equal(calcular({ precio: 1e6, tasacion: "-5" }).estado, "error"); assert.equal(calcular({ precio: 1e6, tasacion: 1e6 }).baseDe, "igual"); });
casos.forEach(([e, n]) => console.log(e, n));
console.log(`${casos.filter((c) => c[0] === "OK").length}/${casos.length} casos correctos`);
