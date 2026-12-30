/* ==========================================================================
   KÉVOR (V2) — Shared Navigation (Transparent-to-Solid with Dual Swan-K Logo),
   Drawers, Search Overlay & Dark Charcoal Editorial Footer (100% Ladies)
   ========================================================================== */

import { V2_CONFIG } from '../config.js';
import { V2_ICONS } from './icons.js';
import { V2Bag } from '../modules/bag.js';
import { V2Wishlist } from '../modules/wishlist.js';
import { V2Search } from '../modules/search.js';
import { toast, trapFocus, releaseFocus } from '../utils/helpers.js';

export function initV2Chrome(active = '') {
  const head = document.getElementById('v2-header-mount');
  const foot = document.getElementById('v2-footer-mount');
  const B = V2_CONFIG.brand;

  const dualLogoHtml = `
    <span class="v2-brand__dark">
      <img src="${B.markDark}" alt="" class="v2-brand__mark" width="26" height="30">
      <img src="${B.wordDark}" alt="${B.name}" class="v2-brand__word" width="61" height="16">
    </span>
    <span class="v2-brand__light">
      <img src="${B.markLight}" alt="" class="v2-brand__mark" width="26" height="30">
      <img src="${B.wordLight}" alt="${B.name}" class="v2-brand__word" width="61" height="16">
    </span>`;

  if (head) {
    head.innerHTML = `
      <a href="#main" class="skip-link">Skip to main content</a>
      <header class="v2-header" id="v2-header">
        <div class="wrap v2-header__inner">
          <div style="display:flex; align-items:center; gap:10px;">
            <button type="button" class="v2-menu-toggle" id="v2-mob-open" aria-label="Open navigation" aria-controls="v2-mob-drawer">
              ${V2_ICONS.menu}
            </button>
            <a href="index.html" class="v2-brand" aria-label="${B.name} Home">
              ${dualLogoHtml}
            </a>
          </div>

          <nav class="v2-nav" aria-label="Primary">
            <a href="shop.html" class="v2-nav__link ${active === 'shop' ? 'is-active' : ''}">Shop All</a>
            <a href="bloom.html" class="v2-nav__link ${active === 'bloom' ? 'is-active' : ''}">Bloom Collection</a>
            <a href="dresses.html" class="v2-nav__link ${active === 'dresses' ? 'is-active' : ''}">Dresses</a>
            <a href="collections.html" class="v2-nav__link ${active === 'collections' ? 'is-active' : ''}">Collections</a>
            <a href="journal.html" class="v2-nav__link ${active === 'journal' ? 'is-active' : ''}">Journal</a>
          </nav>

          <div class="v2-utils">
            <button type="button" class="v2-util-btn" id="v2-search-open" aria-label="Search">
              ${V2_ICONS.search}
              <span class="v2-util-label">Search</span>
            </button>
            <a href="account.html" class="v2-util-btn" aria-label="Account">
              ${V2_ICONS.user}
              <span class="v2-util-label">Account</span>
            </a>
            <a href="wishlist.html" class="v2-util-btn" aria-label="Wishlist">
              ${V2_ICONS.heart}
              <span class="v2-count-pill" data-v2-wish-count data-count="0">0</span>
            </a>
            <button type="button" class="v2-util-btn" id="v2-bag-open" aria-label="Shopping Bag">
              ${V2_ICONS.bag}
              <span class="v2-count-pill" data-v2-bag-count data-count="0">0</span>
            </button>
          </div>
        </div>
      </header>

      <div class="v2-backdrop" id="v2-backdrop"></div>

      <!-- Mobile Navigation Drawer -->
      <aside class="v2-drawer v2-drawer--left" id="v2-mob-drawer" role="dialog" aria-modal="true" aria-label="Menu" aria-hidden="true">
        <div class="v2-drawer__head">
          <a href="index.html" class="v2-brand" aria-label="${B.name}">
            <img src="${B.markDark}" alt="" class="v2-brand__mark" width="24" height="28">
            <img src="${B.wordDark}" alt="${B.name}" class="v2-brand__word" width="56" height="15">
          </a>
          <button type="button" class="v2-drawer__close" id="v2-mob-close" aria-label="Close menu">${V2_ICONS.close}</button>
        </div>
        <div class="v2-drawer__body">
          <ul style="display:flex; flex-direction:column; gap:18px; padding-bottom:24px; border-bottom:1px solid var(--v2-stone);">
            <li><a href="shop.html" style="font-family:var(--font-serif); font-size:1.6rem;">Shop All Women</a></li>
            <li><a href="bloom.html" style="font-family:var(--font-serif); font-size:1.6rem;">Bloom Collection</a></li>
            <li><a href="dresses.html" style="font-family:var(--font-serif); font-size:1.6rem;">Dresses &amp; Co-Ords</a></li>
            <li><a href="collections.html" style="font-family:var(--font-serif); font-size:1.6rem;">All Collections</a></li>
            <li><a href="shop.html?filter=new" style="font-family:var(--font-serif); font-size:1.6rem;">New Arrivals</a></li>
            <li><a href="journal.html" style="font-family:var(--font-serif); font-size:1.6rem;">Fashion Journal</a></li>
            <li><a href="about.html" style="font-family:var(--font-serif); font-size:1.6rem;">About KÉVOR</a></li>
          </ul>
          <ul style="display:flex; flex-direction:column; gap:12px; margin-top:20px; font-size:var(--fs-sm); color:var(--v2-grey);">
            <li><a href="account.html">Customer Account</a></li>
            <li><a href="wishlist.html">Saved Wishlist</a></li>
            <li><a href="size-guide.html">Women&rsquo;s Size Guide</a></li>
            <li><a href="shipping.html">Shipping &amp; Delivery</a></li>
            <li><a href="returns.html">Returns &amp; Exchanges</a></li>
            <li><a href="contact.html">Contact Atelier</a></li>
          </ul>
        </div>
      </aside>

      <!-- Slide-In Shopping Bag Drawer -->
      <aside class="v2-drawer v2-drawer--right" id="v2-bag-drawer" role="dialog" aria-modal="true" aria-label="Shopping bag" aria-hidden="true">
        <div class="v2-drawer__head">
          <h2 class="v2-drawer__title">Shopping Bag <span class="meta-sm" id="v2-bag-title-count">(0)</span></h2>
          <button type="button" class="v2-drawer__close" id="v2-bag-close" aria-label="Close bag">${V2_ICONS.close}</button>
        </div>
        <div class="v2-free-bar" id="v2-bag-bar"></div>
        <div class="v2-drawer__body" id="v2-bag-body"></div>
        <div class="v2-drawer__foot" id="v2-bag-foot"></div>
      </aside>

      <!-- Fullscreen Editorial Search Overlay -->
      <div class="v2-search" id="v2-search" role="dialog" aria-modal="true" aria-label="Search KÉVOR" aria-hidden="true">
        <div class="v2-search__top">
          <div class="wrap v2-search__bar">
            ${V2_ICONS.search}
            <label for="v2-search-input" class="sr-only">Search women's clothing</label>
            <input type="search" id="v2-search-input" class="v2-search__input" placeholder="Search Bloom co-ords, striped midi dresses, blazers, linen..." autocomplete="off">
            <button type="button" id="v2-search-close" class="v2-drawer__close" aria-label="Close search">${V2_ICONS.close}</button>
          </div>
        </div>
        <div class="v2-search__body">
          <div class="wrap">
            <div class="v2-search__meta" id="v2-search-meta"></div>
            <div id="v2-search-results"></div>
          </div>
        </div>
      </div>`;
  }

  if (foot) {
    foot.innerHTML = `
      <footer class="v2-footer">
        <div class="wrap">
          <div class="v2-footer__top">
            <div class="v2-footer__brand-col">
              <a href="index.html" aria-label="${B.name} Home" style="display:inline-block;">
                <img src="${B.fullLight}" alt="${B.name}" class="v2-footer__logo" width="72" height="58">
              </a>
              <p class="v2-footer__desc">Contemporary Sri Lankan women&rsquo;s clothing house. Basque-waist midi dresses, Bloom linen co-ord sets, and effortless resort tailoring crafted for warm climates.</p>
              <p style="margin-top:16px; font-size:11px; letter-spacing:0.14em; text-transform:uppercase; color:var(--v2-olive);">${B.subtitle}</p>
            </div>

            <div>
              <h3 class="v2-footer__head">Shop Women</h3>
              <ul class="v2-footer__list">
                <li><a href="bloom.html" class="v2-footer__link">Bloom Collection</a></li>
                <li><a href="dresses.html" class="v2-footer__link">Dresses &amp; Co-Ords</a></li>
                <li><a href="shop.html?collection=Evening+Edit" class="v2-footer__link">Evening Edit</a></li>
                <li><a href="shop.html?collection=Signature+Edit" class="v2-footer__link">Signature Edit</a></li>
                <li><a href="collections.html" class="v2-footer__link">All Collections</a></li>
              </ul>
            </div>

            <div>
              <h3 class="v2-footer__head">Client Care</h3>
              <ul class="v2-footer__list">
                <li><a href="contact.html" class="v2-footer__link">Contact Atelier</a></li>
                <li><a href="faq.html" class="v2-footer__link">FAQs</a></li>
                <li><a href="size-guide.html" class="v2-footer__link">Women&rsquo;s Size Guide</a></li>
                <li><a href="shipping.html" class="v2-footer__link">Shipping &amp; Delivery</a></li>
                <li><a href="returns.html" class="v2-footer__link">Returns &amp; Exchanges</a></li>
              </ul>
            </div>

            <div>
              <h3 class="v2-footer__head">House</h3>
              <ul class="v2-footer__list">
                <li><a href="about.html" class="v2-footer__link">About KÉVOR</a></li>
                <li><a href="journal.html" class="v2-footer__link">Fashion Journal</a></li>
                <li><a href="privacy.html" class="v2-footer__link">Privacy Policy</a></li>
                <li><a href="terms.html" class="v2-footer__link">Terms &amp; Conditions</a></li>
              </ul>
            </div>

            <div class="v2-footer__news-col">
              <h3 class="v2-footer__head">Private Dispatch</h3>
              <p style="font-size:var(--fs-sm); color:#A5A19A;">Early access to Bloom drops, resort lookbooks, and 15% off your first order.</p>
              <form class="v2-footer__form" id="v2-footer-news" novalidate>
                <label for="v2-f-email" class="sr-only">Email</label>
                <input type="email" id="v2-f-email" class="v2-footer__input" placeholder="Email address" required>
                <button type="submit" class="v2-footer__submit">Join</button>
              </form>
              <div style="display:flex; gap:18px; margin-top:20px; font-size:11px; letter-spacing:0.14em; text-transform:uppercase;">
                <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" class="v2-footer__link">Instagram</a>
                <a href="https://pinterest.com" target="_blank" rel="noopener noreferrer" class="v2-footer__link">Pinterest</a>
                <a href="https://tiktok.com" target="_blank" rel="noopener noreferrer" class="v2-footer__link">TikTok</a>
              </div>
            </div>
          </div>

          <div class="v2-footer__bottom">
            <p>&copy; ${B.year} ${B.name} Ladies&rsquo; Ready-to-Wear. All rights reserved. Currency: ${V2_CONFIG.currency.code}.</p>
            <div class="v2-payments">
              <span class="v2-pay-tag">Visa</span>
              <span class="v2-pay-tag">Mastercard</span>
              <span class="v2-pay-tag">Amex</span>
              <span class="v2-pay-tag">Bank Transfer</span>
              <span class="v2-pay-tag">COD</span>
            </div>
          </div>
        </div>
      </footer>`;
  }

  const headerEl = document.getElementById('v2-header');
  if (headerEl && document.body.classList.contains('has-transparent-hero')) {
    const onScroll = () => headerEl.classList.toggle('is-scrolled', window.scrollY > 48);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  const mobDrawer = document.getElementById('v2-mob-drawer');
  const backdrop = document.getElementById('v2-backdrop');
  const closeAll = () => {
    mobDrawer?.classList.remove('is-open');
    mobDrawer?.setAttribute('aria-hidden', 'true');
    V2Bag.closeDrawer();
    document.getElementById('v2-mobile-filter-drawer')?.classList.remove('is-open');
    backdrop?.classList.remove('is-open');
    document.body.classList.remove('no-scroll');
    releaseFocus();
  };

  document.getElementById('v2-mob-open')?.addEventListener('click', () => {
    mobDrawer.classList.add('is-open');
    mobDrawer.setAttribute('aria-hidden', 'false');
    backdrop.classList.add('is-open');
    document.body.classList.add('no-scroll');
    trapFocus(mobDrawer);
  });
  document.getElementById('v2-mob-close')?.addEventListener('click', closeAll);
  backdrop?.addEventListener('click', closeAll);

  document.getElementById('v2-bag-open')?.addEventListener('click', () => V2Bag.openDrawer());
  document.getElementById('v2-bag-close')?.addEventListener('click', () => V2Bag.closeDrawer());
  document.getElementById('v2-search-open')?.addEventListener('click', () => V2Search.open());
  document.getElementById('v2-search-close')?.addEventListener('click', () => V2Search.close());

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (V2Search.isOpen) V2Search.close();
      closeAll();
      document.querySelectorAll('.v2-modal.is-open').forEach((m) => {
        m.classList.remove('is-open');
        m.setAttribute('aria-hidden', 'true');
        document.body.classList.remove('no-scroll');
      });
    }
  });

  document.addEventListener('click', (e) => {
    const inc = e.target.closest('[data-v2-inc]');
    if (inc) return V2Bag.setDelta(inc.getAttribute('data-v2-inc'), 1);
    const dec = e.target.closest('[data-v2-dec]');
    if (dec) return V2Bag.setDelta(dec.getAttribute('data-v2-dec'), -1);
    const rem = e.target.closest('[data-v2-rem]');
    if (rem) return V2Bag.remove(rem.getAttribute('data-v2-rem'));
    const save = e.target.closest('[data-v2-save]');
    if (save) {
      const k = save.getAttribute('data-v2-save');
      const item = V2Bag.items.find((x) => x.key === k);
      if (item) { V2Wishlist.add(item.productId, { silent: true }); V2Bag.remove(k); toast(`Moved ${item.name} to wishlist.`); }
      return;
    }
    const wish = e.target.closest('[data-v2-wish]');
    if (wish) {
      e.preventDefault();
      e.stopPropagation();
      V2Wishlist.toggle(wish.getAttribute('data-v2-wish'));
    }
  });

  document.querySelectorAll('#v2-footer-news, #v2-home-news').forEach((f) => {
    f.addEventListener('submit', (e) => {
      e.preventDefault();
      const inp = f.querySelector('input[type="email"]');
      if (!inp || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(inp.value.trim())) return toast('Please enter a valid email address.', { type: 'error' });
      inp.value = '';
      toast('Welcome to KÉVOR. Use code BLOOM15 at checkout for 15% off.');
    });
  });

  V2Search.init();
  V2Bag.sync();
  V2Wishlist.sync();
}
