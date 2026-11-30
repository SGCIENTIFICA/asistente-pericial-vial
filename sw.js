// Service worker: guarda la app en el teléfono para que funcione sin internet.
// Al publicar una versión nueva, cambiar VERSION para que se actualice la caché.
const VERSION = 'sgvial-v1.1.0';
const ARCHIVOS = [
  './',
  './index.html',
  './manifest.webmanifest',
  './css/app.css',
  './js/app.js',
  './js/visor3d.js',
  './js/reglas.js',
  './js/acta.js',
  './js/almacen.js',
  './js/cotejo.js',
  './js/data/ilustraciones.js',
  './js/data/piezas.js',
  './js/data/danos.js',
  './js/data/evidencias.js',
  './js/data/vehiculos.js',
  './vendor/three/three.module.min.js',
  './vendor/three/addons/controls/OrbitControls.js',
  './vendor/three/addons/loaders/GLTFLoader.js',
  './vendor/three/addons/utils/BufferGeometryUtils.js',
  './modelos/sedan.glb',
  './modelos/hatch5.glb',
  './modelos/hatch3.glb',
  './modelos/camioneta.glb',
  './modelos/moto.glb',
  './modelos/moto110.glb',
  './modelos/furgoneta.glb',
  './modelos/utilitario.glb',
  './modelos/colectivo.glb',
  './modelos/camion.glb',
  './js/pendientes.js',
  './js/fotos.js',
  './js/compat.js',
  './js/registro.js',
  './js/data/config.js',
  './js/data/ayuda.js',
  './img/qr-app.svg',
  './icons/icon-maskable-512.png',
  './icons/apple-touch-icon.png',
  './modelos/bici.glb',
  './icons/icon.svg',
  './icons/icon-192.png',
  './icons/icon-512.png',
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(VERSION).then((c) => c.addAll(ARCHIVOS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((claves) => Promise.all(claves.filter((k) => k !== VERSION).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

// Red primero (así el teléfono recibe las actualizaciones); si no hay señal o la red
// tarda más de 4 segundos, se usa la copia guardada en el teléfono.
function conLimite(promesa, ms) {
  return new Promise((ok, mal) => {
    const t = setTimeout(() => mal(new Error('tiempo')), ms);
    promesa.then((r) => { clearTimeout(t); ok(r); }, (e) => { clearTimeout(t); mal(e); });
  });
}

self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(
    conLimite(fetch(e.request, { cache: 'no-cache' }), 4000)
      .then((resp) => {
        if (resp.ok) {
          const copia = resp.clone();
          caches.open(VERSION).then((c) => c.put(e.request, copia));
        }
        return resp;
      })
      .catch(async () => {
        const enCache = await caches.match(e.request, { ignoreSearch: true });
        if (enCache) return enCache;
        if (e.request.mode === 'navigate') return caches.match('./index.html');
        return Response.error();
      }),
  );
});
