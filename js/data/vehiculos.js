import { PIEZAS_AUTO, PIEZAS_HATCH5, PIEZAS_HATCH3 } from './piezas.js';

// Tipos de vehículo disponibles. 'disponible: false' se muestra como "próximamente".
export const VEHICULOS = {
  sedan: { nombre: 'Automóvil sedán (4 puertas)', tipoActa: 'AUTOMÓVIL SEDÁN', icono: '🚗', modelo: 'modelos/sedan.glb', piezas: PIEZAS_AUTO, disponible: true },
  hatch5: { nombre: 'Automóvil hatchback 5 puertas', tipoActa: 'AUTOMÓVIL HATCHBACK 5 PUERTAS', icono: '🚗', modelo: 'modelos/hatch5.glb', piezas: PIEZAS_HATCH5, disponible: true },
  hatch3: { nombre: 'Automóvil hatchback 3 puertas', tipoActa: 'AUTOMÓVIL HATCHBACK 3 PUERTAS', icono: '🚗', modelo: 'modelos/hatch3.glb', piezas: PIEZAS_HATCH3, disponible: true },
  camioneta: { nombre: 'Camioneta (pick-up)', tipoActa: 'CAMIONETA', icono: '🛻', modelo: 'modelos/camioneta.glb', piezas: PIEZAS_AUTO, disponible: false },
  moto: { nombre: 'Motocicleta', tipoActa: 'MOTOCICLETA', icono: '🏍️', modelo: 'modelos/moto.glb', piezas: {}, disponible: false },
  bici: { nombre: 'Bicicleta', tipoActa: 'BICICLETA', icono: '🚲', modelo: 'modelos/bici.glb', piezas: {}, disponible: false },
};

/** Ítems del Factor Vehicular del Acta A.R.A. (recordatorio de verificación). */
export const VERIFICACIONES = [
  { id: 'frenos', nombre: 'Sistema de frenos', opciones: ['funciona', 'no funciona'] },
  { id: 'direccion', nombre: 'Sistema de dirección', opciones: ['funciona', 'no funciona'] },
  { id: 'electricos', nombre: 'Sistemas eléctricos', opciones: ['funciona', 'no funciona'] },
  { id: 'sonoros', nombre: 'Elementos sonoros', opciones: ['funciona', 'no funciona'] },
  { id: 'cinturones', nombre: 'Cinturones de seguridad', opciones: ['funciona', 'no funciona'] },
  { id: 'espejos', nombre: 'Espejos retrovisores', opciones: ['posee', 'no posee'] },
];

export const NEUMATICOS = [
  { id: 'del_izq', nombre: 'Delantero izquierdo' },
  { id: 'tras_izq', nombre: 'Trasero izquierdo' },
  { id: 'del_der', nombre: 'Delantero derecho' },
  { id: 'tras_der', nombre: 'Trasero derecho' },
];
export const ESTADOS_NEUMATICO = ['bueno', 'regular', 'malo'];
