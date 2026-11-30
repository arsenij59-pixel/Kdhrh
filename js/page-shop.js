import { $, $$, formatBYN } from './utils.js';
import { SHOP_ITEMS } from './data.js';
import { shopCard } from './templates.js';
import { initLangSwitcher, t } from './i18n.js';
import { initStickyHeader, initMobileMenu, updateAuthUI, updateCartBadge } from './ui.js';
import {
  addToCart, updateQty, removeFromCart, getCartLines,
  getSubtotal, getDeliveryFee, FREE_DELIVERY_FROM, clearCart
} from './cart.js';
import { createOrder } from './orders.js';
import { getCurrentUser } from './auth.js';
import { validateForm, setStatus } from './forms.js';

function renderShop() {
  const grid = $('#shop-grid');
  if (!grid) return;
  grid.innerHTML = SHOP_ITEMS.map(shopCard).join('');
  $$('[data-add-shop]', grid).forEach(btn => {
    btn.addEventListener('click', () => {
      addToCart(btn.dataset.addShop, 1);
      updateCartBadge();
      renderCart();
      btn.textContent = '✓ Добавлено';
      btn.disabled = true;
      setTimeout(() => { btn.textContent = 'В корзину'; btn.disabled = false; }, 1200);
    });
  });
}

function renderCart() {
  const lines = getCartLines();
  const linesEl = $('#shop-lines');
  const emptyEl = $('#shop-empty');
  const totalsEl = $('#shop-totals');
  const checkoutBtn = $('#checkout-btn');
  if (!linesEl) return;

  if (lines.length === 0) {
    linesEl.innerHTML = '';
    if (emptyEl) emptyEl.hidden = false;
    if (totalsEl) totalsEl.hidden = true;
    if (checkoutBtn) checkoutBtn.disabled = true;
    return;
  }

  if (emptyEl) emptyEl.hidden = true;
  if (totalsEl) totalsEl.hidden = false;
  if (checkoutBtn) checkoutBtn.disabled = false;

  linesEl.innerHTML = lines.map(l => `
    <div class="cart-line">
      <div class="cart-line__info">
        <div class="cart-line__name">${l.item.name}</div>
        <div class="cart-line__meta">${formatBYN(l.item.price)} × ${l.qty}</div>
        <div class="qty">
          <button type="button" class="qty__btn" data-dec="${l.id}">−</button>
          <input type="number" class="qty__input" value="${l.qty}" min="1" data-qty="${l.id}">
          <button type="button" class="qty__btn" data-inc="${l.id}">+</button>
        </div>
      </div>
      <div>
        <div class="cart-line__price">${formatBYN(l.lineTotal)}</div>
        <button type="button" class="cart-line__remove" data-remove="${l.id}">Удалить</button>
      </div>
    </div>
  `).join('');

  $$('[data-dec]', linesEl).forEach(btn => btn.addEventListener('click', () => {
    const id = btn.dataset.dec;
    const line = getCartLines().find(x => x.id === id);
    if (!line) return;
    updateQty(id, line.qty - 1);
    updateCartBadge();
    renderCart();
  }));
  $$('[data-inc]', linesEl).forEach(btn => btn.addEventListener('click', () => {
    const id = btn.dataset.inc;
    const line = getCartLines().find(x => x.id === id);
    if (!line) return;
    updateQty(id, line.qty + 1);
    updateCartBadge();
    renderCart();
  }));
  $$('[data-qty]', linesEl).forEach(input => input.addEventListener('change', () => {
    const id = input.dataset.qty;
    const v = Math.max(1, Number(input.value) || 1);
    updateQty(id, v);
    updateCartBadge();
    renderCart();
  }));
  $$('[data-remove]', linesEl).forEach(btn => btn.addEventListener('click', () => {
    removeFromCart(btn.dataset.remove);
    updateCartBadge();
    renderCart();
  }));

  const subtotal = getSubtotal();
  const delivery = getDeliveryFee(subtotal);
  const total = subtotal + delivery;
  $('#sum-subtotal').textContent = formatBYN(subtotal);
  $('#sum-delivery').textContent = delivery === 0 ? 'Бесплатно' : formatBYN(delivery);
  $('#sum-total').textContent = formatBYN(total);
}

function openModal() {
  const modal = $('#checkout-modal');
  if (!modal) return;
  const user = getCurrentUser();
  if (user) {
    modal.querySelector('input[name="name"]').value = user.name;
    modal.querySelector('input[name="email"]').value = user.email;
  }
  modal.classList.add('is-open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
  setTimeout(() => modal.querySelector('input[name="name"]')?.focus(), 120);
}
function closeModal() {
  const modal = $('#checkout-modal');
  if (!modal) return;
  modal.classList.remove('is-open');
  modal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

function initCheckout() {
  const modal = $('#checkout-modal');
  if (!modal) return;
  modal.querySelectorAll('[data-close-modal]').forEach(el => el.addEventListener('click', closeModal));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('is-open')) closeModal();
  });
  modal.querySelectorAll('input[name="delivery"]').forEach(r => r.addEventListener('change', () => {
    const addr = $('#address-field');
    if (addr) addr.hidden = r.value !== 'delivery';
  }));

  const form = $('#checkout-form');
  form?.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!validateForm(form)) {
      setStatus(form, 'Заполните обязательные поля.', true);
      return;
    }
    const data = Object.fromEntries(new FormData(form));
    const user = getCurrentUser();
    const lines = getCartLines();
    const subtotal = getSubtotal();
    const deliveryFee = data.delivery === 'delivery' ? getDeliveryFee(subtotal) : 0;
    const total = subtotal + deliveryFee;

    const btn = form.querySelector('button[type="submit"]');
    const original = btn.innerHTML;
    btn.disabled = true;
    btn.innerHTML = `<span class="spinner"></span> ${t('form.sending')}`;

    await new Promise(r => setTimeout(r, 1100));

    const order = createOrder({
      userId: user?.id || 'guest_' + Date.now().toString(36),
      user, delivery: data.delivery,
      address: data.address || '',
      lines, subtotal, deliveryFee, total
    });

    clearCart();
    updateCartBadge();
    renderCart();

    btn.innerHTML = original;
    btn.disabled = false;
    setStatus(form, `${t('order.placed')} ${order.id}`);
    setTimeout(closeModal, 2500);
  });

  $('#checkout-btn')?.addEventListener('click', () => {
    if (getCartLines().length === 0) return;
    openModal();
  });
}

function init() {
  initLangSwitcher();
  initStickyHeader();
  initMobileMenu();
  updateAuthUI();
  updateCartBadge();
  renderShop();
  renderCart();
  initCheckout();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
