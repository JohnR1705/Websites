# Diseño: guía del SOAP (Chile)

**Concepto:** el certificado SOAP como un talón de póliza con dos "cintas" de cobertura. Es distinto del talón azul del permiso de circulación y del sello circular de la guía de revisión técnica.

## Paleta y tipografías
- Fondo `#f1efe8` con trama de papel de póliza (líneas finas en CSS `repeating-linear-gradient`). Tarjetas `#fffefa`, borde `#d3cdbd`.
- Azul tinta `#12385f` (títulos, barras de cobertura), coral `#b4412a` (lo que NO cubre, errores), ámbar `#7a4b00` sobre `#fff4d6` (avisos y "vigencia"), verde `#0b5d3b` (sello Oficial).
- Solo fuente del sistema (sin Google Fonts).

## Interacción
1. Primer pantallazo: H1, dos líneas de introducción y el selector "¿Cuándo contrataste tu SOAP?" (antes del 9-2-2026 / desde el 9-2-2026).
2. Resultado en vivo (`aria-live="polite"`): cuatro barras de cobertura en UF a escala común (muerte, incapacidad total, parcial, gastos médicos) con lo que cubre y lo que no.
3. Comparador de precios de referencia de la CMF: selector Automóvil / Motocicleta, barras por compañía ordenadas (mínimo, mediana y máximo marcados).
4. Enlace compartible `?c=` y `?v=` (canonical a la URL limpia).

## Requisitos fijos
Contraste AA, foco visible, objetivos de 44 px, 360 px sin scroll horizontal (tablas con scroll interno), `prefers-reduced-motion`, sin librerías, HTML < 150 KB.

## Qué no muestra
Monto de la multa, fechas exactas de vigencia de la póliza y coberturas del período 2027: sin fuente oficial leída, la página lo dice.
