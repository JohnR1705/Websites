# Diseño: change flat tire (guía, us)

**Concepto:** el arcén de una carretera de noche: asfalto oscuro con banda de conos naranja reflectante y una señal triangular de emergencia. El "verificador de repuesto" es un cartel amarillo de límites de velocidad y distancia. Distinto de la caja de batería, el cuadro grafito, el surtidor y el papel crema de las otras guías.

## Paleta y tipografías
- Asfalto `#1b1d21` (fondo), naranja cono `#ff6a13`, amarillo señal `#ffd21f`, papel `#f4f1ea`, tinta `#14161a`, verde `#1d6b3a`, rojo `#b3261e`, azul enlace `#0a4a8a`.
- Solo fuentes del sistema (títulos condensados en mayúscula, cifras monoespaciadas).

## Fondo
Bandas diagonales naranja/negro con `repeating-linear-gradient` en la cabecera y grano fino en el fondo; sin imágenes.

## Interacción
1. Verificador de repuesto: tipo (repuesto compacto / kit de sellador / run-flat), velocidad y millas, veredicto en vivo con barra de velocidad y marca de 50 mph.
2. Lista de pasos con casillas y contador de progreso.
3. Tablas de límites y de costes (sello Estimate) y FAQ desplegable.

## Requisitos
Contraste AA, foco amarillo de 3 px, objetivos de 44 px, 360 px sin scroll horizontal, `prefers-reduced-motion` quita transiciones, sin librerías, < 150 KB.

## Primer pantallazo móvil
Migas, H1, introducción corta, aviso de seguridad y el verificador.

## Datos
Solo `data.json`. 50 mph = marcado federal (49 CFR 571.110, leído en eCFR). Distancias, kits, run-flat y precios llevan sello "Estimate". Sin par de apriete universal: remite al manual.
