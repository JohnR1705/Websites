# Diseño: guía de la revisión técnica (Chile)

**Concepto:** la calcomanía del parabrisas. Al elegir el último dígito de la patente aparece un sello circular con el mes que corresponde, sobre una tira de 12 meses con el mes marcado. Distinto del talón perforado azul del permiso de circulación (`cl/calculadora-permiso-circulacion`).

## Paleta y tipografías
- Fondo `#eef0ea` con raya discontinua de pavimento arriba (CSS `repeating-linear-gradient`, sin imágenes). Tarjetas blancas con borde `#c9cfc3`.
- Verde planta `#0b5d3b` (acciones, sello, mes marcado), asfalto `#222a31` (títulos, texto), ámbar `#7a4b00` sobre `#fff4d6` (avisos de vigencia y de "orientativo"), rojo `#a3261c` (errores).
- Solo fuente del sistema (rápido, sin Google Fonts).

## Interacción
1. Primer pantallazo: H1, una frase, campo "último dígito o patente" y diez fichas 0-9 sincronizadas (44 px).
2. Resultado en vivo (`aria-live="polite"`): sello con el mes, mes anterior permitido, tira de 12 meses (marzo y diciembre sin dígito), documentos a llevar y enlace a la reserva de hora de PRT.
3. Enlace compartible `?d=` (canonical a la URL limpia).

## Requisitos fijos
Contraste AA, foco visible, 360 px sin scroll horizontal (tablas con scroll interno), `prefers-reduced-motion` respetado, sin librerías, HTML < 150 KB.

## Qué no muestra
Monto de la multa, tarifa rebajada de reinspección ni extensión a 6 años: sin fuente oficial leída, la página lo dice.
