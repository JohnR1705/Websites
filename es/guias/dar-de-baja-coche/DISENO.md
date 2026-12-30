# Diseño: dar de baja un coche (guía, es)

**Concepto:** el cartel verde de bifurcación de una autopista. La pregunta "¿baja temporal o definitiva?" es un desvío: cada respuesta es una flecha blanca sobre panel verde y el resultado es la "salida" elegida. No repite el papel crema de seguros, el asfalto nocturno de la baliza ni el salpicadero de neumáticos.

## Paleta y tipografías
- Verde cartel `#0b5a3a` (paneles, botones activos, texto blanco: contraste 8:1). Blanco `#fff` (letras, flechas).
- Amarillo obras `#f2c230` (foco, aviso, franja "lo que esta guía no cubre"; solo como fondo con texto `#1d2a22`).
- Fondo gris claro `#e8ecea` con hachurado diagonal fino de arcén (`repeating-linear-gradient`, CSS puro). Texto `#1d2a22`, secundario `#46524b`. Azul de enlaces `#0f4c8a`.
- Sellos: "Oficial (BOE)" borde verde; "Consulta a la DGT / tu ayuntamiento" borde ámbar `#7a4b00` discontinuo.
- Tipografía (Google Fonts, 1): Barlow Semi Condensed 700 para H1, H2 y flechas de cartel; cuerpo en fuente del sistema.

## Interacción
1. **Asistente "¿baja temporal o definitiva?"** (primer pantallazo): 1 o 2 preguntas con botones grandes tipo señal; barra de progreso; botón Atrás; el resultado (en vivo, `aria-live`) lista qué es, pasos, documentos, IVTM y seguro, con sellos oficial/consulta. Enlace compartible con `#r=<resultado>` y botón "Copiar enlace".
2. **Calculadora de plazos de la baja temporal:** fecha de solicitud, fin al año y primer día para pedir prórroga (2 meses antes), con una línea de tiempo de 12 tramos y los dos últimos resaltados.
3. **Mapa de trimestres del IVTM:** mes de la baja y 4 casillas por trimestre natural que muestran cuáles son posteriores a la baja.
4. Desglose desplegable (`details`) de documentos por trámite; tabla comparativa temporal/definitiva con sellos.

## Requisitos fijos
Contraste AA, foco amarillo visible de 3 px, objetivos táctiles de 44 px, 360 px sin scroll horizontal (tablas en contenedor con scroll), `prefers-reduced-motion` respetado, sin librerías, HTML < 150 KB.

## Primer pantallazo del móvil
Migas, H1, dos frases de respuesta rápida y el panel verde del asistente con la primera pregunta y sus seis flechas. La explicación larga va debajo.

## Regla de contenido
Solo cifras con `verificado:true`. Sin importes de tasas (se dice que depende del trámite y que consulte la DGT), sin pasos de sede electrónica ni cita previa, sin plazos para pedir la baja definitiva, sin multas, sin precios de desguace ni gestoría. La duda del recibo del IVTM se dice con cautela.
