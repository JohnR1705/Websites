# Diseño: multas de tráfico DGT
Concepto: la señal de límite de velocidad (círculo con aro rojo) sobre un cuadro de mandos de carretera: el resultado se ve como una "denuncia" bajo la señal, y una regla de velocidad marca en qué tramo del anexo IV cae la captada.
Paleta: azul señalización #0b2a4a (fondo), blanco #f7f7f2 (tarjetas), rojo señal #c8102e (aro y multa), ámbar #ffb400 (resaltes), ocre #8a5a00 para el sello Estimación.
Tipografía: system-ui (cero peticiones externas). Cifras en tabular-nums, peso 800.
Fondo: azul con línea discontinua blanca muy tenue en CSS puro (marcas viales).
Interacción: resultado en vivo; señal que muestra el límite elegido; regla horizontal con los 5 tramos coloreados y marcador de la velocidad corregida; desglose desplegable del cálculo (margen, tramo, 50 %); enlace compartible (?l=&v=&m=); segunda herramienta de infracciones frecuentes y calculadora de plazo de pronto pago por fecha.
Requisitos: contraste AA, foco visible, 44 px, 360 px sin scroll horizontal, prefers-reduced-motion sin animación, sin librerías.
Primer pantallazo móvil: H1, selector de límite, velocidad captada, tipo de radar, y el resultado (multa, con 50 %, puntos).
Distinto de etiqueta medioambiental (parabrisas/asfalto) y de la ITV (papel cuadriculado).
