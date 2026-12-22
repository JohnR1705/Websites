# Diseño: amortiguadores del coche (guía, es)
- Concepto: el carril de pruebas de suspensión. Fondo gris asfalto #1b1d22 con marcas verticales de calzada en amarillo señal muy tenues (CSS puro) y un esquema SVG de coche que pasa un badén.
- Paleta: asfalto #1b1d22 (fondo), panel #25282f, texto #f1f1ec, amarillo señal #ffc928 (acento, enlaces, botón), naranja #ff9a3c (sello punteado Estimación y avisos), verde #6fd8a0 (sello Dato verificado).
- Tipografías: del sistema (sans) y monoespaciada para sellos; sin fuentes web.
- Interacción principal: lista de 8 síntomas marcables con resultado en vivo (aria-live: sin síntomas, 1-2, 3 o más) y evento GA4 calculadora_uso. Segundo recurso: deslizador de estado (sano / cansado / muy gastado) que cambia la amplitud y duración del rebote del coche al pasar el badén; es una ilustración sin cifras. Tablas de síntomas, ITV, kilómetros y precios, con sellos Dato / Estimación.
- Requisitos: contraste AA, foco visible, controles de 44-48 px, 360 px sin scroll horizontal, prefers-reduced-motion (sin animación), HTML < 150 KB.
- Primer pantallazo móvil: H1, introducción corta y la lista de síntomas.
