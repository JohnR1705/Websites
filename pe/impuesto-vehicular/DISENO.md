# Diseño: calculadora del impuesto vehicular (pe, SAT Lima)

**Concepto:** una placa de rodaje peruana (fondo blanco, borde y caracteres rojos) que "lleva" el importe del impuesto, y debajo una cinta de vencimientos con las cuatro cuotas. Arriba, una franja rojo-blanco-rojo muy fina. Distinto del papel cuadriculado de Colombia, del ticket sobre asfalto del SOAT y del resto de países.

## Paleta y tipografías
- Rojo placa `#b3122b` (cifras, bordes, botón; sobre blanco da contraste AA), blanco placa `#fffdf9`, tinta `#231f20` (texto), gris cálido `#ece8e1` (fondo) y `#5a5148` (texto secundario).
- Ámbar `#8a5a00` solo para avisos (con icono de texto "Aviso", nunca solo color).
- Tipografía: Oswald 600 (H1, H2 y cifras, Google Fonts, `display=swap`); cuerpo en fuente del sistema. Una sola familia web.
- Fondo: gris cálido con puntos de carretera (radial-gradient CSS) y la franja rojo-blanco-rojo de 8 px arriba. Sin imágenes.

## Interacción
1. **Resultado en vivo** (`aria-live="polite"`): valor de adquisición, valor de tabla MEF (campo manual con enlaces a la tabla oficial y a la calculadora del SAT), año de primera inscripción en SUNARP.
2. **Comparativa visual:** dos barras (adquisición frente a tabla) con la mayor marcada como "Base"; y cinta de contado frente a 4 cuotas con las fechas SAT 2026.
3. **Desglose desplegable** paso a paso (`<details>`) y **enlace compartible** (`?a=&t=&y=`) con botón de copiar; canonical a la URL limpia.
4. Aviso visible de que las cuotas 2 a 4 van sin reajuste IPM.

## Requisitos fijos
Contraste AA, foco visible (anillo ámbar), objetivos de 44 px, 360 px sin scroll horizontal, `prefers-reduced-motion` respetado, sin librerías, HTML < 150 KB.

## Primer pantallazo del móvil
Placa-kicker, H1, dos frases y el formulario con el importe ya calculado (ejemplo precargado: adquisición 48 000, tabla 52 170, inscrito en 2025). La explicación larga va debajo.
