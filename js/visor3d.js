// Visor 3D: carga el modelo .glb, detecta el toque sobre una pieza y la resalta.

import * as THREE from '../vendor/three/three.module.min.js';
import { OrbitControls } from '../vendor/three/addons/controls/OrbitControls.js';
import { GLTFLoader } from '../vendor/three/addons/loaders/GLTFLoader.js';
import { piezaDeObjeto } from './data/piezas.js';

export const COLORES = {
  seleccion: 0xe53935, // pieza tocada (en edición)
  principal: 0xf39c12, // daño del impacto principal
  otro: 0xf7dc6f, // otros daños (secundario, inducido, etc.)
};

const VISTAS = {
  '3/4': [5.2, 2.8, 5.8],
  frente: [0, 1.4, 7.2],
  izquierda: [7.4, 1.4, 0],
  derecha: [-7.4, 1.4, 0],
  cola: [0, 1.4, -7.2],
  arriba: [0.01, 8.5, 0.6],
};

export class Visor3D {
  constructor(contenedor, { onPieza } = {}) {
    this.contenedor = contenedor;
    this.onPieza = onPieza;
    this.cache = new Map();
    this.modelo = null;
    this.catalogo = {};
    this.seleccion = new Set();
    this.danadas = new Map();

    const r = (this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true }));
    r.setPixelRatio(Math.min(devicePixelRatio, 2));
    r.outputColorSpace = THREE.SRGBColorSpace;
    contenedor.appendChild(r.domElement);

    this.scene = new THREE.Scene();
    this.scene.add(new THREE.HemisphereLight(0xffffff, 0x3a4652, 2.3));
    const sol = new THREE.DirectionalLight(0xffffff, 2.1);
    sol.position.set(4, 8, 6);
    this.scene.add(sol);
    const piso = new THREE.Mesh(
      new THREE.CircleGeometry(4.2, 48),
      new THREE.MeshStandardMaterial({ color: 0x2a343e, roughness: 1 }),
    );
    piso.rotation.x = -Math.PI / 2;
    piso.position.y = -0.001;
    this.piso = piso;
    this.scene.add(piso);
    this.flecha = this._flechaFrente();
    this.scene.add(this.flecha);
    this.escala = 1;

    // Marcadores blancos en los puntos tocados
    this.marcadores = new THREE.Group();
    this.scene.add(this.marcadores);
    this.geoMarcador = new THREE.SphereGeometry(0.045, 12, 8);
    this.matMarcador = new THREE.MeshBasicMaterial({ color: 0xffffff, depthTest: false });

    this.camera = new THREE.PerspectiveCamera(35, 1, 0.1, 100);
    this.controls = new OrbitControls(this.camera, r.domElement);
    this.controls.enableDamping = true;
    this.controls.maxPolarAngle = Math.PI / 2 - 0.02;
    this.controls.minDistance = 3;
    this.controls.maxDistance = 14;
    this.controls.enablePan = false;
    this.vista('3/4');

    this._escucharToques();
    new ResizeObserver(() => this._ajustar()).observe(contenedor);
    this._ajustar();
    this._loop();
  }

  /** Flecha en el piso que indica el FRENTE del vehículo. */
  _flechaFrente() {
    const s = new THREE.Shape();
    s.moveTo(0, 0.35); s.lineTo(0.22, 0); s.lineTo(0.08, 0); s.lineTo(0.08, -0.2);
    s.lineTo(-0.08, -0.2); s.lineTo(-0.08, 0); s.lineTo(-0.22, 0); s.closePath();
    const m = new THREE.Mesh(new THREE.ShapeGeometry(s), new THREE.MeshBasicMaterial({ color: 0x5dade2 }));
    m.rotation.x = -Math.PI / 2;
    m.position.set(0, 0.002, 2.75);
    m.name = '_frente';
    return m;
  }

  async cargar(url, catalogo) {
    const pedido = (this.pedido = (this.pedido || 0) + 1);
    let base = this.cache.get(url);
    if (!base) {
      const gltf = await new GLTFLoader().loadAsync(url);
      if (pedido !== this.pedido) return false; // se pidió otro vehículo mientras cargaba
      base = gltf.scene;
      base.traverse((o) => {
        if (o.isMesh) o.userData.materialOriginal = o.material;
      });
      this.cache.set(url, base);
    }
    if (pedido !== this.pedido) return false;
    if (this.modelo) this.scene.remove(this.modelo);
    this.catalogo = catalogo;
    this.modelo = base;
    this.scene.add(base);
    this.limites = new THREE.Box3().setFromObject(base);
    // La cámara y la flecha se ajustan al tamaño del vehículo (moto ≈ 2 m, camioneta ≈ 5,4 m)
    const tam = this.limites.getSize(new THREE.Vector3());
    this.escala = Math.max(tam.x, tam.z) / 4.6;
    this.altoCentro = tam.y * 0.45;
    this.controls.minDistance = 3 * this.escala;
    this.controls.maxDistance = 14 * this.escala;
    this.flecha.scale.setScalar(this.escala);
    this.piso.scale.setScalar(Math.max(this.escala, 0.5));
    this.flecha.position.z = this.limites.max.z + 0.45 * this.escala;
    this.geoMarcador?.dispose();
    this.geoMarcador = new THREE.SphereGeometry(0.045 * Math.max(this.escala, 0.6), 12, 8);
    this.vista(this.ultimaVista || '3/4');
    this.seleccionar([]);
    this.marcarDanadas(new Map());
    return true;
  }

  vista(nombre) {
    this.ultimaVista = nombre;
    const e = this.escala || 1;
    const [x, y, z] = VISTAS[nombre] || VISTAS['3/4'];
    this.camera.position.set(x * e, y * e, z * e);
    this.controls.target.set(0, this.altoCentro ?? 0.6, 0);
    this.controls.update();
  }

  /** Marca las piezas seleccionadas: [{ id, punto }]. */
  seleccionar(items) {
    this.seleccion = new Set(items.map((i) => i.id));
    this.marcadores.clear();
    for (const { punto } of items) {
      if (!punto) continue;
      const m = new THREE.Mesh(this.geoMarcador, this.matMarcador);
      m.renderOrder = 10;
      m.position.set(punto.x, punto.y, punto.z);
      this.marcadores.add(m);
    }
    this._pintar();
  }

  /** Piezas con daños registrados: Map(id → 'principal' | 'otro'). */
  marcarDanadas(mapa) {
    this.danadas = mapa;
    this._pintar();
  }

  _pintar() {
    if (!this.modelo) return;
    this.modelo.traverse((o) => {
      if (!o.isMesh) return;
      const pieza = piezaDeObjeto(o, this.catalogo);
      const id = pieza?.name;
      const original = o.userData.materialOriginal;
      if (o.material !== original) o.material.dispose();
      let color = null;
      if (id && this.seleccion.has(id)) color = COLORES.seleccion;
      else if (id && this.danadas.has(id)) color = COLORES[this.danadas.get(id)];
      if (color === null) {
        o.material = original;
      } else {
        o.material = original.clone();
        o.material.color.setHex(color);
        o.material.emissive = new THREE.Color(color).multiplyScalar(0.25);
      }
    });
  }

  _escucharToques() {
    const el = this.renderer.domElement;
    const activos = new Set();
    let inicio = null;
    let multitoque = false;
    el.addEventListener('pointerdown', (e) => {
      activos.add(e.pointerId);
      if (activos.size > 1) multitoque = true; // pellizco / zoom con dos dedos
      inicio = { x: e.clientX, y: e.clientY, t: performance.now() };
    });
    const fin = (e, cancelado) => {
      activos.delete(e.pointerId);
      const era = inicio;
      const habiaMulti = multitoque;
      if (activos.size === 0) { inicio = null; multitoque = false; }
      if (cancelado || !era || habiaMulti) return;
      const mov = Math.hypot(e.clientX - era.x, e.clientY - era.y);
      const dur = performance.now() - era.t;
      // Solo es "toque" si casi no se movió: así girar el vehículo no selecciona piezas
      if (mov > 8 || dur > 600) return;
      this._elegir(e);
    };
    el.addEventListener('pointerup', (e) => fin(e, false));
    el.addEventListener('pointercancel', (e) => fin(e, true));
  }

  _elegir(e) {
    if (!this.modelo) return;
    const rect = this.renderer.domElement.getBoundingClientRect();
    const p = new THREE.Vector2(
      ((e.clientX - rect.left) / rect.width) * 2 - 1,
      -((e.clientY - rect.top) / rect.height) * 2 + 1,
    );
    const ray = new THREE.Raycaster();
    ray.setFromCamera(p, this.camera);
    const hits = ray.intersectObject(this.modelo, true);
    for (const h of hits) {
      const pieza = piezaDeObjeto(h.object, this.catalogo);
      if (pieza) {
        // Normal de la cara tocada en coordenadas del mundo (para piezas de zona 'auto')
        let normal = h.face ? h.face.normal.clone().transformDirection(h.object.matrixWorld) : null;
        // En piezas finas (caños, uniones) la cara tocada puede no mirar a la cámara:
        // en ese caso se usa la dirección desde la que mira el perito.
        const haciaCamara = ray.ray.direction.clone().negate();
        if (normal && normal.dot(haciaCamara) < 0) normal.negate();
        if (!normal || normal.dot(haciaCamara) < 0.5) normal = haciaCamara;
        this.onPieza?.({ id: pieza.name, punto: h.point.clone(), normal });
        return;
      }
      // La estructura interna no se selecciona pero bloquea el rayo (evita elegir
      // piezas del lado opuesto); los adornos (patentes) dejan pasar el toque.
      if (/^_(estructura|habitaculo|piso)/.test(h.object.name)) break;
    }
  }

  _ajustar() {
    const { clientWidth: w, clientHeight: h } = this.contenedor;
    if (!w || !h) return;
    this.renderer.setSize(w, h);
    this.camera.aspect = w / h;
    // En pantallas angostas se aleja la cámara para que entre el vehículo completo
    this.camera.fov = w / h < 0.9 ? 48 : 35;
    this.camera.updateProjectionMatrix();
  }

  _loop() {
    requestAnimationFrame(() => this._loop());
    this.controls.update();
    this.renderer.render(this.scene, this.camera);
  }
}
