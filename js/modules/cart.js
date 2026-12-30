/* ==========================================================================
   KÉVOR — Shopping Bag Module (State, Stock Validation, Drawer & Cart Page)
   ========================================================================== */

import { CONFIG } from '../config.js';
import { StorageService } from '../services/storage-service.js';
import { ProductService } from '../services/product-service.js';
import { formatPrice, escapeHtml, FALLBACK_SVG_DATA } from '../utils/format.js';
import { showToast, trapFocus, releaseFocus } from '../utils/dom.js';
import { ICONS } from '../components/icons.js';

class CartModule {
  constructor() {
    this.items = StorageService.get(CONFIG.storageKeys.cart, []);
    this.promoCode = null;
    this.isOpen = false;
  }

  getItems() {
    return this.items;
  }

  getItemCount() {
    return this.items.reduce((sum, item) => sum + item.quantity, 0);
  }

  getSubtotal() {
    return this.items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  }

  getDiscountAmount(promoCodeKey = this.promoCode) {
    if (!promoCodeKey) return 0;
    const promo = CONFIG.promoCodes[promoCodeKey.toUpperCase()];
    if (!promo) return 0;
    const subtotal = this.getSubtotal();
    if (promo.minSubtotal && subtotal < promo.minSubtotal) return 0;
    if (promo.type === 'percent') {
      return Math.round((subtotal * promo.value) / 100);
    }
    return Math.min(subtotal, promo.value);
  }

  getDeliveryFee(method = 'standard') {
    const subtotal = this.getSubtotal();
    if (subtotal === 0) return 0;
    if (method === 'express') return CONFIG.shipping.expressFee;
    return subtotal >= CONFIG.shipping.freeThreshold ? 0 : CONFIG.shipping.standardFee;
  }

  getTotals({ deliveryMethod = 'standard', promoCode = this.promoCode } = {}) {
    const subtotal = this.getSubtotal();
    const discount = this.getDiscountAmount(promoCode);
    const delivery = this.getDeliveryFee(deliveryMethod);
    const total = Math.max(0, subtotal - discount + delivery);
    const remainingForFree = Math.max(0, CONFIG.shipping.freeThreshold - subtotal);
    const freeProgress = Math.min(100, Math.round((subtotal / CONFIG.shipping.freeThreshold) * 100));
    return { subtotal, discount, delivery, total, remainingForFree, freeProgress };
  }

  save() {
    StorageService.set(CONFIG.storageKeys.cart, this.items);
    this.syncUI();
    window.dispatchEvent(new CustomEvent('kora:cart-updated', { detail: { count: this.getItemCount() } }));
  }

  addItem(productId, colourName, size, quantity = 1, { openDrawer = true } = {}) {
    const product = ProductService.getProductById(productId);
    if (!product) return false;

    const colourObj =
      product.colours.find((c) => c.name.toLowerCase() === String(colourName).toLowerCase()) ||
      product.colours[0];
    const resolvedColour = colourObj ? colourObj.name : 'Default';
    const resolvedSize = size || product.sizes[0] || 'One Size';

    const maxStock = ProductService.getVariantStock(product, resolvedColour, resolvedSize);
    if (maxStock <= 0) {
      showToast('This size & colour is currently out of stock.', { type: 'error' });
      return false;
    }

    const key = `${product.id}__${resolvedColour}__${resolvedSize}`;
    const existing = this.items.find((i) => i.key === key);
    const nextQty = (existing ? existing.quantity : 0) + quantity;

    if (nextQty > maxStock) {
      showToast(`Only ${maxStock} left in stock for ${resolvedColour} / ${resolvedSize}.`, { type: 'error' });
      return false;
    }

    if (existing) {
      existing.quantity = nextQty;
      existing.maxStock = maxStock;
    } else {
      this.items.push({
        key,
        productId: product.id,
        slug: product.slug,
        name: product.name,
        colour: resolvedColour,
        colourHex: colourObj ? colourObj.hex : '#171717',
        size: resolvedSize,
        price: product.price,
        originalPrice: product.originalPrice,
        image: (colourObj && colourObj.image) || product.primaryImage,
        quantity,
        maxStock
      });
    }

    this.save();

    if (openDrawer) {
      this.openDrawer();
    } else {
      showToast(`Added ${product.name} (${resolvedSize}) to your bag.`, {
        type: 'success',
        actionLabel: 'View Bag',
        onAction: () => this.openDrawer()
      });
    }
    return true;
  }

  updateQuantity(key, delta) {
    const item = this.items.find((i) => i.key === key);
    if (!item) return;

    const product = ProductService.getProductById(item.productId);
    const maxStock = product
      ? ProductService.getVariantStock(product, item.colour, item.size)
      : item.maxStock || 10;

    const nextQty = item.quantity + delta;
    if (nextQty <= 0) {
      this.removeItem(key);
      return;
    }
    if (nextQty > maxStock) {
      showToast(`Maximum available stock (${maxStock}) reached.`, { type: 'error' });
      return;
    }

    item.quantity = nextQty;
    item.maxStock = maxStock;
    this.save();
  }

  removeItem(key) {
    const removed = this.items.find((i) => i.key === key);
    this.items = this.items.filter((i) => i.key !== key);
    this.save();
    if (removed) {
      showToast(`Removed ${removed.name} from bag.`);
    }
  }

  clear() {
    this.items = [];
    this.promoCode = null;
    this.save();
  }

  applyPromo(code) {
    const normalized = String(code || '').trim().toUpperCase();
    if (!normalized) {
      this.promoCode = null;
      this.syncUI();
      return { valid: false, message: 'Please enter a promotional code.' };
    }
    const promo = CONFIG.promoCodes[normalized];
    if (!promo) {
      return { valid: false, message: 'Invalid promotional code. Try KEVOR10 or WELCOME15.' };
    }
    if (promo.minSubtotal && this.getSubtotal() < promo.minSubtotal) {
      return {
        valid: false,
        message: `Requires a minimum subtotal of ${formatPrice(promo.minSubtotal)}.`
      };
    }
    this.promoCode = normalized;
    this.syncUI();
    return { valid: true, message: `Code ${normalized} applied (${promo.label}).` };
  }

  openDrawer() {
    const drawer = document.getElementById('bag-drawer');
    const backdrop = document.getElementById('drawer-backdrop');
    if (!drawer || !backdrop) return;
    this.renderDrawer();
    drawer.classList.add('is-open');
    drawer.setAttribute('aria-hidden', 'false');
    backdrop.classList.add('is-open');
    document.body.classList.add('no-scroll');
    this.isOpen = true;
    trapFocus(drawer);
  }

  closeDrawer() {
    const drawer = document.getElementById('bag-drawer');
    const backdrop = document.getElementById('drawer-backdrop');
    if (!drawer) return;
    drawer.classList.remove('is-open');
    drawer.setAttribute('aria-hidden', 'true');
    if (backdrop && !document.querySelector('.drawer.is-open')) {
      backdrop.classList.remove('is-open');
      document.body.classList.remove('no-scroll');
    }
    this.isOpen = false;
    releaseFocus();
  }

  syncUI() {
    const count = this.getItemCount();
    document.querySelectorAll('[data-bag-count]').forEach((el) => {
      el.textContent = el.hasAttribute('data-bag-parens') ? `(${count})` : String(count);
      el.setAttribute('data-count', String(count));
    });
    this.renderDrawer();
    this.renderCartPage();
  }

  renderDrawer() {
    const body = document.getElementById('bag-drawer-body');
    const footer = document.getElementById('bag-drawer-footer');
    const meter = document.getElementById('bag-shipping-meter');
    const countLabel = document.getElementById('bag-drawer-count');
    if (!body || !footer) return;

    const count = this.getItemCount();
    if (countLabel) {
      countLabel.textContent = `(${count} ${count === 1 ? 'Item' : 'Items'})`;
    }

    const totals = this.getTotals();

    if (meter) {
      if (count === 0) {
        meter.innerHTML = `<p class="shipping-meter__text">Complimentary delivery on orders above <strong>${formatPrice(CONFIG.shipping.freeThreshold)}</strong>.</p>
          <div class="shipping-meter__track"><div class="shipping-meter__fill" style="width:0%"></div></div>`;
        meter.classList.remove('is-unlocked');
      } else if (totals.remainingForFree === 0) {
        meter.innerHTML = `<p class="shipping-meter__text">You have unlocked <strong>complimentary standard delivery</strong>.</p>
          <div class="shipping-meter__track"><div class="shipping-meter__fill" style="width:100%"></div></div>`;
        meter.classList.add('is-unlocked');
      } else {
        meter.innerHTML = `<p class="shipping-meter__text">Add <strong>${formatPrice(totals.remainingForFree)}</strong> more for complimentary delivery.</p>
          <div class="shipping-meter__track"><div class="shipping-meter__fill" style="width:${totals.freeProgress}%"></div></div>`;
        meter.classList.remove('is-unlocked');
      }
    }

    if (count === 0) {
      body.innerHTML = `
        <div class="empty-state">
          <div class="empty-state__icon">${ICONS.bag}</div>
          <h3 class="empty-state__title">Your bag is empty</h3>
          <p class="empty-state__text">Explore our curated essentials, tailored silhouettes, and seasonal pieces.</p>
          <a href="shop.html" class="btn btn--primary">Explore Shop</a>
        </div>`;
      footer.innerHTML = '';
      return;
    }

    body.innerHTML = `<div class="bag-items">${this.items
      .map(
        (item) => `
      <article class="bag-item" data-bag-key="${escapeHtml(item.key)}">
        <a href="product.html?slug=${encodeURIComponent(item.slug)}" class="bag-item__img">
          <img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.name)}" onerror="this.src='${FALLBACK_SVG_DATA}'">
        </a>
        <div class="bag-item__details">
          <div>
            <div class="bag-item__top">
              <a href="product.html?slug=${encodeURIComponent(item.slug)}" class="bag-item__title">${escapeHtml(item.name)}</a>
              <span class="bag-item__price">${formatPrice(item.price * item.quantity)}</span>
            </div>
            <p class="bag-item__meta">${escapeHtml(item.colour)} &middot; Size ${escapeHtml(item.size)}</p>
          </div>
          <div class="bag-item__controls">
            <div class="qty-stepper" aria-label="Quantity">
              <button type="button" class="qty-stepper__btn" data-bag-dec="${escapeHtml(item.key)}" aria-label="Decrease quantity">&minus;</button>
              <span class="qty-stepper__value">${item.quantity}</span>
              <button type="button" class="qty-stepper__btn" data-bag-inc="${escapeHtml(item.key)}" aria-label="Increase quantity"${item.quantity >= item.maxStock ? ' disabled' : ''}>+</button>
            </div>
            <div class="bag-item__actions">
              <button type="button" class="bag-item__action-btn" data-bag-move-wishlist="${escapeHtml(item.key)}">Save</button>
              <button type="button" class="bag-item__action-btn" data-bag-remove="${escapeHtml(item.key)}" aria-label="Remove item">${ICONS.trash}</button>
            </div>
          </div>
        </div>
      </article>`
      )
      .join('')}</div>`;

    footer.innerHTML = `
      <div class="bag-summary__row">
        <span>Subtotal</span>
        <strong>${formatPrice(totals.subtotal)}</strong>
      </div>
      <div class="bag-summary__row">
        <span>Estimated Delivery</span>
        <span>${totals.delivery === 0 ? 'Complimentary' : formatPrice(totals.delivery)}</span>
      </div>
      <p class="bag-summary__note">Taxes included. Promotional codes can be applied at checkout.</p>
      <div class="bag-summary__links">
        <a href="checkout.html" class="btn btn--primary btn--full">Checkout &mdash; ${formatPrice(totals.total)}</a>
        <a href="cart.html" class="bag-summary__view-link">View Full Shopping Bag</a>
      </div>`;
  }

  renderCartPage() {
    const container = document.getElementById('cart-page-content');
    if (!container) return;

    const count = this.getItemCount();
    const totals = this.getTotals();

    if (count === 0) {
      container.innerHTML = `
        <div class="empty-state">
          <div class="empty-state__icon">${ICONS.bag}</div>
          <h2 class="empty-state__title">Your shopping bag is currently empty</h2>
          <p class="empty-state__text">Discover timeless essentials crafted for everyday longevity.</p>
          <a href="shop.html" class="btn btn--primary">Continue Shopping</a>
        </div>`;
      return;
    }

    container.innerHTML = `
      <div class="commerce-layout">
        <div>
          <div class="shipping-meter ${totals.remainingForFree === 0 ? 'is-unlocked' : ''}" style="margin-bottom: var(--space-6); border: 1px solid var(--color-border);">
            <p class="shipping-meter__text">
              ${
                totals.remainingForFree === 0
                  ? 'You have unlocked <strong>complimentary standard delivery</strong>.'
                  : `Add <strong>${formatPrice(totals.remainingForFree)}</strong> more for complimentary delivery.`
              }
            </p>
            <div class="shipping-meter__track"><div class="shipping-meter__fill" style="width:${totals.freeProgress}%"></div></div>
          </div>

          <div class="cart-page-list">
            ${this.items
              .map(
                (item) => `
              <article class="cart-page-item">
                <a href="product.html?slug=${encodeURIComponent(item.slug)}" class="cart-page-item__img">
                  <img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.name)}" onerror="this.src='${FALLBACK_SVG_DATA}'">
                </a>
                <div>
                  <a href="product.html?slug=${encodeURIComponent(item.slug)}" class="heading-sm" style="display:block; margin-bottom: 4px;">${escapeHtml(item.name)}</a>
                  <p class="body-sm">Colour: ${escapeHtml(item.colour)} &nbsp;&middot;&nbsp; Size: ${escapeHtml(item.size)}</p>
                  <p class="caption" style="margin-top: 4px;">Unit Price: ${formatPrice(item.price)}</p>
                  <div style="display:flex; align-items:center; gap: var(--space-5); margin-top: var(--space-4); flex-wrap:wrap;">
                    <div class="qty-stepper">
                      <button type="button" class="qty-stepper__btn" data-bag-dec="${escapeHtml(item.key)}" aria-label="Decrease quantity">&minus;</button>
                      <span class="qty-stepper__value">${item.quantity}</span>
                      <button type="button" class="qty-stepper__btn" data-bag-inc="${escapeHtml(item.key)}" aria-label="Increase quantity"${item.quantity >= item.maxStock ? ' disabled' : ''}>+</button>
                    </div>
                    <button type="button" class="bag-item__action-btn" data-bag-move-wishlist="${escapeHtml(item.key)}">Move to Wishlist</button>
                    <button type="button" class="bag-item__action-btn" data-bag-remove="${escapeHtml(item.key)}">Remove</button>
                  </div>
                </div>
                <div style="text-align:right;">
                  <strong style="font-variant-numeric: tabular-nums;">${formatPrice(item.price * item.quantity)}</strong>
                  ${item.originalPrice ? `<div class="product-card__price-original">${formatPrice(item.originalPrice * item.quantity)}</div>` : ''}
                </div>
              </article>`
              )
              .join('')}
          </div>

          <div style="margin-top: var(--space-6);">
            <a href="shop.html" class="btn btn--ghost">Continue Shopping</a>
          </div>
        </div>

        <aside class="summary-box">
          <h2 class="summary-box__title">Order Summary</h2>
          <div class="bag-summary__row">
            <span>Subtotal (${count} ${count === 1 ? 'item' : 'items'})</span>
            <span>${formatPrice(totals.subtotal)}</span>
          </div>
          ${
            totals.discount > 0
              ? `<div class="bag-summary__row" style="color: var(--color-success);">
                  <span>Discount (${escapeHtml(this.promoCode)})</span>
                  <span>&minus;${formatPrice(totals.discount)}</span>
                </div>`
              : ''
          }
          <div class="bag-summary__row">
            <span>Standard Delivery</span>
            <span>${totals.delivery === 0 ? 'Complimentary' : formatPrice(totals.delivery)}</span>
          </div>
          <div class="bag-summary__row bag-summary__row--total">
            <span>Estimated Total</span>
            <span>${formatPrice(totals.total)}</span>
          </div>

          <form class="promo-form" id="cart-promo-form" novalidate>
            <label for="cart-promo-input" class="sr-only">Promotional code</label>
            <input type="text" id="cart-promo-input" class="form-input" placeholder="Promo code (e.g. KEVOR10)" value="${escapeHtml(this.promoCode || '')}">
            <button type="submit" class="btn btn--secondary btn--sm">Apply</button>
          </form>
          <p id="cart-promo-msg" class="caption" style="margin-bottom: var(--space-5);"></p>

          <a href="checkout.html" class="btn btn--primary btn--full">Proceed to Checkout</a>
          <p class="caption text-center" style="margin-top: var(--space-4);">Complimentary 30-day returns & exchanges on unworn items.</p>
        </aside>
      </div>`;

    const promoForm = document.getElementById('cart-promo-form');
    if (promoForm) {
      promoForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const input = document.getElementById('cart-promo-input');
        const res = this.applyPromo(input ? input.value : '');
        const msg = document.getElementById('cart-promo-msg');
        if (msg) {
          msg.textContent = res.message;
          msg.style.color = res.valid ? 'var(--color-success)' : 'var(--color-error)';
        }
      });
    }
  }
}

export const Cart = new CartModule();
