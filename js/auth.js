import { storage } from './utils.js';

const USERS_KEY = 'zerna_users';
const SESSION_KEY = 'zerna_session';

/** DEMO ONLY: пароли в localStorage. Продакшен — серверный auth. */

export function register({ email, password, name }) {
  const users = storage.get(USERS_KEY, []);
  if (users.some(u => u.email.toLowerCase() === email.trim().toLowerCase())) {
    return { ok: false };
  }
  const user = {
    id: 'u_' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
    email: email.trim(), password, name: name.trim(),
    createdAt: new Date().toISOString()
  };
  users.push(user);
  storage.set(USERS_KEY, users);
  storage.set(SESSION_KEY, { userId: user.id });
  return { ok: true, user };
}

export function login({ email, password }) {
  const user = storage.get(USERS_KEY, []).find(u =>
    u.email.toLowerCase() === email.trim().toLowerCase() && u.password === password
  );
  if (!user) return { ok: false };
  storage.set(SESSION_KEY, { userId: user.id });
  return { ok: true, user };
}

export function logout() { storage.remove(SESSION_KEY); }

export function getCurrentUser() {
  const session = storage.get(SESSION_KEY);
  if (!session) return null;
  return storage.get(USERS_KEY, []).find(u => u.id === session.userId) || null;
}
