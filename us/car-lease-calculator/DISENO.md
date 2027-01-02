# Diseño: calculadora de leasing de coche (us)

**Concepto:** la hoja de cálculo del concesionario sobre la mesa de la oficina de ventas: verde botella oscuro, latón y marfil, con el pago mensual como una "etiqueta de llave" de latón. Distinto del cuadro de instrumentos cian del préstamo (us), del papel crema con rejilla del impuesto de ventas (us) y del resto de DISENO.md del repositorio.

## Paleta y tipografías
- Fondo verde botella `#10231f` con trama de rayas diagonales finas (un `repeating-linear-gradient`, CSS puro). Paneles `#17302b` y `#1d3a34`, borde `#2f5048`.
- Texto marfil `#f4efe2` (AA sobre paneles); secundario `#b9c7bf`.
- Latón `#e3b65b` (pago mensual, foco, botones), menta `#6fd3b6` (depreciación, "Official"), coral `#ff8c7a` (cargo financiero y errores), ámbar del mismo latón con borde discontinuo para "Estimation/Example". Cada color lleva etiqueta de texto.
- Tipografía (Google Fonts, 1 familia): Barlow Condensed 600/700 para títulos y cifras; cuerpo en fuente del sistema.

## Interacción
1. **Resultado en vivo** (`aria-live="polite"`): pago antes y después de impuestos, due at signing, coste total del leasing.
2. **Comparativa visual:** barra apilada depreciación / cargo financiero / impuesto del pago mensual; barras de coste neto leasing frente a comprar con préstamo; tabla de plazos 24-48 meses.
3. **Deslizadores:** pago inicial y residual en %, enlazados a sus campos; chips de plazo.
4. **Enlace compartible** con parámetros (canonical a la URL limpia) y botón de copiar.
5. **Desglose desplegable** del cálculo paso a paso (Reg M).

## Requisitos fijos
Contraste AA, foco visible, objetivos táctiles de 44 px, 360 px sin desplazamiento horizontal, `prefers-reduced-motion` respetado, sin librerías, HTML < 150 KB.

## Primer pantallazo del móvil
H1 corto, una frase y el panel con estado, precio negociado, pago inicial, residual, money factor y plazo; el pago mensual en una barra fija inferior visible en todo momento. Los valores por defecto llevan sello ámbar "Example values".
