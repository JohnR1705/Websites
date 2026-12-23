# Diseño: VTV Argentina (guía, ar)

**Concepto:** la oblea de la VTV pegada en el parabrisas, vista como un calendario de doce casilleros donde se ilumina el mes que te toca según la terminación de tu patente. Distinto de la patente (papel cuadriculado ocre) y de las guías de es (azul laboratorio, salpicadero oscuro).

## Paleta (contraste AA)
- Fondo #e8edf0 con franjas diagonales de señal vial (repeating-linear-gradient suave); paneles #ffffff.
- Azul vial #123e6b (títulos, enlaces #0d4f8f). Amarillo señal #f2b705 solo como relleno del mes marcado con texto #1a1a1a.
- Verde #1b6b45 = dato oficial; rojo #a8231a = rechazado/vencida; ámbar #8a4b00 sobre #fff4dc = aviso "no verificado".

## Tipografías
Barlow Semi Condensed 700 (títulos) y texto del sistema. `display=swap`.

## Interacción
1. Primer pantallazo: "Tu VTV en 4 datos" (jurisdicción, último dígito de la patente, tipo de vehículo, mes y año de patentamiento). Resultado en vivo en `aria-live`: mes de vencimiento, cuándo toca la primera, validez según antigüedad (CABA) y tarifa.
2. Calendario de 12 meses (oblea) con el mes resaltado (CSS puro).
3. Tabla comparativa PBA/CABA y desglose en `<details>`.

## Requisitos fijos
Contraste AA, foco visible, objetivos de 44 px, 360 px sin scroll horizontal, `prefers-reduced-motion`, sin librerías. Peso < 150 KB.
