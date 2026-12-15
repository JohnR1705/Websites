/**
 * Presentación de importes y factores. No interviene en el cálculo.
 */

export function formatearImporte(valor, codigoMoneda) {
  return new Intl.NumberFormat("es-ES", {
    style: "currency",
    currency: codigoMoneda,
    maximumFractionDigits: 0,
    currencyDisplay: "symbol",
  }).format(valor);
}

export function formatearNumero(valor) {
  return new Intl.NumberFormat("es-ES", {
    maximumFractionDigits: 0,
  }).format(valor);
}

export function formatearFactor(valor) {
  return new Intl.NumberFormat("es-ES", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(valor);
}

export function fraseImporte(valor, moneda) {
  const cantidad = formatearNumero(valor);
  const palabra = Math.abs(valor) === 1 ? moneda.enPalabrasSingular : moneda.enPalabras;
  return `${cantidad} ${palabra}`;
}

export function formatearFechaISO(iso) {
  return new Intl.DateTimeFormat("es-ES", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${iso}T00:00:00Z`));
}
