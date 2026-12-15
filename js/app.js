import { calcular } from "./calculadora.js";
import { formatearFactor, formatearImporte, fraseImporte } from "./formato.js";

const TITULO_INICIAL = document.title;
const TEXTO_INICIAL = "Aún no hay una estimación. Completa marca, modelo, año y servicio, y pulsa Calcular estimación.";
const TEXTO_DESACTUALIZADO = "Has cambiado los datos. Pulsa Calcular estimación para actualizar el rango.";

const form = document.getElementById("form-calculadora");
const marcaSelect = document.getElementById("marca");
const modeloSelect = document.getElementById("modelo");
const anioSelect = document.getElementById("anio");
const servicioSelect = document.getElementById("servicio");
const monedaSelect = document.getElementById("moneda");
const estadoCarga = document.getElementById("estado-carga");
const resumenErrores = document.getElementById("errores");
const avisoParametros = document.getElementById("aviso-parametros");
const resultadoVivo = document.getElementById("resultado-vivo");
const resultadoDetalle = document.getElementById("resultado-detalle");
const bloqueEnlace = document.getElementById("bloque-enlace");
const enlaceInput = document.getElementById("enlace-compartible");
const enlaceEstado = document.getElementById("enlace-estado");
const botonCopiar = document.getElementById("copiar-enlace");

let catalogo = null;
let hayResultado = false;
let suprimirCambio = false;

function el(tag, attrs = {}, children = []) {
  const node = document.createElement(tag);
  for (const [clave, valor] of Object.entries(attrs)) {
    if (valor === undefined || valor === null || valor === false) continue;
    if (clave === "class") node.className = valor;
    else if (clave === "text") node.textContent = valor;
    else node.setAttribute(clave, String(valor));
  }
  for (const hijo of children) node.append(hijo);
  return node;
}

function opcion(valor, texto, seleccionado) {
  const nodo = el("option", { value: valor, text: texto });
  if (seleccionado) nodo.selected = true;
  return nodo;
}

function vaciarManteniendoPlaceholder(select) {
  const placeholder = select.querySelector('option[value=""]');
  select.replaceChildren();
  if (placeholder) select.append(placeholder);
}

function pintarMarcas(marcaId) {
  vaciarManteniendoPlaceholder(marcaSelect);
  for (const marca of catalogo.vehiculos.marcas) {
    marcaSelect.append(opcion(marca.id, marca.nombre, marca.id === marcaId));
  }
}

function pintarModelos(marcaId, modeloId) {
  const placeholder = modeloSelect.querySelector('option[value=""]');
  modeloSelect.replaceChildren();
  if (placeholder) {
    placeholder.textContent = marcaId ? "Selecciona un modelo" : "Selecciona primero una marca";
    modeloSelect.append(placeholder);
  }
  const marca = catalogo.vehiculos.marcas.find((item) => item.id === marcaId);
  if (!marca) return;
  for (const modelo of marca.modelos) {
    modeloSelect.append(opcion(modelo.id, modelo.nombre, modelo.id === modeloId));
  }
}

function pintarAnios(anioId) {
  vaciarManteniendoPlaceholder(anioSelect);
  for (let anio = catalogo.precios.anioMax; anio >= catalogo.precios.anioMin; anio -= 1) {
    anioSelect.append(opcion(String(anio), String(anio), String(anio) === String(anioId)));
  }
}

function pintarServicios(servicioId) {
  vaciarManteniendoPlaceholder(servicioSelect);
  for (const servicio of catalogo.precios.servicios) {
    servicioSelect.append(opcion(servicio.id, servicio.nombre, servicio.id === servicioId));
  }
}

function pintarMonedas(codigo) {
  const elegido = (codigo || catalogo.precios.monedaPorDefecto).toUpperCase();
  monedaSelect.replaceChildren();
  for (const moneda of catalogo.precios.monedas) {
    monedaSelect.append(opcion(moneda.codigo, `${moneda.nombre} (${moneda.codigo})`, moneda.codigo === elegido));
  }
}

function leerFormulario() {
  return {
    marca: marcaSelect.value,
    modelo: modeloSelect.value,
    anio: anioSelect.value,
    servicio: servicioSelect.value,
    moneda: monedaSelect.value,
  };
}

function limpiarErrores() {
  resumenErrores.hidden = true;
  resumenErrores.replaceChildren();
  for (const campo of ["marca", "modelo", "anio", "servicio", "moneda"]) {
    const control = document.getElementById(campo);
    const error = document.getElementById(`error-${campo}`);
    control.removeAttribute("aria-invalid");
    control.setAttribute("aria-describedby", control.dataset.ayuda);
    error.hidden = true;
    error.textContent = "";
  }
}

function mostrarErrores(errores, enfocar = true) {
  limpiarErrores();
  const porCampo = new Map();
  for (const error of errores) {
    if (!porCampo.has(error.campo)) porCampo.set(error.campo, []);
    porCampo.get(error.campo).push(error.mensaje);
  }
  for (const [campo, mensajes] of porCampo) {
    const control = document.getElementById(campo);
    const error = document.getElementById(`error-${campo}`);
    if (!control || !error) continue;
    error.hidden = false;
    error.textContent = mensajes.join(" ");
    control.setAttribute("aria-invalid", "true");
    control.setAttribute("aria-describedby", `${control.dataset.ayuda} error-${campo}`);
  }

  const titulo = el("p", { text: "Revisa los campos marcados para calcular la estimación." });
  const lista = el("ul");
  for (const error of errores) {
    const enlace = el("a", { href: `#${error.campo}`, text: error.mensaje });
    lista.append(el("li", {}, [enlace]));
  }
  resumenErrores.append(titulo, lista);
  resumenErrores.hidden = false;
  if (enfocar) resumenErrores.focus();
}

function invalidarResultado() {
  if (!hayResultado) return;
  hayResultado = false;
  resultadoDetalle.replaceChildren();
  bloqueEnlace.hidden = true;
  botonCopiar.disabled = true;
  enlaceInput.value = "";
  enlaceEstado.textContent = "";
  resultadoVivo.textContent = TEXTO_DESACTUALIZADO;
  document.title = TITULO_INICIAL;
}

function actualizarUrl(resultado) {
  const url = new URL(location.href);
  url.hash = "";
  url.search = "";
  url.searchParams.set("marca", resultado.marca.id);
  url.searchParams.set("modelo", resultado.modelo.id);
  url.searchParams.set("anio", String(resultado.anio));
  url.searchParams.set("servicio", resultado.servicio.id);
  url.searchParams.set("moneda", resultado.moneda.codigo);
  history.replaceState(null, "", url);
  enlaceInput.value = url.toString();
  bloqueEnlace.hidden = false;
  botonCopiar.disabled = false;
}

function celdaImporte(valor, codigo, clase) {
  return el("td", { class: clase, text: formatearImporte(valor, codigo) });
}

function pintarResultado(resultado, enfocar) {
  const { marca, modelo, servicio, segmento, banda, moneda, piezas, manoObra, total } = resultado;
  const codigo = moneda.codigo;
  hayResultado = true;

  resultadoVivo.textContent = `Media de ${fraseImporte(total.media, moneda)} para un ${marca.nombre} ${modelo.nombre} de ${resultado.anio}, ${servicio.nombre.toLowerCase()}. Mínimo ${fraseImporte(total.min, moneda)}, máximo ${fraseImporte(total.max, moneda)}. Estimación orientativa, no es un presupuesto.`;

  const cabeza = el("div", { class: "resultado-cabeza" }, [
    el("p", { class: "placa", text: "Estimación orientativa" }),
    el("p", { class: "resultado-coche", text: `${marca.nombre} ${modelo.nombre} · ${resultado.anio}` }),
    el("p", { class: "resultado-servicio", text: servicio.nombre }),
    el("p", { class: "ayuda", text: servicio.resumen }),
  ]);

  const cifra = el("div", { class: "cifra-bloque" }, [
    el("p", { class: "cifra-etiqueta", text: "Media" }),
    el("p", { class: "cifra-media", text: formatearImporte(total.media, codigo) }),
    el("p", { class: "cifra-rango", text: `Mínimo ${formatearImporte(total.min, codigo)} · Máximo ${formatearImporte(total.max, codigo)}` }),
  ]);

  const span = Math.max(total.max - total.min, 1);
  const posicion = Math.min(100, Math.max(0, ((total.media - total.min) / span) * 100));
  const marcaRango = el("span", { class: "rango-marca" });
  marcaRango.style.left = `${posicion}%`;
  const rango = el("div", { class: "rango", "aria-hidden": "true" }, [
    el("div", { class: "rango-pista" }, [marcaRango]),
  ]);

  const tabla = el("table", { class: "matriz" });
  const caption = el("caption", { text: "Desglose de la estimación orientativa" });
  const thead = el("thead", {}, [
    el("tr", {}, [
      el("th", { scope: "col", text: "Concepto" }),
      el("th", { scope: "col", text: "Mínimo" }),
      el("th", { scope: "col", class: "col-media", text: "Media" }),
      el("th", { scope: "col", text: "Máximo" }),
    ]),
  ]);
  const fila = (nombre, valores, claseFila) => el("tr", { class: claseFila }, [
    el("th", { scope: "row", text: nombre }),
    celdaImporte(valores.min, codigo, ""),
    celdaImporte(valores.media, codigo, "col-media"),
    celdaImporte(valores.max, codigo, ""),
  ]);
  const tbody = el("tbody", {}, [
    fila("Piezas", piezas, ""),
    fila("Mano de obra", manoObra, ""),
    fila("Total", total, "fila-total"),
  ]);
  tabla.append(caption, thead, tbody);

  const factores = el("dl", { class: "factores-resultado" }, [
    el("div", {}, [
      el("dt", { text: "Segmento" }),
      el("dd", { text: `${segmento.nombre} · factor ${formatearFactor(resultado.factorSegmento)}` }),
    ]),
    el("div", {}, [
      el("dt", { text: "Antigüedad" }),
      el("dd", { text: `${resultado.edad} años · ${banda.etiqueta} · factor ${formatearFactor(resultado.factorAntiguedad)}` }),
    ]),
    el("div", {}, [
      el("dt", { text: "Moneda" }),
      el("dd", { text: `${moneda.nombre} · tipo de cambio de ejemplo ${formatearFactor(resultado.tipoCambio)} respecto al euro` }),
    ]),
  ]);

  const notaPiezas = piezas.min === 0
    ? el("p", { class: "ayuda", text: "En el mínimo, este servicio es solo mano de obra." })
    : null;

  resultadoDetalle.replaceChildren(cabeza, cifra, rango, tabla);
  if (notaPiezas) resultadoDetalle.append(notaPiezas);
  resultadoDetalle.append(factores);

  document.title = `${marca.nombre} ${modelo.nombre} ${resultado.anio} · ${servicio.nombre} | CifraTaller`;
  if (enfocar) document.getElementById("titulo-resultado").focus();
}

function ejecutarCalculo(enfocar) {
  if (!catalogo) {
    estadoCarga.textContent = "El catálogo todavía se está cargando. Espera un momento y vuelve a pulsar Calcular estimación.";
    return;
  }
  const respuesta = calcular(leerFormulario(), catalogo.precios, catalogo.vehiculos);
  if (!respuesta.ok) {
    hayResultado = false;
    resultadoDetalle.replaceChildren();
    bloqueEnlace.hidden = true;
    resultadoVivo.textContent = "No se ha podido calcular. Revisa los campos marcados.";
    mostrarErrores(respuesta.errores);
    return;
  }
  limpiarErrores();
  avisoParametros.hidden = true;
  pintarResultado(respuesta.resultado, enfocar);
  actualizarUrl(respuesta.resultado);
}

function aplicarParametros() {
  const params = new URLSearchParams(location.search);
  const marca = params.get("marca");
  const modelo = params.get("modelo");
  const anio = params.get("anio") ?? params.get("año");
  const servicio = params.get("servicio");
  const moneda = params.get("moneda");
  const hayAlguno = [marca, modelo, anio, servicio, moneda].some((valor) => valor);
  if (!hayAlguno) return;

  suprimirCambio = true;
  if (marca) pintarMarcas(marca.trim().toLowerCase());
  if (marca || modelo) pintarModelos(marca ? marca.trim().toLowerCase() : "", modelo ? modelo.trim().toLowerCase() : "");
  if (anio) pintarAnios(anio.trim());
  if (servicio) pintarServicios(servicio.trim().toLowerCase());
  if (moneda) pintarMonedas(moneda);
  suprimirCambio = false;

  if (marca && modelo && anio && servicio) {
    const respuesta = calcular(leerFormulario(), catalogo.precios, catalogo.vehiculos);
    if (respuesta.ok) {
      ejecutarCalculo(false);
      return;
    }
    mostrarErrores(respuesta.errores, false);
    avisoParametros.hidden = false;
    avisoParametros.textContent = "El enlace trae algún dato que no está en el catálogo. Revisa los campos marcados.";
  }
}

async function cargarJson(url) {
  const respuesta = await fetch(url);
  if (!respuesta.ok) throw new Error("respuesta no válida");
  return respuesta.json();
}

form.addEventListener("submit", (evento) => {
  evento.preventDefault();
  ejecutarCalculo(true);
});

form.addEventListener("change", () => {
  if (suprimirCambio) return;
  invalidarResultado();
});

marcaSelect.addEventListener("change", () => {
  if (suprimirCambio || !catalogo) return;
  pintarModelos(marcaSelect.value, "");
});

botonCopiar.addEventListener("click", async () => {
  const enlace = enlaceInput.value;
  if (!enlace) return;
  try {
    await navigator.clipboard.writeText(enlace);
    enlaceEstado.textContent = "Enlace copiado.";
  } catch {
    enlaceInput.focus();
    enlaceInput.select();
    enlaceEstado.textContent = "Selecciona el enlace y cópialo manualmente.";
  }
});

const preciosUrl = new URL("../data/precios.json", import.meta.url);
const vehiculosUrl = new URL("../data/vehiculos.json", import.meta.url);

Promise.all([cargarJson(preciosUrl), cargarJson(vehiculosUrl)])
  .then(([precios, vehiculos]) => {
    catalogo = { precios, vehiculos };
    suprimirCambio = true;
    pintarMarcas("");
    pintarModelos("", "");
    pintarAnios("");
    pintarServicios("");
    pintarMonedas(precios.monedaPorDefecto);
    suprimirCambio = false;
    estadoCarga.textContent = "Catálogo de ejemplo listo.";
    aplicarParametros();
  })
  .catch(() => {
    estadoCarga.textContent = "No se pudo cargar el catálogo de precios. Recarga la página. Si la abres como archivo local, sírvela con un servidor estático.";
  });
