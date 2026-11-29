import {
  PIEZAS_AUTO, PIEZAS_HATCH5, PIEZAS_HATCH3, PIEZAS_CAMIONETA, PIEZAS_FURGON,
  PIEZAS_COLECTIVO, PIEZAS_CAMION, PIEZAS_MOTO, PIEZAS_MOTO110, PIEZAS_BICI,
} from './piezas.js';

// Tipos de vehículo. categoria: auto | pesado | moto | bici (define verificaciones y neumáticos).
const v = (nombre, tipoActa, icono, archivo, piezas, categoria) =>
  ({ nombre, tipoActa, icono, modelo: `modelos/${archivo}.glb`, piezas, categoria, disponible: true, dosRuedas: categoria === 'moto' || categoria === 'bici' });

export const VEHICULOS = {
  sedan: v('Automóvil sedán (4 puertas)', 'AUTOMÓVIL SEDÁN', '🚗', 'sedan', PIEZAS_AUTO, 'auto'),
  hatch5: v('Automóvil hatchback 5 puertas', 'AUTOMÓVIL HATCHBACK 5 PUERTAS', '🚗', 'hatch5', PIEZAS_HATCH5, 'auto'),
  hatch3: v('Automóvil hatchback 3 puertas', 'AUTOMÓVIL HATCHBACK 3 PUERTAS', '🚗', 'hatch3', PIEZAS_HATCH3, 'auto'),
  camioneta: v('Camioneta pick-up (doble cabina)', 'CAMIONETA PICK-UP DOBLE CABINA', '🛻', 'camioneta', PIEZAS_CAMIONETA, 'auto'),
  furgoneta: v('Furgoneta (tipo Kangoo / Partner / Qubo)', 'FURGONETA', '🚐', 'furgoneta', PIEZAS_FURGON, 'auto'),
  utilitario: v('Utilitario (tipo Trafic)', 'UTILITARIO TIPO FURGÓN', '🚐', 'utilitario', PIEZAS_FURGON, 'auto'),
  camion: v('Camión rígido (sin acoplado)', 'CAMIÓN', '🚚', 'camion', PIEZAS_CAMION, 'pesado'),
  colectivo: v('Colectivo / ómnibus', 'ÓMNIBUS (COLECTIVO)', '🚌', 'colectivo', PIEZAS_COLECTIVO, 'pesado'),
  moto: v('Motocicleta (calle)', 'MOTOCICLETA', '🏍️', 'moto', PIEZAS_MOTO, 'moto'),
  moto110: v('Motocicleta 110 cc (tipo Wave / Blitz)', 'MOTOCICLETA 110 CC (CUADRO BAJO)', '🛵', 'moto110', PIEZAS_MOTO110, 'moto'),
  bici: v('Bicicleta', 'BICICLETA', '🚲', 'bici', PIEZAS_BICI, 'bici'),
};

/**
 * Ítems de verificación (recordatorio). cats = categorías a las que aplica.
 * Bicicleta: requisitos del art. 40 bis de la Ley Nacional de Tránsito 24.449.
 */
export const VERIFICACIONES = [
  { id: 'frenos', nombre: 'Sistema de frenos', opciones: ['funciona', 'no funciona'], cats: ['auto', 'pesado', 'moto', 'bici'] },
  { id: 'direccion', nombre: 'Sistema de dirección', opciones: ['funciona', 'no funciona'], cats: ['auto', 'pesado', 'moto'] },
  { id: 'electricos', nombre: 'Sistemas eléctricos', opciones: ['funciona', 'no funciona'], cats: ['auto', 'pesado', 'moto'] },
  { id: 'sonoros', nombre: 'Elementos sonoros', opciones: ['funciona', 'no funciona'], cats: ['auto', 'pesado', 'moto'] },
  { id: 'cinturones', nombre: 'Cinturones de seguridad', opciones: ['funciona', 'no funciona'], cats: ['auto', 'pesado'] },
  { id: 'espejos', nombre: 'Espejos retrovisores', opciones: ['posee', 'no posee'], cats: ['auto', 'pesado', 'moto', 'bici'] },
  { id: 'tacografo', nombre: 'Tacógrafo', opciones: ['posee', 'no posee'], cats: ['pesado'] },
  { id: 'casco', nombre: 'Casco del conductor', opciones: ['posee', 'no posee'], cats: ['moto', 'bici'] },
  { id: 'luz_del', nombre: 'Luz y reflectivo delantero', opciones: ['posee', 'no posee'], cats: ['bici'] },
  { id: 'luz_tras', nombre: 'Luz roja y reflectivo trasero', opciones: ['posee', 'no posee'], cats: ['bici'] },
  { id: 'reflectivos', nombre: 'Reflectivos en pedales y ruedas', opciones: ['posee', 'no posee'], cats: ['bici'] },
  { id: 'timbre', nombre: 'Timbre o bocina', opciones: ['posee', 'no posee'], cats: ['bici'] },
];

export const NEUMATICOS = [
  { id: 'del_izq', nombre: 'Delantero izquierdo' },
  { id: 'tras_izq', nombre: 'Trasero izquierdo' },
  { id: 'del_der', nombre: 'Delantero derecho' },
  { id: 'tras_der', nombre: 'Trasero derecho' },
];
export const NEUMATICOS_MOTO = [
  { id: 'del', nombre: 'Delantero' },
  { id: 'tras', nombre: 'Trasero' },
];
export const ESTADOS_NEUMATICO = ['bueno', 'regular', 'malo'];
