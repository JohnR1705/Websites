/**
 * Cálculo puro de la estimación, sin acceso al DOM.
 *
 * Cada importe (mínimo, medio y máximo de piezas y de mano de obra) se
 * multiplica por el factor de segmento, el de antigüedad y el tipo de cambio,
 * y se redondea al entero de la moneda. El total de cada columna es la suma
 * de piezas y mano de obra ya redondeadas, para que el desglose cuadre.
 */

const ID_VALIDO = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export function normalizarId(valor) {
  return String(valor ?? "").trim().toLowerCase();
}

export function parseAnio(valor) {
  if (typeof valor === "number" && Number.isInteger(valor)) return valor;
  if (typeof valor === "string" && /^-?\d+$/.test(valor.trim())) {
    return Number(valor.trim());
  }
  return null;
}

export function aplicarImporte(base, factorSegmento, factorEdad, tipoCambio) {
  const valor = base * factorSegmento * factorEdad * tipoCambio;
  return Math.round(Number(valor.toFixed(6)));
}

function rangoBaseValido(rango) {
  if (!rango) return false;
  const valores = [rango.min, rango.media, rango.max];
  return valores.every((n) => typeof n === "number" && Number.isFinite(n) && n >= 0)
    && rango.min <= rango.media
    && rango.media <= rango.max;
}

function aplicarRango(base, factorSegmento, factorEdad, tipoCambio) {
  let min = aplicarImporte(base.min, factorSegmento, factorEdad, tipoCambio);
  let media = aplicarImporte(base.media, factorSegmento, factorEdad, tipoCambio);
  let max = aplicarImporte(base.max, factorSegmento, factorEdad, tipoCambio);
  if (media < min) media = min;
  if (max < media) max = media;
  return { min, media, max };
}

export function buscarMarca(vehiculos, marcaId) {
  const id = normalizarId(marcaId);
  return vehiculos?.marcas?.find((marca) => marca.id === id) ?? null;
}

export function buscarModelo(marca, modeloId) {
  if (!marca) return null;
  const id = normalizarId(modeloId);
  return marca.modelos?.find((modelo) => modelo.id === id) ?? null;
}

export function bandaAntiguedad(bandas, edad) {
  return bandas.find((banda) => edad >= banda.desdeAnios && edad <= banda.hastaAnios) ?? null;
}

function segmentoPorId(precios, id) {
  return precios?.segmentos?.find((segmento) => segmento.id === id) ?? null;
}

function servicioPorId(precios, id) {
  const normalizado = normalizarId(id);
  return precios?.servicios?.find((servicio) => servicio.id === normalizado) ?? null;
}

function monedaPorCodigo(precios, codigo) {
  const normalizado = normalizarId(codigo).toUpperCase();
  return precios?.monedas?.find((moneda) => moneda.codigo === normalizado) ?? null;
}

/**
 * Revisa que el catálogo sea coherente. La usa el script de verificación
 * y puede usarse al cargar para no calcular con datos rotos.
 */
export function integridadCatalogo(precios, vehiculos) {
  const errores = [];
  const exigir = (condicion, mensaje) => {
    if (!condicion) errores.push(mensaje);
  };

  exigir(Number.isInteger(precios?.anioMin), "anioMin debe ser un entero.");
  exigir(Number.isInteger(precios?.anioMax), "anioMax debe ser un entero.");
  exigir(Number.isInteger(precios?.anioReferencia), "anioReferencia debe ser un entero.");
  if (errores.length) return errores;

  exigir(precios.anioMin <= precios.anioMax, "anioMin no puede ser mayor que anioMax.");
  exigir(precios.anioMax <= precios.anioReferencia, "anioMax no puede superar anioReferencia.");
  exigir(typeof precios.actualizado === "string" && /^\d{4}-\d{2}-\d{2}$/.test(precios.actualizado), "actualizado debe ser una fecha AAAA-MM-DD.");

  const codigos = new Set();
  exigir(Array.isArray(precios.monedas) && precios.monedas.length > 0, "Falta la lista de monedas.");
  for (const moneda of precios.monedas ?? []) {
    exigir(typeof moneda.codigo === "string" && /^[A-Z]{3}$/.test(moneda.codigo), `Código de moneda no válido: ${moneda.codigo}`);
    exigir(!codigos.has(moneda.codigo), `Moneda duplicada: ${moneda.codigo}`);
    codigos.add(moneda.codigo);
    exigir(typeof moneda.tipoCambioDesdeEUR === "number" && moneda.tipoCambioDesdeEUR > 0, `Tipo de cambio no válido: ${moneda.codigo}`);
    exigir(typeof moneda.nombre === "string" && moneda.nombre, `Falta el nombre de ${moneda.codigo}`);
    exigir(typeof moneda.enPalabras === "string" && moneda.enPalabras, `Falta enPalabras de ${moneda.codigo}`);
    exigir(typeof moneda.enPalabrasSingular === "string" && moneda.enPalabrasSingular, `Falta enPalabrasSingular de ${moneda.codigo}`);
  }
  exigir(codigos.has(precios.monedaPorDefecto), "monedaPorDefecto no está en la lista de monedas.");

  const segmentos = new Set();
  exigir(Array.isArray(precios.segmentos) && precios.segmentos.length > 0, "Faltan los segmentos.");
  for (const segmento of precios.segmentos ?? []) {
    exigir(ID_VALIDO.test(segmento.id ?? ""), `Id de segmento no válido: ${segmento.id}`);
    exigir(!segmentos.has(segmento.id), `Segmento duplicado: ${segmento.id}`);
    segmentos.add(segmento.id);
    exigir(typeof segmento.factor === "number" && segmento.factor > 0, `Factor de segmento no válido: ${segmento.id}`);
    exigir(typeof segmento.nombre === "string" && segmento.nombre, `Falta el nombre del segmento ${segmento.id}`);
  }

  const edadMaxima = precios.anioReferencia - precios.anioMin;
  const cubiertos = new Set();
  for (const banda of precios.factoresAntiguedad ?? []) {
    exigir(typeof banda.factor === "number" && banda.factor > 0, `Factor de antigüedad no válido: ${banda.id}`);
    exigir(Number.isInteger(banda.desdeAnios) && Number.isInteger(banda.hastaAnios), `Tramo de antigüedad incompleto: ${banda.id}`);
    exigir(banda.desdeAnios <= banda.hastaAnios, `Tramo invertido: ${banda.id}`);
    for (let edad = banda.desdeAnios; edad <= banda.hastaAnios; edad += 1) {
      exigir(!cubiertos.has(edad), `La edad ${edad} está en dos tramos.`);
      cubiertos.add(edad);
    }
  }
  for (let edad = 0; edad <= edadMaxima; edad += 1) {
    exigir(cubiertos.has(edad), `Ningún tramo cubre una antigüedad de ${edad} años.`);
  }

  const servicios = new Set();
  exigir(Array.isArray(precios.servicios) && precios.servicios.length > 0, "Faltan los servicios.");
  for (const servicio of precios.servicios ?? []) {
    exigir(ID_VALIDO.test(servicio.id ?? ""), `Id de servicio no válido: ${servicio.id}`);
    exigir(!servicios.has(servicio.id), `Servicio duplicado: ${servicio.id}`);
    servicios.add(servicio.id);
    exigir(typeof servicio.nombre === "string" && servicio.nombre, `Falta el nombre de ${servicio.id}`);
    exigir(typeof servicio.incluye === "string" && servicio.incluye, `Falta incluye en ${servicio.id}`);
    exigir(typeof servicio.periodicidad === "string" && servicio.periodicidad, `Falta periodicidad en ${servicio.id}`);
    exigir(rangoBaseValido(servicio.piezas), `Rango de piezas no válido en ${servicio.id}`);
    exigir(rangoBaseValido(servicio.manoObra), `Rango de mano de obra no válido en ${servicio.id}`);
  }

  const marcas = new Set();
  const modelosGlobales = new Set();
  exigir(Array.isArray(vehiculos?.marcas) && vehiculos.marcas.length > 0, "Faltan las marcas.");
  for (const marca of vehiculos?.marcas ?? []) {
    exigir(ID_VALIDO.test(marca.id ?? ""), `Id de marca no válido: ${marca.id}`);
    exigir(!marcas.has(marca.id), `Marca duplicada: ${marca.id}`);
    marcas.add(marca.id);
    exigir(typeof marca.nombre === "string" && marca.nombre, `Falta el nombre de la marca ${marca.id}`);
    exigir(Array.isArray(marca.modelos) && marca.modelos.length > 0, `La marca ${marca.id} no tiene modelos.`);
    const vistos = new Set();
    for (const modelo of marca.modelos ?? []) {
      exigir(ID_VALIDO.test(modelo.id ?? ""), `Id de modelo no válido: ${marca.id}/${modelo.id}`);
      exigir(!vistos.has(modelo.id), `Modelo duplicado en ${marca.id}: ${modelo.id}`);
      exigir(!modelosGlobales.has(modelo.id), `El id de modelo ${modelo.id} se repite en otra marca. Usa un id único.`);
      vistos.add(modelo.id);
      modelosGlobales.add(modelo.id);
      exigir(segmentos.has(modelo.segmento), `Segmento desconocido en ${marca.id}/${modelo.id}: ${modelo.segmento}`);
      exigir(typeof modelo.nombre === "string" && modelo.nombre, `Falta el nombre de ${marca.id}/${modelo.id}`);
    }
  }

  return errores;
}

export function calcular(entrada, precios, vehiculos) {
  const errores = [];
  const anadir = (campo, mensaje) => errores.push({ campo, mensaje });

  if (!precios || !vehiculos) {
    return {
      ok: false,
      errores: [{ campo: "servicio", mensaje: "No se pudo leer el catálogo de precios." }],
      resultado: null,
    };
  }

  const marca = buscarMarca(vehiculos, entrada?.marca);
  const modelo = buscarModelo(marca, entrada?.modelo);
  const anio = parseAnio(entrada?.anio);
  const servicio = servicioPorId(precios, entrada?.servicio);
  const moneda = monedaPorCodigo(precios, entrada?.moneda || precios.monedaPorDefecto);

  if (!normalizarId(entrada?.marca)) anadir("marca", "Selecciona una marca.");
  else if (!marca) anadir("marca", "Esa marca no está en el catálogo.");

  if (!normalizarId(entrada?.modelo)) anadir("modelo", "Selecciona un modelo.");
  else if (marca && !modelo) anadir("modelo", "El modelo no corresponde a la marca seleccionada.");
  else if (!marca && normalizarId(entrada?.modelo)) anadir("modelo", "Selecciona un modelo de la marca.");

  if (anio === null) anadir("anio", "Selecciona un año.");
  else if (anio < precios.anioMin || anio > precios.anioMax) {
    anadir("anio", `El año tiene que estar entre ${precios.anioMin} y ${precios.anioMax}.`);
  }

  if (!normalizarId(entrada?.servicio)) anadir("servicio", "Selecciona un servicio.");
  else if (!servicio) anadir("servicio", "Ese servicio no está en el catálogo.");

  if (!moneda) anadir("moneda", "Selecciona una moneda.");

  if (errores.length) return { ok: false, errores, resultado: null };

  if (!rangoBaseValido(servicio.piezas) || !rangoBaseValido(servicio.manoObra)) {
    return {
      ok: false,
      errores: [{ campo: "servicio", mensaje: "El catálogo de precios de ese servicio está incompleto." }],
      resultado: null,
    };
  }

  const segmento = segmentoPorId(precios, modelo.segmento);
  const edad = precios.anioReferencia - anio;
  const banda = bandaAntiguedad(precios.factoresAntiguedad ?? [], edad);
  if (!segmento || !(segmento.factor > 0) || !banda || !(banda.factor > 0) || !(moneda.tipoCambioDesdeEUR > 0)) {
    return {
      ok: false,
      errores: [{ campo: "servicio", mensaje: "El catálogo de precios tiene un factor no válido." }],
      resultado: null,
    };
  }

  const piezas = aplicarRango(servicio.piezas, segmento.factor, banda.factor, moneda.tipoCambioDesdeEUR);
  const manoObra = aplicarRango(servicio.manoObra, segmento.factor, banda.factor, moneda.tipoCambioDesdeEUR);
  const total = {
    min: piezas.min + manoObra.min,
    media: piezas.media + manoObra.media,
    max: piezas.max + manoObra.max,
  };

  return {
    ok: true,
    errores: [],
    resultado: {
      marca,
      modelo,
      segmento,
      anio,
      edad,
      banda,
      servicio,
      moneda,
      piezas,
      manoObra,
      total,
      factorSegmento: segmento.factor,
      factorAntiguedad: banda.factor,
      tipoCambio: moneda.tipoCambioDesdeEUR,
    },
  };
}
