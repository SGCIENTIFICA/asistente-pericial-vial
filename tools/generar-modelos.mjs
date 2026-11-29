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
// Utilidades para piezas tubulares (moto)
// ---------------------------------------------------------------------------
/** Cilindro entre dos puntos [x,y,z]. */
function tubo(p1, p2, r, seg = 8) {
  const a = new THREE.Vector3(...p1), b = new THREE.Vector3(...p2);
  const largo = a.distanceTo(b);
  const geo = new THREE.CylinderGeometry(r, r, largo, seg);
  const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), b.clone().sub(a).normalize());
  geo.applyQuaternion(q);
  const m = a.clone().add(b).multiplyScalar(0.5);
  geo.translate(m.x, m.y, m.z);
  return geo.toNonIndexed();
}
const unir = (...geos) => mergeGeos(geos.map((g) => (g.index ? g.toNonIndexed() : g)));

/** Banda en arco (guardabarros) en el plano z-y, extruida a lo ancho. */
function arcoBanda(cz, cy, rInt, rExt, a0, a1, ancho, x = 0) {
  const ext = arco(cz, cy, rExt, a0, a1, 10);
  const int = arco(cz, cy, rInt, a1, a0, 10);
  return perfilX([...ext, ...int], x, ancho, 0.004);
}

// ---------------------------------------------------------------------------
// CAMIONETA PICK-UP DOBLE CABINA (largo 5,3 m · ancho 1,86 m · alto 1,84 m)
// ---------------------------------------------------------------------------
function crearCamioneta() {
  const cam = new THREE.Group();
  cam.name = 'camioneta';
  const add = (nombre, geo, m) => cam.add(malla(nombre, geo, m));
  const par = (base, geoIzq, m) => {
    add(`${base}_izq`, geoIzq, m);
    add(`${base}_der`, espejo(geoIzq), m);
  };
  const XL = 0.92;
  const RUEDA = { r: 0.38, ancho: 0.26, x: 0.8, y: 0.38, zDel: 1.72, zTras: -1.68 };
  const ARCO = 0.45;

  // Estructura interna y bajos (no seleccionables)
  add('_estructura', perfilX([[2.5, 0.45], [2.5, 1.04], [1.25, 1.18], [-1.08, 1.24], [-1.08, 0.45]], 0, 1.2, 0), MAT.estructura);
  add('_habitaculo', perfilX([[1.21, 1.2], [0.45, 1.78], [-1.05, 1.78], [-1.07, 1.24]], 0, 1.64, 0), MAT.estructura);
  add('_bajos', caja(1.2, 0.12, 5.0, 0, 0.46, 0), MAT.estructura);
  add('_piso_caja', caja(1.76, 0.04, 1.5, 0, 0.76, -1.87), MAT.estructura);
  add('_frente_caja', caja(1.76, 0.5, 0.04, 0, 1.01, -1.12), MAT.chapa);

  // Frente
  add('paragolpes_del', perfilX([[2.42, 0.4], [2.62, 0.42], [2.67, 0.6], [2.62, 0.8], [2.42, 0.81]], 0, 1.86, 0.02), MAT.plastico);
  add('parrilla', caja(1.1, 0.24, 0.06, 0, 0.93, 2.55), MAT.estructura);
  par('optica_del', prisma([[0.56, 0.86, 2.56], [0.89, 0.88, 2.5], [0.88, 1.04, 2.47], [0.56, 1.03, 2.54]].reverse(), 0.05), MAT.opticaDel);
  add('capot', perfilX([[2.58, 1.07], [1.9, 1.15], [1.24, 1.22], [1.24, 1.17], [1.9, 1.11], [2.56, 1.03]], 0, 1.8), MAT.chapa);
  add('_patente_del', caja(0.4, 0.11, 0.015, 0, 0.62, 2.672), MAT.patente);

  // Cabina
  add('parabrisas', prisma([[0.86, 1.24, 1.22], [-0.86, 1.24, 1.22], [-0.76, 1.77, 0.45], [0.76, 1.77, 0.45]], 0.02), MAT.vidrio);
  add('techo', perfilX([[0.45, 1.78], [-0.3, 1.84], [-1.06, 1.79], [-1.04, 1.74], [-0.3, 1.8], [0.45, 1.74]], 0, 1.58), MAT.chapa);
  add('luneta', prisma([[0.66, 1.72, -1.075], [-0.66, 1.72, -1.075], [-0.68, 1.3, -1.085], [0.68, 1.3, -1.085]].reverse(), 0.02), MAT.vidrio);

  // Laterales de cabina
  par('guardabarros_del', perfilX([[1.22, 0.5], [1.27, 0.5], ...arco(RUEDA.zDel, RUEDA.y, ARCO, Math.PI, 0),
    [2.48, 0.5], [2.48, 0.8], [2.53, 1.03], [1.9, 1.11], [1.22, 1.2]], XL, 0.05), MAT.chapa);
  par('puerta_del', perfilX([[1.2, 0.5], [0.05, 0.5], [0.05, 1.25], [1.2, 1.22]], XL, 0.05), MAT.chapa);
  par('puerta_tras', perfilX([[0.03, 0.5], [-1.04, 0.5], [-1.04, 1.26], [0.03, 1.25]], XL, 0.05), MAT.chapa);
  par('zocalo', perfilX([[1.18, 0.4], [-1.06, 0.4], [-1.06, 0.48], [1.18, 0.48]], XL + 0.05, 0.12), MAT.plastico);

  const xH = (y) => 0.9 - ((y - 1.25) * 0.12) / 0.53;
  const P = (z, y) => [xH(y), y, z];
  const lado = (nombre, pts, esp, m) => par(nombre, prisma(pts.map(([z, y]) => P(z, y)).reverse(), esp), m);
  lado('parante_a', [[1.22, 1.25], [1.1, 1.27], [0.4, 1.76], [0.46, 1.78]], 0.03, MAT.chapa);
  lado('ventanilla_del', [[1.08, 1.28], [0.08, 1.28], [0.08, 1.75], [0.4, 1.75]], 0.015, MAT.vidrio);
  lado('parante_b', [[0.08, 1.27], [-0.04, 1.27], [-0.04, 1.76], [0.08, 1.76]], 0.03, MAT.plastico);
  lado('ventanilla_tras', [[-0.04, 1.28], [-0.92, 1.28], [-0.92, 1.75], [-0.04, 1.75]], 0.015, MAT.vidrio);
  lado('parante_c', [[-0.92, 1.27], [-1.07, 1.27], [-1.07, 1.77], [-0.92, 1.77]], 0.03, MAT.chapa);
  par('espejo', unir(caja(0.18, 0.15, 0.1, 1.0, 1.33, 1.08), caja(0.1, 0.05, 0.06, 0.91, 1.3, 1.1)), MAT.plastico);

  // Caja de carga
  par('caja_lateral', perfilX([[-1.12, 0.5], [-1.12, 1.27], [-2.62, 1.27], [-2.62, 0.5], [-2.13, 0.5],
    ...arco(RUEDA.zTras, RUEDA.y, ARCO, Math.PI, 0), [-1.23, 0.5]], XL, 0.06), MAT.chapa);
  add('porton_caja', perfilX([[-2.6, 0.62], [-2.6, 1.27], [-2.65, 1.27], [-2.65, 0.62]], 0, 1.72), MAT.chapa);
  par('optica_tras', prisma([[0.78, 0.86, -2.665], [0.78, 1.22, -2.665], [0.93, 1.22, -2.64], [0.93, 0.86, -2.64]].reverse(), 0.04), MAT.opticaTras);
  add('paragolpes_tras', perfilX([[-2.55, 0.42], [-2.74, 0.44], [-2.76, 0.6], [-2.55, 0.62]], 0, 1.84, 0.015), MAT.llanta);
  add('_patente_tras', caja(0.4, 0.11, 0.015, 0, 0.72, -2.658), MAT.patente);

  // Ruedas
  const rueda = (nombre, x, z) => {
    const g = new THREE.Group();
    g.name = nombre;
    const cubierta = new THREE.CylinderGeometry(RUEDA.r, RUEDA.r, RUEDA.ancho, 20);
    cubierta.rotateZ(Math.PI / 2);
    const llanta = new THREE.CylinderGeometry(RUEDA.r * 0.58, RUEDA.r * 0.58, RUEDA.ancho + 0.01, 10);
    llanta.rotateZ(Math.PI / 2);
    g.add(malla(`${nombre}__neumatico`, cubierta, MAT.neumatico));
    g.add(malla(`${nombre}__llanta`, llanta, MAT.llanta));
    g.position.set(x, RUEDA.y, z);
    cam.add(g);
  };
  rueda('rueda_del_izq', RUEDA.x, RUEDA.zDel);
  rueda('rueda_del_der', -RUEDA.x, RUEDA.zDel);
  rueda('rueda_tras_izq', RUEDA.x, RUEDA.zTras);
  rueda('rueda_tras_der', -RUEDA.x, RUEDA.zTras);
  return cam;
}

// ---------------------------------------------------------------------------
// MOTOCICLETA (tipo calle 150–250 cc · largo 2,0 m · alto 1,15 m)
// ---------------------------------------------------------------------------
function crearMoto() {
  const moto = new THREE.Group();
  moto.name = 'moto';
  const add = (nombre, geo, m) => moto.add(malla(nombre, geo, m));
  const pintura = mat('pintura_moto', 0xb03a2e, { metalness: 0.4, roughness: 0.4 });
  const metal = mat('metal', 0x8e989f, { metalness: 0.7, roughness: 0.35 });

  const R = { r: 0.3, ancho: 0.11, y: 0.3, zDel: 0.72, zTras: -0.66 };
  const rueda = (nombre, z) => {
    const g = new THREE.Group();
    g.name = nombre;
    const cubierta = new THREE.CylinderGeometry(R.r, R.r, R.ancho, 22);
    cubierta.rotateZ(Math.PI / 2);
    const llanta = new THREE.CylinderGeometry(R.r * 0.72, R.r * 0.72, R.ancho + 0.01, 12);
    llanta.rotateZ(Math.PI / 2);
    const maza = new THREE.CylinderGeometry(0.05, 0.05, R.ancho + 0.05, 8);
    maza.rotateZ(Math.PI / 2);
    g.add(malla(`${nombre}__neumatico`, cubierta, MAT.neumatico));
    g.add(malla(`${nombre}__llanta`, unir(llanta, maza), MAT.llanta));
    g.position.set(0, R.y, z);
    moto.add(g);
  };
  rueda('rueda_del', R.zDel);
  rueda('rueda_tras', R.zTras);

  // Tren delantero
  const cabezal = [0, 0.92, 0.5];
  add('horquilla', unir(
    tubo([0.085, R.y, R.zDel], [0.085, 0.95, 0.5], 0.026),
    tubo([-0.085, R.y, R.zDel], [-0.085, 0.95, 0.5], 0.026),
    caja(0.22, 0.05, 0.08, 0, 0.9, 0.52),
  ), metal);
  add('guardabarros_del', arcoBanda(R.zDel, R.y, 0.33, 0.355, Math.PI * 0.18, Math.PI * 0.82, 0.13), pintura);
  const faro = new THREE.CylinderGeometry(0.085, 0.1, 0.1, 14);
  faro.rotateX(Math.PI / 2);
  faro.translate(0, 0.88, 0.63);
  add('optica_del', faro, MAT.opticaDel);
  add('manubrio', unir(
    tubo([-0.34, 1.02, 0.45], [0.34, 1.02, 0.45], 0.014),
    tubo([0, 0.95, 0.5], [0, 1.02, 0.46], 0.02),
    tubo([0.28, 1.02, 0.45], [0.38, 1.02, 0.45], 0.022),
    tubo([-0.28, 1.02, 0.45], [-0.38, 1.02, 0.45], 0.022),
  ), MAT.plastico);
  add('manija_izq', tubo([0.22, 1.035, 0.48], [0.36, 1.03, 0.51], 0.008), metal);
  add('manija_der', espejo(tubo([0.22, 1.035, 0.48], [0.36, 1.03, 0.51], 0.008)), metal);
  const esp = unir(tubo([0.27, 1.02, 0.45], [0.31, 1.2, 0.47], 0.007), caja(0.1, 0.06, 0.02, 0.32, 1.22, 0.47));
  add('espejo_izq', esp, MAT.plastico);
  add('espejo_der', espejo(esp), MAT.plastico);
  add('tablero', caja(0.14, 0.08, 0.06, 0, 1.03, 0.55), MAT.estructura);

  // Cuadro, motor y transmisión
  add('cuadro', unir(
    tubo(cabezal, [0, 0.86, -0.1], 0.028),
    tubo(cabezal, [0, 0.4, 0.32], 0.026),
    tubo([0, 0.86, -0.1], [0, 0.42, -0.2], 0.026),
    tubo([0, 0.86, -0.1], [0, 0.86, -0.75], 0.018),
  ), metal);
  add('motor', perfilX([[0.3, 0.33], [0.3, 0.6], [0.08, 0.76], [-0.22, 0.7], [-0.25, 0.42], [-0.05, 0.27]], 0, 0.3, 0.015), metal);
  add('basculante', unir(
    tubo([0.1, 0.42, -0.2], [0.1, R.y, R.zTras], 0.022),
    tubo([-0.1, 0.42, -0.2], [-0.1, R.y, R.zTras], 0.022),
    tubo([0.1, 0.55, -0.62], [0.1, 0.84, -0.42], 0.02),
    tubo([-0.1, 0.55, -0.62], [-0.1, 0.84, -0.42], 0.02),
  ), MAT.plastico);
  add('escape', unir(
    tubo([-0.1, 0.36, 0.25], [-0.15, 0.3, -0.2], 0.022),
    tubo([-0.15, 0.3, -0.2], [-0.18, 0.4, -0.4], 0.022),
    tubo([-0.18, 0.4, -0.38], [-0.2, 0.52, -0.86], 0.055, 10),
  ), metal);
  add('posapie_izq', caja(0.1, 0.025, 0.04, 0.2, 0.37, -0.08), metal);
  add('posapie_der', caja(0.1, 0.025, 0.04, -0.2, 0.37, -0.08), metal);

  // Carrocería
  add('tanque', perfilX([[0.44, 0.84], [0.42, 0.98], [0.24, 1.05], [-0.04, 1.0], [-0.12, 0.84]], 0, 0.34, 0.03), pintura);
  add('asiento', perfilX([[-0.08, 0.87], [-0.12, 0.96], [-0.62, 0.94], [-0.66, 0.87]], 0, 0.27, 0.02), MAT.estructura);
  add('cacha_izq', perfilX([[-0.1, 0.62], [-0.1, 0.86], [-0.6, 0.86], [-0.46, 0.62]], 0.14, 0.02), pintura);
  add('cacha_der', espejo(perfilX([[-0.1, 0.62], [-0.1, 0.86], [-0.6, 0.86], [-0.46, 0.62]], 0.14, 0.02)), pintura);
  add('colin', perfilX([[-0.6, 0.86], [-0.64, 0.95], [-0.96, 0.92], [-0.98, 0.85]], 0, 0.2, 0.015), pintura);
  add('guardabarros_tras', arcoBanda(R.zTras, R.y, 0.33, 0.355, Math.PI * 0.35, Math.PI * 0.85, 0.13), MAT.plastico);
  add('optica_tras', caja(0.12, 0.06, 0.04, 0, 0.88, -0.99), MAT.opticaTras);
  add('_patente_tras', caja(0.18, 0.11, 0.01, 0, 0.74, -0.97), MAT.patente);
  return moto;
}

// ---------------------------------------------------------------------------
// FURGONES: furgoneta (tipo Kangoo / Partner / Qubo) y utilitario (tipo Trafic)
// ---------------------------------------------------------------------------
const CONFIG_FURGONES = {
  // largo 4,3 m · alto 1,84 m · capot corto
  furgoneta: { F: 2.15, R: -2.12, XL: 0.9, H: 1.84, capot: [2.12, 0.98, 1.32, 1.12], parabTop: 0.55,
    rueda: { r: 0.32, ancho: 0.21, x: 0.77, zDel: 1.55, zTras: -1.42 }, arco: 0.39, puertaDel: [1.1, 0.15], corrediza: [0.03, -0.95] },
  // largo 5,0 m · alto 1,98 m · frente casi plano
  utilitario: { F: 2.52, R: -2.5, XL: 0.97, H: 1.98, capot: [2.5, 1.04, 2.0, 1.16], parabTop: 1.3,
    rueda: { r: 0.34, ancho: 0.22, x: 0.84, zDel: 2.1, zTras: -1.75 }, arco: 0.41, puertaDel: [1.66, 0.82], corrediza: [0.7, -0.6] },
};

function crearFurgon(tipo) {
  const c = CONFIG_FURGONES[tipo];
  const { F, R, XL, H } = c;
  const [zc0, yc0, zc1, yc1] = c.capot; // capot: frente (z,y) → base del parabrisas (z,y)
  const RU = { ...c.rueda, y: c.rueda.r };
  const g = new THREE.Group();
  g.name = tipo;
  const add = (n, geo, m) => g.add(malla(n, geo, m));
  const par = (base, geoIzq, m) => { add(`${base}_izq`, geoIzq, m); add(`${base}_der`, espejo(geoIzq), m); };
  const belt = yc1 + 0.03;
  const yTecho = H - 0.05;

  add('_estructura', perfilX([[F - 0.05, 0.42], [F - 0.05, yc0 - 0.04], [zc1, yc1 - 0.04], [R + 0.03, belt], [R + 0.03, 0.42]], 0, 1.2, 0), MAT.estructura);
  add('_habitaculo', perfilX([[zc1 - 0.02, yc1], [c.parabTop, yTecho - 0.03], [R + 0.05, yTecho - 0.03], [R + 0.05, belt]], 0, 2 * XL - 0.16, 0), MAT.estructura);
  add('_piso', caja(2 * XL - 0.3, 0.06, F - R - 0.2, 0, 0.36, (F + R) / 2), MAT.estructura);

  // Frente
  add('paragolpes_del', perfilX([[F - 0.18, 0.3], [F, 0.32], [F + 0.05, 0.48], [F + 0.02, 0.66], [F - 0.18, 0.67]], 0, 2 * XL + 0.02, 0.02), MAT.plastico);
  add('parrilla', caja(0.9, 0.2, 0.06, 0, (0.67 + yc0) / 2, F - 0.04), MAT.estructura);
  par('optica_del', prisma([[0.48, 0.72, F - 0.02], [XL - 0.04, 0.74, F - 0.07], [XL - 0.05, yc0 - 0.04, F - 0.1], [0.48, yc0 - 0.05, F - 0.05]].reverse(), 0.05), MAT.opticaDel);
  add('capot', perfilX([[zc0, yc0], [zc1, yc1], [zc1, yc1 - 0.05], [zc0 - 0.02, yc0 - 0.04]], 0, 2 * XL - 0.08), MAT.chapa);
  add('_patente_del', caja(0.4, 0.11, 0.015, 0, 0.5, F + 0.045), MAT.patente);
  add('parabrisas', prisma([[XL - 0.06, yc1 + 0.02, zc1 - 0.02], [-(XL - 0.06), yc1 + 0.02, zc1 - 0.02], [-(XL - 0.14), yTecho - 0.04, c.parabTop], [XL - 0.14, yTecho - 0.04, c.parabTop]], 0.02), MAT.vidrio);
  add('techo', perfilX([[c.parabTop, yTecho - 0.02], [R + 0.02, yTecho - 0.02], [R + 0.02, H], [c.parabTop + 0.05, H]], 0, 2 * XL - 0.1), MAT.chapa);

  // Laterales: cabina
  par('guardabarros_del', perfilX([[c.puertaDel[0] + 0.02, 0.42], [RU.zDel - c.arco, 0.42], ...arco(RU.zDel, RU.y, c.arco, Math.PI, 0),
    [F - 0.05, 0.42], [F - 0.05, 0.67], [zc0, yc0], [zc1, yc1], [c.puertaDel[0] + 0.02, yc1]].filter(([z]) => z <= F), XL, 0.05), MAT.chapa);
  const [pd0, pd1] = c.puertaDel;
  const arcoEnPuerta = RU.zDel - c.arco < pd0; // en el utilitario la rueda delantera queda bajo la puerta
  par('puerta_del', perfilX(arcoEnPuerta
    ? [[pd0, RU.y + c.arco * 0.75], [pd0, belt], [pd1, belt], [pd1, 0.42], [RU.zDel - c.arco, 0.42], ...arco(RU.zDel, RU.y, c.arco, Math.PI, Math.PI * 0.6, 4)]
    : [[pd0, 0.42], [pd1, 0.42], [pd1, belt], [pd0, belt - 0.02]], XL, 0.05), MAT.chapa);
  const xH = (y) => XL - 0.02 - ((y - belt) * 0.06) / (yTecho - belt);
  const P = (z, y) => [xH(y), y, z];
  const lado = (n, pts, esp, m) => par(n, prisma(pts.map(([z, y]) => P(z, y)).reverse(), esp), m);
  lado('parante_a', [[zc1, belt], [pd0 - 0.04, belt], [c.parabTop - 0.06, yTecho - 0.05], [c.parabTop, yTecho - 0.03]], 0.03, MAT.chapa);
  lado('ventanilla_del', [[pd0 - 0.06, belt + 0.02], [pd1 + 0.04, belt + 0.02], [pd1 + 0.04, yTecho - 0.06], [c.parabTop - 0.08, yTecho - 0.06]], 0.015, MAT.vidrio);
  lado('parante_b', [[pd1 + 0.02, belt], [pd1 - 0.1, belt], [pd1 - 0.1, yTecho - 0.04], [pd1 + 0.02, yTecho - 0.04]], 0.03, MAT.plastico);
  par('espejo', unir(caja(0.16, 0.2, 0.08, XL + 0.12, belt + 0.1, pd0 - 0.05), caja(0.1, 0.04, 0.05, XL + 0.04, belt + 0.06, pd0 - 0.04)), MAT.plastico);

  // Laterales: zona de carga (corrediza a la derecha, como en la mayoría de los modelos)
  const [cz0, cz1] = c.corrediza;
  const lateralTras = (z0) => perfilX([[z0, 0.42], [z0, yTecho], [R, yTecho], [R, 0.42], [RU.zTras - c.arco, 0.42], ...arco(RU.zTras, RU.y, c.arco, Math.PI, 0), [RU.zTras + c.arco, 0.42]], XL, 0.05);
  add('lateral_trasero_izq', lateralTras(pd1 - 0.12), MAT.chapa);
  add('lateral_trasero_der', espejo(lateralTras(cz1 - 0.02)), MAT.chapa);
  add('puerta_corrediza', espejo(perfilX([[cz0, 0.42], [cz1, 0.42], [cz1, yTecho - 0.04], [cz0, yTecho - 0.04]], XL + 0.012, 0.05)), MAT.chapa);
  add('parante_b_carga', espejo(perfilX([[pd1 - 0.12, 0.42], [cz0 + 0.01, 0.42], [cz0 + 0.01, yTecho], [pd1 - 0.12, yTecho]], XL, 0.05)), MAT.chapa);

  // Cola: puertas traseras de doble hoja
  const hoja = (x) => caja(XL - 0.04, yTecho - 0.62, 0.05, x, (yTecho + 0.62) / 2, R - 0.02);
  add('puerta_trasera_izq', hoja((XL - 0.04) / 2 + 0.01), MAT.chapa);
  add('puerta_trasera_der', hoja(-((XL - 0.04) / 2 + 0.01)), MAT.chapa);
  par('optica_tras', prisma([[XL - 0.13, 0.75, R - 0.06], [XL - 0.13, 1.15, R - 0.06], [XL, 1.15, R - 0.03], [XL, 0.75, R - 0.03]].reverse(), 0.04), MAT.opticaTras);
  add('paragolpes_tras', perfilX([[R + 0.15, 0.3], [R - 0.08, 0.32], [R - 0.12, 0.46], [R - 0.08, 0.62], [R + 0.15, 0.63]], 0, 2 * XL + 0.02, 0.02), MAT.plastico);
  add('_patente_tras', caja(0.4, 0.11, 0.015, 0, 0.78, R - 0.055), MAT.patente);

  ruedasAuto(g, RU);
  return g;
}

/** Cuatro ruedas (grupo neumático + llanta) con los nombres estándar. */
function ruedasAuto(g, RU, dual = false) {
  const rueda = (nombre, x, z, doble) => {
    const gr = new THREE.Group();
    gr.name = nombre;
    const ancho = doble ? RU.ancho * 2 + 0.03 : RU.ancho;
    const cubierta = new THREE.CylinderGeometry(RU.r, RU.r, ancho, 20);
    cubierta.rotateZ(Math.PI / 2);
    const llanta = new THREE.CylinderGeometry(RU.r * 0.58, RU.r * 0.58, ancho + 0.01, 10);
    llanta.rotateZ(Math.PI / 2);
    gr.add(malla(`${nombre}__neumatico`, cubierta, MAT.neumatico));
    gr.add(malla(`${nombre}__llanta`, llanta, MAT.llanta));
    gr.position.set(x, RU.y, z);
    g.add(gr);
  };
  rueda('rueda_del_izq', RU.x, RU.zDel);
  rueda('rueda_del_der', -RU.x, RU.zDel);
  const xT = dual ? RU.x - RU.ancho / 2 : RU.x;
  rueda('rueda_tras_izq', xT, RU.zTras, dual);
  rueda('rueda_tras_der', -xT, RU.zTras, dual);
}

// ---------------------------------------------------------------------------
// COLECTIVO / ÓMNIBUS urbano (largo 12 m · ancho 2,5 m · alto 3,2 m)
// Puertas sobre el lateral derecho, como en Argentina.
// ---------------------------------------------------------------------------
function crearColectivo() {
  const g = new THREE.Group();
  g.name = 'colectivo';
  const add = (n, geo, m) => g.add(malla(n, geo, m));
  const F = 6.0, R = -6.0, XL = 1.25, H = 3.15;
  const RU = { r: 0.5, ancho: 0.28, x: 1.02, y: 0.5, zDel: 3.6, zTras: -2.4 };
  const A = 0.7; // radio del pasarruedas
  const pintura = mat('pintura_colectivo', 0xe8b923, { metalness: 0.3, roughness: 0.5 });

  add('_estructura', caja(2 * XL - 0.2, H - 0.45, F - R - 0.1, 0, (H + 0.4) / 2, 0), MAT.estructura);

  // Frente
  add('paragolpes_del', caja(2 * XL + 0.04, 0.4, 0.16, 0, 0.55, F + 0.02), MAT.plastico);
  add('frente', caja(2 * XL - 0.02, 0.7, 0.08, 0, 1.1, F - 0.02), pintura);
  add('parabrisas', prisma([[XL - 0.04, 1.47, F - 0.02], [-(XL - 0.04), 1.47, F - 0.02], [-(XL - 0.04), 2.85, F - 0.12], [XL - 0.04, 2.85, F - 0.12]], 0.03), MAT.vidrio);
  add('_cartel', caja(2 * XL - 0.3, 0.22, 0.04, 0, 2.98, F - 0.12), MAT.opticaDel);
  add('optica_del_izq', caja(0.36, 0.16, 0.04, XL - 0.25, 0.9, F + 0.025), MAT.opticaDel);
  add('optica_del_der', caja(0.36, 0.16, 0.04, -(XL - 0.25), 0.9, F + 0.025), MAT.opticaDel);
  add('_patente_del', caja(0.4, 0.11, 0.015, 0, 0.55, F + 0.105), MAT.patente);
  const brazo = unir(tubo([XL, 2.6, F - 0.2], [XL + 0.25, 2.55, F + 0.25], 0.025), caja(0.08, 0.4, 0.22, XL + 0.27, 2.3, F + 0.27));
  add('espejo_izq', brazo, MAT.plastico);
  add('espejo_der', espejo(brazo), MAT.plastico);

  // Techo y cola
  add('techo', caja(2 * XL - 0.04, 0.1, F - R - 0.04, 0, H - 0.05, 0), MAT.chapa);
  add('panel_trasero', caja(2 * XL - 0.02, H - 0.5, 0.06, 0, (H + 0.5) / 2 - 0.05, R + 0.01), pintura);
  add('luneta', caja(1.6, 0.6, 0.03, 0, 2.4, R - 0.03), MAT.vidrio);
  add('optica_tras_izq', caja(0.25, 0.3, 0.04, XL - 0.2, 1.05, R - 0.04), MAT.opticaTras);
  add('optica_tras_der', caja(0.25, 0.3, 0.04, -(XL - 0.2), 1.05, R - 0.04), MAT.opticaTras);
  add('paragolpes_tras', caja(2 * XL + 0.04, 0.38, 0.16, 0, 0.55, R - 0.04), MAT.plastico);
  add('_patente_tras', caja(0.4, 0.11, 0.015, 0, 0.82, R - 0.06), MAT.patente);

  // Laterales (con pasarruedas) y ventanillas
  const lateral = perfilX([[F - 0.04, 0.35], [F - 0.04, H - 0.1], [R + 0.04, H - 0.1], [R + 0.04, 0.35],
    [RU.zTras - A, 0.35], ...arco(RU.zTras, 0.35, A, Math.PI, 0), [RU.zDel - A, 0.35], ...arco(RU.zDel, 0.35, A, Math.PI, 0)], XL, 0.05);
  add('lateral_izq', lateral, pintura);
  add('lateral_der', espejo(lateral), pintura);
  const vidrio = (z0, z1) => perfilX([[z0, 1.5], [z1, 1.5], [z1, 2.75], [z0, 2.75]], XL + 0.04, 0.02, 0.003);
  add('ventanillas_izq', vidrio(5.5, -5.6), MAT.vidrio);
  add('ventanillas_der', espejo(unir(vidrio(4.75, 0.95), vidrio(-0.45, -5.6))), MAT.vidrio);
  add('puerta_delantera', espejo(perfilX([[5.95, 0.4], [4.85, 0.4], [4.85, 2.85], [5.95, 2.85]], XL + 0.05, 0.03)), MAT.vidrio);
  add('puerta_central', espejo(perfilX([[0.85, 0.4], [-0.35, 0.4], [-0.35, 2.85], [0.85, 2.85]], XL + 0.05, 0.03)), MAT.vidrio);

  ruedasAuto(g, RU, true);
  return g;
}

// ---------------------------------------------------------------------------
// MOTO 110 cc tipo "cub" (Wave / Blitz / Biz): cuadro bajo, escudo y carenado
// ---------------------------------------------------------------------------
function crearMoto110() {
  const m = new THREE.Group();
  m.name = 'moto110';
  const add = (n, geo, mt) => m.add(malla(n, geo, mt));
  const pintura = mat('pintura_110', 0x1f5fa8, { metalness: 0.35, roughness: 0.45 });
  const metal = mat('metal', 0x8e989f, { metalness: 0.7, roughness: 0.35 });
  const R = { r: 0.28, ancho: 0.08, y: 0.28, zDel: 0.62, zTras: -0.62 };
  const rueda = (nombre, z) => {
    const g = new THREE.Group();
    g.name = nombre;
    const cubierta = new THREE.CylinderGeometry(R.r, R.r, R.ancho, 22);
    cubierta.rotateZ(Math.PI / 2);
    const llanta = new THREE.CylinderGeometry(R.r * 0.78, R.r * 0.78, R.ancho + 0.01, 12);
    llanta.rotateZ(Math.PI / 2);
    g.add(malla(`${nombre}__neumatico`, cubierta, MAT.neumatico));
    g.add(malla(`${nombre}__llanta`, llanta, MAT.llanta));
    g.position.set(0, R.y, z);
    m.add(g);
  };
  rueda('rueda_del', R.zDel);
  rueda('rueda_tras', R.zTras);

  add('horquilla', unir(tubo([0.06, R.y, R.zDel], [0.06, 0.85, 0.44], 0.022), tubo([-0.06, R.y, R.zDel], [-0.06, 0.85, 0.44], 0.022)), metal);
  add('guardabarros_del', arcoBanda(R.zDel, R.y, 0.3, 0.325, Math.PI * 0.2, Math.PI * 0.8, 0.11), pintura);
  add('carenado_del', perfilX([[0.56, 0.9], [0.58, 1.0], [0.45, 1.08], [0.3, 1.05], [0.3, 0.9]], 0, 0.42, 0.02), pintura);
  add('optica_del', caja(0.16, 0.08, 0.04, 0, 0.97, 0.58), MAT.opticaDel);
  add('manubrio', unir(tubo([0.21, 1.0, 0.36], [0.33, 1.0, 0.36], 0.02), tubo([-0.21, 1.0, 0.36], [-0.33, 1.0, 0.36], 0.02)), MAT.plastico);
  add('manija_izq', tubo([0.2, 1.01, 0.4], [0.33, 1.01, 0.43], 0.008), metal);
  add('manija_der', espejo(tubo([0.2, 1.01, 0.4], [0.33, 1.01, 0.43], 0.008)), metal);
  const esp = unir(tubo([0.18, 1.05, 0.36], [0.24, 1.22, 0.38], 0.007), caja(0.1, 0.06, 0.02, 0.25, 1.24, 0.38));
  add('espejo_izq', esp, MAT.plastico);
  add('espejo_der', espejo(esp), MAT.plastico);
  add('escudo', perfilX([[0.4, 0.42], [0.47, 0.9], [0.38, 0.92], [0.3, 0.46]], 0, 0.44, 0.02), pintura);
  add('cubierta_central', perfilX([[0.32, 0.44], [0.12, 0.4], [-0.08, 0.64], [0.05, 0.7], [0.3, 0.6]], 0, 0.17, 0.015), pintura);
  add('cuadro', unir(tubo([0, 0.86, 0.42], [0, 0.42, 0.12], 0.026), tubo([0, 0.42, 0.12], [0, 0.62, -0.3], 0.026), tubo([0, 0.62, -0.3], [0, 0.8, -0.75], 0.02)), metal);
  add('motor', perfilX([[0.22, 0.24], [0.24, 0.46], [0.02, 0.55], [-0.24, 0.46], [-0.22, 0.24]], 0, 0.28, 0.015), metal);
  add('cacha_izq', perfilX([[-0.05, 0.56], [-0.1, 0.85], [-0.7, 0.86], [-0.86, 0.7], [-0.4, 0.56]], 0.15, 0.03), pintura);
  add('cacha_der', espejo(perfilX([[-0.05, 0.56], [-0.1, 0.85], [-0.7, 0.86], [-0.86, 0.7], [-0.4, 0.56]], 0.15, 0.03)), pintura);
  add('asiento', perfilX([[-0.04, 0.86], [-0.08, 0.95], [-0.72, 0.95], [-0.78, 0.86]], 0, 0.27, 0.02), MAT.estructura);
  add('parrilla_tras', unir(tubo([0.1, 0.9, -0.74], [0.1, 0.9, -0.98], 0.012), tubo([-0.1, 0.9, -0.74], [-0.1, 0.9, -0.98], 0.012), tubo([0.1, 0.9, -0.98], [-0.1, 0.9, -0.98], 0.012)), MAT.plastico);
  add('optica_tras', caja(0.12, 0.06, 0.04, 0, 0.8, -0.9), MAT.opticaTras);
  add('guardabarros_tras', arcoBanda(R.zTras, R.y, 0.3, 0.325, Math.PI * 0.4, Math.PI * 0.85, 0.11), MAT.plastico);
  add('basculante', unir(tubo([0.09, 0.36, -0.1], [0.09, R.y, R.zTras], 0.02), tubo([-0.09, 0.36, -0.1], [-0.09, R.y, R.zTras], 0.02),
    tubo([0.11, 0.33, -0.6], [0.11, 0.78, -0.55], 0.02), tubo([-0.11, 0.33, -0.6], [-0.11, 0.78, -0.55], 0.02)), MAT.plastico);
  add('escape', unir(tubo([-0.08, 0.28, 0.2], [-0.14, 0.24, -0.15], 0.02), tubo([-0.14, 0.26, -0.15], [-0.17, 0.36, -0.72], 0.045, 10)), metal);
  add('posapie_izq', caja(0.1, 0.025, 0.04, 0.18, 0.3, 0.0), metal);
  add('posapie_der', caja(0.1, 0.025, 0.04, -0.18, 0.3, 0.0), metal);
  add('_patente_tras', caja(0.18, 0.11, 0.01, 0, 0.66, -0.88), MAT.patente);
  return m;
}

// ---------------------------------------------------------------------------
// BICICLETA (rodado 26)
// ---------------------------------------------------------------------------
function crearBici() {
  const b = new THREE.Group();
  b.name = 'bici';
  const add = (n, geo, mt) => b.add(malla(n, geo, mt));
  const cuadro = mat('pintura_bici', 0x16a085, { metalness: 0.4, roughness: 0.4 });
  const metal = mat('metal', 0x8e989f, { metalness: 0.7, roughness: 0.35 });
  const zDel = 0.53, zTras = -0.53, yEje = 0.34;
  const rueda = (nombre, z) => {
    const g = new THREE.Group();
    g.name = nombre;
    const cubierta = new THREE.TorusGeometry(0.32, 0.022, 6, 32);
    cubierta.rotateY(Math.PI / 2);
    const aro = new THREE.TorusGeometry(0.29, 0.012, 4, 32);
    aro.rotateY(Math.PI / 2);
    const rayos = [];
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      rayos.push(tubo([0, 0, 0], [0, Math.sin(a) * 0.29, Math.cos(a) * 0.29], 0.003, 3));
    }
    const maza = new THREE.CylinderGeometry(0.025, 0.025, 0.1, 8);
    maza.rotateZ(Math.PI / 2);
    g.add(malla(`${nombre}__neumatico`, cubierta, MAT.neumatico));
    g.add(malla(`${nombre}__llanta`, unir(aro, maza, ...rayos), MAT.llanta));
    g.position.set(0, yEje, z);
    b.add(g);
  };
  rueda('rueda_del', zDel);
  rueda('rueda_tras', zTras);

  const pedalier = [0, 0.3, 0], asientoTop = [0, 0.82, -0.17], dirSup = [0, 0.86, 0.38], dirInf = [0, 0.72, 0.42];
  add('cuadro', unir(
    tubo(asientoTop, dirSup, 0.02), tubo(pedalier, dirInf, 0.022), tubo(pedalier, asientoTop, 0.02), tubo(dirInf, dirSup, 0.024),
    tubo(pedalier, [0.045, yEje, zTras], 0.012), tubo(pedalier, [-0.045, yEje, zTras], 0.012),
    tubo(asientoTop, [0.045, yEje, zTras], 0.011), tubo(asientoTop, [-0.045, yEje, zTras], 0.011),
  ), cuadro);
  add('horquilla', unir(tubo([0.04, 0.72, 0.42], [0.04, yEje, zDel], 0.012), tubo([-0.04, 0.72, 0.42], [-0.04, yEje, zDel], 0.012), caja(0.1, 0.03, 0.04, 0, 0.72, 0.42)), metal);
  add('manubrio', unir(tubo(dirSup, [0, 0.97, 0.35], 0.014), tubo([0, 0.97, 0.35], [0, 0.98, 0.3], 0.014), tubo([-0.3, 0.98, 0.3], [0.3, 0.98, 0.3], 0.012),
    tubo([0.22, 0.98, 0.3], [0.31, 0.98, 0.3], 0.018), tubo([-0.22, 0.98, 0.3], [-0.31, 0.98, 0.3], 0.018)), MAT.plastico);
  add('manija_izq', tubo([0.16, 0.99, 0.32], [0.27, 0.99, 0.36], 0.007), metal);
  add('manija_der', espejo(tubo([0.16, 0.99, 0.32], [0.27, 0.99, 0.36], 0.007)), metal);
  add('asiento', unir(tubo(asientoTop, [0, 0.92, -0.2], 0.013), caja(0.15, 0.05, 0.27, 0, 0.95, -0.22)), MAT.estructura);
  const plato = new THREE.CylinderGeometry(0.1, 0.1, 0.01, 20);
  plato.rotateZ(Math.PI / 2);
  plato.translate(-0.06, 0.3, 0);
  const pinon = new THREE.CylinderGeometry(0.04, 0.04, 0.01, 12);
  pinon.rotateZ(Math.PI / 2);
  pinon.translate(-0.06, yEje, zTras);
  add('transmision', unir(plato, pinon, tubo([-0.06, 0.4, 0], [-0.06, yEje + 0.04, zTras], 0.005), tubo([-0.06, 0.2, 0], [-0.06, yEje - 0.04, zTras], 0.005)), metal);
  const pedal = unir(tubo([0.07, 0.3, 0], [0.08, 0.15, 0.06], 0.01), caja(0.1, 0.02, 0.07, 0.13, 0.15, 0.06));
  add('pedal_izq', pedal, MAT.plastico);
  add('pedal_der', espejo(pedal), MAT.plastico);
  add('luz_del', caja(0.06, 0.05, 0.05, 0, 0.92, 0.4), MAT.opticaDel);
  add('luz_tras', caja(0.05, 0.05, 0.03, 0, 0.78, -0.2), MAT.opticaTras);
  return b;
}

// ---------------------------------------------------------------------------
// CAMIÓN RÍGIDO con caja carrozada, sin acoplado (largo 8 m · ancho 2,5 m · alto 3,6 m)
// Cabina frontal (sobre el motor), ruedas traseras duales.
// ---------------------------------------------------------------------------
function crearCamion() {
  const g = new THREE.Group();
  g.name = 'camion';
  const add = (n, geo, m) => g.add(malla(n, geo, m));
  const par = (base, geoIzq, m) => { add(`${base}_izq`, geoIzq, m); add(`${base}_der`, espejo(geoIzq), m); };
  const F = 4.0, R = -3.95, XL = 1.25;
  const RU = { r: 0.5, ancho: 0.28, x: 1.0, y: 0.5, zDel: 2.95, zTras: -2.3 };
  const A = 0.62;
  const cabina = mat('pintura_camion', 0xd9dde1, { metalness: 0.3, roughness: 0.5 });
  const metal = mat('metal', 0x8e989f, { metalness: 0.7, roughness: 0.35 });
  const zCab = 2.1; // fin de la cabina

  add('_estructura', caja(2 * XL - 0.2, 1.9, F - zCab - 0.1, 0, 1.85, (F + zCab) / 2), MAT.estructura);
  add('_estructura_caja', caja(2 * XL - 0.1, 2.5, zCab - R - 0.2, 0, 2.28, (zCab + R) / 2 - 0.05), MAT.estructura);

  // Frente de la cabina
  add('paragolpes_del', caja(2 * XL + 0.04, 0.4, 0.2, 0, 0.75, F + 0.04), metal);
  add('frente', perfilX([[F, 0.95], [F + 0.02, 1.78], [F - 0.04, 1.8], [F - 0.06, 0.95]], 0, 2 * XL - 0.02), cabina);
  add('parrilla', caja(1.4, 0.45, 0.04, 0, 1.4, F + 0.03), MAT.estructura);
  add('optica_del_izq', caja(0.36, 0.16, 0.05, XL - 0.3, 1.05, F + 0.03), MAT.opticaDel);
  add('optica_del_der', caja(0.36, 0.16, 0.05, -(XL - 0.3), 1.05, F + 0.03), MAT.opticaDel);
  add('parabrisas', prisma([[XL - 0.06, 1.84, F - 0.02], [-(XL - 0.06), 1.84, F - 0.02], [-(XL - 0.1), 2.72, F - 0.16], [XL - 0.1, 2.72, F - 0.16]], 0.03), MAT.vidrio);
  add('techo_cabina', perfilX([[F - 0.16, 2.74], [zCab, 2.8], [zCab, 2.95], [F - 0.3, 2.92]], 0, 2 * XL - 0.06), cabina);
  add('_patente_del', caja(0.4, 0.11, 0.015, 0, 0.75, F + 0.145), MAT.patente);

  // Laterales de la cabina
  // Pasarruedas: solo la parte del arco que queda por encima del piso de la cabina (y = 0,95)
  const aIni = Math.PI - Math.asin((0.95 - RU.y) / A), aFin = Math.asin((0.95 - RU.y) / A);
  par('lateral_cabina', perfilX([[F - 0.04, 0.95], [F - 0.14, 2.74], [zCab, 2.8], [zCab, 0.95],
    ...arco(RU.zDel, RU.y, A, aIni, aFin)], XL, 0.05), cabina);
  par('puerta', perfilX([[3.62, 1.15], [2.35, 1.15], [2.35, 2.0], [3.62, 2.0]], XL + 0.035, 0.03), cabina);
  par('ventanilla', perfilX([[3.58, 2.05], [2.38, 2.05], [2.38, 2.66], [3.4, 2.66]], XL + 0.035, 0.02, 0.003), MAT.vidrio);
  par('estribo', caja(0.14, 0.12, 0.7, XL + 0.02, 0.68, 2.95 - 0.95), MAT.plastico);
  const espejoCam = unir(tubo([XL, 2.4, F - 0.25], [XL + 0.28, 2.4, F - 0.1], 0.025), caja(0.08, 0.5, 0.24, XL + 0.3, 2.2, F - 0.1));
  par('espejo', espejoCam, MAT.plastico);

  // Chasis, tanque y protecciones
  add('chasis', unir(caja(0.12, 0.25, 7.6, 0.45, 0.82, 0.05), caja(0.12, 0.25, 7.6, -0.45, 0.82, 0.05)), metal);
  const tanque = new THREE.CylinderGeometry(0.28, 0.28, 1.0, 14);
  tanque.rotateX(Math.PI / 2);
  tanque.translate(XL - 0.33, 0.7, 1.05);
  add('tanque_combustible', tanque, metal);
  const defensa = (z0, z1) => unir(caja(0.05, 0.08, z0 - z1, XL - 0.05, 0.55, (z0 + z1) / 2), caja(0.05, 0.08, z0 - z1, XL - 0.05, 0.82, (z0 + z1) / 2));
  add('defensa_lateral_izq', defensa(0.45, -1.6), metal);
  add('defensa_lateral_der', espejo(defensa(2.2, -1.6)), metal);

  // Caja de carga
  const lateralCaja = perfilX([[zCab - 0.08, 1.02], [zCab - 0.08, 3.6], [R, 3.6], [R, 1.02]], XL, 0.05);
  add('caja_lateral_izq', lateralCaja, MAT.chapa);
  add('caja_lateral_der', espejo(lateralCaja), MAT.chapa);
  add('techo_caja', caja(2 * XL - 0.04, 0.06, zCab - 0.08 - R, 0, 3.6, (zCab - 0.08 + R) / 2), MAT.chapa);
  add('frente_caja', caja(2 * XL - 0.04, 0.78, 0.05, 0, 3.2, zCab - 0.1), MAT.chapa);
  const hoja = (x) => caja(XL - 0.03, 2.5, 0.05, x, 2.3, R - 0.03);
  add('puerta_caja_izq', hoja((XL - 0.03) / 2 + 0.01), MAT.chapa);
  add('puerta_caja_der', hoja(-((XL - 0.03) / 2 + 0.01)), MAT.chapa);

  // Cola: barra antiempotramiento y ópticas
  add('paragolpes_tras', unir(caja(2 * XL - 0.2, 0.14, 0.12, 0, 0.52, R - 0.08), caja(0.08, 0.4, 0.08, 0.6, 0.75, R - 0.05), caja(0.08, 0.4, 0.08, -0.6, 0.75, R - 0.05)), metal);
  add('optica_tras_izq', caja(0.3, 0.14, 0.05, XL - 0.25, 0.9, R - 0.06), MAT.opticaTras);
  add('optica_tras_der', caja(0.3, 0.14, 0.05, -(XL - 0.25), 0.9, R - 0.06), MAT.opticaTras);
  add('_patente_tras', caja(0.4, 0.11, 0.015, 0, 0.92, R - 0.065), MAT.patente);

  ruedasAuto(g, RU, true);
  return g;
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
const MODELOS = {
  ...Object.fromEntries(Object.keys(CONFIG_AUTOS).map((t) => [t, () => crearAuto(t)])),
  camioneta: crearCamioneta,
  furgoneta: () => crearFurgon('furgoneta'),
  utilitario: () => crearFurgon('utilitario'),
  colectivo: crearColectivo,
  camion: crearCamion,
  moto: crearMoto,
  moto110: crearMoto110,
  bici: crearBici,
};
for (const [tipo, crear] of Object.entries(MODELOS)) {
  if (soloUno && soloUno !== tipo) continue;
  const piezas = await exportar(crear(), `${tipo}.glb`);
  if (process.argv.includes('--listar')) console.log('  ' + piezas.join(' '));
}
