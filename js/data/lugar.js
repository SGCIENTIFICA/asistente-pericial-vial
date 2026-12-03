// Lugar del hecho — campos del Acta A.R.A. (Instructivo de Actuación, Accidentología Vial,
// RSPC-DC-IAAV, "Del lugar del hecho", págs. 17-18) e ilustraciones de la calzada.
// Ilustraciones dibujadas por código (SVG), sin derechos de autor.

/** Ámbito: el Instructivo lo pone como ejemplo de dato para "Observaciones". */
export const AMBITOS = {
  publica: { nombre: 'Vía pública', acta: 'Vía pública' },
  privada: { nombre: 'Ámbito privado', acta: 'Ámbito privado (no es vía pública)', ayuda: 'Playa de estacionamiento, predio, garaje, barrio cerrado…' },
};

/** "CALLE – AVENIDA – AUTOPISTA – RUTA – OTROS: se deberá marcar con (X) el caso que corresponda." */
export const VIAS = {
  calle: { nombre: 'Calle', icono: '🏘️' },
  avenida: { nombre: 'Avenida', icono: '🏙️' },
  autopista: { nombre: 'Autopista', icono: '🛣️' },
  ruta: { nombre: 'Ruta', icono: '🛤️' },
  otros: { nombre: 'Otros', icono: '📍', ayuda: 'Camino rural, colectora, acceso, autovía…' },
};

export const JURISDICCIONES = { nacional: 'Nacional', provincial: 'Provincial', municipal: 'Municipal' };

/** "CLIMA: indicar inclemencias al momento del relevamiento (despejado, lluvioso, niebla, neblina, etc.)" */
export const CLIMAS = {
  despejado: '☀️ Despejado',
  nublado: '☁️ Nublado',
  llovizna: '🌦️ Llovizna',
  lluvioso: '🌧️ Lluvioso',
  tormenta: '⛈️ Tormenta',
  niebla: '🌫️ Niebla',
  neblina: '🌁 Neblina',
  viento: '💨 Viento fuerte',
  granizo: '🧊 Granizo',
  humo: '🔥 Humo',
};

/** "ILUMINACIÓN: NATURAL o ARTIFICIAL, e indicar cuál es su condición (Ej. BUENA)" */
export const ILUMINACIONES = { natural: '☀️ Natural', artificial: '💡 Artificial' };
export const CONDICIONES_ILUMINACION = { buena: 'Buena', regular: 'Regular', mala: 'Mala', nula: 'Nula' };

/** "PRESERVACIÓN: COMPLETA, INCOMPLETA o NULA al momento del arribo del grupo pericial" */
export const PRESERVACIONES = {
  completa: { nombre: 'Completa', ayuda: 'El lugar está resguardado y sin alteraciones.' },
  incompleta: { nombre: 'Incompleta', ayuda: 'Se movieron vehículos, pasó tránsito, hubo rescate… (explicalo en observaciones).' },
  nula: { nombre: 'Nula', ayuda: 'Sin ningún resguardo al arribo.' },
};

/** "ESTADO DE LA CALZADA: según el estado general para el tránsito de vehículos" */
export const ESTADOS_CALZADA = {
  bueno: { nombre: 'Bueno', ayuda: 'Superficie pareja, sin defectos que afecten el tránsito.' },
  regular: { nombre: 'Regular', ayuda: 'Desgaste, fisuras o baches aislados.' },
  malo: { nombre: 'Malo', ayuda: 'Baches frecuentes, deformaciones o material suelto que dificultan el tránsito.' },
};

/** "…y consignar el TIPO (asfalto, hormigón armado, etc.)" */
export const TIPOS_CALZADA = {
  asfalto: { nombre: 'Asfalto', acta: 'asfalto (concreto asfáltico)', desc: 'Carpeta negra, lisa, de material bituminoso.' },
  hormigon: { nombre: 'Hormigón', acta: 'hormigón', desc: 'Losas grises con juntas de dilatación.' },
  adoquin: { nombre: 'Adoquinado', acta: 'adoquinado', desc: 'Bloques rectangulares regulares (granito o intertrabados).' },
  empedrado: { nombre: 'Empedrado', acta: 'empedrado (piedra)', desc: 'Piedras irregulares o redondeadas, superficie despareja.' },
  ripio: { nombre: 'Ripio', acta: 'ripio', desc: 'Piedra partida o canto rodado suelto sobre la base.' },
  mejorado: { nombre: 'Mejorado / tosca', acta: 'mejorado (tosca / broza)', desc: 'Tierra compactada con tosca, conchilla o broza.' },
  tierra: { nombre: 'Tierra', acta: 'tierra', desc: 'Camino natural sin tratamiento; huellas y desniveles.' },
  otro: { nombre: 'Otro', acta: '', desc: 'Describilo (p. ej. carpeta asfáltica sobre empedrado).' },
};

/** "…si se encuentra seca, húmeda, con acumulaciones de agua, etc., lo cual podría incidir en el hidroplano (aquaplaning)." */
export const CONDICIONES_CALZADA = {
  seca: { nombre: 'Seca', acta: 'calzada seca', desc: 'Sin humedad visible.' },
  humeda: { nombre: 'Húmeda', acta: 'calzada húmeda', desc: 'Oscurecida por humedad, sin película de agua.' },
  mojada: { nombre: 'Mojada', acta: 'calzada mojada', desc: 'Película de agua que refleja; menor adherencia.' },
  agua: { nombre: 'Acumulación de agua', acta: 'con acumulaciones de agua (posible hidroplaneo)', desc: 'Charcos o agua estancada: riesgo de hidroplaneo (aquaplaning).' },
};

/** Elementos sobre la calzada que modifican la adherencia (van a "Observaciones"). */
export const SUSTANCIAS = {
  barro: { nombre: 'Barro', acta: 'barro' },
  aceite: { nombre: 'Aceite / combustible', acta: 'manchas de aceite o combustible', desc: 'Ajenas al hecho. Si salieron de los vehículos, marcalo en Evidencias (derrame de fluidos).' },
  arena: { nombre: 'Arena / grava suelta', acta: 'arena o grava suelta' },
  hielo: { nombre: 'Hielo / escarcha', acta: 'hielo o escarcha' },
  hojas: { nombre: 'Hojas / pasto', acta: 'hojas o vegetación' },
};

/** "…particularidades de interés pericial (baches, señalización transitoria, calzada reducida por obras u otros obstáculos)" */
export const PARTICULARIDADES = {
  baches: 'Baches',
  ahuellamiento: 'Ahuellamiento / deformaciones',
  obras: 'Obras en la calzada',
  reducida: 'Calzada reducida',
  transitoria: 'Señalización transitoria',
  obstaculo: 'Obstáculos en la calzada',
  banquina: 'Banquina con desnivel o en mal estado',
  sin_demarcacion: 'Sin demarcación horizontal',
  tapa: 'Tapa / rejilla desnivelada',
  curva: 'Curva',
  pendiente: 'Pendiente / lomada',
  vision: 'Visión obstruida (árboles, vehículos…)',
};

/** "REDUCTOR DE VELOCIDAD: SI o NO e indicar el TIPO (Ej. Loma de burro, etc.)" */
export const REDUCTORES = {
  loma: { nombre: 'Loma de burro', acta: 'loma de burro' },
  bandas: { nombre: 'Bandas reductoras', acta: 'bandas reductoras transversales' },
  tachas: { nombre: 'Tachas / tachones', acta: 'tachas o tachones' },
  baden: { nombre: 'Badén', acta: 'badén' },
  senda: { nombre: 'Senda peatonal elevada', acta: 'senda peatonal elevada' },
};

/** "SEMÁFOROS: SI o NO. Abarcando los vehiculares y los peatonales." */
export const ESTADOS_SEMAFORO = { funciona: 'Funcionando', intermitente: 'Intermitente', apagado: 'Apagado / sin funcionar' };

/** "SEÑALIZACIÓN: SI o NO, remitiéndose a lo normado en el ANEXO L de la Ley 24.449." */
export const SENALES = {
  pare: 'PARE',
  ceda: 'Ceda el paso',
  velocidad: 'Velocidad máxima',
  no_girar: 'Prohibido girar',
  contramano: 'Contramano / sentido de circulación',
  no_adelantar: 'Prohibido adelantarse',
  senda: 'Senda peatonal',
  demarcacion: 'Demarcación horizontal (líneas)',
  escuela: 'Zona escolar',
  ferrocarril: 'Paso a nivel',
};

/** Lugar vacío (un objeto por hecho). */
export function lugarVacio() {
  return {
    ambito: '', localidad: '', via: '', viaNombre: '', jurisdiccion: '', altura: '', interseccion: '', geo: '',
    clima: [], iluminacion: '', iluminacionCond: '', preservacion: '', preservacionObs: '',
    estadoCalzada: '', tipoCalzada: '', tipoCalzadaOtro: '', condicion: '', sustancias: [], particularidades: [],
    reductor: '', reductorTipos: [], reductorOtro: '', semaforos: '', semaforosEstado: '',
    senalizacion: '', senales: [], velocidadMax: '', obs: '',
  };
}

/** Completa campos faltantes y descarta valores desconocidos (respaldos de otras versiones). */
export function sanearLugar(crudo) {
  const l = { ...lugarVacio(), ...(crudo && typeof crudo === 'object' ? crudo : {}) };
  const unico = { ambito: AMBITOS, via: VIAS, jurisdiccion: JURISDICCIONES, iluminacion: ILUMINACIONES, iluminacionCond: CONDICIONES_ILUMINACION, preservacion: PRESERVACIONES, estadoCalzada: ESTADOS_CALZADA, tipoCalzada: TIPOS_CALZADA, condicion: CONDICIONES_CALZADA, semaforosEstado: ESTADOS_SEMAFORO };
  for (const [k, cat] of Object.entries(unico)) if (!Object.prototype.hasOwnProperty.call(cat, l[k])) l[k] = '';
  for (const k of ['reductor', 'semaforos', 'senalizacion']) if (l[k] !== 'si' && l[k] !== 'no') l[k] = '';
  const multi = { clima: CLIMAS, sustancias: SUSTANCIAS, particularidades: PARTICULARIDADES, reductorTipos: REDUCTORES, senales: SENALES };
  for (const [k, cat] of Object.entries(multi)) l[k] = Array.isArray(l[k]) ? l[k].filter((x) => Object.prototype.hasOwnProperty.call(cat, x)) : [];
  for (const k of Object.keys(l)) if (typeof l[k] !== 'string' && !Array.isArray(l[k])) l[k] = '';
  return l;
}

/** true si no se cargó ningún dato del lugar. */
export function lugarSinDatos(l) {
  if (!l) return true;
  return !Object.values(l).some((x) => (Array.isArray(x) ? x.length : !!x));
}

// ---------------------------------------------------------------------------
// ILUSTRACIONES (160 × 100): textura de la calzada vista desde arriba
// ---------------------------------------------------------------------------
const W = 160, H = 100;
const svg = (cuerpo) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" preserveAspectRatio="xMidYMid slice">${cuerpo}</svg>`;
const rect = (fill, extra = '') => `<rect width="${W}" height="${H}" fill="${fill}" ${extra}/>`;

/** Generador pseudo-aleatorio reproducible (las ilustraciones salen siempre iguales). */
function azar(semilla) {
  let s = semilla;
  return () => ((s = (s * 9301 + 49297) % 233280) / 233280);
}
/** Puntos (agregado, grava, arena). */
function puntos(n, colores, tam, semilla, area = [0, 0, W, H]) {
  const r = azar(semilla);
  let out = '';
  for (let i = 0; i < n; i++) {
    const x = area[0] + r() * area[2], y = area[1] + r() * area[3];
    const k = tam * (0.4 + r() * 0.9);
    out += `<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="${k.toFixed(1)}" ry="${(k * (0.6 + r() * 0.4)).toFixed(1)}" fill="${colores[i % colores.length]}"/>`;
  }
  return out;
}
const linea = (d, c, g, extra = '') => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${g}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;
const asfaltoBase = (fill = '#4a4f55', raya = true) =>
  rect(fill) + puntos(140, ['#5d636a', '#3c4046', '#6c7279'], 1.3, 7) +
  (raya ? `<line x1="0" y1="50" x2="${W}" y2="50" stroke="#e9edf0" stroke-width="3" stroke-dasharray="18 12" opacity=".85"/>` : '');
const sol = (x, y) => `<circle cx="${x}" cy="${y}" r="7" fill="#f7c948"/>${[0, 45, 90, 135, 180, 225, 270, 315].map((a) => {
  const c = Math.cos((a * Math.PI) / 180), s = Math.sin((a * Math.PI) / 180);
  return `<line x1="${(x + c * 10).toFixed(1)}" y1="${(y + s * 10).toFixed(1)}" x2="${(x + c * 13).toFixed(1)}" y2="${(y + s * 13).toFixed(1)}" stroke="#f7c948" stroke-width="2" stroke-linecap="round"/>`;
}).join('')}`;
const gota = (x, y, k = 1) => `<path d="M${x} ${y - 7 * k} C ${x + 5 * k} ${y - 1 * k}, ${x + 5 * k} ${y + 4 * k}, ${x} ${y + 4 * k} C ${x - 5 * k} ${y + 4 * k}, ${x - 5 * k} ${y - 1 * k}, ${x} ${y - 7 * k} Z" fill="#7fb6ea" stroke="#fff" stroke-width="1"/>`;

export const ILU_CALZADA = {
  asfalto: () => svg(asfaltoBase()),

  hormigon: () => {
    let juntas = '';
    for (let x = 40; x < W; x += 40) juntas += `<line x1="${x}" y1="0" x2="${x}" y2="${H}" stroke="#8f8b83" stroke-width="2"/>`;
    return svg(rect('#cfcbc3') + puntos(70, ['#bdb9b1', '#dcd8d0'], 1.2, 3) + juntas +
      `<line x1="0" y1="50" x2="${W}" y2="50" stroke="#8f8b83" stroke-width="2"/>` +
      linea('M92 8 L98 20 L95 31 L101 44', '#9d9990', 1));
  },

  adoquin: () => {
    let b = '';
    const r = azar(5);
    for (let fila = 0, y = 0; y < H; fila++, y += 14) {
      for (let x = fila % 2 ? -15 : 0; x < W; x += 30) {
        const tono = ['#8e8a85', '#9b9792', '#83807b', '#a29e98'][Math.floor(r() * 4)];
        b += `<rect x="${x + 1}" y="${y + 1}" width="28" height="12" rx="2" fill="${tono}"/>`;
      }
    }
    return svg(rect('#55524e') + b);
  },

  empedrado: () => {
    const r = azar(11);
    let p = '';
    for (let y = 4; y < H + 6; y += 11) {
      for (let x = (y / 11) % 2 ? 2 : 8; x < W + 6; x += 13 + r() * 4) {
        const rx = 5 + r() * 3, ry = 4 + r() * 2;
        const tono = ['#8c8880', '#7a766f', '#9a958c', '#6d6a64', '#a5a097'][Math.floor(r() * 5)];
        p += `<ellipse cx="${(x + r() * 3).toFixed(1)}" cy="${(y + r() * 3).toFixed(1)}" rx="${rx.toFixed(1)}" ry="${ry.toFixed(1)}" fill="${tono}" transform="rotate(${Math.round(r() * 60 - 30)} ${x.toFixed(1)} ${y.toFixed(1)})"/>`;
      }
    }
    return svg(rect('#4f4a43') + p);
  },

  ripio: () => svg(rect('#b8a585') + puntos(260, ['#8f8f8c', '#6f6a62', '#d8d2c4', '#a39176', '#5f5b55'], 2.2, 13)),

  mejorado: () => svg(rect('#cfb27a') + puntos(90, ['#e6dcc6', '#b39761', '#f1ece0'], 1.6, 17) +
    linea('M0 30 C 50 26, 110 34, 160 30', '#b8995e', 7, 'opacity=".6"') + linea('M0 72 C 50 68, 110 76, 160 72', '#b8995e', 7, 'opacity=".6"')),

  tierra: () => svg(rect('#8a6a45') + puntos(50, ['#6f5235', '#a1825a'], 2, 19) +
    linea('M0 28 C 40 22, 80 36, 160 26', '#5e4329', 8, 'opacity=".75"') + linea('M0 74 C 40 68, 90 82, 160 72', '#5e4329', 8, 'opacity=".75"') +
    linea('M60 45 L68 52 L64 60', '#5e4329', 1.2) + linea('M120 40 L126 50', '#5e4329', 1.2)),

  otro: () => svg(rect('#e3e8ed') + `<text x="80" y="62" font-size="38" text-anchor="middle" fill="#9aa8b5" font-family="system-ui,sans-serif" font-weight="700">?</text>`),
};

export const ILU_CONDICION = {
  seca: () => svg(asfaltoBase() + sol(140, 18)),

  humeda: () => svg(asfaltoBase('#3d4147') +
    `<ellipse cx="45" cy="25" rx="40" ry="16" fill="#2a2d31" opacity=".55"/><ellipse cx="115" cy="78" rx="48" ry="17" fill="#2a2d31" opacity=".5"/><ellipse cx="130" cy="22" rx="22" ry="9" fill="#2a2d31" opacity=".45"/>` +
    gota(148, 82, 0.8)),

  mojada: () => svg(asfaltoBase('#33373c') +
    `<rect width="${W}" height="${H}" fill="#7fa8cc" opacity=".12"/>` +
    linea('M10 20 L60 14', '#dfe9f2', 2, 'opacity=".55"') + linea('M80 82 L150 74', '#dfe9f2', 2, 'opacity=".5"') + linea('M30 70 L58 67', '#dfe9f2', 1.5, 'opacity=".45"') +
    linea('M100 30 L140 26', '#dfe9f2', 1.5, 'opacity=".45"') + gota(20, 88, 0.8) + gota(140, 14, 0.8) + gota(150, 34, 0.6)),

  agua: () => svg(asfaltoBase('#3a3e44') +
    `<ellipse cx="62" cy="68" rx="48" ry="18" fill="#4f86c0" opacity=".9"/><ellipse cx="58" cy="66" rx="30" ry="9" fill="none" stroke="#a9cdf0" stroke-width="1.5" opacity=".8"/>` +
    `<ellipse cx="128" cy="26" rx="26" ry="10" fill="#4f86c0" opacity=".85"/><ellipse cx="126" cy="25" rx="14" ry="5" fill="none" stroke="#a9cdf0" stroke-width="1.2" opacity=".8"/>` +
    `<rect x="8" y="6" width="62" height="16" rx="4" fill="#fff" opacity=".92"/><text x="39" y="18" font-size="9.5" text-anchor="middle" fill="#b71c1c" font-family="system-ui,sans-serif" font-weight="700">⚠ hidroplaneo</text>`),
};

export const ILU_SUSTANCIA = {
  barro: () => svg(asfaltoBase('#4a4f55', false) +
    `<path d="M0 40 C 30 30, 60 52, 100 40 S 150 46, 160 38 L160 66 C 120 74, 80 58, 40 70 S 10 64, 0 68 Z" fill="#6b4f2e" opacity=".9"/>` +
    linea('M0 48 L160 46', '#4e3820', 4, 'stroke-dasharray="6 4" opacity=".8"') + linea('M0 60 L160 58', '#4e3820', 4, 'stroke-dasharray="6 4" opacity=".8"')),

  aceite: () => svg(asfaltoBase('#4a4f55', false) +
    `<defs><radialGradient id="irisLugar"><stop offset="0" stop-color="#15181b"/><stop offset=".55" stop-color="#1d2226"/><stop offset=".72" stop-color="#5b3f86"/><stop offset=".84" stop-color="#2f7d6d"/><stop offset=".95" stop-color="#9c8a2e"/><stop offset="1" stop-color="#1d2226" stop-opacity="0"/></radialGradient></defs>` +
    `<ellipse cx="72" cy="52" rx="52" ry="28" fill="url(#irisLugar)" opacity=".95"/><ellipse cx="130" cy="30" rx="14" ry="8" fill="#15181b" opacity=".85"/>`),

  arena: () => svg(asfaltoBase('#4a4f55', false) + puntos(220, ['#d9c79f', '#c4ae80', '#efe3c4', '#9b9b98'], 1.4, 23, [10, 20, 140, 60])),

  hielo: () => svg(asfaltoBase('#4a4f55', false) + `<rect width="${W}" height="${H}" fill="#dbeefe" opacity=".55"/>` +
    [[30, 28], [78, 62], [124, 30], [140, 76], [50, 80]].map(([x, y]) =>
      linea(`M${x - 8} ${y} L${x + 8} ${y} M${x} ${y - 8} L${x} ${y + 8} M${x - 6} ${y - 6} L${x + 6} ${y + 6} M${x - 6} ${y + 6} L${x + 6} ${y - 6}`, '#ffffff', 1.6)).join('')),

  hojas: () => {
    const r = azar(29);
    let h = '';
    for (let i = 0; i < 26; i++) {
      const x = r() * W, y = r() * H;
      h += `<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="6" ry="3" fill="${['#8a6d1f', '#5f7d2a', '#a35a1f', '#6f8f32'][i % 4]}" transform="rotate(${Math.round(r() * 180)} ${x.toFixed(1)} ${y.toFixed(1)})"/>`;
    }
    return svg(asfaltoBase('#4a4f55', false) + h);
  },
};

/** Reductores de velocidad: perfil (lomas, badén) o vista desde arriba (bandas, tachas). */
const perfil = (camino) => svg(rect('#eaf1f7') + `<path d="${camino} L160 100 L0 100 Z" fill="#4a4f55"/>` +
  `<text x="6" y="14" font-size="9" fill="#6b7b8a" font-family="system-ui,sans-serif">perfil</text>`);
export const ILU_REDUCTOR = {
  loma: () => perfil('M0 72 L55 72 C 68 72, 70 52, 80 52 C 90 52, 92 72, 105 72 L160 72'),
  baden: () => perfil('M0 60 L45 60 C 60 60, 65 82, 80 82 C 95 82, 100 60, 115 60 L160 60'),
  senda: () => svg(rect('#eaf1f7') + `<path d="M0 74 L45 74 L58 56 L102 56 L115 74 L160 74 L160 100 L0 100 Z" fill="#4a4f55"/>` +
    [62, 72, 82, 92].map((x) => `<rect x="${x}" y="52" width="6" height="4" fill="#fff"/>`).join('') +
    `<text x="6" y="14" font-size="9" fill="#6b7b8a" font-family="system-ui,sans-serif">perfil</text>`),
  bandas: () => svg(asfaltoBase('#4a4f55', false) + [44, 56, 68, 80, 92, 104].map((x) => `<rect x="${x}" y="0" width="6" height="${H}" fill="#f2c94c"/>`).join('')),
  tachas: () => svg(asfaltoBase('#4a4f55', false) + [12, 30, 48, 66, 84].map((y) => `<circle cx="80" cy="${y + 4}" r="5" fill="#f2c94c" stroke="#222" stroke-width="1"/>`).join('')),
};
