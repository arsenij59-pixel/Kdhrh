import { $, $$, reduceMotion } from './utils.js';
import { getCurrentUser } from './auth.js';
import { getCartCount } from './cart.js';
import { t } from './i18n.js';

export function initStickyHeader() {
  const header = $('#header');
  if (!header) return;
  const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 12);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
}

export function initMobileMenu() {
  const burger = $('#burger');
  const nav = $('#nav');
  if (!burger || !nav) return;
  const close = () => {
    nav.classList.remove('is-open');
    burger.setAttribute('aria-expanded', 'false');
  };
  burger.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('is-open');
    burger.setAttribute('aria-expanded', String(isOpen));
  });
  $$('#nav a').forEach(a => a.addEventListener('click', close));
  window.addEventListener('resize', () => { if (window.innerWidth >= 1000) close(); });
}

export function initReveal() {
  const items = $$('[data-reveal]');
  if (reduceMotion || !('IntersectionObserver' in window)) {
    items.forEach(el => el.classList.add('is-visible'));
    return;
  }
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });
  items.forEach((el, i) => {
    el.style.setProperty('--delay', `${Math.min(i * 60, 300)}ms`);
    io.observe(el);
  });
}

export function initCountdown() {
  const el = $('#countdown');
  if (!el) return;
  const h = el.querySelector('[data-unit="h"]');
  const m = el.querySelector('[data-unit="m"]');
  const s = el.querySelector('[data-unit="s"]');
  if (!h || !m || !s) return;
  const tick = () => {
    const now = new Date();
    const end = new Date(now);
    end.setHours(22, 0, 0, 0);
    if (end < now) end.setDate(end.getDate() + 1);
    const diff = Math.max(0, end - now);
    h.textContent = String(Math.floor(diff / 3_600_000)).padStart(2, '0');
    m.textContent = String(Math.floor((diff % 3_600_000) / 60_000)).padStart(2, '0');
    s.textContent = String(Math.floor((diff % 60_000) / 1000)).padStart(2, '0');
  };
  tick();
  setInterval(tick, 1000);
}

export function updateOpenStatus() {
  const now = new Date();
  const hour = now.getHours();
  const isOpen = hour >= 8 && hour < 22;
  const text = isOpen
    ? `Сейчас открыто · до 22:00`
    : `Сейчас закрыто · откроемся в 08:00`;

  const heroDot = document.querySelector('#hero-status .status-dot');
  const heroText = document.getElementById('status-text');
  if (heroDot && heroText) {
    heroDot.classList.toggle('is-closed', !isOpen);
    heroText.textContent = text;
  }
  const bDot = document.querySelector('#booking-status .status-dot');
  const bText = document.getElementById('booking-status-text');
  if (bDot && bText) {
    bDot.classList.toggle('is-closed', !isOpen);
    bText.textContent = text;
  }
}

export function updateAuthUI() {
  const link = $('#header-account');
  if (!link) return;
  const user = getCurrentUser();
  const label = link.querySelector('span');
  if (user) {
    if (label) label.textContent = user.name.split(' ')[0] || user.name;
    link.setAttribute('aria-label', `Кабинет: ${user.name}`);
  } else if (label) {
    label.textContent = t('header.login');
  }
}

export function updateCartBadge() {
  const badge = $('#cart-count');
  if (!badge) return;
  const count = getCartCount();
  badge.textContent = String(count);
  badge.hidden = count === 0;
        }
