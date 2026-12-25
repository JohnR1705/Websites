# Diseño: válvula EGR (artículo, es)

**Concepto:** el esquema de circuito de gases, como el de un manual de taller: admisión (verde petróleo) arriba, escape (naranja) abajo y, entre ambos, la válvula EGR dibujada en SVG con la compuerta que se abre o se cierra. Distinto de los demás: no es panal, ni plano azul, ni papel kraft, ni cuadro de instrumentos.

## Paleta (contraste AA)
- Verde humo #dde6e1 con rejilla fina de tubos (CSS puro) y panel #f7faf8: fondo, nunca blanco plano.
- Tinta #12302b (texto y títulos), petróleo #0b6b63 (admisión, aire limpio), naranja óxido #b3410a (gases calientes y alertas).
- Sello "Estimación" ámbar #7a4300 sobre #fff4dc, punteado; sello "Oficial" verde #1f6b43 sobre #eaf6ee.

## Tipografías
Archivo Narrow 700 (títulos) y JetBrains Mono 500 (sellos y cifras), `display=swap`; texto en fuente del sistema.

## Interacción
1. Primer pantallazo: casillas de síntomas + color del testigo; resultado en vivo (`aria-live`) que nunca da por segura la EGR y remite al diagnóstico de taller.
2. Esquema SVG con tres botones (funciona, atascada abierta, atascada cerrada): la compuerta cambia y el texto explica los efectos según RACE.
3. Comparativa de costes en barras de rango, todas con sello Estimación, con selector de intervención.
4. Desglose en `<details>` (preguntas frecuentes).

## Requisitos fijos
Contraste AA, foco visible 3 px, objetivos táctiles de 44 px, sin scroll horizontal a 360 px, `prefers-reduced-motion` sin transiciones, sin librerías, < 150 KB.
