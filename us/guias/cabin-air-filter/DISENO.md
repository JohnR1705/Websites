# Diseño: cabin air filter (guía, us)

**Concepto:** un filtro plisado de papel kraft dentro del conducto gris de la ventilación. Al subir el porcentaje del intervalo consumido, los pliegues se ensucian (capa gris-marrón con más opacidad), así que se ve cuándo toca. Distinto de depósito de coolant, caja de batería, hormigón de aceite, bujías y cuadro.

## Paleta y tipografías
- Conducto `#cfd4d8` y rejilla `#b7bec4` (fondo), papel kraft `#d9b98a`, suciedad `#4a3a2a`, tinta `#14202a`, acento aire `#1b7fa8`, aviso `#fff1c9`, alerta `#a8230a`.
- Solo fuentes del sistema (cero peso de fuentes web).

## Fondo
Lamas de rejilla con `repeating-linear-gradient`; sin imágenes.

## Interacción
1. Filtro en vivo: planificador de intervalo (manual elegido, millas, meses) que ensucia el filtro dibujado.
2. Comprobador de síntomas (flujo de aire, ventanas empañadas, olor).
3. Comparador de tipos (estándar, carbón, HEPA) con lo que dice cada fuente.
4. Calculadora de ahorro hacerlo uno mismo frente a taller, sello "Estimate".

## Requisitos
Contraste AA, foco visible, objetivos 44 px, 360 px sin scroll horizontal, `prefers-reduced-motion`, sin librerías, < 150 KB.

## Primer pantallazo móvil
Migas, H1, introducción corta y el planificador con el filtro dibujado.
