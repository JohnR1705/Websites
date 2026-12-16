# Panel en vivo "Granja de webs"

Artefacto: slug `b037c374-0dd2-4a2d-a506-0eeba29af415` (https://claude.ai/artifact/Nm65BK1MnGoNHM1Db4GVBS).

El panel está organizado en pestañas: Resumen, Procesos, Visitas, Páginas, AdSense e Historial. Cualquier función nueva va en su propia pestaña o dentro de la que le corresponde; nunca se añade al final de otra.
El panel lee una base de datos en vivo: lo que escribas con `db_write` aparece al instante, sin recargar.
Lee antes con `db_get`/`db_list` para tener el `version` de cada documento (obligatorio como `ifVersion` al modificar uno existente). Usa `merge`. Un `db_write` cada vez. **Nunca inventes datos.** Fechas en ISO con zona `-04:00`.

| Documento | Campos |
|---|---|
| `panel/estado` | `actualizado`, `enCurso: {activo, paso, tema, quien}`, `proximas: {grok, claude}` |
| `paginas/<pais>-<slug>` | `titulo`, `url`, `publicada` (AAAA-MM-DD), `google` (`indexada` / `indexación solicitada` / `no indexada`), `bing`, `datos: {ok, total, nota}` |
| `cola/<número de issue>` | `n`, `tema`, `pais`, `tipo` (calculadora/guía), `estado` (`en cola` / `en curso` / `faltan datos` / `descartada` / `esperando tu visto bueno` / `publicada`), `nota` |
| `prs/<número>` | `n`, `titulo`, `estado` (`abierto` / `fusionado` / `cerrado`) |
| `eventos/<AAAAMMDD-HHMMSS>` | `t`, `quien` (`Claude` / `Grok Bot` / `Revisor` / `Tú`), `texto` (una frase en lenguaje sencillo), `etapa` (`grok`, `issue`, `claude`, `pr`, `web`, `google`) |

Valores de `enCurso.paso`: `investigando`, `disenando`, `construyendo`, `seo`, `revisando`, `indexando`, `pr`.

## Cuándo escribir

1. Al empezar: sincroniza `cola/*` con los issues de GitHub (los nuevos de Grok Bot: añade un evento "Grok Bot propuso…") y `prs/*` con los PR (si uno se fusionó, evento "Aprobaste el PR #n", página en `paginas/*` y su issue a `publicada`).
2. Antes de cada paso de cada tema: `panel/estado.enCurso = {activo:true, paso, tema, quien:"Claude"}` y la cola de ese issue a `en curso`.
3. Al terminar cada paso importante: un evento (p. ej. "El investigador verificó 12 de 14 cifras", "El revisor rechazó: 2 fallos").
4. Al abrir el PR: `prs/<n>` abierto, issue a `esperando tu visto bueno`, evento.
5. Al acabar la ejecución: `enCurso.activo = false`, `actualizado` = ahora.
6. Si hay más de 60 eventos, borra los más antiguos.

## Visitas (`panel/visitas`)

Lo escribe la tarea "Panel: visitas cada hora" con `node scripts/visitas-ga4.mjs` (lee Google Analytics 4, propiedad 570377518, con la cuenta de servicio de solo lectura `panel-visitas@granja-webs-panel.iam.gserviceaccount.com`; la clave está en la variable de entorno `GA_SA_KEY` del entorno del proyecto, nunca en el repositorio).
Campos: `actualizado`, `ahora` (usuarios activos en los últimos 30 min), `hoy`/`ayer`/`d7`/`d28` = `{usuarios, vistas}`, `serie` = 28 × `{fecha, usuarios, vistas}`, `paginas` = top 10 `{ruta, vistas}`, `fuentes` = top 6 `{fuente, usuarios}`, `paises` = top 8 `{pais, usuarios}`.
Se escribe con `set` (documento entero). Si el script falla, no se toca el documento y se registra un evento con el motivo.

## Nichos (`nichos/<id>`)

El panel tiene un selector de nicho. `automotriz` (costetaller.com) usa las rutas de arriba tal cual (`panel/estado`, `cola/*`, `paginas/*`…). Cualquier otro nicho usa las mismas rutas con el prefijo `nichos/<id>/` (p. ej. `nichos/mascotas/cola/12`, `nichos/mascotas/panel/estado`).
Documento `nichos/<id>`: `id`, `nombre`, `dominio`, `paises`, `estado` (`activo` / `solicitado` / `investigando` / `esperando tus pasos` / `en marcha`), `creado`, `pasos` = lista de `{id, t, quien: "Claude"|"Tú", ok}`, `investigacion` = `{resumen, temas:[{tema, pais, prueba}], dominios:[...]}`, `actualizado`.
La persona crea un nicho desde el panel (estado `solicitado`) y marca sus propios pasos; la rutina hace los de Claude (ver PLAYBOOK sección 3).

## panel/indexacion (sección Indexación)

Estado real de cada URL del sitemap según la inspección de URL de Search Console. Lo actualiza cada día a las 18:47 (hora de Santo Domingo) la sesión que tiene acceso a Chrome; esa misma tarea pide la indexación de las que faltan (máximo 10 al día) y avisa a IndexNow. Se escribe con `set`.

```json
{"actualizado":"ISO","paginas":[{"url":"https://costetaller.com/...","titulo":"...","estado":"indexada|descubierta|rastreada|desconocida|error|sin comprobar","ultimoRastreo":"dd-mm-aaaa","solicitada":"dd-mm-aaaa","detalle":"texto de Google"}]}
```

No se usa la Indexing API de Google: Google la limita a ofertas de empleo y emisiones en directo.
