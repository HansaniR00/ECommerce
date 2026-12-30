/* ==========================================================================
   KÉVOR — Wishlist Module (Persistence, Global Sync & Dedicated Wishlist Page)
   ========================================================================== */

import { CONFIG } from '../config.js';
import { StorageService } from '../services/storage-service.js';
import { ProductService } from '../services/product-service.js';
import { formatPrice, escapeHtml, FALLBACK_SVG_DATA } from '../utils/format.js';
import { showToast } from '../utils/dom.js';
import { ICONS } from '../components/icons.js';
import { Cart } from './cart.js';

class WishlistModule {
  constructor() {
    this.ids = StorageService.get(CONFIG.storageKeys.wishlist, []);
  }

  getIds() {
    return this.ids;
  }

  getCount() {
    return this.ids.length;
  }

  has(productId) {
    return this.ids.includes(productId);
  }

  save() {
    StorageService.set(CONFIG.storageKeys.wishlist, this.ids);
    this.syncUI();
    window.dispatchEvent(new CustomEvent('kora:wishlist-updated', { detail: { count: this.getCount() } }));
  }

  add(productId, { silent = false } = {}) {
    if (!this.has(productId)) {
      this.ids.unshift(productId);
      this.save();
      if (!silent) {
        const product = ProductService.getProductById(productId);
        showToast(product ? `Saved ${product.name} to wishlist.` : 'Saved to wishlist.');
      }
    }
  }

  remove(productId, { silent = false } = {}) {
    if (this.has(productId)) {
      this.ids = this.ids.filter((id) => id !== productId);
      this.save();
      if (!silent) {
        showToast('Removed from wishlist.');
      }
    }
  }

  toggle(productId, buttonEl = null) {
    if (this.has(productId)) {
      this.remove(productId);
    } else {
      this.add(productId);
      if (buttonEl) {
        buttonEl.classList.add('is-pulsing');
        setTimeout(() => buttonEl.classList.remove('is-pulsing'), 340);
      }
    }
  }

  syncUI() {
    const count = this.getCount();
    document.querySelectorAll('[data-wishlist-count]').forEach((el) => {
      el.textContent = el.hasAttribute('data-wishlist-parens') ? `(${count})` : String(count);
      el.setAttribute('data-count', String(count));
    });

    document.querySelectorAll('[data-wishlist-toggle]').forEach((btn) => {
      const id = btn.getAttribute('data-wishlist-toggle');
      const active = this.has(id);
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
      btn.setAttribute('aria-label', active ? 'Remove from wishlist' : 'Add to wishlist');
    });

    this.renderWishlistPage();
  }

  renderWishlistPage() {
    const container = document.getElementById('wishlist-page-content');
    if (!container) return;

    const products = this.ids
      .map((id) => ProductService.getProductById(id))
      .filter(Boolean);

    const countEl = document.getElementById('wishlist-page-count');
    if (countEl) {
      countEl.textContent = `${products.length} saved ${products.length === 1 ? 'piece' : 'pieces'}`;
    }

    if (products.length === 0) {
      container.innerHTML = `
        <div class="empty-state">
          <div class="empty-state__icon">${ICONS.heart}</div>
          <h2 class="empty-state__title">Your wishlist is empty</h2>
          <p class="empty-state__text">Save pieces you love while browsing to revisit or move them to your bag anytime.</p>
          <a href="shop.html" class="btn btn--primary">Discover Collection</a>
        </div>`;
      return;
    }

    container.innerHTML = `<div class="product-grid">${products
      .map((product) => {
        const totalStock = ProductService.getTotalStock(product);
        const defaultColour = product.colours[0]?.name || 'Default';
        const firstAvailableSize =
          product.sizes.find((s) => ProductService.getVariantStock(product, defaultColour, s) > 0) ||
          product.sizes[0];
        return `
          <article class="product-card" data-product-id="${escapeHtml(product.id)}">
            <div class="product-card__media">
              <a href="product.html?slug=${encodeURIComponent(product.slug)}">
                <img class="product-card__img product-card__img--primary" src="${escapeHtml(product.primaryImage)}" alt="${escapeHtml(product.name)}" loading="lazy" onerror="this.src='${FALLBACK_SVG_DATA}'">
                ${product.secondaryImage ? `<img class="product-card__img product-card__img--secondary" src="${escapeHtml(product.secondaryImage)}" alt="" loading="lazy" onerror="this.style.display='none'">` : ''}
              </a>
              <button type="button" class="product-card__wishlist is-active" data-wishlist-toggle="${escapeHtml(product.id)}" aria-label="Remove from wishlist" aria-pressed="true">${ICONS.heart}</button>
            </div>
            <div class="product-card__info">
              <a href="product.html?slug=${encodeURIComponent(product.slug)}" class="product-card__title">${escapeHtml(product.name)}</a>
              <div class="product-card__price-row">
                <span>${formatPrice(product.price)}</span>
                ${product.originalPrice ? `<span class="product-card__price-original">${formatPrice(product.originalPrice)}</span>` : ''}
              </div>
              <p class="caption" style="margin-top:2px; color:${totalStock > 0 ? 'var(--color-success)' : 'var(--color-error)'};">
                ${totalStock > 0 ? 'In Stock' : 'Out of Stock'}
              </p>
              <div style="display:flex; gap:8px; margin-top: var(--space-3);">
                <button type="button" class="btn btn--primary btn--sm btn--full" data-move-to-bag="${escapeHtml(product.id)}" data-colour="${escapeHtml(defaultColour)}" data-size="${escapeHtml(firstAvailableSize)}"${totalStock <= 0 ? ' disabled' : ''}>
                  ${totalStock > 0 ? 'Move to Bag' : 'Sold Out'}
                </button>
              </div>
            </div>
          </article>`;
      })
      .join('')}</div>`;

    container.querySelectorAll('[data-move-to-bag]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-move-to-bag');
        const colour = btn.getAttribute('data-colour');
        const size = btn.getAttribute('data-size');
        if (Cart.addItem(id, colour, size, 1, { openDrawer: true })) {
          this.remove(id, { silent: true });
        }
      });
    });
  }
}

export const Wishlist = new WishlistModule();
