# Diseño: calculadora del precio de la tecnomecánica (co)

**Concepto:** la hoja de inspección de un CDA sobre la línea de rodillos del frenómetro: arriba la "hoja" con el rango de tarifa y su desglose, con una calcomanía circular de vigencia; debajo los controles. Fondo verde pizarra con franjas de rodillos en CSS puro. No repite el asfalto amarillo del SOAT ni el papel crema del impuesto vehicular.

## Paleta y tipografías
- Pizarra `#dde7e3` (fondo), hoja `#fbfdfb`, tinta `#0f2a2e` (títulos, bordes, texto).
- Verde aprobado `#0d6b52` (CDA, botón y calcomanía), naranja revisión `#b8410b` (ANSV, avisos), azul `#1d4f91` (RUNT). Cada segmento lleva etiqueta de texto, no solo color.
- Tipografías (Google Fonts, 2): Oswald 600 (títulos y cifras) y JetBrains Mono 500 (etiquetas y sellos); cuerpo en fuente del sistema.

## Interacción
1. **Calculadora con resultado en vivo** (aria-live): tipo de vehículo, año modelo y fecha de matrícula.
2. **Comparativa visual:** dos barras apiladas (tarifa mínima y máxima) con CDA, IVA, ANSV y RUNT.
3. **Deslizador** "dónde fija el precio tu CDA dentro del rango" (0 % mínimo, 100 % máximo).
4. **Línea de tiempo** de la primera revisión y las anuales, con la calcomanía de estado.
5. **Enlace compartible** con parámetros (`?t=&m=&f=`), con canonical a la URL limpia.

## Requisitos fijos
Contraste AA, foco visible, objetivos de 44 px, funciona a 360 px, `prefers-reduced-motion` respetado, sin librerías, HTML < 150 KB.

## Primer pantallazo del móvil
Migas, H1, dos frases y la hoja con el rango en vivo (por defecto carro particular, año modelo 2020) seguida de los controles. Sin párrafos largos antes de la calculadora.
