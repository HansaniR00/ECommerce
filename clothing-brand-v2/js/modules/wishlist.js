/* ==========================================================================
   KÉVOR — Wishlist Module (`clothing_v2_wishlist`)
   ========================================================================== */

import { V2_CONFIG } from '../config.js';
import { V2Storage } from '../services/storage.js';
import { V2Catalogue } from '../services/catalogue-service.js';
import { V2Bag } from './bag.js';
import { formatMoney, esc, FALLBACK_IMG, toast } from '../utils/helpers.js';
import { V2_ICONS } from '../components/icons.js';

class WishlistManager {
  constructor() {
    this.ids = V2Storage.get(V2_CONFIG.storageKeys.wishlist, []);
  }
  has(id) { return this.ids.includes(id); }
  count() { return this.ids.length; }

  save() {
    V2Storage.set(V2_CONFIG.storageKeys.wishlist, this.ids);
    this.sync();
  }

  add(id, { silent = false } = {}) {
    if (!this.has(id)) {
      this.ids.unshift(id);
      this.save();
      if (!silent) toast('Saved to wishlist.');
    }
  }

  remove(id, { silent = false } = {}) {
    if (this.has(id)) {
      this.ids = this.ids.filter((x) => x !== id);
      this.save();
      if (!silent) toast('Removed from wishlist.');
    }
  }

  toggle(id) {
    if (this.has(id)) this.remove(id);
    else this.add(id);
  }

  sync() {
    const c = this.count();
    document.querySelectorAll('[data-v2-wish-count]').forEach((el) => {
      el.textContent = String(c);
      el.setAttribute('data-count', String(c));
    });
    document.querySelectorAll('[data-v2-wish]').forEach((btn) => {
      const active = this.has(btn.getAttribute('data-v2-wish'));
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });
    this.renderPage();
  }

  renderPage() {
    const mount = document.getElementById('v2-wishlist-page');
    if (!mount) return;
    const list = this.ids.map((id) => V2Catalogue.byId(id)).filter(Boolean);
    const label = document.getElementById('v2-wishlist-count-label');
    if (label) label.textContent = `${list.length} saved ${list.length === 1 ? 'piece' : 'pieces'}`;

    if (!list.length) {
      mount.innerHTML = `<div class="v2-empty">
        <h2 class="heading-section" style="margin-bottom:10px;">Your wishlist is empty</h2>
        <p class="muted" style="margin-bottom:24px;">Bookmark pieces you love to revisit or move directly into your shopping bag.</p>
        <a href="shop.html" class="v2-btn v2-btn--solid">Explore Catalogue</a>
      </div>`;
      return;
    }

    mount.innerHTML = `<div class="v2-grid">${list.map((p) => {
      const stock = V2Catalogue.totalStock(p);
      const col = p.colours[0].name;
      const sz = p.sizes.find((s) => V2Catalogue.stockOf(p, col, s) > 0) || p.sizes[0];
      return `
        <article class="v2-card">
          <div class="v2-card__media">
            <button type="button" class="v2-card__wish is-active" data-v2-wish="${esc(p.id)}" aria-label="Remove from wishlist">${V2_ICONS.heart}</button>
            <a href="product.html?slug=${encodeURIComponent(p.slug)}">
              <img class="v2-card__img v2-card__img--main" src="${esc(p.primaryImage)}" alt="${esc(p.name)}" loading="lazy" onerror="this.src='${FALLBACK_IMG}'">
            </a>
          </div>
          <div class="v2-card__body">
            <span class="v2-card__cat">${esc(p.collection)} &middot; ${esc(p.category)}</span>
            <div class="v2-card__row">
              <a href="product.html?slug=${encodeURIComponent(p.slug)}" class="v2-card__title">${esc(p.name)}</a>
              <span class="v2-card__price">${formatMoney(p.price)}</span>
            </div>
            <button type="button" class="v2-btn v2-btn--solid v2-btn--sm v2-btn--full" style="margin-top:10px;" data-v2-move-bag="${esc(p.id)}" data-col="${esc(col)}" data-sz="${esc(sz)}"${stock <= 0 ? ' disabled' : ''}>
              ${stock > 0 ? `Move to Bag (${esc(sz)})` : 'Sold Out'}
            </button>
          </div>
        </article>`;
    }).join('')}</div>`;

    mount.querySelectorAll('[data-v2-move-bag]').forEach((b) => {
      b.addEventListener('click', () => {
        const id = b.getAttribute('data-v2-move-bag');
        if (V2Bag.add(id, b.getAttribute('data-col'), b.getAttribute('data-sz'), 1, { open: true })) {
          this.remove(id, { silent: true });
        }
      });
    });
  }
}

export const V2Wishlist = new WishlistManager();
