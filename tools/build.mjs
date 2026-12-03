// Arma la app para publicar:
//  1. Junta todo el código (js/ + three.js) en UN solo archivo: app.bundle.js
//     (un único archivo que tiene que llegar, en lugar de ~15 módulos encadenados:
//      así Safari y las redes lentas no dejan la app a medio cargar).
//  2. Versiona app.bundle.js y app.css en index.html (?v=…) para que el navegador
//     nunca mezcle archivos de versiones distintas.
//  3. Regenera sw.js (funcionamiento sin señal) con la lista de archivos y la versión.
//
// Uso: npm run build   (después de cualquier cambio en js/ o css/)
import { build } from 'esbuild';
import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const RAIZ = join(dirname(fileURLToPath(import.meta.url)), '..');
const leer = (f) => readFileSync(join(RAIZ, f), 'utf8');
const escribir = (f, t) => writeFileSync(join(RAIZ, f), t);

const version = leer('js/data/ayuda.js').match(/VERSION_APP = '([^']+)'/)[1];

// 1) Un solo archivo, compatible con Safari/iOS 14 en adelante
const r = await build({
  entryPoints: [join(RAIZ, 'js/app.js')],
  bundle: true,
  format: 'iife',
  target: ['safari14', 'ios14', 'chrome87', 'firefox78'],
  minify: true,
  legalComments: 'none',
  outfile: join(RAIZ, 'app.bundle.js'),
  metafile: true,
  logLevel: 'warning',
});
const kb = Math.round(Object.values(r.metafile.outputs)[0].bytes / 1024);

// 2) index.html con versión en los archivos
let html = leer('index.html');
html = html.replace(/app\.bundle\.js\?v=[^"]*/, `app.bundle.js?v=${version}`).replace(/css\/app\.css\?v=[^"]*/, `css/app.css?v=${version}`);
escribir('index.html', html);

// 3) Service worker
const archivos = [
  './', './index.html', './manifest.webmanifest',
  `./css/app.css?v=${version}`, `./app.bundle.js?v=${version}`,
  ...readdirSync(join(RAIZ, 'modelos')).filter((f) => f.endsWith('.glb')).map((f) => `./modelos/${f}`),
  './icons/icon.svg', './icons/icon-192.png', './icons/icon-512.png', './icons/icon-maskable-512.png', './icons/apple-touch-icon.png',
  './img/qr-app.svg',
];
escribir('sw.js', `// Service worker de SGVial (generado por tools/build.mjs — no editar a mano).
// Guarda la app en el teléfono para que funcione sin señal.
const VERSION = 'sgvial-v${version}';
const ARCHIVOS = ${JSON.stringify(archivos, null, 2)};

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
`);

console.log(`✔ app.bundle.js (${kb} KB) · versión ${version} · sw.js con ${archivos.length} archivos`);
