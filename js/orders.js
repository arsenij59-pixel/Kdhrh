import { storage } from './utils.js';

const KEY = 'zerna_orders';

export function getOrders(userId) {
  return storage.get(KEY, [])
    .filter(o => o.userId === userId)
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
}

export function createOrder({ userId, user, delivery, lines, subtotal, deliveryFee, total, address }) {
  const all = storage.get(KEY, []);
  const order = {
    id: 'ord_' + Date.now().toString(36) + Math.random().toString(36).slice(2, 5).toUpperCase(),
    userId, name: user?.name || '', email: user?.email || '',
    delivery, address: address || '',
    lines: lines.map(l => ({
      id: l.item.id, name: l.item.name, qty: l.qty,
      price: l.item.price, lineTotal: l.lineTotal
    })),
    subtotal, deliveryFee, total,
    status: 'pending',
    createdAt: new Date().toISOString()
  };
  all.push(order);
  storage.set(KEY, all);
  return order;
}
