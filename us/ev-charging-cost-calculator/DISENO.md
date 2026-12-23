# Diseño: calculadora de coste de carga de coche eléctrico (us)

**Concepto:** la pantalla de un cargador de coche eléctrico. Fondo azul petróleo oscuro con rejilla fina verde lima (como el esquema de una red eléctrica), tarjetas claras para leer cómodo y un visor negro con cifras lima y una fila de 10 celdas que recuerda el indicador de carga. Distinto del surtidor ámbar (gas-cost), del cuadro de instrumentos (car-loan) y del papel crema (sales-tax).

## Paleta y tipografías
- Fondo `#0d2128` con rejilla CSS pura (dos `linear-gradient` de 1 px sobre 28 px); tarjetas `#f3f8f6`, tinta `#14242b` (AA 14:1); visor `#0a171c` con cifras lima `#b8f23c` (AA 14:1) y ámbar `#ffd166` para gasolina.
- Barras: casa verde `#0b7a68`, Level 2 turquesa, DC fast naranja oscuro, tu mezcla violeta, gasolina gris pizarra. Rojo `#b3261e` solo para el sello "Estimate" y errores. Cada color va con etiqueta de texto.
- Tipografía: solo fuentes del sistema (system-ui y monoespaciada del sistema) para cero peso y cero CLS.

## Interacción
1. **Resultado en vivo** (`aria-live="polite"`) en el visor fijo: coste mensual del eléctrico (tu mezcla), coste mensual de gasolina y ahorro anual.
2. **Comparativa visual:** barras mensuales casa / Level 2 / DC fast / tu mezcla / gasolina, y tabla con carga completa, 100 mi, mes, año y ahorro.
3. **Deslizador** de millas al mes enlazado a su campo; conversión bidireccional kWh/100 mi y MPGe.
4. **Tabla por estado** (50 + DC) que se recalcula en vivo con el consumo, la batería y las millas introducidos.
5. **Enlace compartible** con parámetros (canonical a la URL limpia).
6. Línea de punto de equilibrio (centavos/kWh a los que eléctrico y gasolina empatan).

## Sellos y avisos
- Datos EIA (electricidad por estado, mes octubre 2026; gasolina semana 2026-12-21) con fecha visible y editables. Sello rojo "Estimate" en kWh/100 mi por perfil, batería, precios de carga pública y reparto de carga: no hay fuente oficial leída (FuelEconomy.gov caído; AFDC no publica precios de carga pública).

## Requisitos fijos
Contraste AA, foco visible (anillo naranja con separación), objetivos táctiles de 44 px, 360 px sin desplazamiento horizontal (las tablas hacen scroll interno), `prefers-reduced-motion` respetado (sin animaciones), sin librerías, HTML < 150 KB.

## Primer pantallazo del móvil
H1, una frase de introducción y la calculadora: estado y precio, consumo del coche y millas; el visor lima queda pegado abajo (sticky). Texto, tablas, fórmula, FAQ y fuentes van debajo.
