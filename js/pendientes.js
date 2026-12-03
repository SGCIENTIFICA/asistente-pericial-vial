// Control antes de exportar: recordatorios de lo que falta o conviene verificar.
// Se muestra en la pestaña Acta y se agrega al final del archivo exportado.

import { VEHICULOS, VERIFICACIONES, NEUMATICOS, NEUMATICOS_MOTO } from './data/vehiculos.js';
import { analizarHecho } from './reglas.js';
import { lugarSinDatos } from './data/lugar.js';

/**
 * Devuelve una lista de { nivel: 'falta' | 'revisar', texto }.
 * 'falta' = dato importante sin cargar; 'revisar' = recordatorio pericial.
 */
export function pendientes(hecho) {
  const out = [];
  const falta = (texto) => out.push({ nivel: 'falta', texto });
  const revisar = (texto) => out.push({ nivel: 'revisar', texto });

  if (!hecho.numeroActa) falta('Sin N° de Acta A.R.A. (📁 Hechos).');

  // Lugar del hecho (hoja de datos generales)
  const l = hecho.lugar;
  if (lugarSinDatos(l)) {
    revisar('Lugar del hecho: sin datos (📍 Lugar): vía, clima, iluminación, preservación y calzada.');
  } else {
    const sin = [
      !l.via && 'tipo de vía', !l.altura?.trim() && !l.interseccion?.trim() && 'altura o intersección', !l.clima?.length && 'clima',
      !l.iluminacion && 'iluminación', !l.preservacion && 'preservación', !l.estadoCalzada && 'estado de la calzada',
      !l.tipoCalzada && 'tipo de calzada', !l.condicion && 'calzada seca / húmeda / mojada', !l.reductor && 'reductor de velocidad',
      !l.semaforos && 'semáforos', !l.senalizacion && 'señalización',
    ].filter(Boolean);
    if (sin.length) revisar(`Lugar del hecho: sin dato de ${sin.join(', ')}.`);
    if (l.condicion === 'agua') revisar('Lugar del hecho: acumulación de agua — evaluar hidroplaneo (aquaplaning) y el estado de los neumáticos.');
  }

  for (const v of hecho.vehiculos) {
    const def = VEHICULOS[v.tipo];
    const area = `Área ${v.area}`;
    const principales = v.danos.filter((d) => d.origen === 'principal');

    if (!v.danos.length) { falta(`${area}: no tiene daños registrados.`); continue; }
    if (!principales.length) falta(`${area}: ningún daño marcado como "Impacto principal" (la grilla de ubicación y sentido queda vacía).`);
    if (!v.datos.patente && def.categoria !== 'bici') falta(`${area}: sin patente.`);
    if (principales.some((d) => d.altura === '' || d.altura == null)) revisar(`${area}: hay daños del impacto principal sin altura desde el piso (sirve para el cotejo).`);
    if (v.danos.some((d) => !d.magnitud && d.origen !== 'preexistente')) revisar(`${area}: hay daños sin magnitud (leve / moderada / grave).`);
    if (principales.some((d) => !d.sentidos?.length)) revisar(`${area}: hay daños del impacto principal sin sentido de la deformación.`);

    if (def.categoria !== 'bici' && (!v.datos.vtv || !v.datos.rto)) revisar(`${area}: VTV / RTO sin dato.`);
    const verifs = VERIFICACIONES.filter((x) => x.cats.includes(def.categoria));
    const sinVerif = verifs.filter((x) => !v.verif?.[x.id]);
    if (sinVerif.length) revisar(`${area}: sin verificar: ${sinVerif.map((x) => x.nombre.toLowerCase()).join(', ')}.`);
    const neum = def.dosRuedas ? NEUMATICOS_MOTO : NEUMATICOS;
    if (neum.some((x) => !v.neumaticos?.[x.id])) revisar(`${area}: estado de neumáticos incompleto.`);

    // Recordatorios específicos (Instructivo de Actuación)
    if (def.categoria === 'pesado') revisar(`${area}: vehículo pesado — verificar TACÓGRAFO e incautar disco diagrama o ticket (llave de apertura de tacógrafo).`);
    if (v.danos.some((d) => d.tipos.includes('rotura_optica'))) revisar(`${area}: ópticas rotas — evaluar incautación de lámparas (embalar en caja con polietileno con burbujas).`);
    if (v.danos.some((d) => d.tipos.includes('transferencia_pintura'))) revisar(`${area}: transferencia de pintura — consignar el color y evaluar levantar muestra.`);
    if (v.danos.some((d) => d.tipos.includes('cristal_laminado') && d.origen === 'principal')) revisar(`${area}: parabrisas con impacto principal — ¿atropello? Buscar filamentos pilosos y fibras textiles.`);
  }

  if (!hecho.vehiculos.some((v) => Object.keys(v.evidencias || {}).length)) {
    revisar('Factor Ambiental: no se marcó ninguna evidencia. Revisar huellas de frenado, arrastres, restos de vidrios y de autopartes.');
  }
  if (hecho.vehiculos.length > 1) {
    const { tipos } = analizarHecho(hecho.vehiculos.map((v) => ({ area: v.area, danos: v.danos, catalogo: VEHICULOS[v.tipo].piezas })));
    if (!tipos.length) revisar('No se pudo sugerir el tipo de colisión: falta el impacto principal de algún vehículo.');
  }
  return out;
}

export function textoPendientes(lista) {
  if (!lista.length) return 'Sin pendientes.';
  return lista.map((p) => `${p.nivel === 'falta' ? '[FALTA]' : '[REVISAR]'} ${p.texto}`).join('\n');
}
