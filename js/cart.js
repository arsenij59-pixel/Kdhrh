import { storage } from './utils.js';
import { SHOP_ITEMS } from './data.js';

const KEY = 'zerna_cart';

export function getCart() { return storage.get(KEY, []); }
function save(cart) { storage.set(KEY, cart); }

export function addToCart(id, qty = 1) {
  const cart = getCart();
  const existing = cart.find(i => i.id === id);
  if (existing) existing.qty += qty;
  else cart.push({ id, qty });
  save(cart);
  return cart;
}

export function updateQty(id, qty) {
  const cart = getCart();
  const item = cart.find(i => i.id === id);
  if (!item) return cart;
  if (qty <= 0) return removeFromCart(id);
  item.qty = qty;
  save(cart);
  return cart;
}

export function removeFromCart(id) {
  save(getCart().filter(i => i.id !== id));
  return getCart();
}

export function clearCart() { save([]); }

export function getCartLines() {
  return getCart()
    .map(i => {
      const item = SHOP_ITEMS.find(s => s.id === i.id);
      if (!item) return null;
      return { ...i, item, lineTotal: item.price * i.qty };
    })
    .filter(Boolean);
}

export function getCartCount() {
  return getCart().reduce((s, i) => s + i.qty, 0);
}

export function getSubtotal() {
  return getCartLines().reduce((s, l) => s + l.lineTotal, 0);
}

export const DELIVERY_FEE = 7.00;
export const FREE_DELIVERY_FROM = 60.00;

export function getDeliveryFee(subtotal) {
  if (subtotal <= 0) return 0;
  return subtotal >= FREE_DELIVERY_FROM ? 0 : DELIVERY_FEE;
}
