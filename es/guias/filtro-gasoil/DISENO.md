# Diseño: filtro de gasoil
Concepto: el vaso decantador del filtro. El gasoil (ámbar) flota sobre el agua (azul) que se asienta en el fondo; la guía lo dibuja en CSS puro y deja jugar con el nivel. Distinto del pliegue verde (habitáculo), el ámbar claro del líquido de frenos y los planos azules.
Paleta: grafito #16181b (fondo del cuerpo y cabecera), amarillo etiqueta de surtidor #f2c200 (kicker, acentos y bandas), gasoil ámbar #e08a00 (barra y vaso), papel marfil #f7f4ea (tarjetas), tinta #1b1d20, azul agua #2b6cb0 (agua y enlaces).
Tipografías: sistema (system-ui) y Arial Narrow para titulares; sin fuentes web.
Fondo: grafito con rayado diagonal fino (repeating-linear-gradient 45°, CSS puro); tarjetas marfil con banda superior amarilla con muescas, como la etiqueta de un surtidor.
Interacción: (1) diagnóstico por síntomas con casillas y prioridad de actuación (Kia: tirones, pérdida de potencia, arranque difícil = cambio inmediato); (2) plazo de cambio: km al año y km desde el último cambio, con barra entre 40.000 y 60.000 km (estimación); (3) vaso decantador con deslizador de nivel de agua, solo ilustrativo; (4) comparador diésel/gasolina con pestañas; (5) coste con barras comparadas con una avería de inyección (estimación); enlace compartible con parámetros (?km=&desde=).
Sellos: "Estimación" (borde discontinuo ámbar) en todo lo no verificado; "Fabricante" (borde continuo verde) en lo de Kia/Bosch.
Requisitos: contraste AA, foco visible amarillo, objetivos de 44 px, 360 px sin scroll horizontal, prefers-reduced-motion (sin transiciones), sin librerías.
Primer pantallazo móvil: H1, frase de entrada y el diagnóstico por síntomas.
