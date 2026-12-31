# Diseño: car overheating (guía, us)

**Concepto:** un cuadro de instrumentos nocturno con el indicador de temperatura del refrigerante (C a H) cuya aguja salta a la zona roja según lo que ve el conductor. Distinto de depósito de expansión (engine coolant), caja de batería, hormigón de aceite, marco de puerta, surtidor y cuadro de testigos.

## Paleta y tipografías
- Salpicadero `#14181d`, panel `#1d242c`, ámbar `#ffb000` (texto de instrumentos), rojo `#ff5a3c` (zona H), fondo de página `#e9ecef`, tarjeta `#ffffff`, tinta `#14181d`, enlace `#0a4a8a`.
- Solo fuentes del sistema; cifras monoespaciadas. Cero peso de fuentes web.

## Fondo
Trama de fibra de carbono con `repeating-linear-gradient` en la cabecera; resto gris claro liso.

## Interacción
1. Triaje en vivo: dos preguntas (vapor o fuga bajo el capó; ventilador) mueven la aguja del indicador y muestran los pasos del manual correspondiente.
2. Selector de causa con rango de coste y sello "Estimate".
3. Desplegables de FAQ, tabla de causas y de costes.

## Requisitos
Contraste AA, foco visible 3 px, objetivos 44 px, 360 px sin scroll horizontal, `prefers-reduced-motion` sin transiciones, sin librerías, < 150 KB.

## Primer pantallazo móvil
Migas, H1, introducción corta y el triaje con el indicador.
