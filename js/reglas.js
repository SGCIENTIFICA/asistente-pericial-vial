// Motor de reglas: zona/sector A.R.A., sentido sugerido y dinámica probable.
// Todo lo que devuelve este módulo es una SUGERENCIA: el perito confirma o corrige.

import { SENTIDOS } from './data/danos.js';

export const ZONAS = {
  frontal: { nombre: 'Parte frontal', acta: 'PARTE FRONTAL', tipoSector: 'lado' },
  posterior: { nombre: 'Parte posterior', acta: 'PARTE POSTERIOR', tipoSector: 'lado' },
  lateral_izq: { nombre: 'Lateral izquierdo', acta: 'LATERAL IZQUIERDO', tipoSector: 'tramo' },
  lateral_der: { nombre: 'Lateral derecho', acta: 'LATERAL DERECHO', tipoSector: 'tramo' },
  superior: { nombre: 'Superior (techo)', acta: 'PARTE SUPERIOR (TECHO)', tipoSector: 'tramo' },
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
      sentidosClave: [...z.sentidos],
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

  // Vehículos de dos ruedas: raspones de un solo lado = caída sobre ese lado (Instructivo, 1.5 "Caída")
  if ('manubrio' in catalogo) {
    const roce = ['excoriacion', 'surcos', 'doblado'];
    const lados = { lateral_izq: 0, lateral_der: 0 };
    danos.forEach((d) => { if (d.zona in lados && d.tipos.some((t) => roce.includes(t))) lados[d.zona]++; });
    if (lados.lateral_izq && !lados.lateral_der) s.push('Raspones/doblados solo del lado izquierdo: compatible con CAÍDA sobre el lateral izquierdo. Verificar "Arrastre metálico" en la calzada.');
    if (lados.lateral_der && !lados.lateral_izq) s.push('Raspones/doblados solo del lado derecho: compatible con CAÍDA sobre el lateral derecho. Verificar "Arrastre metálico" en la calzada.');
  }

  const soloRoce = danos.filter((d) => d.origen === 'principal')
    .every((d) => d.tipos.every((t) => ['excoriacion', 'surcos', 'transferencia_pintura', 'transferencia_material'].includes(t)));
  if (soloRoce && (c.li || c.ld)) s.push('Solo hay daños superficiales en el lateral: evaluar un RASPADO.');

  // Un techo con daño INDUCIDO es habitual en impactos frontales; solo el contacto
  // directo (principal o secundario) sugiere vuelco.
  const techo = danos.some((d) => (d.zona || catalogo[d.pieza]?.zona) === 'superior' && ['principal', 'secundario'].includes(d.origen));
  if (techo) s.push('Daños en el techo por contacto directo: evaluar VUELCO (tonel o vuelta de campana); verificar parantes y ambos laterales.');
  return s;
}

/**
 * Rango de alturas (cm) de los daños del impacto principal en una zona.
 * Devuelve null si el perito no cargó alturas.
 */
export function rangoAlturas(danos, zonas) {
  const h = danos
    .filter((d) => d.origen === 'principal' && zonas.includes(d.zona) && d.altura !== '' && d.altura != null)
    .map((d) => Number(d.altura))
    .filter((n) => Number.isFinite(n));
  return h.length ? { min: Math.min(...h), max: Math.max(...h) } : null;
}

const TOLERANCIA_CM = 10;

/** Compara dos rangos de altura: compatibles si se superponen (± tolerancia). */
export function compararAlturas(a, b) {
  if (!a || !b) return null;
  const compatibles = a.min - TOLERANCIA_CM <= b.max && b.min - TOLERANCIA_CM <= a.max;
  return { compatibles, a, b };
}

const fmtRango = (r) => (r.min === r.max ? `${r.min} cm` : `${r.min}–${r.max} cm`);

/**
 * Tipo de colisión sugerido entre DOS O MÁS vehículos, con la clasificación del
 * Instructivo (López-Muñiz Goñi): topetazo, alcance, embestida, raspado.
 * vehiculos: [{ area, danos, catalogo }]
 * Devuelve { tipos: [frases para "Tipo de colisión"], alturas: [frases de cotejo] }.
 */
export function analizarHecho(vehiculos) {
  const datos = vehiculos.map((v) => ({
    area: v.area,
    danos: v.danos,
    c: caracterizar(resumenImpacto(v.danos, v.catalogo)),
  }));
  const conDano = datos.filter((v) => v.c.zonas.size);
  const tipos = [];
  const alturas = [];

  // Un solo vehículo con daños: accidente simple
  if (vehiculos.length === 1 && conDano.length === 1) {
    const { c, area } = conDano[0];
    if (c.fr) tipos.push(`Vehículo ${area}: daño frontal sin otro vehículo registrado — evaluar CHOQUE contra obstáculo fijo o ATROPELLO.`);
    const dosRuedas = 'manubrio' in vehiculos[0].catalogo;
    if ((c.li || c.ld) && !c.fr && !c.po) tipos.push(dosRuedas ? `Vehículo ${area}: evaluar CAÍDA (vehículo de dos ruedas).` : `Vehículo ${area}: evaluar RASPADO contra obstáculo fijo.`);
  }

  for (let i = 0; i < conDano.length; i++) {
    for (let j = i + 1; j < conDano.length; j++) {
      const a = conDano[i], b = conDano[j];
      let parAnalizado = false;

      for (const [x, y] of [[a, b], [b, a]]) {
        const lat = y.c.li ? 'izquierdo' : y.c.ld ? 'derecho' : null;
        const zLat = y.c.li ? 'lateral_izq' : 'lateral_der';
        if (x.c.fr && !y.c.fr && !y.c.po && lat) {
          const angular = x.c.fr.centricidad === 'EXCÉNTRICO' || (y.c.li || y.c.ld).sectores.some((s) => s !== 'medio');
          tipos.push(`EMBESTIDA (colisión lateral${angular ? ' angular' : ''}): el vehículo ${x.area} embiste con su parte frontal el lateral ${lat} del vehículo ${y.area}.`);
          const cmp = compararAlturas(rangoAlturas(x.danos, ['frontal']), rangoAlturas(y.danos, [zLat]));
          if (cmp) alturas.push(`${x.area} frente (${fmtRango(cmp.a)}) vs ${y.area} lateral ${lat} (${fmtRango(cmp.b)}): ${cmp.compatibles ? 'alturas COMPATIBLES' : 'alturas NO compatibles — revisar'}.`);
          parAnalizado = true;
        }
        if (x.c.fr && y.c.po && !y.c.fr) {
          const cen = y.c.po.centricidad === 'CONCÉNTRICO' ? 'central' : 'excéntrico';
          tipos.push(`ALCANCE ${cen}: el vehículo ${x.area} alcanza con su parte frontal la parte posterior del vehículo ${y.area}.`);
          const cmp = compararAlturas(rangoAlturas(x.danos, ['frontal']), rangoAlturas(y.danos, ['posterior']));
          if (cmp) alturas.push(`${x.area} frente (${fmtRango(cmp.a)}) vs ${y.area} cola (${fmtRango(cmp.b)}): ${cmp.compatibles ? 'alturas COMPATIBLES' : 'alturas NO compatibles — revisar'}.`);
          parAnalizado = true;
        }
      }

      if (a.c.fr && b.c.fr) {
        const excA = a.c.fr.centricidad === 'EXCÉNTRICO', excB = b.c.fr.centricidad === 'EXCÉNTRICO';
        const lateralTambien = a.c.li || a.c.ld || b.c.li || b.c.ld;
        let tipo = 'central';
        if (lateralTambien) tipo = 'angular';
        else if (excA || excB) tipo = `excéntrico${excA && a.c.ladoFr ? ` sobre el lado ${a.c.ladoFr} del vehículo ${a.area}` : ''}`;
        tipos.push(`TOPETAZO (colisión frontal) ${tipo} entre los vehículos ${a.area} y ${b.area}.`);
        const cmp = compararAlturas(rangoAlturas(a.danos, ['frontal']), rangoAlturas(b.danos, ['frontal']));
        if (cmp) alturas.push(`${a.area} frente (${fmtRango(cmp.a)}) vs ${b.area} frente (${fmtRango(cmp.b)}): ${cmp.compatibles ? 'alturas COMPATIBLES' : 'alturas NO compatibles — revisar'}.`);
        parAnalizado = true;
      }

      // Raspado: daños principales solo en laterales de ambos
      const soloLat = (v) => !v.c.fr && !v.c.po && (v.c.li || v.c.ld);
      if (!parAnalizado && soloLat(a) && soloLat(b)) {
        const sentidos = [a, b].map((v) => (v.c.li || v.c.ld).sentidosClave);
        const haciaAdelante = sentidos.some((s) => s.includes('atras_adelante'));
        const haciaAtras = sentidos.every((s) => s.includes('adelante_atras'));
        let signo = '— positivo si circulaban en sentidos opuestos, negativo si en el mismo sentido';
        if (haciaAtras) signo = 'POSITIVO (compatible con circulación en sentidos opuestos)';
        else if (haciaAdelante) signo = 'NEGATIVO (compatible con circulación en el mismo sentido, sobrepaso)';
        tipos.push(`RASPADO entre los vehículos ${a.area} y ${b.area} ${signo}.`);
      }
    }
  }
  return { tipos: [...new Set(tipos)], alturas: [...new Set(alturas)] };
}

/** Compatibilidad con la versión anterior. */
export function sugerenciasHecho(vehiculos) {
  const { tipos, alturas } = analizarHecho(vehiculos);
  return [...tipos, ...alturas];
}
