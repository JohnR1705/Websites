# Diseño: sonda-lambda-coche (guía/artículo, ES)

- **Concepto:** la pantalla de un osciloscopio. Fondo casi negro azulado con retícula de puntos verde fósforo (CSS puro) y una traza de tensión en verde que se dibuja en SVG. Distinto del analizador ámbar (catalizador), el esquema verde petróleo (EGR), el panal (filtro de partículas), el papel kraft (discos), el plano azul (turbo) y el resto de guías claras.
- **Paleta:** fondo #0c1319; tarjetas #141f28; traza y acentos "ok" verde #4df0ae; datos y subtítulos cian #5cd6ff; avisos y fallos rosa #ff8ac0; sello Estimación y foco ámbar #ffd166 (borde discontinuo). Texto #e4edf1 y gris #a9bac4 (contraste AA).
- **Tipografía:** fuentes del sistema (sin Google Fonts, para pesar poco): títulos condensados en negrita y monoespaciada para lecturas y sellos.
- **Interacción principal (primer pantallazo):** osciloscopio con cinco estados de la sonda (sana, lenta, fija baja, fija alta, plana 0,45 V), traza animada, lecturas mín/máx y explicación en vivo. Sello "Estimación" porque las tensiones son orientativas.
- **Herramientas secundarias:** comprobador de resultado de gases con los límites del Manual ITV v7.9 (lambda 1 ± 0,03; CO) y calculador de rango de coste con sello Estimación. Resultados en `aria-live`.
- **Requisitos:** contraste AA, foco visible, objetivos de 44 px, 360 px sin scroll horizontal (tablas con scroll propio), animación desactivada con `prefers-reduced-motion` y detenida fuera de pantalla, sin librerías.
- **Datos:** solo `data.json`; legales sin fuente (multas, tarifa ITV) eliminados; el "40 % de consumo" no se cifra.
