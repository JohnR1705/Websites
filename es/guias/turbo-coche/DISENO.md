# Diseño: turbo del coche (artículo, es)
- Concepto: el plano técnico del turbo. Fondo azul tinta con cuadrícula de plano (CSS puro) y un esquema SVG del turbo (turbina, eje, compresor) cuya rueda gira despacio; sin movimiento si el usuario pide menos animación.
- Paleta: azul plano #0c1b2e (fondo), papel #e9eef5 (texto), cian trazo #5ad1e6 (acento y enlaces), naranja escape #ff9a3c (aviso/sello Estimación punteado), verde #66d49a (dato de manual o fabricante).
- Tipografías: del sistema (sans) y monoespaciada para sellos; sin fuentes web.
- Interacción principal: diagnóstico por síntomas en 3-4 pasos (qué notas, cuándo, testigos) con resultado y lista de comprobaciones; migas y botón Atrás; evento GA4 calculadora_uso. Segundo recurso: esquema SVG del recorrido gases-aire-aceite y tabla de qué dice cada manual.
- Requisitos: contraste AA, foco visible, botones de 48 px, 360 px sin scroll horizontal, prefers-reduced-motion, resultado en aria-live, HTML < 150 KB.
- Primer pantallazo móvil: H1, dos frases y el diagnóstico ya con la primera pregunta.
