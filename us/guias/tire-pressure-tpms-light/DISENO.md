# Diseño: tire pressure light (TPMS) (guía, us)

**Concepto:** la etiqueta "Tire and Loading Information" del pilar de la puerta: pegatina blanca con borde negro grueso sobre la chapa gris oscuro del marco de la puerta, y un panel de cuadro de instrumentos con el testigo TPMS ámbar que se enciende en vivo. Distinto del cuadro grafito/latón (es presión), del surtidor ámbar (gasolina) y del papel crema (impuestos).

## Paleta y tipografías
- Chapa `#23272e` (fondo), pegatina `#fbfbf6` y tinta `#111`, ámbar TPMS `#f2a900` (testigo, foco, acentos), azul señal `#0b3d91` (enlaces), rojo `#b3261e` (alerta/sellos), verde `#1b6e3a` (ok).
- Solo fuentes del sistema (títulos en condensada mayúscula, cifras en monoespaciada): cero peso de fuentes web.

## Fondo
Rayado vertical finísimo (`repeating-linear-gradient`) que imita la chapa; sin imágenes.

## Interacción
1. Comprobador: PSI de la etiqueta + lectura del manómetro (campo y deslizador sincronizados) + nº de neumáticos bajos; resultado en vivo con barra comparativa (lectura, 25 % por debajo, etiqueta), testigo que se enciende, ahorro DOE (0,2 %/psi) y estimación de frío con sello "Estimate".
2. Diagnóstico de tres botones (testigo fijo, parpadea y queda fijo, salta con frío y se apaga).
3. Desplegables (FAQ).

## Requisitos
Contraste AA, foco ámbar de 3 px, objetivos de 44 px, 360 px sin scroll horizontal, `prefers-reduced-motion` quita la transición, sin librerías, < 150 KB.

## Primer pantallazo móvil
Migas, H1, introducción corta y el comprobador (los dos campos).

## Datos
Solo `data.json` verificado como dato; lo no verificado (1 psi/10 °F, reinicio) lleva sello "Estimate"/"Orientative" y remite al manual.
