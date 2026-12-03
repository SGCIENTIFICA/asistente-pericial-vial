// Guarda el hecho en curso en el propio teléfono (no se envía a ningún servidor).

import { VEHICULOS } from './data/vehiculos.js';
import { lugarVacio, sanearLugar } from './data/lugar.js';

const CLAVE = 'apv.hecho.v1';

/** Corrige datos incompletos o de versiones anteriores para que la app no falle. */
function normalizar(h) {
  h.prefs = { mayusculas: true, refAuto: true, ...h.prefs };
  if (!h.prefs.tipoColision) h.prefs.tipoColision = h.prefs.incluirTipo ? 'compatible' : 'determinar';
  delete h.prefs.incluirTipo;
  h.id ??= nuevoId();
  h.numeroActa ??= '';
  // Lugar del hecho (desde la versión 1.3.0): se completan los campos que falten
  h.lugar = sanearLugar(h.lugar);
  // Versiones anteriores guardaban las evidencias a nivel del hecho: pasan al Área A
  if (h.evidencias && h.vehiculos[0] && !h.vehiculos[0].evidencias) {
    h.vehiculos[0].evidencias = h.evidencias;
    h.vehiculos[0].evidenciasObs = h.evidenciasObs || '';
  }
  delete h.evidencias;
  delete h.evidenciasObs;
  for (const v of h.vehiculos) {
    v.evidencias ??= {};
    v.evidenciasObs ??= '';
    if (!VEHICULOS[v.tipo]) v.tipo = 'sedan';
    v.datos ??= {};
    v.verif ??= {};
    v.neumaticos ??= {};
    v.danos = Array.isArray(v.danos) ? v.danos.filter((d) => d && Array.isArray(d.tipos) && ORIGENES_VALIDOS.has(d.origen)) : [];
    v.danos.forEach((d) => { d.sentidos ??= []; });
  }
  if (!(h.activo >= 0 && h.activo < h.vehiculos.length)) h.activo = 0;
  return h;
}
const ORIGENES_VALIDOS = new Set(['principal', 'secundario', 'inducido', 'remocion', 'acarreo', 'preexistente']);
const CLAVE_HIST = 'apv.historial.v1';
const nuevoId = () => crypto.randomUUID?.() || `${Date.now()}-${Math.random().toString(36).slice(2)}`;

export function hechoVacio() {
  return {
    version: 1,
    id: nuevoId(),
    numeroActa: '',
    creado: new Date().toISOString(),
    lugar: lugarVacio(),
    vehiculos: [vehiculoVacio('A')],
    activo: 0,
    prefs: { mayusculas: true, refAuto: true, tipoColision: 'determinar' },
  };
}

export function vehiculoVacio(area, tipo = 'sedan') {
  return { id: nuevoId(), area, tipo, datos: {}, verif: {}, neumaticos: {}, danos: [], observaciones: '', evidencias: {}, evidenciasObs: '' };
}

export function cargarHecho() {
  try {
    const crudo = localStorage.getItem(CLAVE);
    if (crudo) {
      const h = JSON.parse(crudo);
      if (h?.version === 1 && Array.isArray(h.vehiculos) && h.vehiculos.length) {
        return normalizar(h);
      }
    }
  } catch { /* almacenamiento no disponible o dañado: se empieza de cero */ }
  return hechoVacio();
}

export function guardarHecho(hecho) {
  try {
    localStorage.setItem(CLAVE, JSON.stringify(hecho));
    return true;
  } catch {
    return false;
  }
}

// --- Historial de hechos (también queda solo en el teléfono) ---

export function leerHistorial() {
  try {
    return JSON.parse(localStorage.getItem(CLAVE_HIST) || '[]');
  } catch {
    return [];
  }
}

function escribirHistorial(lista) {
  try {
    localStorage.setItem(CLAVE_HIST, JSON.stringify(lista));
    return true;
  } catch {
    return false;
  }
}

/** Guarda (o actualiza) una copia del hecho en el historial. */
export function guardarEnHistorial(hecho) {
  const lista = leerHistorial().filter((h) => h.id !== hecho.id);
  lista.unshift({
    id: hecho.id,
    numeroActa: hecho.numeroActa,
    guardado: new Date().toISOString(),
    vehiculos: hecho.vehiculos.map((v) => `${v.area}${v.datos.patente ? ' ' + v.datos.patente : ''}`).join(', '),
    danos: hecho.vehiculos.reduce((n, v) => n + v.danos.length, 0),
    hecho: JSON.parse(JSON.stringify(hecho)),
  });
  return escribirHistorial(lista.slice(0, 100));
}

export function borrarDelHistorial(id) {
  return escribirHistorial(leerHistorial().filter((h) => h.id !== id));
}

/** Valida un hecho importado desde un archivo de respaldo. */
export function validarHecho(h) {
  if (h?.version !== 1 || !Array.isArray(h.vehiculos) || !h.vehiculos.length) return null;
  h.activo = 0;
  return normalizar(h);
}
