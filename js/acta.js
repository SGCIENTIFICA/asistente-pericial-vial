// Generación del borrador de texto para transcribir al Acta A.R.A.

import { TIPOS_DANO, ORIGENES, SENTIDOS } from './data/danos.js';
import { EVIDENCIAS } from './data/evidencias.js';
import { VEHICULOS, VERIFICACIONES, NEUMATICOS, NEUMATICOS_MOTO } from './data/vehiculos.js';
import { ZONAS, SECTORES, resumenImpacto, sugerenciasVehiculo, analizarHecho } from './reglas.js';

const listar = (arr) => (arr.length <= 1 ? arr.join('') : `${arr.slice(0, -1).join(', ')} y ${arr[arr.length - 1]}`);

export function textoSector(zona, sector) {
  const tipo = ZONAS[zona]?.tipoSector;
  if (!tipo || !sector) return '';
  if (tipo === 'lado') return { izquierdo: 'sector izquierdo', central: 'sector central', derecho: 'sector derecho' }[sector];
  return { inicial: 'sector inicial', medio: 'sector medio', terminal: 'sector terminal' }[sector];
}

export function etiquetaSector(zona, sector) {
  const tipo = ZONAS[zona]?.tipoSector;
  return tipo && sector ? SECTORES[tipo][sector] : '';
}

/** Una línea descriptiva de un daño. */
export function describirDano(d, catalogo) {
  const pieza = catalogo[d.pieza]?.nombre || d.pieza;
  let sector = textoSector(d.zona, d.sector);
  // Evita "Óptica delantera izquierda, sector izquierdo"
  if (/izquierd|derech/i.test(pieza) && /izquierdo|derecho/.test(sector)) sector = '';
  const tipos = listar(d.tipos.map((t) => TIPOS_DANO[t]?.texto || t));
  let txt = `${pieza}${sector ? `, ${sector}` : ''}: presenta ${tipos}`;
  if (d.magnitud) txt += `, de magnitud ${d.magnitud}`;
  if (d.sentidos?.length) txt += `; sentido de la deformación ${listar(d.sentidos.map((s) => SENTIDOS[s]))}`;
  if (d.altura) txt += `; a una altura aproximada de ${d.altura} cm desde el nivel del suelo`;
  txt += '.';
  if (d.obs?.trim()) txt += ` ${d.obs.trim().replace(/\.?$/, '.')}`;
  return txt;
}

function bloqueVehiculo(v) {
  const def = VEHICULOS[v.tipo];
  const cat = def.piezas;
  const L = [];
  const datos = [
    def.tipoActa,
    v.datos.marca && `MARCA ${v.datos.marca}`,
    v.datos.modelo && `MODELO ${v.datos.modelo}`,
    v.datos.patente && `PATENTE ${v.datos.patente}`,
    v.datos.color && `COLOR ${v.datos.color}`,
  ].filter(Boolean);
  L.push(`ÁREA ${v.area} — ${datos.join(' · ')}`);
  const vt = [];
  if (v.datos.vtv) vt.push(`VTV: ${v.datos.vtv.toUpperCase()}`);
  if (v.datos.rto) vt.push(`RTO: ${v.datos.rto.toUpperCase()}`);
  if (v.datos.vto) vt.push(`FECHA DE VTO: ${v.datos.vto}`);
  if (vt.length) L.push(vt.join(' · '));
  L.push('');

  const resumen = resumenImpacto(v.danos, cat);
  L.push('UBICACIÓN Y SENTIDO DEL IMPACTO PRINCIPAL:');
  if (!resumen.length) {
    L.push('- Sin daños registrados como "impacto principal".');
  } else {
    for (const r of resumen) {
      const partes = [];
      if (r.sentidos.length) partes.push(listar(r.sentidos));
      if (r.centricidad) partes.push(r.centricidad.toLowerCase());
      if (r.sectores.length) partes.push(`sector ${listar(r.sectores)}`);
      L.push(`- ${ZONAS[r.zona].acta}: ${partes.join(', ')}.`);
    }
  }
  L.push('');

  if (v.danos.length) {
    L.push('DESCRIPCIÓN DE DAÑOS (tomando como referencia la posición del conductor):');
    let n = 1;
    for (const [clave, origen] of Object.entries(ORIGENES)) {
      const grupo = v.danos.filter((d) => d.origen === clave);
      if (!grupo.length) continue;
      L.push(`${origen.titulo}:`);
      for (const d of grupo) L.push(`${n++}. ${describirDano(d, cat)}`);
    }
    L.push('');
  }

  const verif = VERIFICACIONES.filter((x) => v.verif?.[x.id]).map((x) => `${x.nombre}: ${v.verif[x.id]}`);
  const neum = [...NEUMATICOS, ...NEUMATICOS_MOTO].filter((x) => v.neumaticos?.[x.id]).map((x) => `${x.nombre.toLowerCase()}: ${v.neumaticos[x.id]}`);
  if (verif.length || neum.length) {
    L.push('VERIFICACIONES:');
    verif.forEach((x) => L.push(`- ${x}.`));
    if (neum.length) L.push(`- Estado de neumáticos: ${neum.join('; ')}.`);
    L.push('');
  }

  if (v.observaciones?.trim()) {
    L.push(`OBSERVACIONES: ${v.observaciones.trim()}`);
    L.push('');
  }

  // Factor Ambiental de esta área (en el A.R.A. va en la misma hoja del área)
  const ev = EVIDENCIAS.filter((e) => v.evidencias?.[e.id]);
  if (ev.length || v.evidenciasObs?.trim()) {
    L.push('FACTOR AMBIENTAL — EVIDENCIAS:');
    if (ev.length) L.push(`${listar(ev.map((e) => e.nombre))}.`);
    if (v.evidenciasObs?.trim()) L.push(`Observaciones: ${v.evidenciasObs.trim()}`);
    L.push('');
  }
  return L;
}

export function generarActa(hecho, { incluirSugerencias = true } = {}) {
  const L = [];
  L.push(`BORRADOR PARA ACTA A.R.A.${hecho.numeroActa ? ` N° ${hecho.numeroActa}` : ''}`);
  L.push('Hoja: Individualización de los vehículos intervinientes (una por área) — Factor Vehicular y Factor Ambiental');
  L.push('(Ayuda memoria: verificar y transcribir según criterio pericial)');
  L.push('');

  for (const v of hecho.vehiculos) L.push(...bloqueVehiculo(v));

  const vehs = hecho.vehiculos.map((v) => ({ area: v.area, danos: v.danos, catalogo: VEHICULOS[v.tipo].piezas }));
  const analisis = analizarHecho(vehs);
  // Consideraciones accidentológicas — Tipo de colisión.
  // Por defecto queda "a determinar" (informe pericial, art. 247 C.P.P.): los daños solos
  // permiten decir con qué tipo de colisión son COMPATIBLES, no determinarlo.
  const tc = hecho.prefs?.tipoColision || 'determinar';
  if (tc !== 'no') {
    L.push('CONSIDERACIONES ACCIDENTOLÓGICAS:');
    L.push('Tipo de colisión: a determinar (art. 247 del C.P.P.).');
    if (tc === 'compatible' && analisis.tipos.length) {
      L.push('De acuerdo a los daños relevados, compatible con:');
      analisis.tipos.forEach((x) => L.push(`- ${x}`));
    }
    L.push('');
  }

  let texto = L.join('\n').trim();
  if (hecho.prefs?.mayusculas) texto = texto.toLocaleUpperCase('es-AR');

  if (incluirSugerencias) {
    const sug = [
      ...hecho.vehiculos.flatMap((v) => sugerenciasVehiculo(v.danos, VEHICULOS[v.tipo].piezas).map((s) => `Vehículo ${v.area}: ${s}`)),
      ...analisis.tipos,
      ...analisis.alturas,
    ];
    return { texto, sugerencias: sug };
  }
  return { texto, sugerencias: [] };
}
