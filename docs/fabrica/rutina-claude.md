# Rutina de Claude Code (agente maestro): 3 tandas al día, 11:13, 14:13 y 17:13 (hora de Santo Domingo)

Instrucciones de la tarea programada. El agente maestro coordina; los subagentes de `.claude/agents/` (Sonnet) hacen el trabajo.

---

Trabajas en el repositorio JohnR1705/Websites (sitio costetaller.com). Lee CLAUDE.md y SEO_STANDARDS.md y respétalos.

0. Lee docs/fabrica/panel.md: durante toda la ejecución vas escribiendo en el panel en vivo lo que haces, paso a paso.
0b. Nichos nuevos: con db_list lee la colección `nichos` del panel. Si alguno tiene `estado: "solicitado"`, sigue la sección 3 de docs/fabrica/PLAYBOOK-nuevo-nicho.md para ese nicho (investigación con fuentes reales, issue `nuevo-nicho`, resultado en `nichos/<id>`) antes de construir páginas. Uno por tanda como mucho. Nunca compres dominios, aceptes condiciones ni crees cuentas.
1. Lista los issues abiertos con la etiqueta `nueva-calculadora` sin la etiqueta `en-curso` ni `descartada`. Toma como mucho 2 por tanda (6 al día), por prioridad. No toques un issue `en-curso` de otra tanda que siga trabajando. El ritmo se revisa cada semana: solo sube (10, luego 20 al día) si el revisor aprueba casi todas a la primera.
2. Antes de construir, comprueba que el tema no lo cubre ya una página del sitemap o un PR abierto. Si es duplicado, comenta en el issue, etiqueta `descartada` y ciérralo.
3. Para cada uno que quede, marca `en-curso` y crea la rama `calc/<pais>-<slug>` desde `main`.
4. Llama a `investigador-datos`. Nunca dejes un issue parado por falta de datos (regla 1 de `CLAUDE.md`): las cifras legales sin fuente oficial se eliminan de la página, los datos técnicos o de mercado sin fuente van marcados como estimación u orientativo, y lo que solo vale para un año se publica diciendo el año. Construye la página con lo verificado y sigue. Solo si, quitando lo no verificado, no queda contenido propio útil, descarta el tema (etiqueta `descartada`, con el motivo). La etiqueta `faltan-datos` ya no se usa para dejar páginas en espera; si un issue la tiene, se resuelve en la misma tanda.
5. Llama a `disenador`, luego a `constructor`, luego a `seo`, luego a `indexador` (parte previa al pull request).
6. Llama a `revisor`. Si rechaza, pasa la lista de fallos al agente responsable y vuelve a revisar. Máximo 2 rondas; si sigue rechazada, comenta en el issue y déjala.
7. Si está aprobada: commit, push y pull request hacia `main` que cierre el issue, con el informe del revisor y las fuentes. Después, fusiónalo tú si se cumplen todas las condiciones de la regla 5 de `CLAUDE.md`; si falla una, no lo fusiones y explica el motivo en el PR y en el resumen.
8. Termina con un resumen corto: páginas propuestas, descartadas y por qué.
