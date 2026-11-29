// Guarda el hecho en curso en el propio teléfono (no se envía a ningún servidor).

const CLAVE = 'apv.hecho.v1';
const CLAVE_HIST = 'apv.historial.v1';
const nuevoId = () => crypto.randomUUID?.() || `${Date.now()}-${Math.random().toString(36).slice(2)}`;

export function hechoVacio() {
  return {
    version: 1,
    id: nuevoId(),
    numeroActa: '',
    creado: new Date().toISOString(),
    vehiculos: [vehiculoVacio('A')],
    activo: 0,
    evidencias: {},
    evidenciasObs: '',
    prefs: { mayusculas: true, refAuto: true },
  };
}

export function vehiculoVacio(area, tipo = 'sedan') {
  return { id: nuevoId(), area, tipo, datos: {}, verif: {}, neumaticos: {}, danos: [], observaciones: '' };
}

export function cargarHecho() {
  try {
    const crudo = localStorage.getItem(CLAVE);
    if (crudo) {
      const h = JSON.parse(crudo);
      if (h?.version === 1 && Array.isArray(h.vehiculos) && h.vehiculos.length) {
        h.prefs = { mayusculas: true, refAuto: true, ...h.prefs };
        h.id ??= nuevoId();
        h.numeroActa ??= '';
        return h;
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
  h.prefs = { mayusculas: true, refAuto: true, ...h.prefs };
  h.id ??= nuevoId();
  h.evidencias ??= {};
  h.activo = 0;
  return h;
}
