import { $ } from './utils.js';
import { initLangSwitcher, t } from './i18n.js';
import { initStickyHeader, initMobileMenu, initReveal, updateOpenStatus, updateAuthUI, updateCartBadge } from './ui.js';
import { createBooking } from './bookings.js';
import { getCurrentUser } from './auth.js';
import { validateForm, setStatus } from './forms.js';

function init() {
  initLangSwitcher();
  initStickyHeader();
  initMobileMenu();
  updateAuthUI();
  updateCartBadge();
  updateOpenStatus();
  setInterval(updateOpenStatus, 60_000);

  const form = $('#booking-form');
  form?.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!validateForm(form)) {
      setStatus(form, 'Заполните обязательные поля.', true);
      return;
    }
    const data = Object.fromEntries(new FormData(form));
    const user = getCurrentUser();
    const btn = form.querySelector('button[type="submit"]');
    const original = btn.innerHTML;
    btn.disabled = true;
    btn.innerHTML = `<span class="spinner"></span> ${t('form.sending')}`;
    setStatus(form, '');

    await new Promise(r => setTimeout(r, 1100));

    createBooking({
      user, name: data.name, phone: data.phone,
      date: data.date, time: data.time,
      guests: data.guests, wish: data.wish, comment: data.comment
    });

    btn.innerHTML = original;
    btn.disabled = false;
    setStatus(form, t('booking.sent'));
    form.reset();
  });

  initReveal();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
