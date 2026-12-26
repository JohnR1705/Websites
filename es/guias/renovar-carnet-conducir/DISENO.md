# Diseño: renovar el carnet de conducir (guía, es)
- Concepto: el propio permiso de conducir. Fondo azul petróleo muy claro con guilloché (círculos concéntricos finos en CSS puro, como los fondos de seguridad de un documento) y tarjeta principal con la esquina doblada, como una cartulina. Distinto del crema estriado (bujías), el plano azul (turbo) y el acero (frenos).
- Paleta: fondo #e6eef0, tinta #14232b, petróleo #0f4c5c (acento y borde), enlace #0b5cad, verde #17613a (en plazo/exento), rojo #a3261e (caducado), ocre #7a4a00 sobre #fff1c2 (aviso de confirmar importes).
- Tipografías: fuente del sistema; monoespaciada del sistema para sellos. Sin fuentes web.
- Interacción principal (arriba): formulario (clase, edad, fecha de caducidad, vigencia médica) con tres resultados en vivo: estado del plazo con línea del tiempo de la ventana de 3 meses y marcador de hoy, vigencia normal y tasa. Funciones puras probadas con node.
- Requisitos: contraste AA, foco visible, objetivos de 48 px, 360 px sin scroll horizontal (tablas con scroll interno), prefers-reduced-motion, resultados en aria-live, sin librerías, HTML < 150 KB, evento GA4 calculadora_uso.
- Primer pantallazo móvil: H1, intro y el comprobador.
- Contenido: solo cifras verificadas de data.json; sin multa por carnet caducado; sin precio del reconocimiento médico; aviso visible de que la tasa viene del BOE consolidado (2018) y hay que confirmarla en la DGT.
