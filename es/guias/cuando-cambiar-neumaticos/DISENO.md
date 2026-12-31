# Diseño: cuándo cambiar los neumáticos (guía, es)

- Concepto: el flanco del neumático. Fondo de goma negra con anillos concéntricos muy tenues (repeating-radial-gradient, CSS puro) y los datos "grabados en relieve" sobre el flanco: el código DOT con sus cuatro cifras y la sección de un bloque de dibujo con una ranura cuya profundidad se mueve. Distinto del salpicadero oscuro con aguja (presión de neumáticos), el calibre de pastilla (pastillas), el papel kraft (discos), la carretera (puntos del carnet) y el cartel verde (dar de baja).
- Paleta (contraste AA): goma #121416 (fondo) y #1c1f22 (paneles); relieve gris #e4e6e8 (texto sobre oscuro); amarillo TWI #f2c230 (acentos, marca de 1,6 mm, foco); verde #8fd49a (en orden), ámbar #f5a742 (considerar) y rojo #ff8a75 (cambiar), siempre con texto además del color; tarjetas de lectura en papel claro #f1efe9 con tinta #181a1c.
- Tipografías: Barlow Condensed 700 (títulos y cifras DOT) y fuente del sistema para el texto; IBM Plex Mono solo en lecturas numéricas.
- Interacción principal (resultado en vivo, sin botón de enviar):
  1. Medidor de profundidad: deslizador y campo de 0 a 10 mm (coma decimal). Un bloque de dibujo en SVG muestra la ranura con su profundidad real a escala y dos marcas fijas: 1,6 mm (mínimo legal, amarillo) y 3 mm (consejo de fabricante, punteada).
  2. Lector de DOT: el usuario escribe las 4 cifras; el flanco dibujado las muestra grabadas y debajo se leen semana y año, y la edad en años.
  3. Veredicto combinado (profundidad + antigüedad) con la razón escrita, en una región aria-live.
  4. Enlace compartible con parámetros (?mm=2,4&dot=2714) y desglose desplegable de cómo se decide.
- Requisitos fijos: contraste AA, foco visible amarillo, objetivos táctiles de 44 px, funciona a 360 px sin desplazamiento horizontal, respeta prefers-reduced-motion (sin transiciones), sin librerías.
- Primer pantallazo del móvil: H1 corto, una frase de respuesta (1,6 mm legal; 3 mm y 10 años son consejo de fabricantes) y el medidor de profundidad con su ranura dibujada; el lector de DOT aparece justo debajo.
- Regla de contenido: sin multa por rueda ni pérdida de puntos ni prueba de moneda; los precios van en una tabla con sello "Estimación" y año 2026.
