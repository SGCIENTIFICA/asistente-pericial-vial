// Catálogo de piezas seleccionables.
// La clave es el NOMBRE DE LA MALLA dentro del modelo .glb. Si en el futuro se
// reemplaza un modelo por uno hecho en Blender, basta con respetar estos nombres.
//
// zona: fila del Acta A.R.A. ("Ubicación y sentido del impacto")
//   frontal | posterior | lateral_izq | lateral_der | superior
// tipo: define qué daños se ofrecen (ver danos.js → DANOS_POR_TIPO)

const p = (nombre, zona, tipo) => ({ nombre, zona, tipo });

const lados = (base, nombreBase, zonaPorLado, tipo, sufijo = '') => ({
  [`${base}_izq`]: p(`${nombreBase} izquierd${sufijo || 'o'}`, zonaPorLado ? 'lateral_izq' : null, tipo),
  [`${base}_der`]: p(`${nombreBase} derech${sufijo || 'o'}`, zonaPorLado ? 'lateral_der' : null, tipo),
});

export const PIEZAS_AUTO = {
  // Frente
  paragolpes_del: p('Paragolpes delantero', 'frontal', 'plastico'),
  parrilla: p('Parrilla / rejilla frontal', 'frontal', 'plastico'),
  capot: p('Capot', 'frontal', 'chapa'),
  parabrisas: p('Parabrisas', 'frontal', 'vidrio_laminado'),
  optica_del_izq: p('Óptica delantera izquierda', 'frontal', 'optica'),
  optica_del_der: p('Óptica delantera derecha', 'frontal', 'optica'),

  // Cola
  paragolpes_tras: p('Paragolpes trasero', 'posterior', 'plastico'),
  panel_trasero: p('Panel trasero / portapatente', 'posterior', 'chapa'),
  tapa_baul: p('Tapa de baúl', 'posterior', 'chapa'),
  luneta: p('Luneta', 'posterior', 'vidrio_templado'),
  optica_tras_izq: p('Óptica trasera izquierda', 'posterior', 'optica'),
  optica_tras_der: p('Óptica trasera derecha', 'posterior', 'optica'),

  // Techo
  techo: p('Techo', 'superior', 'chapa'),

  // Laterales
  ...lados('guardabarros_del', 'Guardabarros delantero', true, 'chapa'),
  ...lados('puerta_del', 'Puerta delantera', true, 'chapa', 'a'),
  ...lados('puerta_tras', 'Puerta trasera', true, 'chapa', 'a'),
  ...lados('guardabarros_tras', 'Guardabarros trasero', true, 'chapa'),
  ...lados('zocalo', 'Zócalo', true, 'chapa'),
  ...lados('parante_a', 'Parante "A"', true, 'chapa'),
  ...lados('parante_b', 'Parante "B"', true, 'chapa'),
  ...lados('parante_c', 'Parante "C"', true, 'chapa'),
  ...lados('ventanilla_del', 'Ventanilla delantera', true, 'vidrio_templado', 'a'),
  ...lados('ventanilla_tras', 'Ventanilla trasera', true, 'vidrio_templado', 'a'),
  ...lados('espejo', 'Espejo retrovisor', true, 'espejo'),
  ...lados('rueda_del', 'Rueda delantera', true, 'rueda', 'a'),
  ...lados('rueda_tras', 'Rueda trasera', true, 'rueda', 'a'),
};

/** Hatchback 5 puertas: portón trasero en lugar de tapa de baúl y panel trasero. */
const { tapa_baul, panel_trasero, ...sinBaul } = PIEZAS_AUTO;
export const PIEZAS_HATCH5 = {
  ...sinBaul,
  porton_trasero: p('Portón trasero', 'posterior', 'chapa'),
};

/** Hatchback 3 puertas: una sola puerta por lado y ventanilla lateral trasera fija. */
const { puerta_tras_izq, puerta_tras_der, ...sinPuertasTras } = PIEZAS_HATCH5;
export const PIEZAS_HATCH3 = {
  ...sinPuertasTras,
  puerta_del_izq: p('Puerta izquierda', 'lateral_izq', 'chapa'),
  puerta_del_der: p('Puerta derecha', 'lateral_der', 'chapa'),
  ventanilla_del_izq: p('Ventanilla de puerta izquierda', 'lateral_izq', 'vidrio_templado'),
  ventanilla_del_der: p('Ventanilla de puerta derecha', 'lateral_der', 'vidrio_templado'),
  ventanilla_tras_izq: p('Ventanilla lateral trasera izquierda (fija)', 'lateral_izq', 'vidrio_templado'),
  ventanilla_tras_der: p('Ventanilla lateral trasera derecha (fija)', 'lateral_der', 'vidrio_templado'),
};

/** Busca la pieza recorriendo hacia arriba la jerarquía de la malla tocada. */
export function piezaDeObjeto(obj, catalogo) {
  let o = obj;
  while (o) {
    if (catalogo[o.name]) return o;
    o = o.parent;
  }
  return null;
}
