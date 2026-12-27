# Diseño: guía baja de placas (mx)

**Concepto:** una placa de circulación vista de cerca, sobre asfalto, con el trámite como pasos de taller y un sello rojo de "BAJA". No repite el kraft del cambio de propietario, el papel cuadriculado de tenencia, el panel ámbar de Hoy No Circula ni el parabrisas de verificación.

- Paleta: asfalto `#1d2228` (fondo), placa `#f6f3ea` (superficies), azul placa `#1c3f77` (títulos y botones activos), rojo sello `#a3201a` (alertas y sello), amarillo `#f2c230` (acento del borde de la placa).
- Tipografía: sistema; números y rótulos en monoespaciada del sistema. Sin peticiones externas.
- Fondo: asfalto con grano de puntos en CSS puro y una franja de señalización discontinua.
- Interacción: selector Estado (CDMX / Edomex) y motivo (venta, robo, pérdida total); fecha del hecho que calcula en vivo la fecha límite de Edomex (15 días) y, en CDMX, el derecho 2026 y el factor de tenencia del mes; barras de los 12 meses con el factor resaltado; enlace compartible (`?e=edomex&m=robo&f=2026-03-10`).
- Requisitos: contraste AA, foco visible, objetivos de 44 px, 360 px, `prefers-reduced-motion`, sin librerías, HTML < 150 KB.
- Primer pantallazo móvil: H1, dos líneas y la herramienta (estado, motivo, fecha) con el resultado.
