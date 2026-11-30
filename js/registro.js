// Registro de usuarios de SGVial.
// Se envían SOLO los datos del perito (no los de los hechos) a la planilla del administrador.
// Si no hay señal, quedan pendientes en el teléfono y se reenvían al abrir la app con conexión.

import { URL_REGISTRO } from './data/config.js';
import { VERSION_APP } from './data/ayuda.js';

const CLAVE_USUARIO = 'sgvial.usuario';
const CLAVE_INGRESO = 'sgvial.ultimoIngreso';

const leer = (k) => { try { return localStorage.getItem(k); } catch { return null; } };
const escribir = (k, v) => { try { localStorage.setItem(k, v); return true; } catch { return false; } };
const hoy = () => new Date().toISOString().slice(0, 10);

/** URL efectiva (permite una dirección de prueba guardada en el teléfono). */
const urlRegistro = () => leer('sgvial.urlRegistroPrueba') || URL_REGISTRO;

export function usuario() {
  try { return JSON.parse(leer(CLAVE_USUARIO) || 'null'); } catch { return null; }
}

export function guardarUsuario(datos) {
  const previo = usuario();
  const u = {
    id: previo?.id || crypto.randomUUID?.() || `${Date.now()}-${Math.random().toString(36).slice(2)}`,
    registrado: previo?.registrado || new Date().toISOString(),
    ...datos,
    enviado: false,
  };
  escribir(CLAVE_USUARIO, JSON.stringify(u));
  return u;
}

/** Plataforma resumida (para estadística: Android / iPhone / PC y navegador). */
function plataforma() {
  const ua = navigator.userAgent;
  const so = /iPhone|iPad/.test(ua) ? 'iPhone/iPad' : /Android/.test(ua) ? 'Android' : /Windows/.test(ua) ? 'Windows' : /Mac/.test(ua) ? 'Mac' : 'Otro';
  const nav = /CriOS|Chrome/.test(ua) ? 'Chrome' : /FxiOS|Firefox/.test(ua) ? 'Firefox' : /Safari/.test(ua) ? 'Safari' : 'Otro';
  const instalada = window.matchMedia?.('(display-mode: standalone)').matches || navigator.standalone ? 'instalada' : 'navegador';
  return `${so} · ${nav} · ${instalada}`;
}

async function enviar(cuerpo) {
  const url = urlRegistro();
  if (!url || !navigator.onLine) return false;
  try {
    // text/plain evita la consulta previa (CORS) y es lo que acepta Apps Script
    const r = await fetch(url, { method: 'POST', body: JSON.stringify(cuerpo), headers: { 'Content-Type': 'text/plain;charset=utf-8' } });
    if (r.type === 'opaque') return true;
    const j = await r.json().catch(() => ({ ok: r.ok }));
    return !!j.ok;
  } catch {
    return false;
  }
}

/** Envía el registro si está pendiente. */
export async function sincronizarRegistro() {
  const u = usuario();
  if (!u || u.enviado) return !!u;
  const ok = await enviar({ tipo: 'registro', ...u, version: VERSION_APP, plataforma: plataforma() });
  if (ok) escribir(CLAVE_USUARIO, JSON.stringify({ ...u, enviado: true }));
  return ok;
}

/** Anota un ingreso por día (solo id, legajo, versión y plataforma). */
export async function registrarIngreso() {
  const u = usuario();
  if (!u || leer(CLAVE_INGRESO) === hoy()) return false;
  const ok = await enviar({ tipo: 'ingreso', id: u.id, legajo: u.legajo, nombre: u.nombre, version: VERSION_APP, plataforma: plataforma() });
  if (ok) escribir(CLAVE_INGRESO, hoy());
  return ok;
}
