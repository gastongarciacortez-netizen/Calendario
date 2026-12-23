"use strict";

const ANIO = 2027;
const MESES = ["Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio", "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"];
const DEPARTAMENTOS = ["Beni", "Chuquisaca", "Cochabamba", "La Paz", "Oruro", "Pando", "Potosí", "Santa Cruz", "Tarija"];
const CATEGORIAS = { mundial: "Mundial", bolivia: "Bolivia", santos: "Santoral" };
const formatoDia = new Intl.DateTimeFormat("es-BO", { weekday: "long", timeZone: "UTC" });
const formatoCompleto = new Intl.DateTimeFormat("es-BO", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
const porId = id => document.getElementById(id);
const mes = porId("mes");
const departamento = porId("departamento");
const casillas = Array.from(document.querySelectorAll(".opcion input"));
let mesActivo = 0;
let diaActivo = null;

function elemento(tag, clase, contenido) {
  const nodo = document.createElement(tag);
  if (clase) nodo.className = clase;
  if (contenido) nodo.textContent = contenido;
  return nodo;
}

function fechaISO(dia) {
  return new Date(Date.UTC(ANIO, mesActivo, dia)).toISOString().slice(0, 10);
}

function mostrarFecha(iso) {
  return formatoCompleto.format(new Date(iso + "T00:00:00Z"));
}

function coincidePeriodo(evento, inicio, fin) {
  return evento.fecha && evento.fecha <= fin && (evento.hasta || evento.fecha) >= inicio;
}

function eventosVisibles() {
  const activas = new Set(casillas.filter(casilla => casilla.checked).map(casilla => casilla.value));
  const inicio = fechaISO(1);
  const fin = new Date(Date.UTC(ANIO, mesActivo + 1, 0)).toISOString().slice(0, 10);
  return EVENTOS.filter(evento => {
    if (!activas.has(evento.categoria)) return false;
    if (evento.categoria === "bolivia" && departamento.value && !evento.departamentos.includes(departamento.value)) return false;
    return evento.fecha ? coincidePeriodo(evento, inicio, fin) : evento.mes === mesActivo + 1;
  });
}

function dibujarDias(eventos) {
  const dias = porId("dias");
  dias.replaceChildren();
  const inicioSemana = (new Date(Date.UTC(ANIO, mesActivo, 1)).getUTCDay() + 6) % 7;
  const total = new Date(Date.UTC(ANIO, mesActivo + 1, 0)).getUTCDate();
  for (let i = 0; i < inicioSemana; i++) dias.append(elemento("span"));
  for (let dia = 1; dia <= total; dia++) {
    const iso = fechaISO(dia);
    const numero = eventos.filter(evento => coincidePeriodo(evento, iso, iso)).length;
    const boton = elemento("button", numero ? "con-fecha" : "", String(dia));
    boton.type = "button";
    boton.dataset.dia = String(dia);
    boton.setAttribute("aria-pressed", String(dia === diaActivo));
    boton.setAttribute("aria-label", mostrarFecha(iso) + ", " + numero + (numero === 1 ? " celebración" : " celebraciones"));
    dias.append(boton);
  }
}

function ficha(evento) {
  const contenedor = elemento("details");
  const resumen = elemento("summary");
  const meta = elemento("span", "meta");
  meta.append(elemento("i", "marca " + evento.categoria), elemento("span", "", CATEGORIAS[evento.categoria]), elemento("span", "", "· " + evento.lugar));
  resumen.append(elemento("span", "titulo-evento", evento.nombre), meta);
  const cuerpo = elemento("div", "ficha");
  if (evento.hasta) cuerpo.append(elemento("p", "", "Del " + mostrarFecha(evento.fecha) + " al " + mostrarFecha(evento.hasta) + "."));
  if (evento.detalle) cuerpo.append(elemento("p", "", evento.detalle));
  if (evento.feriado) cuerpo.append(elemento("p", "", "Feriado en Bolivia el " + mostrarFecha(evento.fecha) + ": " + evento.feriado + "."));
  for (const fuente of evento.fuentes) {
    const enlace = elemento("a", "", fuente.nombre);
    enlace.href = fuente.url;
    enlace.target = "_blank";
    enlace.rel = "noopener noreferrer";
    cuerpo.append(enlace);
  }
  contenedor.append(resumen, cuerpo);
  return contenedor;
}

function dibujarAgenda(eventos) {
  const lista = porId("lista");
  lista.replaceChildren();
  const iso = diaActivo === null ? null : fechaISO(diaActivo);
  const visibles = iso ? eventos.filter(evento => coincidePeriodo(evento, iso, iso)) : eventos;
  porId("conteo").textContent = visibles.length + (visibles.length === 1 ? " celebración" : " celebraciones");
  porId("titulo-mes").textContent = iso ? diaActivo + " de " + MESES[mesActivo].toLowerCase() : MESES[mesActivo];
  const grupos = new Map();
  for (const evento of visibles) {
    let clave = iso || evento.fecha || "variable";
    if (!iso && evento.fecha && evento.fecha < fechaISO(1)) clave = "en-curso";
    if (!grupos.has(clave)) grupos.set(clave, []);
    grupos.get(clave).push(evento);
  }
  const claves = [...grupos.keys()].sort((a, b) => {
    const orden = clave => clave === "en-curso" ? "0" : clave;
    return orden(a).localeCompare(orden(b));
  });
  for (const clave of claves) {
    const grupo = elemento("div", "grupo");
    const fecha = elemento("div", "fecha");
    if (clave === "en-curso" || clave === "variable") {
      fecha.append(elemento("span", "dia-semana", clave === "en-curso" ? "En curso" : "Fecha variable"));
    } else {
      fecha.append(elemento("span", "numero", clave.slice(-2)), elemento("span", "dia-semana", formatoDia.format(new Date(clave + "T00:00:00Z"))));
    }
    const fiestas = elemento("div");
    for (const evento of grupos.get(clave)) fiestas.append(ficha(evento));
    grupo.append(fecha, fiestas);
    lista.append(grupo);
  }
  if (!visibles.length) lista.append(elemento("p", "vacio", casillas.some(c => c.checked)
    ? "No hay celebraciones para esta selección. Prueba con otro día, mes o departamento."
    : "Activa al menos una categoría para ver sus celebraciones."));
}

function actualizar() {
  mes.value = String(mesActivo);
  porId("anterior").disabled = mesActivo === 0;
  porId("siguiente").disabled = mesActivo === 11;
  departamento.disabled = !casillas.find(c => c.value === "bolivia").checked;
  porId("todo-mes").hidden = diaActivo === null;
  const eventos = eventosVisibles();
  dibujarDias(eventos);
  dibujarAgenda(eventos);
}

function cambiarMes(indice) {
  mesActivo = indice;
  diaActivo = null;
  actualizar();
}

MESES.forEach((nombre, indice) => mes.add(new Option(nombre, String(indice))));
departamento.add(new Option("Todos los departamentos", ""));
DEPARTAMENTOS.forEach(nombre => departamento.add(new Option(nombre, nombre)));
mes.addEventListener("change", () => cambiarMes(Number(mes.value)));
departamento.addEventListener("change", actualizar);
casillas.forEach(casilla => casilla.addEventListener("change", actualizar));
porId("anterior").addEventListener("click", () => cambiarMes(mesActivo - 1));
porId("siguiente").addEventListener("click", () => cambiarMes(mesActivo + 1));
porId("dias").addEventListener("click", evento => {
  const boton = evento.target.closest("button[data-dia]");
  if (!boton) return;
  const dia = Number(boton.dataset.dia);
  diaActivo = diaActivo === dia ? null : dia;
  actualizar();
  document.querySelector('[data-dia="' + dia + '"]').focus();
});
porId("todo-mes").addEventListener("click", () => cambiarMes(mesActivo));
actualizar();
