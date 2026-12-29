# Diseño: baliza V16 conectada (guía, es)
- Concepto: la propia baliza, un faro ámbar que destella sobre asfalto nocturno con marcas viales; el comprobador es una "lista de chequeo" con luz de estado (verde, ámbar, rojo) que se enciende según las respuestas.
- Paleta: asfalto #101820 (fondo), papel #f6f4ee (tarjetas), ámbar baliza #ffb000 (acentos y destello), verde #14602f / rojo #a8200f (estados, siempre con texto), azul enlace #0b4a8f.
- Tipografías: Barlow Condensed 700 (títulos) y fuente del sistema.
- Fondo: franjas de línea discontinua de carretera con repeating-linear-gradient; el destello del hero se desactiva con prefers-reduced-motion.
- Interacción 1 (arriba): comprobador de 4 preguntas (modelo en lista DGT, marcas en la tulipa, fecha de caducidad de servicio, funciona sin app) con resultado en vivo.
- Interacción 2: calculadora de conectividad (fecha de compra + 12 años = mínimo garantizado; posiciones enviadas en 30 minutos).
- Interacción 3: pasos de "qué hacer si te quedas parado" desplegables.
- Requisitos: contraste AA, foco visible, 44 px táctiles, 360 px sin scroll horizontal, sin librerías, HTML < 150 KB.
- Primer pantallazo del móvil: H1, intro de 3 frases y las preguntas del comprobador.
