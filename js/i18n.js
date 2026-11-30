import { storage } from './utils.js';

const LANG_KEY = 'zerna_lang';

export const TRANSLATIONS = {
  ru: {
    'header.login': 'Войти',
    'booking.status.pending': 'Ожидает подтверждения',
    'booking.status.cancelled': 'Отменено',
    'booking.status.confirmed': 'Подтверждено',
    'form.sending': 'Отправляем…',
    'form.sent': 'Спасибо! Перезвоним в течение 15 минут.',
    'booking.sent': 'Столик забронирован! Подтвердим по телефону в течение 15 минут.',
    'order.placed': 'Заказ оформлен! Номер:',
    'cart.empty': 'Корзина пуста.',
    'shop.subscribed': 'Подписка оформлена. Спасибо!'
  },
  en: {
    'header.login': 'Sign in',
    'booking.status.pending': 'Pending confirmation',
    'booking.status.cancelled': 'Cancelled',
    'booking.status.confirmed': 'Confirmed',
    'form.sending': 'Sending…',
    'form.sent': 'Thanks! We will call back within 15 minutes.',
    'booking.sent': 'Table booked! We will confirm by phone within 15 minutes.',
    'order.placed': 'Order placed! Number:',
    'cart.empty': 'Cart is empty.',
    'shop.subscribed': 'Subscribed. Thank you!'
  },
  be: {
    'header.login': 'Увайсці',
    'booking.status.pending': 'Чакае пацверджання',
    'booking.status.cancelled': 'Адменена',
    'booking.status.confirmed': 'Пацверджана',
    'form.sending': 'Адпраўляем…',
    'form.sent': 'Дзякуй! Перазвонім на працягу 15 хвілін.',
    'booking.sent': 'Столік забраніраваны! Пацвердзім па тэлефоне на працягу 15 хвілін.',
    'order.placed': 'Заказ аформлены! Нумар:',
    'cart.empty': 'Кошык пусты.',
    'shop.subscribed': 'Падпіска аформлена. Дзякуй!'
  }
};

export function getLang() {
  const stored = storage.get(LANG_KEY);
  return stored && TRANSLATIONS[stored] ? stored : 'ru';
}

export function t(key) {
  const lang = getLang();
  return TRANSLATIONS[lang]?.[key] ?? TRANSLATIONS.ru?.[key] ?? key;
}

export function setLang(lang) {
  if (!TRANSLATIONS[lang]) return;
  storage.set(LANG_KEY, lang);
  document.documentElement.lang = lang;
  document.dispatchEvent(new CustomEvent('lang:change', { detail: { lang } }));
}

export function initLangSwitcher() {
  document.documentElement.lang = getLang();
  document.querySelectorAll('[data-lang-switch]').forEach(btn => {
    btn.addEventListener('click', () => setLang(btn.dataset.langSwitch));
  });
  const update = () => {
    const cur = getLang();
    document.querySelectorAll('[data-lang-switch]').forEach(btn => {
      btn.classList.toggle('is-active', btn.dataset.langSwitch === cur);
    });
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const val = t(el.dataset.i18n);
      if (val != null) el.textContent = val;
    });
  };
  update();
  document.addEventListener('lang:change', update);
}
