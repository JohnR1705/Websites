# Diseño: bujías del coche (guía, es)
- Concepto: el aislante de porcelana de la bujía. Fondo crema con estrías verticales finas (repeating-linear-gradient, CSS puro) como el cuerpo cerámico; tarjetas marfil con borde superior tinta o azul chispa. Distinto del plano azul (turbo), el acero perforado (frenos) y la varilla (aceite).
- Paleta: crema #f3eee3 (fondo), tinta #1b1f2a (texto), azul chispa #1648b8 (acento y enlaces, AA), verde #17613a (correcto), rojo #a3261e (revisar), ocre #7a4a00 sobre #fff1c2 (sello "Estimación": borde discontinuo).
- Tipografías: fuente del sistema y monoespaciada para sellos; sin fuentes web.
- Interacción principal (arriba): selector de tipo (níquel, platino, iridio, gas) que dibuja el rango de km de Denso en una barra 0-120.000+ km, más calculadora de km restantes con los datos del manual escritos por la persona (sin cifras propias).
- Segunda: diagnóstico por casillas de síntomas (diésel redirige a calentadores; testigo remite a OBD y a la guía del testigo). Tercera: comparativa bujía de gasolina frente a calentador diésel en dos columnas.
- Requisitos: contraste AA, foco visible (ocre 3 px), objetivos de 44-48 px, 360 px sin scroll horizontal (tablas con scroll interno), prefers-reduced-motion, resultados en aria-live, sin librerías, HTML < 150 KB, evento GA4 calculadora_uso.
- Primer pantallazo móvil: H1, intro y el selector de tipo con la barra de intervalo.
- Contenido: sin separación de electrodos, sin pares en N·m (manda el manual), sin intervalo Toyota; precios con sello Estimación y fuentes fechadas; testigo del motor solo como orientativo.
