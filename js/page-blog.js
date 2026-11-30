import { $ } from './utils.js';
import { POSTS } from './data.js';
import { postCard } from './templates.js';
import { initLangSwitcher, t } from './i18n.js';
import { initStickyHeader, initMobileMenu, initReveal, updateAuthUI, updateCartBadge } from './ui.js';
import { validateForm, setStatus, fakeSubmit } from './forms.js';

function init() {
  initLangSwitcher();
  initStickyHeader();
  initMobileMenu();
  updateAuthUI();
  updateCartBadge();

  const grid = $('#blog-grid');
  if (grid) grid.innerHTML = POSTS.map(postCard).join('');

  const form = $('#subscribe-form');
  form?.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!validateForm(form)) {
      setStatus(form, 'Введите email.', true);
      return;
    }
    await fakeSubmit(form, t('shop.subscribed'));
  });

  initReveal();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
