# Diseño: brake fluid (guía, us)

**Concepto:** la etiqueta de un bote de líquido de frenos en el estante del taller: cartulina crema con cabecera de franjas de peligro ámbar/negro y "pestañas" de etiqueta sobre cada bloque. Un depósito dibujado con marcas MAX/MIN cambia de nivel y de color (ámbar / morado silicona) según el veredicto. Distinto de pastillas (rotor rojo), coolant (depósito turquesa) y de la guía ES (termómetro sobre crema).

## Paleta y tipografías
- Fondo `#1b1712` con resplandor ámbar y trama diagonal tenue, etiqueta `#f4efe3`, tinta `#17130d`, ámbar `#e0901a` (decorativo), ascua `#b3321a` (peligro), verde `#1b6b45` (ok), aviso `#ffe7a6`, enlace `#0a4a8a`.
- Solo fuentes del sistema (Georgia en títulos, monoespaciada en veredictos): cero peso de fuentes web.

## Fondo
`radial-gradient` + `repeating-linear-gradient` en CSS puro; sin imágenes.

## Interacción
1. Comprobador de mezcla DOT 3/4/5.1/5 con depósito que cambia de nivel y color (lógica pura, probada con node).
2. Comprobador de intervalo (años y millas, regla "lo que llegue primero"), con sello "Estimate".
3. Comprobador de síntomas con casillas y nivel de urgencia.
4. Tabla FMVSS 116 con barras a escala (seco/mojado), tabla de coste con sello "Estimate", desplegables FAQ.

## Requisitos
Contraste AA, foco visible 3 px, objetivos de 44 px, 360 px sin scroll horizontal, `prefers-reduced-motion` sin transiciones, sin librerías, < 150 KB.

## Primer pantallazo móvil
Migas, H1, introducción y el comprobador de mezcla DOT.

## Datos
Cifras legales (boiling points mínimos y colores) solo de eCFR leído; intervalos y costes llevan sello "Estimate".
