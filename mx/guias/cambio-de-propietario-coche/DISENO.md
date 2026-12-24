# Diseño: guía cambio de propietario (mx)

**Concepto:** una carpeta de archivo color kraft con pestañas, donde el trámite es una hoja de ruta con sellos de goma. No repite el papel con cuadrícula de tenencia, el panel ámbar de Hoy No Circula ni el parabrisas de verificación.

- Paleta: kraft `#d6c29b` (fondo), papel `#fbf7ec`, verde botella `#0f4f4a` (pestañas y botones activos), mostaza `#8a5a00` (sello "Orientativo"), tinta `#1f2428`.
- Tipografía: sistema; títulos en serif del sistema (Georgia). Sin peticiones externas.
- Interacción: pestañas CDMX / Edomex que cambian el contenido verificado; fecha de compra que calcula en vivo la fecha límite de Edomex (15 días); lista de comprobación con barra de avance; enlace compartible con parámetros (`?e=edomex&f=2026-03-10`).
- Requisitos: contraste AA, foco visible, botones 44 px, 360 px, `prefers-reduced-motion`, sin librerías, HTML < 150 KB.
- Primer pantallazo móvil: H1, dos líneas y el selector de estado con la fecha de compra.
