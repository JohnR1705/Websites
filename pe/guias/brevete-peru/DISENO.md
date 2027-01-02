# Diseño: guía del brevete en Perú (itinerario por trámite)

**Concepto:** el carné de conducir como "hoja de ruta" de un circuito de examen: una pista en zigzag (línea de asfalto con rayas discontinuas) con una parada por paso y un marcador de kilómetros que suma el costo. Distinto de la placa (impuesto), la papeleta (SAT) y la calcomanía (SOAT).

## Paleta y tipografías
- Asfalto `#23272e` (texto, pista), gris humo `#e9eaec` (fondo), amarillo vial `#f2b600` (rayas y paradas activas; nunca texto sobre blanco), azul señal `#0b4f8a` (botones y enlaces), verde `#14593a` (paso hecho), ámbar `#7a4f00` (avisos, con la palabra "Aviso").
- Tipografía: Barlow Condensed 600 (H1, H2, cifras; Google Fonts, `display=swap`); cuerpo en fuente del sistema.
- Fondo: gris con grano de asfalto (`radial-gradient` diminutos) y línea central discontinua amarilla (`repeating-linear-gradient`) a la izquierda de la pista. Sin imágenes.

## Interacción
1. **Selector de trámite** (pestañas accesibles: Primera licencia A-I, Revalidación, Duplicado). Cada una genera su itinerario en vivo (`aria-live="polite"`).
2. **Itinerario con checklist:** paradas (médico ECSAL, reglas 40 preguntas/35 aciertos, manejo, solicitud, pago, recojo); marcar una parada la pone en verde y actualiza la barra de avance. Estado en `localStorage`, sin datos personales.
3. **Marcador de costo** con contador animado: emisión física S/ 14,70 o electrónica S/ 6,70; examen Touring S/ 67,32 (nuevo) o S/ 25,00 (revalidación A); curso y examen médico como rango con sello "Estimación". Interruptor físico/electrónico y barras comparativas por trámite.
4. **Desglose desplegable** por parada (`<details>`: requisitos, dónde, fuente) y **enlace compartible** `?t=nuevo&f=e` (canonical a la URL limpia).
5. Tarjetas de edad (70+, vigencia) y enlaces a consulta MTC y récord, sin pedir DNI.

## Requisitos fijos
Contraste AA, foco visible (anillo azul con borde amarillo), objetivos de 44 px, 360 px sin scroll horizontal, `prefers-reduced-motion` (sin contador ni trazo animado), sin librerías, HTML < 150 KB.

## Primer pantallazo del móvil
H1, una frase, las tres pestañas y las primeras paradas del itinerario "Primera licencia" con el marcador de total ya calculado. La explicación larga va debajo.
