# Diseño: calcular-gasto-gasolina-viaje

**Concepto:** el resultado se imprime como un ticket térmico de gasolinera, con un contador de surtidor de dígitos rodantes, sobre el suelo claro de una estación de servicio. Es el opuesto de la página del ITP, que usa tema oscuro, ámbar y carretera.

## Paleta (tema claro, sin tema oscuro)
- Fondo `#e4e1d8` (hormigón cálido): rejilla de juntas con `linear-gradient` a 1 px cada 48 px, más franjas de seguridad amarillo/negro de 6 px solo como cenefa bajo la cabecera.
- Papel del ticket `#fbfaf5` con texto `#1d1f22`. Ratio de contraste mayor de 14:1.
- Verde surtidor `#0b6b3a` para botones, foco y el combustible activo. Contraste sobre papel: 6,6:1.
- Rojo señal `#b3261e` para el importe total y los avisos. Contraste: 6,4:1.
- Tinta secundaria `#555a60` para etiquetas. Contraste: 6,8:1.

## Tipografías (Google Fonts, 2)
- `Share Tech Mono` para cifras, ticket y contador. Con `font-variant-numeric: tabular-nums` los dígitos no bailan.
- `Barlow Condensed` 600/700 para H1, H2 y rótulos tipo cartel de precios.
- Cuerpo en `system-ui`. Precargar solo los pesos que se usen y usar `font-display: swap`.

## Interacción principal (resultado en vivo, sin botón "Calcular")
1. **Entradas:** km (número + deslizador 10-3000), consumo l/100 km (número + deslizador 3-20), personas (1-7), ida y vuelta (interruptor) y combustible (Gasolina 95 / Gasóleo A / 98 manual).
   - Cada tipo de combustible es una manguera/pistola con un `radio` de 44 px.
   - El precio se precarga con su fecha: 95 = 1,445 EUR/l y gasóleo A = 1,660 EUR/l, ambos del 14-12-2026, con fuente y enlace.
   - El 98 no tiene dato oficial verificado. Al elegirlo, el campo de precio queda vacío y obligatorio, con la leyenda "introduce el precio de tu gasolinera". No se estima.
   - No se precarga ningún consumo (el IDAE no da cifras verificadas). El campo empieza vacío con ejemplo en el placeholder, y mientras falte un dato el ticket muestra "-" en vez de un resultado inventado.
2. **Contador de surtidor:** panel con LCD negro sobre fondo verde apagado y tres filas: litros, EUR/l e importe. Los dígitos ruedan con transform, de 250 ms como máximo. Con `prefers-reduced-motion` el cambio es inmediato.
3. **Ticket:** debajo del contador, con borde inferior dentado (`mask` o gradiente radial) y líneas punteadas. Líneas: litros, coste del trayecto, coste por persona, coste por 100 km. El desglose "ver cálculo" es un `<details>` que enseña `km x l/100 / 100 x precio` con los números del usuario.
4. **Comparativa visual:** barra horizontal "depósito" (SVG/CSS) que enseña los litros frente a un depósito de 50 l (valor ajustable), más dos mini barras comparando gasolina 95 con gasóleo A para el mismo trayecto. Solo se calcula con los datos del usuario.
5. **Enlace compartible:** botón "Copiar enlace" que guarda `?km=&c=&p=&t=&ida=` en la URL con `history.replaceState` y la restaura al cargar.

## Primer pantallazo a 360 px
H1 de una línea, kicker con la fecha del precio, el formulario compacto (km, consumo, combustible) y el contador del surtidor ya visible. Sin párrafo introductorio encima. El ticket y las barras quedan justo debajo, y la explicación, tablas y FAQ más abajo.

## Requisitos fijos
- Contraste AA, foco visible con anillo de 3 px `#0b6b3a` más borde blanco, objetivos de 44 px, sin scroll horizontal a 360 px (`min-width:0` en grid, el ticket pasa a una columna).
- `prefers-reduced-motion` desactiva el rodado de dígitos y las transiciones. El resultado se anuncia con `aria-live="polite"` y con debounce.
- Sin librerías, CSS y JS inline, SVG propio. Peso total menor de 150 KB incluyendo fuentes.
- Los controles tienen `label` visible. Los deslizadores están ligados a sus campos numéricos.
