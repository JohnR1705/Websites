# Diseño: calculadora de verificación vehicular CDMX (mx)

**Concepto:** el parabrisas del verificentro. El resultado es una calcomanía (engomado) circular grande, del color de la terminación de la placa, pegada sobre un cristal con reflejos diagonales. No repite el papel crema de la guía de tenencia, el asfalto amarillo del SOAT ni la hoja de inspección verde de Colombia.

## Paleta y tipografías
- Niebla `#e3e9ee` (fondo), cristal `#f7fafc` (tarjetas), tinta `#13222d` (texto y bordes).
- Engomados, siempre con su nombre escrito (nunca solo color): amarillo `#f2c200`, rosa `#e0508a`, rojo `#c0272d`, verde `#2e7d32`, azul `#1f5fbf`; el texto sobre amarillo y rosa va en tinta.
- Naranja de multa `#9a4300` (extemporánea y avisos), verde `#1d6b3a` (a tiempo).
- Tipografías: Barlow Condensed 700 (títulos y dígitos) y fuente del sistema para el cuerpo; cifras con `tabular-nums`.

## Fondo
Niebla con reflejos de cristal: dos bandas diagonales translúcidas en CSS (`linear-gradient`) y una cenefa de franjas tinta/amarillo bajo la cabecera. Sin imágenes.

## Interacción
1. **Resultado en vivo** (`aria-live="polite"`): el usuario toca la terminación de su placa (0-9, diez botones de 44 px) y elige holograma y si verifica a tiempo o fuera de periodo.
2. **Calcomanía** del engomado con el dígito y el bimestre; **línea de tiempo** de los cinco periodos del semestre con el suyo resaltado y su estado según la fecha de hoy.
3. **Comparativa de barras**: verificación (5.625 UMA + IVA) frente a verificación más multa (20 UMA), con importes "aprox.".
4. **Desglose desplegable** del cálculo (UMA, IVA, redondeo) y **enlace compartible** `?d=&h=&e=` (canonical a la URL limpia).
5. **Hoy No Circula** del holograma elegido: día de la semana y sábados.

## Requisitos fijos
Contraste AA, foco visible, objetivos de 44 px, funciona a 360 px, respeta `prefers-reduced-motion`, sin librerías, HTML < 150 KB.

## Primer pantallazo del móvil
Migas, H1, dos frases y la botonera de terminaciones con la calcomanía y el periodo ya visibles (por defecto terminación 5). Los párrafos largos van debajo de la herramienta.
