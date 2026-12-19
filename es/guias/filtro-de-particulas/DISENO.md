# Diseño: filtro de partículas (guía/artículo, es)

**Concepto:** la sección transversal del filtro: un panal cerámico (celdas hexagonales en CSS puro) que se llena de hollín. El primer pantallazo es un selector de aviso y, debajo, un medidor de saturación con las marcas que citan las fuentes. Distinto de la varilla crema (aceite), el salpicadero oscuro (neumáticos), la póliza (seguros), el papel cuadriculado (testigo del motor) y el depósito azul (AdBlue).

## Paleta (contraste AA)
- Gris hollín #e4dfd8 con trama de panal (radial-gradient) y panel #faf7f2: fondo, nunca blanco plano.
- Grafito #23201e (texto y títulos), brasa #a53a14 (alerta, regeneración), verde #1f6b43 (dato oficial leído), ámbar #8a4b00 sobre #fff4dc: sello "Estimación" punteado en toda cifra de mercado.

## Tipografías
Archivo Narrow 700 (títulos) y JetBrains Mono 500 (sellos y cifras). `display=swap`. Texto en fuente del sistema.

## Interacción
1. Selector (primer pantallazo): tipo de aviso, si el manual contempla regeneración y si ya se intentó; resultado en `aria-live`.
2. Medidor de saturación con deslizador (0-100 %), marcas de 40 % y 96 % que cita el RACE, y panal que se oscurece.
3. Comparativa de costes en barras (todas con sello Estimación) y ejemplo resuelto.
4. Desglose en `<details>` (FAQ).

## Requisitos fijos
Contraste AA, foco visible (3 px), objetivos táctiles de 44 px, sin scroll horizontal a 360 px, `prefers-reduced-motion` sin transiciones, sin librerías, < 150 KB.

## Primer pantallazo del móvil
H1, dos frases y el selector con su resultado. Nada de texto largo antes de la herramienta.
