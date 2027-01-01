# Diseño: calculadora del costo del traspaso (co)

**Concepto:** la carpeta manila del trámite de traspaso: fondo color cartulina con renglones tenues, cada sección es una hoja con pestaña de carpeta y el resultado es una "boleta de liquidación" de borde punteado con sellos de goma. No repite el asfalto del SOAT, la pizarra de la tecnomecánica, el papel crema del impuesto ni la boleta azul de comparendos.

## Paleta y tipografías
- Manila `#e9dab4` (fondo), hoja `#fffef9`, tinta `#1f2a37` (títulos, bordes, texto).
- Granate `#8d1f2d` (retención), verde `#0b6b4f` (derechos), azul `#1d4f91` (RUNT), ámbar `#f3b63f` (selección y foco). Cada segmento lleva etiqueta de texto, no solo color.
- Tipografías (Google Fonts, 2): Bitter 700 (títulos y cifras) y Courier Prime 700 (etiquetas y sellos); cuerpo en fuente del sistema.

## Interacción
1. Resultado en vivo (aria-live): retención 1 %, derechos (Bogotá) y RUNT por separado, y suma rotulada "orientativa".
2. Comparativa visual: barra apilada de los tres conceptos con porcentajes en el texto alternativo.
3. Deslizador sincronizado con el campo de valor de venta.
4. Enlace compartible con parámetros (`?v=&t=&c=`), canonical a la URL limpia.
5. Avisos honestos: discrepancia de 100 pesos en Bogotá y duda sobre si el RUNT está incluido.

## Requisitos fijos
Contraste AA, foco visible, objetivos de 44 px, 360 px, `prefers-reduced-motion` respetado, sin librerías, HTML < 150 KB.

## Primer pantallazo del móvil
Migas, H1, párrafo corto y la boleta con la suma en vivo (por defecto carro vendido por $40.000.000 en Bogotá) seguida de los controles.
