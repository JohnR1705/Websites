# Diseño: guía Pico y placa (co)

**Concepto:** la placa amarilla colombiana como mando. El usuario "teclea" su placa: una placa amarilla CSS con el dígito que cuenta resaltado en negro sobre amarillo, y debajo la semana con los dígitos restringidos. No repite el panel de autopista ámbar del Hoy No Circula de México, ni el ticket del SOAT ni el papel crema de impuestos.

## Paleta y tipografía
- Amarillo placa `#ffd100` (placa y acentos), negro asfalto `#14161a` (texto, bordes de placa), azul bandera `#0b3d91` (enlaces y foco), blanco hueso `#fbfaf4` (tarjetas), fondo gris cálido `#e6e4dc` con rayas de cebra muy tenues en CSS puro.
- Estados siempre con texto, nunca solo color: "Tiene restricción", "Sin restricción", "Exenta", "Revisar".
- Tipografía: fuente del sistema; títulos en condensada del sistema (sin peticiones externas).

## Interacción
1. Selector de ciudad (Bogotá, Medellín, Cali, Bucaramanga), tipo (carro/moto) y 10 botones de dígito; resultado en vivo con `aria-live`.
2. Comparativa visual: fila semanal lunes-viernes (o "días pares / impares" en Bogotá) con los dígitos de cada día y el del usuario resaltado.
3. Placa dibujada que cambia según la regla (último dígito en carros; primer dígito en motos de Medellín; último dígito numérico en motos de Bucaramanga).
4. Tabla comparativa de las cuatro ciudades y bloques desplegables por ciudad.

## Requisitos fijos
Contraste AA, foco visible, objetivos de 44 px, 360 px sin scroll horizontal, `prefers-reduced-motion`, sin librerías, HTML < 150 KB.

## Primer pantallazo del móvil
H1, una frase con el periodo de validez y la herramienta (ciudad, tipo y dígitos) con la placa y la fila semanal visibles.
