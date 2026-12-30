# Diseño: Revisión técnica vehicular en Perú (guía, Perú)

**Concepto:** la hoja de calendario de pared de un taller, con el teclado numérico de una placa. La persona toca el último dígito de su placa y la hoja marca el mes (o los dos meses) de su primera inspección; debajo, una regla de edad del vehículo muestra desde cuándo toca y con qué frecuencia. Distinto del tique teal/ámbar del SOAT, de la carpeta manila del RUNT y de los diales de neumáticos.

## Paleta
- Pizarra `#1f2d3d` (títulos, bordes, foco) sobre papel `#fbf8f1`; fondo gris cálido `#eceae3`.
- Naranja señal `#b8420f` (mes marcado, avisos), contraste AA sobre papel.
- Verde `#17613f` para "oficial" y rojo `#a3261c` para multa. Nunca solo color: cada estado lleva texto o símbolo.

## Tipografía
Fuente del sistema (rápida); cifras en `ui-monospace` para dígitos y años.

## Fondo
Franja superior de "perforaciones" de calendario hecha con `radial-gradient` y rejilla suave. Sin imágenes.

## Interacción
1. **Teclado de dígitos 0-9** (botones de 48 px, `aria-pressed`) y campo de placa opcional: se toma el último dígito. Resultado en vivo (`aria-live`) y cuadrícula de 12 meses donde el mes marcado lleva borde grueso y la etiqueta "Tu mes".
2. **Regla de edad:** año de fabricación y tipo (particular, taxi o transporte público de personas) dan la edad en 2026, si ya le corresponde la primera inspección y la frecuencia, con una línea de tiempo de 0 a 12 años.
3. **Simulador de la multa M27:** campo de UIT con coma decimal; muestra el 50 % y avisa de que solo vale con la UIT de 2026.
4. Enlace compartible con `?d=5` y `?a=2022`.

## Requisitos
Contraste AA, foco visible de 3 px, objetivos de 44 px, 360 px sin scroll horizontal, `prefers-reduced-motion`, sin librerías, HTML < 150 KB.

## Primer pantallazo móvil
H1, dos frases y el teclado de dígitos con el mes resultante.

## Datos
Solo las cifras de `data.json` (consulta 2026-12-30). Sin precio (cada CITV fija su tarifa), sin frecuencia de motos ni de carga (se remite al MTC), sin números de artículo.
