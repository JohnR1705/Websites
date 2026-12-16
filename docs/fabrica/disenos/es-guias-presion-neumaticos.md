# Diseño: presión de los neumáticos (guía)

**Concepto:** el banco de taller con un manómetro analógico. Un dial de latón sobre fondo grafito con relieve de huella de neumático (chevrones en CSS); la aguja se mueve en vivo según lo que mide el usuario frente a su etiqueta. Distinto de la rejilla beige con franjas de peligro (gasolina) y del boletín verde-azul (matriculación).

## Paleta
- Grafito `#14181d` (fondo), huella `#1c222a` (motivo).
- Latón `#e0a93b` (aguja, acentos, foco), contraste AA sobre grafito.
- Papel `#f3efe6` (tarjetas de lectura), tinta `#17191c`.
- Aire `#7cc4e4` (presión baja), coral `#e2573a` (alta / alerta); nunca solo color: siempre texto y símbolo.

## Tipografías
Saira Condensed 700 (títulos) y IBM Plex Mono 500 (cifras y lecturas), `display=swap`. Cuerpo: fuente del sistema.

## Fondo
Grafito con chevrones de banda de rodadura (`repeating-linear-gradient`) a baja opacidad. Sin imágenes, sin gradientes morados.

## Interacción
1. **Galga en vivo:** dato de la etiqueta + lectura del manómetro, en bar o kPa (1 bar = 100 kPa). Aguja SVG con desviación relativa, texto de veredicto y paso a paso; aviso si la rueda no está en frío.
2. **Diagnóstico TPMS** paso a paso: tres botones según cómo se comporta el testigo, con acciones seguras.
3. **Vacío / cargado:** conmutador que cambia qué fila de la etiqueta mirar.
4. Desplegables (FAQ, desglose del cálculo). El estado se guarda en la URL (enlace compartible).

## Requisitos
Contraste AA, foco visible latón de 3 px, objetivos de 44 px, funciona a 360 px, `prefers-reduced-motion` desactiva la animación de la aguja, sin librerías, HTML < 150 KB.

## Primer pantallazo móvil
Kicker, H1, dos líneas de introducción y la galga (dial + los dos campos). Sin texto largo antes de la herramienta.

## No hay cifras de modelos
La herramienta no trae presiones por defecto: las introduce el usuario desde su etiqueta.
