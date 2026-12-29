# Diseño: guía del SOAT en Perú

**Concepto:** la calcomanía del parabrisas. Una tarjeta redonda-rectangular con borde grueso de "sello de vigencia" y un panel de coberturas como tira de cinta. Distinto de la placa roja del impuesto vehicular y de la papeleta crema del SAT.

## Paleta y tipografías
- Verde azulado oscuro `#0d4a4f` (títulos, barras), crema `#f6f1e4` (fondo con rayado fino), amarillo señal `#f2b600` solo en detalles y sellos, rojo `#a3261c` (lo que ocurre sin SOAT), verde `#14593a` (Oficial), ámbar `#7a4f00` en avisos.
- Solo fuentes del sistema.
- Fondo: `repeating-linear-gradient` suave y franja diagonal amarilla/oscura de 8 px arriba, en CSS.

## Interacción
1. **Coberturas en vivo** (`aria-live="polite"`): cinco barras a escala común en UIT, con soles según el valor de UIT (2026 = S/ 5.500, editable para simular otro año con sello "Simulación").
2. **Deslizador de personas afectadas** (1 a 6): la cobertura es por persona, el total se multiplica.
3. **Vigencia**: fecha de inicio -> fecha de vencimiento (1 año) y días restantes.
4. **Comparativa con SOAT / sin SOAT**: tarjetas con multa M28, puntos y retención.
5. Enlace compartible `?p=3&u=5500` (canonical a la URL limpia).

## Requisitos fijos
Contraste AA, foco visible, 44 px, 360 px sin scroll horizontal, `prefers-reduced-motion`, sin librerías, HTML < 150 KB.

## Primer pantallazo del móvil
H1, dos frases y las cinco barras de cobertura ya calculadas con el deslizador de personas.
