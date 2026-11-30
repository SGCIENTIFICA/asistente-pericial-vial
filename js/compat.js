// Compatibilidad con navegadores anteriores (Safari de iOS < 15.4 no tiene <dialog>).

/** Reemplazo mínimo de <dialog>: showModal(), close(), open, returnValue y el evento "close". */
export function prepararDialogos() {
  if (typeof HTMLDialogElement === 'function' && HTMLDialogElement.prototype.showModal) return;
  document.documentElement.classList.add('sin-dialog');
  document.querySelectorAll('dialog').forEach((d) => {
    let ultimoBoton = null;
    Object.defineProperty(d, 'open', { get: () => d.hasAttribute('open'), configurable: true });
    d.returnValue = '';
    d.showModal = () => { d.setAttribute('open', ''); };
    d.show = d.showModal;
    d.close = (valor) => {
      if (!d.hasAttribute('open')) return;
      if (valor !== undefined) d.returnValue = valor;
      d.removeAttribute('open');
      d.dispatchEvent(new Event('close'));
    };
    d.addEventListener('click', (e) => { ultimoBoton = e.target.closest('button'); });
    d.addEventListener('submit', (e) => {
      if ((e.target.getAttribute('method') || '').toLowerCase() !== 'dialog') return;
      e.preventDefault();
      const b = e.submitter || ultimoBoton;
      d.close(b ? b.value || '' : '');
    });
  });
}
