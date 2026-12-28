# Diseño: Consultar el RUNT por placa (guía, Colombia)

**Concepto:** una carpeta manila de archivo con pestañas, como el expediente que se pide en la ventanilla de un organismo de tránsito. Cada pregunta del ciudadano ("¿dónde veo mi SOAT?", "¿quién corrige este dato?") es una pestaña que abre la ficha con la consulta, lo que se necesita y quién responde. Distinto del tique navy/ámbar del SOAT, del dial de grafito de neumáticos y de las rejillas de gasolina y matriculación.

## Paleta
- Manila `#ead9ab` (carpeta, fondo de pestañas) y papel `#fffdf6` (fichas).
- Tinta azul `#17306b` (títulos, bordes, foco), contraste AA sobre papel.
- Sello rojo `#a3281b` (avisos, "Estimación" no se usa: esta guía no tiene cifras estimadas).
- Verde archivo `#1e5b45` (consulta oficial confirmada). Nunca solo color: siempre texto y símbolo.

## Tipografías
Bitter 700 (títulos, tipo máquina de oficina) y IBM Plex Mono 500 (rótulos y cifras), `display=swap`. Cuerpo: fuente del sistema.

## Fondo
Escritorio gris cálido con rejilla de papel milimetrado en CSS (`repeating-linear-gradient`) a baja opacidad. Sin imágenes ni gradientes morados.

## Interacción
1. **Pestañas "¿Qué quiero saber?"** (8 botones: SOAT, tecnomecánica, datos técnicos, limitaciones a la propiedad, licencia por cédula, multas, impuesto, carro ajeno solo con placa): la ficha dice qué consulta usar, qué datos pide, y qué entidad responde si el dato falla. Estado en la URL (`#q=soat`), enlace compartible.
2. **Contador de vigencia:** el usuario escribe la fecha de vencimiento que leyó en el RUNT y ve los días que faltan, con barra y texto (vigente, por vencer, vencida). Cálculo de fechas puro, sin cifras externas.
3. **"Mis datos no coinciden":** cuatro botones de síntoma, cada uno abre el paso a paso y a quién acudir.
4. **Lista de revisión anti-portales falsos** con casillas que suman un puntaje de prudencia (recomendaciones, rotuladas como tales).
5. Desplegables en FAQ y fuentes.

## Requisitos
Contraste AA, foco visible de 3 px, objetivos de 44 px, funciona a 360 px (pestañas con scroll interno o en dos columnas), `prefers-reduced-motion` desactiva transiciones, sin librerías, HTML < 150 KB.

## Primer pantallazo móvil
Kicker, H1, dos líneas de introducción y la fila de pestañas con la primera ficha abierta. Sin texto largo antes.

## Sin cifras estimadas
Solo hay dos importes y ambos son oficiales con URL: histórico vehicular COP 41.037 y actualización de datos COP 2.400. No se describe ninguna pantalla interna del portal que no se haya podido confirmar.
