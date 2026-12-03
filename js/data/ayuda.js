// Textos de bienvenida, preguntas frecuentes y novedades de SGVial.

export const VERSION_APP = '1.3.0';
export const URL_APP = 'https://prismaseguridarg-beep.github.io/asistente-pericial-vial/';

/** Pantallas de bienvenida: qué hace cada parte de la app, a grandes rasgos. */
export const BIENVENIDA = [
  {
    icono: '🛡️',
    titulo: 'Bienvenido a SGVial',
    texto: 'Sistema Guía Vial: una ayuda memoria para describir los daños de los vehículos en un hecho de tránsito, con la terminología y la sectorización del Acta A.R.A. (Instructivo de Actuación — Accidentología Vial).',
    nota: 'Es una herramienta de apoyo: no reemplaza el criterio del perito.',
  },
  {
    icono: '📍',
    titulo: 'Lugar del hecho',
    texto: 'Cada hecho empieza por el LUGAR (hoja de datos generales del acta): tipo de vía, altura o intersección, ubicación por GPS, clima, iluminación, preservación y la calzada —tipo, estado y si está seca, húmeda o mojada— con dibujos para elegir. Lo encontrás siempre en el botón 📍 Lugar.',
  },
  {
    icono: '🚗',
    titulo: '1 · Áreas y vehículo',
    texto: 'Cada vehículo es un ÁREA (A, B, C…), como en el acta. El hecho empieza con el Área A; con "＋ Vehículo" sumás otra. En "1 · Vehículo" elegís el tipo (auto, camioneta, moto, camión, colectivo, bici…) y cargás marca, patente, VTV y los recordatorios del Factor Vehicular.',
  },
  {
    icono: '👆',
    titulo: '2 · Daños',
    texto: 'Tocá la pieza dañada en el modelo 3D: la app calcula sola la zona y el sector del A.R.A. (concéntrico / excéntrico, inicial / medio / terminal). Podés tocar varias piezas: cada una abre su solapa para elegir el tipo de daño, la magnitud y sacar la foto 📷. Las guías ⓘ muestran ilustraciones de cada daño y del sentido de la deformación.',
  },
  {
    icono: '🔍',
    titulo: '3 · Evidencias',
    texto: 'Opcional: el Factor Ambiental del área con las 24 evidencias del acta (huella de frenado, arrastre metálico, restos de vidrios…), cada una con su ilustración y la definición del Instructivo.',
  },
  {
    icono: '📋',
    titulo: 'Cierre del hecho',
    texto: 'Revisa lo que falta, compara los vehículos (zonas, alturas y tipo de colisión compatible), arma el texto para transcribir al acta y lo exporta: copiar, compartir por WhatsApp, archivo .txt, PDF y fotos.',
  },
  {
    icono: '🔒',
    titulo: 'Privado y sin señal',
    texto: 'Funciona sin internet una vez instalada. Todo lo que cargás (datos, daños y fotos) queda SOLO en este teléfono: no se envía a ningún servidor. Se guarda solo, en cada cambio.',
    nota: 'Para instalarla: menú del navegador → "Instalar app" o "Agregar a pantalla de inicio".',
  },
];

/** Preguntas frecuentes. */
export const FAQ = [
  ['¿Qué hoja del Acta A.R.A. estoy completando?', 'La hoja "Individualización de los vehículos intervinientes, ocupantes e indicios relacionados" (una por área): el Factor Vehicular —con la grilla "Ubicación y sentido del impacto" y las observaciones de daños— y el Factor Ambiental. Al final, "Consideraciones accidentológicas" con el tipo de colisión.'],
  ['¿Qué cargo en "📍 Lugar"?', 'Los datos de "Del lugar del hecho" del acta: vía (calle, avenida, autopista, ruta u otros), altura o km, intersección, geolocalización (botón GPS), clima, iluminación, preservación, estado y tipo de calzada, reductor de velocidad, semáforos y señalización. Si la calzada está seca, húmeda o con agua y sus particularidades (baches, obras…) van a "Observaciones", como pide el Instructivo.'],
  ['¿Cómo sé qué sector marcar?', 'No hace falta: lo calcula la app según el punto que tocás. En el frente y la cola divide el ancho en tercios (excéntrico izquierdo · concéntrico · excéntrico derecho); en los laterales y el techo, el largo en tercios (sector inicial · medio · terminal). Si no coincide con lo que ves, lo corregís en la solapa de la pieza.'],
  ['¿Cómo determino el sentido de la deformación?', 'Mirá hacia dónde quedó empujado el material, tomando como referencia la posición del conductor. La app lo sugiere según la zona y tenés la guía ilustrada "¿Cómo lo determino?". Si la deformación es diagonal, marcá dos sentidos.'],
  ['¿Qué origen le pongo al daño?', 'Casi siempre "Impacto principal" (el primer contacto). "Otros orígenes" sirve para separar lo que no corresponde: secundario, inducido, por remoción (rescate), por acarreo (grúa) o preexistente (óxido, suciedad). La guía "¿Cómo lo determino?" explica qué indicios mirar.'],
  ['¿Cómo elijo la magnitud?', 'Con la guía "¿Cómo la elijo?": leve (hasta ~3 cm, la pieza conserva su forma), moderada (~3 a 10 cm, afecta piezas vecinas) y grave (más de 10 cm o compromete la estructura). Es un criterio orientativo: el Instructivo no fija umbrales.'],
  ['¿Qué pongo en "Tipo de colisión"?', 'Por defecto: "a determinar (art. 247 del C.P.P.)". Los daños solos permiten decir con qué tipo de colisión son COMPATIBLES (embestida, alcance, topetazo, raspado), no determinarlo. En el Cierre podés agregar esa compatibilidad o no incluir nada.'],
  ['¿Para qué sirve la altura desde el piso?', 'Es opcional. Cargada en los daños del impacto principal de dos vehículos, el cotejo te dice si las alturas son compatibles (por ejemplo, el frente de A a 50 cm con la puerta de B a 45 cm).'],
  ['¿Dónde quedan mis datos y fotos? ¿Se pueden perder?', 'Quedan solo en este teléfono, dentro de la app. No se pierden al cerrarla ni con las actualizaciones. Sí se pierden si se borran los datos del navegador o se desinstala la app: para pasar un hecho a otro teléfono usá 📁 Hechos → Respaldo.'],
  ['¿Funciona sin señal?', 'Sí. Una vez que la abriste con internet (o la instalaste), funciona sin conexión. Las actualizaciones llegan solas la próxima vez que la abrís con señal.'],
  ['¿Cómo paso el texto al acta?', 'En "📋 Cierre": Copiar, Compartir (WhatsApp, mail), Archivo .txt o PDF. El texto puede salir en MAYÚSCULAS como se transcribe al acta. Las sugerencias y los pendientes van aparte y no se transcriben.'],
  ['¿Las fotos van en el texto del acta?', 'No. Se guardan con cada daño para certificarlo y se exportan aparte desde el Cierre (📷 Exportar fotos), con nombres por área y pieza.'],
  ['¿Puedo usar mis propias fotos de referencia?', 'Sí. En el ⓘ de cada tipo de daño tocá "📷 Usar mi foto como referencia": reemplaza la ilustración en tu teléfono. Podés volver a la ilustración cuando quieras.'],
  ['¿Por qué me pide registrarme?', 'Para que el administrador sepa quiénes usan SGVial. Se envían solo tus datos (jerarquía, nombre, legajo, dependencia y contacto) y un aviso por día de uso. Nunca se envían datos de los hechos, daños ni fotos: esos quedan solo en tu teléfono.'],
  ['¿Funciona en iPhone?', 'Sí, desde Safari (iOS 15 o posterior): abrí el link y tocá Compartir → "Agregar a inicio". Si al abrirla aparece un recuadro rojo de error, mandá una captura de ese mensaje para revisarlo.'],
  ['¿Cómo comparto la app con otro perito?', 'Desde ❓ Ayuda → "Compartir la app": muestra el QR y el link. El otro perito lo abre y la instala.'],
];

/** Novedades por versión (la más reciente primero). */
export const NOVEDADES = [
  {
    version: '1.3.0',
    fecha: '03/12/2026',
    cambios: [
      '📍 Nueva solapa "Lugar del hecho", antes de los vehículos: tipo de vía, altura, intersección, ubicación por GPS, clima, iluminación y preservación.',
      'Calzada con dibujos: tipo (asfalto, hormigón, adoquinado, empedrado, ripio, mejorado, tierra), seca / húmeda / mojada / con agua, y lo que haya sobre ella (barro, aceite, arena, hielo).',
      'Reductores de velocidad, semáforos y señalización (Anexo L, Ley 24.449). Todo sale en el texto del acta como "LUGAR DEL HECHO".',
    ],
  },
  {
    version: '1.2.0',
    fecha: '03/12/2026',
    cambios: [
      'iPhone / Safari: la app ahora se carga como un solo archivo, más rápido y sin quedar a medio abrir con señal débil.',
      'Si algo no llega a cargar, la app se repara sola y vuelve a abrir (sin borrar tus datos).',
    ],
  },
  {
    version: '1.1.0',
    fecha: '30/11/2026',
    cambios: [
      'Registro de usuario la primera vez (jerarquía, nombre, legajo, dependencia y contacto). Se edita en ❓ Ayuda → Mis datos.',
      'Si el navegador no permite 3D o bloquea datos de sitios, la app ya no se traba: avisa y sigue funcionando.',
    ],
  },
  {
    version: '1.0.2',
    fecha: '30/11/2026',
    cambios: [
      'Safari: la app ya no se queda "cargando" por copias viejas guardadas en el navegador.',
      'Si tarda en abrir, aparece el botón "🔧 Reparar y recargar" (también en ❓ Ayuda). No borra tus datos.',
    ],
  },
  {
    version: '1.0.1',
    fecha: '30/11/2026',
    cambios: [
      'Compatibilidad con iPhone y Safari de versiones anteriores (antes la app podía quedar trabada al abrir).',
      'Si algo falla al arrancar, la app muestra el error en pantalla para poder reportarlo.',
    ],
  },
  {
    version: '1.0.0',
    fecha: '30/11/2026',
    cambios: [
      'Nuevo nombre e ícono: SGVial · Sistema Guía Vial.',
      '📷 Fotos de cada daño y fotos de referencia propias para cada tipo de daño.',
      'Bienvenida, ayuda con preguntas frecuentes y esta pantalla de novedades.',
      'Compartir la app con QR.',
      'N° de acta sugerido con el formato del Instructivo (44 + dependencia + número + año).',
    ],
  },
  {
    version: '0.7',
    fecha: '29/11/2026',
    cambios: [
      'Flujo por áreas: 1 · Vehículo → 2 · Daños → 3 · Evidencias, y solapa de Cierre.',
      'Una solapa por pieza con su propio tipo de daño y magnitud.',
      'Guías ilustradas del sentido de la deformación y del origen del daño.',
      'Tipo de colisión "a determinar (art. 247 C.P.P.)".',
      '12 tipos de vehículo: autos, pick-up, furgoneta, utilitario, camión, colectivo, motos y bicicleta.',
    ],
  },
];
