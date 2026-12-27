# Diseño: aire-acondicionado-coche (artículo, ES)

- **Concepto:** la salida de ventilación del coche. Fondo azul hielo con lamas diagonales en CSS puro (repeating-linear-gradient) y tarjetas blancas con borde superior azul (frío) o naranja quemado (calor). Distinto de los fondos oscuros (osciloscopio, analizador), el kraft, el plano azul y el resto de guías.
- **Paleta:** hielo #e8f3f7 (fondo); verde petróleo #0b4f6c (títulos, botón activo); azul frío #1479a8 (lado de baja presión); naranja calor #b53a08 (lado de alta presión, alertas); sello Estimación amarillo pálido #fff3c4 con borde discontinuo ámbar. Texto #10242e. Contraste AA.
- **Tipografía:** fuentes del sistema (sin Google Fonts); títulos condensados en negrita.
- **Interacción principal (primer pantallazo):** diagnóstico por síntoma (5 botones + casilla "el compresor arranca") con causa probable y qué hacer, en `aria-live`, con sello Estimación.
- **Secundarias:** esquema SVG clicable del circuito (compresor, condensador, deshidratador, válvula, evaporador) con lado caliente/frío; simulador de gas restante con deslizador (10 % anual, estimación); rango de precio por trabajo con sello Estimación.
- **Requisitos:** objetivos de 44 px, foco visible, 360 px sin scroll horizontal (tablas con scroll propio), `prefers-reduced-motion` respetado, sin librerías.
- **Datos:** solo `data.json`. Sin multas ni sanciones (se remite a la comunidad autónoma y al MITECO); sin ITV, sin causas de ruidos y sin año de generalización del R1234yf.
