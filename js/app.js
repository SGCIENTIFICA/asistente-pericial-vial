// Controlador principal de la interfaz.

import { Visor3D } from './visor3d.js';
import { VEHICULOS } from './data/vehiculos.js';
import { TIPOS_DANO, DANOS_POR_TIPO, ORIGENES, MAGNITUDES, SENTIDOS, OPUESTOS } from './data/danos.js';
import { EVIDENCIAS } from './data/evidencias.js';
import { ZONAS, SECTORES, sectorDesdePunto, sentidoSugerido, sugerenciasVehiculo, resumenImpacto } from './reglas.js';
import { generarActa, describirDano, etiquetaSector } from './acta.js';
import { cargarHecho, guardarHecho, hechoVacio, vehiculoVacio } from './almacen.js';

const $ = (s) => document.querySelector(s);
const el = (tag, props = {}, ...hijos) => {
  const e = Object.assign(document.createElement(tag), props);
  e.append(...hijos);
  return e;
};

let hecho = cargarHecho();
let borrador = null; // daño en edición
const veh = () => hecho.vehiculos[hecho.activo];
const def = () => VEHICULOS[veh().tipo];
const guardar = () => { if (!guardarHecho(hecho)) toast('⚠ No se pudo guardar en el teléfono'); };

// ---------------------------------------------------------------------------
// Visor 3D
// ---------------------------------------------------------------------------
const visor = new Visor3D($('#visor'), { onPieza: elegirPieza });
document.querySelectorAll('[data-vista]').forEach((b) => b.addEventListener('click', () => visor.vista(b.dataset.vista)));

async function cargarModelo() {
  const aviso = $('#cargando');
  aviso.textContent = 'Cargando modelo…';
  aviso.classList.remove('oculto');
  try {
    await visor.cargar(def().modelo, def().piezas);
    aviso.classList.add('oculto');
  } catch (e) {
    console.error(e);
    aviso.textContent = 'No se pudo cargar el modelo 3D.';
  }
  visor.marcarDanadas(veh().danos.map((d) => d.pieza));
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
// Formulario de daño
// ---------------------------------------------------------------------------
function elegirPieza({ id, punto }) {
  const info = def().piezas[id];
  if (!info) return;
  const zona = info.zona;
  const principales = veh().danos.filter((d) => d.origen === 'principal');
  borrador = {
    editId: null,
    pieza: id,
    zona,
    sector: sectorDesdePunto(zona, punto, visor.limites),
    tipos: new Set(),
    // Sugerencia: el primer daño suele ser el impacto principal
    origen: !principales.length || principales.some((d) => d.zona === zona) ? 'principal' : null,
    magnitud: null,
    sentidos: sentidoSugerido(zona),
    altura: '',
    obs: '',
    punto: [punto.x, punto.y, punto.z].map((n) => +n.toFixed(3)),
  };
  visor.seleccionar(id, punto);
  mostrarTab('danos');
  renderFormulario();
}

function editarDano(d) {
  borrador = { ...d, editId: d.id, tipos: new Set(d.tipos), sentidos: [...d.sentidos] };
  visor.seleccionar(d.pieza, d.punto ? { x: d.punto[0], y: d.punto[1], z: d.punto[2] } : null);
  mostrarTab('danos');
  renderFormulario();
}

function cerrarPieza() {
  borrador = null;
  visor.seleccionar(null);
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

function renderFormulario() {
  if (!borrador) return cerrarPieza();
  const info = def().piezas[borrador.pieza];
  $('#sinPieza').classList.add('oculto');
  $('#formDano').classList.remove('oculto');
  document.body.classList.add('editando');
  $('#piezaNombre').textContent = info.nombre;
  $('#piezaZona').textContent = `Zona A.R.A.: ${ZONAS[borrador.zona].nombre}`;
  $('#btnAgregar').textContent = borrador.editId ? '💾 Guardar cambios' : '➕ Agregar daño';

  // Sector
  const sel = $('#selSector');
  const opciones = SECTORES[ZONAS[borrador.zona].tipoSector];
  sel.replaceChildren(...Object.entries(opciones).map(([k, v]) => el('option', { value: k, selected: k === borrador.sector }, v)));

  // Tipos de daño
  const cont = $('#chipsTipos');
  cont.replaceChildren(...DANOS_POR_TIPO[info.tipo].map((t) => chip(
    TIPOS_DANO[t].nombre,
    borrador.tipos.has(t),
    () => alternarTipo(t),
    () => mostrarReferencia(t, false),
  )));

  // Origen
  $('#chipsOrigen').replaceChildren(...Object.entries(ORIGENES).map(([k, o]) => chip(
    o.nombre, borrador.origen === k, () => { borrador.origen = k; renderFormulario(); },
    () => abrirModal({ titulo: o.nombre, definicion: o.definicion, sinIlustracion: true }),
  )));

  // Magnitud (tocar de nuevo para quitar)
  $('#chipsMagnitud').replaceChildren(...Object.keys(MAGNITUDES).map((k) => chip(
    k[0].toUpperCase() + k.slice(1), borrador.magnitud === k,
    () => { borrador.magnitud = borrador.magnitud === k ? null : k; renderFormulario(); },
  )));

  // Sentido (hasta 2, sin opuestos)
  $('#chipsSentido').replaceChildren(...Object.entries(SENTIDOS).map(([k, v]) => chip(
    v[0].toUpperCase() + v.slice(1), borrador.sentidos.includes(k), () => alternarSentido(k),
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
    if (k === 'arriba_abajo' || s.includes('arriba_abajo')) s = s.length >= 2 ? s.slice(-1) : s;
    s = [...s, k].slice(-2);
  }
  borrador.sentidos = s;
  renderFormulario();
}

$('#selSector').addEventListener('change', (e) => { borrador.sector = e.target.value; });
$('#inAltura').addEventListener('input', (e) => { borrador.altura = e.target.value; });
$('#inObs').addEventListener('input', (e) => { borrador.obs = e.target.value; });
$('#btnCancelarPieza').addEventListener('click', cerrarPieza);

$('#formDano').addEventListener('submit', (e) => {
  e.preventDefault();
  if (!borrador.tipos.size) return toast('Marcá al menos un tipo de daño');
  if (!borrador.origen) return toast('Indicá el origen del daño');
  const d = {
    id: borrador.editId || crypto.randomUUID?.() || String(Date.now()),
    pieza: borrador.pieza,
    zona: borrador.zona,
    sector: borrador.sector,
    tipos: [...borrador.tipos],
    origen: borrador.origen,
    magnitud: borrador.magnitud,
    sentidos: borrador.sentidos,
    altura: borrador.altura,
    obs: borrador.obs.trim(),
    punto: borrador.punto,
  };
  const lista = veh().danos;
  const i = lista.findIndex((x) => x.id === d.id);
  if (i >= 0) lista[i] = d; else lista.push(d);
  guardar();
  toast(i >= 0 ? 'Cambios guardados' : 'Daño agregado');
  cerrarPieza();
  renderDanos();
  renderVehiculos();
  visor.marcarDanadas(lista.map((x) => x.pieza));
});

// ---------------------------------------------------------------------------
// Lista de daños y sugerencias
// ---------------------------------------------------------------------------
function renderDanos() {
  const ul = $('#listaDanos');
  const v = veh();
  const cat = def().piezas;
  ul.replaceChildren();
  if (!v.danos.length) {
    ul.append(el('li', { className: 'vacia' }, 'Todavía no hay daños registrados en este vehículo.'));
  }
  // Orden: por origen (principal primero) y luego por carga
  const orden = Object.keys(ORIGENES);
  [...v.danos].sort((a, b) => orden.indexOf(a.origen) - orden.indexOf(b.origen)).forEach((d) => {
    const li = el('li', { className: d.origen === 'principal' ? 'principal' : '' });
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
      visor.marcarDanadas(v.danos.map((x) => x.pieza));
    });
    li.append(txt, editar, borrar);
    ul.append(li);
  });

  // Resumen y sugerencias
  const caja = $('#sugerencias');
  const resumen = resumenImpacto(v.danos, cat);
  const sug = sugerenciasVehiculo(v.danos, cat);
  if (!resumen.length && !sug.length) return caja.classList.add('oculto');
  caja.classList.remove('oculto');
  caja.replaceChildren(el('strong', {}, '💡 Sugerencia (a verificar por el perito)'));
  const lista = el('ul');
  for (const r of resumen) {
    const partes = [...r.sentidos, r.centricidad?.toLowerCase(), r.sectores.length ? 'sector ' + r.sectores.join(' y ') : null].filter(Boolean);
    lista.append(el('li', {}, `${ZONAS[r.zona].nombre}: ${partes.join(', ')}`));
  }
  sug.forEach((s) => lista.append(el('li', {}, s)));
  caja.append(lista);
}

// ---------------------------------------------------------------------------
// Pestaña Vehículo
// ---------------------------------------------------------------------------
function renderVehiculo() {
  const v = veh();
  $('#selTipo').replaceChildren(...Object.entries(VEHICULOS).map(([k, t]) => el('option', {
    value: k, selected: k === v.tipo, disabled: !t.disponible,
  }, `${t.icono} ${t.nombre}${t.disponible ? '' : ' — próximamente'}`)));
  document.querySelectorAll('[data-dato]').forEach((i) => { i.value = v.datos[i.dataset.dato] || ''; });
  $('#inObsVehiculo').value = v.observaciones || '';
  $('#btnQuitarVehiculo').classList.toggle('oculto', hecho.vehiculos.length < 2);
}

$('#selTipo').addEventListener('change', (e) => {
  if (veh().danos.length && !confirm('Cambiar el tipo de vehículo borra los daños registrados en esta Área. ¿Continuar?')) {
    e.target.value = veh().tipo;
    return;
  }
  veh().tipo = e.target.value;
  veh().danos = [];
  guardar();
  cerrarPieza();
  renderTodo();
  cargarModelo();
});
document.querySelectorAll('[data-dato]').forEach((i) => i.addEventListener('input', () => {
  let val = i.value;
  if (i.dataset.dato === 'patente') { val = val.toUpperCase(); i.value = val; }
  veh().datos[i.dataset.dato] = val.trim();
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
  const ul = $('#listaEvidencias');
  ul.replaceChildren(...EVIDENCIAS.map((ev) => {
    const cb = el('input', { type: 'checkbox', checked: !!hecho.evidencias[ev.id] });
    cb.addEventListener('change', () => {
      if (cb.checked) hecho.evidencias[ev.id] = true; else delete hecho.evidencias[ev.id];
      guardar();
    });
    const info = el('button', { type: 'button', title: 'Definición' }, 'ⓘ');
    info.addEventListener('click', () => abrirModal({ titulo: `${ev.nombre} (${ev.id})`, definicion: ev.def, sinIlustracion: true }));
    return el('li', {}, el('label', {}, cb, el('span', { className: 'cod' }, ev.id), ev.nombre), info);
  }));
  $('#inObsEvidencias').value = hecho.evidenciasObs || '';
}
$('#inObsEvidencias').addEventListener('input', (e) => { hecho.evidenciasObs = e.target.value; guardar(); });

// ---------------------------------------------------------------------------
// Pestaña Acta
// ---------------------------------------------------------------------------
function renderActa() {
  $('#chkMayus').checked = !!hecho.prefs.mayusculas;
  const { texto, sugerencias } = generarActa(hecho);
  $('#textoActa').textContent = texto;
  const caja = $('#sugerenciasActa');
  if (!sugerencias.length) return caja.classList.add('oculto');
  caja.classList.remove('oculto');
  caja.replaceChildren(el('strong', {}, '💡 Dinámica sugerida (no se copia al acta)'),
    el('ul', {}, ...sugerencias.map((s) => el('li', {}, s))));
}
$('#chkMayus').addEventListener('change', (e) => { hecho.prefs.mayusculas = e.target.checked; guardar(); renderActa(); });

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
$('#btnPdf').addEventListener('click', () => window.print());

// ---------------------------------------------------------------------------
// Modal de referencia (diccionario visual)
// ---------------------------------------------------------------------------
function abrirModal({ titulo, definicion, consejo, ilustracion, confirmar = false, sinIlustracion = false }) {
  const dlg = $('#modalRef');
  $('#refTitulo').textContent = titulo;
  $('#refDefinicion').textContent = definicion || '';
  $('#refConsejo').textContent = consejo ? `💡 ${consejo}` : '';
  $('#refConsejo').classList.toggle('oculto', !consejo);
  const ilu = $('#refIlustracion');
  ilu.classList.toggle('oculto', sinIlustracion);
  ilu.replaceChildren();
  if (!sinIlustracion) {
    if (ilustracion) {
      const img = el('img', { alt: `Referencia: ${titulo}`, src: ilustracion });
      img.addEventListener('error', () => ilu.replaceChildren('🖼 Ilustración de referencia en preparación'));
      ilu.append(img);
    } else {
      ilu.append('🖼 Ilustración de referencia en preparación');
    }
  }
  $('#refNoMostrarWrap').classList.toggle('oculto', !confirmar);
  $('#refNoMostrar').checked = false;
  $('#refCancelar').classList.toggle('oculto', !confirmar);
  $('#refAceptar').textContent = confirmar ? 'Coincide · Aceptar' : 'Cerrar';
  dlg.returnValue = '';
  dlg.showModal();
  return new Promise((res) => {
    dlg.addEventListener('close', () => {
      if (confirmar && $('#refNoMostrar').checked) { hecho.prefs.refAuto = false; guardar(); }
      res(dlg.returnValue === 'aceptar');
    }, { once: true });
  });
}

function mostrarReferencia(t, confirmar) {
  const d = TIPOS_DANO[t];
  return abrirModal({
    titulo: d.nombre,
    definicion: d.definicion,
    consejo: d.consejo,
    ilustracion: d.ilustracion ? `img/danos/${d.ilustracion}` : null,
    confirmar,
  });
}

// ---------------------------------------------------------------------------
// General
// ---------------------------------------------------------------------------
function mostrarTab(nombre) {
  document.querySelectorAll('.pestanas button').forEach((b) => b.classList.toggle('activa', b.dataset.tab === nombre));
  document.querySelectorAll('.tab').forEach((t) => t.classList.toggle('oculto', t.id !== `tab-${nombre}`));
  if (nombre === 'acta') renderActa();
}
document.querySelectorAll('.pestanas button').forEach((b) => b.addEventListener('click', () => mostrarTab(b.dataset.tab)));

$('#btnNuevoHecho').addEventListener('click', () => {
  if (!confirm('¿Empezar un hecho nuevo? Se borran los datos cargados en este teléfono.')) return;
  const prefs = hecho.prefs;
  hecho = hechoVacio();
  hecho.prefs = prefs;
  guardar();
  cerrarPieza();
  renderTodo();
  cargarModelo();
  mostrarTab('danos');
});

let toastTimer;
function toast(msg) {
  const t = $('#toast');
  t.textContent = msg;
  t.classList.add('visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('visible'), 2200);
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
