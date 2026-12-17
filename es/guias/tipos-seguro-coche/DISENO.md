# Diseño: tipos de seguro de coche (guía, es)

**Concepto:** el "cuadro de condiciones" de una póliza: papel crema con tinta azul marino, casillas de verificación y un sello rojo que distingue lo que fija la ley (oficial, BOE) de lo que es costumbre comercial (depende de cada póliza). No repite el salpicadero oscuro de la guía de presión de neumáticos ni el resto de páginas.

## Paleta y tipografías
- Papel `#f6f0e2` (fondo de tarjetas) sobre fondo `#e9e1cf` con rejilla fina de papel de póliza (CSS puro, `linear-gradient`).
- Tinta marino `#1b3556` (títulos, bordes, texto de botones). Texto `#1d2430` (contraste AA sobre el papel).
- Sello rojo `#a8321c` = "Obligatorio por ley (BOE)". Ocre `#8a5a00` = "Lo habitual, depende de tu póliza". Verde `#1f6b43` = incluido.
- Tipografías (Google Fonts, 2): Bitter 700 (títulos) y IBM Plex Mono 500 (etiquetas y sellos); cuerpo en fuente del sistema.

## Interacción
1. **Asistente "qué seguro me conviene"** (arriba, en el primer pantallazo): antigüedad, valor, financiación y capacidad de asumir una reparación. Resultado en vivo (`aria-live`), con motivos y qué mirar en el condicionado. Sin precios.
2. **Comparador de riesgos:** casillas con los riesgos que te preocupan; barras que muestran cuántos suele incluir cada tipo (oficial vs. habitual con sellos distintos).
3. **Simulador de siniestro propio** dentro del ejemplo resuelto: valor, reparación y franquicia (aritmética, sin primas).
4. Tabla de coberturas con insignias "Oficial (BOE)" / "Lo habitual".

## Requisitos fijos
Contraste AA, foco visible (anillo ocre 3 px), objetivos táctiles de 44 px, 360 px sin scroll horizontal (la tabla se desplaza dentro de su contenedor), `prefers-reduced-motion` respetado (barras sin animar), sin librerías, HTML < 150 KB.

## Primer pantallazo del móvil
Kicker + H1 + dos frases de respuesta rápida y, justo debajo, el asistente con sus cuatro preguntas. La explicación larga va después.

## Regla de contenido
Terceros ampliado y todo riesgo son denominaciones comerciales no reguladas: siempre "lo habitual, depende de cada póliza, lee el condicionado". Cero primas, cero porcentajes, cero cuantías del baremo. Sanciones: solo art. 3 del RDLeg 8/2004.
