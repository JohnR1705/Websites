# Diseño: transmission fluid (guía, us)

**Concepto:** la mancha de fluido sobre papel absorbente blanco (la prueba de color que hace cualquier mecánico) sobre el cárter de aluminio de una caja de cambios. Distinto de hormigón (aceite), grafito, surtidor, papel crema, marco de puerta y caja de batería: aquí el fondo es azul acero con dientes de engranaje en CSS.

## Paleta y tipografías
- Acero azulado `#1d2733` (fondo), papel `#f6f4ee` (tarjetas), tinta `#14181d`, rojo ATF `#c8321f` (acento y foco claro `#ffb4a6`), ámbar `#d68a12`, azul enlace `#0b4f8f`, verde ok `#1b6e3a`.
- Solo fuentes del sistema (títulos condensados en mayúsculas, cifras monoespaciadas).

## Fondo
`repeating-conic-gradient` muy tenue (dientes de engranaje) y resplandor rojo arriba; sin imágenes.

## Interacción
1. Prueba de color: botones de opción (44 px) que pintan la mancha sobre el papel y dan veredicto (fuente AAA).
2. Comprobador de intervalo: tipo de caja + millas desde el último cambio sobre una barra 0-150.000 millas con la franja orientativa y el marcador; enlace compartible por parámetros.
3. Comparativa de costes en barras (todas con sello Estimación) y desglose desplegable de drain-and-fill vs flush.

## Requisitos
Contraste AA, foco visible, objetivos de 44 px, 360 px sin scroll horizontal, `prefers-reduced-motion`, sin librerías.

## Primer pantallazo móvil
Título, una frase y la prueba de color con la mancha ya visible.
