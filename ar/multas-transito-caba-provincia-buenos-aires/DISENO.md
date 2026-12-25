# Diseño: multas de tránsito CABA y Provincia (calculadora, ar)

**Concepto:** el asfalto con la doble línea amarilla de la calzada. Fondo oscuro de calzada y paneles de papel tipo acta de infracción con borde amarillo de señal. Distinto de la patente (papel cuadriculado ocre) y de la guía VTV (azul con franjas diagonales).

## Paleta (contraste AA)
- Asfalto `#15181c` (fondo), `#232830` (barras).
- Amarillo vial `#f2c200` (doble línea, bordes, botón; texto sobre él `#15181c`).
- Papel `#f4f1e8` con texto `#16191d`; rojo `#a3261b` (importe y máximo), verde `#1d6b43` (pago voluntario / oficial), ámbar `#7a4a00` sobre `#fff3d6` (aviso de discrepancia).

## Tipografías
Barlow Condensed 700 (títulos e importe) e IBM Plex Mono 500 (sellos), `display=swap`. Cuerpo: fuente del sistema.

## Fondo
Calzada con rayado fino en `repeating-linear-gradient` y doble línea amarilla en CSS arriba. Sin imágenes ni gradientes morados.

## Interacción
1. **Resultado en vivo** al cambiar jurisdicción, infracción o valor de la UF; importe o rango en pesos.
2. **Barras comparativas:** máximo, mínimo y pago voluntario.
3. **Enlace compartible** con parámetros (`?j=&i=&uf=`) y desglose desplegable.
4. **Aviso de caducidad automático** según la fecha de hoy (Provincia desde el 1-1-2027, CABA desde el 2-3-2027), con campo para escribir la UF nueva.

## Requisitos
Contraste AA, foco visible `3px` amarillo, objetivos de 44 px o más, 360 px sin desplazamiento (tablas con scroll propio), `prefers-reduced-motion`, sin librerías.

## Primer pantallazo del móvil
Título, jurisdicción, infracción y resultado en pesos; los avisos de vigencia van dentro de la propia tarjeta.
