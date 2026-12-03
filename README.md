# SGVial · Sistema Guía Vial

Ayuda memoria para peritos de Policía Científica que deben relevar un hecho de tránsito sin ser especialistas en accidentología vial. Sirve para:

- describir los daños de cada vehículo tocando la pieza en un modelo 3D;
- usar la terminología y la sectorización del **Acta de Relevamiento Accidentológico (A.R.A.)**;
- generar un borrador de texto listo para transcribir al acta.

> **Alcance:** es una herramienta de apoyo. No reemplaza el criterio del perito y las sugerencias de dinámica son hipótesis a verificar.

## Funciones

| Función | Detalle |
|---|---|
| 📍 Lugar del hecho | Primera solapa de cada hecho (hoja de datos generales del acta): vía (calle, avenida, autopista, ruta, otros), altura/km, intersección, geolocalización por GPS, clima, iluminación, preservación, estado y **tipo de calzada con ilustraciones** (asfalto, hormigón, adoquinado, empedrado, ripio, mejorado, tierra), seca / húmeda / mojada / con agua, sustancias (barro, aceite, arena, hielo), particularidades, reductor de velocidad, semáforos y señalización (Anexo L, Ley 24.449). Sale en el acta como "LUGAR DEL HECHO". |
| Visor 3D | Modelos low-poly (`.glb`, 110–185 KB cada uno): sedán, hatchback 3 y 5 puertas, camioneta pick-up doble cabina, furgoneta (tipo Kangoo/Partner/Qubo), utilitario (tipo Trafic), colectivo, camión rígido sin acoplado, motocicleta de calle, moto 110 cc (tipo Wave/Blitz) y bicicleta. En las piezas centrales de la moto (tanque, motor, horquilla…) la zona se deduce de la cara tocada. Girar no selecciona piezas: solo el toque. Se pueden tocar **varias piezas** y registrar el daño una sola vez. Colores: rojo = seleccionada, naranja = impacto principal, amarillo = otros daños. |
| Diccionario visual | Ilustración técnica propia (SVG) para cada tipo de daño y cada evidencia del Factor Ambiental, más una guía orientativa de magnitud (leve / moderada / grave). |
| Cotejo | Diagrama de zonas dañadas de cada vehículo, compatibilidad de alturas y tipo de colisión con la clasificación del Instructivo (López-Muñiz Goñi): topetazo, alcance, embestida, raspado. |
| Hechos | N° de acta (sugerido con el formato 44 + dependencia + número + año), historial en el teléfono, exportación a `.txt` (PC / WhatsApp) y respaldo `.json`. |
| Fotos | 📷 Foto de cada daño dentro de la solapa de la pieza (comprimida, guardada solo en el teléfono, exportable desde el Cierre) y foto propia de referencia para cada tipo de daño. |
| Ayuda | Bienvenida en el primer uso, preguntas frecuentes, novedades por versión y "Compartir la app" con QR. |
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
js/data/                catálogos: piezas, daños, evidencias, vehículos, lugar del hecho (js/data/lugar.js)
modelos/*.glb           modelos 3D generados
tools/generar-modelos.mjs  genera los .glb por código
tools/visor-modelos.html   visor de desarrollo para revisar los modelos
tools/ilustraciones.html   catálogo de todas las ilustraciones
js/cotejo.js               diagrama de zonas y cotejo entre vehículos
js/data/ilustraciones.js   ilustraciones SVG de daños, evidencias y magnitud
vendor/three/           Three.js r160 (copia local para funcionar sin internet)
app.bundle.js           TODO el código en un solo archivo (generado por npm run build — no editar)
sw.js                   funcionamiento sin señal (generado por npm run build — no editar)
tools/build.mjs         arma app.bundle.js, versiona index.html y regenera sw.js
manifest.webmanifest    PWA
```

## Instalar y compartir

Link de la app: https://prismaseguridarg-beep.github.io/asistente-pericial-vial/ — el QR está en `img/qr-app.png` (se regenera con `npm run qr`).

## Documentación

- `docs/SGVial_Manual_de_uso.pdf` — manual completo con capturas (también enlazado desde ❓ Ayuda).
- `docs/SGVial_Instructivo_QR.pdf` — instructivo de una página con el QR de instalación.
- Se regeneran desde `docs/manual.html` y `docs/instructivo.html` con `node tools/generar-pdf.cjs` (con el servidor local corriendo).

## Registro de usuarios

La primera vez, cada perito se registra (jerarquía, nombre, legajo, dependencia, contacto). Los datos —nunca los de los hechos— van a una planilla de Google del administrador, junto con un aviso por día de uso. Para activarlo: `docs/registro/GUIA_REGISTRO.md` y `tools/registro/Codigo.gs`; la URL se carga en `js/data/config.js`.

## Publicar una actualización

1. Hacer los cambios en `js/` o `css/` y subir `VERSION_APP` en `js/data/ayuda.js`.
2. Agregar la versión en `NOVEDADES` (`js/data/ayuda.js`): se muestra sola a cada perito al abrir la app.
3. `npm run build` — arma `app.bundle.js` (un solo archivo: así Safari/iPhone no queda a medio cargar), pone la versión en `index.html` y regenera `sw.js`. **Sin este paso los cambios no se ven en la app publicada.**
4. Subir a `main` (incluidos `app.bundle.js`, `sw.js` e `index.html`): GitHub Pages publica en 1–2 minutos y los teléfonos se actualizan al abrir la app con señal.

## Desarrollo

```bash
npm install          # una vez
npm run build        # después de cada cambio en js/ o css/
npm run modelos      # regenera modelos/*.glb
npm run serve        # http://localhost:8080
```

### Reemplazar un modelo por uno hecho en Blender

Ejes: **+Z = frente**, **+Y = arriba**, **+X = lado izquierdo** (lado del conductor). Cada pieza debe ser un objeto separado con el **mismo nombre** que su clave en `js/data/piezas.js` (por ejemplo `puerta_del_izq`, `capot`, `paragolpes_del`). Las mallas cuyo nombre empieza con `_` no se pueden seleccionar. Peso objetivo: menos de 2 MB.

Al publicar cambios, subir `VERSION` en `sw.js` para que los teléfonos actualicen la app.

## Fuentes

- Instructivo de Actuación — Accidentología Vial (RSPC-DC-IAAV, 2023), Superintendencia de Policía Científica, Policía de la Provincia de Buenos Aires.
- Ley Nacional de Tránsito 24.449.
