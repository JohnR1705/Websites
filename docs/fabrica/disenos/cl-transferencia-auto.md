# Diseño: costo de transferir un auto usado (Chile, issue #171)

**Concepto:** la carpeta de trámite de color manila con pestañas de archivador. Cada cifra es una "hoja" que se archiva en la carpeta (impuesto municipal, Registro Civil, notaría por consultar) y el total es el sello de la carpeta. Distinto del talón perforado del permiso de circulación (`cl/calculadora-permiso-circulacion`), del recibo y del salpicadero de `es/`.

## Paleta y tipografías
- Fondo `#d9c9a3` (kraft) con trama de fibra en CSS (`repeating-linear-gradient` a 2 ángulos muy tenues), sin imágenes. Carpeta `#f1e3bd`; hojas `#fffdf6`.
- Azul tinta `#1b3a5c` (títulos, botones, barra del impuesto), verde oliva `#3f5a1f` (barra del Registro Civil), rojo sello `#9c2a1a` (avisos y "consultar en notaría"). Texto `#1f1a12`. Todos los pares con contraste AA (se comprueba en la construcción).
- Tipografías (Google Fonts, máx. 2): Roboto Slab 700 para pestañas y cifras (aire de archivador); Source Sans 3 para el cuerpo.

## Interacción
1. **Resultado en vivo** (`aria-live="polite"`): campos de precio de venta y tasación fiscal SII (el texto indica que se consulta en el buscador del SII, enlace oficial; vigente 2026, desde enero de 2027 usar la tasación 2027). Selector de vía: consensual ante oficial civil (anotación 39.240 + 9.610) o con contrato notarial (39.240 + notaría a consultar). Cifra grande = impuesto municipal + derechos del Registro Civil, con contador animado.
2. **Impuesto 1,5 %:** se calcula sobre el mayor valor entre precio y tasación, presentado como criterio del SII, a confirmar en el Registro Civil o la municipalidad. Se muestra qué base se usó (resaltada) y el valor de cada una. No se dice quién lo paga. No se cita Ley de Timbres, Ley 20.780 ni DL 3.475.
3. **Comparativa visual:** barra apilada horizontal (impuesto / anotación / consensual) con la proporción de cada pieza y, al lado, la pieza "Notaría: consulte en su notaría" en trazo punteado y sin cifra. Segunda mini barra: precio frente a tasación para ver cuál manda.
4. **Deslizador** de precio sincronizado con el campo (0 a 40 millones) para ver cómo crece solo el impuesto mientras los derechos fijos no cambian.
5. **Enlace compartible** (`?p=`, `?t=`, `&v=consensual|notarial`); canonical a la URL limpia.
6. **Desglose desplegable** (`details`) con cada operación y su fuente; pestaña "Pasos y documentos": la transferencia es presencial; solo la reserva de hora (con ClaveÚnica) es en línea.

## Avisos visibles junto a las cifras
Sello "Vigente desde 1-4-2026" en los derechos del Registro Civil y nota "se reajustan cada año: revise la resolución del año siguiente". Aviso de que es orientativo y no incluye arancel notarial ni otros cobros.

## Requisitos fijos
Contraste AA, foco visible (anillo azul tinta de 3 px sobre kraft), objetivos táctiles de 44 px, 360 px sin scroll horizontal, `prefers-reduced-motion` respetado (contador y barras sin animación), sin librerías, HTML < 150 KB. Español de Chile (usted, "tasación fiscal", "Registro Civil").

## Primer pantallazo del móvil
H1 corto, una frase de introducción, la pestaña de la carpeta con los dos campos (precio y tasación), el selector de vía y la cifra total en vivo con su barra apilada. El aviso de vigencia va justo debajo; el texto largo, después.

## Enlaces internos
Portada; `/cl/calculadora-permiso-circulacion/` (siguiente gasto al cambiar de dueño), `/cl/guias/revision-tecnica/` y `/cl/guias/soap/` (documentos al día antes del trámite) en la lista de documentos.
