import { storage } from './utils.js';

const KEY = 'zerna_bookings';

export function createBooking({ user, name, phone, date, time, guests, wish, comment }) {
  const all = storage.get(KEY, []);
  const booking = {
    id: 'bk_' + Date.now().toString(36) + Math.random().toString(36).slice(2, 5).toUpperCase(),
    userId: user?.id || null,
    name, phone, date, time, guests, wish, comment,
    status: 'pending',
    createdAt: new Date().toISOString()
  };
  all.push(booking);
  storage.set(KEY, all);
  return booking;
}

export function getBookings(userId) {
  return storage.get(KEY, [])
    .filter(b => b.userId === userId)
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
}

export function cancelBooking(id) {
  const all = storage.get(KEY, []);
  const idx = all.findIndex(b => b.id === id);
  if (idx === -1) return false;
  all[idx].status = 'cancelled';
  storage.set(KEY, all);
  return true;
}

/* События (запись на афишу) — упрощённая модель, тоже в storage */
const EV_KEY = 'zerna_event_signups';
export function signupEvent({ user, eventId, eventTitle, name, phone }) {
  const all = storage.get(EV_KEY, []);
  all.push({
    id: 'ev_' + Date.now().toString(36),
    userId: user?.id || null,
    eventId, eventTitle, name, phone,
    createdAt: new Date().toISOString()
  });
  storage.set(EV_KEY, all);
  return true;
}
