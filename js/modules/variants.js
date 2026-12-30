/* ==========================================================================
   KÉVOR — Product Details Page & Variants Controller (Reference Image 4)
   ========================================================================== */

import { CONFIG } from '../config.js';
import { ProductService } from '../services/product-service.js';
import { StorageService } from '../services/storage-service.js';
import { Cart } from './cart.js';
import { Wishlist } from './wishlist.js';
import { renderProductGrid } from './products.js';
import { formatPrice, escapeHtml, getQueryParam, renderStars, FALLBACK_SVG_DATA } from '../utils/format.js';
import { showToast, trapFocus, releaseFocus } from '../utils/dom.js';
import { ICONS } from '../components/icons.js';

export function initProductDetailsPage() {
  const mount = document.getElementById('pdp-mount');
  if (!mount) return;

  const slug = getQueryParam('slug');
  const product = ProductService.getProductBySlug(slug);
  if (!product) return;

  document.title = `${product.name} — ${CONFIG.brand.name}`;
  document.body.classList.add('has-sticky-pdp');

  // Inject Product JSON-LD structured data for SEO
  injectProductStructuredData(product);

  // Track Recently Viewed
  const recentIds = StorageService.get(CONFIG.storageKeys.recentlyViewed, []);
  const nextRecent = [product.id, ...recentIds.filter((id) => id !== product.id)].slice(0, 8);
  StorageService.set(CONFIG.storageKeys.recentlyViewed, nextRecent);

  // Active variant state
  let activeColour = product.colours[0] || { name: 'Default', hex: '#171717', image: product.primaryImage };
  let activeSize =
    product.sizes.find((s) => ProductService.getVariantStock(product, activeColour.name, s) > 0) ||
    product.sizes[0];
  let quantity = 1;
  let galleryImages = buildGallery(product, activeColour);
  let activeImageIdx = 0;

  // Breadcrumb update
  const bcMount = document.getElementById('pdp-breadcrumbs');
  if (bcMount) {
    bcMount.innerHTML = `
      <a href="index.html">Home</a>
      <span class="breadcrumbs__sep">/</span>
      <a href="shop.html">Shop</a>
      <span class="breadcrumbs__sep">/</span>
      <a href="shop.html?category=${encodeURIComponent(product.category)}">${escapeHtml(product.category)}</a>
      <span class="breadcrumbs__sep">/</span>
      <span class="breadcrumbs__current">${escapeHtml(product.name)}</span>`;
  }

  const renderPDP = () => {
    const stock = ProductService.getVariantStock(product, activeColour.name, activeSize);
    if (quantity > stock && stock > 0) quantity = stock;
    if (quantity < 1) quantity = 1;
    const isWishlisted = Wishlist.has(product.id);

    const stockText =
      stock <= 0
        ? `<span class="stock-dot stock-dot--out"></span> Out of stock in ${escapeHtml(activeColour.name)} / ${escapeHtml(activeSize)}`
        : stock <= 4
          ? `<span class="stock-dot stock-dot--low"></span> Low stock — only ${stock} remaining`
          : `<span class="stock-dot"></span> In stock (${stock} available) — ready to dispatch`;

    mount.innerHTML = `
      <div class="pdp-layout">
        <!-- Left: Vertical Thumbnails + Main 4:5 Zoomable Stage -->
        <div class="pdp-gallery">
          <div class="pdp-thumbs" role="tablist" aria-label="Product views">
            ${galleryImages
              .map(
                (src, idx) => `
              <button type="button" class="pdp-thumb ${idx === activeImageIdx ? 'is-active' : ''}" data-pdp-thumb="${idx}" aria-label="View image ${idx + 1}" aria-selected="${idx === activeImageIdx}">
                <img src="${escapeHtml(src)}" alt="${escapeHtml(product.name)} view ${idx + 1}" onerror="this.src='${FALLBACK_SVG_DATA}'">
              </button>`
              )
              .join('')}
          </div>

          <div class="pdp-stage" id="pdp-stage">
            <img class="pdp-stage__img" id="pdp-main-img" src="${escapeHtml(galleryImages[activeImageIdx])}" alt="${escapeHtml(product.name)} in ${escapeHtml(activeColour.name)}" onerror="this.src='${FALLBACK_SVG_DATA}'">
            <button type="button" class="pdp-stage__fullscreen" id="pdp-fullscreen-btn" aria-label="Open fullscreen viewer">${ICONS.expand}</button>
          </div>
        </div>

        <!-- Right: Product Info (Inspired by Reference Image 4) -->
        <div class="pdp-info">
          <p class="pdp-collection">${escapeHtml(product.collection)} &middot; ${escapeHtml(product.category)}</p>

          <div class="pdp-header">
            <h1 class="pdp-title">${escapeHtml(product.name)}</h1>
            <div class="pdp-price-block">
              <div class="pdp-price">${formatPrice(product.price)}</div>
              ${product.originalPrice ? `<span class="pdp-price-original">${formatPrice(product.originalPrice)}</span>` : ''}
            </div>
          </div>

          <div class="pdp-rating-row">
            ${renderStars(product.rating)}
            <span>${product.rating.toFixed(1)} (${product.reviewCount} reviews)</span>
            ${product.discountPercentage > 0 ? `<span class="badge badge--discount">Save ${product.discountPercentage}%</span>` : ''}
          </div>

          <p class="pdp-desc">${escapeHtml(product.description)}</p>

          <!-- Colour Selection -->
          <div class="pdp-selector-row">
            <div class="pdp-swatches" role="group" aria-label="Select colour">
              ${product.colours
                .map(
                  (c) => `
                <button
                  type="button"
                  class="pdp-swatch ${c.name === activeColour.name ? 'is-active' : ''}"
                  style="background-color:${escapeHtml(c.hex)};"
                  title="${escapeHtml(c.name)}"
                  aria-label="Colour ${escapeHtml(c.name)}"
                  aria-pressed="${c.name === activeColour.name}"
                  data-pdp-colour="${escapeHtml(c.name)}"
                ></button>`
                )
                .join('')}
            </div>
            <span class="pdp-colour-name">${escapeHtml(activeColour.name)}</span>
          </div>

          <!-- Size Selection -->
          <div class="pdp-selector-row">
            <div class="pdp-sizes" role="group" aria-label="Select size">
              ${product.sizes
                .map((sz) => {
                  const szStock = ProductService.getVariantStock(product, activeColour.name, sz);
                  return `<button type="button" class="pdp-size-btn ${sz === activeSize ? 'is-active' : ''}" data-pdp-size="${escapeHtml(sz)}"${szStock <= 0 ? ' disabled' : ''}>${escapeHtml(sz)}</button>`;
                })
                .join('')}
            </div>
            <button type="button" class="pdp-size-guide-btn" id="open-size-guide-modal">Size guide</button>
          </div>

          <p class="pdp-fit-note">${escapeHtml(product.fitNote || 'True to size. Designed for an effortless modern drape.')}</p>
          <p class="pdp-stock-line">${stockText}</p>

          <!-- Purchase Controls -->
          <div class="pdp-purchase">
            <div class="pdp-cta-row">
              <div class="qty-stepper pdp-qty" aria-label="Quantity">
                <button type="button" class="qty-stepper__btn" id="pdp-qty-dec" aria-label="Decrease quantity"${quantity <= 1 ? ' disabled' : ''}>&minus;</button>
                <span class="qty-stepper__value" id="pdp-qty-val">${quantity}</span>
                <button type="button" class="qty-stepper__btn" id="pdp-qty-inc" aria-label="Increase quantity"${quantity >= stock || stock <= 0 ? ' disabled' : ''}>+</button>
              </div>

              <button type="button" class="btn btn--primary" id="pdp-add-to-bag"${stock <= 0 ? ' disabled' : ''}>
                ${stock <= 0 ? 'Out of Stock' : 'Add to Bag'}
              </button>

              <button
                type="button"
                class="pdp-wishlist-btn ${isWishlisted ? 'is-active' : ''}"
                data-wishlist-toggle="${escapeHtml(product.id)}"
                aria-label="${isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}"
                aria-pressed="${isWishlisted}"
              >${ICONS.heart}</button>
            </div>

            <button type="button" class="btn btn--secondary btn--full" id="pdp-buy-now"${stock <= 0 ? ' disabled' : ''}>
              Buy Now
            </button>
          </div>

          <div class="pdp-delivery-box">
            <div><strong>Complimentary Delivery</strong> on orders above ${formatPrice(CONFIG.shipping.freeThreshold)} (${CONFIG.shipping.standardDays}).</div>
            <div><strong>Returns &amp; Exchanges:</strong> Complimentary 30-day return window on unworn items with original tags.</div>
          </div>

          <!-- Expandable Accordions -->
          <div class="accordion">
            <div class="accordion__item is-open">
              <button type="button" class="accordion__trigger" aria-expanded="true">
                <span>Product Details</span>
                <span class="accordion__icon">${ICONS.chevronDown}</span>
              </button>
              <div class="accordion__panel">
                <p>${escapeHtml(product.description)}</p>
                <p style="margin-top:8px;">SKU: ${escapeHtml(product.id.toUpperCase())} &middot; Collection: ${escapeHtml(product.collection)}</p>
              </div>
            </div>
            <div class="accordion__item">
              <button type="button" class="accordion__trigger" aria-expanded="false">
                <span>Materials and Composition</span>
                <span class="accordion__icon">${ICONS.chevronDown}</span>
              </button>
              <div class="accordion__panel">
                <p>${escapeHtml(product.material)}</p>
                <p style="margin-top:8px;">Responsibly milled with certified low-impact dye processes.</p>
              </div>
            </div>
            <div class="accordion__item">
              <button type="button" class="accordion__trigger" aria-expanded="false">
                <span>Size and Fit</span>
                <span class="accordion__icon">${ICONS.chevronDown}</span>
              </button>
              <div class="accordion__panel">
                <p>${escapeHtml(product.fitNote || 'Relaxed architectural cut. Take your normal size for the intended drape, or size down for a closer fit.')}</p>
              </div>
            </div>
            <div class="accordion__item">
              <button type="button" class="accordion__trigger" aria-expanded="false">
                <span>Care Instructions</span>
                <span class="accordion__icon">${ICONS.chevronDown}</span>
              </button>
              <div class="accordion__panel">
                <p>${escapeHtml(product.care)}</p>
              </div>
            </div>
            <div class="accordion__item">
              <button type="button" class="accordion__trigger" aria-expanded="false">
                <span>Shipping and Delivery</span>
                <span class="accordion__icon">${ICONS.chevronDown}</span>
              </button>
              <div class="accordion__panel">
                <p>Standard island-wide delivery (${CONFIG.shipping.standardDays}) is ${formatPrice(CONFIG.shipping.standardFee)}, or complimentary on orders over ${formatPrice(CONFIG.shipping.freeThreshold)}. Express next-day courier (${formatPrice(CONFIG.shipping.expressFee)}) is available across Colombo &amp; suburbs.</p>
              </div>
            </div>
            <div class="accordion__item">
              <button type="button" class="accordion__trigger" aria-expanded="false">
                <span>Returns and Exchanges</span>
                <span class="accordion__icon">${ICONS.chevronDown}</span>
              </button>
              <div class="accordion__panel">
                <p>We gladly accept returns and size exchanges within 30 days of delivery. Garments must be unworn, unwashed, and returned with original tags intact. <a href="returns.html" style="text-decoration:underline;">View full return policy</a>.</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Sticky Mobile Add to Bag Bar -->
      <div class="mobile-sticky-bar">
        <div>
          <div style="font-size: var(--text-xs); font-weight:500;">${escapeHtml(product.name)}</div>
          <div style="font-size: var(--text-xs); color:var(--color-text-secondary);">${formatPrice(product.price)} &middot; ${escapeHtml(activeSize)}</div>
        </div>
        <button type="button" class="btn btn--primary btn--sm" id="pdp-mobile-add"${stock <= 0 ? ' disabled' : ''}>
          ${stock <= 0 ? 'Sold Out' : 'Add to Bag'}
        </button>
      </div>`;

    bindPDPEvents();
  };

  const bindPDPEvents = () => {
    // Thumbnails
    mount.querySelectorAll('[data-pdp-thumb]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeImageIdx = Number(btn.getAttribute('data-pdp-thumb'));
        renderPDP();
      });
    });

    // Interactive Hover/Click Zoom + Mobile Swipe
    const stage = document.getElementById('pdp-stage');
    const mainImg = document.getElementById('pdp-main-img');
    if (stage && mainImg) {
      stage.addEventListener('click', (e) => {
        if (e.target.closest('#pdp-fullscreen-btn')) return;
        stage.classList.toggle('is-zoomed');
      });
      stage.addEventListener('mousemove', (e) => {
        if (!stage.classList.contains('is-zoomed')) return;
        const rect = stage.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * 100;
        const y = ((e.clientY - rect.top) / rect.height) * 100;
        mainImg.style.transformOrigin = `${x}% ${y}%`;
      });
      stage.addEventListener('mouseleave', () => {
        stage.classList.remove('is-zoomed');
      });

      // Touch swipe for mobile gallery
      let touchStartX = 0;
      stage.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
      }, { passive: true });
      stage.addEventListener('touchend', (e) => {
        const diff = e.changedTouches[0].screenX - touchStartX;
        if (Math.abs(diff) > 45 && galleryImages.length > 1) {
          activeImageIdx = diff < 0
            ? (activeImageIdx + 1) % galleryImages.length
            : (activeImageIdx - 1 + galleryImages.length) % galleryImages.length;
          renderPDP();
        }
      }, { passive: true });
    }

    // Fullscreen Lightbox
    const fsBtn = document.getElementById('pdp-fullscreen-btn');
    if (fsBtn) {
      fsBtn.addEventListener('click', () => openLightbox(galleryImages, activeImageIdx));
    }

    // Colour switch
    mount.querySelectorAll('[data-pdp-colour]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const cName = btn.getAttribute('data-pdp-colour');
        const found = product.colours.find((c) => c.name === cName);
        if (!found) return;
        activeColour = found;
        galleryImages = buildGallery(product, activeColour);
        activeImageIdx = 0;
        if (ProductService.getVariantStock(product, activeColour.name, activeSize) <= 0) {
          activeSize =
            product.sizes.find((s) => ProductService.getVariantStock(product, activeColour.name, s) > 0) ||
            product.sizes[0];
        }
        renderPDP();
      });
    });

    // Size switch
    mount.querySelectorAll('[data-pdp-size]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (btn.disabled) return;
        activeSize = btn.getAttribute('data-pdp-size');
        quantity = 1;
        renderPDP();
      });
    });

    // Quantity buttons
    const decBtn = document.getElementById('pdp-qty-dec');
    const incBtn = document.getElementById('pdp-qty-inc');
    if (decBtn) decBtn.addEventListener('click', () => { if (quantity > 1) { quantity--; renderPDP(); } });
    if (incBtn) {
      incBtn.addEventListener('click', () => {
        const max = ProductService.getVariantStock(product, activeColour.name, activeSize);
        if (quantity < max) { quantity++; renderPDP(); }
      });
    }

    // Add to Bag / Buy Now
    const addBtn = document.getElementById('pdp-add-to-bag');
    const mobileAddBtn = document.getElementById('pdp-mobile-add');
    const buyNowBtn = document.getElementById('pdp-buy-now');

    const handleAdd = () => {
      Cart.addItem(product.id, activeColour.name, activeSize, quantity, { openDrawer: true });
    };
    if (addBtn) addBtn.addEventListener('click', handleAdd);
    if (mobileAddBtn) mobileAddBtn.addEventListener('click', handleAdd);
    if (buyNowBtn) {
      buyNowBtn.addEventListener('click', () => {
        if (Cart.addItem(product.id, activeColour.name, activeSize, quantity, { openDrawer: false })) {
          window.location.href = 'checkout.html';
        }
      });
    }

    // Size guide modal
    const sgBtn = document.getElementById('open-size-guide-modal');
    if (sgBtn) {
      sgBtn.addEventListener('click', () => {
        const modal = document.getElementById('size-guide-modal');
        if (!modal) return;
        modal.classList.add('is-open');
        modal.setAttribute('aria-hidden', 'false');
        document.body.classList.add('no-scroll');
        trapFocus(modal);
      });
    }
  };

  renderPDP();
  renderBelowFoldSections(product, nextRecent);
  initModals();
}

function buildGallery(product, activeColour) {
  const set = new Set();
  if (activeColour && activeColour.image) set.add(activeColour.image);
  if (product.primaryImage) set.add(product.primaryImage);
  if (product.secondaryImage) set.add(product.secondaryImage);
  (product.gallery || []).forEach((img) => set.add(img));
  return Array.from(set);
}

function renderBelowFoldSections(product, recentIds) {
  const completeGrid = document.getElementById('pdp-complete-look');
  if (completeGrid) {
    renderProductGrid(completeGrid, ProductService.getCompleteTheLook(product, 4));
  }

  const relatedGrid = document.getElementById('pdp-related-products');
  if (relatedGrid) {
    renderProductGrid(relatedGrid, ProductService.getRelatedProducts(product, 4));
  }

  const recentWrap = document.getElementById('pdp-recently-viewed-section');
  const recentGrid = document.getElementById('pdp-recently-viewed');
  if (recentGrid && recentWrap) {
    const recentProducts = recentIds
      .filter((id) => id !== product.id)
      .map((id) => ProductService.getProductById(id))
      .filter(Boolean)
      .slice(0, 4);
    if (recentProducts.length > 0) {
      recentWrap.style.display = '';
      renderProductGrid(recentGrid, recentProducts);
    } else {
      recentWrap.style.display = 'none';
    }
  }

  // Customer Reviews
  const reviewsMount = document.getElementById('pdp-reviews-mount');
  if (reviewsMount) {
    const demoReviews = [
      {
        author: 'Amaya D.',
        date: '14 November 2026',
        rating: 5,
        title: 'Impeccable drape and fabric weight',
        body: `The fabric feels substantially heavier and more refined than standard high-street basics. Holds its structured silhouette beautifully after washing.`
      },
      {
        author: 'Shenali R.',
        date: '29 October 2026',
        rating: 5,
        title: 'True to size, understated finish',
        body: `Minimal stitching, clean neckline, and breathable even in warm Colombo weather. Instantly became a staple in my weekly rotation.`
      },
      {
        author: 'Nadia S.',
        date: '11 October 2026',
        rating: 4,
        title: 'Quiet luxury at a fair price',
        body: `Lovely neutral shade that pairs effortlessly with tailored trousers or denim. Delivery arrived nicely wrapped within two days.`
      }
    ];

    reviewsMount.innerHTML = `
      <div class="reviews-summary">
        <div>
          <p class="eyebrow">Verified Feedback</p>
          <div style="font-family:var(--font-display); font-size:2.5rem; margin: var(--space-2) 0;">${product.rating.toFixed(1)}</div>
          ${renderStars(product.rating)}
          <p class="caption" style="margin-top:6px;">Based on ${product.reviewCount} reviews</p>
        </div>
        <div class="reviews-list">
          ${demoReviews
            .map(
              (r) => `
            <article class="review-card">
              <div class="review-card__top">
                <span class="review-card__author">${escapeHtml(r.author)}</span>
                <span class="review-card__date">${escapeHtml(r.date)}</span>
              </div>
              ${renderStars(r.rating)}
              <h3 style="font-size:var(--text-sm); font-weight:500; margin-top:6px;">${escapeHtml(r.title)}</h3>
              <p class="review-card__body">${escapeHtml(r.body)}</p>
            </article>`
            )
            .join('')}
        </div>
      </div>`;
  }
}

function openLightbox(images, startIdx) {
  const modal = document.getElementById('pdp-lightbox');
  const img = document.getElementById('lightbox-img');
  if (!modal || !img) return;
  let current = startIdx;

  const update = () => {
    img.src = images[current];
  };
  update();

  modal.classList.add('is-open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.classList.add('no-scroll');
  trapFocus(modal);

  const prev = document.getElementById('lightbox-prev');
  const next = document.getElementById('lightbox-next');
  if (prev) prev.onclick = () => { current = (current - 1 + images.length) % images.length; update(); };
  if (next) next.onclick = () => { current = (current + 1) % images.length; update(); };
}

function initModals() {
  document.querySelectorAll('[data-modal-close]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const modal = btn.closest('.modal');
      if (!modal) return;
      modal.classList.remove('is-open');
      modal.setAttribute('aria-hidden', 'true');
      document.body.classList.remove('no-scroll');
      releaseFocus();
    });
  });

  document.querySelectorAll('.modal').forEach((modal) => {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        modal.classList.remove('is-open');
        modal.setAttribute('aria-hidden', 'true');
        document.body.classList.remove('no-scroll');
        releaseFocus();
      }
    });
  });
}

function injectProductStructuredData(product) {
  const existing = document.getElementById('product-jsonld');
  if (existing) existing.remove();
  const script = document.createElement('script');
  script.id = 'product-jsonld';
  script.type = 'application/ld+json';
  script.textContent = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    description: product.description,
    sku: product.id,
    brand: { '@type': 'Brand', name: CONFIG.brand.name },
    offers: {
      '@type': 'Offer',
      priceCurrency: CONFIG.currency.code,
      price: product.price,
      availability:
        ProductService.getTotalStock(product) > 0
          ? 'https://schema.org/InStock'
          : 'https://schema.org/OutOfStock'
    },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: product.rating,
      reviewCount: product.reviewCount
    }
  });
  document.head.appendChild(script);
}
