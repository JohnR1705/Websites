# Diseño: guía Hoy No Circula (mx)

**Concepto:** el panel luminoso de señalización de autopista. La herramienta es una marquesina negra con texto ámbar y el veredicto en verde, rojo o ámbar, sobre fondo gris asfalto con rayado diagonal. No repite el parabrisas de verificación, el papel crema de tenencia ni el asfalto amarillo del SOAT.

- Paleta: panel `#15171c`, ámbar `#ffb81c`, verde `#6fdc9a`, rojo `#ff7466`, fondo `#d9dbd6`. Siempre con texto (Circula / No circula / Revisar), nunca solo color.
- Tipografía: fuentes del sistema (condensada para títulos), sin peticiones externas.
- Interacción: resultado en vivo (`aria-live`) y fila semanal lunes-sábado que compara los seis días con los mismos datos; botones de 44 px.
- Requisitos: contraste AA, foco visible, 360 px, `prefers-reduced-motion`, sin librerías, HTML < 150 KB.
- Primer pantallazo móvil: H1, dos líneas y el panel con las terminaciones.
