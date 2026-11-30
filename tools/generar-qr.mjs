// Genera el código QR con el link de la app (img/qr-app.svg).
// Uso: node tools/generar-qr.mjs [url]
import QRCode from 'qrcode';
import { writeFileSync } from 'node:fs';

const URL_APP = process.argv[2] || 'https://prismaseguridarg-beep.github.io/asistente-pericial-vial/';
const svg = await QRCode.toString(URL_APP, { type: 'svg', errorCorrectionLevel: 'M', margin: 2, color: { dark: '#14324f', light: '#ffffff' } });
writeFileSync(new URL('../img/qr-app.svg', import.meta.url), svg);
await QRCode.toFile(new URL('../img/qr-app.png', import.meta.url).pathname, URL_APP, { width: 800, margin: 2, color: { dark: '#14324f', light: '#ffffff' } });
console.log('✔ img/qr-app.svg y img/qr-app.png →', URL_APP);
