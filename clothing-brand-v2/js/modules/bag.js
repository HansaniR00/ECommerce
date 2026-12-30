/* ==========================================================================
   KÉVOR — Shopping Bag Module (`clothing_v2_cart`)
   ========================================================================== */

import { V2_CONFIG } from '../config.js';
import { V2Storage } from '../services/storage.js';
import { V2Catalogue } from '../services/catalogue-service.js';
import { formatMoney, esc, FALLBACK_IMG, toast, trapFocus, releaseFocus } from '../utils/helpers.js';
import { V2_ICONS } from '../components/icons.js';

class BagManager {
  constructor() {
    this.items = V2Storage.get(V2_CONFIG.storageKeys.cart, []);
    this.promo = null;
    this.isOpen = false;
  }

  count() { return this.items.reduce((s, i) => s + i.qty, 0); }
  subtotal() { return this.items.reduce((s, i) => s + i.price * i.qty, 0); }

  discount(code = this.promo) {
    if (!code) return 0;
    const rule = V2_CONFIG.promoCodes[code.toUpperCase()];
    if (!rule) return 0;
    const sub = this.subtotal();
    if (rule.minSubtotal && sub < rule.minSubtotal) return 0;
    return rule.type === 'percent' ? Math.round((sub * rule.value) / 100) : Math.min(sub, rule.value);
  }

  shipping(method = 'standard') {
    const sub = this.subtotal();
    if (!sub) return 0;
    if (method === 'express') return V2_CONFIG.shipping.expressFee;
    return sub >= V2_CONFIG.shipping.freeThreshold ? 0 : V2_CONFIG.shipping.standardFee;
  }

  totals(method = 'standard') {
    const subtotal = this.subtotal();
    const discount = this.discount();
    const delivery = this.shipping(method);
    const total = Math.max(0, subtotal - discount + delivery);
    const remain = Math.max(0, V2_CONFIG.shipping.freeThreshold - subtotal);
    const pct = Math.min(100, Math.round((subtotal / V2_CONFIG.shipping.freeThreshold) * 100));
    return { subtotal, discount, delivery, total, remain, pct };
  }

  persist() {
    V2Storage.set(V2_CONFIG.storageKeys.cart, this.items);
    this.sync();
  }

  add(productId, colour, size, qty = 1, { open = true } = {}) {
    const p = V2Catalogue.byId(productId);
    if (!p) return false;
    const colObj = p.colours.find((c) => c.name.toLowerCase() === String(colour).toLowerCase()) || p.colours[0];
    const colName = colObj.name;
    const sz = size || p.sizes[0];
    const max = V2Catalogue.stockOf(p, colName, sz);
    if (max <= 0) {
      toast('Selected size & colour is out of stock.', { type: 'error' });
      return false;
    }
    const key = `${p.id}__${colName}__${sz}`;
    const existing = this.items.find((i) => i.key === key);
    const next = (existing ? existing.qty : 0) + qty;
    if (next > max) {
      toast(`Only ${max} left in stock for ${colName} / ${sz}.`, { type: 'error' });
      return false;
    }
    if (existing) {
      existing.qty = next;
      existing.max = max;
    } else {
      this.items.push({
        key, productId: p.id, slug: p.slug, name: p.name, colour: colName, size: sz,
        price: p.price, image: colObj.image || p.primaryImage, qty, max
      });
    }
    this.persist();
    if (open) this.openDrawer();
    else toast(`Added ${p.name} (${sz}) to bag.`, { actionLabel: 'Open Bag', onAction: () => this.openDrawer() });
    return true;
  }

  setDelta(key, delta) {
    const item = this.items.find((i) => i.key === key);
    if (!item) return;
    const p = V2Catalogue.byId(item.productId);
    const max = p ? V2Catalogue.stockOf(p, item.colour, item.size) : item.max || 10;
    const next = item.qty + delta;
    if (next <= 0) return this.remove(key);
    if (next > max) {
      toast(`Maximum stock (${max}) reached.`, { type: 'error' });
      return;
    }
    item.qty = next;
    item.max = max;
    this.persist();
  }

  remove(key) {
    this.items = this.items.filter((i) => i.key !== key);
    this.persist();
  }

  clear() {
    this.items = [];
    this.promo = null;
    this.persist();
  }

  applyPromo(raw) {
    const code = String(raw || '').trim().toUpperCase();
    const rule = V2_CONFIG.promoCodes[code];
    if (!rule) return { ok: false, msg: 'Invalid code. Try KEVOR10 or BLOOM15.' };
    if (rule.minSubtotal && this.subtotal() < rule.minSubtotal) {
      return { ok: false, msg: `Minimum subtotal ${formatMoney(rule.minSubtotal)} required.` };
    }
    this.promo = code;
    this.sync();
    return { ok: true, msg: `${code} applied (${rule.label}).` };
  }

  openDrawer() {
    const d = document.getElementById('v2-bag-drawer');
    const bg = document.getElementById('v2-backdrop');
    if (!d || !bg) return;
    this.renderDrawer();
    d.classList.add('is-open');
    d.setAttribute('aria-hidden', 'false');
    bg.classList.add('is-open');
    document.body.classList.add('no-scroll');
    this.isOpen = true;
    trapFocus(d);
  }

  closeDrawer() {
    const d = document.getElementById('v2-bag-drawer');
    const bg = document.getElementById('v2-backdrop');
    if (!d) return;
    d.classList.remove('is-open');
    d.setAttribute('aria-hidden', 'true');
    if (bg && !document.querySelector('.v2-drawer.is-open')) {
      bg.classList.remove('is-open');
      document.body.classList.remove('no-scroll');
    }
    this.isOpen = false;
    releaseFocus();
  }

  sync() {
    const c = this.count();
    document.querySelectorAll('[data-v2-bag-count]').forEach((el) => {
      el.textContent = String(c);
      el.setAttribute('data-count', String(c));
    });
    this.renderDrawer();
    this.renderCartPage();
  }

  renderDrawer() {
    const bar = document.getElementById('v2-bag-bar');
    const body = document.getElementById('v2-bag-body');
    const foot = document.getElementById('v2-bag-foot');
    const titleCount = document.getElementById('v2-bag-title-count');
    if (!body || !foot) return;

    const c = this.count();
    const t = this.totals();
    if (titleCount) titleCount.textContent = `(${c})`;

    if (bar) {
      bar.innerHTML = `
        <div>${t.remain === 0 && c > 0 ? '<strong>Complimentary delivery</strong> unlocked.' : `Add <strong>${formatMoney(t.remain)}</strong> for complimentary delivery.`}</div>
        <div class="v2-free-bar__track"><div class="v2-free-bar__fill" style="width:${c ? t.pct : 0}%"></div></div>`;
    }

    if (!c) {
      body.innerHTML = `<div class="v2-empty">
        <p class="kicker">Shopping Bag</p>
        <h3 class="heading-section" style="margin:8px 0 12px;">Your bag is empty</h3>
        <p class="muted" style="margin-bottom:24px;">Explore contemporary tailoring, organic jersey, and seasonal pieces.</p>
        <a href="shop.html" class="v2-btn v2-btn--solid">Explore Catalogue</a>
      </div>`;
      foot.innerHTML = '';
      return;
    }

    body.innerHTML = this.items.map((i) => `
      <article class="v2-bag-row">
        <a href="product.html?slug=${encodeURIComponent(i.slug)}" class="v2-bag-row__img">
          <img src="${esc(i.image)}" alt="${esc(i.name)}" onerror="this.src='${FALLBACK_IMG}'">
        </a>
        <div style="display:flex; flex-direction:column; justify-content:space-between;">
          <div>
            <div style="display:flex; justify-content:space-between; gap:12px;">
              <a href="product.html?slug=${encodeURIComponent(i.slug)}" style="font-weight:500; font-size:var(--fs-sm);">${esc(i.name)}</a>
              <span style="font-size:var(--fs-sm); white-space:nowrap;">${formatMoney(i.price * i.qty)}</span>
            </div>
            <p class="meta-sm" style="margin-top:2px;">${esc(i.colour)} &middot; Size ${esc(i.size)}</p>
          </div>
          <div style="display:flex; align-items:center; justify-content:space-between; margin-top:10px;">
            <div class="v2-qty">
              <button type="button" data-v2-dec="${esc(i.key)}" aria-label="Decrease">&minus;</button>
              <span>${i.qty}</span>
              <button type="button" data-v2-inc="${esc(i.key)}" aria-label="Increase"${i.qty >= i.max ? ' disabled' : ''}>+</button>
            </div>
            <div style="display:flex; gap:12px; align-items:center;">
              <button type="button" class="meta-sm" style="text-decoration:underline;" data-v2-save="${esc(i.key)}">Save</button>
              <button type="button" class="meta-sm" data-v2-rem="${esc(i.key)}" aria-label="Remove">${V2_ICONS.trash}</button>
            </div>
          </div>
        </div>
      </article>`).join('');

    foot.innerHTML = `
      <div style="display:flex; justify-content:space-between; margin-bottom:6px; font-size:var(--fs-sm);">
        <span>Subtotal</span><strong>${formatMoney(t.subtotal)}</strong>
      </div>
      <div style="display:flex; justify-content:space-between; margin-bottom:14px; font-size:var(--fs-xs); color:var(--v2-grey);">
        <span>Estimated Delivery</span><span>${t.delivery === 0 ? 'Complimentary' : formatMoney(t.delivery)}</span>
      </div>
      <a href="checkout.html" class="v2-btn v2-btn--solid v2-btn--full">Checkout &mdash; ${formatMoney(t.total)}</a>
      <a href="cart.html" style="display:block; text-align:center; margin-top:12px; font-size:var(--fs-2xs); letter-spacing:0.16em; text-transform:uppercase; color:var(--v2-grey);">View Full Shopping Bag</a>`;
  }

  renderCartPage() {
    const mount = document.getElementById('v2-cart-page');
    if (!mount) return;
    const c = this.count();
    const t = this.totals();

    if (!c) {
      mount.innerHTML = `<div class="v2-empty">
        <h2 class="heading-section" style="margin-bottom:12px;">Your shopping bag is empty</h2>
        <p class="muted" style="margin-bottom:24px;">Browse our Bloom Collection, striped linen dresses, and resort tailoring.</p>
        <a href="shop.html" class="v2-btn v2-btn--solid">Explore Shop</a>
      </div>`;
      return;
    }

    mount.innerHTML = `
      <div class="v2-split-commerce">
        <div>
          <div class="v2-free-bar" style="border:1px solid var(--v2-stone); margin-bottom:var(--sp-6);">
            <div>${t.remain === 0 ? '<strong>Complimentary delivery</strong> unlocked.' : `Add <strong>${formatMoney(t.remain)}</strong> for complimentary delivery.`}</div>
            <div class="v2-free-bar__track"><div class="v2-free-bar__fill" style="width:${t.pct}%"></div></div>
          </div>
          ${this.items.map((i) => `
            <article style="display:grid; grid-template-columns:100px 1fr auto; gap:var(--sp-5); padding-block:var(--sp-5); border-bottom:1px solid var(--v2-stone);">
              <a href="product.html?slug=${encodeURIComponent(i.slug)}" class="v2-bag-row__img"><img src="${esc(i.image)}" alt="${esc(i.name)}" onerror="this.src='${FALLBACK_IMG}'"></a>
              <div>
                <a href="product.html?slug=${encodeURIComponent(i.slug)}" class="heading-sub">${esc(i.name)}</a>
                <p class="meta-sm" style="margin-top:4px;">${esc(i.colour)} &middot; Size ${esc(i.size)} &middot; Unit ${formatMoney(i.price)}</p>
                <div style="display:flex; gap:16px; align-items:center; margin-top:14px; flex-wrap:wrap;">
                  <div class="v2-qty">
                    <button type="button" data-v2-dec="${esc(i.key)}" aria-label="Decrease">&minus;</button>
                    <span>${i.qty}</span>
                    <button type="button" data-v2-inc="${esc(i.key)}" aria-label="Increase"${i.qty >= i.max ? ' disabled' : ''}>+</button>
                  </div>
                  <button type="button" class="meta-sm" style="text-decoration:underline;" data-v2-save="${esc(i.key)}">Move to Wishlist</button>
                  <button type="button" class="meta-sm" style="text-decoration:underline;" data-v2-rem="${esc(i.key)}">Remove</button>
                </div>
              </div>
              <strong style="font-variant-numeric:tabular-nums;">${formatMoney(i.price * i.qty)}</strong>
            </article>`).join('')}
        </div>

        <aside class="v2-summary-panel">
          <h2 class="heading-section" style="font-size:1.5rem; padding-bottom:12px; border-bottom:1px solid var(--v2-stone); margin-bottom:16px;">Order Summary</h2>
          <div style="display:flex; justify-content:space-between; margin-bottom:8px;"><span>Subtotal</span><span>${formatMoney(t.subtotal)}</span></div>
          ${t.discount ? `<div style="display:flex; justify-content:space-between; margin-bottom:8px; color:var(--v2-olive);"><span>Promo (${esc(this.promo)})</span><span>&minus;${formatMoney(t.discount)}</span></div>` : ''}
          <div style="display:flex; justify-content:space-between; margin-bottom:14px;"><span>Standard Delivery</span><span>${t.delivery === 0 ? 'Complimentary' : formatMoney(t.delivery)}</span></div>
          <div style="display:flex; justify-content:space-between; padding-top:12px; border-top:1px solid var(--v2-stone); font-weight:600; font-size:var(--fs-md); margin-bottom:18px;">
            <span>Total</span><span>${formatMoney(t.total)}</span>
          </div>
          <form id="v2-cart-promo" style="display:flex; gap:8px; margin-bottom:8px;">
            <input type="text" id="v2-cart-promo-in" class="v2-input" placeholder="Code (KEVOR10 / BLOOM15)" value="${esc(this.promo || '')}">
            <button type="submit" class="v2-btn v2-btn--outline v2-btn--sm">Apply</button>
          </form>
          <p id="v2-cart-promo-msg" class="meta-sm" style="margin-bottom:18px;"></p>
          <a href="checkout.html" class="v2-btn v2-btn--solid v2-btn--full">Proceed to Checkout</a>
        </aside>
      </div>`;

    const pf = document.getElementById('v2-cart-promo');
    if (pf) {
      pf.addEventListener('submit', (e) => {
        e.preventDefault();
        const res = this.applyPromo(document.getElementById('v2-cart-promo-in')?.value);
        const msg = document.getElementById('v2-cart-promo-msg');
        if (msg) {
          msg.textContent = res.msg;
          msg.style.color = res.ok ? 'var(--v2-olive)' : 'var(--v2-error)';
        }
      });
    }
  }
}

export const V2Bag = new BagManager();
