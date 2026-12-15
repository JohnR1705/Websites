// Envía URL a la Indexing API de Google. Uso: GOOGLE_INDEXING_KEY='<json>' node scripts/google-indexing.mjs URL [URL...]
// Aviso: Google documenta esta API solo para JobPosting y BroadcastEvent. Se usa por decisión expresa del propietario.
import { createSign } from "node:crypto";

const clave = JSON.parse(process.env.GOOGLE_INDEXING_KEY || "null");
if (!clave) { console.log("Sin GOOGLE_INDEXING_KEY: no se envía nada."); process.exit(0); }
const urls = process.argv.slice(2);
if (!urls.length) { console.log("Sin URL."); process.exit(0); }

const b64 = o => Buffer.from(typeof o === "string" ? o : JSON.stringify(o)).toString("base64url");
const ahora = Math.floor(Date.now() / 1000);
const cuerpo = `${b64({ alg: "RS256", typ: "JWT" })}.${b64({
  iss: clave.client_email, scope: "https://www.googleapis.com/auth/indexing",
  aud: "https://oauth2.googleapis.com/token", iat: ahora, exp: ahora + 3600,
})}`;
const firma = createSign("RSA-SHA256").update(cuerpo).sign(clave.private_key, "base64url");

const tok = await fetch("https://oauth2.googleapis.com/token", {
  method: "POST", headers: { "Content-Type": "application/x-www-form-urlencoded" },
  body: new URLSearchParams({ grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer", assertion: `${cuerpo}.${firma}` }),
}).then(r => r.json());
if (!tok.access_token) { console.error("No se obtuvo token:", tok.error || tok); process.exit(1); }

let fallos = 0;
for (const url of urls) {
  const r = await fetch("https://indexing.googleapis.com/v3/urlNotifications:publish", {
    method: "POST", headers: { "Content-Type": "application/json", Authorization: `Bearer ${tok.access_token}` },
    body: JSON.stringify({ url, type: "URL_UPDATED" }),
  });
  console.log(`Indexing API ${r.status} ${url}`);
  if (!r.ok) { fallos++; console.log(await r.text()); }
}
process.exit(fallos ? 1 : 0);
