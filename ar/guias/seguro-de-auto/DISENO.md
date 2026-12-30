# Diseño: Seguro de auto en Argentina (artículo, ar)

**Concepto:** el certificado de cobertura que llevás en la guantera, con su sello y su cuadrícula de coberturas. La página es un tablero donde marcás una situación (me chocan, me roban, granizo...) y ves qué cobertura responde. Distinto de la patente (papel cuadriculado ocre), la VTV (azul con franjas de señal) y las multas (asfalto oscuro).

## Paleta (contraste AA)
- Fondo crema #f6f1e4 con trama de líneas finas tipo papel de seguridad de póliza (repeating-linear-gradient); paneles #fffdf7.
- Verde botella #0f4a3c (títulos, cabeceras, botón; texto sobre él #fff). Enlaces #0b5f8a.
- Bordó #8c1d2f = no cubre / alerta. Ámbar #7a4a00 sobre #fff1d1 = "depende de la póliza" y aviso de no verificado. Verde #1b6b45 sobre #e4f3ea = cubre / dato oficial.

## Tipografías
Fraunces 700 (títulos, serif de documento) y fuente del sistema para el cuerpo. `display=swap`.

## Interacción (arriba, en el primer pantallazo del móvil)
1. **Comparador de coberturas:** selector de situación (chips de 44 px) y cuatro columnas (Responsabilidad civil, Terceros, Terceros completo, Todo riesgo) con sello Cubre / No cubre / Depende de la póliza. En móvil las columnas pasan a tarjetas apiladas. Enlace compartible con `?situacion=`.
2. **Plazo de denuncia de 72 h:** ingresás fecha y hora del choque y calcula el límite con el desglose en `<details>`.
3. **Lista tras un choque:** casillas marcables con barra de progreso (CSS puro).
- "Terceros completo" se muestra siempre como categoría comercial variable. Sin precios ni multas ni sumas aseguradas.

## Requisitos fijos
Contraste AA, foco visible, objetivos de 44 px, 360 px sin scroll horizontal, `prefers-reduced-motion`, sin librerías, peso < 150 KB.
