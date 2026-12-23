# Diseño: brake pads (guía, us)

**Concepto:** una pinza de freno roja esmaltada sobre un rotor oscuro con ranuras radiales. Un calibre dibuja el bloque de fricción de la pastilla sobre su placa de acero y se encoge con el valor medido, así que el desgaste se ve. Distinto de batería (caja azul), coolant (depósito translúcido), aceite, TPMS y surtidor.

## Paleta y tipografías
- Rotor `#16191d` y ranuras `#23282e` (fondo), tarjeta `#f6f4ef`, tinta `#14181c`, pinza roja `#c8102e`, fricción `#8a6a3b`, acero `#9aa3ad`, aviso ámbar `#ffe9a8`, verde ok `#1c6b3f`, azul enlace `#0a4a8a`.
- Solo fuentes del sistema (títulos en negrita condensada, cifras monoespaciadas): cero peso de fuentes web.

## Fondo
`repeating-conic-gradient` que imita las ranuras del rotor; sin imágenes.

## Interacción
1. Calibre de pastilla: mm o pulgadas (campo y deslizador sincronizados), bloque de fricción dibujado contra la placa, veredicto en vivo con los criterios de las fuentes (no un mínimo legal).
2. Estimador de millas restantes por desgaste lineal (ilustración, no predicción).
3. Comprobador de síntomas con casillas (chirrido, rechinar, vibración, pedal blando, luz, tirón) y nivel de urgencia.
4. Selector de estilo de conducción para el tipo de pastilla, tabla de tipos, tabla de coste con sello "Estimate", desplegables FAQ.

## Requisitos
Contraste AA, foco de 3 px, objetivos de 44 px, 360 px sin scroll horizontal, `prefers-reduced-motion` sin transiciones, sin librerías, < 150 KB.

## Primer pantallazo móvil
Migas, H1, introducción corta y el calibre de pastilla.

## Datos
Solo `data.json` con `verificado:true`. Precios, vida útil y umbrales de grosor llevan sello "Estimate" o se presentan como criterio de la industria; ninguna cifra legal.
