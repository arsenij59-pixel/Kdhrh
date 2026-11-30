import { $, $$ } from './utils.js';
import { EVENTS, ARCHIVE } from './data.js';
import { eventCard } from './templates.js';
import { initLangSwitcher } from './i18n.js';
import { initStickyHeader, initMobileMenu, initReveal, updateAuthUI, updateCartBadge } from './ui.js';

function renderEvents() {
  const grid = $('#events-grid');
  if (!grid) return;
  grid.innerHTML = EVENTS.map(eventCard).join('');
  $$('[data-book-event]', grid).forEach(btn => {
    btn.addEventListener('click', () => {
      alert('Демо: для записи на событие нужен бэкенд.');
    });
  });
}

function renderArchive() {
  const grid = $('#archive-grid');
  if (!grid) return;
  grid.innerHTML = ARCHIVE.map(src =>
    `<img src="${src}" alt="Прошедшее событие" loading="lazy">`
  ).join('');
}

function init() {
  initLangSwitcher();
  initStickyHeader();
  initMobileMenu();
  updateAuthUI();
  updateCartBadge();
  renderEvents();
  renderArchive();
  initReveal();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
