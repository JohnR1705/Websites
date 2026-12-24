// Prueba la lógica pura de cl/guias/revision-tecnica/index.html (bloque /*LOGIC*/.../*FIN*/),
// la coherencia con data.json y que el FAQ visible coincide con el JSON-LD.
// Calendario esperado (data.json, verificado): 9 ene, 0 feb, 1 abr, 2 may, 3 jun, 4 jul, 5 ago, 6 sep, 7 oct, 8 nov.
import { readFileSync } from "node:fs";
import assert from "node:assert/strict";
const html = readFileSync(new URL("../cl/guias/revision-tecnica/index.html", import.meta.url), "utf8");
const data = JSON.parse(readFileSync(new URL("../cl/guias/revision-tecnica/data.json", import.meta.url), "utf8")).valores;
const logica = html.split("/*LOGIC*/")[1].split("/*FIN*/")[0];
const { ultimoDigito, mesPorDigito } = new Function(logica + "; return {ultimoDigito, mesPorDigito};")();
const casos = [];
const t = (nombre, f) => { try { f(); casos.push(["OK", nombre]); } catch (e) { casos.push(["FALLO", nombre + " -> " + e.message]); process.exitCode = 1; } };

t("1. dígito 9 -> enero, mes anterior diciembre (borde de año)", () => { const m = mesPorDigito(9); assert.equal(m.mes, "enero"); assert.equal(m.anterior, "diciembre"); });
t("2. dígito 0 -> febrero, anterior enero", () => { const m = mesPorDigito(0); assert.equal(m.mes, "febrero"); assert.equal(m.anterior, "enero"); });
t("3. dígito 1 -> abril, anterior marzo (marzo sin dígito)", () => { const m = mesPorDigito(1); assert.equal(m.mes, "abril"); assert.equal(m.anterior, "marzo"); });
t("4. dígito 8 -> noviembre", () => assert.equal(mesPorDigito(8).mes, "noviembre"));
t("5. los 10 dígitos coinciden con data.json y ninguno cae en marzo ni diciembre", () => {
  const esperado = data.calendario_mes_por_ultimo_digito.valor;
  for (let d = 0; d <= 9; d++) { const m = mesPorDigito(d).mes; assert.equal(m, esperado[d]); assert.ok(!["marzo", "diciembre"].includes(m)); }
});
t("6. los 10 dígitos dan 10 meses distintos", () => assert.equal(new Set([...Array(10).keys()].map((d) => mesPorDigito(d).mes)).size, 10));
t("7. dígito inválido (10, -1, 2.5, 'x') -> null", () => { for (const v of [10, -1, 2.5, "x"]) assert.equal(mesPorDigito(v), null); });
t("8. patente completa 'BCDF14' -> último dígito 4 -> julio", () => { const r = ultimoDigito("BCDF14"); assert.equal(r.estado, "ok"); assert.equal(mesPorDigito(r.digito).mes, "julio"); });
t("9. patente con guion, puntos y espacios 'bc-df.1 4 ' -> 4", () => assert.equal(ultimoDigito("bc-df.1 4 ").digito, 4));
t("10. vacío -> faltan; termina en letra -> error con mensaje", () => { assert.equal(ultimoDigito("").estado, "faltan"); assert.equal(ultimoDigito("   ").estado, "faltan"); const r = ultimoDigito("AB12C"); assert.equal(r.estado, "error"); assert.ok(r.msg.length > 10); });
t("11. dígito 0 numérico y texto '0' se aceptan (0 no es 'vacío')", () => { assert.equal(ultimoDigito(0).digito, 0); assert.equal(ultimoDigito("0").digito, 0); });

const t1 = data.tarifas_autos_camionetas_TB1_agosto_2026.valor;
t("12. data.json: región con mín/máx coherentes, RM y rango global", () => {
  const regs = Object.values(t1.por_region_minimo_maximo_clp);
  assert.equal(Math.min(...regs.map((r) => r[0])), t1.minimo_clp);
  assert.equal(Math.max(...regs.map((r) => r[1])), t1.maximo_clp);
  assert.deepEqual(t1.por_region_minimo_maximo_clp["Metropolitana"], [t1.region_metropolitana.minimo_clp, t1.region_metropolitana.maximo_clp]);
});
t("13. la página muestra las cifras de tarifa de data.json", () => {
  for (const n of [t1.minimo_clp, t1.maximo_clp, t1.mediana_clp]) assert.ok(html.includes("$" + n.toLocaleString("es-CL")), String(n));
  assert.ok(html.includes("135 plantas") && t1.plantas_listadas === 135);
  assert.ok(html.includes("$10.550") && t1.region_metropolitana.maximo_clp - t1.region_metropolitana.minimo_clp === 10550);
  assert.ok(html.includes("$18.450") && t1.maximo_clp - t1.minimo_clp === 18450);
});
t("14. cifras NO verificadas ausentes: sin UTM, sin 6 años, sin monto de reinspección", () => {
  const visible = html.replace(/<script[\s\S]*?<\/script>/g, "");
  assert.ok(!/\bUTM\b/.test(visible), "UTM");
  assert.ok(!/6 años|seis años/i.test(visible), "6 años");
  assert.ok(!/\$\s?0\b/.test(visible), "$0");
  assert.equal(data.multa_circular_sin_revision_UTM.verificado, false);
  assert.equal(data.exencion_6_anos_concesionario.verificado, false);
  assert.equal(data.tarifa_reinspeccion_rebajada.verificado, false);
});
t("15. aviso del Decreto 104/2026 (36-48 meses) y de fuentes con la regla antigua", () => {
  assert.ok(/36 ni después de 48 meses/.test(html) && /Decreto 104/.test(html) && /regla antigua/.test(html));
  assert.ok(data.exencion_autos_nuevos.valor.includes("36") && data.exencion_autos_nuevos.valor.includes("48"));
});
t("16. enlace al permiso de circulación respaldado por data.json", () => {
  assert.ok(html.includes('href="/cl/calculadora-permiso-circulacion/"'));
  assert.ok(/necesaria para obtener el permiso de circulación/.test(data.revision_necesaria_para_permiso_circulacion.valor));
});
t("17. FAQ visible idéntico al JSON-LD FAQPage", () => {
  const ld = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => JSON.parse(m[1])).find((x) => x["@type"] === "FAQPage");
  const dec = (s) => s.replace(/&lt;/g, "<").replace(/&amp;/g, "&");
  const vis = [...html.split('id="h-faq"')[1].split("</section>")[0].matchAll(/<h3>([\s\S]*?)<\/h3>\s*<p>([\s\S]*?)<\/p>/g)].map((m) => [dec(m[1]), dec(m[2])]);
  assert.equal(vis.length, ld.mainEntity.length); assert.ok(vis.length >= 4 && vis.length <= 6);
  vis.forEach(([q, a], i) => { assert.equal(q, ld.mainEntity[i].name); assert.equal(a, ld.mainEntity[i].acceptedAnswer.text); });
});
t("18. peso < 150 KB, un H1, enlace de reserva de hora PRT", () => {
  assert.ok(Buffer.byteLength(html) < 150 * 1024); assert.equal((html.match(/<h1[\s>]/g) || []).length, 1);
  assert.ok(html.includes("https://www.prt.cl/Paginas/ReservaHora.aspx"));
});
casos.forEach(([e, n]) => console.log(e, n));
console.log(`${casos.filter((c) => c[0] === "OK").length}/${casos.length} casos correctos`);
