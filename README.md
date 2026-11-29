# Asistente Pericial Vial 3D

Ayuda memoria para peritos de Policía Científica que deben relevar un hecho de tránsito sin ser especialistas en accidentología vial. Sirve para:

- describir los daños de cada vehículo tocando la pieza en un modelo 3D;
- usar la terminología y la sectorización del **Acta de Relevamiento Accidentológico (A.R.A.)**;
- generar un borrador de texto listo para transcribir al acta.

> **Alcance:** es una herramienta de apoyo. No reemplaza el criterio del perito y las sugerencias de dinámica son hipótesis a verificar.

## Funciones

| Función | Detalle |
|---|---|
| Visor 3D | Modelos low-poly (`.glb`, 110–185 KB cada uno): sedán, hatchback 3 y 5 puertas, camioneta pick-up doble cabina, furgoneta (tipo Kangoo/Partner/Qubo), utilitario (tipo Trafic), colectivo, camión rígido sin acoplado, motocicleta de calle, moto 110 cc (tipo Wave/Blitz) y bicicleta. En las piezas centrales de la moto (tanque, motor, horquilla…) la zona se deduce de la cara tocada. Girar no selecciona piezas: solo el toque. Se pueden tocar **varias piezas** y registrar el daño una sola vez. Colores: rojo = seleccionada, naranja = impacto principal, amarillo = otros daños. |
| Diccionario visual | Ilustración técnica propia (SVG) para cada tipo de daño y cada evidencia del Factor Ambiental, más una guía orientativa de magnitud (leve / moderada / grave). |
| Cotejo | Diagrama de zonas dañadas de cada vehículo, compatibilidad de alturas y tipo de colisión con la clasificación del Instructivo (López-Muñiz Goñi): topetazo, alcance, embestida, raspado. |
| Hechos | N° de acta, historial en el teléfono, exportación a `.txt` (PC / WhatsApp) y respaldo `.json`. |
| Zona y sector automáticos | Según el punto tocado: frente y cola en *excéntrico izquierdo / concéntrico / excéntrico derecho*; laterales y techo en *sector inicial / medio / terminal* (Instructivo de Actuación, Anexos I y III). |
| Daños | Tipo de daño (con definición y consejo práctico), origen (*impacto principal, secundario, inducido, por remoción, por acarreo, preexistente*), magnitud, sentido de la deformación y altura desde el piso. |
| Varios vehículos | Un hecho con Área A, B, C… |
| Factor Ambiental | Las 24 evidencias del A.R.A., con su definición e ilustración. |
| Factor Vehicular | Recordatorio de VTV, RTO, sistemas (frenos, dirección, etc.) y estado de neumáticos, adaptado a cada tipo. Bicicleta: requisitos del art. 40 bis de la Ley 24.449 (luces, reflectivos, timbre, frenos, espejos, casco). |
| Acta | Texto en mayúsculas (opcional), botones Copiar, Compartir y PDF. **Control antes de exportar**: lista de faltantes y recordatorios (impacto principal, alturas, VTV, tacógrafo, lámparas, evidencias…) que también sale en el .txt. |
| Sugerencias | Motor de reglas: unidad embistente o embestida, impacto angular, colisión por alcance, perpendicular, frontal, roce lateral, posible vuelco. |
| Sin internet | PWA instalable. Los datos quedan **solo en el teléfono**. |

## Estructura

```
index.html              interfaz
css/app.css             estilos (mobile-first)
js/app.js               controlador de la interfaz
js/visor3d.js           Three.js: carga del modelo, toque y resaltado
js/reglas.js            zona/sector A.R.A., sentido sugerido, dinámica probable
js/acta.js              generación del texto del acta
js/almacen.js           guardado local en el teléfono
js/data/                catálogos: piezas, daños, evidencias, vehículos
modelos/*.glb           modelos 3D generados
tools/generar-modelos.mjs  genera los .glb por código
tools/visor-modelos.html   visor de desarrollo para revisar los modelos
tools/ilustraciones.html   catálogo de todas las ilustraciones
js/cotejo.js               diagrama de zonas y cotejo entre vehículos
js/data/ilustraciones.js   ilustraciones SVG de daños, evidencias y magnitud
vendor/three/           Three.js r160 (copia local para funcionar sin internet)
sw.js, manifest.webmanifest  PWA
```

## Desarrollo

```bash
npm install          # solo para regenerar modelos o actualizar vendor/
npm run modelos      # regenera modelos/*.glb
npm run serve        # http://localhost:8080
```

### Reemplazar un modelo por uno hecho en Blender

Ejes: **+Z = frente**, **+Y = arriba**, **+X = lado izquierdo** (lado del conductor). Cada pieza debe ser un objeto separado con el **mismo nombre** que su clave en `js/data/piezas.js` (por ejemplo `puerta_del_izq`, `capot`, `paragolpes_del`). Las mallas cuyo nombre empieza con `_` no se pueden seleccionar. Peso objetivo: menos de 2 MB.

Al publicar cambios, subir `VERSION` en `sw.js` para que los teléfonos actualicen la app.

## Fuentes

- Instructivo de Actuación — Accidentología Vial (RSPC-DC-IAAV, 2023), Superintendencia de Policía Científica, Policía de la Provincia de Buenos Aires.
- Ley Nacional de Tránsito 24.449.
