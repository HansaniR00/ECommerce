/* ==========================================================================
   KÉVOR — Product Card Renderer & Delegated Card Interactions
   Matches Reference Image 1 Visual Hierarchy:
   1. Frameless 4:5 image (+ hover swap, top-left pill badge, top-right heart, subtle Quick Add)
   2. Rating stars + (count)
   3. Minimal title
   4. Price (+ original price)
   5. Circular colour swatches (click switches card image & active variant)
   ========================================================================== */

import { ProductService } from '../services/product-service.js';
import { Wishlist } from './wishlist.js';
import { Cart } from './cart.js';
import { formatPrice, escapeHtml, renderStars, FALLBACK_SVG_DATA } from '../utils/format.js';
import { ICONS } from '../components/icons.js';

export function renderProductCard(product) {
  const isWishlisted = Wishlist.has(product.id);
  const totalStock = ProductService.getTotalStock(product);
  const defaultColour = product.colours[0] || { name: 'Default', hex: '#171717', image: product.primaryImage };

  const badgesHtml = `
    <div class="product-card__badges">
      ${product.discountPercentage > 0 ? `<span class="badge badge--discount">&minus;${product.discountPercentage}%</span>` : ''}
      ${product.isNewArrival && product.discountPercentage === 0 ? `<span class="badge badge--new">New</span>` : ''}
      ${totalStock <= 0 ? `<span class="badge badge--soldout">Sold Out</span>` : ''}
    </div>`;

  const quickAddSizesHtml = product.sizes
    .map((size) => {
      const stock = ProductService.getVariantStock(product, defaultColour.name, size);
      return `<button type="button" class="quickadd__size-btn" data-quickadd-size="${escapeHtml(size)}"${stock <= 0 ? ' disabled' : ''}>${escapeHtml(size)}</button>`;
    })
    .join('');

  const swatchesHtml = product.colours
    .map(
      (c, idx) => `
      <button
        type="button"
        class="swatch-dot ${idx === 0 ? 'is-active' : ''}"
        style="background-color:${escapeHtml(c.hex)};"
        title="${escapeHtml(c.name)}"
        aria-label="Select colour ${escapeHtml(c.name)}"
        aria-pressed="${idx === 0 ? 'true' : 'false'}"
        data-swatch-colour="${escapeHtml(c.name)}"
        data-swatch-image="${escapeHtml(c.image || product.primaryImage)}"
      ></button>`
    )
    .join('');

  return `
    <article class="product-card" data-product-id="${escapeHtml(product.id)}" data-active-colour="${escapeHtml(defaultColour.name)}">
      <div class="product-card__media">
        ${badgesHtml}
        <button
          type="button"
          class="product-card__wishlist ${isWishlisted ? 'is-active' : ''}"
          data-wishlist-toggle="${escapeHtml(product.id)}"
          aria-label="${isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}"
          aria-pressed="${isWishlisted ? 'true' : 'false'}"
        >${ICONS.heart}</button>

        <a href="product.html?slug=${encodeURIComponent(product.slug)}" aria-label="${escapeHtml(product.name)}">
          <img
            class="product-card__img product-card__img--primary"
            src="${escapeHtml(product.primaryImage)}"
            alt="${escapeHtml(product.name)}"
            loading="lazy"
            width="900"
            height="1125"
            onerror="this.src='${FALLBACK_SVG_DATA}'"
          >
          ${
            product.secondaryImage
              ? `<img
                  class="product-card__img product-card__img--secondary"
                  src="${escapeHtml(product.secondaryImage)}"
                  alt=""
                  loading="lazy"
                  width="900"
                  height="1125"
                  onerror="this.style.display='none'"
                >`
              : ''
          }
        </a>

        ${
          totalStock > 0
            ? `<div class="product-card__quickadd" aria-label="Quick add size">
                <span class="quickadd__label">Quick Add</span>
                <div class="quickadd__sizes">${quickAddSizesHtml}</div>
              </div>`
            : ''
        }
      </div>

      <div class="product-card__info">
        <div class="product-card__rating" aria-label="Rated ${product.rating} out of 5 based on ${product.reviewCount} reviews">
          ${renderStars(product.rating)}
          <span>(${product.reviewCount})</span>
        </div>

        <a href="product.html?slug=${encodeURIComponent(product.slug)}" class="product-card__title">
          ${escapeHtml(product.name)}
        </a>

        <div class="product-card__price-row">
          <span>${formatPrice(product.price)}</span>
          ${product.originalPrice ? `<span class="product-card__price-original">${formatPrice(product.originalPrice)}</span>` : ''}
        </div>

        <div class="product-card__swatches" role="group" aria-label="Available colours">
          ${swatchesHtml}
        </div>
      </div>
    </article>`;
}

export function renderProductGrid(container, products, { emptyHtml = '' } = {}) {
  if (!container) return;
  if (!products || products.length === 0) {
    container.innerHTML =
      emptyHtml ||
      `<div class="empty-state" style="grid-column: 1 / -1;">
        <h3 class="empty-state__title">No pieces match your selection</h3>
        <p class="empty-state__text">Try broadening your filters or clearing active selections to explore the full catalogue.</p>
        <button type="button" class="btn btn--secondary btn--sm" data-reset-filters>Reset All Filters</button>
      </div>`;
    return;
  }
  container.innerHTML = products.map((p) => renderProductCard(p)).join('');
}

let cardDelegationInitialized = false;

/**
 * Single event-delegation listener for interactive swatches & Quick Add across all grids.
 */
export function initProductCardInteractions() {
  if (cardDelegationInitialized) return;
  cardDelegationInitialized = true;

  document.addEventListener('click', (event) => {
    // 1. Colour swatch switch -> updates card image, active swatch, and Quick Add stock states
    const swatchBtn = event.target.closest('.swatch-dot[data-swatch-colour]');
    if (swatchBtn) {
      event.preventDefault();
      event.stopPropagation();
      const card = swatchBtn.closest('.product-card');
      if (!card) return;
      const productId = card.getAttribute('data-product-id');
      const colourName = swatchBtn.getAttribute('data-swatch-colour');
      const nextImg = swatchBtn.getAttribute('data-swatch-image');
      card.setAttribute('data-active-colour', colourName);

      card.querySelectorAll('.swatch-dot').forEach((dot) => {
        const active = dot === swatchBtn;
        dot.classList.toggle('is-active', active);
        dot.setAttribute('aria-pressed', String(active));
      });

      const primaryImg = card.querySelector('.product-card__img--primary');
      if (primaryImg && nextImg) {
        primaryImg.src = nextImg;
      }

      const product = ProductService.getProductById(productId);
      if (product) {
        card.querySelectorAll('.quickadd__size-btn').forEach((sizeBtn) => {
          const sz = sizeBtn.getAttribute('data-quickadd-size');
          const stock = ProductService.getVariantStock(product, colourName, sz);
          sizeBtn.disabled = stock <= 0;
        });
      }
      return;
    }

    // 2. Quick Add size button -> adds selected colour + size to bag
    const quickAddBtn = event.target.closest('.quickadd__size-btn[data-quickadd-size]');
    if (quickAddBtn && !quickAddBtn.disabled) {
      event.preventDefault();
      event.stopPropagation();
      const card = quickAddBtn.closest('.product-card');
      if (!card) return;
      const productId = card.getAttribute('data-product-id');
      const colourName = card.getAttribute('data-active-colour');
      const size = quickAddBtn.getAttribute('data-quickadd-size');
      Cart.addItem(productId, colourName, size, 1, { openDrawer: true });
    }
  });
}
