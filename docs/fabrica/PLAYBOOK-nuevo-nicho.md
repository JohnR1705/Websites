# Manual: replicar la granja de webs en un nicho nuevo

Este documento guarda **todo lo que hicimos con costetaller.com** para repetirlo en otro nicho. Claude no tiene memoria entre conversaciones en este proyecto: cuando quieras pasar a otro nicho, dile a Claude "lee docs/fabrica/PLAYBOOK-nuevo-nicho.md del repo JohnR1705/Websites y monta el nicho X".

## 1. Piezas del sistema

| Pieza | Qué hace | Dónde |
|---|---|---|
| Dominio + hosting | Sirve el sitio estático | Hostinger (plan Unlimited), sitio PHP/HTML |
| Repositorio GitHub | Código de todas las páginas; `main` = web en vivo | `JohnR1705/Websites` |
| Despliegue | Hostinger publica `main` automáticamente (Avanzado → GIT, implementación automática, directorio `public_html`) | hPanel |
| Grok Bot (xAI) | Investiga demanda (Google Trends) y crea issues con la plantilla | Routine diaria 10:00, instrucciones en `docs/fabrica/grok-bot-rutina.md` |
| Tarea programada de Claude | Agente maestro (Opus) + 6 subagentes Sonnet construyen páginas y abren un PR por página | Diaria 11:13, pasos en `docs/fabrica/rutina-claude.md` |
| Subagentes | investigador-datos, disenador, constructor, seo, revisor, indexador | `.claude/agents/*.md` |
| Reglas | Calidad, estructura obligatoria de 15 puntos, URLs | `CLAUDE.md` |
| Search Console | Propiedad de prefijo de URL verificada con archivo HTML; sitemap enviado | cuenta "Finanzas" de Google |
| IndexNow | Aviso automático a Bing al publicar | `.github/workflows/indexnow.yml` + `<clave>.txt` en la raíz |
| AdSense | Código en el `<head>` de cada página + `ads.txt`; el sitio se revisa una sola vez | cuenta de AdSense (pub-8890553883160723) |
| Panel en vivo | Artefacto "Granja de webs" con base de datos; la rutina escribe cada paso | `docs/fabrica/panel.md` |

## 2. Pasos para un nicho nuevo (en orden)

1. **Dominio y hosting**: dominio nuevo en Hostinger, sitio PHP/HTML. (Lo hace la persona.)
2. **Repositorio**: uno nuevo por nicho (o carpeta propia si se prefiere); conectar Hostinger → GIT con implementación automática.
3. **Copiar la base**: `CLAUDE.md`, `.claude/agents/`, `.github/` (plantilla de issues y workflow IndexNow), `scripts/sitemap.mjs`, `.htaccess`, `docs/fabrica/`. Cambiar en todos el dominio, el nicho y los tipos de página; generar una clave IndexNow nueva.
4. **Primera página manual** con todo el equipo de agentes y revisión, como hicimos con el ITP; la persona la aprueba antes de automatizar.
5. **Search Console**: añadir propiedad, verificar con archivo HTML, enviar sitemap, pedir indexación de las primeras URL.
6. **Grok Bot**: nueva instrucción copiando `grok-bot-rutina.md` con el nicho y el repo nuevos; conectarlo a GitHub.
7. **Tarea programada de Claude**: nueva tarea diaria una hora después de Grok Bot, con el prompt de la tarea actual cambiando repo y panel.
8. **Panel**: nuevo artefacto copiando el panel actual (declarar `db`) y apuntar `panel.md` a su slug.
9. **AdSense**: añadir el sitio nuevo en la misma cuenta, `ads.txt` y código en el `<head>`; pedir revisión cuando haya contenido suficiente.

## 3. Lecciones aprendidas (no repetir errores)

- **Verificar cada cifra en fuente oficial.** En el ITP, gestorías y prensa daban datos falsos (Cantabria 8 % en vez de 6 %, Valencia 8 % hasta 12 años en vez de 5, una bonificación del 50 % en Ceuta inexistente). Usar el texto consolidado del BOE (o el boletín oficial del país).
- Muchas webs oficiales bloquean peticiones automáticas: la API de legislación consolidada del BOE y el navegador Chrome de la persona sí funcionan.
- **No usar la Indexing API de Google** para páginas que no sean ofertas de empleo o directos: Google lo prohíbe. Vía correcta: sitemap + "Solicitar indexación" en Search Console + IndexNow para Bing.
- Ninguna estructura garantiza que Google indexe o posicione "de inmediato": la calidad lo hace más probable, pero los plazos los decide Google (días o semanas en un dominio nuevo).
- **AdSense revisa el sitio entero una vez**, no página por página. Pedir la revisión con 15-20 páginas útiles indexadas, más privacidad, aviso legal y contacto.
- Evitar duplicados: Grok Bot y la rutina revisan sitemap, PR e issues antes de proponer o construir.
- Revisor exigente: la primera página se rechazó en la primera ronda por 6 fallos de datos; es normal y deseable.
- Nunca fusionar a `main` sin la persona: `main` es la web en vivo.
- Comprobar el dominio canónico desde el principio (la primera web salió con `ejemplo.com` en canonical, sitemap y robots).

## 4. Qué decide siempre la persona

Comprar dominio, aceptar condiciones (AdSense, Google Cloud), pedir revisión de AdSense, aprobar cada PR, cambios en DNS o en Hostinger.
