/* ==========================================================================
   KÉVOR — Fullscreen Search Overlay Module
   ========================================================================== */

import { CONFIG } from '../config.js';
import { StorageService } from '../services/storage-service.js';
import { ProductService } from '../services/product-service.js';
import { formatPrice, escapeHtml, debounce, FALLBACK_SVG_DATA } from '../utils/format.js';
import { trapFocus, releaseFocus } from '../utils/dom.js';

const POPULAR_SEARCHES = ['Linen Dress', 'Pleated Skirt', 'Wool Coat', 'Cashmere Knit', 'Tailored Blazer', 'White Sneakers'];
const SUGGESTED_CATEGORIES = [
  { label: 'Dresses', href: 'shop.html?category=Dresses' },
  { label: 'Tops & Tees', href: 'shop.html?category=Tops+%26+Tees' },
  { label: 'Knitwear & Sweatshirts', href: 'shop.html?category=Knitwear+%26+Sweatshirts' },
  { label: 'Trousers & Skirts', href: 'shop.html?category=Trousers+%26+Skirts' },
  { label: 'New Arrivals', href: 'shop.html?filter=new' },
  { label: 'Accessories', href: 'shop.html?category=Accessories' }
];

class SearchModule {
  constructor() {
    this.recent = StorageService.get(CONFIG.storageKeys.recentSearches, []);
    this.isOpen = false;
  }

  init() {
    const overlay = document.getElementById('search-overlay');
    const input = document.getElementById('search-overlay-input');
    const clearBtn = document.getElementById('search-overlay-clear');
    if (!overlay || !input) return;

    const handleSearch = debounce((val) => {
      this.renderResults(val);
    }, 180);

    input.addEventListener('input', (e) => {
      const val = e.target.value;
      if (clearBtn) clearBtn.style.visibility = val ? 'visible' : 'hidden';
      handleSearch(val);
    });

    input.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && input.value.trim()) {
        this.addRecentSearch(input.value.trim());
        this.renderResults(input.value.trim());
      }
    });

    if (clearBtn) {
      clearBtn.addEventListener('click', () => {
        input.value = '';
        clearBtn.style.visibility = 'hidden';
        this.renderResults('');
        input.focus();
      });
    }

    overlay.addEventListener('click', (e) => {
      const tag = e.target.closest('[data-search-term]');
      if (tag) {
        const term = tag.getAttribute('data-search-term');
        input.value = term;
        if (clearBtn) clearBtn.style.visibility = 'visible';
        this.addRecentSearch(term);
        this.renderResults(term);
        return;
      }
      if (e.target.closest('[data-clear-search-history]')) {
        this.recent = [];
        StorageService.set(CONFIG.storageKeys.recentSearches, []);
        this.renderMeta();
      }
    });

    this.renderMeta();
  }

  addRecentSearch(term) {
    const clean = term.trim();
    if (!clean) return;
    this.recent = [clean, ...this.recent.filter((t) => t.toLowerCase() !== clean.toLowerCase())].slice(0, 6);
    StorageService.set(CONFIG.storageKeys.recentSearches, this.recent);
    this.renderMeta();
  }

  open() {
    const overlay = document.getElementById('search-overlay');
    const input = document.getElementById('search-overlay-input');
    if (!overlay) return;
    this.renderMeta();
    overlay.classList.add('is-open');
    overlay.setAttribute('aria-hidden', 'false');
    document.body.classList.add('no-scroll');
    this.isOpen = true;
    trapFocus(overlay);
    if (input) setTimeout(() => input.focus(), 80);
  }

  close() {
    const overlay = document.getElementById('search-overlay');
    if (!overlay) return;
    overlay.classList.remove('is-open');
    overlay.setAttribute('aria-hidden', 'true');
    if (!document.querySelector('.drawer.is-open')) {
      document.body.classList.remove('no-scroll');
    }
    this.isOpen = false;
    releaseFocus();
  }

  renderMeta() {
    const metaEl = document.getElementById('search-overlay-meta');
    if (!metaEl) return;

    metaEl.innerHTML = `
      <div>
        <div style="display:flex; align-items:center; justify-content:space-between;">
          <span class="eyebrow">Recent Searches</span>
          ${this.recent.length ? `<button type="button" class="caption" data-clear-search-history style="text-decoration:underline;">Clear</button>` : ''}
        </div>
        <div class="search-tags">
          ${
            this.recent.length
              ? this.recent.map((term) => `<button type="button" class="search-tag" data-search-term="${escapeHtml(term)}">${escapeHtml(term)}</button>`).join('')
              : `<span class="caption">No recent searches yet.</span>`
          }
        </div>
      </div>
      <div>
        <span class="eyebrow">Popular Searches</span>
        <div class="search-tags">
          ${POPULAR_SEARCHES.map((term) => `<button type="button" class="search-tag" data-search-term="${escapeHtml(term)}">${escapeHtml(term)}</button>`).join('')}
        </div>
      </div>
      <div>
        <span class="eyebrow">Suggested Categories</span>
        <div class="search-tags">
          ${SUGGESTED_CATEGORIES.map((c) => `<a href="${c.href}" class="search-tag">${escapeHtml(c.label)}</a>`).join('')}
        </div>
      </div>`;
  }

  renderResults(query) {
    const resultsEl = document.getElementById('search-overlay-results');
    const metaEl = document.getElementById('search-overlay-meta');
    if (!resultsEl) return;

    const trimmed = String(query || '').trim();
    if (!trimmed) {
      if (metaEl) metaEl.style.display = '';
      resultsEl.innerHTML = '';
      return;
    }

    if (metaEl) metaEl.style.display = 'none';
    const matches = ProductService.searchProducts(trimmed);

    if (matches.length === 0) {
      resultsEl.innerHTML = `
        <div class="empty-state">
          <h3 class="empty-state__title">No matches for &ldquo;${escapeHtml(trimmed)}&rdquo;</h3>
          <p class="empty-state__text">Try searching by category, silhouette, colour, or material such as linen, cotton, hoodie, or trousers.</p>
          <a href="shop.html" class="btn btn--secondary btn--sm">Browse All Products</a>
        </div>`;
      return;
    }

    resultsEl.innerHTML = `
      <div style="display:flex; align-items:center; justify-content:space-between; margin-bottom: var(--space-4);">
        <span class="eyebrow">${matches.length} ${matches.length === 1 ? 'Result' : 'Results'} for &ldquo;${escapeHtml(trimmed)}&rdquo;</span>
        <a href="shop.html?q=${encodeURIComponent(trimmed)}" class="section-header__link">View All in Shop</a>
      </div>
      <div class="search-results-grid">
        ${matches
          .slice(0, 8)
          .map(
            (p) => `
          <a href="product.html?slug=${encodeURIComponent(p.slug)}" class="search-result-card">
            <div class="search-result-card__img">
              <img src="${escapeHtml(p.primaryImage)}" alt="${escapeHtml(p.name)}" loading="lazy" onerror="this.src='${FALLBACK_SVG_DATA}'">
            </div>
            <span class="search-result-card__title">${escapeHtml(p.name)}</span>
            <span class="search-result-card__price">${formatPrice(p.price)}</span>
          </a>`
          )
          .join('')}
      </div>`;
  }
}

export const Search = new SearchModule();
