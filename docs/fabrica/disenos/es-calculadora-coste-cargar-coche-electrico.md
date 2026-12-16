# Diseño: calculadora-coste-cargar-coche-electrico

**Concepto:** la pantalla de un cargador de pared (wallbox) en un garaje: un panel oscuro con una batería de 20 segmentos que se llenan entre el % actual y el % objetivo, y lecturas de kWh y euros en vivo. Distinto de ITP (oscuro/ámbar/carretera), gasolina (hormigón, ticket de surtidor) y matriculación (salvia, etiqueta y matrícula): aquí la página es clara y azulada, y solo el panel del cargador es oscuro.

## Paleta (página clara; panel del cargador oscuro)
- Fondo `#e8eff5` con rayas diagonales finas `repeating-linear-gradient(135deg,#dbe6ef 0 1px,transparent 1px 16px)`, como un cable en diagonal; sin imágenes.
- Tarjetas `#ffffff`, texto `#14212e` (más de 15:1). Tinta secundaria `#4b5a69` (6,6:1).
- Azul corriente `#0b57d0` para botones, enlaces y foco (6,4:1 sobre blanco).
- Panel del cargador `#0d2236` con lecturas `#e8f4ff` y segmentos de carga `#3ddc84` (la parte ya llena, `#5b7a99`). Contraste de las lecturas sobre el panel mayor de 13:1.
- Verde ahorro `#0a7a3e` (5,6:1) y rojo-naranja térmico `#b4351a` (6,1:1) solo para la comparación con gasolina/diésel.

## Tipografía (1 familia web)
- `Rajdhani` 600/700 (Google Fonts, `display=swap`) para H1, H2 y cifras; con `font-variant-numeric: tabular-nums`. Cuerpo en `system-ui`.

## Interacción principal (resultado en vivo, sin botón)
1. **Entradas:** batería útil (kWh), % actual y % objetivo (dos deslizadores ligados a números), consumo del coche (kWh/100 km), tarifa en cinco fichas (PVPC media 24 h, PVPC 00-08 h, PVPC 18-22 h, tarifa fija, punto público), precio del kWh, pérdidas de carga y impuestos opcionales. Comparación opcional con gasolina 95 o gasóleo A.
   - PVPC precarga su precio con fecha y fuente; tarifa fija y punto público quedan vacíos y obligatorios, con la leyenda "lo fija tu contrato / el operador". Nunca hay cifra por defecto de batería, consumo, tarifa fija ni punto público: mientras falte un dato, la lectura muestra "-" y un mensaje.
2. **Panel del cargador:** batería de 20 segmentos (relleno animado de 250 ms como máximo) y tres lecturas: kWh a la batería, kWh de la red y coste de la carga. Con `prefers-reduced-motion` el cambio es inmediato.
3. **Comparativa de tarifas:** tabla con la misma carga a cada precio (PVPC en 3 tramos, tu tarifa fija y tu punto público si los has escrito), coste de la carga y por 100 km; la ficha elegida queda resaltada.
4. **Comparativa con combustible:** dos barras horizontales (eléctrico frente a gasolina/diésel por 100 km), ahorro por 100 km, ahorro anual si se indican km al año y precio del kWh de equilibrio.
5. **Enlace compartible:** "Copiar enlace con mis datos" guarda los valores en la URL con `history.replaceState` y los restaura al cargar.

## Primer pantallazo a 360 px
H1 de una línea, kicker con el periodo del PVPC, el formulario compacto (batería, % actual y objetivo, consumo, tarifa) y, debajo, el panel del cargador con la batería segmentada. Sin introducción encima; la explicación va después.

## Requisitos fijos
- Contraste AA, foco visible (anillo de 3 px azul con borde blanco), objetivos de 44 px, sin scroll horizontal a 360 px (`min-width:0` en las rejillas; la tabla se desplaza dentro de su contenedor).
- Resultado en `aria-live="polite"` con debounce; errores junto al campo.
- Sin librerías; CSS y JS en línea; peso menor de 150 KB.
