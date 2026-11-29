// Catálogo de piezas seleccionables.
// La clave es el NOMBRE DE LA MALLA dentro del modelo .glb. Si en el futuro se
// reemplaza un modelo por uno hecho en Blender, basta con respetar estos nombres.
//
// zona: fila del Acta A.R.A. ("Ubicación y sentido del impacto")
//   frontal | posterior | lateral_izq | lateral_der | superior
//   auto = se deduce de la cara tocada (piezas centrales de la moto: tanque, motor…)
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

/** Camioneta pick-up doble cabina. */
const { tapa_baul: _t, panel_trasero: _p, guardabarros_tras_izq: _gi, guardabarros_tras_der: _gd, ...sinBaulCam } = PIEZAS_AUTO;
export const PIEZAS_CAMIONETA = {
  ...sinBaulCam,
  luneta: p('Luneta (cabina)', 'posterior', 'vidrio_templado'),
  paragolpes_tras: p('Paragolpes trasero (estribo)', 'posterior', 'chapa'),
  porton_caja: p('Portón de caja (compuerta trasera)', 'posterior', 'chapa'),
  zocalo_izq: p('Estribo / zócalo izquierdo', 'lateral_izq', 'chapa'),
  zocalo_der: p('Estribo / zócalo derecho', 'lateral_der', 'chapa'),
  caja_lateral_izq: p('Lateral izquierdo de caja de carga', 'lateral_izq', 'chapa'),
  caja_lateral_der: p('Lateral derecho de caja de carga', 'lateral_der', 'chapa'),
};

/** Motocicleta. */
export const PIEZAS_MOTO = {
  optica_del: p('Óptica delantera (faro)', 'frontal', 'optica'),
  guardabarros_del: p('Guardabarros delantero', 'auto', 'plastico'),
  horquilla: p('Horquilla / suspensión delantera', 'auto', 'mecanico'),
  rueda_del: p('Rueda delantera (neumático y llanta)', 'auto', 'rueda'),
  manubrio: p('Manubrio', 'auto', 'mecanico'),
  manija_izq: p('Manija de embrague (izquierda)', 'lateral_izq', 'mecanico'),
  manija_der: p('Manija de freno (derecha)', 'lateral_der', 'mecanico'),
  espejo_izq: p('Espejo retrovisor izquierdo', 'lateral_izq', 'espejo'),
  espejo_der: p('Espejo retrovisor derecho', 'lateral_der', 'espejo'),
  tablero: p('Tablero / instrumental', 'auto', 'plastico'),
  tanque: p('Tanque de combustible', 'auto', 'chapa'),
  asiento: p('Asiento', 'auto', 'tapizado'),
  cacha_izq: p('Cacha lateral izquierda', 'lateral_izq', 'plastico'),
  cacha_der: p('Cacha lateral derecha', 'lateral_der', 'plastico'),
  cuadro: p('Cuadro / chasis', 'auto', 'mecanico'),
  motor: p('Motor (block y tapas)', 'auto', 'mecanico'),
  escape: p('Caño de escape', 'lateral_der', 'mecanico'),
  posapie_izq: p('Posapié izquierdo', 'lateral_izq', 'mecanico'),
  posapie_der: p('Posapié derecho', 'lateral_der', 'mecanico'),
  basculante: p('Basculante / suspensión trasera', 'auto', 'mecanico'),
  colin: p('Colín / cola', 'auto', 'plastico'),
  guardabarros_tras: p('Guardabarros trasero', 'auto', 'plastico'),
  optica_tras: p('Óptica trasera', 'posterior', 'optica'),
  rueda_tras: p('Rueda trasera (neumático y llanta)', 'auto', 'rueda'),
};

/** Moto 110 cc tipo "cub": sin tanque entre las piernas, con escudo y carenado. */
const { tanque: _tq, tablero: _tb, colin: _cl, ...baseMoto110 } = PIEZAS_MOTO;
export const PIEZAS_MOTO110 = {
  ...baseMoto110,
  carenado_del: p('Carenado delantero (cubre manubrio)', 'auto', 'plastico'),
  escudo: p('Escudo frontal (cubre piernas)', 'auto', 'plastico'),
  cubierta_central: p('Cubierta central del cuadro', 'auto', 'plastico'),
  parrilla_tras: p('Parrilla portaequipaje', 'auto', 'mecanico'),
};

/** Furgoneta (Kangoo / Partner / Qubo) y utilitario (Trafic): misma división de piezas. */
const lado2 = (base, nombreBase, tipo, sufijo = 'o') => ({
  [`${base}_izq`]: p(`${nombreBase} izquierd${sufijo}`, 'lateral_izq', tipo),
  [`${base}_der`]: p(`${nombreBase} derech${sufijo}`, 'lateral_der', tipo),
});
export const PIEZAS_FURGON = {
  paragolpes_del: p('Paragolpes delantero', 'frontal', 'plastico'),
  parrilla: p('Parrilla / rejilla frontal', 'frontal', 'plastico'),
  capot: p('Capot', 'frontal', 'chapa'),
  parabrisas: p('Parabrisas', 'frontal', 'vidrio_laminado'),
  optica_del_izq: p('Óptica delantera izquierda', 'frontal', 'optica'),
  optica_del_der: p('Óptica delantera derecha', 'frontal', 'optica'),
  techo: p('Techo', 'superior', 'chapa'),
  ...lado2('guardabarros_del', 'Guardabarros delantero', 'chapa'),
  ...lado2('puerta_del', 'Puerta delantera', 'chapa', 'a'),
  ...lado2('parante_a', 'Parante "A"', 'chapa'),
  ...lado2('parante_b', 'Parante "B"', 'chapa'),
  ...lado2('ventanilla_del', 'Ventanilla delantera', 'vidrio_templado', 'a'),
  ...lado2('espejo', 'Espejo retrovisor', 'espejo'),
  ...lado2('lateral_trasero', 'Lateral de carga', 'chapa'),
  puerta_corrediza: p('Puerta lateral corrediza derecha', 'lateral_der', 'chapa'),
  parante_b_carga: p('Panel lateral derecho (entre puertas)', 'lateral_der', 'chapa'),
  puerta_trasera_izq: p('Puerta trasera izquierda (hoja)', 'posterior', 'chapa'),
  puerta_trasera_der: p('Puerta trasera derecha (hoja)', 'posterior', 'chapa'),
  optica_tras_izq: p('Óptica trasera izquierda', 'posterior', 'optica'),
  optica_tras_der: p('Óptica trasera derecha', 'posterior', 'optica'),
  paragolpes_tras: p('Paragolpes trasero', 'posterior', 'plastico'),
  ...lado2('rueda_del', 'Rueda delantera', 'rueda', 'a'),
  ...lado2('rueda_tras', 'Rueda trasera', 'rueda', 'a'),
};

/** Colectivo / ómnibus urbano (puertas del lado derecho). */
export const PIEZAS_COLECTIVO = {
  paragolpes_del: p('Paragolpes delantero', 'frontal', 'plastico'),
  frente: p('Frente (panel frontal)', 'frontal', 'chapa'),
  parabrisas: p('Parabrisas', 'frontal', 'vidrio_laminado'),
  optica_del_izq: p('Óptica delantera izquierda', 'frontal', 'optica'),
  optica_del_der: p('Óptica delantera derecha', 'frontal', 'optica'),
  ...lado2('espejo', 'Espejo retrovisor', 'espejo'),
  techo: p('Techo', 'superior', 'chapa'),
  lateral_izq: p('Lateral izquierdo (carrocería)', 'lateral_izq', 'chapa'),
  lateral_der: p('Lateral derecho (carrocería)', 'lateral_der', 'chapa'),
  ventanillas_izq: p('Ventanillas laterales izquierdas', 'lateral_izq', 'vidrio_templado'),
  ventanillas_der: p('Ventanillas laterales derechas', 'lateral_der', 'vidrio_templado'),
  puerta_delantera: p('Puerta delantera (ascenso)', 'lateral_der', 'vidrio_templado'),
  puerta_central: p('Puerta central (descenso)', 'lateral_der', 'vidrio_templado'),
  panel_trasero: p('Panel trasero', 'posterior', 'chapa'),
  luneta: p('Luneta', 'posterior', 'vidrio_templado'),
  optica_tras_izq: p('Óptica trasera izquierda', 'posterior', 'optica'),
  optica_tras_der: p('Óptica trasera derecha', 'posterior', 'optica'),
  paragolpes_tras: p('Paragolpes trasero', 'posterior', 'plastico'),
  ...lado2('rueda_del', 'Rueda delantera', 'rueda', 'a'),
  rueda_tras_izq: p('Rueda trasera izquierda (dual)', 'lateral_izq', 'rueda'),
  rueda_tras_der: p('Rueda trasera derecha (dual)', 'lateral_der', 'rueda'),
};

/** Camión rígido con caja carrozada (sin acoplado). */
export const PIEZAS_CAMION = {
  paragolpes_del: p('Paragolpes delantero', 'frontal', 'chapa'),
  frente: p('Frente de cabina', 'frontal', 'chapa'),
  parrilla: p('Parrilla', 'frontal', 'plastico'),
  optica_del_izq: p('Óptica delantera izquierda', 'frontal', 'optica'),
  optica_del_der: p('Óptica delantera derecha', 'frontal', 'optica'),
  parabrisas: p('Parabrisas', 'frontal', 'vidrio_laminado'),
  techo_cabina: p('Techo de cabina', 'superior', 'chapa'),
  ...lado2('lateral_cabina', 'Lateral de cabina', 'chapa'),
  ...lado2('puerta', 'Puerta de cabina', 'chapa', 'a'),
  ...lado2('ventanilla', 'Ventanilla de puerta', 'vidrio_templado', 'a'),
  ...lado2('estribo', 'Estribo', 'chapa'),
  ...lado2('espejo', 'Espejo retrovisor', 'espejo'),
  chasis: p('Chasis (largueros)', 'auto', 'mecanico'),
  tanque_combustible: p('Tanque de combustible', 'lateral_izq', 'chapa'),
  defensa_lateral_izq: p('Defensa lateral izquierda', 'lateral_izq', 'mecanico'),
  defensa_lateral_der: p('Defensa lateral derecha', 'lateral_der', 'mecanico'),
  caja_lateral_izq: p('Lateral izquierdo de caja', 'lateral_izq', 'chapa'),
  caja_lateral_der: p('Lateral derecho de caja', 'lateral_der', 'chapa'),
  techo_caja: p('Techo de caja', 'superior', 'chapa'),
  frente_caja: p('Frente de caja (sobre cabina)', 'frontal', 'chapa'),
  puerta_caja_izq: p('Puerta de caja izquierda (hoja)', 'posterior', 'chapa'),
  puerta_caja_der: p('Puerta de caja derecha (hoja)', 'posterior', 'chapa'),
  paragolpes_tras: p('Paragolpes trasero (barra antiempotramiento)', 'posterior', 'mecanico'),
  optica_tras_izq: p('Óptica trasera izquierda', 'posterior', 'optica'),
  optica_tras_der: p('Óptica trasera derecha', 'posterior', 'optica'),
  ...lado2('rueda_del', 'Rueda delantera', 'rueda', 'a'),
  rueda_tras_izq: p('Rueda trasera izquierda (dual)', 'lateral_izq', 'rueda'),
  rueda_tras_der: p('Rueda trasera derecha (dual)', 'lateral_der', 'rueda'),
};

/** Bicicleta. */
export const PIEZAS_BICI = {
  cuadro: p('Cuadro', 'auto', 'mecanico'),
  horquilla: p('Horquilla', 'auto', 'mecanico'),
  manubrio: p('Manubrio', 'auto', 'mecanico'),
  manija_izq: p('Manija de freno izquierda', 'lateral_izq', 'mecanico'),
  manija_der: p('Manija de freno derecha', 'lateral_der', 'mecanico'),
  asiento: p('Asiento y caño de asiento', 'auto', 'tapizado'),
  rueda_del: p('Rueda delantera', 'auto', 'rueda'),
  rueda_tras: p('Rueda trasera', 'auto', 'rueda'),
  transmision: p('Transmisión (plato, cadena y piñón)', 'lateral_der', 'mecanico'),
  pedal_izq: p('Pedal y palanca izquierda', 'lateral_izq', 'mecanico'),
  pedal_der: p('Pedal y palanca derecha', 'lateral_der', 'mecanico'),
  luz_del: p('Luz delantera / reflectivo', 'frontal', 'optica'),
  luz_tras: p('Luz trasera / reflectivo rojo', 'posterior', 'optica'),
};

/**
 * Zona A.R.A. a partir de la normal (dirección) de la cara tocada, para piezas 'auto'.
 * +Z frente, +X izquierda, +Y arriba.
 */
export function zonaDesdeNormal(n) {
  if (!n) return 'lateral_izq';
  const ax = Math.abs(n.x), ay = Math.abs(n.y), az = Math.abs(n.z);
  if (n.y > 0.85) return 'superior';
  if (az > ax && az >= ay) return n.z > 0 ? 'frontal' : 'posterior';
  if (ax >= ay) return n.x > 0 ? 'lateral_izq' : 'lateral_der';
  return n.z >= 0 ? 'frontal' : 'posterior';
}

/** Busca la pieza recorriendo hacia arriba la jerarquía de la malla tocada. */
export function piezaDeObjeto(obj, catalogo) {
  let o = obj;
  while (o) {
    if (catalogo[o.name]) return o;
    o = o.parent;
  }
  return null;
}
