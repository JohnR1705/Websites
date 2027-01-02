# Diseño: bomba de agua del coche
Concepto: etiqueta de almacén de recambios (papel kraft, sellos de tinta) con un rodete de bomba dibujado en SVG que gira más rápido cuanto más claro es el indicio de avería.
Paleta: kraft #ece2cb (fondo), papel #fbf7ec (tarjetas), tinta verde #1c2b25 (texto/títulos), turquesa refrigerante #0e6e6e (bomba, botones), cobre #9a4513 (termostato, sellos Estimación), rojo #b4281e (alerta).
Tipografías: Georgia (títulos) y system-ui (texto); sin fuentes externas.
Fondo: papel kraft con motas (radial-gradient) y borde de etiqueta perforada en CSS; sin imágenes.
Interacción: diagnóstico por síntomas con resultado en vivo arriba (dos barras bomba vs termostato + veredicto), rodete SVG animado (se detiene con prefers-reduced-motion), comprobador de ventana de cambio por km y años (ejemplo resuelto), desglose desplegable en FAQ.
Primer pantallazo móvil: H1, aviso de seguridad breve y el diagnóstico con su resultado.
Requisitos: contraste AA, foco visible, objetivos de 44 px, 360 px, sin librerías.
