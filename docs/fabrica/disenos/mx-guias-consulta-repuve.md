# Diseño: Consulta REPUVE (guía, México)

**Concepto:** la placa de identificación troquelada en acero. El NIV se estampa en metal; la página se lee como una lámina de acero con caracteres golpeados en una tira de 17 casillas. Distinto del tablero de tránsito (baja de placas), del boletín (tenencia) y de la señalización (multas).

## Paleta
- Acero `#1e2328` (fondo) con malla de remaches puntuales en CSS (`radial-gradient`).
- Aluminio `#e4e8ec` (tarjetas), tinta `#161a1e`.
- Verde "coincide" `#136b3a` y rojo "no coincide / alto" `#a3201a`; ámbar `#8a4b00` para "estimación o criterio de la guía". Nunca solo color: siempre texto y símbolo.
- Acento cobre `#d98a3d` solo sobre fondo oscuro (cabecera, foco).

## Tipografías
Solo fuentes del sistema: `ui-monospace` para los caracteres troquelados y cifras, `system-ui` para el cuerpo (cero peticiones externas, LCP rápido).

## Fondo
Acero liso con puntos de remache a baja opacidad. Sin imágenes ni gradientes morados.

## Interacción (todo local, sin enviar datos a ningún servidor)
1. **Tira de 17 casillas:** el usuario escribe un NIV, una placa o un NCI; las casillas se llenan en vivo y se cuenta cuántas faltan o sobran (reglas leídas en gob.mx: NIV 17, NCI 8, placa sin espacios ni guiones).
2. **Comparador de NIV:** dos campos (el del vehículo y el del documento); cada carácter se marca como coincide o no, con texto además de color.
3. **Árbol «qué dice el reporte»:** cuatro botones (sin reporte, robo vigente, recuperado, datos que no coinciden) con acciones; marcado como criterio de la guía, no norma.
4. Desplegables (FAQ). Estado en la URL no necesario (los datos son sensibles: no se guardan).

## Requisitos
Contraste AA, foco visible de 3 px, objetivos de 44 px, funciona a 360 px, `prefers-reduced-motion` sin animación, sin librerías, HTML < 150 KB. Los valores escritos nunca se insertan con `innerHTML`.

## Primer pantallazo móvil
Migas, H1, dos líneas de introducción, aviso de que la guía no sustituye el portal oficial y la tira de 17 casillas con su campo.

## Qué no lleva (regla 1)
No se describe la pantalla de resultados del portal ni se muestra un reporte de ejemplo: el portal no se pudo abrir desde nuestro entorno. Sin costos, plazos de reposición de constancia ni multas.
