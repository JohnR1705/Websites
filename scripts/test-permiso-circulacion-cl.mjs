// Prueba la fórmula pura de cl/calculadora-permiso-circulacion/index.html (bloque /*LOGIC*/.../*FIN*/).
// Valores esperados resueltos a mano con UTM de enero de 2026 = 69.751 (data.json, verificado).
import { readFileSync } from "node:fs";
import assert from "node:assert/strict";
const html = readFileSync(new URL("../cl/calculadora-permiso-circulacion/index.html", import.meta.url), "utf8");
const logica = html.split("/*LOGIC*/")[1].split("/*FIN*/")[0];
const { calcular, num } = new Function(logica + "; return {calcular, num};")();
const U = 69751;
const casos = [];
const t = (nombre, f) => { try { f(); casos.push(["OK", nombre]); } catch (e) { casos.push(["FALLO", nombre + " -> " + e.message]); process.exitCode = 1; } };

t("1. tasación 0: no calcula (error)", () => assert.equal(calcular({ tasacion: "0" }).estado, "error"));
t("2. tasación $1 (borde inferior): mínimo 0,5 UTM = $34.876", () => { const r = calcular({ tasacion: "1" }); assert.equal(r.minimo, true); assert.equal(r.pagar, 34876); });
t("3. $3.000.000 (43 UTM): 0,43 UTM < 0,5 -> mínimo $34.876", () => { const r = calcular({ tasacion: 3000000 }); assert.equal(r.minimo, true); assert.equal(r.pagar, 34876); });
t("4. $3.487.600 (borde del mínimo): $34.876 sin mínimo aplicado", () => { const r = calcular({ tasacion: 3487600 }); assert.equal(r.pagar, 34876); });
t("5. 60 UTM exactas ($4.185.060): 0,6 UTM = $41.851", () => assert.equal(calcular({ tasacion: 60 * U }).pagar, 41851));
t("6. 120 UTM exactas ($8.370.120): 1,8 UTM = $125.552", () => assert.equal(calcular({ tasacion: 120 * U }).pagar, 125552));
t("7. 250 UTM exactas ($17.437.750): 5,7 UTM = $397.581", () => assert.equal(calcular({ tasacion: 250 * U }).pagar, 397581));
t("8. 400 UTM exactas ($27.900.400): 11,7 UTM = $816.087", () => assert.equal(calcular({ tasacion: 400 * U }).pagar, 816087));
t("9. 500 UTM ($34.875.500): 16,2 UTM = $1.129.966", () => assert.equal(calcular({ tasacion: 500 * U }).pagar, 1129966));
t("10. $12.000.000 (172,04 UTM): 3,3612 UTM = $234.448; cuotas suman el total", () => { const r = calcular({ tasacion: "12.000.000" }); assert.equal(r.pagar, 234448); assert.equal(r.cuota1 + r.cuota2, r.pagar); assert.equal(r.cuota1, 117224); });
t("11. $12.000.000 eléctrico: 25 % = $58.612", () => assert.equal(calcular({ tasacion: 12000000, electrico: true }).pagar, 58612));
t("12. eléctrico con tasación baja (mínimo): sin cifra firme (pagar null), con aviso", () => { const r = calcular({ tasacion: 3000000, electrico: true }); assert.equal(r.estado, "ok"); assert.equal(r.minimo, true); assert.equal(r.sinCifra, true); assert.equal(r.pagar, null); assert.equal(r.cuota1, null); assert.equal(r.brutoClp, 34876); });
t("13. coma decimal y puntos de miles: '1.250.000,5' = 1250000,5", () => { assert.equal(num("1.250.000,5"), 1250000.5); assert.equal(num("12.000.000"), 12000000); assert.equal(num("$ 12000000"), 12000000); });
t("14. UTM editable: $12.000.000 con UTM 70.000", () => { const r = calcular({ tasacion: 12000000, utm: "70.000" }); const tu = 12e6 / 70000; assert.equal(r.pagar, Math.round((0.6 + 1.2 + (tu - 120) * 0.03) * 70000)); });
t("15. máximo ($100.000.000.000) calcula; por encima, error", () => { assert.equal(calcular({ tasacion: 1e11 }).estado, "ok"); assert.equal(calcular({ tasacion: 1e11 + 1 }).estado, "error"); });
t("16. vacío -> faltan; texto -> faltan; UTM absurda -> error", () => { assert.equal(calcular({ tasacion: "" }).estado, "faltan"); assert.equal(calcular({ tasacion: "abc" }).estado, "faltan"); assert.equal(calcular({ tasacion: 1e7, utm: 5 }).estado, "error"); });
t("17. suma de filas por tramo = impuesto (progresivo y acumulativo)", () => { const r = calcular({ tasacion: 30000000 }); const s = r.filas.reduce((a, f) => a + f.impUtm, 0); assert.ok(Math.abs(s - r.impUtm) < 1e-9); assert.ok(r.filas[4].utmEn > 0); });

t("18. 2027: UTM por defecto 73.239 y eléctrico paga 50 %", () => { const r = calcular({ tasacion: 12000000, anio: 2027 }); const tu = 12e6 / 73239; assert.equal(r.utm, 73239); assert.equal(r.pagar, Math.round((0.6 + 1.2 + (tu - 120) * 0.03) * 73239)); const e = calcular({ tasacion: 12000000, anio: 2027, electrico: true }); assert.equal(e.pagar, Math.round(r.pagar * 0.5 + 1e-9) === e.pagar ? e.pagar : -1); assert.ok(Math.abs(e.pagar - r.pagar / 2) <= 1); });
t("19. 2027: mínimo 0,5 UTM = $36.620; eléctrico en mínimo sin cifra", () => { assert.equal(calcular({ tasacion: 1, anio: 2027 }).pagar, 36620); assert.equal(calcular({ tasacion: 1, anio: 2027, electrico: true }).pagar, null); });
t("20. eléctrico sobre el mínimo (2026): 25 % normal; año no soportado -> error", () => { assert.equal(calcular({ tasacion: 12000000, electrico: true, anio: 2026 }).pagar, 58612); assert.equal(calcular({ tasacion: 1e7, anio: 2030 }).estado, "error"); });

casos.forEach(([e, n]) => console.log(e, n));
console.log(`${casos.filter((c) => c[0] === "OK").length}/${casos.length} casos correctos`);
