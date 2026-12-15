/**
 * Textos que deben coincidir en el HTML visible y en los datos estructurados.
 * El dominio canónico se sustituye aquí y se vuelca con scripts/sincronizar-html.mjs.
 */

export const DOMINIO = "https://costetaller.com";

export const TITULO = "Coste de mantenimiento del coche | Calculadora CifraTaller";

export const DESCRIPCION = "Estima el coste de mantenimiento de tu coche: rango mínimo, medio y máximo con piezas y mano de obra, según marca, modelo, año y servicio. Cifras orientativas.";

export const H1 = "Calculadora de coste de mantenimiento del coche";

export const HOWTO_NOMBRE = "Cómo estimar el coste de mantenimiento de un coche";

export const DISCLAIMER = "Aviso: estas cifras son estimaciones orientativas calculadas con un catálogo de precios de ejemplo. No son un presupuesto de taller, ni una oferta, ni una tarifa oficial. El coste real depende del estado del vehículo, del recambio, de la zona y de los impuestos.";

export const PASOS = [
  {
    nombre: "Elige el vehículo",
    texto: "Elige la marca, el modelo y el año. El modelo depende de la marca. El catálogo asigna a cada modelo un segmento: económico, medio, premium o SUV/pickup.",
  },
  {
    nombre: "Elige el servicio",
    texto: "Elige el servicio. El listado cubre cambio de aceite, frenos y pastillas, neumáticos, batería, filtros, alineación y balanceo, correa de distribución, revisión general previa a la ITV, líquido refrigerante, bujías, amortiguadores y embrague.",
  },
  {
    nombre: "Elige la moneda",
    texto: "Elige la moneda. El euro es la base del catálogo. Dólar y pesos usan un tipo de cambio de ejemplo, no una cotización en tiempo real.",
  },
  {
    nombre: "Lee el rango y el desglose",
    texto: "Pulsa Calcular estimación. Verás el mínimo, la media y el máximo, con piezas y mano de obra por separado. La cifra es orientativa: no es un presupuesto de taller.",
  },
];

export const FAQ = [
  {
    pregunta: "¿Las cifras son un presupuesto de taller?",
    respuesta: "No. Son un rango orientativo calculado con un catálogo de precios de ejemplo. Un taller puede cobrar más o menos según el estado del coche, la marca del recambio, la zona y el tiempo real de trabajo. Usa el resultado para comparar órdenes de magnitud, no como una oferta.",
  },
  {
    pregunta: "¿Los importes incluyen IVA?",
    respuesta: "Los precios base están en euros e incluyen un IVA ilustrativo del 21 %, habitual en España. Si cambias de moneda, solo se aplica el tipo de cambio de ejemplo: no se recalcula el impuesto de otro país. En México, Colombia, Chile u otros lugares la tasa y la tarifa de taller son distintas.",
  },
  {
    pregunta: "¿Por qué cambia el precio según el año del coche?",
    respuesta: "El año sirve para estimar la antigüedad: año de referencia del catálogo menos año del vehículo. Un coche muy nuevo se acerca a precios de recambio reciente. Uno más antiguo suele pedir más tiempo de mano de obra y, a veces, piezas menos habituales. El factor no inspecciona tu coche: dos vehículos del mismo año pueden costar distinto.",
  },
  {
    pregunta: "¿Qué significa el segmento del vehículo?",
    respuesta: "Cada modelo está clasificado como económico, medio, premium o SUV/pickup, y ese segmento multiplica el precio base. Un recambio premium o de un SUV generalista suele costar más que el de un utilitario. Los SUV de marcas premium están en el segmento premium, porque la marca del recambio pesa más que la carrocería. Puedes cambiar la clasificación editando el catálogo.",
  },
  {
    pregunta: "¿Puedo ver el resultado en otra moneda?",
    respuesta: "Sí. La moneda por defecto es el euro. En el formulario puedes pasar a dólar estadounidense, peso mexicano, peso colombiano o peso chileno. Los tipos de cambio son de ejemplo, editables en el catálogo, y no son una cotización en tiempo real.",
  },
  {
    pregunta: "¿La preparación para la ITV incluye la tasa de la inspección?",
    respuesta: "No. El servicio de revisión general estima una visita de taller previa: luces, frenos, niveles y una diagnosis sencilla. No incluye la tasa oficial de la ITV ni el equivalente en otros países, como la revisión técnica, la verificación vehicular o la RTO.",
  },
  {
    pregunta: "¿Cada cuánto conviene hacer estos mantenimientos?",
    respuesta: "En la sección de intervalos hay una orientación general en kilómetros y tiempo. Es una guía divulgativa, no el plan de mantenimiento de tu coche. Manda el manual del fabricante y el uso real: ciudad, remolque, clima o recorridos cortos.",
  },
  {
    pregunta: "¿Sirve para un híbrido o un eléctrico?",
    respuesta: "Sirve como orden de magnitud del mantenimiento mecánico clásico. No calcula la batería de alta tensión, el inversor ni una revisión específica de eléctrico. En un híbrido, el desgaste de freno suele ser menor. Si tu coche es eléctrico, toma el resultado como una referencia floja y pide presupuesto al taller.",
  },
  {
    pregunta: "¿Para qué sirven los parámetros del enlace?",
    respuesta: "La página lee los parámetros marca, modelo, anio, servicio y moneda, rellena el formulario y, si son válidos, calcula la estimación. Así puedes compartir el enlace de un caso concreto. La dirección canónica que conviene indexar sigue siendo la portada, sin parámetros, para no publicar miles de variantes casi iguales.",
  },
];
