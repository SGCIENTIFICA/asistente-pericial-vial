import { PIEZAS_AUTO } from './piezas.js';

// Tipos de vehículo disponibles. 'disponible: false' se muestra como "próximamente".
export const VEHICULOS = {
  sedan: { nombre: 'Automóvil (sedán)', tipoActa: 'AUTOMÓVIL', icono: '🚗', modelo: 'modelos/sedan.glb', piezas: PIEZAS_AUTO, disponible: true },
  camioneta: { nombre: 'Camioneta (pick-up)', tipoActa: 'CAMIONETA', icono: '🛻', modelo: 'modelos/camioneta.glb', piezas: PIEZAS_AUTO, disponible: false },
  moto: { nombre: 'Motocicleta', tipoActa: 'MOTOCICLETA', icono: '🏍️', modelo: 'modelos/moto.glb', piezas: {}, disponible: false },
  bici: { nombre: 'Bicicleta', tipoActa: 'BICICLETA', icono: '🚲', modelo: 'modelos/bici.glb', piezas: {}, disponible: false },
};
