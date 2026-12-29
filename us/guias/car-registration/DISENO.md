# Diseño: car registration (guía, us)

**Concepto:** la ventanilla del DMV: ticket de turno numerado y placa de matrícula. Cada bloque es un "ticket" con borde troquelado; el estimador de tasas es una placa amarilla con la cifra grande. Distinto de las guías existentes (hormigón, cuadro, surtidor, papel crema, marco de puerta, caja de batería).

## Paleta y tipografías
- Azul DMV profundo `#10263a` (fondo), papel `#f6f3ea` (tarjetas), tinta `#14181c`, amarillo placa `#f2c230` (acento y foco), azul enlace `#0b4f9c`, rojo sello `#a62a1e`, verde ok `#1c6b3a`.
- Solo fuentes del sistema (títulos condensados en mayúscula, cifras monoespaciadas): cero peso de fuentes web.

## Fondo
Cuadrícula de líneas finas en CSS puro (papel milimetrado de formulario) sobre el azul; sin imágenes.

## Interacción
1. Lista de documentos con casillas y barra de progreso ("listo para ir al DMV").
2. Estimador de tasas por estado (California, Texas, Florida) con resultado en vivo y desglose; Nueva York en tabla.
3. Selector de estado con ficha de pasos, plazos y renovación.
4. Tablas y desplegables de FAQ.

## Requisitos
Contraste AA, foco amarillo de 3 px, objetivos de 44 px, 360 px sin scroll horizontal, `prefers-reduced-motion` sin transiciones, sin librerías, < 150 KB.

## Primer pantallazo móvil
Migas, H1, introducción breve y la lista de documentos con la barra de progreso.

## Datos
Solo `data.json` con `verificado:true`; sin cifras de los otros 46 estados (enlace al directorio de USAGov). Sin importes de condado de California ni recargos de renovación tardía de California (no leídos).
