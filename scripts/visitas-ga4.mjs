// Lee las visitas de Google Analytics 4 (solo lectura) y las imprime como JSON
// con la forma del documento panel/visitas del panel "Granja de webs".
// Necesita la variable de entorno GA_SA_KEY_B64: la clave JSON de la cuenta de
// servicio panel-visitas@granja-webs-panel.iam.gserviceaccount.com en base64.
// La clave NUNCA se guarda en el repositorio.
// Uso: node scripts/visitas-ga4.mjs > visitas.json
import crypto from "node:crypto";

const PROPIEDAD = "570377518"; // GA4 costetaller.com (G-230DP62TQ4)
const ZONA = "-04:00";

// Acepta GA_SA_KEY_B64 (JSON en base64) o GA_SA_KEY (el contenido del archivo JSON pegado tal cual).
function leerClave() {
  const b64 = process.env.GA_SA_KEY_B64, txt = process.env.GA_SA_KEY;
  const t = b64 ? Buffer.from(b64, "base64").toString("utf8") : txt;
  if (!t) { console.error("Falta GA_SA_KEY o GA_SA_KEY_B64"); process.exit(2); }
  try { return JSON.parse(t); } catch {
    const email = t.match(/"client_email"\s*:\s*"([^"]+)"/)?.[1];
    const pk = t.match(/"private_key"\s*:\s*"([^"]+)"/)?.[1];
    if (!email || !pk) { console.error("GA_SA_KEY no tiene client_email y private_key"); process.exit(2); }
    return { client_email: email, private_key: pk.replace(/\\n/g, "\n") };
  }
}
const key = leerClave();

const b64u = (x) => Buffer.from(x).toString("base64url");
async function token() {
  const now = Math.floor(Date.now() / 1000);
  const head = b64u(JSON.stringify({ alg: "RS256", typ: "JWT" }));
  const body = b64u(JSON.stringify({
    iss: key.client_email, scope: "https://www.googleapis.com/auth/analytics.readonly",
    aud: "https://oauth2.googleapis.com/token", iat: now, exp: now + 3600,
  }));
  const sig = crypto.createSign("RSA-SHA256").update(`${head}.${body}`).sign(key.private_key, "base64url");
  const r = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST", headers: { "content-type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({ grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer", assertion: `${head}.${body}.${sig}` }),
  });
  const j = await r.json();
  if (!j.access_token) throw new Error("Token rechazado: " + JSON.stringify(j));
  return j.access_token;
}

const T = await token();
async function api(metodo, cuerpo) {
  const r = await fetch(`https://analyticsdata.googleapis.com/v1beta/properties/${PROPIEDAD}:${metodo}`, {
    method: "POST", headers: { authorization: `Bearer ${T}`, "content-type": "application/json" }, body: JSON.stringify(cuerpo),
  });
  const j = await r.json();
  if (!r.ok) throw new Error(`${metodo}: ${JSON.stringify(j.error || j)}`);
  return j.rows || [];
}
const M = [{ name: "activeUsers" }, { name: "screenPageViews" }];
const num = (v) => Number(v?.value ?? 0);
const total = async (desde, hasta) => {
  const [r] = await api("runReport", { dateRanges: [{ startDate: desde, endDate: hasta }], metrics: M });
  return { usuarios: num(r?.metricValues?.[0]), vistas: num(r?.metricValues?.[1]) };
};

const [rt] = await api("runRealtimeReport", { metrics: [{ name: "activeUsers" }] });
const serieRows = await api("runReport", { dateRanges: [{ startDate: "27daysAgo", endDate: "today" }], dimensions: [{ name: "date" }], metrics: M, orderBys: [{ dimension: { dimensionName: "date" } }] });
const dias = new Map(serieRows.map((r) => [r.dimensionValues[0].value, r]));
const serie = [];
for (let i = 27; i >= 0; i--) {
  const d = new Date(Date.now() - 4 * 3600e3 - i * 864e5); // fecha en hora de Santo Domingo
  const k = d.toISOString().slice(0, 10).replaceAll("-", "");
  const r = dias.get(k);
  serie.push({ fecha: d.toISOString().slice(0, 10), usuarios: num(r?.metricValues?.[0]), vistas: num(r?.metricValues?.[1]) });
}
const top = async (dim, metrica, campo, n) => (await api("runReport", {
  dateRanges: [{ startDate: "27daysAgo", endDate: "today" }], dimensions: [{ name: dim }],
  metrics: [{ name: metrica }], orderBys: [{ metric: { metricName: metrica }, desc: true }], limit: n,
})).map((r) => ({ [campo]: r.dimensionValues[0].value, [metrica === "screenPageViews" ? "vistas" : "usuarios"]: num(r.metricValues[0]) }));

const ahora = new Date(Date.now() - 4 * 3600e3).toISOString().slice(0, 19) + ZONA;
const salida = {
  actualizado: ahora,
  ahora: num(rt?.metricValues?.[0]),
  hoy: await total("today", "today"),
  ayer: await total("yesterday", "yesterday"),
  d7: await total("6daysAgo", "today"),
  d28: await total("27daysAgo", "today"),
  serie,
  paginas: await top("pagePath", "screenPageViews", "ruta", 10),
  fuentes: await top("sessionDefaultChannelGroup", "activeUsers", "fuente", 6),
  paises: await top("country", "activeUsers", "pais", 8),
};
console.log(JSON.stringify(salida));
