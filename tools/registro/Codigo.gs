/**
 * SGVial · Registro de usuarios — Google Apps Script
 *
 * Pegar este código en una planilla de Google: Extensiones → Apps Script.
 * Publicar: Implementar → Nueva implementación → Aplicación web
 *   · Ejecutar como: Yo
 *   · Quién tiene acceso: Cualquier usuario
 * Copiar la URL que termina en /exec y cargarla en js/data/config.js (URL_REGISTRO).
 *
 * Crea (si no existen) dos hojas:
 *   "Usuarios": una fila por perito (se actualiza si vuelve a enviar sus datos).
 *   "Ingresos": una fila por día de uso de cada perito.
 * No recibe ningún dato de los hechos: solo los datos del perito.
 */

const HOJA_USUARIOS = 'Usuarios';
const HOJA_INGRESOS = 'Ingresos';
const COLS_USUARIOS = ['Fecha de registro', 'Última actualización', 'Jerarquía', 'Apellido y nombre', 'Legajo', 'Dependencia', 'Contacto', 'Plataforma', 'Versión', 'ID'];
const COLS_INGRESOS = ['Fecha', 'Apellido y nombre', 'Legajo', 'Plataforma', 'Versión', 'ID'];

function hoja_(nombre, columnas) {
  const libro = SpreadsheetApp.getActiveSpreadsheet();
  let h = libro.getSheetByName(nombre);
  if (!h) {
    h = libro.insertSheet(nombre);
    h.appendRow(columnas);
    h.getRange(1, 1, 1, columnas.length).setFontWeight('bold').setBackground('#14324f').setFontColor('#ffffff');
    h.setFrozenRows(1);
  }
  return h;
}

const texto_ = (v, max) => String(v == null ? '' : v).replace(/[\r\n\t]+/g, ' ').trim().slice(0, max || 120);
const respuesta_ = (obj) => ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);

function doPost(e) {
  const bloqueo = LockService.getScriptLock();
  bloqueo.waitLock(10000);
  try {
    const d = JSON.parse(e.postData.contents || '{}');
    const id = texto_(d.id, 60);
    if (!id) return respuesta_({ ok: false, error: 'sin id' });
    const ahora = new Date();

    if (d.tipo === 'registro') {
      if (!texto_(d.nombre) || !texto_(d.legajo)) return respuesta_({ ok: false, error: 'faltan datos' });
      const h = hoja_(HOJA_USUARIOS, COLS_USUARIOS);
      const fila = [d.registrado ? new Date(d.registrado) : ahora, ahora, texto_(d.jerarquia), texto_(d.nombre), texto_(d.legajo, 30),
        texto_(d.dependencia), texto_(d.contacto), texto_(d.plataforma), texto_(d.version, 20), id];
      const ids = h.getLastRow() > 1 ? h.getRange(2, COLS_USUARIOS.length, h.getLastRow() - 1, 1).getValues().map((r) => r[0]) : [];
      const i = ids.indexOf(id);
      if (i >= 0) h.getRange(i + 2, 1, 1, fila.length).setValues([[h.getRange(i + 2, 1).getValue(), ...fila.slice(1)]]);
      else h.appendRow(fila);
      return respuesta_({ ok: true });
    }

    if (d.tipo === 'ingreso') {
      hoja_(HOJA_INGRESOS, COLS_INGRESOS).appendRow([ahora, texto_(d.nombre), texto_(d.legajo, 30), texto_(d.plataforma), texto_(d.version, 20), id]);
      return respuesta_({ ok: true });
    }
    return respuesta_({ ok: false, error: 'tipo desconocido' });
  } catch (err) {
    return respuesta_({ ok: false, error: String(err) });
  } finally {
    bloqueo.releaseLock();
  }
}

/** Para comprobar que está publicado: abrir la URL /exec en el navegador. */
function doGet() {
  return respuesta_({ ok: true, servicio: 'SGVial · registro de usuarios' });
}
