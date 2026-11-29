// Genera los modelos 3D low-poly (.glb) de los vehículos.
// Cada pieza es una malla separada cuyo nombre coincide con el catálogo de
// js/data/piezas.js, para que el visor pueda identificar el toque del perito.
//
// Convención de ejes (igual para todos los vehículos):
//   +Z = frente del vehículo, +Y = arriba,
//   +X = lado IZQUIERDO (lado del conductor en Argentina), -X = lado DERECHO.
//
// Uso:  npm run modelos

import * as THREE from 'three';
import { GLTFExporter } from 'three/examples/jsm/exporters/GLTFExporter.js';
import { writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

// --- Polyfill mínimo de FileReader para usar GLTFExporter en Node ---
globalThis.FileReader = class {
  readAsArrayBuffer(blob) {
    blob.arrayBuffer().then((buf) => { this.result = buf; this.onloadend?.(); });
  }
  readAsDataURL(blob) {
    blob.arrayBuffer().then((buf) => {
      this.result = `data:${blob.type};base64,${Buffer.from(buf).toString('base64')}`;
      this.onloadend?.();
    });
  }
};

const RAIZ = join(dirname(fileURLToPath(import.meta.url)), '..');
const SALIDA = join(RAIZ, 'modelos');

// ---------------------------------------------------------------------------
// Materiales
// ---------------------------------------------------------------------------
const mat = (name, color, extra = {}) =>
  new THREE.MeshStandardMaterial({ name, color, flatShading: true, side: THREE.DoubleSide, roughness: 0.55, metalness: 0.2, ...extra });

export const MAT = {
  chapa: mat('chapa', 0xd5dbe1, { metalness: 0.35, roughness: 0.45 }),
  plastico: mat('plastico', 0x30363c, { roughness: 0.8, metalness: 0 }),
  vidrio: mat('vidrio', 0x3a5568, { roughness: 0.12, metalness: 0.5 }),
  estructura: mat('estructura', 0x1c2125, { roughness: 0.9, metalness: 0 }),
  opticaDel: mat('optica_del', 0xf3f0d6, { emissive: 0x5c5a40, roughness: 0.2 }),
  opticaTras: mat('optica_tras', 0xc0392b, { emissive: 0x3d0f0b, roughness: 0.25 }),
  neumatico: mat('neumatico', 0x1a1a1a, { roughness: 0.95, metalness: 0 }),
  llanta: mat('llanta', 0xa8b1b9, { metalness: 0.8, roughness: 0.3 }),
  patente: mat('patente', 0xf5f6f7, { roughness: 0.6, metalness: 0 }),
};

// ---------------------------------------------------------------------------
// Utilidades geométricas
// ---------------------------------------------------------------------------

/** Arco de puntos (z,y) para recortes de pasaruedas. a0→a1 en radianes. */
function arco(cz, cy, r, a0, a1, n = 8) {
  const pts = [];
  for (let i = 0; i <= n; i++) {
    const a = a0 + ((a1 - a0) * i) / n;
    pts.push([cz + r * Math.cos(a), cy + r * Math.sin(a)]);
  }
  return pts;
}

function shapeDesde(pts) {
  const s = new THREE.Shape();
  pts.forEach(([u, v], i) => (i === 0 ? s.moveTo(u, v) : s.lineTo(u, v)));
  s.closePath();
  return s;
}

/**
 * Extruye un perfil lateral (puntos z,y) a lo ancho del eje X.
 * centroX: posición del centro del espesor; espesor: ancho total en X.
 */
function perfilX(pts, centroX, espesor, bisel = 0.008) {
  const geo = new THREE.ExtrudeGeometry(shapeDesde(pts), {
    depth: Math.max(espesor - 2 * bisel, 0.001),
    bevelEnabled: bisel > 0,
    bevelThickness: bisel,
    bevelSize: bisel,
    bevelSegments: 1,
    curveSegments: 4,
  });
  // forma en XY → X local pasa a Z mundo, extrusión (Z local) pasa a -X mundo
  geo.rotateY(-Math.PI / 2);
  geo.computeBoundingBox();
  const bb = geo.boundingBox;
  geo.translate(centroX - (bb.min.x + bb.max.x) / 2, 0, 0);
  return geo;
}

/**
 * Prisma a partir de un polígono 3D plano y convexo, con espesor a lo largo
 * de su normal (hacia adentro si 'haciaAdentro' apunta al centro del auto).
 */
function prisma(puntos, espesor) {
  const p = puntos.map((q) => new THREE.Vector3(...q));
  const n = new THREE.Vector3()
    .subVectors(p[1], p[0])
    .cross(new THREE.Vector3().subVectors(p[2], p[0]))
    .normalize()
    .multiplyScalar(espesor);
  const q = p.map((v) => v.clone().sub(n));
  const pos = [];
  const tri = (a, b, c) => pos.push(a.x, a.y, a.z, b.x, b.y, b.z, c.x, c.y, c.z);
  for (let i = 1; i < p.length - 1; i++) {
    tri(p[0], p[i], p[i + 1]);
    tri(q[0], q[i + 1], q[i]);
  }
  for (let i = 0; i < p.length; i++) {
    const j = (i + 1) % p.length;
    tri(p[i], q[i], q[j]);
    tri(p[i], q[j], p[j]);
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.computeVertexNormals();
  return geo;
}

/** Caja redondeada simple (bisel de un segmento). */
function caja(w, h, d, x, y, z) {
  const geo = new THREE.BoxGeometry(w, h, d);
  geo.translate(x, y, z);
  return geo;
}

function malla(nombre, geo, material) {
  const m = new THREE.Mesh(geo, material);
  m.name = nombre;
  return m;
}

/** Espeja una geometría del lado izquierdo (+X) al derecho (-X). */
function espejarX(geo) {
  const g = geo.clone();
  g.scale(-1, 1, 1);
  // invertir el orden de los triángulos para mantener las normales hacia afuera
  const pos = g.attributes.position;
  for (let i = 0; i < pos.count; i += 3) {
    for (let k = 0; k < 3; k++) {
      const a = pos.getComponent(i + 1, k);
      pos.setComponent(i + 1, k, pos.getComponent(i + 2, k));
      pos.setComponent(i + 2, k, a);
    }
  }
  if (g.index) g.setIndex(null);
  g.computeVertexNormals();
  return g;
}

/** Para geometrías indexadas (Extrude/Box) se pasan a no indexadas antes de espejar. */
function espejo(geo) {
  return espejarX(geo.index ? geo.toNonIndexed() : geo);
}

// ---------------------------------------------------------------------------
// AUTOMÓVILES (sedán y hatchback de 3 / 5 puertas)
// El frente, las puertas delanteras y el habitáculo son comunes; cambia la cola.
// ---------------------------------------------------------------------------
const CONFIG_AUTOS = {
  sedan: { cola: 'baul', puertas: 4, R: -2.12, zEjeTras: -1.32 },
  hatch5: { cola: 'porton', puertas: 4, R: -1.7, zEjeTras: -1.24 },
  hatch3: { cola: 'porton', puertas: 2, R: -1.7, zEjeTras: -1.24 },
};

function crearAuto(tipo) {
  const cfg = CONFIG_AUTOS[tipo];
  const { R } = cfg;
  const dz = R + 2.12; // desplazamiento de la cola respecto del sedán
  const auto = new THREE.Group();
  auto.name = tipo;
  const add = (nombre, geo, m) => auto.add(malla(nombre, geo, m));
  // Pares izquierda (+X) / derecha (-X)
  const par = (base, geoIzq, m) => {
    add(`${base}_izq`, geoIzq, m);
    add(`${base}_der`, espejo(geoIzq), m);
  };

  // Medidas generales (sedán): largo 4,55 · ancho 1,76 · alto 1,44
  const XL = 0.865; // plano exterior de los laterales
  const RUEDA = { r: 0.31, ancho: 0.21, x: 0.755, y: 0.31, zDel: 1.38, zTras: cfg.zEjeTras };
  const ARCO = 0.37;
  const baul = cfg.cola === 'baul';
  const dosPuertas = cfg.puertas === 2;
  const finTecho = baul ? -0.92 : -1.4;

  // --- Estructura interna (no seleccionable): cierra los huecos visuales ---
  add('_estructura', perfilX(baul
    ? [[2.12, 0.26], [2.12, 0.64], [1.6, 0.74], [0.98, 0.86], [-1.55, 0.94], [-2.1, 0.92], [-2.12, 0.26]]
    : [[2.12, 0.26], [2.12, 0.64], [1.6, 0.74], [0.98, 0.86], [-1.0, 0.94], [R + 0.02, 0.94], [R + 0.02, 0.26]],
  0, 1.12, 0), MAT.estructura);
  add('_habitaculo', perfilX(
    [[0.96, 0.9], [0.2, 1.37], [finTecho + 0.02, 1.37], [baul ? -1.54 : R + 0.06, 0.97]],
    0, 1.46, 0), MAT.estructura);
  add('_piso', caja(1.6, 0.06, 2.12 - R + 0.1, 0, 0.24, (2.12 + R) / 2), MAT.estructura);

  // --- Superficies superiores ---
  add('capot', perfilX(
    [[2.15, 0.7], [1.6, 0.8], [0.97, 0.915], [0.97, 0.87], [1.6, 0.76], [2.13, 0.66]],
    0, 1.68), MAT.chapa);
  const medioTecho = (0.2 + finTecho) / 2;
  add('techo', perfilX(
    [[0.2, 1.37], [medioTecho, 1.425], [finTecho, 1.37], [finTecho + 0.02, 1.33], [medioTecho, 1.385], [0.2, 1.33]],
    0, 1.42), MAT.chapa);

  // --- Cristales delantero y trasero ---
  add('parabrisas', prisma(
    [[0.8, 0.935, 0.96], [-0.8, 0.935, 0.96], [-0.68, 1.36, 0.2], [0.68, 1.36, 0.2]], 0.02), MAT.vidrio);
  if (baul) {
    add('luneta', prisma(
      [[0.68, 1.36, -0.92], [-0.68, 1.36, -0.92], [-0.8, 0.98, -1.54], [0.8, 0.98, -1.54]], 0.02), MAT.vidrio);
    add('tapa_baul', perfilX(
      [[-1.55, 0.995], [-2.13, 0.975], [-2.16, 0.82], [-2.12, 0.82], [-2.1, 0.935], [-1.55, 0.955]],
      0, 1.62), MAT.chapa);
  } else {
    add('luneta', prisma(
      [[0.66, 1.36, -1.4], [-0.66, 1.36, -1.4], [-0.76, 1.0, R + 0.04], [0.76, 1.0, R + 0.04]], 0.02), MAT.vidrio);
    add('porton_trasero', perfilX(
      [[R + 0.06, 1.02], [R + 0.01, 0.99], [R - 0.02, 0.64], [R + 0.02, 0.64], [R + 0.04, 0.96], [R + 0.08, 0.99]],
      0, 1.58), MAT.chapa);
  }

  // --- Laterales (se modela el izquierdo y se espeja) ---
  par('guardabarros_del', perfilX(
    [[0.97, 0.31], [1.01, 0.31], ...arco(RUEDA.zDel, RUEDA.y, ARCO, Math.PI, 0),
      [2.1, 0.31], [2.1, 0.56], [2.13, 0.69], [1.6, 0.795], [0.97, 0.91]],
    XL, 0.05), MAT.chapa);

  const finPuertaDel = dosPuertas ? -0.45 : -0.11;
  par('puerta_del', perfilX(
    [[0.95, 0.28], [finPuertaDel, 0.28], [finPuertaDel, 0.96], [0.95, 0.925]],
    XL, 0.05), MAT.chapa);

  const finPuertaTras = baul ? -0.88 : -0.8;
  if (!dosPuertas) {
    par('puerta_tras', perfilX(
      [[-0.13, 0.28], [finPuertaTras, 0.28], [finPuertaTras, 0.97], [-0.13, 0.955]],
      XL, 0.05), MAT.chapa);
  }

  const iniGuardTras = dosPuertas ? finPuertaDel - 0.02 : finPuertaTras - 0.02;
  const arcoTrasIni = RUEDA.zTras - ARCO;
  par('guardabarros_tras', perfilX(baul
    ? [[iniGuardTras, 0.31], [iniGuardTras, 0.97], [-1.55, 0.99], [-2.11, 0.965], [-2.13, 0.64], [-2.11, 0.31],
      [arcoTrasIni, 0.31], ...arco(RUEDA.zTras, RUEDA.y, ARCO, Math.PI, 0)]
    : [[iniGuardTras, 0.31], [iniGuardTras, 0.97], [-1.4, 0.985], [R + 0.01, 0.975], [R - 0.01, 0.64], [R + 0.01, 0.31],
      [arcoTrasIni, 0.31], ...arco(RUEDA.zTras, RUEDA.y, ARCO, Math.PI, 0)],
    XL, 0.05), MAT.chapa);

  par('zocalo', perfilX(
    [[0.95, 0.2], [RUEDA.zTras + ARCO + 0.02, 0.2], [RUEDA.zTras + ARCO + 0.02, 0.28], [0.95, 0.28]],
    XL - 0.005, 0.07), MAT.plastico);

  // Habitáculo lateral: plano inclinado (caída hacia adentro)
  const xH = (y) => 0.84 - ((y - 0.95) * 0.13) / 0.42;
  const P = (z, y) => [xH(y), y, z];
  const lado = (nombre, pts, esp, m) => par(nombre, prisma(pts.map(([z, y]) => P(z, y)).reverse(), esp), m);
  lado('parante_a', [[0.95, 0.95], [0.84, 0.97], [0.13, 1.35], [0.2, 1.37]], 0.03, MAT.chapa);
  const b0 = dosPuertas ? -0.4 : -0.09; // inicio del parante B
  const b1 = b0 - 0.11;
  lado('ventanilla_del', [[0.83, 0.97], [b0, 0.97], [b0, 1.35], [0.13, 1.35]], 0.015, MAT.vidrio);
  lado('parante_b', [[b0, 0.96], [b1, 0.96], [b1, 1.36], [b0, 1.36]], 0.03, MAT.plastico);
  if (baul) {
    lado('ventanilla_tras', [[b1, 0.97], [-1.24, 0.97], [-0.86, 1.35], [b1, 1.35]], 0.015, MAT.vidrio);
    lado('parante_c', [[-1.24, 0.965], [-1.54, 0.985], [-0.92, 1.37], [-0.86, 1.355]], 0.03, MAT.chapa);
  } else {
    const c0 = dosPuertas ? -1.1 : -0.86; // fin de la ventanilla trasera
    lado('ventanilla_tras', [[b1, 0.97], [c0, 0.97], [c0 - 0.05, 1.35], [b1, 1.35]], 0.015, MAT.vidrio);
    lado('parante_c', [[c0, 0.965], [R + 0.08, 0.985], [-1.38, 1.37], [c0 - 0.05, 1.355]], 0.03, MAT.chapa);
  }

  // Espejos retrovisores
  par('espejo', mergeGeos([
    caja(0.16, 0.11, 0.09, 0.95, 1.02, 0.8).toNonIndexed(),
    caja(0.1, 0.04, 0.05, 0.86, 0.99, 0.82).toNonIndexed(),
  ]), MAT.plastico);

  // --- Frente ---
  add('paragolpes_del', perfilX(
    [[2.06, 0.22], [2.23, 0.24], [2.285, 0.4], [2.255, 0.565], [2.06, 0.575]],
    0, 1.78, 0.02), MAT.plastico);
  add('parrilla', caja(0.86, 0.11, 0.06, 0, 0.635, 2.13), MAT.estructura);
  par('optica_del', prisma(
    [[0.43, 0.585, 2.165], [0.84, 0.6, 2.13], [0.83, 0.7, 2.1], [0.43, 0.69, 2.14]].reverse(), 0.05), MAT.opticaDel);
  add('_patente_del', caja(0.4, 0.11, 0.015, 0, 0.42, 2.288), MAT.patente);

  // --- Cola ---
  add('paragolpes_tras', perfilX(
    [[-2.06, 0.24], [-2.235, 0.26], [-2.28, 0.42], [-2.25, 0.62], [-2.06, 0.63]].map(([z, y]) => [z + dz, y]),
    0, 1.78, 0.02), MAT.plastico);
  if (baul) add('panel_trasero', caja(0.9, 0.2, 0.05, 0, 0.72, -2.12), MAT.chapa);
  par('optica_tras', prisma(
    (baul
      ? [[0.45, 0.63, -2.15], [0.45, 0.81, -2.14], [0.83, 0.8, -2.1], [0.84, 0.64, -2.12]]
      : [[0.52, 0.66, R - 0.045], [0.52, 0.9, R - 0.04], [0.81, 0.9, R - 0.01], [0.82, 0.66, R - 0.015]]
    ).reverse(), 0.05), MAT.opticaTras);
  add('_patente_tras', caja(0.4, 0.11, 0.015, 0, 0.72, baul ? -2.148 : R - 0.035), MAT.patente);

  // --- Ruedas (grupo: neumático + llanta) ---
  const rueda = (nombre, x, z) => {
    const g = new THREE.Group();
    g.name = nombre;
    const cubierta = new THREE.CylinderGeometry(RUEDA.r, RUEDA.r, RUEDA.ancho, 18);
    cubierta.rotateZ(Math.PI / 2);
    const llanta = new THREE.CylinderGeometry(RUEDA.r * 0.6, RUEDA.r * 0.6, RUEDA.ancho + 0.01, 10);
    llanta.rotateZ(Math.PI / 2);
    g.add(malla(`${nombre}__neumatico`, cubierta, MAT.neumatico));
    g.add(malla(`${nombre}__llanta`, llanta, MAT.llanta));
    g.position.set(x, RUEDA.y, z);
    auto.add(g);
  };
  rueda('rueda_del_izq', RUEDA.x, RUEDA.zDel);
  rueda('rueda_del_der', -RUEDA.x, RUEDA.zDel);
  rueda('rueda_tras_izq', RUEDA.x, RUEDA.zTras);
  rueda('rueda_tras_der', -RUEDA.x, RUEDA.zTras);

  return auto;
}

function mergeGeos(geos) {
  const total = geos.reduce((n, g) => n + g.attributes.position.count, 0);
  const pos = new Float32Array(total * 3);
  let off = 0;
  for (const g of geos) {
    pos.set(g.attributes.position.array, off);
    off += g.attributes.position.array.length;
  }
  const out = new THREE.BufferGeometry();
  out.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  out.computeVertexNormals();
  return out;
}

// ---------------------------------------------------------------------------
// Exportación
// ---------------------------------------------------------------------------
async function exportar(objeto, archivo) {
  // Quitar atributos innecesarios (uv) para reducir el peso
  objeto.traverse((o) => {
    if (o.isMesh) {
      // Sin índices y con normales por cara: mantiene el aspecto facetado (low-poly)
      o.geometry.deleteAttribute('uv');
      if (o.geometry.index) o.geometry = o.geometry.toNonIndexed();
      o.geometry.deleteAttribute('normal');
      o.geometry.computeVertexNormals();
    }
  });
  const exporter = new GLTFExporter();
  const glb = await exporter.parseAsync(objeto, { binary: true });
  mkdirSync(SALIDA, { recursive: true });
  const destino = join(SALIDA, archivo);
  writeFileSync(destino, Buffer.from(glb));
  const piezas = [];
  objeto.traverse((o) => { if ((o.isMesh || o.isGroup) && o.name && !o.name.startsWith('_') && !o.name.includes('__') && o !== objeto) piezas.push(o.name); });
  console.log(`✔ ${archivo}  ${(glb.byteLength / 1024).toFixed(1)} KB  ·  ${piezas.length} piezas seleccionables`);
  return piezas;
}

const soloUno = process.argv.find((x) => x.startsWith('--solo='))?.slice(7);
for (const tipo of Object.keys(CONFIG_AUTOS)) {
  if (soloUno && soloUno !== tipo) continue;
  const piezas = await exportar(crearAuto(tipo), `${tipo}.glb`);
  if (process.argv.includes('--listar')) console.log('  ' + piezas.join(' '));
}
