import { $, $$ } from './utils.js';
import { initLangSwitcher } from './i18n.js';
import { initStickyHeader, initMobileMenu, initReveal, updateAuthUI, updateCartBadge } from './ui.js';
import { initCatalog } from './catalog.js';
import { formatBYN } from './utils.js';

function initBuilder() {
  const form = $('#builder');
  if (!form) return;

  const totalEl = $('#builder-total');
  const calc = () => {
    let total = 0;
    const base = form.querySelector('input[name="base"]:checked')?.value;
    const milk = form.querySelector('input[name="milk"]:checked')?.value;
    const syrup = form.querySelector('input[name="syrup"]:checked')?.value;

    const bases = { 'espresso': 6.00, 'filter': 7.50, 'flat-white': 8.50, 'cappuccino': 8.00 };
    const milks = { 'regular': 0, 'oat': 0.80, 'almond': 1.00, 'none': 0 };
    const syrups = { 'none': 0, 'vanilla': 0.60, 'caramel': 0.60, 'lavender': 0.80 };

    total = (bases[base] || 0) + (milks[milk] || 0) + (syrups[syrup] || 0);
    totalEl.textContent = formatBYN(total);
    return total;
  };

  form.querySelectorAll('input[type="radio"]').forEach(r => r.addEventListener('change', calc));
  calc();

  $('#builder-add')?.addEventListener('click', () => {
    const btn = $('#builder-add');
    const original = btn.textContent;
    btn.textContent = '✓ Добавлено';
    btn.disabled = true;
    setTimeout(() => {
      btn.textContent = original;
      btn.disabled = false;
    }, 1500);
  });
}

function init() {
  initLangSwitcher();
  initStickyHeader();
  initMobileMenu();
  updateAuthUI();
  updateCartBadge();
  initCatalog();
  initBuilder();
  initReveal();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
