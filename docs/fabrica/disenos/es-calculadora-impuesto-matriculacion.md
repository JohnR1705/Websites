# Diseño: calculadora-impuesto-matriculacion

**Concepto:** una etiqueta de emisiones de CO2 (escalera de 4 peldaños, como la etiqueta energética) cuyo peldaño activo sube al mover los g/km, junto a una matrícula europea que muestra el importe. Distinto de ITP (oscuro, ámbar, carretera) y de gasolina (hormigón, ticket de surtidor).

## Paleta (tema claro único)
- Fondo `#e3ece6` (salvia): trama de semitono con `radial-gradient` de puntos de 1,5 px cada 14 px en `#c9d8cd`; sin imágenes.
- Tarjetas `#fdfefd`, texto `#14231b` (contraste mayor de 14:1). Tinta secundaria `#4a5a51` (6,5:1).
- Azul matrícula `#0a3a8c` para la banda UE, botones y foco (9:1 sobre blanco).
- Escala CO2, cada peldaño con su letra y su tramo escritos (nunca solo color): `#1f7a45` hasta 120 g, `#7a6a00` 121-159, `#b45309` 160-199, `#b3261e` desde 200 g. Texto blanco o `#14231b` según contraste AA.

## Tipografías (Google Fonts, 2)
- `Overpass Mono` 600 para importes, g/km y la matrícula (`tabular-nums`).
- `Atkinson Hyperlegible` 400/700 para todo lo demás. `font-display: swap`, solo los pesos usados.

## Interacción principal (resultado en vivo, sin botón "Calcular")
1. **Entradas:** valor del vehículo (base imponible, número), emisiones WLTP g/km (número + deslizador 0-300), comunidad (solo las 8 verificadas de `data.json`, en `select`) y, si aplica, reducción o exención con casillas que citen la norma. Nada se precarga: sin dato, el resultado muestra "-".
2. **Matrícula-resultado:** rectángulo con banda azul "E" a la izquierda y el importe en grande. Los dígitos cuentan hasta el nuevo valor en 300 ms como máximo. Debajo, el tipo aplicado (%) con la norma y el enlace al BOE.
3. **Escalera de CO2:** 4 peldaños en SVG propio; el activo se resalta y una flecha marca los g/km. Al lado, la distancia en g/km hasta el siguiente tramo, para ver cuánto sube el impuesto.
4. **Comparativa por comunidad:** barras horizontales con las 8 comunidades para el mismo vehículo, ordenadas de menor a mayor; la elegida va con borde azul. Las diferencias se calculan con los datos del usuario y los tipos del JSON.
5. **Comparativa por tramos:** mini gráfico de 4 barras con el importe del mismo valor en cada tramo, en la comunidad elegida.
6. **Enlace compartible:** "Copiar enlace" guarda `?v=&co2=&ccaa=` con `history.replaceState` y lo restaura al cargar.
7. **Desglose:** `<details>` "ver cálculo" con base x tipo = cuota, con los números del usuario.

## Primer pantallazo a 360 px
H1 de una línea, kicker con la fecha de consulta de la ley, los tres campos (valor, g/km, comunidad) y la matrícula con el importe ya visible. La escalera queda justo debajo; texto, tablas y FAQ, más abajo. Sin párrafo introductorio encima.

## Requisitos fijos
- Contraste AA, foco con anillo de 3 px `#0a3a8c` más borde blanco, objetivos táctiles de 44 px, sin scroll horizontal a 360 px (`min-width:0` en grid; las barras pasan a una columna).
- `prefers-reduced-motion` quita el conteo y las transiciones. Resultado en `aria-live="polite"` con debounce. `label` visible en todos los controles.
- Sin librerías, CSS y JS inline, SVG propio. Peso total menor de 150 KB con fuentes.
- Aviso visible: solo turismos y estas 8 comunidades; Canarias, régimen foral y el resto no se calculan.
