/* ==========================================================================
   KÉVOR (V2) — Application Entrypoint
   ========================================================================== */

import { initV2Chrome } from './components/chrome.js';
import { initReveals, initAccordions, formatMoney, esc, getParam, toast, FALLBACK_IMG } from './utils/helpers.js';
import { V2Catalogue } from './services/catalogue-service.js';
import { mountGrid, initCardDelegation } from './modules/cards.js';
import { V2ShopController } from './modules/shop.js';
import { initV2ProductPage } from './modules/pdp.js';
import { initV2Checkout, initV2Confirmation, initV2Account } from './modules/checkout-account.js';
import { V2Bag } from './modules/bag.js';
import { V2Wishlist } from './modules/wishlist.js';

document.addEventListener('DOMContentLoaded', () => {
  const page = document.body.getAttribute('data-page') || 'home';
  const nav = document.body.getAttribute('data-nav') || '';

  initV2Chrome(nav);
  initAccordions();
  initCardDelegation();

  if (page === 'home') initHome();
  else if (page === 'shop') new V2ShopController(null).init();
  else if (page === 'bloom') new V2ShopController({ collection: 'Bloom Collection' }).init();
  else if (page === 'dresses') new V2ShopController({ categories: ['Dresses', 'Co-Ord Sets'] }).init();
  else if (page === 'product') initV2ProductPage();
  else if (page === 'cart') V2Bag.renderCartPage();
  else if (page === 'wishlist') V2Wishlist.renderPage();
  else if (page === 'checkout') initV2Checkout();
  else if (page === 'confirm') initV2Confirmation();
  else if (['login', 'register', 'account'].includes(page)) initV2Account(page);
  else if (page === 'journal') initJournal();
  else if (page === 'article') initArticle();
  else if (page === 'contact') initContact();

  initReveals();
});

function initHome() {
  const all = V2Catalogue.all();
  mountGrid(document.getElementById('v2-home-featured'), all);
  mountGrid(document.getElementById('v2-home-bestsellers'), all.filter((p) => p.isBest).slice(0, 4));

  // Subtle Hero Parallax on Scroll (respects reduced motion)
  const heroImg = document.getElementById('v2-hero-parallax');
  if (heroImg && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    window.addEventListener('scroll', () => {
      const y = Math.min(window.scrollY, 900);
      heroImg.style.transform = `translateY(${y * 0.14}px)`;
    }, { passive: true });
  }

  // Shop the Look (Clean unobstructed photo paired with interactive look item cards)
  const canvas = document.getElementById('v2-look-canvas');
  const panel = document.getElementById('v2-look-panel');
  if (canvas && panel) {
    const hotspots = V2Catalogue.hotspots();
    let activeNum = 1;

    const drawLook = () => {
      canvas.querySelectorAll('.v2-hotspot').forEach((n) => n.remove());

      panel.innerHTML = hotspots.map((h) => {
        const p = V2Catalogue.byId(h.productId);
        if (!p) return '';
        const col = p.colours[0].name;
        const sz = p.sizes.find((s) => V2Catalogue.stockOf(p, col, s) > 0) || p.sizes[0];
        return `
          <article class="v2-look-item ${h.num === activeNum ? 'is-highlighted' : ''}" data-hl-num="${h.num}">
            <a href="product.html?slug=${encodeURIComponent(p.slug)}" class="v2-look-item__thumb">
              <img src="${esc(p.primaryImage)}" alt="${esc(p.name)}" onerror="this.src='${FALLBACK_IMG}'">
            </a>
            <div>
              <span class="kicker">0${h.num} &middot; ${esc(h.label)}</span>
              <a href="product.html?slug=${encodeURIComponent(p.slug)}" style="display:block; font-weight:500; margin-top:3px;">${esc(p.name)}</a>
              <p class="meta-sm" style="margin-top:2px;">${formatMoney(p.price)} &middot; ${esc(col)}</p>
            </div>
            <button type="button" class="v2-btn v2-btn--solid v2-btn--sm" data-hl-add="${esc(p.id)}" data-col="${esc(col)}" data-sz="${esc(sz)}">Add (${esc(sz)})</button>
          </article>`;
      }).join('');

      panel.querySelectorAll('[data-hl-num]').forEach((card) => {
        card.addEventListener('mouseenter', () => {
          const n = Number(card.getAttribute('data-hl-num'));
          if (n !== activeNum) { activeNum = n; drawLook(); }
        });
      });

      panel.querySelectorAll('[data-hl-add]').forEach((b) => {
        b.addEventListener('click', () => {
          V2Bag.add(b.getAttribute('data-hl-add'), b.getAttribute('data-col'), b.getAttribute('data-sz'), 1, { open: true });
        });
      });
    };
    drawLook();
  }

  // Homepage Journal Teasers
  const jRow = document.getElementById('v2-home-journal');
  if (jRow) {
    jRow.innerHTML = V2Catalogue.journal().map((a) => `
      <article class="v2-journal-card v2-reveal">
        <a href="article.html?slug=${encodeURIComponent(a.slug)}" class="v2-journal-card__img">
          <img src="${esc(a.image)}" alt="${esc(a.title)}" loading="lazy">
        </a>
        <span class="kicker">${esc(a.category)} &middot; ${esc(a.readTime)}</span>
        <h3 style="font-size:1.5rem;"><a href="article.html?slug=${encodeURIComponent(a.slug)}">${esc(a.title)}</a></h3>
        <p class="muted">${esc(a.excerpt)}</p>
      </article>`).join('');
  }
}

function initJournal() {
  const m = document.getElementById('v2-journal-list');
  if (!m) return;
  m.innerHTML = V2Catalogue.journal().map((a) => `
    <article class="v2-journal-card">
      <a href="article.html?slug=${encodeURIComponent(a.slug)}" class="v2-journal-card__img">
        <img src="${esc(a.image)}" alt="${esc(a.title)}" loading="lazy">
      </a>
      <span class="kicker">${esc(a.category)} &middot; ${esc(a.date)}</span>
      <h2 style="font-size:1.7rem;"><a href="article.html?slug=${encodeURIComponent(a.slug)}">${esc(a.title)}</a></h2>
      <p class="muted">${esc(a.excerpt)}</p>
    </article>`).join('');
}

function initArticle() {
  const m = document.getElementById('v2-article-mount');
  if (!m) return;
  const a = V2Catalogue.article(getParam('slug'));
  document.title = `${a.title} — KÉVOR Journal`;
  m.innerHTML = `
    <article>
      <header style="max-width:760px; margin:0 auto var(--sp-10); text-align:center;">
        <span class="kicker">${esc(a.category)} &middot; ${esc(a.readTime)}</span>
        <h1 class="heading-editorial" style="margin-top:12px;">${esc(a.title)}</h1>
        <p class="meta-sm" style="margin-top:12px;">By ${esc(a.author)} &middot; ${esc(a.date)}</p>
      </header>
      <div style="max-width:980px; margin:0 auto var(--sp-12); aspect-ratio:16/10; overflow:hidden; background:var(--v2-img-bg);">
        <img src="${esc(a.image)}" alt="${esc(a.title)}" style="width:100%; height:100%; object-fit:cover;">
      </div>
      <div class="v2-prose">
        <p style="font-size:1.125rem; color:var(--v2-charcoal);">${esc(a.excerpt)}</p>
        ${a.paragraphs.map((p) => `<p>${esc(p)}</p>`).join('')}
        <div style="margin-top:var(--sp-10); padding-top:var(--sp-6); border-top:1px solid var(--v2-stone); display:flex; justify-content:space-between; flex-wrap:wrap; gap:14px;">
          <a href="journal.html" class="v2-btn v2-btn--outline v2-btn--sm">&larr; Back to Journal</a>
          <a href="shop.html" class="v2-btn v2-btn--solid v2-btn--sm">Shop the Edit</a>
        </div>
      </div>
    </article>`;
}

function initContact() {
  document.getElementById('v2-contact-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const n = document.getElementById('v2-c-name')?.value.trim();
    const em = document.getElementById('v2-c-email')?.value.trim();
    const msg = document.getElementById('v2-c-msg')?.value.trim();
    if (!n || !em || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em) || !msg) return toast('Complete all required fields.', { type: 'error' });
    e.target.reset();
    toast('Thank you. Our atelier team will reply within 24 hours.');
  });
}
