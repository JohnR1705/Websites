# Diseño: AdBlue (guía/artículo, es)

**Concepto:** el depósito azul de AdBlue visto como un "indicador de nivel de laboratorio": un depósito dibujado en SVG que se vacía según los km que marca el cuadro y una pista de cuenta atrás (2.400 km de aviso legal, escalón de manual, depósito vacío = inducement). Distinto de las demás guías: la varilla crema del aceite, el salpicadero oscuro de neumáticos, el cuadro de póliza, el papel cuadriculado del testigo del motor.

## Paleta (contraste AA sobre su fondo)
- Hielo #dcebf5 con trama de burbujas (radial-gradient CSS) y panel #f7fbfe: fondo, nunca blanco plano.
- Azul AdBlue #0a5cad y tinta #0a2540: títulos, depósito, enlaces (#0a4a8c).
- Rojo alarma #a8231a: depósito vacío / inducement. Verde #1b6b45: dato legal con fuente.
- Ámbar #8a4b00 sobre #fff4dc: sello "Estimación" punteado en toda cifra técnica o de mercado.

## Tipografías
Barlow Semi Condensed 700 (títulos) y JetBrains Mono 500 (sellos y cifras de la pista); texto en fuente del sistema. `display=swap`.

## Interacción
1. Cuenta atrás (primer pantallazo): campo "km que marca tu cuadro" + deslizador; el depósito se vacía y la pista marca el tramo; resultado en `aria-live` con qué exige la norma y qué dice un manual de ejemplo.
2. Selector de síntoma o testigo: orienta sin diagnosticar (qué hacer ya, qué dice la norma, cuándo ir al taller).
3. Diagrama SCR paso a paso (5 pasos en SVG con el paso resaltado; el texto de los pasos está en el HTML).
4. Calculadora de litros y coste de reponer (estimación con sello) y desglose en `<details>`.

## Requisitos fijos
Contraste AA, foco visible (outline 3 px), objetivos táctiles de 44 px, sin scroll horizontal a 360 px, `prefers-reduced-motion` desactiva transiciones, sin librerías, < 150 KB.

## Primer pantallazo del móvil
H1, dos frases de introducción y el depósito con el campo de km y el resultado. Nada de texto largo antes de la herramienta.
