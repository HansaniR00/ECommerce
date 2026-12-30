/* ==========================================================================
   KÉVOR — Shop Filtering, Sorting & Slide-In Filter Drawer (100% Womenswear)
   ========================================================================== */

import { ProductService } from '../services/product-service.js';
import { renderProductGrid } from './products.js';
import { formatPrice, escapeHtml, getQueryParam, setQueryParams } from '../utils/format.js';
import { trapFocus, releaseFocus } from '../utils/dom.js';
import { ICONS } from '../components/icons.js';

const SORT_LABELS = {
  recommended: 'Recommended',
  newest: 'Newest arrivals',
  'price-asc': 'Price: Low to High',
  'price-desc': 'Price: High to Low',
  bestselling: 'Best selling',
  rating: 'Highest rated'
};

export class ShopFilterController {
  constructor() {
    this.allProducts = ProductService.getAllProductsSync();
    this.maxCataloguePrice = Math.max(...this.allProducts.map((p) => p.price), 39000);
    this.state = {
      tab: 'all', // all | Dresses | Tops | Tailoring | new | Accessories
      silhouettes: [],
      categories: [],
      collections: [],
      sizes: [],
      colours: [],
      maxPrice: this.maxCataloguePrice,
      inStockOnly: false,
      discountedOnly: false,
      newArrivalsOnly: false,
      query: '',
      sort: 'recommended'
    };
  }

  init() {
    this.gridEl = document.getElementById('shop-product-grid');
    if (!this.gridEl) return;

    this.hydrateFromUrl();
    this.renderFilterDrawerControls();
    this.bindEvents();
    this.applyAndRender();
  }

  hydrateFromUrl() {
    const silhouette = getQueryParam('silhouette');
    const category = getQueryParam('category');
    const collection = getQueryParam('collection');
    const filter = getQueryParam('filter');
    const q = getQueryParam('q');
    const sort = getQueryParam('sort');

    if (silhouette) {
      this.state.silhouettes = silhouette.split(',').filter(Boolean);
    }
    if (category) {
      this.state.categories = category.split(',').filter(Boolean);
      this.syncTabFromState();
    }
    if (collection) {
      this.state.collections = collection.split(',').filter(Boolean);
    }
    if (filter === 'new') {
      this.state.tab = 'new';
      this.state.newArrivalsOnly = true;
    }
    if (filter === 'sale') {
      this.state.discountedOnly = true;
    }
    if (q) {
      this.state.query = q;
    }
    if (sort && SORT_LABELS[sort]) {
      this.state.sort = sort;
    }
  }

  getActiveFilterCount() {
    let count = 0;
    count += this.state.silhouettes.length;
    count += this.state.categories.length;
    count += this.state.collections.length;
    count += this.state.sizes.length;
    count += this.state.colours.length;
    if (this.state.maxPrice < this.maxCataloguePrice) count += 1;
    if (this.state.inStockOnly) count += 1;
    if (this.state.discountedOnly) count += 1;
    if (this.state.newArrivalsOnly) count += 1;
    if (this.state.query) count += 1;
    return count;
  }

  renderFilterDrawerControls() {
    const body = document.getElementById('filter-drawer-body');
    if (!body) return;

    const silhouettes = ['Tailored', 'Relaxed', 'Fluid', 'Oversized'];
    const categories = [...new Set(this.allProducts.map((p) => p.category))].sort();
    const collections = [...new Set(this.allProducts.map((p) => p.collection))].sort();
    const sizes = ['XS', 'S', 'M', 'L', 'XL', '36', '37', '38', '39', '40', 'One Size'];

    const colourMap = new Map();
    this.allProducts.forEach((p) => {
      p.colours.forEach((c) => {
        if (!colourMap.has(c.name)) colourMap.set(c.name, c.hex);
      });
    });

    body.innerHTML = `
      <div class="filter-group is-open">
        <button type="button" class="filter-group__trigger" aria-expanded="true">
          <span>Category</span>
          <span class="filter-group__icon">${ICONS.chevronDown}</span>
        </button>
        <div class="filter-group__content">
          <div class="filter-options">
            ${categories
              .map(
                (cat) => `
              <label class="filter-checkbox">
                <input type="checkbox" name="filter-category" value="${escapeHtml(cat)}" ${this.state.categories.includes(cat) ? 'checked' : ''}>
                <span>${escapeHtml(cat)}</span>
              </label>`
              )
              .join('')}
          </div>
        </div>
      </div>

      <div class="filter-group is-open">
        <button type="button" class="filter-group__trigger" aria-expanded="true">
          <span>Silhouette &amp; Fit</span>
          <span class="filter-group__icon">${ICONS.chevronDown}</span>
        </button>
        <div class="filter-group__content">
          <div class="filter-options">
            ${silhouettes
              .map(
                (s) => `
              <label class="filter-checkbox">
                <input type="checkbox" name="filter-silhouette" value="${escapeHtml(s)}" ${this.state.silhouettes.includes(s) ? 'checked' : ''}>
                <span>${escapeHtml(s)}</span>
              </label>`
              )
              .join('')}
          </div>
        </div>
      </div>

      <div class="filter-group">
        <button type="button" class="filter-group__trigger" aria-expanded="false">
          <span>Collection</span>
          <span class="filter-group__icon">${ICONS.chevronDown}</span>
        </button>
        <div class="filter-group__content">
          <div class="filter-options">
            ${collections
              .map(
                (col) => `
              <label class="filter-checkbox">
                <input type="checkbox" name="filter-collection" value="${escapeHtml(col)}" ${this.state.collections.includes(col) ? 'checked' : ''}>
                <span>${escapeHtml(col)}</span>
              </label>`
              )
              .join('')}
          </div>
        </div>
      </div>

      <div class="filter-group is-open">
        <button type="button" class="filter-group__trigger" aria-expanded="true">
          <span>Price Range</span>
          <span class="filter-group__icon">${ICONS.chevronDown}</span>
        </button>
        <div class="filter-group__content">
          <div class="price-range">
            <div class="price-range__values">
              <span>${formatPrice(0)}</span>
              <strong id="filter-price-display">Up to ${formatPrice(this.state.maxPrice)}</strong>
            </div>
            <input type="range" id="filter-price-slider" class="price-range__slider" min="3000" max="${this.maxCataloguePrice}" step="500" value="${this.state.maxPrice}">
          </div>
        </div>
      </div>

      <div class="filter-group">
        <button type="button" class="filter-group__trigger" aria-expanded="false">
          <span>Size</span>
          <span class="filter-group__icon">${ICONS.chevronDown}</span>
        </button>
        <div class="filter-group__content">
          <div class="filter-size-grid">
            ${sizes
              .map(
                (sz) => `
              <button type="button" class="filter-size-btn ${this.state.sizes.includes(sz) ? 'is-active' : ''}" data-filter-size="${escapeHtml(sz)}">${escapeHtml(sz)}</button>`
              )
              .join('')}
          </div>
        </div>
      </div>

      <div class="filter-group">
        <button type="button" class="filter-group__trigger" aria-expanded="false">
          <span>Colour</span>
          <span class="filter-group__icon">${ICONS.chevronDown}</span>
        </button>
        <div class="filter-group__content">
          <div class="filter-colour-grid">
            ${Array.from(colourMap.entries())
              .map(
                ([name, hex]) => `
              <button type="button" class="filter-colour-item ${this.state.colours.includes(name) ? 'is-active' : ''}" data-filter-colour="${escapeHtml(name)}">
                <span class="filter-colour-swatch" style="background-color:${escapeHtml(hex)};"></span>
                <span>${escapeHtml(name)}</span>
              </button>`
              )
              .join('')}
          </div>
        </div>
      </div>

      <div class="filter-group is-open">
        <button type="button" class="filter-group__trigger" aria-expanded="true">
          <span>Availability &amp; Highlights</span>
          <span class="filter-group__icon">${ICONS.chevronDown}</span>
        </button>
        <div class="filter-group__content">
          <div class="filter-options">
            <label class="filter-checkbox">
              <input type="checkbox" id="filter-instock" ${this.state.inStockOnly ? 'checked' : ''}>
              <span>In Stock Only</span>
            </label>
            <label class="filter-checkbox">
              <input type="checkbox" id="filter-discounted" ${this.state.discountedOnly ? 'checked' : ''}>
              <span>Discounted Items</span>
            </label>
            <label class="filter-checkbox">
              <input type="checkbox" id="filter-newarrivals" ${this.state.newArrivalsOnly ? 'checked' : ''}>
              <span>New Arrivals</span>
            </label>
          </div>
        </div>
      </div>`;
  }

  bindEvents() {
    document.querySelectorAll('.shop-tab[data-shop-tab]').forEach((tab) => {
      tab.addEventListener('click', () => {
        const val = tab.getAttribute('data-shop-tab');
        this.state.tab = val;
        this.state.silhouettes = [];
        this.state.categories = [];
        this.state.newArrivalsOnly = false;
        this.state.query = '';

        if (val === 'Dresses') {
          this.state.categories = ['Dresses'];
        } else if (val === 'Tops') {
          this.state.categories = ['Tops & Tees', 'Blouses & Shirts', 'Knitwear & Sweatshirts'];
        } else if (val === 'Tailoring') {
          this.state.categories = ['Outerwear & Blazers', 'Trousers & Skirts', 'Denim'];
        } else if (val === 'new') {
          this.state.newArrivalsOnly = true;
        } else if (val === 'Accessories') {
          this.state.categories = ['Accessories', 'Sneakers'];
        }
        this.renderFilterDrawerControls();
        this.applyAndRender();
      });
    });

    const sortDropdown = document.getElementById('sort-dropdown');
    const sortTrigger = document.getElementById('sort-trigger');
    if (sortDropdown && sortTrigger) {
      sortTrigger.addEventListener('click', (e) => {
        e.stopPropagation();
        const open = sortDropdown.classList.toggle('is-open');
        sortTrigger.setAttribute('aria-expanded', String(open));
      });
      document.addEventListener('click', () => {
        sortDropdown.classList.remove('is-open');
        sortTrigger.setAttribute('aria-expanded', 'false');
      });
      sortDropdown.querySelectorAll('[data-sort-value]').forEach((opt) => {
        opt.addEventListener('click', () => {
          this.state.sort = opt.getAttribute('data-sort-value');
          sortDropdown.classList.remove('is-open');
          this.applyAndRender();
        });
      });
    }

    const openBtn = document.getElementById('filter-drawer-open');
    const closeBtn = document.getElementById('filter-drawer-close');
    const applyBtn = document.getElementById('filter-apply-btn');
    const clearBtn = document.getElementById('filter-clear-btn');
    const drawer = document.getElementById('filter-drawer');
    const backdrop = document.getElementById('drawer-backdrop');

    const openDrawer = () => {
      if (!drawer || !backdrop) return;
      this.renderFilterDrawerControls();
      drawer.classList.add('is-open');
      drawer.setAttribute('aria-hidden', 'false');
      backdrop.classList.add('is-open');
      document.body.classList.add('no-scroll');
      trapFocus(drawer);
    };

    const closeDrawer = () => {
      if (!drawer) return;
      drawer.classList.remove('is-open');
      drawer.setAttribute('aria-hidden', 'true');
      if (backdrop && !document.querySelector('.drawer.is-open')) {
        backdrop.classList.remove('is-open');
        document.body.classList.remove('no-scroll');
      }
      releaseFocus();
    };

    if (openBtn) openBtn.addEventListener('click', openDrawer);
    if (closeBtn) closeBtn.addEventListener('click', closeDrawer);
    if (applyBtn) {
      applyBtn.addEventListener('click', () => {
        this.applyAndRender();
        closeDrawer();
      });
    }
    if (clearBtn) {
      clearBtn.addEventListener('click', () => this.resetAll());
    }

    const drawerBody = document.getElementById('filter-drawer-body');
    if (drawerBody) {
      drawerBody.addEventListener('change', (e) => {
        const target = e.target;
        if (target.name === 'filter-silhouette') {
          this.state.silhouettes = this.getCheckedValues(drawerBody, 'filter-silhouette');
          this.applyAndRender();
        } else if (target.name === 'filter-category') {
          this.state.categories = this.getCheckedValues(drawerBody, 'filter-category');
          this.syncTabFromState();
          this.applyAndRender();
        } else if (target.name === 'filter-collection') {
          this.state.collections = this.getCheckedValues(drawerBody, 'filter-collection');
          this.applyAndRender();
        } else if (target.id === 'filter-instock') {
          this.state.inStockOnly = target.checked;
          this.applyAndRender();
        } else if (target.id === 'filter-discounted') {
          this.state.discountedOnly = target.checked;
          this.applyAndRender();
        } else if (target.id === 'filter-newarrivals') {
          this.state.newArrivalsOnly = target.checked;
          this.syncTabFromState();
          this.applyAndRender();
        }
      });

      drawerBody.addEventListener('input', (e) => {
        if (e.target.id === 'filter-price-slider') {
          this.state.maxPrice = Number(e.target.value);
          const display = document.getElementById('filter-price-display');
          if (display) display.textContent = `Up to ${formatPrice(this.state.maxPrice)}`;
          this.applyAndRender();
        }
      });

      drawerBody.addEventListener('click', (e) => {
        const sizeBtn = e.target.closest('[data-filter-size]');
        if (sizeBtn) {
          const sz = sizeBtn.getAttribute('data-filter-size');
          if (this.state.sizes.includes(sz)) {
            this.state.sizes = this.state.sizes.filter((x) => x !== sz);
            sizeBtn.classList.remove('is-active');
          } else {
            this.state.sizes.push(sz);
            sizeBtn.classList.add('is-active');
          }
          this.applyAndRender();
          return;
        }
        const colBtn = e.target.closest('[data-filter-colour]');
        if (colBtn) {
          const col = colBtn.getAttribute('data-filter-colour');
          if (this.state.colours.includes(col)) {
            this.state.colours = this.state.colours.filter((x) => x !== col);
            colBtn.classList.remove('is-active');
          } else {
            this.state.colours.push(col);
            colBtn.classList.add('is-active');
          }
          this.applyAndRender();
        }
      });
    }

    document.addEventListener('click', (e) => {
      if (e.target.closest('[data-reset-filters]')) {
        this.resetAll();
        return;
      }
      const chip = e.target.closest('[data-remove-chip]');
      if (chip) {
        const [type, val] = chip.getAttribute('data-remove-chip').split('::');
        this.removeSingleFilter(type, val);
      }
    });
  }

  getCheckedValues(root, name) {
    return Array.from(root.querySelectorAll(`input[name="${name}"]:checked`)).map((el) => el.value);
  }

  syncTabFromState() {
    const cats = this.state.categories;
    if (cats.length === 1 && cats[0] === 'Dresses' && !this.state.newArrivalsOnly) {
      this.state.tab = 'Dresses';
    } else if (
      cats.length > 0 &&
      cats.every((c) => ['Tops & Tees', 'Blouses & Shirts', 'Knitwear & Sweatshirts'].includes(c)) &&
      !this.state.newArrivalsOnly
    ) {
      this.state.tab = 'Tops';
    } else if (
      cats.length > 0 &&
      cats.every((c) => ['Outerwear & Blazers', 'Trousers & Skirts', 'Denim'].includes(c)) &&
      !this.state.newArrivalsOnly
    ) {
      this.state.tab = 'Tailoring';
    } else if (
      cats.length > 0 &&
      cats.every((c) => ['Accessories', 'Sneakers'].includes(c)) &&
      !this.state.newArrivalsOnly
    ) {
      this.state.tab = 'Accessories';
    } else if (this.state.newArrivalsOnly && cats.length === 0) {
      this.state.tab = 'new';
    } else {
      this.state.tab = 'all';
    }
  }

  removeSingleFilter(type, val) {
    if (type === 'silhouette') this.state.silhouettes = this.state.silhouettes.filter((x) => x !== val);
    if (type === 'category') this.state.categories = this.state.categories.filter((x) => x !== val);
    if (type === 'collection') this.state.collections = this.state.collections.filter((x) => x !== val);
    if (type === 'size') this.state.sizes = this.state.sizes.filter((x) => x !== val);
    if (type === 'colour') this.state.colours = this.state.colours.filter((x) => x !== val);
    if (type === 'price') this.state.maxPrice = this.maxCataloguePrice;
    if (type === 'instock') this.state.inStockOnly = false;
    if (type === 'discounted') this.state.discountedOnly = false;
    if (type === 'new') this.state.newArrivalsOnly = false;
    if (type === 'query') this.state.query = '';
    this.syncTabFromState();
    this.renderFilterDrawerControls();
    this.applyAndRender();
  }

  resetAll() {
    this.state = {
      tab: 'all',
      silhouettes: [],
      categories: [],
      collections: [],
      sizes: [],
      colours: [],
      maxPrice: this.maxCataloguePrice,
      inStockOnly: false,
      discountedOnly: false,
      newArrivalsOnly: false,
      query: '',
      sort: this.state.sort
    };
    this.renderFilterDrawerControls();
    this.applyAndRender();
  }

  getFilteredAndSortedProducts() {
    let list = [...this.allProducts];

    if (this.state.query) {
      list = ProductService.searchProducts(this.state.query);
    }
    if (this.state.silhouettes.length > 0) {
      list = list.filter((p) => this.state.silhouettes.includes(p.silhouette));
    }
    if (this.state.categories.length > 0) {
      list = list.filter((p) => this.state.categories.includes(p.category));
    }
    if (this.state.collections.length > 0) {
      list = list.filter((p) => this.state.collections.includes(p.collection));
    }
    if (this.state.sizes.length > 0) {
      list = list.filter((p) =>
        this.state.sizes.some((sz) => p.variants.some((v) => v.size === sz && v.stock > 0))
      );
    }
    if (this.state.colours.length > 0) {
      list = list.filter((p) => p.colours.some((c) => this.state.colours.includes(c.name)));
    }
    if (this.state.maxPrice < this.maxCataloguePrice) {
      list = list.filter((p) => p.price <= this.state.maxPrice);
    }
    if (this.state.inStockOnly) {
      list = list.filter((p) => ProductService.getTotalStock(p) > 0);
    }
    if (this.state.discountedOnly) {
      list = list.filter((p) => p.discountPercentage > 0);
    }
    if (this.state.newArrivalsOnly) {
      list = list.filter((p) => p.isNewArrival);
    }

    switch (this.state.sort) {
      case 'newest':
        list.sort((a, b) => Number(b.isNewArrival) - Number(a.isNewArrival) || b.id.localeCompare(a.id));
        break;
      case 'price-asc':
        list.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        list.sort((a, b) => b.price - a.price);
        break;
      case 'bestselling':
        list.sort((a, b) => Number(b.isBestSeller) - Number(a.isBestSeller) || b.reviewCount - a.reviewCount);
        break;
      case 'rating':
        list.sort((a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount);
        break;
      default:
        break;
    }

    return list;
  }

  renderActiveChips() {
    const chipsEl = document.getElementById('active-filter-chips');
    if (!chipsEl) return;

    const chips = [];
    this.state.categories.forEach((v) => chips.push({ type: 'category', val: v, label: v }));
    this.state.silhouettes.forEach((v) => chips.push({ type: 'silhouette', val: v, label: `${v} Fit` }));
    this.state.collections.forEach((v) => chips.push({ type: 'collection', val: v, label: v }));
    this.state.sizes.forEach((v) => chips.push({ type: 'size', val: v, label: `Size ${v}` }));
    this.state.colours.forEach((v) => chips.push({ type: 'colour', val: v, label: v }));
    if (this.state.maxPrice < this.maxCataloguePrice) {
      chips.push({ type: 'price', val: 'max', label: `Under ${formatPrice(this.state.maxPrice)}` });
    }
    if (this.state.inStockOnly) chips.push({ type: 'instock', val: '1', label: 'In Stock' });
    if (this.state.discountedOnly) chips.push({ type: 'discounted', val: '1', label: 'Discounted' });
    if (this.state.newArrivalsOnly) chips.push({ type: 'new', val: '1', label: 'New Arrivals' });
    if (this.state.query) chips.push({ type: 'query', val: this.state.query, label: `Search: "${this.state.query}"` });

    if (chips.length === 0) {
      chipsEl.innerHTML = '';
      return;
    }

    chipsEl.innerHTML =
      chips
        .map(
          (c) => `
        <button type="button" class="filter-chip" data-remove-chip="${escapeHtml(c.type)}::${escapeHtml(c.val)}" aria-label="Remove filter ${escapeHtml(c.label)}">
          <span>${escapeHtml(c.label)}</span>
          <span aria-hidden="true">&times;</span>
        </button>`
        )
        .join('') +
      `<button type="button" class="filter-chip__clear-all" data-reset-filters>Clear all</button>`;
  }

  applyAndRender() {
    const filtered = this.getFilteredAndSortedProducts();

    document.querySelectorAll('.shop-tab[data-shop-tab]').forEach((tab) => {
      const active = tab.getAttribute('data-shop-tab') === this.state.tab;
      tab.classList.toggle('is-active', active);
      tab.setAttribute('aria-selected', String(active));
    });

    const sortLabel = document.getElementById('sort-current-label');
    if (sortLabel) sortLabel.textContent = this.state.sort === 'recommended' ? 'Sort by' : SORT_LABELS[this.state.sort];
    document.querySelectorAll('[data-sort-value]').forEach((opt) => {
      opt.classList.toggle('is-active', opt.getAttribute('data-sort-value') === this.state.sort);
    });

    const count = this.getActiveFilterCount();
    const badge = document.getElementById('filter-active-count');
    if (badge) {
      badge.textContent = count > 0 ? String(count) : '';
      badge.setAttribute('data-count', String(count));
    }

    const drawerCount = document.getElementById('filter-drawer-match-count');
    if (drawerCount) {
      drawerCount.textContent = `View ${filtered.length} ${filtered.length === 1 ? 'Piece' : 'Pieces'}`;
    }

    const resultsMeta = document.getElementById('shop-results-count');
    if (resultsMeta) {
      resultsMeta.textContent = `Showing ${filtered.length} of ${this.allProducts.length} pieces`;
    }

    this.renderActiveChips();
    renderProductGrid(this.gridEl, filtered);

    setQueryParams({
      silhouette: this.state.silhouettes.length ? this.state.silhouettes : null,
      category: this.state.categories.length ? this.state.categories : null,
      collection: this.state.collections.length ? this.state.collections : null,
      filter: this.state.newArrivalsOnly ? 'new' : this.state.discountedOnly ? 'sale' : null,
      q: this.state.query || null,
      sort: this.state.sort !== 'recommended' ? this.state.sort : null
    });
  }
}
