# Diseño: winter tires (guía, us)

**Concepto:** una señal vial de carretera nevada de noche: fondo azul-pizarra con copos CSS, panel de "señal" blanca con borde negro y una línea de temporada (barra de 12 meses) que muestra la ventana legal de clavos de cada estado. Distinto de la chapa del TPMS, el cuadro grafito y el surtidor.

## Paleta y tipografías
- Noche `#0f1b2d` (fondo), hielo `#e9f1f8` (paneles), señal amarilla `#ffd21f` (acentos), azul `#0b3d91` (enlaces), rojo `#b3261e` (no legal/Estimate), verde `#1b6e3a` (legal).
- Solo fuentes del sistema.

## Fondo
`radial-gradient` de puntos blancos (nieve) sobre degradado azul oscuro; sin imágenes.

## Interacción
1. Comprobador de clavos: estado (solo los 5 leídos) + mes y día; resultado en vivo, línea de temporada de 12 meses con marcador de hoy y fechas de montar/quitar.
2. Calculadora de coste anual del juego (valores por defecto con sello "Estimate").
3. Desplegables (FAQ).

## Requisitos
Contraste AA, foco amarillo de 3 px, objetivos de 44 px, 360 px sin scroll, `prefers-reduced-motion`, sin librerías, < 150 KB.

## Primer pantallazo móvil
Migas, H1, introducción y el comprobador (estado, mes, día).
