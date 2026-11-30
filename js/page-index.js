import { $, $$ } from './utils.js';
import { GALLERY, REVIEWS, EVENTS, POSTS, TEAM, PARTNERS, COFFEE_OF_DAY } from './data.js';
import { reviewCard, postCard, eventCard, teamCard, partnerCard } from './templates.js';
import { initLangSwitcher } from './i18n.js';
import {
  initStickyHeader, initMobileMenu, initReveal, initCountdown,
  updateOpenStatus, updateAuthUI, updateCartBadge
} from './ui.js';
import { validateForm, setStatus, fakeSubmit } from './forms.js';

function renderGallery() {
  const grid = $('#gallery-grid');
  if (!grid) return;
  grid.innerHTML = GALLERY.slice(0, 8).map(src =>
    `<a href="#" class="gallery__item"><img src="${src}" alt="Кофейня" loading="lazy"></a>`
  ).join('');
}

function renderReviews() {
  const grid = $('#reviews-grid');
  if (grid) grid.innerHTML = REVIEWS.map(reviewCard).join('');
}

function renderEventsPreview() {
  const grid = $('#events-preview-grid');
  if (!grid) return;
  grid.innerHTML = EVENTS.slice(0, 3).map(eventCard).join('');
  bindEventSignup(grid);
}

function renderBlog() {
  const grid = $('#blog-grid');
  if (grid) grid.innerHTML = POSTS.map(postCard).join('');
}

function renderTeam() {
  const grid = $('#team-grid');
  if (grid) grid.innerHTML = TEAM.map(teamCard).join('');
}

function renderPartners() {
  const grid = $('#partners-grid');
  if (grid) grid.innerHTML = PARTNERS.map(partnerCard).join('');
}

function bindEventSignup(root) {
  $$('[data-book-event]', root).forEach(btn => {
    btn.addEventListener('click', () => {
      const user = null; // потребуется логин для записи — упрощённо
      alert('Запись на событие — после входа в кабинет. Пока это демо.');
    });
  });
}

function init() {
  initLangSwitcher();
  initStickyHeader();
  initMobileMenu();
  updateAuthUI();
  updateCartBadge();
  updateOpenStatus();
  setInterval(updateOpenStatus, 60_000);

  renderGallery();
  renderReviews();
  renderEventsPreview();
  renderBlog();
  renderTeam();
  renderPartners();

  initCountdown();
  initReveal();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
