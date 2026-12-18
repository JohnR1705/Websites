# Diseño: calculadora del precio del SOAT (co)

**Concepto:** un talón de póliza SOAT sobre el asfalto: arriba el "ticket" con el total en grande y su desglose en barra, con bordes perforados; debajo los controles. Fondo gris asfalto con una raya central discontinua amarilla (CSS puro). No repite el papel crema con rejilla de impuesto vehicular ni el de la guía de seguros.

## Paleta y tipografías
- Asfalto `#e4e3df` (fondo), papel del ticket `#fffdf6`, tinta marino `#10253f` (títulos, bordes, texto).
- Amarillo SOAT `#ffc72c` (raya, acentos, botón principal con texto marino: contraste AA).
- Prima = marino `#10253f`; contribución ADRES = verde petróleo `#0b6b66`; tasa RUNT = rojo `#a8321c` (cada segmento lleva además etiqueta de texto, no solo color).
- Tipografías (Google Fonts, 2): Barlow Condensed 700 (títulos y cifras) y IBM Plex Mono 500 (etiquetas y sellos); cuerpo en fuente del sistema.

## Interacción
1. **Calculadora con resultado en vivo** (aria-live): categoría, cilindraje o capacidad y antigüedad (solo si la categoría la distingue). Interruptor del rango diferencial solo en las 14 categorías que lo tienen.
2. **Comparativa visual:** barra apilada prima / ADRES / RUNT con porcentajes y desglose en pesos.
3. **Enlace compartible** con parámetros (`?c=código`), con canonical a la URL limpia.
4. Tabla completa de las 37 categorías debajo, por grupos, con fuente.

## Requisitos fijos
Contraste AA, foco visible (anillo amarillo con borde marino), objetivos de 44 px, funciona a 360 px, `prefers-reduced-motion` respetado, sin librerías, HTML < 150 KB.

## Primer pantallazo del móvil
Migas, H1, dos frases de introducción y el ticket con el total en vivo (por defecto moto de 100 a 200 cc) seguido de los selectores. Nada de párrafos largos antes de la calculadora.
