// Fotos de daños y fotos de referencia propias del perito.
// Se guardan SOLO en el teléfono (IndexedDB), comprimidas a ~1600 px JPEG.

const DB = 'sgvial-fotos';
const VERSION_DB = 1;
let dbPromesa = null;

function abrir() {
  if (dbPromesa) return dbPromesa;
  dbPromesa = new Promise((ok, mal) => {
    const req = indexedDB.open(DB, VERSION_DB);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains('fotos')) {
        const s = db.createObjectStore('fotos', { keyPath: 'id' });
        s.createIndex('hecho', 'hechoId');
      }
      if (!db.objectStoreNames.contains('referencias')) db.createObjectStore('referencias', { keyPath: 'tipo' });
    };
    req.onsuccess = () => ok(req.result);
    req.onerror = () => mal(req.error);
  });
  return dbPromesa;
}

async function tx(store, modo, fn) {
  const db = await abrir();
  return new Promise((ok, mal) => {
    const t = db.transaction(store, modo);
    const s = t.objectStore(store);
    let resultado;
    Promise.resolve(fn(s)).then((r) => { resultado = r; });
    t.oncomplete = () => ok(resultado);
    t.onerror = () => mal(t.error);
    t.onabort = () => mal(t.error);
  });
}
const pedido = (req) => new Promise((ok, mal) => { req.onsuccess = () => ok(req.result); req.onerror = () => mal(req.error); });

/** Reduce la foto (lado mayor 1600 px, JPEG 0,75) para que no ocupe de más ni ponga lenta la app. */
export async function comprimir(archivo, ladoMax = 1600, calidad = 0.75) {
  let bmp;
  try {
    bmp = await createImageBitmap(archivo, { imageOrientation: 'from-image' });
  } catch {
    bmp = await new Promise((ok, mal) => {
      const img = new Image();
      img.onload = () => ok(img);
      img.onerror = mal;
      img.src = URL.createObjectURL(archivo);
    });
  }
  const w0 = bmp.width, h0 = bmp.height;
  const k = Math.min(1, ladoMax / Math.max(w0, h0));
  const c = document.createElement('canvas');
  c.width = Math.round(w0 * k);
  c.height = Math.round(h0 * k);
  c.getContext('2d').drawImage(bmp, 0, 0, c.width, c.height);
  bmp.close?.();
  return new Promise((ok) => c.toBlob((b) => ok(b || archivo), 'image/jpeg', calidad));
}

const nuevoId = () => crypto.randomUUID?.() || `${Date.now()}-${Math.random().toString(36).slice(2)}`;

/** Guarda una foto de daño y devuelve su id. */
export async function guardarFoto(archivo, { hechoId, area, pieza }) {
  const blob = await comprimir(archivo);
  const id = nuevoId();
  await tx('fotos', 'readwrite', (s) => s.put({ id, hechoId, area, pieza, blob, fecha: new Date().toISOString() }));
  return id;
}

export async function leerFoto(id) {
  return tx('fotos', 'readonly', (s) => pedido(s.get(id)));
}

export async function borrarFotos(ids) {
  if (!ids?.length) return;
  await tx('fotos', 'readwrite', (s) => { ids.forEach((id) => s.delete(id)); });
}

/** Borra todas las fotos de un hecho (al eliminarlo del historial). */
export async function borrarFotosDeHecho(hechoId) {
  const ids = await tx('fotos', 'readonly', (s) => pedido(s.index('hecho').getAllKeys(hechoId)));
  await borrarFotos(ids);
}

// --- Referencias propias: reemplazan la ilustración de un tipo de daño ---
export async function guardarReferencia(tipo, archivo) {
  const blob = await comprimir(archivo, 1200, 0.75);
  await tx('referencias', 'readwrite', (s) => s.put({ tipo, blob, fecha: new Date().toISOString() }));
}
export async function leerReferencia(tipo) {
  return tx('referencias', 'readonly', (s) => pedido(s.get(tipo)));
}
export async function borrarReferencia(tipo) {
  await tx('referencias', 'readwrite', (s) => s.delete(tipo));
}

/** Pide al navegador que no borre estos datos si el teléfono se queda sin espacio. */
export function pedirPersistencia() {
  navigator.storage?.persist?.().catch(() => {});
}
