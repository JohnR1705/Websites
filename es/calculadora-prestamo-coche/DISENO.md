# Diseño: préstamo y financiación de coche
Concepto: la hoja de financiación del concesionario en papel continuo de impresora matricial (bandas verdes, perforaciones laterales); el resultado sale como un ticket con la cuota en tipografía monoespaciada y un sello rojo "TAE".
Paleta: papel #f3edda (fondo), banda verde #d3e6d6, tinta #1a2236 (texto), azul bolígrafo #1c4e9a (enlaces, plazo elegido), rojo sello #a8261c (TAE, avisos), ocre #7a5200 para el sello "Ejemplo ilustrativo".
Tipografía: system-ui para el texto y ui-monospace para cifras (cero peticiones externas, rápido).
Fondo: bandas horizontales verdes y orificios de arrastre en los bordes, todo con gradientes CSS (sin imágenes); tarjetas en crema #fffdf5 con borde de tinta.
Interacción principal (resultado en vivo, aria-live):
- Cuota, intereses, comisiones, coste total del crédito, importe total adeudado y TAE calculada al céntimo por bisección.
- Barra dividida capital / intereses / comisiones, con texto y porcentaje (no solo color).
- Deslizador de plazo sincronizado con el campo de meses.
- Comparativa de plazos (24 a 96 meses) en barras clicables: se aplica el plazo elegido.
- Resumen por años y tabla de amortización mensual desplegable.
- Enlace compartible con parámetros (?p=&e=&f=&n=&t=&a=&s=); la canonical sigue siendo la URL limpia.
- Comparación de tu TAE con la media publicada por el Banco de España (referencia, no oferta).
Requisitos: contraste AA, foco visible, objetivos de 44 px, sin scroll horizontal a 360 px, prefers-reduced-motion sin transiciones, sin librerías.
Primer pantallazo móvil: H1 corto y los campos (precio, entrada, plazo, TIN) con la cuota mensual en el ticket justo debajo; el texto largo va después.
Distinto de las demás páginas (asfalto ámbar del ITP, parabrisas de la DGT): aquí papel y tinta, tema claro.
