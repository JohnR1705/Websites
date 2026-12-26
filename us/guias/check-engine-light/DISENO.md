# Diseño: check engine light (guía, us)

**Concepto:** el cuadro de instrumentos de noche: panel negro mate con el piloto ámbar del motor (MIL) que se enciende fijo, parpadea o se apaga según lo que elija la persona, junto a una hoja de triaje estilo orden de reparación. Distinto del multímetro (batería), la chapa de la puerta (TPMS), el cuadro grafito/latón, el surtidor y el papel crema.

## Paleta y tipografías
- Panel `#101317` (fondo), ámbar MIL `#ffb000` (piloto y foco), papel `#f1efe8` y tinta `#14171a`, rojo parada `#c4271d`, verde `#1b6e3a`, azul enlace `#0b4f9c`.
- Solo fuentes del sistema (títulos condensados en mayúscula, cifras monoespaciadas): cero peso de fuentes web.

## Fondo
Rejilla finísima de puntos con `radial-gradient` y degradado vertical casi negro; sin imágenes.

## Interacción
1. Triaje: estado de la luz (fija / parpadea / se encendió y se apagó) + señales (olor a quemado o humo, temperatura o presión de aceite en rojo, vibración o pérdida de potencia, tapón de combustible flojo); el piloto SVG cambia en vivo y el veredicto (PARA / PRONTO / VIGILA) sale en `aria-live`.
2. Barras comparativas de costes medios por causa con sello "Estimate" (cifras 2023, no oficiales).
3. Desplegables (FAQ) y tablas de fuentes.

## Requisitos
Contraste AA, foco ámbar de 3 px, objetivos de 44 px, 360 px sin scroll horizontal, `prefers-reduced-motion` quita el parpadeo del piloto (queda fijo con el texto "FLASHING"), sin librerías, < 150 KB.

## Primer pantallazo móvil
Migas, H1, introducción corta y el triaje (piloto + selector de estado).

## Datos
Solo `data.json` con `verificado:true`; costes (AAA Northeast/CarMD 2023, diagnóstico de Advance) con sello "Estimate" y aviso. Sin cifras legales, sin precio de escáner, sin coste EVAP, nada de AutoZone/O'Reilly/NHTSA (403 o sin fuente leída).
