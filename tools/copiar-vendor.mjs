// Copia las partes de Three.js que usa la app a /vendor para funcionar sin internet.
import { mkdirSync, copyFileSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const RAIZ = join(dirname(fileURLToPath(import.meta.url)), '..');
const T = join(RAIZ, 'node_modules', 'three');
const archivos = [
  ['build/three.module.min.js', 'three/three.module.min.js'],
  ['examples/jsm/controls/OrbitControls.js', 'three/addons/controls/OrbitControls.js'],
  ['examples/jsm/loaders/GLTFLoader.js', 'three/addons/loaders/GLTFLoader.js'],
  ['examples/jsm/utils/BufferGeometryUtils.js', 'three/addons/utils/BufferGeometryUtils.js'],
  ['LICENSE', 'three/LICENSE'],
];
for (const [de, a] of archivos) {
  const destino = join(RAIZ, 'vendor', a);
  mkdirSync(dirname(destino), { recursive: true });
  copyFileSync(join(T, de), destino);
  // Sin import maps (Safari < 16.4): los complementos importan three por ruta relativa
  if (a.startsWith('three/addons/')) writeFileSync(destino, readFileSync(destino, 'utf8').replaceAll("from 'three';", "from '../../three.module.min.js';"));
  console.log('✔ vendor/' + a);
}
