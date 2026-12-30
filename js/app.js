/* ==========================================================================
   KÉVOR — Main Application Entrypoint
   Initializes shared chrome and page-specific interactive modules.
   ========================================================================== */

import { initSharedLayout } from './components/layout.js';
import { initScrollReveals, initAccordions, showToast } from './utils/dom.js';
import { ProductService } from './services/product-service.js';
import { renderProductGrid, initProductCardInteractions } from './modules/products.js';
import { ShopFilterController } from './modules/filters.js';
import { initProductDetailsPage } from './modules/variants.js';
import { initCheckoutPage, initOrderConfirmationPage } from './modules/checkout.js';
import { initAccountPages } from './modules/account.js';
import { Cart } from './modules/cart.js';
import { Wishlist } from './modules/wishlist.js';
import { formatPrice, escapeHtml, getQueryParam, FALLBACK_SVG_DATA } from './utils/format.js';
import { ICONS } from './components/icons.js';

document.addEventListener('DOMContentLoaded', () => {
  const page = document.body.getAttribute('data-page') || 'home';
  const activeNav = document.body.getAttribute('data-nav') || '';

  initSharedLayout(activeNav);
  initAccordions();
  initProductCardInteractions();

  switch (page) {
    case 'home':
      initHomePage();
      break;
    case 'shop':
      new ShopFilterController().init();
      break;
    case 'product':
      initProductDetailsPage();
      break;
    case 'collections':
      initCollectionsPage();
      break;
    case 'wishlist':
      Wishlist.renderWishlistPage();
      break;
    case 'cart':
      Cart.renderCartPage();
      break;
    case 'checkout':
      initCheckoutPage();
      break;
    case 'order-confirmation':
      initOrderConfirmationPage();
      break;
    case 'account':
    case 'login':
    case 'register':
    case 'forgot-password':
      initAccountPages(page);
      break;
    case 'journal':
      initJournalPage();
      break;
    case 'article':
      initArticlePage();
      break;
    case 'contact':
      initContactPage();
      break;
    default:
      break;
  }

  initScrollReveals();
  initSubtleGsapEntrance();
});

function initHomePage() {
  const products = ProductService.getAllProductsSync();
  const collections = ProductService.getCollections();

  // Featured Collections Grid
  const colGrid = document.getElementById('home-collections-grid');
  if (colGrid) {
    colGrid.innerHTML = collections
      .map(
        (col) => `
      <a href="${col.href}" class="collection-card reveal">
        <img src="${escapeHtml(col.image)}" alt="${escapeHtml(col.title)} collection" loading="lazy" width="900" height="1125" onerror="this.src='${FALLBACK_SVG_DATA}'">
        <div class="collection-card__overlay">
          <span class="collection-card__eyebrow">${escapeHtml(col.eyebrow)}</span>
          <h3 class="collection-card__title">
            <span>${escapeHtml(col.title)}</span>
            <span>${ICONS.arrowRight}</span>
          </h3>
        </div>
      </a>`
      )
      .join('');
  }

  // New Arrivals (8 items — 2 crisp 4-col rows matching Reference Image 1)
  const newArrivalsGrid = document.getElementById('home-new-arrivals');
  if (newArrivalsGrid) {
    const newItems = products.filter((p) => p.isNewArrival).slice(0, 8);
    renderProductGrid(newArrivalsGrid, newItems);
  }

  // Best Sellers / Trending (4 items)
  const bestGrid = document.getElementById('home-best-sellers');
  if (bestGrid) {
    const bestItems = products.filter((p) => p.isBestSeller && !p.isNewArrival).slice(0, 4);
    renderProductGrid(bestGrid, bestItems.length >= 4 ? bestItems : products.filter((p) => p.isBestSeller).slice(0, 4));
  }

  // Shop The Look (4 curated complementary ladies' pieces matching the editorial look)
  const lookList = document.getElementById('home-shop-the-look');
  if (lookList) {
    const lookIds = ['kv-003', 'kv-009', 'kv-002', 'kv-006'];
    const lookProducts = lookIds.map((id) => ProductService.getProductById(id)).filter(Boolean);
    lookList.innerHTML = lookProducts
      .map((p) => {
        const col = p.colours[0]?.name || 'Default';
        const sz = p.sizes.find((s) => ProductService.getVariantStock(p, col, s) > 0) || p.sizes[0];
        return `
          <div class="look-item">
            <a href="product.html?slug=${encodeURIComponent(p.slug)}" class="look-item__img">
              <img src="${escapeHtml(p.primaryImage)}" alt="${escapeHtml(p.name)}" loading="lazy" onerror="this.src='${FALLBACK_SVG_DATA}'">
            </a>
            <div>
              <p class="eyebrow">${escapeHtml(p.category)}</p>
              <a href="product.html?slug=${encodeURIComponent(p.slug)}" class="heading-sm" style="display:block; margin-top:4px;">${escapeHtml(p.name)}</a>
              <p class="body-sm" style="margin-top:4px; color:var(--color-text-primary);">${formatPrice(p.price)}</p>
            </div>
            <div class="look-item__cta">
              <button type="button" class="btn btn--secondary btn--sm" data-look-add="${escapeHtml(p.id)}" data-colour="${escapeHtml(col)}" data-size="${escapeHtml(sz)}">Add (${escapeHtml(sz)})</button>
            </div>
          </div>`;
      })
      .join('');

    lookList.querySelectorAll('[data-look-add]').forEach((btn) => {
      btn.addEventListener('click', () => {
        Cart.addItem(
          btn.getAttribute('data-look-add'),
          btn.getAttribute('data-colour'),
          btn.getAttribute('data-size'),
          1,
          { openDrawer: true }
        );
      });
    });
  }
}

function initCollectionsPage() {
  const grid = document.getElementById('collections-page-grid');
  if (!grid) return;
  const collections = ProductService.getCollections();
  grid.innerHTML = collections
    .map(
      (col) => `
    <article class="journal-card reveal">
      <a href="${col.href}" class="journal-card__img">
        <img src="${escapeHtml(col.image)}" alt="${escapeHtml(col.title)}" loading="lazy" onerror="this.src='${FALLBACK_SVG_DATA}'">
      </a>
      <span class="eyebrow">${escapeHtml(col.eyebrow)}</span>
      <h2 class="journal-card__title"><a href="${col.href}">${escapeHtml(col.title)}</a></h2>
      <p class="body-sm">${escapeHtml(col.description)}</p>
      <a href="${col.href}" class="btn btn--ghost" style="width:fit-content; margin-top:4px;">Explore ${escapeHtml(col.title)}</a>
    </article>`
    )
    .join('');
}

function initJournalPage() {
  const grid = document.getElementById('journal-grid-mount');
  if (!grid) return;
  const articles = ProductService.getJournalArticles();
  grid.innerHTML = articles
    .map(
      (a) => `
    <article class="journal-card reveal">
      <a href="article.html?slug=${encodeURIComponent(a.slug)}" class="journal-card__img">
        <img src="${escapeHtml(a.image)}" alt="${escapeHtml(a.title)}" loading="lazy" onerror="this.src='${FALLBACK_SVG_DATA}'">
      </a>
      <span class="eyebrow">${escapeHtml(a.category)} &middot; ${escapeHtml(a.readTime)}</span>
      <h2 class="journal-card__title"><a href="article.html?slug=${encodeURIComponent(a.slug)}">${escapeHtml(a.title)}</a></h2>
      <p class="body-sm">${escapeHtml(a.excerpt)}</p>
      <span class="caption">${escapeHtml(a.date)}</span>
    </article>`
    )
    .join('');
}

function initArticlePage() {
  const mount = document.getElementById('article-mount');
  if (!mount) return;
  const slug = getQueryParam('slug');
  const article = ProductService.getArticleBySlug(slug);
  if (!article) return;

  document.title = `${article.title} — KÉVOR Journal`;
  const others = ProductService.getJournalArticles().filter((a) => a.slug !== article.slug).slice(0, 3);

  mount.innerHTML = `
    <article>
      <header style="max-width:740px; margin: 0 auto var(--space-10); text-align:center;">
        <p class="eyebrow">${escapeHtml(article.category)} &middot; ${escapeHtml(article.readTime)}</p>
        <h1 class="heading-xl font-editorial" style="margin-top: var(--space-3);">${escapeHtml(article.title)}</h1>
        <p class="caption" style="margin-top: var(--space-4);">By ${escapeHtml(article.author)} &middot; ${escapeHtml(article.date)}</p>
      </header>

      <div style="max-width: 980px; margin: 0 auto var(--space-12); aspect-ratio: 16/10; overflow:hidden; background:var(--color-bg-image);">
        <img src="${escapeHtml(article.image)}" alt="${escapeHtml(article.title)}" style="width:100%; height:100%; object-fit:cover;">
      </div>

      <div class="prose">
        <p style="font-size: var(--text-lg); color: var(--color-text-primary);">${escapeHtml(article.excerpt)}</p>
        ${article.body.map((para) => `<p>${escapeHtml(para)}</p>`).join('')}
        <blockquote>&ldquo;Good design is as little design as possible—honest materials, enduring proportion, and quiet restraint.&rdquo;</blockquote>
        <div style="margin-top: var(--space-10); padding-top: var(--space-6); border-top: 1px solid var(--color-border); display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:var(--space-4);">
          <a href="journal.html" class="btn btn--ghost">&larr; Back to Journal</a>
          <a href="shop.html" class="btn btn--primary btn--sm">Explore the Collection</a>
        </div>
      </div>
    </article>

    <section class="section" style="border-top:1px solid var(--color-border); margin-top:var(--space-16);">
      <div class="section-header">
        <h2 class="heading-lg">Continue Reading</h2>
        <a href="journal.html" class="section-header__link">All Stories</a>
      </div>
      <div class="journal-grid">
        ${others
          .map(
            (a) => `
          <article class="journal-card">
            <a href="article.html?slug=${encodeURIComponent(a.slug)}" class="journal-card__img">
              <img src="${escapeHtml(a.image)}" alt="${escapeHtml(a.title)}" loading="lazy">
            </a>
            <span class="eyebrow">${escapeHtml(a.category)}</span>
            <h3 class="journal-card__title"><a href="article.html?slug=${encodeURIComponent(a.slug)}">${escapeHtml(a.title)}</a></h3>
          </article>`
          )
          .join('')}
      </div>
    </section>`;
}

function initContactPage() {
  const form = document.getElementById('contact-form');
  if (!form) return;
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = form.querySelector('#contact-name')?.value.trim();
    const email = form.querySelector('#contact-email')?.value.trim();
    const msg = form.querySelector('#contact-message')?.value.trim();
    if (!name || !email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !msg) {
      showToast('Please complete all required fields with a valid email.', { type: 'error' });
      return;
    }
    form.reset();
    showToast('Thank you for reaching out. Our concierge team will respond within 24 hours.', { type: 'success', duration: 4500 });
  });
}

function initSubtleGsapEntrance() {
  if (typeof window.gsap === 'undefined') return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const heroTargets = document.querySelectorAll('.hero__animate');
  if (heroTargets.length > 0) {
    window.gsap.from(heroTargets, {
      y: 20,
      opacity: 0,
      duration: 0.8,
      stagger: 0.1,
      ease: 'power3.out',
      clearProps: 'transform,opacity'
    });
  }
}
