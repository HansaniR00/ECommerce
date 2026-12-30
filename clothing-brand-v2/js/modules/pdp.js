/* ==========================================================================
   KÉVOR — Editorial Stack Product Details Controller
   ========================================================================== */

import { V2_CONFIG } from '../config.js';
import { V2Storage } from '../services/storage.js';
import { V2Catalogue } from '../services/catalogue-service.js';
import { V2Bag } from './bag.js';
import { V2Wishlist } from './wishlist.js';
import { mountGrid } from './cards.js';
import { formatMoney, esc, getParam, FALLBACK_IMG, trapFocus, releaseFocus } from '../utils/helpers.js';
import { V2_ICONS } from '../components/icons.js';

export function initV2ProductPage() {
  const mount = document.getElementById('v2-pdp-mount');
  if (!mount) return;

  const product = V2Catalogue.bySlug(getParam('slug'));
  if (!product) return;
  document.title = `${product.name} — ${V2_CONFIG.brand.name}`;
  document.body.classList.add('v2-has-sticky-pdp');

  // Recently viewed persistence
  const recent = V2Storage.get(V2_CONFIG.storageKeys.recentlyViewed, []);
  const nextRecent = [product.id, ...recent.filter((id) => id !== product.id)].slice(0, 8);
  V2Storage.set(V2_CONFIG.storageKeys.recentlyViewed, nextRecent);

  let activeCol = product.colours[0];
  let activeSz = product.sizes.find((s) => V2Catalogue.stockOf(product, activeCol.name, s) > 0) || product.sizes[0];
  let qty = 1;

  const getPlates = () => {
    const s = new Set([activeCol.image, product.primaryImage, product.secondaryImage, ...(product.gallery || [])].filter(Boolean));
    return Array.from(s);
  };

  const render = () => {
    const plates = getPlates();
    const stock = V2Catalogue.stockOf(product, activeCol.name, activeSz);
    if (qty > stock && stock > 0) qty = stock;
    if (qty < 1) qty = 1;
    const wish = V2Wishlist.has(product.id);

    mount.innerHTML = `
      <nav style="font-size:var(--fs-xs); color:var(--v2-grey); margin-bottom:var(--sp-6); display:flex; gap:8px; flex-wrap:wrap;">
        <a href="index.html">Home</a> /
        <a href="shop.html">Shop</a> /
        <a href="shop.html?collection=${encodeURIComponent(product.collection)}">${esc(product.collection)}</a> /
        <span style="color:var(--v2-charcoal);">${esc(product.name)}</span>
      </nav>

      <div class="v2-pdp__grid">
        <!-- Thumbnail Jump Rail (Desktop) -->
        <div class="v2-pdp__rail" aria-label="Jump to view">
          ${plates.map((src, idx) => `
            <button type="button" class="v2-pdp__thumb ${idx === 0 ? 'is-active' : ''}" data-jump-plate="${idx}" aria-label="View plate ${idx + 1}">
              <img src="${esc(src)}" alt="" onerror="this.src='${FALLBACK_IMG}'">
            </button>`).join('')}
        </div>

        <!-- Stacked High-Res Editorial Plates (Swipeable Carousel on Mobile) -->
        <div class="v2-pdp__plates" id="v2-pdp-plates">
          ${plates.map((src, idx) => `
            <div class="v2-pdp__plate" id="v2-plate-${idx}" data-plate-idx="${idx}">
              <img src="${esc(src)}" alt="${esc(product.name)} — view ${idx + 1}" onerror="this.src='${FALLBACK_IMG}'">
            </div>`).join('')}
        </div>

        <!-- Sticky Architectural Specification & Purchase Column -->
        <div class="v2-pdp__info">
          <span class="kicker">${esc(product.collection)} &middot; ${esc(product.category)}</span>
          <h1 class="v2-pdp__title">${esc(product.name)}</h1>

          <div class="v2-pdp__price-bar">
            <strong>${formatMoney(product.price)}</strong>
            ${product.originalPrice ? `<span class="v2-card__orig" style="font-size:var(--fs-sm);">${formatMoney(product.originalPrice)}</span>` : ''}
            ${product.discount ? `<span class="v2-tag-flag v2-tag-flag--sale">&minus;${product.discount}%</span>` : ''}
          </div>

          <p class="muted" style="margin-top:var(--sp-5); line-height:1.7;">${esc(product.description)}</p>

          <!-- Colour -->
          <div style="margin-top:var(--sp-6);">
            <div style="display:flex; justify-content:space-between; font-size:var(--fs-xs);">
              <span class="caps">Colour</span><strong>${esc(activeCol.name)}</strong>
            </div>
            <div class="v2-pdp__swatches">
              ${product.colours.map((c) => `
                <button type="button" class="v2-pdp__swatch ${c.name === activeCol.name ? 'is-active' : ''}" style="background:${esc(c.hex)};" data-pdp-col="${esc(c.name)}" aria-label="${esc(c.name)}"></button>`).join('')}
            </div>
          </div>

          <!-- Size -->
          <div style="margin-top:var(--sp-6);">
            <div style="display:flex; justify-content:space-between; font-size:var(--fs-xs);">
              <span class="caps">Size</span>
              <button type="button" id="v2-open-sg" style="text-decoration:underline; color:var(--v2-olive);">Size Guide</button>
            </div>
            <div class="v2-pdp__sizes">
              ${product.sizes.map((s) => {
                const st = V2Catalogue.stockOf(product, activeCol.name, s);
                return `<button type="button" class="v2-pdp__size ${s === activeSz ? 'is-active' : ''}" data-pdp-sz="${esc(s)}"${st <= 0 ? ' disabled' : ''}>${esc(s)}</button>`;
              }).join('')}
            </div>
          </div>

          <p style="font-size:var(--fs-xs); margin-top:14px; color:${stock > 0 ? 'var(--v2-olive)' : 'var(--v2-error)'};">
            ${stock > 0 ? `In Stock &mdash; ${stock} available in ${esc(activeCol.name)} / ${esc(activeSz)}` : 'Currently Out of Stock'}
          </p>

          <!-- Quantity & Actions -->
          <div style="display:grid; grid-template-columns:auto 1fr 48px; gap:10px; margin-top:var(--sp-5);">
            <div class="v2-qty" style="height:46px;">
              <button type="button" id="v2-qty-dec"${qty <= 1 ? ' disabled' : ''}>&minus;</button>
              <span>${qty}</span>
              <button type="button" id="v2-qty-inc"${qty >= stock || stock <= 0 ? ' disabled' : ''}>+</button>
            </div>
            <button type="button" class="v2-btn v2-btn--solid" id="v2-pdp-add"${stock <= 0 ? ' disabled' : ''}>
              ${stock > 0 ? 'Add to Bag' : 'Sold Out'}
            </button>
            <button type="button" class="v2-btn v2-btn--outline ${wish ? 'is-active' : ''}" style="padding:0;" data-v2-wish="${esc(product.id)}" aria-label="Wishlist">${V2_ICONS.heart}</button>
          </div>

          <!-- Specifications Matrix -->
          <dl class="v2-specs">
            <dt>SKU</dt><dd>${esc(product.id.toUpperCase())}</dd>
            ${Object.entries(product.specs || {}).map(([k, v]) => `<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join('')}
          </dl>

          <!-- Accordions -->
          <div class="v2-acc">
            <div class="v2-acc__item is-open">
              <button type="button" class="v2-acc__btn" aria-expanded="true"><span>Material &amp; Care</span>${V2_ICONS.chevDown}</button>
              <div class="v2-acc__panel">
                <p><strong>Composition:</strong> ${esc(product.material)}</p>
                <p style="margin-top:6px;"><strong>Care:</strong> ${esc(product.care)}</p>
              </div>
            </div>
            <div class="v2-acc__item">
              <button type="button" class="v2-acc__btn" aria-expanded="false"><span>Shipping &amp; Delivery</span>${V2_ICONS.chevDown}</button>
              <div class="v2-acc__panel">
                Complimentary standard delivery on orders above ${formatMoney(V2_CONFIG.shipping.freeThreshold)} (2–4 business days). Express next-day courier available at checkout.
              </div>
            </div>
            <div class="v2-acc__item">
              <button type="button" class="v2-acc__btn" aria-expanded="false"><span>Returns &amp; Exchanges</span>${V2_ICONS.chevDown}</button>
              <div class="v2-acc__panel">
                Complimentary 30-day returns and size exchanges on unworn garments with original tags. <a href="returns.html" style="text-decoration:underline;">View full policy</a>.
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="v2-mobile-pdp-bar">
        <div>
          <div style="font-size:var(--fs-xs); font-weight:500;">${esc(product.name)}</div>
          <div class="meta-sm">${formatMoney(product.price)} &middot; ${esc(activeSz)}</div>
        </div>
        <button type="button" class="v2-btn v2-btn--solid v2-btn--sm" id="v2-pdp-mob-add"${stock <= 0 ? ' disabled' : ''}>${stock > 0 ? 'Add to Bag' : 'Sold Out'}</button>
      </div>`;

    bindEvents();
  };

  const bindEvents = () => {
    mount.querySelectorAll('[data-jump-plate]').forEach((b) => {
      b.addEventListener('click', () => {
        const idx = b.getAttribute('data-jump-plate');
        mount.querySelectorAll('[data-jump-plate]').forEach((x) => x.classList.toggle('is-active', x === b));
        document.getElementById(`v2-plate-${idx}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      });
    });

    mount.querySelectorAll('.v2-pdp__plate').forEach((pl) => {
      const img = pl.querySelector('img');
      pl.addEventListener('click', () => pl.classList.toggle('is-zoomed'));
      pl.addEventListener('mousemove', (e) => {
        if (!pl.classList.contains('is-zoomed')) return;
        const r = pl.getBoundingClientRect();
        img.style.transformOrigin = `${((e.clientX - r.left) / r.width) * 100}% ${((e.clientY - r.top) / r.height) * 100}%`;
      });
      pl.addEventListener('mouseleave', () => pl.classList.remove('is-zoomed'));
    });

    mount.querySelectorAll('[data-pdp-col]').forEach((b) => {
      b.addEventListener('click', () => {
        activeCol = product.colours.find((c) => c.name === b.getAttribute('data-pdp-col')) || product.colours[0];
        if (V2Catalogue.stockOf(product, activeCol.name, activeSz) <= 0) {
          activeSz = product.sizes.find((s) => V2Catalogue.stockOf(product, activeCol.name, s) > 0) || product.sizes[0];
        }
        qty = 1;
        render();
      });
    });

    mount.querySelectorAll('[data-pdp-sz]').forEach((b) => {
      b.addEventListener('click', () => { if (!b.disabled) { activeSz = b.getAttribute('data-pdp-sz'); qty = 1; render(); } });
    });

    document.getElementById('v2-qty-dec')?.addEventListener('click', () => { if (qty > 1) { qty--; render(); } });
    document.getElementById('v2-qty-inc')?.addEventListener('click', () => {
      if (qty < V2Catalogue.stockOf(product, activeCol.name, activeSz)) { qty++; render(); }
    });

    const addFn = () => V2Bag.add(product.id, activeCol.name, activeSz, qty, { open: true });
    document.getElementById('v2-pdp-add')?.addEventListener('click', addFn);
    document.getElementById('v2-pdp-mob-add')?.addEventListener('click', addFn);

    document.getElementById('v2-open-sg')?.addEventListener('click', () => {
      const m = document.getElementById('v2-sg-modal');
      if (!m) return;
      m.classList.add('is-open');
      m.setAttribute('aria-hidden', 'false');
      document.body.classList.add('no-scroll');
      trapFocus(m);
    });
  };

  render();

  mountGrid(document.getElementById('v2-pdp-complete'), V2Catalogue.completeLook(product, 4));
  mountGrid(document.getElementById('v2-pdp-related'), V2Catalogue.related(product, 4));

  const recSec = document.getElementById('v2-pdp-recent-sec');
  const recItems = nextRecent.filter((id) => id !== product.id).map((id) => V2Catalogue.byId(id)).filter(Boolean).slice(0, 4);
  if (recSec && recItems.length) {
    recSec.style.display = '';
    mountGrid(document.getElementById('v2-pdp-recent'), recItems);
  }

  document.querySelectorAll('[data-v2-close-modal]').forEach((b) => {
    b.addEventListener('click', () => {
      const m = b.closest('.v2-modal');
      m.classList.remove('is-open');
      m.setAttribute('aria-hidden', 'true');
      document.body.classList.remove('no-scroll');
      releaseFocus();
    });
  });
}
