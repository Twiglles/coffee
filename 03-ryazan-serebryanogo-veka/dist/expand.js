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
(() => {
  const button = document.getElementById('map-expand'), sheet = document.getElementById('geo-intro');
  if (!button) return;
  try { if (localStorage.getItem('expand-hint')) return; } catch {}
  const hint = document.createElement('span');
  hint.className = 'expand-hint';
  hint.textContent = 'Карту можно развернуть';
  hint.setAttribute('aria-hidden', 'true');
  button.parentNode.appendChild(hint);
  const hide = () => {
    hint.remove();
    try { localStorage.setItem('expand-hint', '1'); } catch {}
  };
  const show = () => {
    hint.classList.add('visible');
    setTimeout(hide, 6000);
  };
  button.addEventListener('click', hide);
  if (sheet && sheet.open) sheet.addEventListener('close', () => setTimeout(show, 500), { once: true });
  else setTimeout(show, 800);
})();
