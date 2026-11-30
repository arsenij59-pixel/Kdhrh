import { $, $$, getParam, reduceMotion } from './utils.js';
import { MENU } from './data.js';
import { menuCard } from './templates.js';

const state = { type: 'all', favorites: [] };

export function initCatalog() {
  const urlType = getParam('type');
  if (urlType) state.type = urlType;

  $$('.chip').forEach(chip => {
    if (chip.dataset.type === state.type) {
      $$('.chip').forEach(c => c.classList.remove('is-active'));
      chip.classList.add('is-active');
    }
    chip.addEventListener('click', () => {
      $$('.chip').forEach(c => c.classList.remove('is-active'));
      chip.classList.add('is-active');
      state.type = chip.dataset.type;
      apply();
    });
  });

  apply();
}

export function apply() {
  let list = MENU.filter(item => {
    if (state.type !== 'all' && item.category !== state.type) return false;
    return true;
  });

  const grid = $('#menu-grid');
  if (!grid) return;

  grid.innerHTML = list.map(menuCard).join('');

  const count = $('#catalog-count');
  if (count) count.textContent = list.length ? `${list.length} позиций` : 'Пусто';

  const empty = $('#catalog-empty');
  if (empty) empty.hidden = list.length !== 0;

  // Инициализация избранного
  $$('[data-fav]', grid).forEach(btn => {
    btn.addEventListener('click', () => {
      btn.classList.toggle('is-active');
    });
  });

  if (!reduceMotion) {
    $$('.menu-card', grid).forEach((card, i) => {
      card.style.opacity = '0';
      card.style.transform = 'translateY(12px)';
      requestAnimationFrame(() => {
        card.style.transition = 'opacity .4s ease, transform .4s ease';
        card.style.transitionDelay = `${Math.min(i * 30, 210)}ms`;
        card.style.opacity = '1';
        card.style.transform = 'none';
      });
    });
  }
}
