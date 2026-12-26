// Pruebas de las funciones puras de es/guias/renovar-carnet-conducir/index.html
import { readFileSync } from "node:fs";
import assert from "node:assert/strict";
const html = readFileSync(new URL("../es/guias/renovar-carnet-conducir/index.html", import.meta.url), "utf8");
const f = html.match(/\/\*FN\*\/([\s\S]*?)\/\*FN-END\*\//)[1];
const { vigenciaNormal, tasaProrroga, estadoPlazo } = new Function(f + "\nreturn {vigenciaNormal,tasaProrroga,estadoPlazo};")();
// 1. Vigencias art. 12 RD 818/2009
assert.equal(vigenciaNormal(1, 52), 10);
assert.equal(vigenciaNormal(1, 64), 10);
assert.equal(vigenciaNormal(1, 65), 5);
assert.equal(vigenciaNormal(2, 40), 5);
assert.equal(vigenciaNormal(2, 70), 3);
assert.equal(vigenciaNormal(1, 17), null);
assert.equal(vigenciaNormal(3, 40), null);
// 1b. Sin BTP en filas de 10/5 años; leyenda oculta con [hidden]
assert.ok(!/BTP \(grupo 1\)/.test(html) && !/grupo 1/.test(html));
assert.ok(!/<th scope="row">[^<]*BTP/.test(html) && !/<option[^>]*>[^<]*BTP/.test(html));
const faq = html.match(/"@type":"FAQPage"[\s\S]*?<\/script>/)[0];
assert.ok(!/y BTP|BTP\)|\(A, A1[^)]*BTP/.test(faq));
assert.ok(/\.esc\[hidden\]\s*\{\s*display:\s*none/.test(html));
// 2. Tasa Ley 16/1979
assert.deepEqual(tasaProrroga(52, 0), { importe: 24.10, motivo: "general" });
assert.equal(tasaProrroga(68, 1).importe, 4.90);
assert.equal(tasaProrroga(68, 2).importe, 9.70);
assert.equal(tasaProrroga(68, 3).importe, 14.50);
assert.equal(tasaProrroga(40, 4).importe, 19.30);
assert.equal(tasaProrroga(71, 2).importe, 0);
assert.equal(tasaProrroga(70, 0).importe, 24.10); // exento solo si es mayor de 70
assert.equal(tasaProrroga(10, 0), null);
// 3. Plazo de 3 meses
assert.deepEqual(estadoPlazo("2027-03-15", "2026-12-26"), { estado: "ventana", dias: 79, abre: "2026-12-15" });
assert.equal(estadoPlazo("2027-03-15", "2026-12-14").estado, "antes");
assert.equal(estadoPlazo("2027-03-15", "2026-12-15").estado, "ventana");
assert.equal(estadoPlazo("2027-03-15", "2027-03-15").estado, "ventana");
assert.deepEqual(estadoPlazo("2026-12-01", "2026-12-26"), { estado: "caducado", dias: 25, abre: "2026-09-01" });
assert.equal(estadoPlazo("2027-05-31", "2027-01-01").abre, "2027-02-28"); // fin de mes
assert.equal(estadoPlazo("2027-02-30", "2027-01-01").estado, "invalido");
assert.equal(estadoPlazo("", "2027-01-01").estado, "invalido");
console.log("test-renovar-carnet: OK");
