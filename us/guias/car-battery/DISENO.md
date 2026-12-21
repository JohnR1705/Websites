# Diseño: car battery (guía, us)

**Concepto:** la caja de una batería de plomo (plástico azul petróleo con nervaduras) con los bornes rojo y negro como acentos, y un multímetro con pantalla LCD verde-oliva que traduce los voltios a estado de carga en vivo. Distinto del marco de puerta (TPMS), el cuadro grafito, el surtidor y el papel crema.

## Paleta y tipografías
- Caja `#0f2a33` (fondo), etiqueta `#f3f6ef` y tinta `#10181b`, LCD `#cfe3a1` sobre `#1c2a1c`, borne rojo `#c0261d`, amarillo aviso `#f4c20d`, azul enlace `#0a4a8a`.
- Solo fuentes del sistema (títulos condensados en mayúscula, cifras monoespaciadas): cero peso de fuentes web.

## Fondo
Nervaduras horizontales finas con `repeating-linear-gradient`; sin imágenes.

## Interacción
1. Lector de voltaje: modo (en reposo / arrancando / motor en marcha), campo y deslizador sincronizados, pantalla LCD, barra de carga con marcas 12,2 / 12,4 / 12,6 V y veredicto en vivo.
2. Lista de comprobación de pinzas (casillas) que remite al manual de cada coche.
3. Tabla de frío y desplegables (FAQ).

## Requisitos
Contraste AA, foco amarillo de 3 px, objetivos de 44 px, 360 px sin scroll horizontal, `prefers-reduced-motion` quita transiciones, sin librerías, < 150 KB.

## Primer pantallazo móvil
Migas, H1, introducción corta y el lector de voltaje.

## Datos
Solo `data.json` con `verificado:true`; lo marcado estimación (voltaje con motor en marcha, tramos interpolados, sobreprecio AGM, precio medio) lleva sello "Estimate" y aviso de que no es dato oficial. Sin coste instalado por tipo ni cifra de "hasta 60 % en frío". AGM: rango orientativo 3-5 vs 5-7 años con ambas fuentes AAA.
