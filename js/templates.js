import { formatBYN, esc } from './utils.js';

export function menuCard(item) {
  const badge = item.badge ? `<span class="menu-card__badge">${esc(item.badge)}</span>` : '';
  return `
    <article class="menu-card" data-item-id="${esc(item.id)}">
      <div class="menu-card__media">
        ${badge}
        <img src="${esc(item.image)}" alt="${esc(item.name)}" loading="lazy" decoding="async">
      </div>
      <div class="menu-card__body">
        <div class="menu-card__meta">
          <span class="menu-card__category">${esc(item.category)}</span>
        </div>
        <h3 class="menu-card__title">${esc(item.name)}</h3>
        <p class="menu-card__desc">${esc(item.description)}</p>
        <div class="menu-card__footer">
          <div class="menu-card__price">${formatBYN(item.price)}</div>
          <button type="button" class="menu-card__fav" aria-label="Добавить в избранное" data-fav="${esc(item.id)}">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M12 21s-7-5-7-11a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 6-7 11-7 11z"/>
            </svg>
          </button>
        </div>
      </div>
    </article>
  `;
}

export function reviewCard(r) {
  const stars = Array.from({ length: r.rating }, () =>
    `<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2l3 6.5 7 .9-5.2 4.8 1.4 6.8L12 17.7 5.8 21l1.4-6.8L2 9.4l7-.9L12 2z"/>
    </svg>`).join('');
  return `
    <article class="review">
      <div class="review__stars" aria-label="Оценка ${r.rating} из 5">${stars}</div>
      <p class="review__text">«${esc(r.text)}»</p>
      <div class="review__author">
        <img class="review__avatar" src="${esc(r.avatar)}" alt="" loading="lazy" decoding="async">
        <div>
          <div class="review__name">${esc(r.name)}</div>
          <div class="review__date">${esc(r.date)}</div>
        </div>
      </div>
    </article>
  `;
}

export function postCard(p) {
  return `
    <article class="post">
      <div class="post__media">
        <img src="${esc(p.image)}" alt="${esc(p.title)}" loading="lazy" decoding="async">
      </div>
      <div class="post__body">
        <span class="post__tag">${esc(p.tag)}</span>
        <h3 class="post__title">${esc(p.title)}</h3>
        <p class="post__excerpt">${esc(p.excerpt)}</p>
        <a href="#" class="post__link">Читать →</a>
      </div>
    </article>
  `;
}

export function eventCard(e) {
  const price = e.price > 0 ? formatBYN(e.price) : 'Бесплатно';
  return `
    <article class="event">
      <div class="event__media">
        <img src="${esc(e.image)}" alt="${esc(e.title)}" loading="lazy" decoding="async">
      </div>
      <div class="event__body">
        <span class="event__date">${esc(e.date)}</span>
        <h3 class="event__title">${esc(e.title)}</h3>
        <p class="event__desc">${esc(e.description)}</p>
        <div class="event__footer">
          <div class="event__price">${price}</div>
          <button type="button" class="btn btn--primary btn--sm" data-book-event="${esc(e.id)}">
            Записаться
          </button>
        </div>
      </div>
    </article>
  `;
}

export function teamCard(m) {
  return `
    <article class="team-card">
      <div class="team-card__img">
        <img src="${esc(m.avatar)}" alt="${esc(m.name)}" loading="lazy">
      </div>
      <div class="team-card__body">
        <h3 class="team-card__name">${esc(m.name)}</h3>
        <div class="team-card__role">${esc(m.role)}</div>
        <p class="team-card__fact">${esc(m.fact)}</p>
      </div>
    </article>
  `;
}

export function partnerCard(p) {
  return `
    <div class="partner">
      <div class="partner__icon">${p.name.charAt(0)}</div>
      <div class="partner__name">${esc(p.name)}</div>
      <div class="partner__country">${esc(p.country)}</div>
    </div>
  `;
}

export function shopCard(item) {
  return `
    <article class="shop-item">
      <div class="shop-item__media">
        <img src="${esc(item.image)}" alt="${esc(item.name)}" loading="lazy">
      </div>
      <div class="shop-item__body">
        <h3 class="shop-item__name">${esc(item.name)}</h3>
        <p class="shop-item__desc">${esc(item.description)}</p>
        <div class="shop-item__footer">
          <div class="shop-item__price">${formatBYN(item.price)}</div>
          <button type="button" class="btn btn--primary shop-item__btn" data-add-shop="${esc(item.id)}">
            В корзину
          </button>
        </div>
      </div>
    </article>
  `;
}
