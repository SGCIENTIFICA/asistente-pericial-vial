// Diccionario de daños en vehículos (ayuda memoria).
// Las definiciones son de redacción propia, con terminología de accidentología vial.
// 'consejo' es una indicación práctica para el perito no especialista.
// 'ilustracion' apunta a img/danos/<id>.svg (se incorporan en una etapa posterior).

export const TIPOS_DANO = {
  hundimiento: {
    nombre: 'Hundimiento (deformación plástica)',
    texto: 'hundimiento con deformación plástica',
    definicion: 'Deformación permanente del material hacia el interior, con pérdida de su forma original, producida por una fuerza externa que superó el límite elástico de la pieza.',
    consejo: 'Indicar profundidad aproximada y el sentido hacia el que "empuja" la deformación: es el dato que define el sentido del impacto.',
  },
  plegamiento: {
    nombre: 'Plegamiento / arrugamiento',
    texto: 'plegamiento (arrugamiento) del material',
    definicion: 'Deformación en forma de pliegues sucesivos ("acordeón"), propia de impactos de mayor energía en zonas de absorción como capot, largueros o techo.',
    consejo: 'Los pliegues suelen ser perpendiculares a la dirección de la fuerza.',
  },
  desgarro: {
    nombre: 'Desgarro / rotura de chapa',
    texto: 'desgarro del material con bordes irregulares',
    definicion: 'Rotura del material con bordes irregulares, producida por tracción o corte cuando la deformación supera su resistencia.',
    consejo: 'Diferenciar de cortes rectos y prolijos, que suelen ser daños por remoción (herramientas de rescate).',
  },
  impronta: {
    nombre: 'Impronta',
    texto: 'impronta (deformación que reproduce la forma del objeto embestido)',
    definicion: 'Deformación que reproduce la forma del elemento contra el que se produjo el contacto (poste, paragolpes, rueda, óptica del otro vehículo, etc.). Permite vincular el daño con el objeto que lo produjo.',
    consejo: 'Medir ancho, alto y altura desde el suelo; fotografiar con testigo métrico para compararla con el otro interviniente.',
  },
  excoriacion: {
    nombre: 'Excoriación / raspadura',
    texto: 'excoriación (pérdida superficial de pintura por fricción)',
    definicion: 'Pérdida superficial de pintura y barniz producida por fricción, sin deformación significativa de la pieza.',
    consejo: 'Típica de roces y de deslizamiento sobre la calzada.',
  },
  surcos: {
    nombre: 'Estrías / surcos de rozamiento',
    texto: 'estrías de rozamiento',
    definicion: 'Marcas lineales y paralelas producidas por el desplazamiento de un objeto duro sobre la superficie. Su orientación indica la dirección relativa del movimiento entre ambas superficies.',
    consejo: 'Consignar la orientación (horizontal, oblicua) y hacia dónde se "afinan" o terminan las estrías.',
  },
  transferencia_pintura: {
    nombre: 'Transferencia de pintura',
    texto: 'transferencia de pintura de color ajeno al vehículo',
    definicion: 'Depósito de pintura de un color distinto al del vehículo, proveniente del otro interviniente u objeto. Es indicio de contacto directo.',
    consejo: 'Consignar el color transferido en "Observaciones" y evaluar el levantamiento de muestra.',
  },
  transferencia_material: {
    nombre: 'Transferencia de material',
    texto: 'transferencia de material (goma, plástico, textil u orgánico)',
    definicion: 'Depósito de material ajeno al vehículo: caucho de neumático, plástico, fibras textiles, restos orgánicos, etc.',
    consejo: 'En atropellos, buscar fibras textiles y filamentos pilosos en la zona de contacto.',
  },
  desplazamiento: {
    nombre: 'Desplazamiento / descalce',
    texto: 'desplazamiento de su posición de montaje (luces entre paneles alteradas)',
    definicion: 'Pieza corrida de su posición original, con luces (separaciones) entre paneles alteradas, aunque no presente rotura. Suele indicar deformación inducida por la estructura.',
    consejo: 'Comparar la luz entre paneles con la del lado opuesto, que no sufrió el impacto.',
  },
  fisura_plastico: {
    nombre: 'Fisura / rotura de plástico',
    texto: 'fisura y rotura del material plástico',
    definicion: 'Rotura lineal o fragmentación de piezas plásticas (paragolpes, parrillas, carcasas). Los fragmentos pueden hallarse en la escena.',
    consejo: 'Vincular con "Restos de plásticos" del Factor Ambiental si se hallan fragmentos en la calzada.',
  },
  cristal_laminado: {
    nombre: 'Fractura de cristal laminado ("tela de araña")',
    texto: 'fractura del cristal laminado en forma radial y concéntrica ("tela de araña")',
    definicion: 'Fractura del parabrisas con líneas radiales y concéntricas que permanecen adheridas a la lámina plástica intermedia. El foco del impacto se ubica en el centro de la "estrella".',
    consejo: 'Ubicar el foco del impacto y su altura: en atropellos suele corresponder al contacto de la cabeza o el hombro del peatón.',
  },
  cristal_templado: {
    nombre: 'Estallido de cristal templado',
    texto: 'estallido del cristal templado con fragmentación total',
    definicion: 'Fragmentación total del cristal en pequeños trozos de forma cúbica (ventanillas y luneta). Generalmente no queda cristal en el marco.',
    consejo: 'Vincular con "Restos de vidrios" en la calzada: su ubicación ayuda a estimar el punto de impacto.',
  },
  rotura_optica: {
    nombre: 'Rotura de óptica',
    texto: 'rotura del grupo óptico (lente y/o carcasa)',
    definicion: 'Fractura del lente o de la carcasa del grupo óptico.',
    consejo: 'Si interesa saber si las luces estaban encendidas al momento del hecho, preservar las lámparas para su incautación (embalaje en caja con polietileno con burbujas).',
  },
  faltante: {
    nombre: 'Faltante / desprendimiento de pieza',
    texto: 'faltante (desprendimiento total o parcial de la pieza)',
    definicion: 'Ausencia total o parcial de la pieza, desprendida por el impacto.',
    consejo: 'Buscar la pieza en la escena y vincularla con "Restos de autopartes".',
  },
  neumatico_dano: {
    nombre: 'Daño en neumático',
    texto: 'daño en el neumático (corte, reventón o destalonado)',
    definicion: 'Corte, reventón, desgarro de la banda de rodamiento o salida del talón de la cubierta respecto de la llanta.',
    consejo: 'Diferenciar un reventón previo (causa) de uno producido por el impacto (consecuencia). Medir con calibre la profundidad de los surcos si corresponde.',
  },
  llanta_deformada: {
    nombre: 'Deformación de llanta',
    texto: 'deformación de la llanta',
    definicion: 'Deformación o rotura del aro de la llanta, generalmente por impacto directo o por choque contra el cordón.',
    consejo: 'Vincular con "Ascenso al cordón" si hay improntas en el cordón.',
  },
  tren_desplazado: {
    nombre: 'Desplazamiento de rueda / tren rodante',
    texto: 'desplazamiento de la rueda de su posición normal (tren rodante afectado)',
    definicion: 'Rueda corrida de su posición normal (alineación alterada, eje o parrilla de suspensión deformados). Indica un impacto severo en la zona del tren rodante.',
    consejo: 'Puede trabar la dirección: verificar antes de la prueba de dirección.',
  },
  doblado: {
    nombre: 'Doblado / torcedura',
    texto: 'doblado (torcedura) de la pieza',
    definicion: 'Deformación permanente de piezas tubulares o alargadas (manubrio, horquilla, manijas, posapiés, cuadro), que quedan curvadas o fuera de su eje.',
    consejo: 'Indicar hacia dónde quedó doblada la pieza: señala el sentido de la fuerza (en motos, suele indicar el lado de la caída).',
  },
  fractura: {
    nombre: 'Fractura / rotura de pieza',
    texto: 'fractura de la pieza',
    definicion: 'Rotura de piezas metálicas o rígidas (manijas, soportes, tapas de motor, posapiés). Puede presentar bordes irregulares o desprendimiento de fragmentos.',
    consejo: 'Diferenciar una fractura reciente (superficie limpia y brillante) de una antigua (oxidada o sucia).',
  },
  desgarro_tapizado: {
    nombre: 'Desgarro de tapizado',
    texto: 'desgarro del tapizado',
    definicion: 'Rotura o corte de la cubierta del asiento, generalmente por roce contra la calzada o por la acción de un objeto.',
    consejo: 'Vincular con "Arrastre textil" o "Arrastres" si la moto se deslizó.',
  },
};

/** Qué daños se ofrecen según el tipo de pieza. */
export const DANOS_POR_TIPO = {
  chapa: ['hundimiento', 'plegamiento', 'desgarro', 'impronta', 'excoriacion', 'surcos', 'transferencia_pintura', 'transferencia_material', 'desplazamiento', 'faltante'],
  plastico: ['hundimiento', 'fisura_plastico', 'impronta', 'excoriacion', 'surcos', 'transferencia_pintura', 'transferencia_material', 'desplazamiento', 'faltante'],
  vidrio_laminado: ['cristal_laminado', 'transferencia_material', 'faltante'],
  vidrio_templado: ['cristal_templado', 'faltante'],
  optica: ['rotura_optica', 'desplazamiento', 'faltante'],
  espejo: ['desplazamiento', 'fisura_plastico', 'excoriacion', 'transferencia_pintura', 'faltante'],
  rueda: ['neumatico_dano', 'llanta_deformada', 'tren_desplazado', 'excoriacion', 'transferencia_material'],
  mecanico: ['doblado', 'fractura', 'excoriacion', 'surcos', 'transferencia_pintura', 'transferencia_material', 'desplazamiento', 'faltante'],
  tapizado: ['desgarro_tapizado', 'excoriacion', 'transferencia_material'],
};

/**
 * Origen del daño (Instructivo de Actuación, Anexo III: "impacto principal",
 * daños "secundarios, inducidos, por remoción y por acarreo").
 */
export const ORIGENES = {
  principal: {
    nombre: 'Impacto principal',
    titulo: 'DAÑOS DEL IMPACTO PRINCIPAL',
    definicion: 'Producidos por el primer contacto directo entre los intervinientes.',
  },
  secundario: {
    nombre: 'Secundario',
    titulo: 'DAÑOS SECUNDARIOS',
    definicion: 'Producidos por contactos posteriores al primero: segundo impacto, choque contra objetos fijos, vuelco, deslizamiento.',
  },
  inducido: {
    nombre: 'Inducido',
    titulo: 'DAÑOS INDUCIDOS',
    definicion: 'Deformaciones en zonas sin contacto directo, transmitidas por la estructura del vehículo (ej.: techo ondulado o puertas descalzadas por un impacto frontal).',
  },
  remocion: {
    nombre: 'Por remoción',
    titulo: 'DAÑOS POR REMOCIÓN',
    definicion: 'Producidos al retirar a los ocupantes o al mover el vehículo (cortes de herramientas de rescate, palancas).',
  },
  acarreo: {
    nombre: 'Por acarreo',
    titulo: 'DAÑOS POR ACARREO',
    definicion: 'Producidos durante el traslado del vehículo (grúa, arrastre, carga).',
  },
  preexistente: {
    nombre: 'Preexistente',
    titulo: 'DAÑOS PREEXISTENTES (NO VINCULADOS AL HECHO)',
    definicion: 'Daños anteriores al hecho: presentan óxido, suciedad acumulada o reparaciones previas.',
  },
};

export const MAGNITUDES = { leve: 'leve', moderada: 'moderada', grave: 'grave' };

/** Sentidos de la deformación (columnas del Acta A.R.A. + vertical para techo). */
export const SENTIDOS = {
  adelante_atras: 'de adelante hacia atrás',
  atras_adelante: 'de atrás hacia adelante',
  izq_der: 'de izquierda a derecha',
  der_izq: 'de derecha a izquierda',
  arriba_abajo: 'de arriba hacia abajo',
};

export const OPUESTOS = {
  adelante_atras: 'atras_adelante', atras_adelante: 'adelante_atras',
  izq_der: 'der_izq', der_izq: 'izq_der',
};

/**
 * Guía orientativa de magnitud de la deformación.
 * El Instructivo no fija umbrales: este criterio es de redacción propia y se apoya
 * en lo que el Anexo III pide medir ("describir en las tres dimensiones" y
 * "tomar medidas de las deformaciones"), para que sea reproducible entre peritos.
 */
export const GUIA_MAGNITUD = {
  fundamento: 'El Instructivo de Actuación no define niveles de magnitud. El Anexo III pide describir la deformación "en las tres dimensiones" y "tomar medidas de las deformaciones", por eso este criterio usa datos medibles (profundidad del hundimiento) y el compromiso de la estructura. Los valores son ORIENTATIVOS: prevalece el criterio del perito.',
  niveles: {
    leve: {
      titulo: 'Leve',
      criterio: 'Deformación superficial (hasta ~3 cm). La pieza conserva su forma general y puede repararse. No afecta piezas vecinas ni luces entre paneles.',
      ejemplos: 'Abolladura chica en puerta; raspón con leve hundimiento en paragolpes.',
    },
    moderada: {
      titulo: 'Moderada',
      criterio: 'La pieza pierde su forma (~3 a 10 cm) o se rompe, y afecta piezas vecinas (luces entre paneles alteradas). No compromete la estructura ni el habitáculo.',
      ejemplos: 'Paragolpes hundido con óptica rota; puerta hundida que cierra con dificultad.',
    },
    grave: {
      titulo: 'Grave',
      criterio: 'Hundimiento de más de ~10 cm o compromiso de la estructura: largueros, parantes, piso, techo, habitáculo o tren rodante. Pieza inutilizada.',
      ejemplos: 'Frente "acordeonado" hasta el parabrisas; parante B hundido hacia el habitáculo; rueda desplazada.',
    },
  },
};

/** Ayuda para decidir el origen del daño (qué indicios mirar). */
export const GUIA_ORIGEN = {
  intro: 'En la mayoría de los hechos el daño a describir es el del IMPACTO PRINCIPAL. Los demás orígenes sirven para separar lo que no corresponde al primer contacto.',
  claves: [
    ['principal', 'Zona de PRIMER CONTACTO. Suele tener la deformación más profunda, transferencia de pintura o material del otro interviniente, impronta y restos del otro vehículo. Por lo general coincide con la zona donde hay restos de vidrios y plásticos en la calzada.'],
    ['secundario', 'Contacto POSTERIOR al primero: segundo choque, golpe contra un poste, cordón o árbol, vuelco o deslizamiento. Tiene sus propias marcas de contacto, en otra zona.'],
    ['inducido', 'Deformación SIN contacto directo, transmitida por la estructura: techo ondulado, puertas que no cierran o están descalzadas, parabrisas fisurado por torsión. No hay transferencia de pintura.'],
    ['remocion', 'Producido por bomberos, rescate o personal al mover el vehículo: cortes RECTOS y prolijos en parantes o techo, marcas de palanca o de herramientas.'],
    ['acarreo', 'Producido por la grúa o el traslado: raspones en bajos y paragolpes, marcas de cadenas o eslingas, daños en puntos de enganche.'],
    ['preexistente', 'Daño ANTERIOR al hecho: óxido, suciedad o polvo dentro de la deformación, pintura vieja, masilla o reparaciones previas.'],
  ],
};

/** Ayuda para decidir el sentido de la deformación. */
export const GUIA_SENTIDO = {
  intro: 'El sentido indica HACIA DÓNDE fue empujado el material, tomando como referencia la posición del conductor. Mirá hacia dónde quedó hundida la chapa o corridas las piezas: esa es la dirección en la que actuó la fuerza.',
  casos: [
    ['adelante_atras', 'Frente hundido hacia el motor o el habitáculo. Típico de la unidad que embiste o de un choque contra un objeto fijo.'],
    ['atras_adelante', 'Cola hundida hacia adelante. Típico de la unidad alcanzada desde atrás.'],
    ['izq_der', 'Lateral izquierdo hundido hacia adentro. Típico de la unidad embestida por su izquierda.'],
    ['der_izq', 'Lateral derecho hundido hacia adentro. Típico de la unidad embestida por su derecha.'],
    ['oblicuo', 'Si la deformación va en diagonal (por ejemplo un ángulo delantero hundido hacia atrás y hacia adentro), marcá los DOS sentidos.'],
    ['arriba_abajo', 'Techo o parantes aplastados hacia abajo: vuelco o caída de un objeto.'],
  ],
};
