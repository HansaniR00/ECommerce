/* ==========================================================================
   KÉVOR — Editorial 3:4 Product Card Renderer & Delegated Events
   ========================================================================== */

import { V2Catalogue } from '../services/catalogue-service.js';
import { V2Wishlist } from './wishlist.js';
import { V2Bag } from './bag.js';
import { formatMoney, esc, FALLBACK_IMG } from '../utils/helpers.js';
import { V2_ICONS } from '../components/icons.js';

export function renderCard(p) {
  const wish = V2Wishlist.has(p.id);
  const total = V2Catalogue.totalStock(p);
  const defCol = p.colours[0];

  return `
    <article class="v2-card" data-pid="${esc(p.id)}" data-col="${esc(defCol.name)}">
      <div class="v2-card__media">
        <div class="v2-card__tags">
          ${p.discount > 0 ? `<span class="v2-tag-flag v2-tag-flag--sale">&minus;${p.discount}%</span>` : ''}
          ${p.isNew && !p.discount ? `<span class="v2-tag-flag v2-tag-flag--new">New</span>` : ''}
          ${total <= 0 ? `<span class="v2-tag-flag v2-tag-flag--sold">Sold Out</span>` : ''}
        </div>
        <button type="button" class="v2-card__wish ${wish ? 'is-active' : ''}" data-v2-wish="${esc(p.id)}" aria-label="Toggle wishlist" aria-pressed="${wish}">${V2_ICONS.heart}</button>
        <a href="product.html?slug=${encodeURIComponent(p.slug)}" aria-label="${esc(p.name)}">
          <img class="v2-card__img v2-card__img--main" src="${esc(p.primaryImage)}" alt="${esc(p.name)}" loading="lazy" width="900" height="1200" onerror="this.src='${FALLBACK_IMG}'">
          ${p.secondaryImage ? `<img class="v2-card__img v2-card__img--alt" src="${esc(p.secondaryImage)}" alt="" loading="lazy" width="900" height="1200" onerror="this.style.display='none'">` : ''}
        </a>
        ${total > 0 ? `
          <div class="v2-card__quick">
            <span class="v2-quick__title">Quick Add &mdash; Size</span>
            <div class="v2-quick__sizes">
              ${p.sizes.map((sz) => {
                const st = V2Catalogue.stockOf(p, defCol.name, sz);
                return `<button type="button" class="v2-quick__btn" data-v2-quick="${esc(sz)}"${st <= 0 ? ' disabled' : ''}>${esc(sz)}</button>`;
              }).join('')}
            </div>
          </div>` : ''}
      </div>

      <div class="v2-card__body">
        <span class="v2-card__cat">${esc(p.collection)} &middot; ${esc(p.category)}</span>
        <div class="v2-card__row">
          <a href="product.html?slug=${encodeURIComponent(p.slug)}" class="v2-card__title">${esc(p.name)}</a>
          <div class="v2-card__price">
            <span>${formatMoney(p.price)}</span>
            ${p.originalPrice ? `<span class="v2-card__orig">${formatMoney(p.originalPrice)}</span>` : ''}
          </div>
        </div>
        <div class="v2-card__foot">
          <div class="v2-swatches" role="group" aria-label="Colours">
            ${p.colours.map((c, idx) => `
              <button type="button" class="v2-swatch ${idx === 0 ? 'is-active' : ''}" style="background:${esc(c.hex)};" title="${esc(c.name)}" aria-label="${esc(c.name)}" data-v2-swatch="${esc(c.name)}" data-v2-img="${esc(c.image || p.primaryImage)}"></button>
            `).join('')}
          </div>
          <span class="v2-card__avail ${total <= 0 ? 'v2-card__avail--out' : ''}">${total > 0 ? 'In Stock' : 'Sold Out'}</span>
        </div>
      </div>
    </article>`;
}

export function mountGrid(el, products) {
  if (!el) return;
  if (!products.length) {
    el.innerHTML = `<div class="v2-empty" style="grid-column:1/-1;">
      <h3 class="heading-section">No pieces match your filters</h3>
      <p class="muted" style="margin:8px 0 22px;">Clear one or more filters to explore the full KÉVOR archive.</p>
      <button type="button" class="v2-btn v2-btn--outline v2-btn--sm" data-v2-reset>Reset Filters</button>
    </div>`;
    return;
  }
  el.innerHTML = products.map(renderCard).join('');
}

let bound = false;
export function initCardDelegation() {
  if (bound) return;
  bound = true;
  document.addEventListener('click', (e) => {
    const sw = e.target.closest('[data-v2-swatch]');
    if (sw) {
      e.preventDefault();
      const card = sw.closest('.v2-card');
      const pid = card.getAttribute('data-pid');
      const col = sw.getAttribute('data-v2-swatch');
      const img = sw.getAttribute('data-v2-img');
      card.setAttribute('data-col', col);
      card.querySelectorAll('.v2-swatch').forEach((s) => s.classList.toggle('is-active', s === sw));
      const mainImg = card.querySelector('.v2-card__img--main');
      if (mainImg && img) mainImg.src = img;
      const p = V2Catalogue.byId(pid);
      if (p) {
        card.querySelectorAll('[data-v2-quick]').forEach((b) => {
          b.disabled = V2Catalogue.stockOf(p, col, b.getAttribute('data-v2-quick')) <= 0;
        });
      }
      return;
    }

    const q = e.target.closest('[data-v2-quick]');
    if (q && !q.disabled) {
      e.preventDefault();
      const card = q.closest('.v2-card');
      V2Bag.add(card.getAttribute('data-pid'), card.getAttribute('data-col'), q.getAttribute('data-v2-quick'), 1, { open: true });
    }
  });
}
