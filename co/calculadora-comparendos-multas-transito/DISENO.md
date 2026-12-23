# Diseño: calculadora de comparendos (co)

**Concepto:** la boleta de comparendo: papel blanco con talón perforado y sello rojo "MULTA", sobre fondo azul de señalización con rayas diagonales de cinta de tránsito. No repite el asfalto del SOAT, la pizarra de la tecnomecánica ni el papel crema del impuesto.

## Paleta y tipografías
- Azul señal `#0b2d5b` (fondo y títulos), papel `#fffdf7`, rojo multa `#b3261e` (valor sin descuento y sellos), verde pago `#0d6b3d` (opción con descuento), ámbar `#8a5a00` (avisos).
- Tipografías: Oswald 600 (cifras y títulos) y JetBrains Mono 500 (etiquetas); cuerpo del sistema.

## Interacción
1. Resultado en vivo (aria-live): categoría, cómo se impuso, días hábiles transcurridos.
2. Comparativa visual: tres barras (50 %, 75 %, 100 %) con la opción vigente resaltada.
3. Deslizador de días hábiles con la franja de plazo marcada.
4. Enlace compartible con parámetros (canonical a la URL limpia).
5. Tablas oficiales A-E y alcoholemia desplegables.

## Requisitos fijos
Contraste AA, foco visible, 44 px, 360 px, prefers-reduced-motion, sin librerías, HTML < 150 KB.

## Primer pantallazo del móvil
Migas, H1, dos frases y la boleta con el valor en vivo seguida de los controles.
