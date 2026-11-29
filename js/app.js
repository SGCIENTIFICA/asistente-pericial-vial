// Controlador principal de la interfaz.

import { Visor3D } from './visor3d.js';
import { VEHICULOS, VERIFICACIONES, NEUMATICOS, NEUMATICOS_MOTO, ESTADOS_NEUMATICO } from './data/vehiculos.js';
import { zonaDesdeNormal } from './data/piezas.js';
import { TIPOS_DANO, DANOS_POR_TIPO, ORIGENES, MAGNITUDES, SENTIDOS, OPUESTOS, GUIA_MAGNITUD } from './data/danos.js';
import { EVIDENCIAS } from './data/evidencias.js';
import { ILU_DANOS, ILU_EVIDENCIAS, ILU_MAGNITUD } from './data/ilustraciones.js';
import { ZONAS, SECTORES, sectorDesdePunto, sentidoSugerido, sugerenciasVehiculo, analizarHecho } from './reglas.js';
import { generarActa, describirDano, etiquetaSector } from './acta.js';
import { diagramaVehiculo, lineasResumen } from './cotejo.js';
import { pendientes, textoPendientes } from './pendientes.js';
import {
  cargarHecho, guardarHecho, hechoVacio, vehiculoVacio,
  leerHistorial, guardarEnHistorial, borrarDelHistorial, validarHecho,
} from './almacen.js';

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

let hecho = cargarHecho();
let borrador = null; // daño en edición (una o varias piezas)
const veh = () => hecho.vehiculos[hecho.activo];
const def = () => VEHICULOS[veh().tipo];
const catalogo = (v = veh()) => VEHICULOS[v.tipo].piezas;
const guardar = () => { if (!guardarHecho(hecho)) toast('⚠ No se pudo guardar en el teléfono'); };

// ---------------------------------------------------------------------------
// Visor 3D
// ---------------------------------------------------------------------------
const visor = new Visor3D($('#visor'), { onPieza: elegirPieza });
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
}

// ---------------------------------------------------------------------------
// Vehículos del hecho (Área A, B, C…)
// ---------------------------------------------------------------------------
function renderVehiculos() {
  const nav = $('#tabsVehiculos');
  nav.replaceChildren();
  hecho.vehiculos.forEach((v, i) => {
    const b = el('button', { className: i === hecho.activo ? 'activa' : '' },
      `${VEHICULOS[v.tipo].icono} Área ${v.area}${v.datos.patente ? ' · ' + v.datos.patente : ''}`);
    if (v.danos.length) b.append(el('span', { className: 'cuenta' }, String(v.danos.length)));
    b.addEventListener('click', () => cambiarVehiculo(i));
    nav.append(b);
  });
  const mas = el('button', {}, '＋ Vehículo');
  mas.addEventListener('click', agregarVehiculo);
  nav.append(mas);
  $('#areaActual').textContent = `Área ${veh().area}`;
  $('#subtituloHecho').textContent = hecho.numeroActa ? `Acta N° ${hecho.numeroActa}` : 'Ayuda memoria · Acta A.R.A.';
}

function cambiarVehiculo(i) {
  if (i === hecho.activo) return;
  hecho.activo = i;
  guardar();
  cerrarPieza();
  renderTodo();
  cargarModelo();
}

function agregarVehiculo() {
  const usadas = new Set(hecho.vehiculos.map((v) => v.area));
  const area = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('').find((l) => !usadas.has(l));
  hecho.vehiculos.push(vehiculoVacio(area));
  cambiarVehiculo(hecho.vehiculos.length - 1);
  toast(`Vehículo del Área ${area} agregado`);
}

// ---------------------------------------------------------------------------
// Formulario de daño (una o varias piezas)
// ---------------------------------------------------------------------------
function nuevaPieza(id, punto, normal) {
  let zona = catalogo()[id].zona;
  if (zona === 'auto') zona = zonaDesdeNormal(normal);
  return { id, zona, sector: sectorDesdePunto(zona, punto, visor.limites), punto: punto ? { x: punto.x, y: punto.y, z: punto.z } : null };
}

/** Sentido sugerido combinando las zonas seleccionadas (máx. 2, sin opuestos). */
function sentidosDeZonas(piezas) {
  let s = [];
  for (const p of piezas) {
    for (const k of sentidoSugerido(p.zona)) {
      if (s.includes(k) || s.includes(OPUESTOS[k])) continue;
      s.push(k);
    }
  }
  return s.slice(0, 2);
}

function elegirPieza({ id, punto, normal }) {
  if (!catalogo()[id]) return;
  if (borrador && !borrador.editId) {
    // Selección múltiple: tocar otra pieza la suma; tocar una ya elegida la quita
    const i = borrador.piezas.findIndex((p) => p.id === id);
    if (i >= 0) borrador.piezas.splice(i, 1);
    else borrador.piezas.push(nuevaPieza(id, punto, normal));
    if (!borrador.piezas.length) return cerrarPieza();
    if (borrador.sentidosAuto) borrador.sentidos = sentidosDeZonas(borrador.piezas);
  } else if (borrador?.editId) {
    borrador.piezas = [nuevaPieza(id, punto, normal)];
  } else {
    const p = nuevaPieza(id, punto, normal);
    const principales = veh().danos.filter((d) => d.origen === 'principal');
    borrador = {
      editId: null,
      piezas: [p],
      tipos: new Set(),
      // Sugerencia: el primer daño (o los de la misma zona) suele ser el impacto principal
      origen: !principales.length || principales.some((d) => d.zona === p.zona) ? 'principal' : null,
      magnitud: null,
      sentidos: sentidoSugerido(p.zona),
      sentidosAuto: true,
      altura: '',
      obs: '',
    };
  }
  visor.seleccionar(borrador.piezas);
  mostrarTab('danos');
  renderFormulario();
}

function editarDano(d) {
  borrador = {
    editId: d.id,
    piezas: [{ id: d.pieza, zona: d.zona, sector: d.sector, punto: d.punto ? { x: d.punto[0], y: d.punto[1], z: d.punto[2] } : null }],
    tipos: new Set(d.tipos),
    origen: d.origen,
    magnitud: d.magnitud,
    sentidos: [...d.sentidos],
    sentidosAuto: false,
    altura: d.altura || '',
    obs: d.obs || '',
  };
  visor.seleccionar(borrador.piezas);
  mostrarTab('danos');
  renderFormulario();
}

function cerrarPieza() {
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

/** Tipos de daño posibles para las piezas elegidas (unión, en orden). */
function tiposPosibles() {
  const vistos = new Set();
  for (const p of borrador.piezas) DANOS_POR_TIPO[catalogo()[p.id].tipo].forEach((t) => vistos.add(t));
  return [...vistos];
}

function renderFormulario() {
  if (!borrador) return cerrarPieza();
  const cat = catalogo();
  $('#sinPieza').classList.add('oculto');
  $('#formDano').classList.remove('oculto');
  document.body.classList.add('editando');
  const n = borrador.piezas.length;
  $('#piezaTitulo').textContent = borrador.editId ? 'Editando daño' : n === 1 ? 'Pieza seleccionada' : `${n} piezas seleccionadas`;
  $('#piezaZona').textContent = borrador.editId ? 'Tocá otra pieza para cambiarla' : 'Tocá otra pieza para sumarla · tocá de nuevo para quitarla';
  $('#btnAgregar').textContent = borrador.editId ? '💾 Guardar cambios' : n > 1 ? `➕ Agregar daño a ${n} piezas` : '➕ Agregar daño';

  // Piezas con su zona y sector A.R.A. (corregible)
  $('#piezasSel').replaceChildren(...borrador.piezas.map((p) => {
    const sel = el('select', { title: 'Sector A.R.A.' });
    const opciones = SECTORES[ZONAS[p.zona].tipoSector];
    sel.append(...Object.entries(opciones).map(([k, v]) => el('option', { value: k, selected: k === p.sector }, v)));
    sel.addEventListener('change', () => { p.sector = sel.value; });
    const quitar = el('button', { type: 'button', title: 'Quitar', className: 'quitar' }, '✕');
    quitar.addEventListener('click', () => {
      borrador.piezas = borrador.piezas.filter((x) => x !== p);
      if (!borrador.piezas.length) return cerrarPieza();
      visor.seleccionar(borrador.piezas);
      renderFormulario();
    });
    // Las piezas centrales (zona 'auto') permiten corregir la zona
    let zonaEl = el('small', {}, ZONAS[p.zona].nombre);
    if (cat[p.id].zona === 'auto') {
      zonaEl = el('select', { className: 'sel-zona', title: 'Zona A.R.A.' },
        ...Object.entries(ZONAS).map(([k, z]) => el('option', { value: k, selected: k === p.zona }, z.nombre)));
      zonaEl.addEventListener('change', () => {
        p.zona = zonaEl.value;
        p.sector = Object.keys(SECTORES[ZONAS[p.zona].tipoSector])[1];
        if (borrador.sentidosAuto) borrador.sentidos = sentidosDeZonas(borrador.piezas);
        renderFormulario();
      });
    }
    return el('div', { className: 'pieza-fila' },
      el('div', {}, el('strong', {}, cat[p.id].nombre), zonaEl),
      sel, borrador.piezas.length > 1 ? quitar : '');
  }));

  // Tipos de daño
  $('#chipsTipos').replaceChildren(...tiposPosibles().map((t) => chip(
    TIPOS_DANO[t].nombre, borrador.tipos.has(t), () => alternarTipo(t), () => mostrarReferencia(t, false),
  )));

  // Origen
  $('#chipsOrigen').replaceChildren(...Object.entries(ORIGENES).map(([k, o]) => chip(
    o.nombre, borrador.origen === k, () => { borrador.origen = k; renderFormulario(); },
    () => abrirModal({ titulo: o.nombre, definicion: o.definicion }),
  )));

  // Magnitud (tocar de nuevo para quitar)
  $('#chipsMagnitud').replaceChildren(...Object.keys(MAGNITUDES).map((k) => chip(
    mayus1(k), borrador.magnitud === k,
    () => { borrador.magnitud = borrador.magnitud === k ? null : k; renderFormulario(); },
  )));

  // Sentido (hasta 2, sin opuestos)
  $('#chipsSentido').replaceChildren(...Object.entries(SENTIDOS).map(([k, v]) => chip(
    mayus1(v), borrador.sentidos.includes(k), () => alternarSentido(k),
  )));

  $('#inAltura').value = borrador.altura || '';
  $('#inObs').value = borrador.obs || '';
}

async function alternarTipo(t) {
  if (borrador.tipos.has(t)) {
    borrador.tipos.delete(t);
    return renderFormulario();
  }
  borrador.tipos.add(t);
  renderFormulario();
  if (hecho.prefs.refAuto) {
    const ok = await mostrarReferencia(t, true);
    if (!ok) { borrador.tipos.delete(t); renderFormulario(); }
  }
}

function alternarSentido(k) {
  let s = borrador.sentidos;
  if (s.includes(k)) s = s.filter((x) => x !== k);
  else {
    s = s.filter((x) => x !== OPUESTOS[k]);
    s = [...s, k].slice(-2);
  }
  borrador.sentidos = s;
  borrador.sentidosAuto = false;
  renderFormulario();
}

$('#inAltura').addEventListener('input', (e) => { borrador.altura = e.target.value; });
$('#inObs').addEventListener('input', (e) => { borrador.obs = e.target.value; });
$('#btnCancelarPieza').addEventListener('click', cerrarPieza);
$('#btnGuiaMagnitud').addEventListener('click', mostrarGuiaMagnitud);

$('#formDano').addEventListener('submit', (e) => {
  e.preventDefault();
  if (!borrador.tipos.size) return toast('Marcá al menos un tipo de daño');
  if (!borrador.origen) return toast('Indicá el origen del daño');
  const cat = catalogo();
  const lista = veh().danos;
  const omitidas = [];
  let agregados = 0;
  for (const p of borrador.piezas) {
    // Cada pieza recibe solo los tipos de daño que le corresponden
    const validos = [...borrador.tipos].filter((t) => DANOS_POR_TIPO[cat[p.id].tipo].includes(t));
    if (!validos.length) { omitidas.push(cat[p.id].nombre); continue; }
    const d = {
      id: borrador.editId || crypto.randomUUID?.() || `${Date.now()}-${agregados}`,
      pieza: p.id,
      zona: p.zona,
      sector: p.sector,
      tipos: validos,
      origen: borrador.origen,
      magnitud: borrador.magnitud,
      sentidos: [...borrador.sentidos],
      altura: borrador.altura,
      obs: borrador.obs.trim(),
      punto: p.punto ? [p.punto.x, p.punto.y, p.punto.z].map((n) => +n.toFixed(3)) : null,
    };
    const i = lista.findIndex((x) => x.id === d.id);
    if (i >= 0) lista[i] = d; else lista.push(d);
    agregados++;
  }
  if (!agregados) return toast('Ningún tipo de daño marcado corresponde a esas piezas');
  guardar();
  const msg = borrador.editId ? 'Cambios guardados' : agregados > 1 ? `${agregados} daños agregados` : 'Daño agregado';
  toast(omitidas.length ? `${msg} · sin tipo válido: ${omitidas.join(', ')}` : msg);
  cerrarPieza();
  renderDanos();
  renderVehiculos();
  pintarDanadas();
});

// ---------------------------------------------------------------------------
// Lista de daños y sugerencias
// ---------------------------------------------------------------------------
function renderDanos() {
  const ul = $('#listaDanos');
  const v = veh();
  const cat = catalogo();
  ul.replaceChildren();
  if (!v.danos.length) {
    ul.append(el('li', { className: 'vacia' }, 'Todavía no hay daños registrados en este vehículo.'));
  }
  const orden = Object.keys(ORIGENES);
  [...v.danos].sort((a, b) => orden.indexOf(a.origen) - orden.indexOf(b.origen)).forEach((d) => {
    const li = el('li', { className: d.origen === 'principal' ? 'principal' : d.origen === 'preexistente' ? 'preexistente' : '' });
    const txt = el('div', { className: 'txt' },
      el('span', { className: 'etq' }, `${ORIGENES[d.origen].nombre} · ${etiquetaSector(d.zona, d.sector)}`),
      el('br'),
      describirDano(d, cat));
    const editar = el('button', { type: 'button', title: 'Editar' }, '✏️');
    editar.addEventListener('click', () => editarDano(d));
    const borrar = el('button', { type: 'button', title: 'Eliminar' }, '🗑');
    borrar.addEventListener('click', () => {
      if (!confirm('¿Eliminar este daño?')) return;
      v.danos = v.danos.filter((x) => x.id !== d.id);
      guardar();
      renderDanos();
      renderVehiculos();
      pintarDanadas();
    });
    li.append(txt, editar, borrar);
    ul.append(li);
  });

  const caja = $('#sugerencias');
  const resumen = lineasResumen(v.danos, cat);
  const sug = sugerenciasVehiculo(v.danos, cat);
  if (!resumen.length && !sug.length) return caja.classList.add('oculto');
  caja.classList.remove('oculto');
  caja.replaceChildren(el('strong', {}, '💡 Sugerencia (a verificar por el perito)'),
    el('ul', {}, ...[...resumen, ...sug].map((s) => el('li', {}, s))));
}

// ---------------------------------------------------------------------------
// Pestaña Vehículo
// ---------------------------------------------------------------------------
/** Fila de opciones excluyentes; tocar la opción marcada la desmarca. */
function filaOpciones(nombre, opciones, valor, alCambiar) {
  return el('div', { className: 'verif-fila' },
    el('span', {}, nombre),
    el('div', { className: 'chips' }, ...opciones.map((o) => chip(mayus1(o), valor === o, () => alCambiar(valor === o ? '' : o)))));
}

function renderVehiculo() {
  const v = veh();
  v.verif ??= {};
  v.neumaticos ??= {};
  $('#selTipo').replaceChildren(...Object.entries(VEHICULOS).map(([k, t]) => el('option', {
    value: k, selected: k === v.tipo, disabled: !t.disponible,
  }, `${t.icono} ${t.nombre}${t.disponible ? '' : ' — próximamente'}`)));
  document.querySelectorAll('[data-dato]').forEach((i) => { i.value = v.datos[i.dataset.dato] || ''; });
  $('#inObsVehiculo').value = v.observaciones || '';
  $('#btnQuitarVehiculo').classList.toggle('oculto', hecho.vehiculos.length < 2);

  const actualizar = (fn) => (val) => { fn(val); guardar(); renderVehiculo(); };
  const vto = el('input', { type: 'text', value: v.datos.vto || '', placeholder: 'MM/AAAA' });
  vto.addEventListener('input', () => { v.datos.vto = vto.value.trim(); guardar(); });
  $('#verifDocs').replaceChildren(
    filaOpciones('VTV', ['sí', 'no'], v.datos.vtv, actualizar((x) => { v.datos.vtv = x; })),
    filaOpciones('RTO', ['sí', 'no'], v.datos.rto, actualizar((x) => { v.datos.rto = x; })),
    el('label', { className: 'verif-fila' }, el('span', {}, 'Fecha de vto.'), vto),
  );
  const { dosRuedas, categoria } = VEHICULOS[v.tipo];
  $('#verifDocs').classList.toggle('oculto', categoria === 'bici');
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
$('#btnQuitarVehiculo').addEventListener('click', () => {
  if (!confirm(`¿Quitar el vehículo del Área ${veh().area} y todos sus daños?`)) return;
  hecho.vehiculos.splice(hecho.activo, 1);
  hecho.activo = 0;
  guardar();
  cerrarPieza();
  renderTodo();
  cargarModelo();
});

// ---------------------------------------------------------------------------
// Pestaña Evidencias (Factor Ambiental)
// ---------------------------------------------------------------------------
function renderEvidencias() {
  $('#listaEvidencias').replaceChildren(...EVIDENCIAS.map((ev) => {
    const cb = el('input', { type: 'checkbox', checked: !!hecho.evidencias[ev.id] });
    cb.addEventListener('change', () => {
      if (cb.checked) hecho.evidencias[ev.id] = true; else delete hecho.evidencias[ev.id];
      guardar();
    });
    const info = el('button', { type: 'button', title: 'Ilustración y definición' }, 'ⓘ');
    info.addEventListener('click', () => abrirModal({
      titulo: `${ev.nombre} (${ev.id})`, definicion: ev.def, svg: ILU_EVIDENCIAS[ev.id]?.(),
    }));
    return el('li', {}, el('label', {}, cb, el('span', { className: 'cod' }, ev.id), ev.nombre), info);
  }));
  $('#inObsEvidencias').value = hecho.evidenciasObs || '';
}
$('#inObsEvidencias').addEventListener('input', (e) => { hecho.evidenciasObs = e.target.value; guardar(); });

// ---------------------------------------------------------------------------
// Pestaña Cotejo
// ---------------------------------------------------------------------------
function renderCotejo() {
  $('#cotejoFichas').replaceChildren(...hecho.vehiculos.map((v) => {
    const t = VEHICULOS[v.tipo];
    const lineas = lineasResumen(v.danos, catalogo(v));
    const ficha = el('article', { className: 'ficha' },
      el('h4', {}, `Área ${v.area}`),
      el('div', { className: 'ficha-sub' }, [t.nombre, v.datos.marca, v.datos.modelo, v.datos.patente].filter(Boolean).join(' · ')),
      conSvg('ficha-diagrama', diagramaVehiculo(v.danos)),
      el('div', { className: 'ficha-sub' }, `${v.danos.length} daño${v.danos.length === 1 ? '' : 's'} registrado${v.danos.length === 1 ? '' : 's'}`),
      lineas.length ? el('ul', {}, ...lineas.map((l) => el('li', {}, l))) : el('p', { className: 'nota' }, 'Sin impacto principal cargado.'));
    return ficha;
  }));

  const { tipos, alturas } = analizarHecho(hecho.vehiculos.map((v) => ({ area: v.area, danos: v.danos, catalogo: catalogo(v) })));
  const bloques = [];
  bloques.push(el('div', { className: 'sugerencias' },
    el('strong', {}, '🚗💥 Tipo de colisión sugerido (Instructivo — López-Muñiz Goñi)'),
    tipos.length ? el('ul', {}, ...tipos.map((x) => el('li', {}, x)))
      : el('p', { className: 'nota' }, hecho.vehiculos.length < 2 ? 'Agregá el otro vehículo (＋ Vehículo) y sus daños principales para comparar.' : 'Sin datos suficientes: marcá el impacto principal de cada vehículo.')));
  bloques.push(el('div', { className: 'sugerencias' },
    el('strong', {}, '📏 Compatibilidad de alturas (± 10 cm)'),
    alturas.length ? el('ul', {}, ...alturas.map((x) => el('li', {}, x)))
      : el('p', { className: 'nota' }, 'Cargá la "altura desde el piso" en los daños del impacto principal de ambos vehículos para compararlas.')));
  $('#cotejoAnalisis').replaceChildren(...bloques);
}

// ---------------------------------------------------------------------------
// Pestaña Acta y exportación
// ---------------------------------------------------------------------------
function renderActa() {
  $('#chkMayus').checked = !!hecho.prefs.mayusculas;
  $('#chkTipo').checked = !!hecho.prefs.incluirTipo;
  const { texto, sugerencias } = generarActa(hecho);
  $('#textoActa').textContent = texto;

  // Control antes de exportar
  const lista = pendientes(hecho);
  const cp = $('#pendientesActa');
  cp.classList.remove('oculto');
  cp.classList.toggle('ok', !lista.length);
  cp.replaceChildren(el('strong', {}, lista.length ? `✅ Control antes de exportar (${lista.length})` : '✅ Control antes de exportar: sin pendientes'));
  if (lista.length) {
    cp.append(el('ul', {}, ...lista.map((p) => el('li', { className: p.nivel }, `${p.nivel === 'falta' ? 'Falta: ' : ''}${p.texto}`))));
  }

  const caja = $('#sugerenciasActa');
  if (!sugerencias.length) return caja.classList.add('oculto');
  caja.classList.remove('oculto');
  caja.replaceChildren(el('strong', {}, '💡 Dinámica sugerida (no se copia al acta)'),
    el('ul', {}, ...sugerencias.map((s) => el('li', {}, s))));
}
$('#chkMayus').addEventListener('change', (e) => { hecho.prefs.mayusculas = e.target.checked; guardar(); renderActa(); });
$('#chkTipo').addEventListener('change', (e) => { hecho.prefs.incluirTipo = e.target.checked; guardar(); renderActa(); });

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
  await copiar($('#textoActa').textContent);
  toast('Texto copiado al portapapeles');
});
$('#btnCompartir').addEventListener('click', async () => {
  const text = $('#textoActa').textContent;
  if (navigator.share) {
    try { await navigator.share({ title: 'Borrador Acta A.R.A.', text }); } catch { /* cancelado */ }
  } else {
    await copiar(text);
    toast('Tu navegador no permite compartir: el texto se copió');
  }
});
$('#btnPdf').addEventListener('click', () => { mostrarTab('acta'); window.print(); });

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

$('#btnExportarTxt').addEventListener('click', () => {
  const { texto, sugerencias } = generarActa(hecho);
  let contenido = texto;
  if (sugerencias.length) contenido += `\n\n---\nSUGERENCIAS DE LA APP (NO TRANSCRIBIR, SOLO REFERENCIA):\n${sugerencias.map((s) => `- ${s}`).join('\n')}`;
  const lista = pendientes(hecho);
  if (lista.length) contenido += `\n\n---\nRECORDATORIOS / PENDIENTES (NO TRANSCRIBIR):\n${textoPendientes(lista)}`;
  entregarArchivo(contenido.replace(/\n/g, '\r\n'), nombreArchivo('txt'), 'text/plain');
});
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
    toast('Respaldo importado');
  } catch {
    toast('El archivo no es un respaldo válido de la app');
  }
});

// ---------------------------------------------------------------------------
// Hechos: número de acta e historial
// ---------------------------------------------------------------------------
const hechoTieneDatos = (h) => h.vehiculos.some((v) => v.danos.length || Object.values(v.datos).some(Boolean)) || Object.keys(h.evidencias).length;

function abrirHecho(nuevo) {
  if (hechoTieneDatos(hecho)) guardarEnHistorial(hecho);
  hecho = nuevo;
  guardar();
  cerrarPieza();
  renderTodo();
  renderHistorial();
  cargarModelo();
  mostrarTab('danos');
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
      if (!confirm('¿Eliminar este hecho del historial?')) return;
      borrarDelHistorial(h.id);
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
  toast('Hecho nuevo');
});

// ---------------------------------------------------------------------------
// Modal de referencia (diccionario visual)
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
  return abrirModal({ titulo: d.nombre, definicion: d.definicion, consejo: d.consejo, svg: ILU_DANOS[t]?.(), confirmar });
}

function mostrarGuiaMagnitud() {
  const niveles = Object.entries(GUIA_MAGNITUD.niveles).map(([k, n]) => el('div', { className: 'nivel' },
    el('h4', {}, n.titulo),
    conSvg('ilustracion chica', ILU_MAGNITUD[k]()),
    el('p', {}, n.criterio),
    el('p', { className: 'nota' }, `Ej.: ${n.ejemplos}`)));
  abrirModal({ titulo: 'Guía de magnitud (orientativa)', extra: niveles, definicion: GUIA_MAGNITUD.fundamento });
}

// ---------------------------------------------------------------------------
// General
// ---------------------------------------------------------------------------
function mostrarTab(nombre) {
  document.querySelectorAll('.pestanas button').forEach((b) => b.classList.toggle('activa', b.dataset.tab === nombre));
  document.querySelectorAll('.tab').forEach((t) => t.classList.toggle('oculto', t.id !== `tab-${nombre}`));
  if (nombre === 'acta') renderActa();
  if (nombre === 'cotejo') renderCotejo();
}
document.querySelectorAll('.pestanas button').forEach((b) => b.addEventListener('click', () => mostrarTab(b.dataset.tab)));

let toastTimer;
function toast(msg) {
  const t = $('#toast');
  t.textContent = msg;
  t.classList.add('visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('visible'), 2600);
}

function renderTodo() {
  renderVehiculos();
  renderDanos();
  renderVehiculo();
  renderEvidencias();
}

renderTodo();
cargarModelo();

if ('serviceWorker' in navigator && location.protocol !== 'file:') {
  navigator.serviceWorker.register('./sw.js').catch((e) => console.warn('Service worker:', e));
}

// Acceso para pruebas automatizadas
window.__apv = { get hecho() { return hecho; }, elegirPieza, visor };
