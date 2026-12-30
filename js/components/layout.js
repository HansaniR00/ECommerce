/* ==========================================================================
   KÉVOR — Shared Layout Chrome (Ladies Fashion House)
   ========================================================================== */

import { CONFIG } from '../config.js';
import { StorageService } from '../services/storage-service.js';
import { ICONS } from './icons.js';
import { Cart } from '../modules/cart.js';
import { Wishlist } from '../modules/wishlist.js';
import { Search } from '../modules/search.js';
import { showToast, trapFocus, releaseFocus } from '../utils/dom.js';

export function initSharedLayout(activeNav = '') {
  const headerMount = document.getElementById('site-header-mount');
  const footerMount = document.getElementById('site-footer-mount');

  const dismissed = StorageService.get(CONFIG.storageKeys.announcementDismissed, false);

  const brandLockupHtml = `
    <img src="${CONFIG.brand.logoMark}" alt="" class="nav-brand__mark" width="24" height="28">
    <img src="${CONFIG.brand.logoWordmark}" alt="${CONFIG.brand.name}" class="nav-brand__wordmark-img" width="60" height="15">
  `;

  if (headerMount) {
    headerMount.innerHTML = `
      <a href="#main-content" class="skip-link">Skip to main content</a>

      <div class="announcement-bar ${dismissed ? 'is-hidden' : ''}" id="announcement-bar" role="region" aria-label="Promotions">
        <div class="announcement-bar__text">
          <span>${CONFIG.announcements[0].text}</span>
          <span class="announcement-bar__divider" aria-hidden="true">|</span>
          <span class="announcement-bar__secondary">${CONFIG.announcements[1].text} &mdash; <a href="${CONFIG.announcements[1].link}" class="announcement-bar__link">${CONFIG.announcements[1].cta}</a></span>
        </div>
        <button type="button" class="announcement-bar__close" id="announcement-close" aria-label="Dismiss announcement">
          ${ICONS.close}
        </button>
      </div>

      <header class="site-header" id="site-header">
        <div class="container site-header__inner">
          <div class="nav-left">
            <button type="button" class="nav-hamburger" id="mobile-menu-open" aria-label="Open menu" aria-controls="mobile-nav-drawer" aria-expanded="false">
              ${ICONS.menu}
            </button>
            <nav class="nav-links" aria-label="Primary navigation">
              <a href="shop.html" class="nav-link ${activeNav === 'shop' ? 'is-active' : ''}" id="nav-shop-trigger" aria-haspopup="true" aria-expanded="false">Shop</a>
              <a href="collections.html" class="nav-link ${activeNav === 'collections' ? 'is-active' : ''}">Collections</a>
              <a href="journal.html" class="nav-link ${activeNav === 'journal' ? 'is-active' : ''}">Journal</a>
              <a href="about.html" class="nav-link ${activeNav === 'about' ? 'is-active' : ''}">About</a>
            </nav>
          </div>

          <a href="index.html" class="nav-brand" aria-label="${CONFIG.brand.name} Home">
            ${brandLockupHtml}
          </a>

          <div class="nav-right">
            <a href="account.html" class="nav-action nav-action--text-hide-mobile ${activeNav === 'account' ? 'is-active' : ''}">
              <span>Account</span>
            </a>
            <a href="wishlist.html" class="nav-action nav-action--mobile-icon" aria-label="Wishlist">
              <span class="nav-action__label">Wishlist <span class="nav-count" data-wishlist-count data-wishlist-parens>(0)</span></span>
              <span class="nav-mobile-only" style="display:none;" aria-hidden="true">${ICONS.heart}</span>
              <span class="nav-mobile-badge" data-wishlist-count data-count="0">0</span>
            </a>
            <button type="button" class="nav-action nav-action--mobile-icon" id="bag-drawer-open" aria-label="Open shopping bag" aria-controls="bag-drawer">
              <span class="nav-action__label">Bag <span class="nav-count" data-bag-count data-bag-parens>(0)</span></span>
              <span class="nav-mobile-only" style="display:none;" aria-hidden="true">${ICONS.bag}</span>
              <span class="nav-mobile-badge" data-bag-count data-count="0">0</span>
            </button>
            <button type="button" class="nav-action nav-action--icon" id="search-overlay-open" aria-label="Search products" aria-controls="search-overlay">
              ${ICONS.search}
            </button>
          </div>
        </div>
      </header>

      <!-- Desktop Expandable Category Mega Menu (100% Ladies Clothing) -->
      <div class="mega-menu" id="mega-menu" aria-hidden="true">
        <div class="container mega-menu__grid">
          <div>
            <h2 class="mega-menu__heading">Highlights</h2>
            <ul class="mega-menu__list">
              <li><a href="shop.html" class="mega-menu__link">All Women&rsquo;s Pieces</a></li>
              <li><a href="shop.html?filter=new" class="mega-menu__link">New Arrivals</a></li>
              <li><a href="shop.html?sort=bestselling" class="mega-menu__link">Best Sellers</a></li>
              <li><a href="shop.html?filter=sale" class="mega-menu__link">Archive Offers</a></li>
            </ul>
          </div>
          <div>
            <h2 class="mega-menu__heading">Categories</h2>
            <ul class="mega-menu__list">
              <li><a href="shop.html?category=Dresses" class="mega-menu__link">Dresses</a></li>
              <li><a href="shop.html?category=Tops+%26+Tees" class="mega-menu__link">Tops &amp; Organic Tees</a></li>
              <li><a href="shop.html?category=Blouses+%26+Shirts" class="mega-menu__link">Blouses &amp; Shirts</a></li>
              <li><a href="shop.html?category=Knitwear+%26+Sweatshirts" class="mega-menu__link">Knitwear &amp; Sweatshirts</a></li>
              <li><a href="shop.html?category=Outerwear+%26+Blazers" class="mega-menu__link">Coats &amp; Blazers</a></li>
              <li><a href="shop.html?category=Trousers+%26+Skirts" class="mega-menu__link">Trousers, Skirts &amp; Denim</a></li>
              <li><a href="shop.html?category=Accessories" class="mega-menu__link">Footwear &amp; Accessories</a></li>
            </ul>
          </div>
          <div>
            <h2 class="mega-menu__heading">Curated Edits</h2>
            <ul class="mega-menu__list">
              <li><a href="shop.html?collection=Essentials" class="mega-menu__link">Core Essentials</a></li>
              <li><a href="shop.html?collection=Atelier" class="mega-menu__link">Atelier Tailoring</a></li>
              <li><a href="shop.html?collection=Seasonal" class="mega-menu__link">Autumn / Everyday 26</a></li>
              <li><a href="shop.html?collection=Evening+%26+Lounge" class="mega-menu__link">Evening &amp; Soft Lounge</a></li>
              <li><a href="size-guide.html" class="mega-menu__link">Women&rsquo;s Size Guide</a></li>
            </ul>
          </div>
          <div>
            <a href="collections.html" class="mega-menu__feature">
              <img src="assets/images/collections/col-dresses.jpg" alt="KÉVOR Women's Tailoring and Dresses">
              <span class="mega-menu__feature-caption">Explore Autumn / Everyday 26 &rarr;</span>
            </a>
          </div>
        </div>
      </div>

      <!-- Global Backdrop -->
      <div class="drawer-backdrop" id="drawer-backdrop"></div>

      <!-- Mobile & Full Navigation Drawer -->
      <aside class="drawer drawer--left" id="mobile-nav-drawer" role="dialog" aria-modal="true" aria-label="Site navigation" aria-hidden="true">
        <div class="drawer__header">
          <a href="index.html" class="nav-brand">${brandLockupHtml}</a>
          <button type="button" class="drawer__close" id="mobile-menu-close" aria-label="Close navigation menu">${ICONS.close}</button>
        </div>
        <div class="drawer__body">
          <div class="mobile-nav__section">
            <ul class="mobile-nav__list">
              <li><a href="shop.html" class="mobile-nav__link">Shop All ${ICONS.chevronRight}</a></li>
              <li><a href="shop.html?category=Dresses" class="mobile-nav__link">Dresses ${ICONS.chevronRight}</a></li>
              <li><a href="shop.html?category=Tops+%26+Tees" class="mobile-nav__link">Tops &amp; Knitwear ${ICONS.chevronRight}</a></li>
              <li><a href="shop.html?category=Trousers+%26+Skirts" class="mobile-nav__link">Trousers &amp; Skirts ${ICONS.chevronRight}</a></li>
              <li><a href="shop.html?category=Outerwear+%26+Blazers" class="mobile-nav__link">Coats &amp; Blazers ${ICONS.chevronRight}</a></li>
              <li><a href="shop.html?filter=new" class="mobile-nav__link">New Arrivals ${ICONS.chevronRight}</a></li>
              <li><a href="collections.html" class="mobile-nav__link">Collections ${ICONS.chevronRight}</a></li>
              <li><a href="journal.html" class="mobile-nav__link">Journal ${ICONS.chevronRight}</a></li>
              <li><a href="about.html" class="mobile-nav__link">About ${ICONS.chevronRight}</a></li>
            </ul>
          </div>
          <div class="mobile-nav__section">
            <p class="eyebrow" style="margin-bottom: var(--space-3);">Customer Care</p>
            <ul class="mobile-nav__sublist">
              <li><a href="account.html" class="mobile-nav__sublink">My Account</a></li>
              <li><a href="wishlist.html" class="mobile-nav__sublink">Wishlist</a></li>
              <li><a href="size-guide.html" class="mobile-nav__sublink">Size Guide</a></li>
              <li><a href="shipping.html" class="mobile-nav__sublink">Shipping &amp; Delivery</a></li>
              <li><a href="returns.html" class="mobile-nav__sublink">Returns &amp; Exchanges</a></li>
              <li><a href="contact.html" class="mobile-nav__sublink">Contact Us</a></li>
            </ul>
          </div>
        </div>
      </aside>

      <!-- Slide-In Shopping Bag Drawer -->
      <aside class="drawer drawer--right" id="bag-drawer" role="dialog" aria-modal="true" aria-label="Shopping bag" aria-hidden="true">
        <div class="drawer__header">
          <h2 class="drawer__title">${ICONS.bag} Your Bag <span class="caption" id="bag-drawer-count">(0 Items)</span></h2>
          <button type="button" class="drawer__close" id="bag-drawer-close" aria-label="Close shopping bag">${ICONS.close}</button>
        </div>
        <div class="shipping-meter" id="bag-shipping-meter"></div>
        <div class="drawer__body" id="bag-drawer-body"></div>
        <div class="drawer__footer" id="bag-drawer-footer"></div>
      </aside>

      <!-- Fullscreen Search Overlay -->
      <div class="search-overlay" id="search-overlay" role="dialog" aria-modal="true" aria-label="Search store" aria-hidden="true">
        <div class="search-overlay__top">
          <div class="container search-overlay__bar">
            ${ICONS.search}
            <label for="search-overlay-input" class="sr-only">Search women's garments, collections, or colours</label>
            <input type="search" id="search-overlay-input" class="search-overlay__input" placeholder="Search dresses, knitwear, trousers, fabrics, or colours..." autocomplete="off">
            <button type="button" id="search-overlay-clear" class="search-overlay__clear" style="visibility:hidden;">Clear</button>
            <button type="button" id="search-overlay-close" class="drawer__close" aria-label="Close search">${ICONS.close}</button>
          </div>
        </div>
        <div class="search-overlay__body">
          <div class="container">
            <div class="search-overlay__meta" id="search-overlay-meta"></div>
            <div id="search-overlay-results"></div>
          </div>
        </div>
      </div>`;
  }

  if (footerMount) {
    footerMount.innerHTML = `
      <footer class="site-footer">
        <div class="container">
          <div class="footer-grid">
            <div class="footer-brand">
              <a href="index.html" aria-label="${CONFIG.brand.name} Home" style="display:inline-block;">
                <img src="${CONFIG.brand.logoFull}" alt="${CONFIG.brand.name}" class="footer-brand__logo" width="67" height="54">
              </a>
              <p class="footer-brand__desc">
                Contemporary women&rsquo;s essentials and architectural tailoring designed for quiet longevity. Crafted in small batches from natural fibres.
              </p>
            </div>

            <div>
              <h2 class="footer-col__title">Shop</h2>
              <ul class="footer-col__list">
                <li><a href="shop.html?category=Dresses" class="footer-col__link">Dresses</a></li>
                <li><a href="shop.html?category=Tops+%26+Tees" class="footer-col__link">Tops &amp; Knitwear</a></li>
                <li><a href="shop.html?category=Trousers+%26+Skirts" class="footer-col__link">Trousers &amp; Skirts</a></li>
                <li><a href="shop.html?filter=new" class="footer-col__link">New Arrivals</a></li>
                <li><a href="collections.html" class="footer-col__link">Collections</a></li>
              </ul>
            </div>

            <div>
              <h2 class="footer-col__title">Customer Care</h2>
              <ul class="footer-col__list">
                <li><a href="contact.html" class="footer-col__link">Contact Us</a></li>
                <li><a href="faq.html" class="footer-col__link">FAQs</a></li>
                <li><a href="shipping.html" class="footer-col__link">Delivery Information</a></li>
                <li><a href="returns.html" class="footer-col__link">Returns &amp; Exchanges</a></li>
                <li><a href="size-guide.html" class="footer-col__link">Size Guide</a></li>
              </ul>
            </div>

            <div>
              <h2 class="footer-col__title">Company</h2>
              <ul class="footer-col__list">
                <li><a href="about.html" class="footer-col__link">About KÉVOR</a></li>
                <li><a href="journal.html" class="footer-col__link">Journal</a></li>
                <li><a href="privacy.html" class="footer-col__link">Privacy Policy</a></li>
                <li><a href="terms.html" class="footer-col__link">Terms &amp; Conditions</a></li>
              </ul>
            </div>

            <div class="footer-newsletter">
              <h2 class="footer-col__title">Stay Connected</h2>
              <p class="body-sm">Receive private invitations to seasonal drops, archival offers, and editorial notes.</p>
              <form class="footer-newsletter__form" id="footer-newsletter-form" novalidate>
                <label for="footer-newsletter-email" class="sr-only">Email address</label>
                <input type="email" id="footer-newsletter-email" class="footer-newsletter__input" placeholder="Enter your email" required>
                <button type="submit" class="footer-newsletter__btn">Join</button>
              </form>
              <div class="footer-socials" aria-label="Social media">
                <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" class="footer-socials__link">Instagram</a>
                <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" class="footer-socials__link">Facebook</a>
                <a href="https://tiktok.com" target="_blank" rel="noopener noreferrer" class="footer-socials__link">TikTok</a>
              </div>
            </div>
          </div>

          <div class="footer-bottom">
            <p>&copy; ${CONFIG.brand.copyrightYear} ${CONFIG.brand.name}. All rights reserved. Women&rsquo;s Ready-to-Wear &middot; ${CONFIG.currency.code}.</p>
            <div class="footer-payments" aria-label="Accepted payment methods">
              <span class="payment-pill">Visa</span>
              <span class="payment-pill">Mastercard</span>
              <span class="payment-pill">Amex</span>
              <span class="payment-pill">Bank Transfer</span>
              <span class="payment-pill">Cash on Delivery</span>
            </div>
          </div>
        </div>
      </footer>`;
  }

  const updateMobileIcons = () => {
    const isMobile = window.innerWidth <= 768;
    document.querySelectorAll('.nav-mobile-only').forEach((el) => {
      el.style.display = isMobile ? 'inline-flex' : 'none';
    });
  };
  updateMobileIcons();
  window.addEventListener('resize', updateMobileIcons);

  bindSharedEvents();
  Search.init();
  Cart.syncUI();
  Wishlist.syncUI();
}

function bindSharedEvents() {
  const annClose = document.getElementById('announcement-close');
  const annBar = document.getElementById('announcement-bar');
  if (annClose && annBar) {
    annClose.addEventListener('click', () => {
      annBar.classList.add('is-hidden');
      StorageService.set(CONFIG.storageKeys.announcementDismissed, true);
    });
  }

  const shopTrigger = document.getElementById('nav-shop-trigger');
  const megaMenu = document.getElementById('mega-menu');
  if (shopTrigger && megaMenu) {
    let closeTimer = null;
    const openMega = () => {
      clearTimeout(closeTimer);
      megaMenu.classList.add('is-open');
      megaMenu.setAttribute('aria-hidden', 'false');
      shopTrigger.setAttribute('aria-expanded', 'true');
    };
    const scheduleClose = () => {
      closeTimer = setTimeout(() => {
        megaMenu.classList.remove('is-open');
        megaMenu.setAttribute('aria-hidden', 'true');
        shopTrigger.setAttribute('aria-expanded', 'false');
      }, 180);
    };
    shopTrigger.addEventListener('mouseenter', openMega);
    shopTrigger.addEventListener('mouseleave', scheduleClose);
    megaMenu.addEventListener('mouseenter', openMega);
    megaMenu.addEventListener('mouseleave', scheduleClose);
  }

  const mobileOpen = document.getElementById('mobile-menu-open');
  const mobileClose = document.getElementById('mobile-menu-close');
  const mobileDrawer = document.getElementById('mobile-nav-drawer');
  const backdrop = document.getElementById('drawer-backdrop');

  const openMobileNav = () => {
    if (!mobileDrawer || !backdrop) return;
    mobileDrawer.classList.add('is-open');
    mobileDrawer.setAttribute('aria-hidden', 'false');
    backdrop.classList.add('is-open');
    document.body.classList.add('no-scroll');
    if (mobileOpen) mobileOpen.setAttribute('aria-expanded', 'true');
    trapFocus(mobileDrawer);
  };

  const closeMobileNav = () => {
    if (!mobileDrawer) return;
    mobileDrawer.classList.remove('is-open');
    mobileDrawer.setAttribute('aria-hidden', 'true');
    if (mobileOpen) mobileOpen.setAttribute('aria-expanded', 'false');
    if (backdrop && !document.querySelector('.drawer.is-open')) {
      backdrop.classList.remove('is-open');
      document.body.classList.remove('no-scroll');
    }
    releaseFocus();
  };

  if (mobileOpen) mobileOpen.addEventListener('click', openMobileNav);
  if (mobileClose) mobileClose.addEventListener('click', closeMobileNav);

  const bagOpen = document.getElementById('bag-drawer-open');
  const bagClose = document.getElementById('bag-drawer-close');
  if (bagOpen) bagOpen.addEventListener('click', () => Cart.openDrawer());
  if (bagClose) bagClose.addEventListener('click', () => Cart.closeDrawer());

  const searchOpen = document.getElementById('search-overlay-open');
  const searchClose = document.getElementById('search-overlay-close');
  if (searchOpen) searchOpen.addEventListener('click', () => Search.open());
  if (searchClose) searchClose.addEventListener('click', () => Search.close());

  if (backdrop) {
    backdrop.addEventListener('click', () => {
      closeMobileNav();
      Cart.closeDrawer();
      const filterDrawer = document.getElementById('filter-drawer');
      if (filterDrawer && filterDrawer.classList.contains('is-open')) {
        filterDrawer.classList.remove('is-open');
        filterDrawer.setAttribute('aria-hidden', 'true');
      }
      backdrop.classList.remove('is-open');
      document.body.classList.remove('no-scroll');
      releaseFocus();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    if (Search.isOpen) Search.close();
    if (Cart.isOpen) Cart.closeDrawer();
    if (mobileDrawer && mobileDrawer.classList.contains('is-open')) closeMobileNav();
    const filterDrawer = document.getElementById('filter-drawer');
    if (filterDrawer && filterDrawer.classList.contains('is-open')) {
      filterDrawer.classList.remove('is-open');
      filterDrawer.setAttribute('aria-hidden', 'true');
      if (backdrop) backdrop.classList.remove('is-open');
      document.body.classList.remove('no-scroll');
      releaseFocus();
    }
    document.querySelectorAll('.modal.is-open').forEach((m) => {
      m.classList.remove('is-open');
      m.setAttribute('aria-hidden', 'true');
      document.body.classList.remove('no-scroll');
      releaseFocus();
    });
  });

  document.addEventListener('click', (e) => {
    const incBtn = e.target.closest('[data-bag-inc]');
    if (incBtn) {
      Cart.updateQuantity(incBtn.getAttribute('data-bag-inc'), 1);
      return;
    }
    const decBtn = e.target.closest('[data-bag-dec]');
    if (decBtn) {
      Cart.updateQuantity(decBtn.getAttribute('data-bag-dec'), -1);
      return;
    }
    const remBtn = e.target.closest('[data-bag-remove]');
    if (remBtn) {
      Cart.removeItem(remBtn.getAttribute('data-bag-remove'));
      return;
    }
    const moveWishBtn = e.target.closest('[data-bag-move-wishlist]');
    if (moveWishBtn) {
      const key = moveWishBtn.getAttribute('data-bag-move-wishlist');
      const item = Cart.getItems().find((i) => i.key === key);
      if (item) {
        Wishlist.add(item.productId, { silent: true });
        Cart.removeItem(key);
        showToast(`Moved ${item.name} to your wishlist.`);
      }
      return;
    }
    const wishBtn = e.target.closest('[data-wishlist-toggle]');
    if (wishBtn) {
      e.preventDefault();
      e.stopPropagation();
      Wishlist.toggle(wishBtn.getAttribute('data-wishlist-toggle'), wishBtn);
    }
  });

  document.querySelectorAll('#footer-newsletter-form, #home-newsletter-form').forEach((form) => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = form.querySelector('input[type="email"]');
      const email = input ? input.value.trim() : '';
      if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        showToast('Please enter a valid email address.', { type: 'error' });
        return;
      }
      input.value = '';
      showToast('Welcome to KÉVOR. Use code WELCOME15 at checkout for 15% off.', { type: 'success', duration: 4500 });
    });
  });
}
