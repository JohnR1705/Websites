# Diseño: alternator (guía, us)

**Concepto:** el bobinado de cobre del estátor de un alternador sobre un fondo marrón-negro de carcasa, con anillos concéntricos de cobre que imitan las espiras. Un osciloscopio de bolsillo (tira de voltaje con zonas) marca dónde cae la lectura "motor apagado" y "motor en marcha". Distinto de la caja de batería (azul petróleo), el rotor con ranuras (freno), las aletas de aluminio (coolant), el hormigón (aceite) y el marco de puerta (TPMS).

## Paleta y tipografías
- Carcasa `#17100c` (fondo), tarjeta `#f6f0e6`, tinta `#1a1410`, cobre `#a8501a` (acentos, bordes y sellos), cobre claro `#e0894a` (sobre oscuro), verde ok `#1b6e3a`, ámbar `#b26a00`, rojo `#b3261e`, cian foco `#00a3b8`, azul enlace `#0a4a8a`.
- Solo fuentes del sistema (títulos en serif robusta Georgia, cifras en monoespaciada): cero peso de fuentes web.

## Fondo
`repeating-radial-gradient` de cobre tenue (espiras del estátor) y un degradado cálido arriba; sin imágenes.

## Interacción
1. Comprobador de carga: voltaje con motor apagado y en marcha (campos y deslizadores sincronizados), tira de zonas con dos marcas (OFF/RUN) y veredicto en vivo: alternador, batería, repetir o parar.
2. Comprobador de síntomas con casillas y nivel de urgencia.
3. Planificador de trayecto al taller (minutos, de día/de noche) con sello "Estimate".
4. Comprobador de presupuesto contra el rango 809-1088 USD con sello "Estimate".
5. Tablas y desplegables de FAQ.

## Requisitos
Contraste AA, foco cian de 3 px, objetivos de 44 px, 360 px sin scroll horizontal, `prefers-reduced-motion` quita transiciones, sin librerías, < 150 KB.

## Primer pantallazo móvil
Migas, H1, introducción corta y el comprobador de carga (los dos campos).

## Datos
Solo `data.json` con `verificado:true`. Rangos de voltaje con aviso de fuente de recambios (no oficial); coste y los "30 minutos" con sello "Estimate" y aviso. Sin desglose por concesionario/independiente/DIY. Rango con motor en marcha 13.0-14.5 V y umbral <13.2 V.
