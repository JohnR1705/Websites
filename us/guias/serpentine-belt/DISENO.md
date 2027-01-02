# Diseño: serpentine belt (guía, us)

**Concepto:** la calcomanía de "belt routing" pegada bajo el capó, con una correa de goma nervada que serpentea entre poleas. Un diagrama SVG ilustrativo (genérico, no de un motor concreto, con rótulo visible "Illustrative, not your engine") se activa por polea y, al elegir un síntoma, resalta qué accesorio mueve la correa. Distinto de batería (caja azul), alternador (cobre), coolant (depósito), aceite (hormigón), TPMS (chapa), bujías (rejilla azul), transmisión (acero) y del resto de la serie.

## Paleta y tipografías
- Goma `#141612` (fondo), nervio `#1f231c`, tarjeta/calcomanía `#eceee8`, tinta `#12150f`, verde lima señal `#9be15d` (acento y correa activa sobre oscuro), verde ok `#1b6e3a`, ámbar `#b26a00`, rojo `#b3261e`, foco cian `#00a3b8`, enlace `#0a4a8a`.
- Solo fuentes del sistema: sans condensada de rótulo para títulos, monoespaciada para cifras y etiquetas de polea. Cero fuentes web.

## Fondo
`repeating-linear-gradient` diagonal fino que imita los nervios en V de la correa, más una viñeta suave arriba; sin imágenes.

## Interacción
1. Diagrama de recorrido: SVG inline con 5 poleas genéricas (cigüeñal, alternador, A/C, dirección asistida, tensor) y la correa como trazo. Tocar una polea o elegir un síntoma la resalta y muestra qué mueve y qué falla si la correa patina. Teclado: cada polea es un botón de 44 px. Con reduced-motion el trazo no se anima.
2. Diagnóstico de síntomas: casillas (chirrido, alternador/batería intermitente, testigo, dirección pesada, A/C flojo, sobrecalentamiento) con veredicto en vivo (inspeccionar, cambiar pronto, parar) y, si la bomba de agua va por correa, aviso de parar.
3. Comparativa visual de intervalos de fabricantes (Ford, Toyota, Honda, Gates, Dayco) como barras en millas, cada una con su año modelo y fuente; no se mezclan en una cifra única.
4. Deslizador de desgaste de nervios (0-10 %) con umbrales 5 % y 10 % y la correa dibujada más lisa.
5. Enlace compartible con los síntomas elegidos (`?s=chirrido,ac`) y desplegables de FAQ/pasos de inspección.

## Requisitos
Contraste AA, foco cian de 3 px, objetivos de 44 px, 360 px sin scroll horizontal, `prefers-reduced-motion` quita transiciones, sin librerías, < 150 KB. El SVG lleva `role="img"`, título y descripción, y la información no depende solo del color.

## Primer pantallazo móvil
Migas, H1, una línea de introducción y el diagnóstico de síntomas con el diagrama debajo; el veredicto visible sin desplazarse mucho.

## Datos
Solo `data.json` con `verificado:true`. Intervalos y umbrales con año modelo y fuente. Vida útil EPDM (50,000-60,000 mi) y coste de sustitución (154-212 USD) con sello "Estimate" y aviso de que no son oficiales. Incluir "no uses belt dressing". Los veredictos son orientativos: sin consejos que inciten a seguir conduciendo con la correa rota.
