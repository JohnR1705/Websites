# Diseño: calculadora de papeletas de tránsito (pe, tabla del SAT)

**Concepto:** una papeleta de infracción de papel crema con borde de perforación (puntos) a la izquierda y tinta azul de bolígrafo. La ficha del código elegido es la propia papeleta; debajo, tres tramos de pago como talones. Distinto de la placa roja del impuesto vehicular de Perú y del resto de páginas.

## Paleta y tipografías
- Tinta azul `#17325f` (títulos, bordes, botones), papel `#fff6d1` (ficha), fondo azul grisáceo `#e8edf4` con renglones, sello rojo `#a1001f` (sin descuento), verde `#14593a` (descuento vigente), ámbar `#7a4f00` solo en avisos (con la palabra "Aviso").
- Tipografía: solo del sistema (cuerpo) y monoespaciada del sistema para códigos y cifras (efecto máquina de papeletas). Cero fuentes web.
- Fondo: renglones de cuaderno con `repeating-linear-gradient` y franja azul de 8 px arriba. Sin imágenes.

## Interacción
1. **Resultado en vivo** (`aria-live="polite"`): buscador de código o palabra, filtro M/G/L y lista; la ficha muestra multa en S/, % UIT, puntos, medida preventiva y sanción accesoria.
2. **Comparativa visual:** tres tramos (17 %, 33 %, 100 %) con barras proporcionales; si el código está excluido, solo el 100 % y el motivo.
3. **Mi lista:** suma varias papeletas y compara los puntos con el tope de 100 (barra que se vuelve roja).
4. **Enlace compartible** `?c=G46` (canonical a la URL limpia) y tabla completa desplegable que alimenta al propio selector.

## Requisitos fijos
Contraste AA, foco visible (anillo ámbar), objetivos de 44 px, 360 px sin scroll horizontal (tablas con scroll propio), `prefers-reduced-motion` respetado, sin librerías, HTML < 150 KB.

## Primer pantallazo del móvil
Talón, H1, dos frases, buscador y la ficha del código G46 ya calculada (S/ 440,00). La explicación larga va debajo.
