# Diseño: spark plugs (guía, us)

**Concepto:** el hueco de chispa de una bujía en el compartimento del motor: fondo azul-negro con rejilla fina y destello cian, tarjetas de porcelana (cerámica) marfil y detalles latón. Distinto del cuadro grafito, el surtidor, el papel crema, el marco de puerta, la caja de batería y el hormigón del garaje.

## Paleta y tipografías
- Fondo `#0e1621`, porcelana `#f4f1ea`, tinta `#141a22`, chispa cian `#4cc9ff` (acento y foco), azul enlace `#0b5d86`, latón `#b8891a` (sello Estimate), rojo `#b3261e`.
- Solo fuentes del sistema (títulos condensados en mayúscula, cifras monoespaciadas).

## Fondo
Rejilla vertical de 1 px muy suave y un resplandor radial cian arriba a la derecha, solo CSS.

## Interacción
1. Estimador de coste: cilindros (4/6/8) dibuja las bujías con chispa parpadeante, muestra el rango de taller y compara el presupuesto del usuario.
2. Medidor de intervalo: tipo de bujía + millas desde la instalación sobre una barra con el rango orientativo y marcador.
3. Tablas, lista de pasos y desplegables de FAQ.

## Requisitos
Contraste AA, foco cian de 3 px, objetivos de 44 px, 360 px sin scroll horizontal, `prefers-reduced-motion` quita parpadeo y transiciones, sin librerías, < 150 KB.

## Primer pantallazo móvil
Migas, H1, introducción y el estimador de coste.

## Datos
Intervalos (cobre, platino, iridio) y costes (4/6/8 cil.) llevan sello "Estimate" y aviso "not official data; follow your owner's manual". Verificado: NGK (sin cifra única) y Toyota (mismo tipo de bujía). Sin el $400 de KBB, sin bobinas, sin doble encendido ni glow plugs.
