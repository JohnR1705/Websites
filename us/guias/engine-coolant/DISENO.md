# Diseño: engine coolant (guía, us)

**Concepto:** el depósito de expansión translúcido de un coche (plástico con marcas MIN y MAX) delante de las aletas de aluminio de un radiador. El líquido del depósito sube y baja con el deslizador, así que la comprobación en frío se ve, no solo se lee. Distinto de caja de batería, hormigón de aceite, marco de puerta, surtidor y cuadro.

## Paleta y tipografías
- Aluminio `#dfe7ec` y aletas `#c4d0d8` (fondo), tarjeta `#ffffff`, tinta `#0e1a22`, líquido `#1fa5a0` (verde azulado, no es un color de tipo de coolant), caliente `#d9480f`, aviso `#fff1c9`, azul enlace `#0a4a8a`.
- Solo fuentes del sistema, cifras monoespaciadas: cero peso de fuentes web.

## Fondo
Aletas verticales con `repeating-linear-gradient`; sin imágenes.

## Interacción
1. Depósito: deslizador de nivel + motor frío / recién apagado; veredicto en vivo y el líquido dibujado entre MIN y MAX.
2. "La trampa del color": botones de colores que muestran todo lo que cada fuente dice que puede ser ese color.
3. Planificador de intervalos con los calendarios de fabricantes (primer cambio / siguientes) y calculadora de mezcla 50/50 en cuartos.
4. Tabla de tipos, tabla de coste con sello "Estimate", desplegables FAQ.

## Requisitos
Contraste AA, foco visible 3 px, objetivos 44 px, 360 px sin scroll horizontal, `prefers-reduced-motion` sin transiciones, sin librerías, < 150 KB.

## Primer pantallazo móvil
Migas, H1, introducción corta y el depósito con el deslizador.
