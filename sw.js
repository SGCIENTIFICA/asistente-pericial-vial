// Service worker de SGVial (generado por tools/build.mjs — no editar a mano).
// Guarda la app en el teléfono para que funcione sin señal.
const VERSION = 'sgvial-v1.2.0';
const ARCHIVOS = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./css/app.css?v=1.2.0",
  "./app.bundle.js?v=1.2.0",
  "./modelos/bici.glb",
  "./modelos/camion.glb",
  "./modelos/camioneta.glb",
  "./modelos/colectivo.glb",
  "./modelos/furgoneta.glb",
  "./modelos/hatch3.glb",
  "./modelos/hatch5.glb",
  "./modelos/moto.glb",
  "./modelos/moto110.glb",
  "./modelos/sedan.glb",
  "./modelos/utilitario.glb",
  "./icons/icon.svg",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/icon-maskable-512.png",
  "./icons/apple-touch-icon.png",
  "./img/qr-app.svg"
];

// Instalación tolerante: cada archivo se guarda por separado (si uno falla, los demás quedan)
self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(VERSION)
      .then((c) => Promise.allSettled(ARCHIVOS.map((u) => fetch(u, { cache: 'reload' }).then((r) => (r.ok ? c.put(u, r) : null)))))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((claves) => Promise.all(claves.filter((k) => k !== VERSION).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

function conLimite(promesa, ms) {
  return new Promise((ok, mal) => {
    const t = setTimeout(() => mal(new Error('tiempo')), ms);
    promesa.then((r) => { clearTimeout(t); ok(r); }, (e) => { clearTimeout(t); mal(e); });
  });
}

async function guardar(req, resp) {
  if (resp && resp.ok && resp.type === 'basic') {
    const c = await caches.open(VERSION);
    await c.put(req, resp.clone());
  }
  return resp;
}

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return;

  // Página: red primero (para recibir actualizaciones); sin señal o red muy lenta, la copia guardada
  if (req.mode === 'navigate' || url.pathname.endsWith('/') || url.pathname.endsWith('.html')) {
    // La página principal se guarda siempre como ./index.html (aunque la URL traiga ?r=…)
    const esApp = url.pathname.endsWith('/') || url.pathname.endsWith('/index.html');
    const clave = esApp ? './index.html' : url.pathname;
    e.respondWith(
      conLimite(fetch(req.url, { cache: 'no-cache', credentials: 'same-origin' }), 6000)
        .then((r) => guardar(clave, r))
        .catch(async () => (await caches.match(clave)) || (esApp ? await caches.match('./') : null) || Response.error()),
    );
    return;
  }

  // Archivos con versión (?v=…): nunca cambian → primero la copia guardada
  if (url.searchParams.has('v')) {
    e.respondWith(
      caches.match(req).then((enCache) => enCache || fetch(req).then((r) => guardar(req, r)))
        .catch(async () => (await caches.match(req, { ignoreSearch: true })) || Response.error()),
    );
    return;
  }

  // Resto (modelos, íconos, imágenes, PDF): copia guardada al instante y actualización de fondo
  e.respondWith(
    caches.match(req).then((enCache) => {
      const red = fetch(req).then((r) => guardar(req, r)).catch(() => null);
      if (enCache) { e.waitUntil(red); return enCache; }
      return red.then((r) => r || Response.error());
    }),
  );
});
