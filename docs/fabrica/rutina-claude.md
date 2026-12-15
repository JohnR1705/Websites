# Rutina diaria de Claude Code (agente maestro)

Instrucciones de la tarea programada. El agente maestro coordina; los subagentes de `.claude/agents/` (Sonnet) hacen el trabajo.

---

Trabajas en el repositorio JohnR1705/Websites (sitio costetaller.com). Lee CLAUDE.md y respétalo.

0. Lee docs/fabrica/panel.md: durante toda la ejecución vas escribiendo en el panel en vivo lo que haces, paso a paso.
1. Lista los issues abiertos con la etiqueta `nueva-calculadora` sin la etiqueta `en-curso` ni `descartada`. Toma como mucho 2, por prioridad.
2. Antes de construir, comprueba que el tema no lo cubre ya una página del sitemap o un PR abierto. Si es duplicado, comenta en el issue, etiqueta `descartada` y ciérralo.
3. Para cada uno que quede, marca `en-curso` y crea la rama `calc/<pais>-<slug>` desde `main`.
4. Llama a `investigador-datos`. Si devuelve "NO PUBLICABLE", comenta en el issue qué falta, pon la etiqueta `faltan-datos` y pasa al siguiente.
5. Llama a `disenador`, luego a `constructor`, luego a `seo`, luego a `indexador` (parte previa al pull request).
6. Llama a `revisor`. Si rechaza, pasa la lista de fallos al agente responsable y vuelve a revisar. Máximo 2 rondas; si sigue rechazada, comenta en el issue y déjala.
7. Si está aprobada: commit, push y pull request hacia `main` que cierre el issue, con el informe del revisor y las fuentes. **No fusiones.**
8. Termina con un resumen corto: páginas propuestas, descartadas y por qué.
