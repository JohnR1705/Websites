# Manual: replicar la granja de webs en un nicho nuevo

Este documento guarda **todo el sistema que montamos con costetaller.com (nicho automotriz)** para repetirlo en otro nicho. Claude no tiene memoria entre conversaciones en este proyecto: este archivo es la memoria.

**Cómo se arranca un nicho nuevo:** en el panel "Granja de webs", menú lateral → **Nichos** → **Replicar a un nicho nuevo**, escribe el nombre del nicho. La siguiente tanda de la fábrica (11:13, 14:13 o 17:13) lo recoge y hace la parte automática (sección 3). También vale decirle a Claude en un hilo nuevo del proyecto: "lee docs/fabrica/PLAYBOOK-nuevo-nicho.md del repo JohnR1705/Websites y monta el nicho X". Recomendación: **un hilo por nicho**, para que no se mezclen conversaciones; un solo panel con un selector de nicho.

## 1. Piezas del sistema (estado a 16-12-2026)

| Pieza | Qué hace | Dónde / cómo |
|---|---|---|
| Dominio + hosting | Sirve el sitio estático | Hostinger (plan Unlimited), sitio PHP/HTML. Un dominio por nicho. |
| Repositorio GitHub | Código de todas las páginas; `main` = web en vivo | `JohnR1705/Websites` (automotriz). Un repo por nicho. Es público: nunca claves dentro. |
| Despliegue | Hostinger publica `main` en segundos | hPanel → Avanzado → GIT, implementación automática, directorio `public_html` |
| Grok Bot (xAI) | Investiga demanda (Google Trends por país) y crea issues con la plantilla | Diario 10:00; instrucciones en `docs/fabrica/grok-bot-rutina.md`. Hasta 6 issues por día, para si hay 12 o más en cola. La persona pega las instrucciones en Grok Bot (guarda su propia copia). |
| Tarea programada de Claude | Agente maestro (Opus) + 6 subagentes Sonnet construyen páginas y abren un PR por página | 3 tandas al día: 11:13, 14:13 y 17:13 (hora de Santo Domingo), hasta 2 páginas por tanda = 6 al día. Pasos en `docs/fabrica/rutina-claude.md`; prompt completo en la sección 5. |
| Ritmo | 6 páginas/día; se revisa cada semana y solo sube (10, luego 20) si el revisor aprueba casi todas a la primera | Decisión de la persona del 16-12-2026 |
| Subagentes | investigador-datos, disenador, constructor, seo, revisor, indexador | `.claude/agents/*.md` (modelo Sonnet) |
| Reglas | 7 reglas + estructura obligatoria de 15 puntos + URLs | `CLAUDE.md` |
| Estándar SEO y técnico | 17 secciones: SEO técnico, contenido, calculadoras, países, E-E-A-T, schema, rendimiento, móvil, enlazado, indexación, analítica, código. Lo comprobable lo verifica un script | `SEO_STANDARDS.md` + `scripts/auditoria-seo.mjs` |
| Confianza | Página sobre nosotros y metodología, fecha de revisión visible en cada página, aviso honesto de que se usa IA | `/sobre-nosotros/` |
| Tipos de página | calculadora, guía (cómo hacer algo), artículo (dudas con mucha demanda) | Plantilla de issue `.github/ISSUE_TEMPLATE/nueva-calculadora.yml` |
| Países | Versión por país solo con demanda propia en ese país y datos oficiales propios, investigada desde cero en su idioma, con hreflang | `CLAUDE.md` regla 3 |
| Search Console | Propiedad de prefijo de URL verificada con archivo HTML; sitemap enviado; "Solicitar indexación" de las primeras URL | Cuenta Google "Finanzas" (authuser 0) |
| IndexNow + Bing | Aviso automático a Bing (IndexNow y URL Submission API) al publicar | `.github/workflows/indexnow.yml` + `<clave>.txt` en la raíz + secreto `BING_API_KEY` (sitio verificado en Bing Webmaster Tools importándolo desde Search Console) |
| Enlace desde la portada | Cada página nueva aparece en "Otras calculadoras y guías" de la portada | `scripts/enlaces-portada.mjs`, llamado por `scripts/sitemap.mjs` |
| Indexing API de Google | **No se usa**: Google la limita a ofertas de empleo y directos | Decisión de la persona |
| Páginas legales | Aviso legal, privacidad (AdSense, GA4, cookies, Hostinger) y contacto (mailto) | `/aviso-legal/`, `/privacidad/`, `/contacto/`. Titular: John Ruane Diaz, República Dominicana, bussines1705@gmail.com. **Sin número de cédula** (decisión por seguridad; la LSSI pide NIF a quien está establecido en España). |
| AdSense | Código en el `<head>` de cada página + `ads.txt`; sitio añadido y propiedad verificada; **revisión no pedida** | Cuenta de AdSense en authuser 1, `pub-2830642800156066`. El sitio se revisa una sola vez: pedirla con 15-20 páginas útiles indexadas. |
| Aviso de cookies (UE) | Mensaje de "Reglamentos europeos" de AdSense, en español, con botones Consentir / No consentir, nombre de marca y logo | AdSense → Privacidad y mensajes. Publicado el 16-12-2026. |
| Google Analytics 4 | Etiqueta en todas las páginas | ID `G-230DP62TQ4`, propiedad `570377518`, cuenta `421068814` (authuser 1) |
| Visitas en el panel | Script que lee GA4 con una cuenta de servicio de solo lectura y escribe `panel/visitas` cada hora | `scripts/visitas-ga4.mjs`; proyecto Google Cloud `granja-webs-panel`, cuenta `panel-visitas@granja-webs-panel.iam.gserviceaccount.com`; la clave JSON va en la variable de entorno `GA_SA_KEY` del entorno del proyecto (formato `GA_SA_KEY='{…}'`), nunca en el repo. |
| Panel | Artefacto "Granja de webs" (base de datos en vivo), menú lateral, selector de nicho | https://claude.ai/artifact/Nm65BK1MnGoNHM1Db4GVBS; esquema en `docs/fabrica/panel.md` |

## 2. Pasos para un nicho nuevo (en orden)

Marcados con **(tú)** los que la persona tiene que hacer o aprobar; el resto lo hace Claude, muchos desde el Chrome de la persona.

1. **Investigación del nicho** (automática al pedirlo en el panel): demanda en Google Trends y búsquedas por país, 20 temas iniciales con prueba de demanda y fuente oficial posible, 3-5 nombres de dominio propuestos (Claude no puede comprobar si están libres ni comprarlos).
2. **Dominio (tú)**: comprar el dominio en Hostinger y crear el sitio PHP/HTML.
3. **Repositorio**: uno nuevo por nicho (privado si no hace falta que sea público). Claude copia la base: `CLAUDE.md`, `SEO_STANDARDS.md` (adaptando dominio, IDs y la sección 14 al nicho), `scripts/auditoria-seo.mjs`, la página `/sobre-nosotros/` reescrita para el nicho, `.claude/agents/`, `.github/` (plantilla de issues y workflow IndexNow), `scripts/sitemap.mjs`, `scripts/enlaces-portada.mjs` (añadiendo los marcadores `enlaces-paginas` en la portada), `scripts/verificar.mjs`, `scripts/visitas-ga4.mjs`, `.htaccess`, `docs/fabrica/`. Cambia dominio, nicho, tipos de página y marca; genera una clave IndexNow nueva. Comprueba el dominio canónico desde el principio.
4. **Despliegue**: conectar Hostinger → GIT con implementación automática (Claude en Chrome; la persona confirma).
5. **Páginas legales**: aviso legal, privacidad y contacto con los datos del titular (sección 1).
6. **Primera página de muestra** con todo el equipo de agentes y revisión, como el ITP. **(tú)** la apruebas antes de automatizar.
7. **Search Console**: añadir propiedad, verificar con archivo HTML, enviar sitemap, pedir indexación de las primeras URL. **(tú)** aceptas condiciones si Google las pide.
8. **Google Analytics**: nueva propiedad y etiqueta en todas las páginas; dar acceso de Lector a la cuenta de servicio `panel-visitas` (ver lecciones).
9. **Grok Bot (tú)**: pegar la instrucción de `grok-bot-rutina.md` adaptada (nicho, repo, países). Diario a las 10:00.
10. **Tarea programada de Claude**: nueva tarea, 3 tandas al día una hora después de Grok Bot, con el prompt de la sección 5 cambiando repo y la ruta del panel (`nichos/<id>/…`).
11. **AdSense**: añadir el sitio en la misma cuenta, `ads.txt`, código en el `<head>`, verificar propiedad, aviso de cookies europeo. **(tú)** decides cuándo pedir la revisión.

## 3. Qué hace la fábrica sola cuando pides un nicho en el panel

Al empezar cada tanda, la rutina lee la colección `nichos` del panel. Si hay uno con `estado: "solicitado"`:
1. Lo pasa a `estado: "investigando"`.
2. Hace la investigación del paso 1 (demanda real, con fuentes enlazadas; nada inventado).
3. Abre un issue en `JohnR1705/Websites` con la etiqueta `nuevo-nicho` y el plan completo.
4. Escribe en `nichos/<id>`: `investigacion: {resumen, temas:[{tema, pais, prueba}], dominios:[...]}` y `estado: "esperando tus pasos"`, y marca hechos los pasos automáticos.
5. Deja un evento en el historial.
No compra dominios, no acepta condiciones ni crea cuentas: esos pasos quedan en la lista del panel como **(tú)**.

## 4. Lecciones aprendidas (no repetir errores)

- No ofrecer importes convertidos de moneda como si fueran el precio de otro país: la portada de costetaller.com lo hacía y se quitó el 16-12-2026.
- Las guías viven en `/<pais>/guias/<slug>/`: el sitemap tiene que recorrer las carpetas en profundidad (corregido el 16-12-2026).

- **Verificar cada cifra en fuente oficial.** En el ITP, gestorías y prensa daban datos falsos (Cantabria 8 % en vez de 6 %, Valencia 8 % hasta 12 años en vez de 5, una bonificación del 50 % en Ceuta inexistente). Usar el texto consolidado del boletín oficial.
- Muchas webs oficiales (boe.es, haciendas) dan 403 desde la nube: la API de legislación consolidada del BOE y el Chrome de la persona sí funcionan. costetaller.com tampoco es accesible desde la nube; se comprueba desde Chrome.
- **No usar la Indexing API de Google** para páginas normales. Vía correcta: sitemap + "Solicitar indexación" + IndexNow.
- Ninguna estructura garantiza indexación o tráfico "inmediato": los plazos los decide Google (días o semanas en un dominio nuevo).
- **AdSense revisa el sitio entero una vez.** Pedir revisión con 15-20 páginas útiles indexadas y las páginas legales.
- En la UE hace falta un aviso de cookies certificado: el de AdSense sirve; en España rechazar debe ser tan fácil como aceptar (botón "No consentir").
- Cuentas de servicio nuevas: Google Analytics puede rechazarlas un tiempo ("no coincide con ninguna cuenta de Google"). Es un fallo conocido; se resuelve esperando unas horas o con la Admin API (`accessBindings.create`, requiere que la persona autorice OAuth).
- Variables de entorno: formato `.env`; un valor de varias líneas va entre comillas simples.
- Las tareas programadas que abren hilo nuevo no se pueden editar: se crea una nueva y se desactiva la vieja. Por eso los pasos viven en `docs/fabrica/*.md`, que sí se pueden cambiar.
- Evitar duplicados: Grok Bot y la rutina revisan sitemap, PR e issues antes de proponer o construir.
- 40 páginas al día no es sostenible con datos verificados: el cuello de botella es la verificación oficial y la revisión humana de los PR.
- Marca: la portada usa "CifraTaller"; usar la misma marca en AdSense, aviso de cookies y páginas legales.
- `main` es la web en vivo. En costetaller.com la persona autorizó la fusión automática con condiciones estrictas (regla 5 de `CLAUDE.md`). En un nicho nuevo, pregúntaselo de nuevo: no se hereda.

## 5. Prompt de la tarea programada de Claude (plantilla)

```
Eres el agente maestro de la fábrica de calculadoras y guías de <DOMINIO> (propietario: JohnR1705). Respondes en español.
1. Adjunta el repositorio con add_repo (owner JohnR1705, repo <REPO>, access push) y clónalo. Lee CLAUDE.md, SEO_STANDARDS.md, docs/fabrica/rutina-claude.md y docs/fabrica/panel.md y síguelos al pie de la letra.
2. Escribe en el panel en vivo "Granja de webs" (artefacto slug b037c374-0dd2-4a2d-a506-0eeba29af415) con db_get/db_list/db_write según docs/fabrica/panel.md, en la ruta del nicho <ID>.
3. En cada tanda toma como mucho 2 issues abiertos con la etiqueta `nueva-calculadora` (sin `en-curso` ni `descartada`; los `faltan-datos` se resuelven publicando lo verificado), por prioridad. Delega en los subagentes de .claude/agents/ con model "sonnet". Tú solo coordinas.
4. Nunca: cifras sin fuente oficial leída, fusionar sin cumplir la regla 5 de CLAUDE.md, tocar Hostinger/DNS/Search Console, inventar datos en el panel. Máximo 2 rondas de revisor.
5. Si una web oficial da 403, usa la API oficial si existe; si no, marca el dato como no verificado.
6. Sin issues pendientes: solo sincroniza el panel.
Al final, resume en 5 líneas: PR abiertos (con enlace), issues descartados o sin datos y por qué.
```

## 6. Qué decide siempre la persona

Comprar dominio, aceptar condiciones (AdSense, Google Cloud, Search Console), crear claves, pedir revisión de AdSense, aprobar cada PR, cambios en DNS o en Hostinger, subir el ritmo de páginas.
