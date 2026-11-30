# Activar el registro de usuarios de SGVial (10 minutos)

El registro guarda en una **planilla de Google del administrador** quién se registra en SGVial y qué días la usa.
**No recibe ningún dato de los hechos** (ni patentes, ni daños, ni fotos): solo jerarquía, apellido y nombre, legajo, dependencia, contacto, plataforma y versión de la app.

Mientras no se active, los registros quedan guardados en cada teléfono y **se envían solos** cuando se active.

## Pasos

1. Entrá a **sheets.google.com** con tu cuenta de Google y creá una **hoja de cálculo en blanco**. Ponele de nombre, por ejemplo, `SGVial · Usuarios`.
2. En la planilla: menú **Extensiones → Apps Script**.
3. Borrá el código de ejemplo y **pegá todo el contenido de** `tools/registro/Codigo.gs` (en GitHub: abrí el archivo → botón **Copy raw file**).
4. Tocá **Guardar** (ícono de disquete).
5. Arriba a la derecha: **Implementar → Nueva implementación**.
   - En "Seleccionar tipo" (engranaje ⚙): **Aplicación web**.
   - Descripción: `SGVial registro`.
   - **Ejecutar como: Yo**.
   - **Quién tiene acceso: Cualquier usuario**.
   - Tocá **Implementar**.
6. Google te pide **autorizar el acceso**: elegí tu cuenta → si aparece "Google no verificó esta app", tocá **Configuración avanzada → Ir a SGVial (no seguro)** → **Permitir**. (Es tu propio código, en tu cuenta).
7. Copiá la **URL de la aplicación web** (termina en `/exec`).
8. Para comprobarla, abrila en el navegador: tiene que mostrar `{"ok":true,"servicio":"SGVial · registro de usuarios"}`.
9. **Pasale esa URL a quien mantiene la app** para cargarla en `js/data/config.js` (`URL_REGISTRO`). Desde ese momento, los registros llegan a la planilla.

## Qué vas a ver en la planilla

- Hoja **Usuarios**: una fila por perito (fecha de registro, última actualización, jerarquía, apellido y nombre, legajo, dependencia, contacto, plataforma, versión).
- Hoja **Ingresos**: una fila por cada día que un perito abre la app con señal.

Se pueden filtrar, ordenar y descargar como Excel desde la misma planilla.

## Notas

- Si más adelante cambiás el código del script, hacé **Implementar → Administrar implementaciones → editar → Versión: nueva** para que la URL siga siendo la misma.
- Los datos personales de los peritos quedan bajo tu responsabilidad (Ley 25.326): usalos solo para administrar el uso de la herramienta.
