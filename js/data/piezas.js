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

/** Busca la pieza recorriendo hacia arriba la jerarquía de la malla tocada. */
export function piezaDeObjeto(obj, catalogo) {
  let o = obj;
  while (o) {
    if (catalogo[o.name]) return o;
    o = o.parent;
  }
  return null;
}
