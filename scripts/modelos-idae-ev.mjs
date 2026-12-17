// Regenera es/calculadora-coste-cargar-coche-electrico/modelos-idae.json desde la base de datos del IDAE.
// Uso: node scripts/modelos-idae-ev.mjs   (requiere red; escribe el JSON y muestra el recuento de exclusiones)
// Fuente: https://coches.idae.es/base-datos/marca-y-modelo (listado "Consumo eléctrico", motorización Eléctricos puros).
// Columnas del listado: 0 nombre, 3 categoría, 5 consumo kWh/100 km, 7 autonomía km, 8 batería kWh.
import { writeFileSync } from "node:fs";

const BASE = "https://coches.idae.es";
const hoy = new Date().toISOString().slice(0, 10);
const r1 = await fetch(`${BASE}/base-datos/marca-y-modelo`);
const cookie = (r1.headers.getSetCookie?.() || []).map(c => c.split(";")[0]).join("; ");
const html = await r1.text();
const token = html.match(/name="_token" value="([^"]+)"/)[1];
const des = s => s.replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#039;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">");
const selMarca = html.slice(html.indexOf('name="marca" id="marca"'), html.indexOf("</select>", html.indexOf('name="marca" id="marca"')));
const marcas = [...selMarca.matchAll(/<option value="[^"]+"\s*>([^<]+)<\/option>/g)].map(m => des(m[1]).trim()).sort((a, b) => b.length - a.length);

const filtros = `_token=${token}&tipo=marca-y-modelo&motorizacion=6&categoria=&segmento=&marca=&modelo=`;
const cuerpo = new URLSearchParams({ _token: token, campo: "listado", ciclo: "elec", draw: "1", start: "0", length: "100000", filtros });
const r2 = await fetch(`${BASE}/ajax`, { method: "POST", body: cuerpo, headers: { cookie, "X-Requested-With": "XMLHttpRequest" } });
const filas = (await r2.json()).data;

// Marcas que el IDAE separa por mercado o gama y que aquí se agrupan.
const canon = { "Audi Canarias": "Audi", "BMW i": "BMW", "Hyundai Canarias": "Hyundai", "Kia Canarias": "Kia", "Lexus Canarias": "Lexus", "SKODA": "Skoda", "Skoda Canarias": "Skoda", "Toyota Canarias": "Toyota", "Volkswagen Canarias": "Volkswagen", "Volkswagen Comerciales Canarias": "Volkswagen", "Volkswagen Turismos": "Volkswagen", "Volkswagen Vehículos Comerciales": "Volkswagen", "TESLA": "Tesla", "smart forfour": "smart", "smart fortwo": "smart", "YANGZHOU AUDA NEW ENERGY VEHICLES CO. LTD": "Yangzhou Auda", "KG MOBILITY": "KG Mobility", "LYNK & CO": "Lynk & Co" };
const prefijo = { "smart forfour": "forfour ", "smart fortwo": "fortwo " };
const FUERA = new Set(["EUROGAZA EMERGENCIAS"]); // ambulancias carrozadas, no turismos de uso particular

const n = { m1: 0, sinDatos: 0, emergencias: 0, duplicadas: 0, incoherentes: 0 };
const out = {}, vistas = new Set();
for (const r of filas) {
  if (r[3] !== "M1") continue;
  n.m1++;
  const nombre = des(String(r[0])).replace(/\s+/g, " ").trim();
  const cons = parseFloat(r[5]), bat = parseFloat(r[8]), aut = parseFloat(r[7]);
  if (!(cons >= 5 && cons <= 60 && bat >= 5 && bat <= 250 && aut > 0)) { n.sinDatos++; continue; }
  const b = marcas.find(m => nombre.toLowerCase().startsWith(m.toLowerCase() + " ") || nombre.toLowerCase() === m.toLowerCase());
  if (!b) throw new Error("Marca no reconocida: " + nombre);
  if (FUERA.has(b)) { n.emergencias++; continue; }
  const c = canon[b] || b;
  let ver = nombre.slice(b.length).trim();
  for (const x of new Set([b, c])) if (ver.toLowerCase().startsWith(x.toLowerCase() + " ")) ver = ver.slice(x.length).trim();
  if (b === "BMW i" && !ver.toLowerCase().startsWith("i")) ver = "i" + ver;
  else if (prefijo[b]) ver = prefijo[b] + ver;
  const fila = [ver, Math.round(cons * 10) / 10, Math.round(bat * 10) / 10, Math.round(aut)];
  const clave = c + "|" + fila.join("|");
  if (vistas.has(clave)) { n.duplicadas++; continue; }
  vistas.add(clave);
  const ratio = fila[2] / fila[1] * 100 / fila[3];
  if (ratio < 0.55 || ratio > 1.6) { n.incoherentes++; continue; }
  (out[c] ||= []).push(fila);
}
const res = Object.fromEntries(Object.entries(out).sort((a, b) => a[0].localeCompare(b[0], "es", { sensitivity: "base" }))
  .map(([k, v]) => [k, v.sort((a, b) => a[0].localeCompare(b[0], "es", { sensitivity: "base" }) || a[1] - b[1])]));
const total = Object.values(res).reduce((s, v) => s + v.length, 0);
if (n.m1 !== total + n.sinDatos + n.emergencias + n.duplicadas + n.incoherentes) throw new Error("El recuento no cuadra");
const doc = {
  fuente: `${BASE}/base-datos/marca-y-modelo`,
  organismo: "IDAE (Instituto para la Diversificación y Ahorro de la Energía), base de datos de consumo de carburantes y emisiones de CO2 de turismos",
  filtro: "Motorización: Eléctricos puros; categoría M1 (turismos)",
  fecha_consulta: hoy,
  campos: ["version", "consumo_kwh_100km", "bateria_kwh", "autonomia_km"],
  total,
  recuento: { filas_m1_idae: n.m1, sin_consumo_bateria_o_autonomia: n.sinDatos, ambulancias_excluidas: n.emergencias, duplicadas_identicas: n.duplicadas, incoherentes: n.incoherentes, publicadas: total },
  depuracion: `De ${n.m1} filas M1 del IDAE se publican ${total}. Se quitan ${n.sinDatos} sin consumo, batería o autonomía, o con valores fuera de rango (consumo de 5 a 60 kWh/100 km, batería de 5 a 250 kWh); ${n.emergencias} ambulancias carrozadas; ${n.duplicadas} repetidas con los mismos valores; y ${n.incoherentes} cuyos tres valores no cuadran entre sí (capacidad ÷ consumo × 100 fuera del 55-160 % de la autonomía declarada), señal de un error de la fila, por ejemplo una batería en Ah en lugar de kWh.`,
  nota_bateria: "El IDAE publica la «capacidad de la batería» sin indicar si es bruta o útil; en muchos modelos es la bruta, algo mayor que la útil.",
  generado_con: "node scripts/modelos-idae-ev.mjs",
  marcas: res,
};
writeFileSync(new URL("../es/calculadora-coste-cargar-coche-electrico/modelos-idae.json", import.meta.url), JSON.stringify(doc));
console.log(doc.depuracion);
