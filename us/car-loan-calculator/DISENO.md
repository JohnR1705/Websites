# Diseño: calculadora de préstamo de coche (us)

**Concepto:** el cuadro de instrumentos de noche. Un panel oscuro con la cuota mensual como lectura LED en cian grande, un "cuentakilómetros" de plazo (chips 36/48/60/72/84) y un aviso ámbar de "testigo" para lo que no es dato oficial. Distinto del papel crema con rejilla del impuesto de ventas (us), del ticket de asfalto del SOAT (co) y del resto de DISENO.md del repositorio.

## Paleta y tipografías
- Fondo carbono `#0e1318` con trama de fibra de carbono en CSS puro (dos `repeating-linear-gradient` cruzados, 6 px). Paneles `#171e26`, borde `#2a3441`.
- Texto `#eaf0f6` (AA sobre paneles); secundario `#aab6c3`.
- Cian LED `#4fd8ff` (cuota, principal, foco), ámbar testigo `#ffb020` (orientativo/aviso, sello "Orientative"), rojo `#ff7a6b` (interés y errores). Cada color lleva además etiqueta de texto.
- Tipografía (Google Fonts, 1 familia): Chakra Petch 600/700 para títulos y cifras; cuerpo en fuente del sistema.

## Interacción
1. **Resultado en vivo** (`aria-live="polite"`): cuota, interés total, coste total, importe financiado, mes de liquidación.
2. **Comparativa visual:** barra apilada principal / interés; tabla de plazos 36-84 con barras de interés; curva SVG del saldo, con y sin pago extra.
3. **Deslizador** del pago extra mensual (0-1,000 USD) enlazado a su campo numérico; chips de plazo.
4. **Enlace compartible** con parámetros (canonical a la URL limpia) y botón de copiar.
5. **Tabla de amortización** desplegable (resumen anual y mes a mes).

## Requisitos fijos
Contraste AA, foco visible (anillo cian con separación), objetivos táctiles de 44 px, 360 px sin desplazamiento horizontal, `prefers-reduced-motion` respetado, sin librerías, HTML < 150 KB.

## Primer pantallazo del móvil
H1 corto, una frase de introducción y el panel de la calculadora con los campos principales (precio, entrada, APR, plazo) y la cuota en vivo justo debajo; el resto (pago extra, estado, tasas) en el mismo formulario. APR por defecto con sello ámbar "Orientative, not the rate you will get".
