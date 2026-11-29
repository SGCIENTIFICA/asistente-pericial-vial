// Motor de reglas: zona/sector A.R.A., sentido sugerido y dinámica probable.
// Todo lo que devuelve este módulo es una SUGERENCIA: el perito confirma o corrige.

import { SENTIDOS } from './data/danos.js';

export const ZONAS = {
  frontal: { nombre: 'Parte frontal', acta: 'PARTE FRONTAL', tipoSector: 'lado' },
  posterior: { nombre: 'Parte posterior', acta: 'PARTE POSTERIOR', tipoSector: 'lado' },
  lateral_izq: { nombre: 'Lateral izquierdo', acta: 'LATERAL IZQUIERDO', tipoSector: 'tramo' },
  lateral_der: { nombre: 'Lateral derecho', acta: 'LATERAL DERECHO', tipoSector: 'tramo' },
  superior: { nombre: 'Techo (superior)', acta: 'TECHO', tipoSector: 'tramo' },
};

export const SECTORES = {
  lado: { izquierdo: 'Excéntrico izquierdo', central: 'Concéntrico', derecho: 'Excéntrico derecho' },
  tramo: { inicial: 'Sector inicial', medio: 'Sector medio', terminal: 'Sector terminal' },
};

/**
 * Sector según el punto tocado, con los criterios del Instructivo:
 * frente/cola en tercios del ancho (excéntrico izq · concéntrico · excéntrico der),
 * laterales y techo en tercios del largo (inicial · medio · terminal).
 * Ejes del modelo: +Z frente, +X izquierda.
 */
export function sectorDesdePunto(zona, punto, limites) {
  const tipo = ZONAS[zona]?.tipoSector;
  if (!tipo || !punto) return null;
  if (tipo === 'lado') {
    const ancho = limites.max.x - limites.min.x;
    const centro = (limites.max.x + limites.min.x) / 2;
    const dx = punto.x - centro;
    if (Math.abs(dx) <= ancho / 6) return 'central';
    return dx > 0 ? 'izquierdo' : 'derecho';
  }
  const largo = limites.max.z - limites.min.z;
  const t = (limites.max.z - punto.z) / largo; // 0 = extremo delantero
  if (t < 1 / 3) return 'inicial';
  if (t < 2 / 3) return 'medio';
  return 'terminal';
}

/** Sentido de la deformación sugerido para cada zona. */
export function sentidoSugerido(zona) {
  return {
    frontal: ['adelante_atras'],
    posterior: ['atras_adelante'],
    lateral_izq: ['izq_der'],
    lateral_der: ['der_izq'],
    superior: ['arriba_abajo'],
  }[zona] || [];
}

/**
 * Resume el impacto principal de un vehículo con el formato de la grilla
 * "Ubicación y sentido del impacto" del Acta A.R.A.
 */
export function resumenImpacto(danos, catalogo) {
  const principales = danos.filter((d) => d.origen === 'principal');
  const porZona = {};
  for (const d of principales) {
    const zona = d.zona || catalogo[d.pieza]?.zona;
    if (!zona) continue;
    porZona[zona] ??= { sentidos: new Set(), sectores: new Set() };
    d.sentidos.forEach((s) => porZona[zona].sentidos.add(s));
    if (d.sector) porZona[zona].sectores.add(d.sector);
  }
  return Object.entries(porZona).map(([zona, z]) => {
    const tipo = ZONAS[zona].tipoSector;
    let centricidad = null;
    let sectores = [...z.sectores];
    if (tipo === 'lado') {
      const lados = sectores.filter((s) => s !== 'central');
      if (z.sectores.has('central') || lados.length === 2) {
        centricidad = 'CONCÉNTRICO';
        sectores = [];
      } else if (lados.length === 1) {
        centricidad = 'EXCÉNTRICO';
      }
    } else {
      sectores = ['inicial', 'medio', 'terminal'].filter((s) => z.sectores.has(s));
    }
    return {
      zona,
      sentidos: [...z.sentidos].map((s) => SENTIDOS[s]),
      centricidad,
      sectores,
    };
  });
}

/** Lado o ángulo del vehículo comprometido, para describir la dinámica. */
function caracterizar(resumen) {
  const zonas = new Set(resumen.map((r) => r.zona));
  const fr = resumen.find((r) => r.zona === 'frontal');
  const po = resumen.find((r) => r.zona === 'posterior');
  const ladoFr = fr?.centricidad === 'EXCÉNTRICO' ? fr.sectores[0] : null;
  const ladoPo = po?.centricidad === 'EXCÉNTRICO' ? po.sectores[0] : null;
  const li = resumen.find((r) => r.zona === 'lateral_izq');
  const ld = resumen.find((r) => r.zona === 'lateral_der');
  return { zonas, fr, po, li, ld, ladoFr, ladoPo };
}

/**
 * Sugerencias de dinámica para UN vehículo.
 * Devuelve frases breves, siempre como hipótesis a verificar.
 */
export function sugerenciasVehiculo(danos, catalogo) {
  const r = resumenImpacto(danos, catalogo);
  if (!r.length) return [];
  const c = caracterizar(r);
  const s = [];
  if (c.fr && c.li && (c.ladoFr === 'izquierdo' || c.li.sectores.includes('inicial')))
    s.push('Impacto angular sobre el ángulo delantero izquierdo.');
  else if (c.fr && c.ld && (c.ladoFr === 'derecho' || c.ld.sectores.includes('inicial')))
    s.push('Impacto angular sobre el ángulo delantero derecho.');
  else if (c.po && c.li) s.push('Impacto angular sobre el ángulo trasero izquierdo.');
  else if (c.po && c.ld) s.push('Impacto angular sobre el ángulo trasero derecho.');
  else if (c.fr) s.push(`Daño principal frontal ${c.fr.centricidad?.toLowerCase() || ''}${c.ladoFr ? ' ' + c.ladoFr : ''}: compatible con unidad EMBISTENTE.`.replace(/\s+/g, ' '));
  else if (c.po) s.push('Daño principal posterior: compatible con unidad EMBESTIDA desde atrás (colisión por alcance).');
  else if (c.li || c.ld) s.push(`Daño principal en el lateral ${c.li ? 'izquierdo' : 'derecho'}: compatible con unidad EMBESTIDA lateralmente.`);

  const soloRoce = danos.filter((d) => d.origen === 'principal')
    .every((d) => d.tipos.every((t) => ['excoriacion', 'surcos', 'transferencia_pintura', 'transferencia_material'].includes(t)));
  if (soloRoce && (c.li || c.ld)) s.push('Solo hay daños superficiales en el lateral: evaluar un roce o rozamiento lateral.');

  // Un techo con daño INDUCIDO es habitual en impactos frontales; solo el contacto
  // directo (principal o secundario) sugiere vuelco.
  const techo = danos.some((d) => (d.zona || catalogo[d.pieza]?.zona) === 'superior' && ['principal', 'secundario'].includes(d.origen));
  if (techo) s.push('Hay daños en el techo: evaluar un posible vuelco (verificar parantes y ambos laterales).');
  return s;
}

/**
 * Sugerencias de dinámica entre DOS O MÁS vehículos (el "motor de reglas" del roadmap).
 * vehiculos: [{ area, danos, catalogo }]
 */
export function sugerenciasHecho(vehiculos) {
  const datos = vehiculos
    .map((v) => ({ area: v.area, c: caracterizar(resumenImpacto(v.danos, v.catalogo)) }))
    .filter((v) => v.c.zonas.size);
  const s = [];
  for (let i = 0; i < datos.length; i++) {
    for (let j = i + 1; j < datos.length; j++) {
      const a = datos[i], b = datos[j];
      for (const [x, y] of [[a, b], [b, a]]) {
        const lat = y.c.li ? 'izquierdo' : y.c.ld ? 'derecho' : null;
        if (x.c.fr && !y.c.fr && !y.c.po && lat)
          s.push(`Posible colisión ${x.c.fr.centricidad === 'CONCÉNTRICO' ? 'perpendicular' : 'angular'}: el vehículo ${x.area} embiste con su parte frontal el lateral ${lat} del vehículo ${y.area}.`);
        if (x.c.fr && y.c.po && !y.c.fr)
          s.push(`Posible colisión por alcance: el vehículo ${x.area} embiste con su parte frontal la parte posterior del vehículo ${y.area}.`);
      }
      if (a.c.fr && b.c.fr) {
        const exc = a.c.fr.centricidad === 'EXCÉNTRICO' || b.c.fr.centricidad === 'EXCÉNTRICO';
        s.push(`Posible colisión frontal ${exc ? 'excéntrica (fronto-angular)' : 'concéntrica (frente a frente)'} entre los vehículos ${a.area} y ${b.area}.`);
      }
      if (!a.c.fr && !a.c.po && !b.c.fr && !b.c.po && (a.c.li || a.c.ld) && (b.c.li || b.c.ld))
        s.push(`Daños principales solo en laterales de ${a.area} y ${b.area}: evaluar un roce lateral (circulación paralela).`);
    }
  }
  return [...new Set(s)];
}
