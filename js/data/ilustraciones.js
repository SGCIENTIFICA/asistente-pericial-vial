// Ilustraciones técnicas de referencia (SVG dibujado por código, sin derechos de autor).
// Estilo unificado: chapa gris, daño en rojo, fuerza/movimiento en azul.
// Se muestran en el modal de referencia; el perito podrá reemplazarlas por una foto propia.

const C = {
  fondo: '#f4f6f8', chapa: '#d3d9df', chapa2: '#b9c3cc', linea: '#4b5a68', dano: '#c62828',
  azul: '#1f5fa8', texto: '#1d2a36', suave: '#6b7b8a', asfalto: '#4d535a', raya: '#e9edf0',
  goma: '#141414', tierra: '#9a7b55',
};

const DEFS = `<defs>
<marker id="fl" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="${C.azul}"/></marker>
<radialGradient id="hund"><stop offset="0" stop-color="#76838f"/><stop offset=".65" stop-color="#aab5bf"/><stop offset="1" stop-color="${C.chapa}"/></radialGradient>
<linearGradient id="frena" x1="0" x2="1"><stop offset="0" stop-color="#000" stop-opacity=".12"/><stop offset="1" stop-color="#000" stop-opacity=".9"/></linearGradient>
<linearGradient id="vidrio" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5d7a90"/><stop offset="1" stop-color="#3a5568"/></linearGradient>
</defs>`;

const svg = (cuerpo, fondo = C.fondo) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 200" font-family="system-ui,Segoe UI,Roboto,sans-serif" role="img">${DEFS}<rect width="300" height="200" fill="${fondo}"/>${cuerpo}</svg>`;

const t = (x, y, txt, { s = 11, a = 'middle', c = C.texto, w = 600 } = {}) =>
  `<text x="${x}" y="${y}" font-size="${s}" text-anchor="${a}" fill="${c}" font-weight="${w}">${txt}</text>`;
const fl = (x1, y1, x2, y2, c = C.azul, g = 3) =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${g}" marker-end="url(#fl)"/>`;
const panel = (x, y, w, h, extra = '') =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="${C.chapa}" stroke="${C.linea}" stroke-width="2" ${extra}/>`;
const linea = (pts, c = C.linea, g = 2, extra = '') =>
  `<polyline points="${pts}" fill="none" stroke="${c}" stroke-width="${g}" stroke-linejoin="round" stroke-linecap="round" ${extra}/>`;
const poli = (pts, fill, stroke = 'none', g = 1.5) =>
  `<polygon points="${pts}" fill="${fill}" stroke="${stroke}" stroke-width="${g}" stroke-linejoin="round"/>`;
const asfalto = () => `<rect width="300" height="200" fill="${C.asfalto}"/>
  <line x1="0" y1="100" x2="300" y2="100" stroke="${C.raya}" stroke-width="3" stroke-dasharray="22 16" opacity=".8"/>`;
const sentido = (y = 186) => `${fl(30, y, 110, y, '#9fd0ff', 3)}${t(118, y + 4, 'sentido de marcha', { s: 10, a: 'start', c: '#dfe9f2', w: 500 })}`;
const caja = (x, y, w, h, txt) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="#fff" opacity=".9"/>${t(x + w / 2, y + h / 2 + 4, txt, { s: 10.5 })}`;

/** Muchos fragmentos pequeños pseudo-aleatorios (reproducibles). */
function fragmentos(cx, cy, r, n, color, tam = 4, semilla = 1) {
  let s = semilla;
  const rnd = () => ((s = (s * 9301 + 49297) % 233280) / 233280);
  let out = '';
  for (let i = 0; i < n; i++) {
    const a = rnd() * Math.PI * 2, d = Math.sqrt(rnd()) * r;
    const x = cx + Math.cos(a) * d * 1.6, y = cy + Math.sin(a) * d;
    const k = tam * (0.5 + rnd());
    out += `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${k.toFixed(1)}" height="${(k * (0.6 + rnd() * 0.6)).toFixed(1)}" fill="${color}" transform="rotate(${(rnd() * 90).toFixed(0)} ${x.toFixed(1)} ${y.toFixed(1)})"/>`;
  }
  return out;
}

// ---------------------------------------------------------------------------
// DAÑOS EN EL VEHÍCULO
// ---------------------------------------------------------------------------
export const ILU_DANOS = {
  hundimiento: () => svg(`
    ${t(80, 20, 'Vista de frente')}${t(225, 20, 'Corte (de perfil)')}
    ${panel(20, 32, 120, 130)}
    <ellipse cx="80" cy="98" rx="38" ry="30" fill="url(#hund)"/>
    ${linea('200,40 200,80 218,98 200,116 200,160', C.linea, 4)}
    ${linea('200,80 218,98 200,116', C.dano, 4)}
    ${fl(270, 98, 228, 98)}${t(272, 90, 'fuerza', { s: 10, a: 'end', c: C.azul })}
    ${t(150, 185, 'Pérdida de forma PERMANENTE de la pieza', { s: 11.5 })}`),

  plegamiento: () => svg(`
    ${t(150, 20, 'Pliegues sucesivos tipo "acordeón"')}
    ${poli('30,60 270,60 270,120 30,120', C.chapa, C.linea, 2)}
    ${linea('110,60 125,90 110,120', C.dano, 3)}${linea('135,60 150,90 135,120', C.dano, 3)}${linea('160,60 175,90 160,120', C.dano, 3)}
    ${linea('30,150 90,150 105,140 120,160 135,140 150,160 165,140 180,160 195,150 270,150', C.linea, 3)}
    ${t(150, 178, 'corte: el material se pliega sobre sí mismo', { s: 10, c: C.suave, w: 500 })}
    ${fl(20, 90, 60, 90)}${t(150, 46, 'los pliegues quedan perpendiculares a la fuerza', { s: 10, c: C.azul, w: 500 })}`),

  desgarro: () => svg(`
    ${panel(30, 25, 240, 140)}
    ${poli('120,60 140,72 150,58 165,80 185,74 178,100 196,118 170,116 160,138 146,118 124,126 132,102 112,92 128,82', '#2a3138', C.dano, 2.5)}
    ${linea('150,58 156,50', C.dano, 2)}${linea('196,118 206,124', C.dano, 2)}${linea('112,92 100,90', C.dano, 2)}
    ${t(150, 185, 'Rotura con BORDES IRREGULARES (≠ corte recto)', { s: 11 })}`),

  impronta: () => svg(`
    ${panel(20, 25, 170, 140)}
    <rect x="88" y="25" width="34" height="140" rx="16" fill="url(#hund)"/>
    <rect x="235" y="10" width="34" height="170" rx="5" fill="#8a949c" stroke="${C.linea}" stroke-width="2"/>
    ${t(252, 196, 'poste', { s: 10, c: C.suave })}
    ${fl(228, 95, 130, 95)}
    ${t(105, 185, 'La deformación copia la forma del objeto', { s: 10.5 })}
    ${caja(30, 32, 110, 20, 'medir ancho y altura')}`),

  excoriacion: () => svg(`
    ${panel(30, 25, 240, 140)}
    <path d="M70 80 Q110 62 170 74 T240 86 L236 118 Q190 110 150 118 T72 112 Z" fill="#e3e6e8" stroke="#9aa5ae" stroke-dasharray="3 3"/>
    <path d="M95 88 Q140 80 200 90 L198 104 Q150 98 98 104 Z" fill="#cdb38a"/>
    ${t(150, 150, 'pintura y barniz removidos · se ve la base', { s: 10.5, c: C.suave, w: 500 })}
    ${t(150, 185, 'Daño SUPERFICIAL, sin deformación de la chapa', { s: 11.5 })}`),

  surcos: () => svg(`
    ${panel(20, 25, 260, 130)}
    ${[60, 72, 84, 96, 108, 120].map((y, i) => linea(`${50 + i * 4},${y} ${250 - i * 10},${y + 4}`, '#7a8692', 2.2)).join('')}
    ${fl(70, 140, 230, 140)}${t(150, 172, 'dirección relativa del movimiento', { s: 10.5, c: C.azul })}
    ${t(150, 190, 'Líneas PARALELAS · se afinan hacia donde terminan', { s: 10.5 })}`),

  transferencia_pintura: () => svg(`
    ${panel(30, 25, 240, 140, `fill="#eef1f3"`)}
    <path d="M60 90 Q120 70 230 84 L232 96 Q140 90 62 106 Z" fill="#c0392b" opacity=".85"/>
    <path d="M80 112 Q150 100 220 110 L218 116 Q150 110 82 118 Z" fill="#c0392b" opacity=".6"/>
    ${caja(70, 130, 160, 22, 'pintura ROJA sobre auto blanco')}
    ${t(150, 186, 'Color AJENO al vehículo = contacto directo', { s: 11.5 })}`),

  transferencia_material: () => svg(`
    ${panel(30, 25, 240, 140)}
    <path d="M60 70 Q140 58 240 74 L240 92 Q140 78 60 92 Z" fill="${C.goma}" opacity=".75"/>
    ${[0, 1, 2, 3, 4, 5].map((i) => linea(`${90 + i * 22},110 ${100 + i * 22},132`, '#2e6fd8', 1.5)).join('')}
    ${t(150, 64 - 10, 'caucho de neumático', { s: 10, c: C.suave, w: 500 })}
    ${t(150, 150, 'fibras textiles', { s: 10, c: '#2e6fd8', w: 500 })}
    ${t(150, 186, 'Restos de goma, plástico, tela u orgánicos', { s: 11.5 })}`),

  desplazamiento: () => svg(`
    ${t(80, 20, 'Lado dañado')}${t(225, 20, 'Lado opuesto (normal)')}
    ${poli('20,35 86,35 86,165 20,165', C.chapa, C.linea, 2)}${poli('104,35 140,35 140,165 94,165', C.chapa, C.linea, 2)}
    ${t(95, 60, '↔', { s: 16, c: C.dano })}
    ${poli('170,35 230,35 230,165 170,165', C.chapa, C.linea, 2)}${poli('236,35 280,35 280,165 236,165', C.chapa, C.linea, 2)}
    ${t(150, 186, 'LUZ ENTRE PANELES alterada (más ancha o despareja)', { s: 11 })}`),

  fisura_plastico: () => svg(`
    <path d="M25 70 Q150 50 275 70 L275 130 Q150 150 25 130 Z" fill="#3a4047" stroke="${C.linea}" stroke-width="2"/>
    ${linea('150,62 145,85 158,100 148,120 154,140', '#ff8a80', 2.5)}${linea('158,100 182,96', '#ff8a80', 2)}${linea('145,85 122,90', '#ff8a80', 2)}
    ${poli('205,128 228,130 232,112 215,118', C.fondo, '#ff8a80', 1.5)}
    ${fragmentos(220, 172, 8, 6, '#3a4047', 6, 3)}
    ${t(150, 30, 'Paragolpes / carcasa plástica', { s: 11, c: C.suave })}
    ${t(150, 196, 'Fisuras lineales y fragmentos desprendidos', { s: 11 })}`),

  cristal_laminado: () => svg(`
    ${poli('40,165 260,165 230,30 70,30', 'url(#vidrio)', C.linea, 3)}
    ${Array.from({ length: 12 }, (_, i) => { const a = (i / 12) * Math.PI * 2; return linea(`170,90 ${(170 + Math.cos(a) * 55).toFixed(0)},${(90 + Math.sin(a) * 45).toFixed(0)}`, '#e8f1f8', 1.4); }).join('')}
    <ellipse cx="170" cy="90" rx="18" ry="14" fill="none" stroke="#e8f1f8" stroke-width="1.4"/><ellipse cx="170" cy="90" rx="34" ry="27" fill="none" stroke="#e8f1f8" stroke-width="1.2"/>
    <circle cx="170" cy="90" r="4" fill="${C.dano}"/>${t(106, 88, 'foco del', { s: 10, c: '#fff' })}${t(106, 100, 'impacto →', { s: 10, c: '#fff' })}
    ${t(150, 188, '"Tela de araña": radial + concéntrica · queda adherido', { s: 10.5 })}`),

  cristal_templado: () => svg(`
    <rect x="50" y="20" width="200" height="120" rx="8" fill="none" stroke="${C.linea}" stroke-width="6"/>
    ${fragmentos(150, 65, 24, 40, '#7f9cb2', 6, 7)}
    ${fragmentos(150, 160, 14, 70, '#8fb0c8', 4, 11)}
    ${t(150, 196, 'Estalla en trozos pequeños y cúbicos · marco casi vacío', { s: 10.5 })}`),

  rotura_optica: () => svg(`
    <path d="M40 60 L230 50 Q270 52 270 90 L262 130 Q255 148 225 150 L50 150 Q34 150 34 130 Z" fill="#f2efd9" stroke="${C.linea}" stroke-width="2.5"/>
    ${linea('150,98 120,62 ', C.dano, 2)}${linea('150,98 196,60', C.dano, 2)}${linea('150,98 214,128', C.dano, 2)}${linea('150,98 96,140', C.dano, 2)}${linea('150,98 70,96', C.dano, 2)}
    ${poli('150,98 196,60 214,128', '#2d3339', C.dano, 2)}
    ${fragmentos(240, 180, 10, 8, '#f2efd9', 6, 5)}
    ${t(150, 32, 'Grupo óptico (lente / carcasa)', { s: 11, c: C.suave })}
    ${caja(30, 160, 170, 22, 'preservar lámparas si interesa')}`),

  faltante: () => svg(`
    <path d="M20 150 L20 90 L70 80 L110 40 L230 40 L270 85 L280 150 Z" fill="${C.chapa}" stroke="${C.linea}" stroke-width="2"/>
    <rect x="62" y="64" width="38" height="24" rx="5" fill="none" stroke="${C.dano}" stroke-width="2.5" stroke-dasharray="5 4"/>
    ${t(81, 58, '?', { s: 16, c: C.dano })}
    <circle cx="70" cy="155" r="22" fill="${C.goma}"/><circle cx="230" cy="155" r="22" fill="${C.goma}"/>
    ${t(180, 110, 'espejo ausente', { s: 11, c: C.dano })}
    ${t(150, 196, 'Buscar la pieza en la escena (Restos de autopartes)', { s: 10.5 })}`),

  neumatico_dano: () => svg(`
    <circle cx="110" cy="100" r="78" fill="${C.goma}"/><circle cx="110" cy="100" r="44" fill="#a8b1b9"/><circle cx="110" cy="100" r="10" fill="#6d767e"/>
    ${poli('52,52 66,40 72,60 62,64', '#b0b8bf', C.dano, 2.5)}
    <path d="M60 172 Q110 190 160 172" fill="none" stroke="${C.goma}" stroke-width="16"/>
    ${t(245, 60, 'corte /', { s: 11, c: C.dano })}${t(245, 74, 'desgarro', { s: 11, c: C.dano })}${fl(214, 64, 82, 52, C.dano, 2)}
    ${t(245, 150, 'destalonado /', { s: 11 })}${t(245, 164, 'desinflado', { s: 11 })}`),

  llanta_deformada: () => svg(`
    <circle cx="150" cy="100" r="80" fill="${C.goma}"/>
    <circle cx="150" cy="100" r="50" fill="#a8b1b9"/>
    <path d="M108 73 A50 50 0 0 1 133 53 Z" fill="${C.goma}"/>
    <line x1="108" y1="73" x2="133" y2="53" stroke="${C.dano}" stroke-width="4"/>
    <circle cx="150" cy="100" r="12" fill="#6d767e"/>
    ${fl(66, 34, 106, 62, C.azul)}${t(232, 60, 'aro', { s: 11, c: C.dano })}${t(232, 74, 'aplastado', { s: 11, c: C.dano })}
    ${t(150, 196, 'Aro deformado (frecuente al golpear el cordón)', { s: 11 })}`),

  doblado: () => svg(`
    ${t(150, 20, 'Pieza tubular fuera de su eje (ej.: manubrio)')}
    ${linea('30,90 270,90', C.suave, 10, 'stroke-dasharray="10 8" opacity=".5"')}
    <path d="M30 90 L150 90 Q205 92 262 140" fill="none" stroke="${C.linea}" stroke-width="10" stroke-linecap="round"/>
    <path d="M168 91 Q210 96 262 140" fill="none" stroke="${C.dano}" stroke-width="10" stroke-linecap="round"/>
    ${fl(250, 56, 250, 110)}${t(248, 48, 'fuerza', { s: 10, c: C.azul })}
    ${t(150, 186, 'Indicar hacia dónde quedó doblada', { s: 11.5 })}`),

  fractura: () => svg(`
    ${t(150, 20, 'Ej.: manija de freno / embrague')}
    <rect x="30" y="80" width="80" height="26" rx="8" fill="#8e989f" stroke="${C.linea}" stroke-width="2"/>
    ${poli('110,80 150,80 140,88 152,96 138,106 110,106', '#8e989f', C.linea, 2)}
    ${poli('170,86 182,94 170,102 184,110 260,128 268,112 192,84', '#8e989f', C.linea, 2)}
    ${linea('150,80 140,88 152,96 138,106', C.dano, 3)}${linea('170,86 182,94 170,102 184,110', C.dano, 3)}
    ${t(150, 160, 'superficie limpia y brillante = rotura reciente', { s: 10.5, c: C.suave, w: 500 })}
    ${t(150, 186, 'Pieza rota en dos o más partes', { s: 11.5 })}`),

  desgarro_tapizado: () => svg(`
    <path d="M30 120 Q40 70 120 64 L250 60 Q275 62 272 90 L268 120 Z" fill="#20262b" stroke="${C.linea}" stroke-width="2"/>
    ${poli('120,80 150,74 190,82 176,90 200,98 150,100 126,94', '#c9b28c', C.dano, 2)}
    ${[0, 1, 2, 3, 4].map((i) => linea(`${60 + i * 40},140 ${80 + i * 40},146`, '#9aa5ae', 2)).join('')}
    ${t(150, 186, 'Corte o rotura de la cubierta del asiento', { s: 11.5 })}`),

  tren_desplazado: () => svg(`
    ${t(150, 18, 'Vista desde arriba (eje delantero)')}
    <rect x="70" y="92" width="160" height="10" fill="#6d767e"/>
    <rect x="40" y="62" width="26" height="70" rx="6" fill="none" stroke="${C.suave}" stroke-width="2" stroke-dasharray="5 4"/>
    <rect x="30" y="70" width="26" height="70" rx="6" fill="${C.goma}" transform="rotate(-18 43 105)"/>
    <rect x="234" y="62" width="26" height="70" rx="6" fill="${C.goma}"/>
    ${t(60, 160, 'rueda corrida', { s: 10.5, c: C.dano })}${t(247, 152, 'normal', { s: 10.5, c: C.suave })}
    ${t(150, 190, 'Alineación alterada · posible traba de dirección', { s: 11 })}`),
};

// ---------------------------------------------------------------------------
// EVIDENCIAS (FACTOR AMBIENTAL) — vista de la calzada desde arriba
// ---------------------------------------------------------------------------
const marca = (x, y, w, h, extra = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="url(#frena)" ${extra}/>`;

export const ILU_EVIDENCIAS = {
  HF: () => svg(`${asfalto()}${marca(30, 55, 200, 12)}${marca(30, 125, 200, 12)}
    ${t(40, 46, 'inicio tenue', { s: 10, a: 'start', c: '#fff' })}${t(232, 46, 'final oscuro', { s: 10, a: 'end', c: '#fff' })}
    <rect x="234" y="40" width="50" height="110" rx="8" fill="#9aa5ae" opacity=".55"/>${t(259, 100, 'auto', { s: 10, c: '#fff' })}${sentido()}`),
  HB: () => svg(`${asfalto()}<ellipse cx="150" cy="70" rx="40" ry="10" fill="#0b0b0b" opacity=".85"/>
    ${caja(70, 120, 160, 22, 'rueda que dejó de girar')}${t(150, 96, 'mancha corta e intensa', { s: 10.5, c: '#fff' })}`),
  HD: () => svg(`${asfalto()}
    <path d="M20 150 Q150 140 250 40" fill="none" stroke="#000" stroke-opacity=".75" stroke-width="12"/>
    <path d="M50 175 Q170 165 280 70" fill="none" stroke="#000" stroke-opacity=".75" stroke-width="12"/>
    ${[0, 1, 2, 3, 4, 5].map((i) => linea(`${120 + i * 22},${150 - i * 18} ${132 + i * 22},${140 - i * 18}`, '#8b9096', 1.5)).join('')}
    ${caja(20, 20, 170, 22, 'curva: el vehículo se "cruza"')}`),
  HR: () => svg(`<rect width="300" height="200" fill="${C.tierra}"/>
    ${Array.from({ length: 11 }, (_, i) => `<path d="M${20 + i * 24} 70 l12 -10 l12 10" fill="none" stroke="#5b4630" stroke-width="5"/><path d="M${20 + i * 24} 130 l12 -10 l12 10" fill="none" stroke="#5b4630" stroke-width="5"/>`).join('')}
    ${caja(50, 160, 200, 22, 'se ve el DIBUJO de la banda')}`),
  HN: () => svg(`${asfalto()}${marca(40, 80, 180, 14)}${t(240, 96, '?', { s: 34, c: '#fff' })}
    ${caja(30, 130, 240, 22, 'huella cuyo tipo no se puede determinar')}`),
  HDual: () => svg(`${asfalto()}${marca(30, 50, 210, 9)}${marca(30, 63, 210, 9)}${marca(30, 125, 210, 9)}${marca(30, 138, 210, 9)}
    ${t(150, 40, 'pares paralelos (rueda doble)', { s: 10.5, c: '#fff' })}${caja(70, 160, 160, 20, 'camiones / colectivos')}`),
  QH: () => svg(`${asfalto()}
    <path d="M20 120 L170 120 L270 60" fill="none" stroke="url(#frena)" stroke-width="12" stroke-linejoin="round"/>
    <circle cx="170" cy="120" r="10" fill="none" stroke="#ffd54f" stroke-width="3"/>
    ${caja(110, 145, 140, 22, 'probable punto de impacto')}${t(80, 108, 'frenando…', { s: 10.5, c: '#fff' })}`),
  AM: () => svg(`${asfalto()}
    ${[0, 1, 2, 3].map((i) => linea(`${30 + i * 5},${80 + i * 8} ${150},${84 + i * 6} ${260 - i * 12},${76 + i * 9}`, '#dfe5ea', 2)).join('')}
    ${caja(30, 140, 240, 22, 'rayas claras: metal que friccionó la calzada')}${sentido(190)}`),
  Arr: () => svg(`${asfalto()}
    ${[0, 1, 2, 3, 4, 5, 6].map((i) => linea(`${60 + i * 25},${70 + (i % 3) * 14} ${95 + i * 25},${74 + (i % 3) * 14}`, '#c9d1d8', 1.5)).join('')}
    ${caja(20, 140, 260, 22, 'limaduras cortas, estrechas y poco profundas')}`),
  Hen: () => svg(`${asfalto()}
    ${poli('90,70 140,62 210,74 220,92 160,100 100,96', '#2a2d31', '#7b828a', 2)}${fragmentos(240, 88, 8, 10, '#6d747c', 5, 9)}
    ${caja(30, 130, 240, 22, 'surco PROFUNDO, se desprende la vía')}`),
  Acu: () => svg(`
    <rect x="0" y="130" width="300" height="70" fill="${C.asfalto}"/><rect x="170" y="110" width="130" height="90" fill="#9aa1a8"/>
    <path d="M10 60 L190 60 L205 112 L10 112 Z" fill="${C.chapa}" stroke="${C.linea}" stroke-width="2"/>
    <circle cx="190" cy="112" r="6" fill="${C.dano}"/>
    ${t(150, 30, 'Vista lateral', { s: 11 })}${caja(20, 160, 260, 22, 'parte del vehículo TRABADA contra la calzada')}`),
  ACo: () => svg(`
    <rect x="0" y="120" width="300" height="80" fill="${C.asfalto}"/><rect x="0" y="70" width="300" height="50" fill="#b9bfc5"/><rect x="0" y="60" width="300" height="12" fill="#cfd4d8"/>
    <path d="M110 62 Q150 58 190 62 L188 110 Q150 104 112 110 Z" fill="#111" opacity=".55"/>
    ${t(150, 40, 'Cordón de hormigón', { s: 11 })}${caja(40, 150, 220, 22, 'marca de neumático sobre el cordón')}`),
  ATex: () => svg(`${asfalto()}
    ${Array.from({ length: 16 }, (_, i) => linea(`${60 + i * 11},${90 + (i % 4) * 4} ${70 + i * 11},${84 + (i % 3) * 6}`, '#5c8fe0', 1.5)).join('')}
    ${caja(40, 140, 220, 22, 'fibras de tela arrastradas')}`),
  RT: () => svg(`${asfalto()}${fragmentos(150, 85, 30, 120, C.tierra, 4, 4)}${caja(40, 150, 220, 22, 'suele caer en el punto de impacto')}`),
  RPi: () => svg(`${asfalto()}${fragmentos(150, 85, 26, 30, '#c0392b', 5, 6)}${fragmentos(150, 85, 26, 15, '#ecf0f1', 4, 8)}${caja(40, 150, 220, 22, 'escamas de pintura de la carrocería')}`),
  RV: () => svg(`${asfalto()}${fragmentos(150, 85, 34, 90, '#a9d1ec', 4, 2)}${caja(40, 150, 220, 22, 'vidrios de ventanillas u ópticas')}`),
  RAc: () => svg(`${asfalto()}${fragmentos(150, 85, 26, 25, '#e74c3c', 7, 3)}${fragmentos(150, 85, 26, 15, '#f5b041', 6, 12)}${caja(40, 150, 220, 22, 'acrílicos rojos/ámbar de las ópticas')}`),
  RPL: () => svg(`${asfalto()}${fragmentos(150, 85, 30, 18, '#22262a', 12, 5)}${caja(40, 150, 220, 22, 'fragmentos plásticos (paragolpes, rejillas)')}`),
  RAu: () => svg(`${asfalto()}<rect x="110" y="60" width="70" height="40" rx="8" fill="#30363c" transform="rotate(-12 145 80)"/>
    ${t(150, 125, 'espejo, moldura, parte del paragolpes…', { s: 10.5, c: '#fff' })}${caja(40, 150, 220, 22, 'piezas desprendidas del vehículo')}`),
  RL: () => svg(`${asfalto()}
    ${Array.from({ length: 9 }, (_, i) => `<circle cx="${30 + i * 20}" cy="${92 + (i % 2) * 4}" r="${2 + i * 0.4}" fill="#1d3b2a"/>`).join('')}
    <ellipse cx="235" cy="95" rx="40" ry="22" fill="#1d3b2a" opacity=".9"/>${caja(30, 140, 240, 22, 'goteo + charco (aceite, agua, refrigerante)')}${sentido(190)}`),
  MPR: () => svg(`${asfalto()}<path d="M120 70 Q150 50 180 72 Q200 96 170 112 Q140 124 118 104 Q104 88 120 70 Z" fill="#7b2d26" opacity=".85"/>
    ${caja(40, 150, 220, 22, 'mancha de color pardo rojizo')}`),
  FP: () => svg(`<rect width="300" height="200" fill="${C.chapa}"/>
    ${Array.from({ length: 7 }, (_, i) => `<path d="M${110 + i * 8} 60 Q${130 + i * 6} 100 ${115 + i * 9} 140" fill="none" stroke="#3b2a1e" stroke-width="1.2"/>`).join('')}
    ${caja(40, 160, 220, 22, 'cabellos en el punto de contacto')}`),
  PRB: () => svg(`${asfalto()}<path d="M140 50 L160 50 L176 130 L124 130 Z" fill="#f5b041" stroke="#fff" stroke-width="2"/>
    ${caja(30, 150, 240, 22, 'levantar con cadena de custodia')}`),
  Otros: () => svg(`${asfalto()}${t(150, 110, '?', { s: 60, c: '#fff' })}${caja(30, 150, 240, 22, 'evidencia no listada: describir')}`),
};

// ---------------------------------------------------------------------------
// GUÍA DE MAGNITUD (corte de perfil de una puerta)
// ---------------------------------------------------------------------------
export const ILU_MAGNITUD = {
  leve: () => svg(`${linea('40,100 120,100 150,110 180,100 260,100', C.linea, 5)}
    ${linea('120,100 150,110 180,100', C.dano, 5)}${t(150, 140, 'hasta ~3 cm · la pieza conserva su forma', { s: 11 })}`),
  moderada: () => svg(`${linea('30,80 100,80 150,118 200,80 270,80', C.linea, 5)}
    ${linea('100,80 150,118 200,80', C.dano, 5)}<line x1="210" y1="60" x2="216" y2="100" stroke="${C.dano}" stroke-width="2" stroke-dasharray="4 3"/>
    ${t(150, 150, '~3 a 10 cm · pierde la forma · afecta piezas vecinas', { s: 11 })}`),
  grave: () => svg(`${linea('30,60 90,60 130,130 150,150 170,130 210,60 270,60', C.linea, 5)}
    ${linea('90,60 130,130 150,150 170,130 210,60', C.dano, 5)}
    <rect x="140" y="20" width="20" height="40" fill="#8a949c" transform="rotate(14 150 40)"/>${t(190, 30, 'estructura', { s: 10, c: C.dano })}
    ${t(150, 185, 'más de 10 cm · compromete estructura o habitáculo', { s: 11 })}`),
};

// ---------------------------------------------------------------------------
// GUÍA DEL SENTIDO DE LA DEFORMACIÓN — auto visto desde arriba, frente hacia arriba.
// El sentido se toma desde la posición del conductor (lado izquierdo en Argentina).
// ---------------------------------------------------------------------------
function autoCenital({ dano = '', flechas = '', titulo = '' } = {}) {
  return svg(`
    ${t(150, 16, titulo, { s: 12 })}
    <text x="62" y="52" font-size="10" text-anchor="middle" fill="${C.suave}" font-weight="700">▲ FRENTE</text>
    <line x1="62" y1="58" x2="62" y2="160" stroke="${C.suave}" stroke-width="1.5" stroke-dasharray="3 3"/>
    <text x="104" y="194" font-size="10" text-anchor="middle" fill="${C.suave}" font-weight="700">◀ IZQ.</text>
    <text x="196" y="194" font-size="10" text-anchor="middle" fill="${C.suave}" font-weight="700">DER. ▶</text>
    <rect x="112" y="46" width="8" height="22" rx="3" fill="${C.goma}"/><rect x="180" y="46" width="8" height="22" rx="3" fill="${C.goma}"/>
    <rect x="112" y="146" width="8" height="22" rx="3" fill="${C.goma}"/><rect x="180" y="146" width="8" height="22" rx="3" fill="${C.goma}"/>
    <rect x="118" y="40" width="64" height="136" rx="16" fill="${C.chapa}" stroke="${C.linea}" stroke-width="2"/>
    <path d="M124 76 L176 76 L170 92 L130 92 Z" fill="#5d7a90"/>
    <path d="M130 146 L170 146 L176 158 L124 158 Z" fill="#5d7a90"/>
    <rect x="128" y="96" width="44" height="46" rx="5" fill="#c3ccd4"/>
    <circle cx="138" cy="106" r="6" fill="none" stroke="${C.linea}" stroke-width="2"/>
    <text x="138" y="124" font-size="7" text-anchor="middle" fill="${C.linea}">conductor</text>
    ${dano}${flechas}`);
}
const flechaGrande = (x1, y1, x2, y2) =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${C.azul}" stroke-width="7" stroke-linecap="round" marker-end="url(#fl)"/>`;

export const ILU_SENTIDO = {
  adelante_atras: () => autoCenital({
    titulo: 'De adelante hacia atrás',
    dano: '<path d="M118 56 Q150 72 182 56 L182 40 L118 40 Z" fill="#c62828" opacity=".85"/>',
    flechas: flechaGrande(150, 28, 150, 58),
  }),
  atras_adelante: () => autoCenital({
    titulo: 'De atrás hacia adelante',
    dano: '<path d="M118 160 Q150 146 182 160 L182 176 L118 176 Z" fill="#c62828" opacity=".85"/>',
    flechas: flechaGrande(150, 200, 150, 162),
  }),
  izq_der: () => autoCenital({
    titulo: 'De izquierda a derecha',
    dano: '<path d="M118 92 Q138 112 118 140 Z" fill="#c62828" opacity=".85"/>',
    flechas: flechaGrande(46, 116, 124, 116),
  }),
  der_izq: () => autoCenital({
    titulo: 'De derecha a izquierda',
    dano: '<path d="M182 92 Q162 112 182 140 Z" fill="#c62828" opacity=".85"/>',
    flechas: flechaGrande(254, 116, 176, 116),
  }),
  oblicuo: () => autoCenital({
    titulo: 'Oblicuo: adelante→atrás + izquierda→derecha',
    dano: '<path d="M118 76 L118 52 Q120 42 132 40 L156 40 Q136 58 118 76 Z" fill="#c62828" opacity=".85"/>',
    flechas: flechaGrande(84, 26, 128, 58),
  }),
  arriba_abajo: () => svg(`
    ${t(150, 18, 'De arriba hacia abajo (vista lateral)', { s: 12 })}
    <path d="M30 150 L30 112 L80 104 L112 70 L208 70 L246 104 L272 112 L272 150 Z" fill="${C.chapa}" stroke="${C.linea}" stroke-width="2"/>
    <path d="M128 70 Q160 92 192 70 Z" fill="#c62828" opacity=".85"/>
    <circle cx="82" cy="152" r="18" fill="${C.goma}"/><circle cx="222" cy="152" r="18" fill="${C.goma}"/>
    ${flechaGrande(160, 28, 160, 78)}
    ${t(150, 192, 'Típico de vuelcos o de objetos que caen sobre el techo', { s: 10.5, c: C.suave, w: 500 })}`),
};
