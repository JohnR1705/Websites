# Diseño: calculadora del permiso de circulación (Chile)

**Concepto:** el talón del permiso municipal: papel térmico claro con borde perforado, sello rojo "PAGO" y una "escalera de tramos" en azul patente. Distinto de los conceptos ya usados en `es/` (verde de recibo con puntos, cuadro de condiciones de póliza, salpicadero de neumáticos).

## Paleta y tipografías
- Fondo `#e8ecf3` con motivo de franjas diagonales finas (CSS `repeating-linear-gradient`, sin imágenes). Tarjetas `#fffefb` (papel) con borde punteado superior e inferior (perforación).
- Azul patente `#0b3a82` (títulos, botones, barras), rojo sello `#b3261e` (mínimo aplicado, aviso), ocre `#7a5200` (cifras que dependen de otra fuente). Texto `#16202e`. Contraste AA en todos los pares.
- Tipografías (Google Fonts, 1 familia + sistema): Barlow Condensed 700 para títulos y cifras (aire de patente); cuerpo en fuente del sistema.

## Interacción
1. **Resultado en vivo** (`aria-live="polite"`): selector Permiso 2026 / Permiso 2027 (por defecto 2027: es el que se paga hasta el 31-mar-2027; cambia UTM 69.751/73.239 y rebaja 25 %/50 %), tasación en pesos, casilla de eléctrico/híbrido enchufable de año 2021 o posterior y UTM editable. Si un eléctrico cae en el mínimo no hay cifra: aviso y remisión al SII. Cifra grande del permiso, en dos cuotas.
2. **Escalera de tramos:** cinco barras horizontales (1 %, 2 %, 3 %, 4 %, 4,5 %); la tasación "sube" por ellas y cada barra muestra cuántas UTM caen en el tramo y cuánto impuesto aporta.
3. **Desglose desplegable** con la tabla tramo a tramo (progresivo y acumulativo) y aviso rojo cuando se aplica el mínimo de 0,5 UTM.
4. **Enlace compartible** con parámetros (`?y=`, `?t=`, `&e=1`, `&u=`); canonical a la URL limpia.
5. Deslizador de tasación (0 a 40 millones) sincronizado con el campo, para ver cómo cambia la escalera.

## Requisitos fijos
Contraste AA, foco visible (anillo azul de 3 px), objetivos táctiles de 44 px, 360 px sin scroll horizontal (tabla con scroll interno), `prefers-reduced-motion` respetado (barras sin transición), sin librerías, HTML < 150 KB.

## Primer pantallazo del móvil
Kicker corto, H1, aviso de vigencia (visible también en móvil), una frase de introducción, el campo de tasación con el deslizador, el interruptor de eléctrico y la cifra del permiso. El aviso de que es orientativo va justo debajo; el texto largo, después.

## Qué no muestra
Nada de SOAP, derecho de aseo, revisión técnica, multas ni intereses: no hay cifra verificada y la página lo dice.
