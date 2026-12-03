// Controlador principal de la interfaz.
// Flujo: Área A (1 · Vehículo → 2 · Daños → 3 · Evidencias) → "+ Vehículo" si hace falta → Cierre del hecho.

import { prepararDialogos } from './compat.js';
import { Visor3D } from './visor3d.js';
import { VEHICULOS, VERIFICACIONES, NEUMATICOS, NEUMATICOS_MOTO, ESTADOS_NEUMATICO } from './data/vehiculos.js';
import { zonaDesdeNormal } from './data/piezas.js';
import {
  TIPOS_DANO, DANOS_POR_TIPO, ORIGENES, MAGNITUDES, SENTIDOS, OPUESTOS,
  GUIA_MAGNITUD, GUIA_ORIGEN, GUIA_SENTIDO,
} from './data/danos.js';
import { EVIDENCIAS } from './data/evidencias.js';
import { ILU_DANOS, ILU_EVIDENCIAS, ILU_MAGNITUD, ILU_SENTIDO } from './data/ilustraciones.js';
import { ZONAS, SECTORES, sectorDesdePunto, sentidoSugerido, sugerenciasVehiculo, analizarHecho } from './reglas.js';
import { generarActa, describirDano, etiquetaSector } from './acta.js';
import { diagramaVehiculo, lineasResumen } from './cotejo.js';
import { pendientes, textoPendientes } from './pendientes.js';
import {
  cargarHecho, guardarHecho, hechoVacio, vehiculoVacio,
  leerHistorial, guardarEnHistorial, borrarDelHistorial, validarHecho,
} from './almacen.js';
import {
  guardarFoto, leerFoto, borrarFotos, borrarFotosDeHecho,
  guardarReferencia, leerReferencia, borrarReferencia, pedirPersistencia,
} from './fotos.js';
import { BIENVENIDA, FAQ, NOVEDADES, VERSION_APP, URL_APP } from './data/ayuda.js';
import { RESPONSABLE_REGISTRO } from './data/config.js';
import {
  AMBITOS, VIAS, JURISDICCIONES, CLIMAS, ILUMINACIONES, CONDICIONES_ILUMINACION, PRESERVACIONES,
  ESTADOS_CALZADA, TIPOS_CALZADA, CONDICIONES_CALZADA, SUSTANCIAS, PARTICULARIDADES, REDUCTORES,
  ESTADOS_SEMAFORO, SENALES, ILU_CALZADA, ILU_CONDICION, ILU_SUSTANCIA, ILU_REDUCTOR, lugarSinDatos,
} from './data/lugar.js';
import { usuario, guardarUsuario, sincronizarRegistro, registrarIngreso } from './registro.js';

const $ = (s) => document.querySelector(s);
const el = (tag, props = {}, ...hijos) => {
  const e = Object.assign(document.createElement(tag), props);
  e.append(...hijos);
  return e;
};
const conSvg = (clase, svg) => {
  const d = el('div', { className: clase });
  d.innerHTML = svg; // SVG generado por la propia app (js/data/ilustraciones.js, js/cotejo.js)
  return d;
};
const mayus1 = (s) => s[0].toUpperCase() + s.slice(1);
const ORIGENES_VISIBLES = ['principal', 'preexistente']; // el resto se muestra con "Otros orígenes"

prepararDialogos();
let hecho = cargarHecho();
let borrador = null; // daño en edición (una o varias piezas)
let modoCierre = false; // true = solapa "Cierre del hecho"
let modoLugar = false; // true = solapa "Lugar del hecho"
let verOtrosOrigenes = false;
const veh = () => hecho.vehiculos[hecho.activo];
const def = (v = veh()) => VEHICULOS[v.tipo];
const catalogo = (v = veh()) => VEHICULOS[v.tipo].piezas;
const guardar = () => { if (!guardarHecho(hecho)) toast('⚠ No se pudo guardar en el teléfono'); };

// ---------------------------------------------------------------------------
// Visor 3D
// ---------------------------------------------------------------------------
let visor;
try {
  visor = new Visor3D($('#visor'), { onPieza: elegirPieza });
} catch (e) {
  console.error(e);
  // Sin 3D (WebGL bloqueado o no disponible): el resto de la app sigue funcionando
  visor = { cargar: async () => false, seleccionar() {}, marcarDanadas() {}, vista() {}, limites: null, seleccion: new Set(), danadas: new Map() };
  setTimeout(() => {
    const c = document.getElementById('cargando');
    if (c) c.textContent = '⚠ Este navegador no permite mostrar el modelo 3D (WebGL desactivado). Probá con otro navegador.';
  });
}
document.querySelectorAll('[data-vista]').forEach((b) => b.addEventListener('click', () => visor.vista(b.dataset.vista)));

/** Pinta las piezas con daños: naranja = impacto principal, amarillo = otros. */
function pintarDanadas() {
  const mapa = new Map();
  for (const d of veh().danos) {
    if (d.origen === 'preexistente') continue;
    if (d.origen === 'principal') mapa.set(d.pieza, 'principal');
    else if (!mapa.has(d.pieza)) mapa.set(d.pieza, 'otro');
  }
  visor.marcarDanadas(mapa);
}

let cargaActual = 0;
async function cargarModelo() {
  const n = ++cargaActual;
  const aviso = $('#cargando');
  aviso.textContent = 'Cargando modelo…';
  aviso.classList.remove('oculto');
  try {
    const cargado = await visor.cargar(def().modelo, def().piezas);
    if (!cargado || n !== cargaActual) return; // se cambió de vehículo mientras cargaba
    aviso.classList.add('oculto');
  } catch (e) {
    console.error(e);
    aviso.textContent = 'No se pudo cargar el modelo 3D.';
  }
  pintarDanadas();
  // Si se estaba editando un daño (p. ej. desde el Cierre), se restaura la selección
  if (borrador) visor.seleccionar(borrador.piezas);
}

// ---------------------------------------------------------------------------
// Lugar del hecho, áreas (Área A, + Vehículo) y Cierre
// ---------------------------------------------------------------------------
function renderVehiculos() {
  const nav = $('#tabsVehiculos');
  nav.replaceChildren();
  const lugar = el('button', { className: 'btn-lugar' + (modoLugar ? ' activa' : ''), title: 'Lugar del hecho: vía, clima, iluminación y calzada' }, '📍 Lugar');
  if (!lugarSinDatos(hecho.lugar)) lugar.append(el('span', { className: 'cuenta ok' }, '✓'));
  lugar.addEventListener('click', irLugar);
  nav.append(lugar);
  hecho.vehiculos.forEach((v, i) => {
    const b = el('button', { className: !modoCierre && !modoLugar && i === hecho.activo ? 'activa' : '' },
      `${VEHICULOS[v.tipo].icono} Área ${v.area}${v.datos.patente ? ' · ' + v.datos.patente : ''}`);
    if (v.danos.length) b.append(el('span', { className: 'cuenta' }, String(v.danos.length)));
    b.addEventListener('click', () => irArea(i));
    nav.append(b);
  });
  const mas = el('button', { className: 'mas', title: 'Agregar otro vehículo (nueva área)' }, '＋', el('span', { className: 'texto-largo' }, ' Vehículo'));
  mas.addEventListener('click', agregarVehiculo);
  nav.append(mas);
  const cierre = el('button', { className: 'btn-cierre' + (modoCierre ? ' activa' : ''), title: 'Cierre del hecho: cotejo, acta y exportación' }, '📋 Cierre');
  cierre.addEventListener('click', irCierre);
  nav.append(cierre);
  $('#areaActual').textContent = `Área ${veh().area}`;
  $('#subtituloHecho').textContent = hecho.numeroActa ? `Acta N° ${hecho.numeroActa}` : 'Sistema Guía Vial · Acta A.R.A.';
}

function irArea(i, tab) {
  const cambia = i !== hecho.activo;
  const veniaDeCierre = modoCierre || modoLugar;
  modoCierre = false;
  modoLugar = false;
  document.body.classList.remove('modo-cierre', 'modo-lugar');
  hecho.activo = i;
  guardar();
  if (cambia) cerrarPieza();
  renderTodo();
  mostrarTab(tab || (cambia || veniaDeCierre ? tabInicial() : 'danos'));
  if (cambia) cargarModelo();
}

/** Un área nueva arranca por los datos del vehículo; una con datos, por los daños. */
const tabInicial = () => (veh().danos.length || Object.values(veh().datos).some(Boolean) ? 'danos' : 'vehiculo');

function irCierre() {
  cerrarPieza();
  modoCierre = true;
  modoLugar = false;
  document.body.classList.remove('modo-lugar');
  document.body.classList.add('modo-cierre');
  renderVehiculos();
  mostrarTab('cierre');
}

function irLugar() {
  cerrarPieza();
  modoLugar = true;
  modoCierre = false;
  document.body.classList.remove('modo-cierre');
  document.body.classList.add('modo-lugar');
  renderVehiculos();
  mostrarTab('lugar');
}

/** Un hecho recién empezado arranca por el Lugar del hecho. */
const hechoEnBlanco = () => !hechoTieneDatos(hecho) && lugarSinDatos(hecho.lugar);

function agregarVehiculo() {
  const usadas = new Set(hecho.vehiculos.map((v) => v.area));
  const area = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('').find((l) => !usadas.has(l));
  hecho.vehiculos.push(vehiculoVacio(area));
  irArea(hecho.vehiculos.length - 1, 'vehiculo');
  toast(`Área ${area} agregada: cargá el vehículo y sus daños`);
}

// ---------------------------------------------------------------------------
// Formulario de daño: una solapa por pieza (sector, tipo y magnitud)
// ---------------------------------------------------------------------------
function nuevaPieza(id, punto, normal) {
  let zona = catalogo()[id].zona;
  if (zona === 'auto') zona = zonaDesdeNormal(normal);
  return {
    id, zona,
    sector: sectorDesdePunto(zona, punto, visor.limites),
    punto: punto ? { x: punto.x, y: punto.y, z: punto.z } : null,
    tipos: new Set(),
    magnitud: null,
    fotos: [],
    abierta: true,
  };
}

/** Sentido sugerido combinando las zonas seleccionadas (máx. 2, sin opuestos). */
function sentidosDeZonas(piezas) {
  const s = [];
  for (const p of piezas) {
    for (const k of sentidoSugerido(p.zona)) {
      if (s.includes(k) || s.includes(OPUESTOS[k])) continue;
      s.push(k);
    }
  }
  return s.slice(0, 2);
}

function elegirPieza({ id, punto, normal }) {
  if (modoCierre || !catalogo()[id]) return;
  if (borrador && !borrador.editId) {
    const ya = borrador.piezas.find((p) => p.id === id);
    if (ya) {
      // Tocar una pieza ya elegida abre su solapa (para quitarla, usar ✕)
      borrador.piezas.forEach((p) => { p.abierta = p === ya; });
    } else {
      borrador.piezas.forEach((p) => { p.abierta = false; });
      borrador.piezas.push(nuevaPieza(id, punto, normal));
      if (borrador.sentidosAuto) borrador.sentidos = sentidosDeZonas(borrador.piezas);
    }
  } else if (borrador?.editId) {
    const ant = borrador.piezas[0];
    const p = nuevaPieza(id, punto, normal);
    p.tipos = new Set([...ant.tipos].filter((t) => DANOS_POR_TIPO[catalogo()[id].tipo].includes(t)));
    p.magnitud = ant.magnitud;
    p.fotos = ant.fotos;
    borrador.piezas = [p];
  } else {
    const p = nuevaPieza(id, punto, normal);
    borrador = {
      editId: null,
      piezas: [p],
      origen: 'principal', // en la mayoría de los casos; se cambia si corresponde
      sentidos: sentidoSugerido(p.zona),
      sentidosAuto: true,
      altura: '',
      obs: '',
      fotosOriginales: new Set(),
      fotosTomadas: new Set(),
    };
  }
  visor.seleccionar(borrador.piezas);
  mostrarTab('danos');
  renderFormulario();
}

function editarDano(d) {
  borrador = {
    editId: d.id,
    piezas: [{
      id: d.pieza, zona: d.zona, sector: d.sector,
      punto: d.punto ? { x: d.punto[0], y: d.punto[1], z: d.punto[2] } : null,
      tipos: new Set(d.tipos), magnitud: d.magnitud, fotos: [...(d.fotos || [])], abierta: true,
    }],
    fotosOriginales: new Set(d.fotos || []),
    fotosTomadas: new Set(),
    origen: d.origen,
    sentidos: [...d.sentidos],
    sentidosAuto: false,
    altura: d.altura || '',
    obs: d.obs || '',
  };
  if (!ORIGENES_VISIBLES.includes(d.origen)) verOtrosOrigenes = true;
  visor.seleccionar(borrador.piezas);
  mostrarTab('danos');
  renderFormulario();
  $('#formDano').scrollIntoView({ block: 'start' });
}

/** Cierra el formulario. Si se descarta, borra las fotos sacadas en esta edición que no se guardaron. */
function cerrarPieza(descartar = true) {
  if (descartar && borrador?.fotosTomadas?.size) {
    borrarFotos([...borrador.fotosTomadas].filter((id) => !borrador.fotosOriginales.has(id))).catch(() => {});
  }
  borrador = null;
  visor.seleccionar([]);
  $('#formDano').classList.add('oculto');
  $('#sinPieza').classList.remove('oculto');
  document.body.classList.remove('editando');
}

function chip(texto, activo, alTocar, alInfo) {
  const c = el('span', { className: 'chip' + (activo ? ' activo' : '') });
  const b = el('button', { type: 'button' }, texto);
  b.addEventListener('click', alTocar);
  c.append(b);
  if (alInfo) {
    const i = el('button', { type: 'button', className: 'info', title: 'Ver referencia' }, 'ⓘ');
    i.addEventListener('click', alInfo);
    c.append(i);
  }
  return c;
}

/** Solapa de una pieza: encabezado con resumen y cuerpo con sector, tipos y magnitud. */
function solapaPieza(p, cat) {
  const info = cat[p.id];
  const det = el('details', { className: 'solapa' + (p.tipos.size ? ' completa' : ''), open: p.abierta });
  det.addEventListener('toggle', () => { p.abierta = det.open; });

  const resumen = p.tipos.size
    ? [...p.tipos].map((t) => TIPOS_DANO[t].nombre.split(' (')[0]).join(', ') + (p.magnitud ? ` · ${p.magnitud}` : '')
    : 'Falta elegir el tipo de daño';
  const quitar = el('button', { type: 'button', title: 'Quitar pieza', className: 'quitar' }, '✕');
  quitar.addEventListener('click', (e) => {
    e.preventDefault();
    borrador.piezas = borrador.piezas.filter((x) => x !== p);
    if (!borrador.piezas.length) return cerrarPieza();
    if (borrador.sentidosAuto) borrador.sentidos = sentidosDeZonas(borrador.piezas);
    visor.seleccionar(borrador.piezas);
    renderFormulario();
  });
  det.append(el('summary', {},
    el('span', { className: 'solapa-nombre' }, el('strong', {}, info.nombre), el('small', {}, `${ZONAS[p.zona].nombre} · ${etiquetaSector(p.zona, p.sector)}`), el('em', {}, resumen)),
    borrador.editId ? '' : quitar));

  // Zona (solo piezas centrales) y sector
  const filas = el('div', { className: 'solapa-cuerpo' });
  if (info.zona === 'auto') {
    const selZ = el('select', {}, ...Object.entries(ZONAS).map(([k, z]) => el('option', { value: k, selected: k === p.zona }, z.nombre)));
    selZ.addEventListener('change', () => {
      p.zona = selZ.value;
      p.sector = Object.keys(SECTORES[ZONAS[p.zona].tipoSector])[1];
      if (borrador.sentidosAuto) borrador.sentidos = sentidosDeZonas(borrador.piezas);
      renderFormulario();
    });
    filas.append(el('label', { className: 'campo' }, 'Zona A.R.A.', selZ));
  }
  const selS = el('select', {}, ...Object.entries(SECTORES[ZONAS[p.zona].tipoSector]).map(([k, v]) => el('option', { value: k, selected: k === p.sector }, v)));
  selS.addEventListener('change', () => { p.sector = selS.value; renderFormulario(); });
  filas.append(el('label', { className: 'campo' }, 'Sector A.R.A.', selS));

  filas.append(el('div', { className: 'campo' }, el('div', { className: 'leyenda-campo' }, 'Tipo de daño ', el('small', {}, '(podés marcar varios · ⓘ = ilustración)')),
    el('div', { className: 'chips' }, ...DANOS_POR_TIPO[info.tipo].map((t) => chip(
      TIPOS_DANO[t].nombre, p.tipos.has(t), () => alternarTipo(p, t), () => mostrarReferencia(t, false))))));

  const guia = el('button', { type: 'button', className: 'enlace' }, '¿Cómo la elijo?');
  guia.addEventListener('click', mostrarGuiaMagnitud);
  filas.append(el('div', { className: 'campo' }, el('div', { className: 'leyenda-campo' }, 'Magnitud ', guia),
    el('div', { className: 'chips unico' }, ...Object.keys(MAGNITUDES).map((k) => chip(
      mayus1(k), p.magnitud === k, () => { p.magnitud = p.magnitud === k ? null : k; renderFormulario(); })))));
  filas.append(bloqueFotos(p));
  det.append(filas);
  return det;
}

function renderFormulario() {
  if (!borrador) return cerrarPieza();
  const cat = catalogo();
  $('#sinPieza').classList.add('oculto');
  $('#formDano').classList.remove('oculto');
  document.body.classList.add('editando');
  const n = borrador.piezas.length;
  $('#piezaTitulo').textContent = borrador.editId ? 'Editando daño' : n === 1 ? '1 pieza seleccionada' : `${n} piezas seleccionadas`;
  $('#piezaAyuda').textContent = borrador.editId
    ? 'Tocá otra pieza en el visor para cambiarla.'
    : 'Tocá otra pieza en el visor para sumarla. Cada pieza tiene su solapa con su tipo de daño.';
  $('#btnAgregar').textContent = borrador.editId ? '💾 Guardar cambios' : n > 1 ? `➕ Agregar los ${n} daños` : '➕ Agregar daño';

  $('#piezasSel').replaceChildren(...borrador.piezas.map((p) => solapaPieza(p, cat)));

  // Origen: principal y preexistente a la vista; el resto, desplegable
  const visibles = verOtrosOrigenes ? Object.keys(ORIGENES) : ORIGENES_VISIBLES;
  const chipsOrigen = visibles.map((k) => chip(ORIGENES[k].nombre, borrador.origen === k,
    () => { borrador.origen = k; renderFormulario(); },
    () => abrirModal({ titulo: ORIGENES[k].nombre, definicion: GUIA_ORIGEN.claves.find(([c]) => c === k)?.[1] || ORIGENES[k].definicion })));
  const mas = el('button', { type: 'button', className: 'enlace' }, verOtrosOrigenes ? 'Menos opciones' : 'Otros orígenes (secundario, inducido…)');
  mas.addEventListener('click', () => { verOtrosOrigenes = !verOtrosOrigenes; renderFormulario(); });
  $('#chipsOrigen').replaceChildren(...chipsOrigen, mas);

  // Sentido (hasta 2, sin opuestos) con ilustración
  $('#chipsSentido').replaceChildren(...Object.entries(SENTIDOS).map(([k, v]) => chip(
    mayus1(v), borrador.sentidos.includes(k), () => alternarSentido(k),
    () => abrirModal({ titulo: mayus1(v), svg: ILU_SENTIDO[k]?.(), definicion: GUIA_SENTIDO.casos.find(([c]) => c === k)?.[1] }),
  )));

  $('#inAltura').value = borrador.altura || '';
  $('#inObs').value = borrador.obs || '';
}

async function alternarTipo(p, t) {
  if (p.tipos.has(t)) {
    p.tipos.delete(t);
    return renderFormulario();
  }
  p.tipos.add(t);
  renderFormulario();
  if (hecho.prefs.refAuto) {
    const ok = await mostrarReferencia(t, true);
    if (!ok && borrador) { p.tipos.delete(t); renderFormulario(); }
  }
}

function alternarSentido(k) {
  let s = borrador.sentidos;
  if (s.includes(k)) s = s.filter((x) => x !== k);
  else s = [...s.filter((x) => x !== OPUESTOS[k]), k].slice(-2);
  borrador.sentidos = s;
  borrador.sentidosAuto = false;
  renderFormulario();
}

$('#inAltura').addEventListener('input', (e) => { borrador.altura = e.target.value; });
$('#inObs').addEventListener('input', (e) => { borrador.obs = e.target.value; });
$('#btnCancelarPieza').addEventListener('click', cerrarPieza);
$('#btnGuiaOrigen').addEventListener('click', mostrarGuiaOrigen);
$('#btnGuiaSentido').addEventListener('click', mostrarGuiaSentido);

$('#formDano').addEventListener('submit', (e) => {
  e.preventDefault();
  const sinTipo = borrador.piezas.filter((p) => !p.tipos.size);
  if (sinTipo.length) {
    sinTipo.forEach((p) => { p.abierta = true; });
    renderFormulario();
    return toast(`Falta el tipo de daño de: ${sinTipo.map((p) => catalogo()[p.id].nombre).join(', ')}`);
  }
  if (!borrador.origen) return toast('Indicá el origen del daño');
  const lista = veh().danos;
  let n = 0;
  for (const p of borrador.piezas) {
    const d = {
      id: borrador.editId || crypto.randomUUID?.() || `${Date.now()}-${n}`,
      pieza: p.id,
      zona: p.zona,
      sector: p.sector,
      tipos: [...p.tipos],
      origen: borrador.origen,
      magnitud: p.magnitud,
      sentidos: [...borrador.sentidos],
      altura: borrador.altura,
      obs: borrador.obs.trim(),
      punto: p.punto ? [p.punto.x, p.punto.y, p.punto.z].map((v) => +v.toFixed(3)) : null,
      fotos: [...p.fotos],
    };
    const i = lista.findIndex((x) => x.id === d.id);
    if (i >= 0) lista[i] = d; else lista.push(d);
    n++;
  }
  guardar();
  // Fotos quitadas en esta edición (o de piezas quitadas): se borran del teléfono
  const finales = new Set(borrador.piezas.flatMap((p) => p.fotos));
  borrarFotos([...borrador.fotosOriginales, ...borrador.fotosTomadas].filter((id) => !finales.has(id))).catch(() => {});
  toast(borrador.editId ? 'Cambios guardados' : n > 1 ? `${n} daños agregados` : 'Daño agregado');
  cerrarPieza(false);
  renderDanos();
  renderVehiculos();
  pintarDanadas();
});

// ---------------------------------------------------------------------------
// Lista de daños del área
// ---------------------------------------------------------------------------
function itemDano(d, v, alEditar) {
  const cat = catalogo(v);
  const li = el('li', { className: d.origen === 'principal' ? 'principal' : d.origen === 'preexistente' ? 'preexistente' : '' });
  const txt = el('div', { className: 'txt' },
    el('span', { className: 'etq' }, `${ORIGENES[d.origen].nombre} · ${etiquetaSector(d.zona, d.sector)}`),
    el('br'),
    describirDano(d, cat));
  if (d.fotos?.length) {
    const ver = el('button', { type: 'button', className: 'enlace' }, `📷 ${d.fotos.length} foto${d.fotos.length > 1 ? 's' : ''}`);
    ver.addEventListener('click', () => verFotos(d, cat));
    txt.append(el('br'), ver);
  }
  const editar = el('button', { type: 'button', title: 'Editar' }, '✏️');
  editar.addEventListener('click', () => alEditar(d));
  const borrar = el('button', { type: 'button', title: 'Eliminar' }, '🗑');
  borrar.addEventListener('click', () => {
    if (!confirm(d.fotos?.length ? '¿Eliminar este daño y sus fotos?' : '¿Eliminar este daño?')) return;
    borrarFotos(d.fotos).catch(() => {});
    v.danos = v.danos.filter((x) => x.id !== d.id);
    guardar();
    renderVehiculos();
    if (modoCierre) renderCierre(); else { renderDanos(); pintarDanadas(); }
  });
  li.append(txt, editar, borrar);
  return li;
}

const ordenOrigen = Object.keys(ORIGENES);
const ordenarDanos = (danos) => [...danos].sort((a, b) => ordenOrigen.indexOf(a.origen) - ordenOrigen.indexOf(b.origen));

function renderDanos() {
  const ul = $('#listaDanos');
  const v = veh();
  ul.replaceChildren();
  if (!v.danos.length) ul.append(el('li', { className: 'vacia' }, 'Todavía no hay daños registrados en esta área.'));
  ordenarDanos(v.danos).forEach((d) => ul.append(itemDano(d, v, editarDano)));

  const caja = $('#sugerencias');
  const resumen = lineasResumen(v.danos, catalogo());
  const sug = sugerenciasVehiculo(v.danos, catalogo());
  if (!resumen.length && !sug.length) return caja.classList.add('oculto');
  caja.classList.remove('oculto');
  caja.replaceChildren(el('strong', {}, '💡 Sugerencia (a verificar por el perito)'),
    el('ul', {}, ...[...resumen, ...sug].map((s) => el('li', {}, s))));
}

// ---------------------------------------------------------------------------
// 1 · Vehículo
// ---------------------------------------------------------------------------
/** Fila de opciones excluyentes; tocar la opción marcada la desmarca. */
function filaOpciones(nombre, opciones, valor, alCambiar) {
  return el('div', { className: 'verif-fila' },
    el('span', {}, nombre),
    el('div', { className: 'chips' }, ...opciones.map((o) => chip(mayus1(o), valor === o, () => alCambiar(valor === o ? '' : o)))));
}

function renderVehiculo() {
  const v = veh();
  $('#selTipo').replaceChildren(...Object.entries(VEHICULOS).map(([k, t]) => el('option', {
    value: k, selected: k === v.tipo, disabled: !t.disponible,
  }, `${t.icono} ${t.nombre}`)));
  document.querySelectorAll('[data-dato]').forEach((i) => { i.value = v.datos[i.dataset.dato] || ''; });
  $('#inObsVehiculo').value = v.observaciones || '';
  $('#btnQuitarVehiculo').classList.toggle('oculto', hecho.vehiculos.length < 2);

  const actualizar = (fn) => (val) => { fn(val); guardar(); renderVehiculo(); };
  const { dosRuedas, categoria } = def(v);
  const vto = el('input', { type: 'text', value: v.datos.vto || '', placeholder: 'MM/AAAA' });
  vto.addEventListener('input', () => { v.datos.vto = vto.value.trim(); guardar(); });
  $('#verifDocs').classList.toggle('oculto', categoria === 'bici');
  $('#verifDocs').replaceChildren(
    filaOpciones('VTV', ['sí', 'no'], v.datos.vtv, actualizar((x) => { v.datos.vtv = x; })),
    filaOpciones('RTO', ['sí', 'no'], v.datos.rto, actualizar((x) => { v.datos.rto = x; })),
    el('label', { className: 'verif-fila' }, el('span', {}, 'Fecha de vto.'), vto),
  );
  $('#verifSistemas').replaceChildren(...VERIFICACIONES.filter((x) => x.cats.includes(categoria)).map((x) =>
    filaOpciones(x.nombre, x.opciones, v.verif[x.id], actualizar((val) => { if (val) v.verif[x.id] = val; else delete v.verif[x.id]; }))));
  $('#verifNeumaticos').replaceChildren(...(dosRuedas ? NEUMATICOS_MOTO : NEUMATICOS).map((x) =>
    filaOpciones(x.nombre, ESTADOS_NEUMATICO, v.neumaticos[x.id], actualizar((val) => { if (val) v.neumaticos[x.id] = val; else delete v.neumaticos[x.id]; }))));
}

$('#selTipo').addEventListener('change', (e) => {
  const nuevoCat = VEHICULOS[e.target.value].piezas;
  const perdidos = veh().danos.filter((d) => !nuevoCat[d.pieza]);
  if (perdidos.length && !confirm(`El nuevo tipo de vehículo no tiene ${perdidos.length === veh().danos.length ? 'las piezas' : 'algunas piezas'} con daños registrados: se borrarán ${perdidos.length} daño(s). ¿Continuar?`)) {
    e.target.value = veh().tipo;
    return;
  }
  veh().tipo = e.target.value;
  borrarFotos(perdidos.flatMap((d) => d.fotos || [])).catch(() => {});
  veh().danos = veh().danos.filter((d) => nuevoCat[d.pieza]);
  guardar();
  cerrarPieza();
  renderTodo();
  cargarModelo();
});
document.querySelectorAll('[data-dato]').forEach((i) => i.addEventListener('input', () => {
  let val = i.value.trim();
  if (i.dataset.dato === 'patente') val = val.toUpperCase();
  veh().datos[i.dataset.dato] = val;
  guardar();
  renderVehiculos();
}));
$('#inObsVehiculo').addEventListener('input', (e) => { veh().observaciones = e.target.value; guardar(); });
$('#btnIrDanos').addEventListener('click', () => mostrarTab('danos'));
$('#btnQuitarVehiculo').addEventListener('click', () => {
  if (!confirm(`¿Quitar el Área ${veh().area} con su vehículo y todos sus daños?`)) return;
  borrarFotos(veh().danos.flatMap((d) => d.fotos || [])).catch(() => {});
  hecho.vehiculos.splice(hecho.activo, 1);
  hecho.activo = 0;
  guardar();
  cerrarPieza();
  renderTodo();
  mostrarTab(tabInicial());
  cargarModelo();
});

// ---------------------------------------------------------------------------
// 3 · Evidencias (Factor Ambiental del área)
// ---------------------------------------------------------------------------
function renderEvidencias() {
  const v = veh();
  $('#listaEvidencias').replaceChildren(...EVIDENCIAS.map((ev) => {
    const cb = el('input', { type: 'checkbox', checked: !!v.evidencias[ev.id] });
    cb.addEventListener('change', () => {
      if (cb.checked) v.evidencias[ev.id] = true; else delete v.evidencias[ev.id];
      guardar();
    });
    const info = el('button', { type: 'button', title: 'Ilustración y definición' }, 'ⓘ');
    info.addEventListener('click', () => abrirModal({ titulo: `${ev.nombre} (${ev.id})`, definicion: ev.def, svg: ILU_EVIDENCIAS[ev.id]?.() }));
    return el('li', {}, el('label', {}, cb, el('span', { className: 'cod' }, ev.id), ev.nombre), info);
  }));
  $('#inObsEvidencias').value = v.evidenciasObs || '';
}
$('#inObsEvidencias').addEventListener('input', (e) => { veh().evidenciasObs = e.target.value; guardar(); });


// ---------------------------------------------------------------------------
// Lugar del hecho (hoja de datos generales del acta: una vez por hecho)
// ---------------------------------------------------------------------------
const lugar = () => hecho.lugar;
let condicionalesLugar = []; // partes que se muestran según otra respuesta

/** Chips de una o varias opciones; tocar la opción elegida la desmarca. */
function chipsLugar(clave, opciones, { multi = false } = {}) {
  const cont = el('div', { className: 'chips' });
  const pintar = () => cont.querySelectorAll('.chip').forEach((c) => {
    const v = lugar()[clave];
    c.classList.toggle('activo', multi ? v.includes(c.dataset.valor) : v === c.dataset.valor);
  });
  for (const [id, op] of Object.entries(opciones)) {
    const b = el('button', { type: 'button', title: op.ayuda || '' }, typeof op === 'string' ? op : `${op.icono ? op.icono + ' ' : ''}${op.nombre}`);
    const chip = el('span', { className: 'chip' }, b);
    chip.dataset.valor = id;
    b.addEventListener('click', () => {
      const l = lugar();
      if (multi) l[clave] = l[clave].includes(id) ? l[clave].filter((x) => x !== id) : [...l[clave], id];
      else l[clave] = l[clave] === id ? '' : id;
      pintar();
      cambioLugar();
    });
    cont.append(chip);
  }
  pintar();
  return cont;
}

/** Tarjetas con ilustración (tipo y condición de la calzada, reductores). */
function tarjetasLugar(clave, opciones, ilustraciones, { multi = false, chicas = false } = {}) {
  const cont = el('div', { className: 'tarjetas' + (chicas ? ' chicas' : '') });
  const pintar = () => cont.querySelectorAll('.tarjeta').forEach((c) => {
    const v = lugar()[clave];
    const on = multi ? v.includes(c.dataset.valor) : v === c.dataset.valor;
    c.classList.toggle('activa', on);
    c.setAttribute('aria-pressed', String(on));
  });
  for (const [id, op] of Object.entries(opciones)) {
    const b = el('button', { type: 'button', className: 'tarjeta' },
      conSvg('tarjeta-ilu', ilustraciones[id]()), el('strong', {}, op.nombre));
    if (op.desc && !chicas) b.append(el('small', {}, op.desc));
    b.dataset.valor = id;
    b.addEventListener('click', () => {
      const l = lugar();
      if (multi) l[clave] = l[clave].includes(id) ? l[clave].filter((x) => x !== id) : [...l[clave], id];
      else l[clave] = l[clave] === id ? '' : id;
      pintar();
      cambioLugar();
    });
    cont.append(b);
  }
  pintar();
  return cont;
}

function textoLugar(clave, etiqueta, { placeholder = '', area = false, extra } = {}) {
  const input = el(area ? 'textarea' : 'input', { placeholder });
  if (area) input.rows = 3; else input.type = 'text';
  input.value = lugar()[clave] || '';
  input.dataset.lugar = clave;
  input.addEventListener('input', () => { lugar()[clave] = input.value; cambioLugar(false); });
  return el('label', { className: 'campo' }, etiqueta, extra ? el('span', { className: 'con-boton' }, input, extra) : input);
}

const rotulo = (texto, nodo, ayuda) => el('div', { className: 'campo' }, el('span', { className: 'rotulo' }, texto, ayuda ? el('small', {}, ` ${ayuda}`) : ''), nodo);
const bloque = (titulo, ...hijos) => el('section', { className: 'bloque-lugar' }, el('h4', {}, titulo), ...hijos);
function siLugar(nodo, visible) {
  condicionalesLugar.push({ nodo, visible });
  return nodo;
}

function cambioLugar(repintar = true) {
  guardar();
  for (const c of condicionalesLugar) c.nodo.hidden = !c.visible(lugar());
  if (repintar || lugarSinDatos(lugar()) !== !$('#tabsVehiculos .btn-lugar .cuenta')) renderVehiculos();
}

function botonGps() {
  const b = el('button', { type: 'button', className: 'btn-sec chico' }, '📍 GPS');
  b.addEventListener('click', () => {
    if (!navigator.geolocation) return toast('Este navegador no permite obtener la ubicación');
    b.disabled = true;
    b.textContent = '⏳';
    const fin = () => { b.disabled = false; b.textContent = '📍 GPS'; };
    navigator.geolocation.getCurrentPosition((p) => {
      const { latitude: la, longitude: lo, accuracy: ac } = p.coords;
      lugar().geo = `${la.toFixed(6)}, ${lo.toFixed(6)} (±${Math.round(ac)} m)`;
      const input = $('#formLugar [data-lugar="geo"]');
      if (input) input.value = lugar().geo;
      cambioLugar();
      fin();
      toast('Ubicación cargada (queda solo en este teléfono)');
    }, (e) => {
      fin();
      toast(e.code === 1 ? 'Permiso de ubicación denegado: habilitalo en el navegador' : 'No se pudo obtener la ubicación: probá al aire libre o cargala a mano');
    }, { enableHighAccuracy: true, timeout: 20000, maximumAge: 60000 });
  });
  return b;
}

function renderLugar() {
  condicionalesLugar = [];
  const esRuta = (l) => l.via === 'ruta' || l.via === 'autopista';
  $('#formLugar').replaceChildren(
    bloque('🛣️ Ubicación',
      rotulo('Ámbito', chipsLugar('ambito', AMBITOS)),
      textoLugar('localidad', 'Lugar', { placeholder: 'Ej.: Quilmes — Bernal' }),
      rotulo('Calle – Avenida – Autopista – Ruta – Otros', chipsLugar('via', VIAS)),
      textoLugar('viaNombre', 'Nombre de la vía', { placeholder: 'Ej.: Av. Calchaquí · Ruta Prov. 36' }),
      siLugar(rotulo('Jurisdicción de la ruta', chipsLugar('jurisdiccion', JURISDICCIONES)), esRuta),
      el('div', { className: 'grid-2' },
        textoLugar('altura', 'Altura / km', { placeholder: 'Ej.: 3500 · km 42,5' }),
        textoLugar('interseccion', 'Intersección', { placeholder: 'Ej.: y José Hernández' })),
      textoLugar('geo', 'Geolocalización', { placeholder: 'Latitud, longitud', extra: botonGps() })),
    bloque('🌤️ Clima, iluminación y preservación',
      rotulo('Clima', chipsLugar('clima', CLIMAS, { multi: true }), '(al momento del relevamiento)'),
      rotulo('Iluminación', el('div', { className: 'chips-dobles' }, chipsLugar('iluminacion', ILUMINACIONES), chipsLugar('iluminacionCond', CONDICIONES_ILUMINACION))),
      rotulo('Preservación', chipsLugar('preservacion', PRESERVACIONES), '(al arribo del grupo pericial)'),
      siLugar(textoLugar('preservacionObs', 'Observaciones de la preservación', { placeholder: 'Ej.: vehículos removidos antes del arribo' }), (l) => l.preservacion && l.preservacion !== 'completa')),
    bloque('🛤️ Calzada',
      rotulo('Estado de la calzada', chipsLugar('estadoCalzada', ESTADOS_CALZADA), '(para el tránsito de vehículos)'),
      rotulo('Tipo', tarjetasLugar('tipoCalzada', TIPOS_CALZADA, ILU_CALZADA)),
      siLugar(textoLugar('tipoCalzadaOtro', 'Otro tipo de calzada', { placeholder: 'Ej.: carpeta asfáltica sobre empedrado' }), (l) => l.tipoCalzada === 'otro'),
      rotulo('¿Seca, húmeda o mojada?', tarjetasLugar('condicion', CONDICIONES_CALZADA, ILU_CONDICION)),
      rotulo('Sobre la calzada', tarjetasLugar('sustancias', SUSTANCIAS, ILU_SUSTANCIA, { multi: true, chicas: true }), '(opcional, varias)'),
      rotulo('Particularidades de interés pericial', chipsLugar('particularidades', PARTICULARIDADES, { multi: true }), '(van a observaciones)')),
    bloque('🚦 Reductores, semáforos y señalización',
      rotulo('Reductor de velocidad', chipsLugar('reductor', { si: 'Sí', no: 'No' })),
      siLugar(el('div', {},
        rotulo('Tipo de reductor', tarjetasLugar('reductorTipos', REDUCTORES, ILU_REDUCTOR, { multi: true, chicas: true })),
        textoLugar('reductorOtro', 'Otro tipo', { placeholder: 'Opcional' })), (l) => l.reductor === 'si'),
      rotulo('Semáforos', chipsLugar('semaforos', { si: 'Sí', no: 'No' }), '(vehiculares y peatonales)'),
      siLugar(rotulo('Funcionamiento', chipsLugar('semaforosEstado', ESTADOS_SEMAFORO)), (l) => l.semaforos === 'si'),
      rotulo('Señalización', chipsLugar('senalizacion', { si: 'Sí', no: 'No' }), '(Anexo L, Ley 24.449)'),
      siLugar(rotulo('¿Cuál?', chipsLugar('senales', SENALES, { multi: true }), '(opcional)'), (l) => l.senalizacion === 'si'),
      siLugar(textoLugar('velocidadMax', 'Velocidad máxima señalizada (km/h)', { placeholder: 'Ej.: 40' }), (l) => l.senalizacion === 'si' && l.senales.includes('velocidad'))),
    bloque('📝 Observaciones del lugar',
      textoLugar('obs', 'Observaciones', { area: true, placeholder: 'Otras circunstancias del lugar de interés pericial' })),
  );
  $('#formLugar [data-lugar="velocidadMax"]').inputMode = 'numeric';
  for (const c of condicionalesLugar) c.nodo.hidden = !c.visible(lugar());
}
$('#btnLugarSiguiente').addEventListener('click', () => irArea(0));

// ---------------------------------------------------------------------------
// Cierre del hecho: control, daños por área, cotejo, acta y exportación
// ---------------------------------------------------------------------------
function renderCierre() {
  $('#inNumeroActaCierre').value = hecho.numeroActa || '';

  // Control antes de exportar
  const lista = pendientes(hecho);
  const cp = $('#pendientesActa');
  cp.classList.remove('oculto');
  cp.classList.toggle('ok', !lista.length);
  cp.replaceChildren(el('strong', {}, lista.length ? `✅ Control antes de exportar (${lista.length})` : '✅ Control antes de exportar: sin pendientes'));
  if (lista.length) cp.append(el('ul', {}, ...lista.map((p) => el('li', { className: p.nivel }, `${p.nivel === 'falta' ? 'Falta: ' : ''}${p.texto}`))));

  // Daños por área, con edición
  $('#cierreDanos').replaceChildren(...hecho.vehiculos.map((v, i) => {
    const ul = el('ul', { className: 'lista' });
    if (!v.danos.length) ul.append(el('li', { className: 'vacia' }, 'Sin daños registrados.'));
    ordenarDanos(v.danos).forEach((d) => ul.append(itemDano(d, v, (x) => { irArea(i, 'danos'); editarDano(x); })));
    const ir = el('button', { type: 'button', className: 'enlace' }, 'ir al área');
    ir.addEventListener('click', () => irArea(i, 'danos'));
    return el('div', { className: 'cierre-area' },
      el('div', { className: 'cierre-area-tit' }, el('strong', {}, `Área ${v.area} · ${VEHICULOS[v.tipo].nombre}${v.datos.patente ? ' · ' + v.datos.patente : ''}`), ir),
      ul);
  }));

  // Cotejo: solo con dos o más vehículos
  const hayCotejo = hecho.vehiculos.length > 1;
  $('#bloqueCotejo').classList.toggle('oculto', !hayCotejo);
  if (hayCotejo) renderCotejo();

  const nFotos = totalFotos();
  $('#btnExportarFotos').textContent = nFotos ? `📷 Exportar fotos (${nFotos})` : '📷 Exportar fotos (sin fotos)';
  $('#btnExportarFotos').disabled = !nFotos;

  // Opciones del acta
  const tc = hecho.prefs.tipoColision || 'determinar';
  document.querySelectorAll('input[name="tipoColision"]').forEach((r) => { r.checked = r.value === tc; });
  $('#chkMayus').checked = !!hecho.prefs.mayusculas;

  const { texto, sugerencias } = generarActa(hecho);
  $('#textoActa').textContent = texto;
  const caja = $('#sugerenciasActa');
  if (!sugerencias.length) return caja.classList.add('oculto');
  caja.classList.remove('oculto');
  caja.replaceChildren(el('strong', {}, '💡 Dinámica sugerida (no se copia al acta salvo que lo elijas arriba)'),
    el('ul', {}, ...sugerencias.map((s) => el('li', {}, s))));
}

function renderCotejo() {
  $('#cotejoFichas').replaceChildren(...hecho.vehiculos.map((v) => {
    const t = VEHICULOS[v.tipo];
    const lineas = lineasResumen(v.danos, catalogo(v));
    return el('article', { className: 'ficha' },
      el('h4', {}, `Área ${v.area}`),
      el('div', { className: 'ficha-sub' }, [t.nombre, v.datos.marca, v.datos.modelo, v.datos.patente].filter(Boolean).join(' · ')),
      conSvg('ficha-diagrama', diagramaVehiculo(v.danos)),
      lineas.length ? el('ul', {}, ...lineas.map((l) => el('li', {}, l))) : el('p', { className: 'nota' }, 'Sin impacto principal cargado.'));
  }));
  const { tipos, alturas } = analizarHecho(hecho.vehiculos.map((v) => ({ area: v.area, danos: v.danos, catalogo: catalogo(v) })));
  $('#cotejoAnalisis').replaceChildren(
    el('div', { className: 'sugerencias' },
      el('strong', {}, '🚗💥 Tipo de colisión compatible con los daños (Instructivo — López-Muñiz Goñi)'),
      tipos.length ? el('ul', {}, ...tipos.map((x) => el('li', {}, x))) : el('p', { className: 'nota' }, 'Sin datos suficientes: marcá el impacto principal de cada vehículo.')),
    el('div', { className: 'sugerencias' },
      el('strong', {}, '📏 Compatibilidad de alturas (± 10 cm)'),
      alturas.length ? el('ul', {}, ...alturas.map((x) => el('li', {}, x))) : el('p', { className: 'nota' }, 'Cargá la "altura desde el piso" en los daños del impacto principal de ambos vehículos.')));
}

document.querySelectorAll('input[name="tipoColision"]').forEach((r) => r.addEventListener('change', () => {
  hecho.prefs.tipoColision = r.value;
  guardar();
  renderCierre();
}));
$('#chkMayus').addEventListener('change', (e) => { hecho.prefs.mayusculas = e.target.checked; guardar(); renderCierre(); });
$('#inNumeroActaCierre').addEventListener('input', (e) => { hecho.numeroActa = e.target.value.trim(); guardar(); renderVehiculos(); });

async function copiar(texto) {
  try {
    await navigator.clipboard.writeText(texto);
  } catch {
    const ta = el('textarea', { value: texto });
    document.body.append(ta);
    ta.select();
    document.execCommand('copy');
    ta.remove();
  }
}
$('#btnCopiar').addEventListener('click', async () => {
  await copiar(generarActa(hecho).texto);
  toast('Texto copiado al portapapeles');
});
$('#btnCompartir').addEventListener('click', async () => {
  const text = generarActa(hecho).texto;
  if (navigator.share) {
    try { await navigator.share({ title: 'Borrador Acta A.R.A.', text }); } catch { /* cancelado */ }
  } else {
    await copiar(text);
    toast('Tu navegador no permite compartir: el texto se copió');
  }
});
$('#btnPdf').addEventListener('click', () => { if (!modoCierre) irCierre(); renderCierre(); window.print(); });

const nombreArchivo = (ext) => {
  const base = hecho.numeroActa ? `ARA_${hecho.numeroActa}` : `ARA_${new Date().toISOString().slice(0, 10)}`;
  return `${base.replace(/[^\w.-]+/g, '_')}.${ext}`;
};

/** Comparte un archivo (WhatsApp, Drive, mail…) o, si no se puede, lo descarga. */
async function entregarArchivo(contenido, nombre, tipo) {
  const archivo = new File([contenido], nombre, { type: tipo });
  if (navigator.canShare?.({ files: [archivo] })) {
    try {
      await navigator.share({ files: [archivo], title: nombre });
      return;
    } catch (e) {
      if (e.name === 'AbortError') return;
    }
  }
  const a = el('a', { href: URL.createObjectURL(archivo), download: nombre });
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 5000);
  toast(`Archivo ${nombre} descargado`);
}

function exportarTxt() {
  const { texto, sugerencias } = generarActa(hecho);
  let contenido = texto;
  if (sugerencias.length) contenido += `\n\n---\nSUGERENCIAS DE LA APP (NO TRANSCRIBIR, SOLO REFERENCIA):\n${sugerencias.map((s) => `- ${s}`).join('\n')}`;
  const lista = pendientes(hecho);
  if (lista.length) contenido += `\n\n---\nRECORDATORIOS / PENDIENTES (NO TRANSCRIBIR):\n${textoPendientes(lista)}`;
  entregarArchivo(contenido.replace(/\n/g, '\r\n'), nombreArchivo('txt'), 'text/plain');
}
$('#btnExportarTxt').addEventListener('click', exportarTxt);
$('#btnExportarTxtCierre').addEventListener('click', exportarTxt);
$('#btnExportarJson').addEventListener('click', () => {
  entregarArchivo(JSON.stringify(hecho, null, 1), nombreArchivo('json'), 'application/json');
});
$('#inImportar').addEventListener('change', async (e) => {
  const f = e.target.files[0];
  e.target.value = '';
  if (!f) return;
  try {
    const h = validarHecho(JSON.parse(await f.text()));
    if (!h) throw new Error('formato');
    if (!confirm(`¿Abrir el hecho importado${h.numeroActa ? ` (Acta ${h.numeroActa})` : ''}? El hecho actual se guarda en el historial.`)) return;
    abrirHecho(h);
    $('#modalHechos').close();
    toast('Respaldo importado');
  } catch {
    toast('El archivo no es un respaldo válido de la app');
  }
});

// ---------------------------------------------------------------------------
// Hechos: número de acta e historial
// ---------------------------------------------------------------------------
const hechoTieneDatos = (h) => !lugarSinDatos(h.lugar) || h.vehiculos.some((v) => v.danos.length || Object.values(v.datos).some(Boolean) || Object.keys(v.evidencias || {}).length);

function abrirHecho(nuevo) {
  if (hechoTieneDatos(hecho)) guardarEnHistorial(hecho);
  hecho = nuevo;
  modoCierre = false;
  modoLugar = false;
  document.body.classList.remove('modo-cierre', 'modo-lugar');
  guardar();
  cerrarPieza();
  renderTodo();
  renderHistorial();
  cargarModelo();
  if (hechoEnBlanco()) irLugar();
  else mostrarTab(tabInicial());
}

function renderHistorial() {
  $('#inNumeroActa').value = hecho.numeroActa || '';
  const lista = leerHistorial();
  const ul = $('#listaHistorial');
  if (!lista.length) return ul.replaceChildren(el('li', { className: 'vacia' }, 'Todavía no hay hechos guardados.'));
  ul.replaceChildren(...lista.map((h) => {
    const fecha = new Date(h.guardado).toLocaleString('es-AR', { dateStyle: 'short', timeStyle: 'short' });
    const actual = h.id === hecho.id;
    const abrir = el('button', { type: 'button', title: 'Abrir' }, actual ? '●' : '📂');
    abrir.disabled = actual;
    abrir.addEventListener('click', () => {
      if (!confirm(`¿Abrir el hecho ${h.numeroActa || 'sin número'}? El actual se guarda en el historial.`)) return;
      const copia = validarHecho(JSON.parse(JSON.stringify(h.hecho)));
      if (!copia) return toast('Ese hecho del historial está dañado y no se puede abrir');
      abrirHecho(copia);
      $('#modalHechos').close();
      toast('Hecho abierto');
    });
    const borrar = el('button', { type: 'button', title: 'Eliminar' }, '🗑');
    borrar.addEventListener('click', () => {
      if (!confirm(actual ? '¿Quitar este hecho del historial? (sigue abierto en la app)' : '¿Eliminar este hecho del historial y sus fotos?')) return;
      borrarDelHistorial(h.id);
      if (!actual) borrarFotosDeHecho(h.id).catch(() => {});
      renderHistorial();
    });
    return el('li', {}, el('div', { className: 'txt' },
      el('strong', {}, h.numeroActa ? `Acta ${h.numeroActa}` : 'Sin N° de acta'), actual ? ' (abierto)' : '', el('br'),
      el('small', {}, `${fecha} · Áreas ${h.vehiculos} · ${h.danos} daños`)), abrir, borrar);
  }));
}

$('#btnHechos').addEventListener('click', () => { renderHistorial(); $('#modalHechos').showModal(); });
$('#inNumeroActa').addEventListener('input', (e) => { hecho.numeroActa = e.target.value.trim(); guardar(); renderVehiculos(); });
$('#btnGuardarHist').addEventListener('click', () => {
  toast(guardarEnHistorial(hecho) ? 'Hecho guardado en el historial' : '⚠ No se pudo guardar');
  renderHistorial();
});
$('#btnNuevoHecho').addEventListener('click', () => {
  if (!confirm('¿Empezar un hecho nuevo? El actual queda guardado en el historial.')) return;
  const prefs = hecho.prefs;
  const nuevo = hechoVacio();
  nuevo.prefs = prefs;
  abrirHecho(nuevo);
  $('#modalHechos').close();
  toast('Hecho nuevo: empezá por el Lugar del hecho');
});

// ---------------------------------------------------------------------------
// Modal de referencia y guías
// ---------------------------------------------------------------------------
function abrirModal({ titulo, definicion, consejo, svg, extra, confirmar = false }) {
  const dlg = $('#modalRef');
  if (dlg.open) dlg.close();
  $('#refTitulo').textContent = titulo;
  $('#refDefinicion').textContent = definicion || '';
  $('#refConsejo').textContent = consejo ? `💡 ${consejo}` : '';
  $('#refConsejo').classList.toggle('oculto', !consejo);
  const ilu = $('#refIlustracion');
  ilu.classList.toggle('oculto', !svg);
  ilu.innerHTML = svg || ''; // SVG generado por la app
  $('#refExtra').replaceChildren(...(extra || []));
  $('#refNoMostrarWrap').classList.toggle('oculto', !confirmar);
  $('#refNoMostrar').checked = false;
  $('#refCancelar').classList.toggle('oculto', !confirmar);
  $('#refAceptar').textContent = confirmar ? 'Coincide · Aceptar' : 'Cerrar';
  dlg.returnValue = '';
  dlg.showModal();
  dlg.scrollTop = 0;
  return new Promise((res) => {
    dlg.addEventListener('close', () => {
      if (confirmar && $('#refNoMostrar').checked) { hecho.prefs.refAuto = false; guardar(); }
      res(dlg.returnValue === 'aceptar');
    }, { once: true });
  });
}

function mostrarReferencia(t, confirmar) {
  const d = TIPOS_DANO[t];
  const promesa = abrirModal({ titulo: d.nombre, definicion: d.definicion, consejo: d.consejo, svg: ILU_DANOS[t]?.(), confirmar, extra: [el('div', { id: 'refPropia', className: 'ref-propia' })] });
  pintarReferenciaPropia(t);
  return promesa;
}

/** Foto propia del perito como referencia de un tipo de daño (reemplaza la ilustración). */
async function pintarReferenciaPropia(t) {
  const cont = $('#refPropia');
  if (!cont) return;
  const ref = await leerReferencia(t).catch(() => null);
  const ilu = $('#refIlustracion');
  const input = el('input', { type: 'file', accept: 'image/*', hidden: true });
  input.addEventListener('change', async () => {
    const f = input.files[0];
    if (!f) return;
    await guardarReferencia(t, f);
    pedirPersistencia();
    toast('Tu foto quedó como referencia de este daño');
    pintarReferenciaPropia(t);
  });
  const elegir = el('label', { className: 'btn-sec chico archivo' }, ref ? '📷 Cambiar mi foto' : '📷 Usar mi foto como referencia', input);
  if (ref) {
    const url = URL.createObjectURL(ref.blob);
    ilu.classList.remove('oculto');
    ilu.replaceChildren(el('img', { src: url, alt: 'Referencia propia' }));
    const volver = el('button', { type: 'button', className: 'btn-sec chico' }, '↩ Volver a la ilustración');
    volver.addEventListener('click', async () => {
      await borrarReferencia(t);
      ilu.innerHTML = ILU_DANOS[t]?.() || '';
      pintarReferenciaPropia(t);
    });
    cont.replaceChildren(el('p', { className: 'nota' }, '📌 Mostrando tu foto de referencia (solo en este teléfono).'), el('div', { className: 'acciones' }, elegir, volver));
  } else {
    cont.replaceChildren(el('div', { className: 'acciones' }, elegir));
  }
}

function mostrarGuiaMagnitud() {
  const niveles = Object.entries(GUIA_MAGNITUD.niveles).map(([k, n]) => el('div', { className: 'nivel' },
    el('h4', {}, n.titulo),
    conSvg('ilustracion chica', ILU_MAGNITUD[k]()),
    el('p', {}, n.criterio),
    el('p', { className: 'nota' }, `Ej.: ${n.ejemplos}`)));
  abrirModal({ titulo: 'Guía de magnitud (orientativa)', extra: niveles, definicion: GUIA_MAGNITUD.fundamento });
}

function mostrarGuiaSentido() {
  const casos = GUIA_SENTIDO.casos.map(([k, txt]) => el('div', { className: 'nivel' },
    conSvg('ilustracion', ILU_SENTIDO[k]()),
    el('p', {}, txt)));
  abrirModal({ titulo: '¿Cómo determino el sentido?', extra: [el('p', { className: 'consejo' }, `💡 ${GUIA_SENTIDO.intro}`), ...casos] });
}

function mostrarGuiaOrigen() {
  const claves = GUIA_ORIGEN.claves.map(([k, txt]) => el('div', { className: 'nivel' },
    el('h4', {}, ORIGENES[k].nombre), el('p', {}, txt)));
  abrirModal({ titulo: '¿Cómo determino el origen?', extra: [el('p', { className: 'consejo' }, `💡 ${GUIA_ORIGEN.intro}`), ...claves] });
}

// ---------------------------------------------------------------------------
// Fotos de daños
// ---------------------------------------------------------------------------
const urlsFotos = new Map(); // id → objectURL (miniaturas ya cargadas)
async function urlFoto(id) {
  if (urlsFotos.has(id)) return urlsFotos.get(id);
  const f = await leerFoto(id).catch(() => null);
  const url = f ? URL.createObjectURL(f.blob) : null;
  urlsFotos.set(id, url);
  return url;
}
function miniatura(id, alQuitar) {
  const caja = el('div', { className: 'mini-foto' });
  urlFoto(id).then((url) => {
    caja.prepend(url ? el('img', { src: url, alt: 'Foto del daño', loading: 'lazy' }) : el('span', {}, 'Foto no disponible en este teléfono'));
  });
  if (alQuitar) {
    const x = el('button', { type: 'button', title: 'Quitar foto' }, '✕');
    x.addEventListener('click', alQuitar);
    caja.append(x);
  }
  return caja;
}

/** Botón "📷 Foto del daño" + miniaturas dentro de la solapa de una pieza. */
function bloqueFotos(p) {
  const input = el('input', { type: 'file', accept: 'image/*', multiple: true, hidden: true });
  input.setAttribute('capture', 'environment');
  input.addEventListener('change', async () => {
    const archivos = [...input.files];
    input.value = '';
    if (!archivos.length || !borrador) return;
    toast(archivos.length > 1 ? `Guardando ${archivos.length} fotos…` : 'Guardando foto…');
    for (const f of archivos) {
      try {
        const id = await guardarFoto(f, { hechoId: hecho.id, area: veh().area, pieza: p.id });
        p.fotos.push(id);
        borrador?.fotosTomadas.add(id);
      } catch (e) {
        console.error(e);
        toast('⚠ No se pudo guardar la foto (¿falta espacio en el teléfono?)');
      }
    }
    pedirPersistencia();
    renderFormulario();
  });
  const boton = el('label', { className: 'btn-sec chico archivo' }, `📷 Foto del daño${p.fotos.length ? ` (${p.fotos.length})` : ''}`, input);
  return el('div', { className: 'campo' },
    el('div', { className: 'leyenda-campo' }, 'Fotos ', el('small', {}, '(certifican el daño · quedan solo en el teléfono)')),
    el('div', { className: 'fotos' }, ...p.fotos.map((id) => miniatura(id, () => {
      p.fotos = p.fotos.filter((x) => x !== id);
      renderFormulario();
    })), boton));
}

function verFotos(d, cat) {
  abrirModal({
    titulo: `📷 ${cat[d.pieza]?.nombre || d.pieza}`,
    extra: [el('div', { className: 'fotos grandes' }, ...d.fotos.map((id) => miniatura(id)))],
  });
}

function totalFotos() {
  return hecho.vehiculos.reduce((n, v) => n + v.danos.reduce((m, d) => m + (d.fotos?.length || 0), 0), 0);
}

$('#btnExportarFotos').addEventListener('click', async () => {
  const archivos = [];
  const base = (hecho.numeroActa ? `ARA_${hecho.numeroActa}` : 'ARA').replace(/[^\w.-]+/g, '_');
  for (const v of hecho.vehiculos) {
    for (const d of v.danos) {
      for (const [i, id] of (d.fotos || []).entries()) {
        const f = await leerFoto(id).catch(() => null);
        if (f) archivos.push(new File([f.blob], `${base}_Area${v.area}_${d.pieza}_${i + 1}.jpg`, { type: 'image/jpeg' }));
      }
    }
  }
  if (!archivos.length) return toast('No hay fotos de daños en este hecho');
  if (navigator.canShare?.({ files: archivos })) {
    try { await navigator.share({ files: archivos, title: `Fotos ${base}` }); return; } catch (e) { if (e.name === 'AbortError') return; }
  }
  for (const f of archivos) {
    const a = el('a', { href: URL.createObjectURL(f), download: f.name });
    document.body.append(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 5000);
  }
  toast(`${archivos.length} foto(s) descargada(s)`);
});

// ---------------------------------------------------------------------------
// N° de acta sugerido: 44 + dependencia + número correlativo + año (Instructivo, Anexo I)
// ---------------------------------------------------------------------------
const CLAVE_PERFIL = 'sgvial.perfil';
const leerPerfil = () => { try { return JSON.parse(localStorage.getItem(CLAVE_PERFIL) || '{}'); } catch { return {}; } };
const guardarPerfil = (p) => { try { localStorage.setItem(CLAVE_PERFIL, JSON.stringify(p)); } catch { /* sin almacenamiento */ } };

function sugerirNumeroActa() {
  const dep = (leerPerfil().dependencia || '').replace(/\D/g, '');
  if (!dep) {
    $('#modalHechos').open || $('#btnHechos').click();
    $('#inDependencia').focus();
    return toast('Cargá primero el código de dependencia (ej.: 08 para La Plata)');
  }
  const anio = new Date().getFullYear();
  const prefijo = `44${dep.padStart(2, '0')}`;
  const usados = [hecho, ...leerHistorial().map((h) => h.hecho)]
    .map((h) => (h?.numeroActa || '').match(new RegExp(`^${prefijo}-(\\d+)-${anio}$`)))
    .filter(Boolean).map((m) => Number(m[1]));
  const siguiente = (usados.length ? Math.max(...usados) : 0) + 1;
  hecho.numeroActa = `${prefijo}-${String(siguiente).padStart(5, '0')}-${anio}`;
  guardar();
  $('#inNumeroActa').value = hecho.numeroActa;
  $('#inNumeroActaCierre').value = hecho.numeroActa;
  renderVehiculos();
  if (modoCierre) renderCierre();
  toast(`N° sugerido: ${hecho.numeroActa} (verificá el correlativo de tu dependencia)`);
}
document.querySelectorAll('[data-sugerir-acta]').forEach((b) => b.addEventListener('click', sugerirNumeroActa));
$('#inDependencia').value = leerPerfil().dependencia || '';
$('#inDependencia').addEventListener('input', (e) => guardarPerfil({ ...leerPerfil(), dependencia: e.target.value.replace(/\D/g, '') }));

// ---------------------------------------------------------------------------
// Bienvenida, ayuda, novedades y compartir la app
// ---------------------------------------------------------------------------
const CLAVE_BIENVENIDA = 'sgvial.bienvenida';
const CLAVE_VERSION = 'sgvial.version';
const leerLS = (k) => { try { return localStorage.getItem(k); } catch { return null; } };
const escribirLS = (k, v) => { try { localStorage.setItem(k, v); } catch { /* sin almacenamiento */ } };

let paso = 0;
function mostrarBienvenida() {
  paso = 0;
  pintarPaso();
  const dlg = $('#modalBienvenida');
  if (!dlg.open) dlg.showModal();
}
function pintarPaso() {
  const p = BIENVENIDA[paso];
  $('#bvIcono').textContent = p.icono;
  $('#bvTitulo').textContent = p.titulo;
  $('#bvTexto').textContent = p.texto;
  $('#bvNota').textContent = p.nota || '';
  $('#bvNota').classList.toggle('oculto', !p.nota);
  $('#bvPuntos').replaceChildren(...BIENVENIDA.map((_, i) => el('i', { className: i === paso ? 'activo' : '' })));
  $('#bvSiguiente').textContent = paso === BIENVENIDA.length - 1 ? 'Empezar ✓' : 'Siguiente →';
  $('#bvSaltar').classList.toggle('oculto', paso === BIENVENIDA.length - 1);
}
function cerrarBienvenida() {
  escribirLS(CLAVE_BIENVENIDA, '1');
  escribirLS(CLAVE_VERSION, VERSION_APP); // quien recién conoce la app no necesita las novedades
  $('#modalBienvenida').close();
}
$('#bvSiguiente').addEventListener('click', () => {
  if (paso < BIENVENIDA.length - 1) { paso++; pintarPaso(); } else cerrarBienvenida();
});
$('#bvSaltar').addEventListener('click', cerrarBienvenida);
$('#modalBienvenida').addEventListener('cancel', () => escribirLS(CLAVE_BIENVENIDA, '1'));

function mostrarNovedades() {
  escribirLS(CLAVE_VERSION, VERSION_APP);
  abrirModal({
    titulo: `🆕 Novedades — versión ${VERSION_APP}`,
    extra: NOVEDADES.map((n) => el('div', { className: 'nivel' },
      el('h4', {}, `Versión ${n.version} · ${n.fecha}`),
      el('ul', {}, ...n.cambios.map((c) => el('li', {}, c))))),
  });
}

function compartirApp() {
  const link = el('a', { href: URL_APP, target: '_blank', rel: 'noopener' }, URL_APP);
  const enviar = el('button', { type: 'button', className: 'btn-pri' }, '↗ Enviar el link');
  enviar.addEventListener('click', async () => {
    const datos = { title: 'SGVial · Sistema Guía Vial', text: 'Ayuda memoria para el Acta A.R.A. Abrilo e instalalo:', url: URL_APP };
    if (navigator.share) { try { await navigator.share(datos); } catch { /* cancelado */ } } else { await copiar(URL_APP); toast('Link copiado'); }
  });
  abrirModal({
    titulo: '📲 Compartir la app',
    definicion: 'El otro perito escanea el QR (o abre el link) y elige "Instalar app" o "Agregar a pantalla de inicio".',
    extra: [el('div', { className: 'qr' }, el('img', { src: 'img/qr-app.svg', alt: 'Código QR de SGVial' })), el('p', { className: 'link-app' }, link), enviar],
  });
}

$('#btnAyuda').addEventListener('click', () => {
  $('#listaFaq').replaceChildren(...FAQ.map(([q, r]) => el('details', {}, el('summary', {}, q), el('p', {}, r))));
  $('#acercaDe').textContent = `SGVial · Sistema Guía Vial — versión ${VERSION_APP}. Herramienta de apoyo basada en el Instructivo de Actuación de Accidentología Vial (2023), la clasificación de colisiones de López-Muñiz Goñi y la Ley Nacional de Tránsito 24.449. No reemplaza el criterio del perito. Los datos quedan solo en este teléfono.`;
  $('#modalAyuda').showModal();
});
$('#btnVerBienvenida').addEventListener('click', () => { $('#modalAyuda').close(); mostrarBienvenida(); });
$('#btnMisDatos').addEventListener('click', () => { $('#modalAyuda').close(); mostrarRegistro(false); });

// ---------------------------------------------------------------------------
// Registro de usuario (obligatorio la primera vez; solo datos del perito)
// ---------------------------------------------------------------------------
const CAMPOS_REGISTRO = { jerarquia: '#regJerarquia', nombre: '#regNombre', legajo: '#regLegajo', dependencia: '#regDependencia', contacto: '#regContacto' };
let registroInicial = false;

function mostrarRegistro(inicial) {
  registroInicial = inicial;
  const u = usuario() || {};
  Object.entries(CAMPOS_REGISTRO).forEach(([k, sel]) => { $(sel).value = u[k] || ''; });
  $('#regAcepto').checked = !inicial;
  $('#regAviso').textContent = `Acepto que estos datos se envíen a ${RESPONSABLE_REGISTRO} solo para el registro de usuarios de SGVial. No se envía ningún dato de los hechos, daños ni fotos.`;
  $('#regTitulo').textContent = inicial ? 'Registro de usuario' : '👤 Mis datos de usuario';
  $('#regIntro').textContent = inicial ? 'Para usar SGVial registrate una sola vez. Si no tenés señal, se envía después automáticamente.' : 'Podés corregir tus datos: se vuelven a enviar.';
  $('#regCancelar').classList.toggle('oculto', inicial);
  $('#btnRegistrar').textContent = inicial ? 'Registrarme y empezar' : 'Guardar mis datos';
  const dlg = $('#modalRegistro');
  if (!dlg.open) dlg.showModal();
}

$('#modalRegistro').addEventListener('cancel', (e) => { if (registroInicial) e.preventDefault(); });
$('#regCancelar').addEventListener('click', () => $('#modalRegistro').close());
$('#formRegistro').addEventListener('submit', async (e) => {
  e.preventDefault();
  const datos = Object.fromEntries(Object.entries(CAMPOS_REGISTRO).map(([k, sel]) => [k, $(sel).value.trim()]));
  const falta = Object.entries(datos).find(([, v]) => !v);
  if (falta) return toast('Completá todos los datos');
  if (!$('#regAcepto').checked) return toast('Tenés que aceptar el aviso para registrarte');
  guardarUsuario(datos);
  $('#modalRegistro').close();
  const enviado = await sincronizarRegistro();
  toast(enviado ? '✅ Registro enviado' : 'Registro guardado: se enviará cuando haya señal');
  registrarIngreso().catch(() => {});
  if (registroInicial && !leerLS(CLAVE_BIENVENIDA)) mostrarBienvenida();
});
$('#btnVerNovedades').addEventListener('click', () => { $('#modalAyuda').close(); mostrarNovedades(); });
$('#btnCompartirApp').addEventListener('click', () => { $('#modalAyuda').close(); compartirApp(); });

// ---------------------------------------------------------------------------
// General
// ---------------------------------------------------------------------------
function mostrarTab(nombre) {
  document.querySelectorAll('#pestanasArea button').forEach((b) => b.classList.toggle('activa', b.dataset.tab === nombre));
  document.querySelectorAll('.tab').forEach((t) => t.classList.toggle('oculto', t.id !== `tab-${nombre}`));
  if (nombre === 'cierre') renderCierre();
  if (nombre === 'lugar') renderLugar();
}
document.querySelectorAll('#pestanasArea button').forEach((b) => b.addEventListener('click', () => mostrarTab(b.dataset.tab)));

let toastTimer;
function toast(msg) {
  const t = $('#toast');
  t.textContent = msg;
  t.classList.add('visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('visible'), 2800);
}

function renderTodo() {
  renderVehiculos();
  renderDanos();
  renderVehiculo();
  renderEvidencias();
}

renderTodo();
if (hechoEnBlanco()) irLugar();
else mostrarTab(tabInicial());
cargarModelo();

// Primer uso: registro → bienvenida. Después: novedades si hay versión nueva.
if (!usuario()) mostrarRegistro(true);
else if (!leerLS(CLAVE_BIENVENIDA)) mostrarBienvenida();
else if (leerLS(CLAVE_VERSION) !== VERSION_APP) mostrarNovedades();
sincronizarRegistro().then(() => registrarIngreso()).catch(() => {});
addEventListener('online', () => { sincronizarRegistro().then(() => registrarIngreso()).catch(() => {}); });

try {
  if ('serviceWorker' in navigator && location.protocol !== 'file:') {
    navigator.serviceWorker.register('./sw.js').catch((e) => console.warn('Service worker:', e));
  }
} catch (e) {
  // Safari con cookies/datos de sitios bloqueados: sin service worker la app igual funciona (con señal)
  console.warn('Service worker no disponible:', e);
}


// Acceso para pruebas automatizadas
window.__apv = { get hecho() { return hecho; }, elegirPieza, visor, irCierre, irArea, irLugar, mostrarBienvenida };
window.__sgvialLista = true;
// Arrancó bien: se quita un aviso de "tardando" y se permite una nueva auto-reparación en el futuro
(() => {
  const aviso = document.getElementById('errorApp');
  if (aviso && aviso.classList.contains('suave')) aviso.hidden = true;
  try { sessionStorage.removeItem('sgvialAutoReparacion'); } catch { /* sin almacenamiento */ }
})();
