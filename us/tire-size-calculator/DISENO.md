# Diseño: calculadora de tamaño de neumáticos (us)

**Concepto:** el flanco de un neumático. Fondo de goma negra con motivo de huella en CSS puro, el panel principal con letras blancas en relieve como las del flanco ("225/65R17") y un diagrama del flanco en vista lateral que superpone el neumático original (azul, discontinuo) y el nuevo (naranja). Distinto del cuadro de instrumentos (car-loan), el surtidor (gas-cost), la pantalla del cargador (ev-charging) y el papel crema (sales-tax).

## Paleta y tipografías
- Goma `#121416` con huella: `repeating-linear-gradient` a 90 grados (blanco al 3 %, 10 px / 22 px) más un degradado a `#1b1e22`. Tarjetas de lectura crema `#f4f2ea`, tinta `#14161a` (AA 15:1).
- Naranja neumático nuevo `#ff7a1a` sobre oscuro (AA 7:1) y `#a33f00` sobre claro; azul original `#7cc4ff` sobre oscuro y `#0b4f8a` sobre claro; rojo `#b3261e` solo para el sello "Estimate" y errores. Cada color va con etiqueta de texto.
- Tipografía: solo fuentes del sistema (system-ui y monoespaciada) para cero peso y cero CLS.

## Interacción
1. **Resultado en vivo** (`aria-live="polite"`): franja fija arriba con el cambio de diámetro y la velocidad real para la velocidad que marca el velocímetro; debajo, tabla original frente a nuevo con diferencias.
2. **Comparativa visual:** diagrama SVG del flanco (círculos concéntricos a escala, llanta y neumático) y barras de diámetro, flanco y revoluciones por milla.
3. **Deslizador** de velocidad indicada enlazado a su campo; conmutador imperial (in, mph, rev/mi) y métrico (mm, km/h, rev/km); chips con comparaciones de ejemplo.
4. **Enlace compartible** con parámetros (canonical a la URL limpia) y botón de copiar.
5. **Desglose desplegable** de la fórmula con los números del cálculo actual.

## Sellos y avisos
- Sello rojo "Theoretical" en rev/milla (geométrico, sin deflexión) y "Estimate" en la regla práctica del 3 %. No se muestra ninguna tolerancia legal del velocímetro de turismos.

## Requisitos fijos
Contraste AA, foco visible (anillo naranja con separación), objetivos táctiles de 44 px, 360 px sin desplazamiento horizontal, `prefers-reduced-motion` respetado, sin librerías, HTML < 150 KB.

## Primer pantallazo del móvil
H1 corto, una frase, la franja fija de resultado (diámetro y velocidad real) y los campos de la talla original y la nueva. Texto largo, tablas, fórmula y FAQ van debajo.
