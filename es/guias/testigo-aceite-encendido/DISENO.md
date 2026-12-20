# Diseño: testigo de aceite encendido
- Concepto: el cuadro de instrumentos de noche. Fondo casi negro con rejilla de puntos y un resplandor del color del testigo elegido; la guía es un diagrama de decisión paso a paso ("¿qué color tiene tu testigo?") que va dibujando el camino recorrido.
- Paleta: asfalto #12161c (fondo), crema #f1ece0 (texto), rojo testigo #ff5a4d (peligro, no circular), ámbar #f5b335 (precaución), verde #4cc38a (normal / dato de manual).
- Tipografías: solo fuente del sistema; sellos en monospace del sistema (sin Google Fonts, para pesar poco).
- Interacción principal: diagrama de decisión con botones grandes, migas del camino, botón "Atrás" y "Empezar de nuevo", resultado con el mismo color del testigo y pasos numerados; anuncia el resultado con aria-live.
- Secundario: tabla de cifras verificadas (con sello "Manual") y bloque de estimaciones eliminado a propósito (sin costes sin fuente).
- Requisitos: contraste AA, foco visible, botones de 44 px, 360 px, prefers-reduced-motion, sin librerías.
- Primer pantallazo del móvil: H1, dos frases y la primera pregunta con sus 4 botones.
