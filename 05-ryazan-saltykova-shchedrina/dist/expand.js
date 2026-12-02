'use strict';
(() => {
  const root = document.querySelector('.experience'), button = document.getElementById('map-expand'), center = document.getElementById('route-center');
  if (!root || !button) return;
  const set = on => {
    root.classList.toggle('is-expanded', on);
    button.setAttribute('aria-pressed', String(on));
    button.setAttribute('aria-label', on ? 'Свернуть карту' : 'Развернуть карту');
    button.title = on ? 'Свернуть карту' : 'Развернуть карту';
    setTimeout(() => center && center.click(), 120);
  };
  button.addEventListener('click', () => set(!root.classList.contains('is-expanded')));
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && root.classList.contains('is-expanded') && !document.querySelector('dialog[open]')) set(false); });
})();
