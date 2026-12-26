# Diseño: catalizador del coche (artículo, es)

**Concepto:** la pantalla de un analizador de gases de ITV: carcasa de grafito con lecturas en ámbar tipo LCD (CO %, lambda) y, debajo, el papel gris del informe. No es panal, ni plano de circuito, ni papel kraft. La pieza central es un simulador de la prueba de gases en gasolina con los límites del Manual ITV v7.9.

## Paleta (contraste AA)
- Grafito #1c2124 (carcasa, cabeceras) con rejilla de puntos CSS; papel gris cálido #eceae4 y tarjetas #fbfaf7.
- Ámbar LCD #ffb62e sobre grafito (lecturas); cobre #8a4b1c (acentos, enlaces visitados no).
- Rojo ITV #b3261e (rechazo), verde #1d6b3e (dentro de límite). Sello "Estimación" ámbar #7a4300 sobre #fff4dc, punteado; sello "Oficial" verde.

## Tipografías
Barlow Condensed 700 (títulos) y monoespaciada del sistema para lecturas; texto en fuente del sistema, `display=swap`.

## Interacción
1. Primer pantallazo: analizador (CO ralentí, CO ralentí acelerado, lambda, fecha de matriculación) con veredicto en vivo (`aria-live`) y barras de medidor contra el límite.
2. Diagrama SVG entrada, catalizador y salida con botones frío o caliente.
3. Diagnóstico por síntomas (casillas) que nunca da por segura la avería.
4. Comparativa de costes en barras de rango (sello Estimación) y cálculo pieza más mano de obra.
5. Preguntas frecuentes en `<details>`.

## Requisitos fijos
Contraste AA, foco visible 3 px, objetivos táctiles 44 px, sin scroll horizontal a 360 px, `prefers-reduced-motion` sin transiciones, sin librerías, < 150 KB.
