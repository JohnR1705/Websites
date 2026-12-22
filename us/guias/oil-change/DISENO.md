# Diseño: oil change (guía, us)

**Concepto:** el suelo de hormigón de un garaje con mancha de aceite ámbar y una varilla de nivel (dipstick) como eje visual; el monitor de vida del aceite del cuadro, con porcentaje, se traduce en un contador de "cuándo toca" en vivo. Distinto del cuadro grafito, el surtidor, el papel crema, el marco de puerta (TPMS) y la caja de batería.

## Paleta y tipografías
- Hormigón `#2b2d2f` (fondo), tarjeta `#f7f3e8`, tinta `#17140f`, ámbar aceite `#e8a317` (acento y foco), óleo oscuro `#3b2a0a`, azul enlace `#0a4a8a`, rojo aviso `#b3261e`, verde ok `#1b6e3a`.
- Solo fuentes del sistema (títulos en condensada mayúscula, cifras monoespaciadas): cero peso de fuentes web.

## Fondo
`repeating-radial-gradient` muy suave que simula grano de hormigón y un degradado ámbar arriba; sin imágenes.

## Interacción
1. Calculadora "lo que ocurra primero": intervalo del manual en millas y meses + millas al mes → cuándo toca y qué límite llega antes.
2. Varilla interactiva: deslizador del nivel entre MIN y MAX con veredicto.
3. Lista de condiciones de servicio severo con veredicto.
4. Decodificador de viscosidad (0W-20, 5W-30...).
5. Tablas y desplegables de FAQ.

## Requisitos
Contraste AA, foco ámbar de 3 px, objetivos de 44 px, 360 px sin scroll horizontal, `prefers-reduced-motion` quita transiciones, sin librerías, < 150 KB.

## Primer pantallazo móvil
Migas, H1, introducción de tres frases y la calculadora de intervalo.

## Datos
Solo `data.json` con `verificado:true`; intervalos por tipo de aceite y precios (KBB, mayo de 2025) llevan sello "Estimate" y aviso de que no son dato oficial. Sin SAE J300 ni cifras de Ford, Valvoline, Carfax o Consumer Reports (no leídas).
