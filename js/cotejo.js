// Cotejo entre vehículos: diagrama cenital de zonas dañadas (SVG) y análisis.

import { ZONAS, resumenImpacto } from './reglas.js';

const COLOR = { principal: '#f39c12', otro: '#f7dc6f', vacio: '#e9edf1' };

// Celdas del diagrama (vista desde arriba, frente hacia arriba, izquierda a la izquierda).
// viewBox 0 0 120 220
const CELDAS = {
  frontal: { izquierdo: [12, 12, 32, 38], central: [44, 12, 32, 38], derecho: [76, 12, 32, 38] },
  posterior: { izquierdo: [12, 170, 32, 38], central: [44, 170, 32, 38], derecho: [76, 170, 32, 38] },
  lateral_izq: { inicial: [12, 52, 18, 38], medio: [12, 91, 18, 38], terminal: [12, 130, 18, 38] },
  lateral_der: { inicial: [90, 52, 18, 38], medio: [90, 91, 18, 38], terminal: [90, 130, 18, 38] },
  superior: { inicial: [34, 70, 52, 26], medio: [34, 97, 52, 26], terminal: [34, 124, 52, 26] },
};

/** Estado de cada celda: 'principal' > 'otro' > vacío. */
function estadoCeldas(danos) {
  const estado = {};
  const marcar = (zona, sector, valor) => {
    const k = `${zona}.${sector}`;
    if (estado[k] !== 'principal') estado[k] = valor;
  };
  for (const d of danos) {
    if (!CELDAS[d.zona] || d.origen === 'preexistente') continue;
    const valor = d.origen === 'principal' ? 'principal' : 'otro';
    const sectores = d.sector && CELDAS[d.zona][d.sector] ? [d.sector] : Object.keys(CELDAS[d.zona]);
    sectores.forEach((s) => marcar(d.zona, s, valor));
  }
  return estado;
}

export function diagramaVehiculo(danos) {
  const estado = estadoCeldas(danos);
  let celdas = '';
  for (const [zona, sectores] of Object.entries(CELDAS)) {
    for (const [sector, [x, y, w, h]] of Object.entries(sectores)) {
      const e = estado[`${zona}.${sector}`];
      celdas += `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="${COLOR[e || 'vacio']}" stroke="#9aa7b3" stroke-width="1"><title>${ZONAS[zona].nombre} · ${sector}</title></rect>`;
    }
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 -14 120 252" class="diagrama" role="img" aria-label="Zonas dañadas vistas desde arriba">
    <rect x="8" y="8" width="104" height="204" rx="22" fill="#fff" stroke="#4b5a68" stroke-width="2"/>
    ${celdas}
    <text x="60" y="-3" font-size="9" text-anchor="middle" fill="#4b5a68" font-weight="700">▲ FRENTE</text>
    <text x="60" y="226" font-size="9" text-anchor="middle" fill="#4b5a68" font-weight="700">COLA</text>
    <text x="60" y="113" font-size="7" text-anchor="middle" fill="#4b5a68">TECHO</text>
    <text x="21" y="236" font-size="8" text-anchor="middle" fill="#4b5a68">IZQ</text>
    <text x="99" y="236" font-size="8" text-anchor="middle" fill="#4b5a68">DER</text>
  </svg>`;
}

/** Líneas breves con la grilla A.R.A. del impacto principal. */
export function lineasResumen(danos, catalogo) {
  return resumenImpacto(danos, catalogo).map((r) => {
    const partes = [...r.sentidos, r.centricidad?.toLowerCase(), r.sectores.length ? `sector ${r.sectores.join(' y ')}` : null].filter(Boolean);
    return `${ZONAS[r.zona].nombre}: ${partes.join(', ')}`;
  });
}
