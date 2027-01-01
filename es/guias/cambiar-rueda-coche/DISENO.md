# Diseño: cómo cambiar una rueda del coche (guía, es)

- Concepto: la cruceta del maletero y la cinta de obra. Cabecera con franja diagonal amarillo/negro (repeating-linear-gradient, CSS puro), fondo gris hormigón con un punteado muy tenue y tarjetas blancas. Distinto de los fondos oscuros (neumáticos, baliza V16, asfalto de cadenas/puntos) y de los claros crema/kraft (aceite, discos).
- Paleta (contraste AA): hormigón #e7e9ec (fondo), blanco #fff (tarjetas), tinta #16191d, naranja seguridad #b93c0a sobre blanco (acentos, enlaces, foco) y #ff7a33 solo sobre oscuro, amarillo cinta #ffd21f con negro #111, verde #166534 (tuerca bien), rojo #a3261e (orden equivocado), ocre #7a4a00 sobre #fff1c2 (sello "Estimación" punteado).
- Tipografías: Archivo Narrow 700 (títulos) y fuente del sistema para el texto.
- Interacción principal (sin botón de enviar):
  1. "Qué llevas en el maletero": cuatro botones (rueda de repuesto, rueda de emergencia, kit antipinchazos, run-flat); cambia un panel con lo que dice la norma, el límite práctico (sello Estimación) y qué hacer.
  2. Llanta de práctica: el usuario elige 4, 5 o 6 tuercas y las pulsa; la página comprueba si siguen el orden en cruz y explica el fallo. Pista opcional, reinicio, y contador aria-live.
  3. Lista de comprobación de los 10 pasos (casillas) con progreso guardado solo en la página.
- Requisitos fijos: contraste AA, foco visible, objetivos táctiles de 44 px, 360 px sin desplazamiento horizontal, prefers-reduced-motion, sin librerías.
- Primer pantallazo del móvil: H1, una frase de respuesta (aflojar antes de levantar, gato en el punto del manual, apretar en cruz) y los cuatro botones del maletero.
- Regla de contenido: sin multa por no llevar rueda o kit (no hay fuente oficial leída) y sin par de apriete (se remite al manual); precios y velocidades con sello "Estimación".
