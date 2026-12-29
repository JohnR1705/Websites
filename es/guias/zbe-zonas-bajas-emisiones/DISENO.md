# Diseño: zonas de bajas emisiones, ZBE (guía, es)

- Concepto: el pórtico de acceso a una ZBE en la entrada de la ciudad: poste con panel de señal, cartel "ZBE" y cámara de lectura de matrículas. La consulta se presenta como el panel informativo del pórtico, que muestra qué dice la norma, no un veredicto de acceso. Distinto de: parabrisas con disco (etiqueta DGT), panel luminoso de puerto (cadenas), carril asfalto con línea amarilla (puntos carnet) y papel de póliza (seguros).
- Paleta (AA): acera gris hormigón #dde1e3 (fondo, claro, no asfalto oscuro), panel blanco #ffffff con borde #1f2933, azul urbano #0b4a86 (cabecera del panel, enlaces, foco), rojo señal #b3261e (aro del cartel ZBE y avisos, siempre con texto), verde indicador #17613a (solo "consulta tu ordenanza"/oficial), ámbar #7a4a00 sobre #fff1c2 (aviso "depende del municipio").
- Tipografías: Barlow Semi Condensed 700 (títulos y cartel, estilo rotulación de tráfico) y fuente del sistema para texto. Máx. 2.
- Fondo: baldosa de acera con juntas finas (linear-gradient en rejilla, CSS puro, 3 % de contraste) y una banda de bordillo gris arriba. Sin imágenes ni gradientes morados.
- Elemento visual: SVG ligero del pórtico (poste, cartel circular con aro rojo y "ZBE", cámara con piloto). El piloto parpadea suave al cambiar la consulta; sin movimiento con prefers-reduced-motion.
- Interacción principal (primer pantallazo, justo bajo el pórtico):
  1. Selector de etiqueta DGT en 5 botones tipo chapa: 0, ECO, C, B, sin etiqueta (aria-pressed, texto visible además del color).
  2. Selector de situación: circular por la ZBE, aparcar dentro, residente empadronado, vehículo con ITV/mantenimiento al día, visita puntual o moto/ciclomotor.
  3. Resultado en vivo en el panel del pórtico (aria-live): qué establece la normativa estatal (Ley 7/2021 y RD 1052/2022) para esa situación y qué suele dejar a cada ordenanza (horarios, excepciones, moratorias, sanciones).
- Regla de contenido: nunca afirmar qué etiquetas entran o no, porque depende de cada ordenanza. Cada resultado cierra con el sello "Consulta la ordenanza de tu municipio" y un enlace a la sede municipal y al visor oficial de la DGT; fuente y fecha de revisión visibles.
- Resto de requisitos de interacción (al menos dos): enlace compartible con parámetros (?e=&s=), desglose desplegable "qué fija el Estado / qué fija el ayuntamiento" y botón copiar resumen.
- Comparativa visual opcional: fila de 5 chapas de etiqueta con la elegida resaltada y una nota fija "el acceso lo decide la ordenanza", sin colorear entra/no entra.
- Requisitos fijos: contraste AA, foco visible (anillo azul 3 px), objetivos táctiles de 44 px mínimo, sin scroll horizontal a 360 px, prefers-reduced-motion respetado, sin librerías, HTML ligero, evento GA4 calculadora_uso.
- Primer pantallazo móvil (360 px): cabecera compacta con el pórtico (máx. 140 px de alto), los dos selectores y el panel de resultado. Sin párrafo introductorio previo.
- Debajo: guía en secciones cortas (qué es una ZBE, obligación municipal, etiquetas DGT, sanciones, cómo consultar tu ciudad), FAQ y fuentes oficiales.
