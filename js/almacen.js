// Guarda el hecho en curso en el propio teléfono (no se envía a ningún servidor).

const CLAVE = 'apv.hecho.v1';

export function hechoVacio() {
  return {
    version: 1,
    creado: new Date().toISOString(),
    vehiculos: [vehiculoVacio('A')],
    activo: 0,
    evidencias: {},
    evidenciasObs: '',
    prefs: { mayusculas: true, refAuto: true },
  };
}

export function vehiculoVacio(area, tipo = 'sedan') {
  return { id: crypto.randomUUID?.() || String(Date.now()), area, tipo, datos: {}, danos: [], observaciones: '' };
}

export function cargarHecho() {
  try {
    const crudo = localStorage.getItem(CLAVE);
    if (crudo) {
      const h = JSON.parse(crudo);
      if (h?.version === 1 && Array.isArray(h.vehiculos) && h.vehiculos.length) {
        h.prefs = { mayusculas: true, refAuto: true, ...h.prefs };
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
