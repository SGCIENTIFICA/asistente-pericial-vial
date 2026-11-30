// Genera los PDF de la documentación a partir de docs/*.html.
// Requiere el servidor local (npm run serve) y Playwright.
// Uso: node tools/generar-pdf.cjs
const { chromium } = require('playwright');
const path = require('path');

const DOCS = [
  { html: 'docs/manual.html', pdf: 'docs/SGVial_Manual_de_uso.pdf', pie: true },
  { html: 'docs/instructivo.html', pdf: 'docs/SGVial_Instructivo_QR.pdf', pie: false },
];

(async () => {
  const b = await chromium.launch();
  for (const d of DOCS) {
    const pg = await b.newPage();
    await pg.goto(`http://localhost:8080/${d.html}`, { waitUntil: 'networkidle' });
    await pg.waitForFunction(() => window.listo === true, null, { timeout: 15000 });
    await pg.emulateMedia({ media: 'print' });
    await pg.pdf({
      path: path.join(__dirname, '..', d.pdf),
      format: 'A4',
      printBackground: true,
      preferCSSPageSize: true,
      displayHeaderFooter: d.pie,
      headerTemplate: '<span></span>',
      footerTemplate: '<div style="width:100%;font-size:8px;color:#5f6f7e;text-align:center;font-family:Segoe UI,Arial">SGVial · Sistema Guía Vial — Manual de uso · página <span class="pageNumber"></span> de <span class="totalPages"></span></div>',
    });
    console.log('✔', d.pdf);
    await pg.close();
  }
  await b.close();
})();
