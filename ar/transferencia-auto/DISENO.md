# Diseño: transferencia de auto en Argentina (calculadora, ar)

**Concepto:** la boleta del Registro Seccional: papel de seguridad verde agua con guilloché en CSS, bordes de ticket perforado y un sello de goma naranja "ESTIMACIÓN" sobre cada importe en pesos. Distinto de la patente (papel cuadriculado ocre), las multas (asfalto con doble línea amarilla), la VTV (azul con franjas) y el seguro (crema y verde oscuro).

## Paleta (contraste AA)
- Papel de seguridad `#d9ece7` (fondo) y `#f7fbf9` (hoja); tinta `#12302f` (texto, 13:1).
- Sello naranja `#a8390a` (sello "Estimación" y total; sobre hoja clara 6:1).
- Azul tinta `#0b4a6e` (enlaces y barra RUNA); mostaza `#e3ad00` (botón, texto `#12302f`); verde `#1d6b43` (dato oficial).

## Tipografías
Archivo Narrow 700 (títulos) y Courier Prime 700 (importes y sellos, aire de máquina de escribir de ventanilla), `display=swap`. Cuerpo: fuente del sistema.

## Fondo
Guilloché con `repeating-radial-gradient` y rayado fino en CSS puro, muy tenue; hoja con borde inferior dentado (perforación de ticket). Sin imágenes ni gradientes morados.

## Interacción
1. **Resultado en vivo** al cambiar trámite, valores, jurisdicción o MRPA; desglose en renglones de boleta.
2. **Comparativa visual** de barras: arancel presencial frente a digital RUNA con el mismo valor.
3. **Enlace compartible** con parámetros (`?v=&m=&tr=...`) y desglose desplegable de la fórmula.
4. **Campo MRPA editable** con enlace al DNRPA: sin él, el resultado se marca como parcial.

## Requisitos
Contraste AA, foco visible de 3px, objetivos de 44 px o más, 360 px sin desplazamiento, `prefers-reduced-motion`, sin librerías.

## Primer pantallazo del móvil
Título corto, trámite, valor del auto, MRPA y la boleta con el total en pesos y el sello "Estimación".
