// Factor Ambiental — Evidencias del Acta de Relevamiento Accidentológico (A.R.A.).
// Definiciones tomadas del Instructivo de Actuación de Accidentología Vial (2023),
// Anexo I, y abreviaturas de la cartelería accidentológica (Anexo II).
// (*) = definición de redacción propia: el instructivo no la define.

export const EVIDENCIAS = [
  { id: 'HF', nombre: 'Huella de frenado', def: 'Huella que se plasma sobre la calzada producto de una acción frenante, en la cual partículas de las cubiertas se desprenden y se funden sobre el plano de la vía. Tienden a ser lineales y se caracterizan por un color más tenue a su inicio y más oscuro a su fin.' },
  { id: 'HB', nombre: 'Huella de bloqueo', def: 'Huella producida por la fricción y temperatura a que se somete una cubierta cuando, por algún motivo, el neumático deja de girar sobre su eje debido a encontrarse desplazado de su posición.' },
  { id: 'HD', nombre: 'Huella de derrape', def: 'Huellas que se plasman sobre la calzada producto de una acción frenante, en la cual partículas de las cubiertas se desprenden y se funden sobre el plano de la vía; se producen por la lateralización del frente de avance del vehículo.' },
  { id: 'HR', nombre: 'Huella de rodadura', def: 'Huella producida por una rueda sin bloqueo, apreciable en superficies blandas (tierra, barro) o que se deforman al sobrepaso de un vehículo, dejando marcado el dibujo de la banda de rodadura.' },
  { id: 'HN', nombre: 'Huella de neumático', def: 'Se consigna cuando no sea posible identificar el tipo de huella (frenado, derrape, bloqueo).' },
  { id: 'HDual', nombre: 'Huella dual', def: '(*) Huellas paralelas y próximas producidas por un rodado dual (dos ruedas en un mismo extremo de eje), propio de vehículos de carga y transporte.' },
  { id: 'QH', nombre: 'Quiebre de huella', def: 'Cambio abrupto y angulado en la dirección de una huella de frenado, producido por el aporte de una energía externa a un vehículo en momentos en que realiza una acción frenante. Suele indicar el punto de impacto.' },
  { id: 'AM', nombre: 'Arrastre metálico', def: 'Huella plasmada sobre la calzada cuando una superficie metálica fricciona sobre la vía.' },
  { id: 'Arr', nombre: 'Arrastres', def: 'Limaduras de poca profundidad y generalmente estrechas, provocadas por la fricción con un elemento rígido y duro.' },
  { id: 'Hen', nombre: 'Hendidura', def: 'Marca sobre la calzada producto del roce con un material de mayor dureza, en la cual se desprenden partículas de la vía. De mayor profundidad que el arrastre metálico.' },
  { id: 'Acu', nombre: 'Acuñamiento', def: 'Traba de una parte o sección del vehículo producida por un sector de la calzada.' },
  { id: 'ACo', nombre: 'Ascenso al cordón', def: 'Impronta sobre cordón de hormigón que indique el paso de por lo menos uno de los neumáticos.' },
  { id: 'ATex', nombre: 'Arrastre textil', def: '(*) Marcas o restos de fibras textiles sobre la calzada producidos por el arrastre de prendas de vestir.' },
  { id: 'RT', nombre: 'Restos de tierra', def: 'Partículas térreas que se desprenden de los vehículos intervinientes producto del intercambio de fuerzas en una colisión. Suelen caer en el punto de impacto.' },
  { id: 'RPi', nombre: 'Restos de pintura', def: 'Partículas desprendidas de la carrocería de los vehículos intervinientes, producto de un intercambio de fuerzas.' },
  { id: 'RV', nombre: 'Restos de vidrios', def: 'Partículas vítreas desprendidas de los vehículos intervinientes, producidas por la fractura de autopartes como ventanas y ópticas.' },
  { id: 'RAc', nombre: 'Restos de acrílicos', def: 'Fragmentos plásticos desprendidos de los vehículos intervinientes al momento de la colisión.' },
  { id: 'RPL', nombre: 'Restos de plásticos', def: 'Partes o fragmentos del vehículo que se desprenden de él al romperse en la colisión.' },
  { id: 'RAu', nombre: 'Restos de autopartes', def: 'Partes o fragmentos del vehículo que se desprenden de él al romperse en la colisión.' },
  { id: 'RL', nombre: 'Reguero líquido', def: 'Partículas líquidas desprendidas de los vehículos intervinientes que empapan la calzada, producidas por la rotura de sus depósitos.' },
  { id: 'MPR', nombre: 'Mancha pardo rojiza', def: 'Manchas con características pardas de color rojizo, de las más frecuentes en hechos de tránsito.' },
  { id: 'FP', nombre: 'Filamentos pilosos', def: 'En atropellos y proyecciones pueden quedar cabellos unidos al punto en que el vehículo tomó contacto con la persona, o en el punto en que la víctima fue arrojada. Permite identificar a la víctima y el punto del hecho.' },
  { id: 'PRB', nombre: 'Presuntos restos biológicos', def: 'Cuando se recolecten restos que tengan relación con restos biológicos.' },
  { id: 'Otros', nombre: 'Otros', def: 'Evidencia que no se encuentre mencionada en el listado.' },
];
