# Diseño: multas de tránsito CDMX en UMAs (mx)

**Concepto:** el letrero de nomenclatura de calle. El resultado es una placa azul con borde blanco y esquinas redondeadas (como las de las esquinas de la CDMX) que "nombra" la infracción y lleva el importe en letras blancas grandes. Debajo, una cebra de paso peatonal en CSS separa la placa del resto. No repite la boleta de papel (Colombia, España), el parabrisas (verificación) ni el asfalto del SOAT.

## Paleta y tipografías
- Concreto `#dcd8cf` (fondo), blanco hueso `#fbfaf6` (tarjetas), tinta `#16202b` (texto).
- Azul letrero `#0b3d7a` (placa y botones activos), blanco sobre azul 10:1.
- Rojo señal `#a3201a` (alcohol/arresto, avisos), amarillo precaución `#f2c200` (puntos y descuento; texto siempre en tinta), verde `#1d6b3a` (importe con descuento).
- Tipografías: Barlow Condensed 700 (placa y cifras) y fuente del sistema para el cuerpo; cifras con `tabular-nums`.

## Fondo
Concreto con grano fino (`radial-gradient` de puntos) y una franja de cebra (`repeating-linear-gradient` blanco/tinta) bajo la cabecera. Sin imágenes.

## Interacción
1. **Resultado en vivo** (`aria-live="polite"`): lista de infracciones, nivel (mínimo / medio / máximo) con botones segmentados de 44 px, casilla "pago en 30 días" y valor de la UMA editable (por defecto 117,31).
2. **Placa** con el importe en MXN, UMAs y fundamento (artículo); si es alcohol, la placa pasa a rojo y muestra arresto, no importe.
3. **Comparativa de barras** de los tres niveles de esa infracción, con y sin descuento.
4. **Puntos**: regla de 12 puntos como medidor de 12 casillas con los puntos de la infracción iluminados.
5. **Desglose desplegable** (UMAs × UMA, redondeo, descuento) y **enlace compartible** `?i=&n=&p=&u=` (canonical a la URL limpia).

## Requisitos fijos
Contraste AA, foco visible, objetivos de 44 px, funciona a 360 px, respeta `prefers-reduced-motion`, sin librerías, HTML < 150 KB.

## Primer pantallazo del móvil
Migas, H1, una frase, el selector de infracción, el nivel y la placa con el importe ya calculado (por defecto, la primera infracción de la lista, nivel mínimo). El texto largo va debajo.
