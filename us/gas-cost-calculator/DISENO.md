# Diseño: calculadora de coste de gasolina de un viaje (us)

**Concepto:** la cara del surtidor de gasolinera. Un visor LCD negro con cifras ámbar ("TOTAL SALE", "GALLONS", "PRICE/GAL") sobre una carcasa blanco roto, con franja de seguridad amarilla y negra en el borde superior y suelo de hormigón claro. Distinto del cuadro de instrumentos oscuro del préstamo (us), del papel crema del impuesto de ventas (us) y del resto de DISENO.md del repositorio.

## Paleta y tipografías
- Fondo hormigón `#e8e5de` con motivo de gravilla en CSS puro (dos `radial-gradient` de 1 px sobre 14 px); carcasa del surtidor `#f7f5ef`, borde `#c9c4b8`; tinta `#1b1f24` (AA 14:1).
- Visor `#101214` con cifras ámbar `#ffb81c` (coste total y galones; AA 11:1); amarillo seguridad `#ffc82c` solo en franjas y botones con texto oscuro; rojo manguera `#c8281c` para errores y avisos de estimación; verde eléctrico `#0b7a68` para el lado eléctrico de la comparativa. Cada color lleva etiqueta de texto además.
- Tipografía (Google Fonts, 1 familia): Share Tech Mono para cifras y títulos de sección; cuerpo en fuente del sistema.

## Interacción
1. **Resultado en vivo** (`aria-live="polite"`) en el visor: coste total, galones, coste por milla, coste por pasajero.
2. **Comparativa visual:** barras horizontales gasolina frente a eléctrico (mismo viaje) y tabla en vivo del mismo viaje en otros estados (California frente a Texas), con barra proporcional.
3. **Deslizador** de distancia (0-3,000 mi) enlazado a su campo numérico; conmutador ida / ida y vuelta.
4. **Enlace compartible** con parámetros (canonical a la URL limpia) y botón de copiar.
5. **Desglose desplegable** de la fórmula con los números del cálculo actual.

## Sellos y avisos
- Precio EIA precargado con fecha visible ("week of Dec 14, 2026, changes every Monday"), editable. Sello rojo "Estimate" en MPG por clase EPA (con aviso de sesgo BEV/PHEV), en kWh/100 mi y en el uso de tarifa doméstica.

## Requisitos fijos
Contraste AA, foco visible (anillo negro con separación), objetivos táctiles de 44 px, 360 px sin desplazamiento horizontal, `prefers-reduced-motion` respetado, sin librerías, HTML < 150 KB.

## Primer pantallazo del móvil
H1 corto, una frase de introducción y el surtidor: campos de distancia, MPG, área y combustible, con el visor ámbar de coste total pegado bajo ellos (sticky). Texto largo, tablas y FAQ van debajo.
