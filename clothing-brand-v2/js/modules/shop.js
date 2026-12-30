/* ==========================================================================
   KÉVOR (V2) — 100% Ladies' Shop, Bloom & Dresses Catalogue Controller
   ========================================================================== */

import { V2_CONFIG } from '../config.js';
import { V2Storage } from '../services/storage.js';
import { V2Catalogue } from '../services/catalogue-service.js';
import { mountGrid } from './cards.js';
import { formatMoney, esc, getParam, updateUrlParams, trapFocus, releaseFocus } from '../utils/helpers.js';
import { V2_ICONS } from '../components/icons.js';

export class V2ShopController {
  constructor(preset = null) {
    // preset: null (shop.html), { collection: 'Bloom Collection' } (bloom.html), { categories: ['Dresses', 'Co-Ord Sets'] } (dresses.html)
    this.preset = preset;
    this.all = V2Catalogue.all();
    this.maxPriceLimit = Math.max(...this.all.map((p) => p.price), 20000);
    this.cols = Number(V2Storage.get(V2_CONFIG.storageKeys.gridCols, 3)) || 3;
    this.state = {
      tab: 'all',
      silhouettes: [],
      categories: preset?.categories ? [...preset.categories] : [],
      collections: preset?.collection ? [preset.collection] : [],
      sizes: [],
      colours: [],
      maxPrice: this.maxPriceLimit,
      inStock: false,
      saleOnly: false,
      newOnly: false,
      query: '',
      sort: 'recommended'
    };
  }

  init() {
    this.grid = document.getElementById('v2-shop-grid');
    if (!this.grid) return;

    this.readUrl();
    this.renderFilterMarkup('v2-sidebar-body');
    this.renderFilterMarkup('v2-mobile-filter-body');
    this.bindEvents();
    this.applyDensity(this.cols);
    this.render();
  }

  readUrl() {
    const s = getParam('silhouette');
    const c = getParam('category');
    const col = getParam('collection');
    const f = getParam('filter');
    const q = getParam('q');
    const sort = getParam('sort');
    if (s) this.state.silhouettes = s.split(',').filter(Boolean);
    if (!this.preset?.categories && c) this.state.categories = c.split(',').filter(Boolean);
    if (!this.preset?.collection && col) this.state.collections = col.split(',').filter(Boolean);
    if (f === 'new') { this.state.newOnly = true; this.state.tab = 'new'; }
    if (f === 'sale') this.state.saleOnly = true;
    if (q) this.state.query = q;
    if (sort) this.state.sort = sort;
  }

  filterCount() {
    let n = this.state.silhouettes.length +
      (this.preset?.categories ? 0 : this.state.categories.length) +
      (this.preset?.collection ? 0 : this.state.collections.length) +
      this.state.sizes.length + this.state.colours.length;
    if (this.state.maxPrice < this.maxPriceLimit) n++;
    if (this.state.inStock) n++;
    if (this.state.saleOnly) n++;
    if (this.state.newOnly) n++;
    if (this.state.query) n++;
    return n;
  }

  renderFilterMarkup(containerId) {
    const root = document.getElementById(containerId);
    if (!root) return;

    const cats = [...new Set(this.all.map((p) => p.category))].sort();
    const cols = [...new Set(this.all.map((p) => p.collection))].sort();
    const sils = [...new Set(this.all.map((p) => p.silhouette))].sort();
    const sizes = ['XS', 'S', 'M', 'L', 'XL'];
    const colours = new Map();
    this.all.forEach((p) => p.colours.forEach((c) => { if (!colours.has(c.name)) colours.set(c.name, c.hex); }));

    root.innerHTML = `
      ${!this.preset?.collection ? `
        <div class="v2-filter-group is-open">
          <button type="button" class="v2-filter-group__head" aria-expanded="true"><span>Collection</span><span class="v2-filter-group__chev">${V2_ICONS.chevDown}</span></button>
          <div class="v2-filter-group__body">
            ${cols.map((c) => `<label class="v2-check"><input type="checkbox" data-f="collection" value="${esc(c)}" ${this.state.collections.includes(c) ? 'checked' : ''}><span>${esc(c)}</span></label>`).join('')}
          </div>
        </div>` : ''}

      <div class="v2-filter-group is-open">
        <button type="button" class="v2-filter-group__head" aria-expanded="true"><span>Category</span><span class="v2-filter-group__chev">${V2_ICONS.chevDown}</span></button>
        <div class="v2-filter-group__body">
          ${cats.map((c) => `<label class="v2-check"><input type="checkbox" data-f="category" value="${esc(c)}" ${this.state.categories.includes(c) ? 'checked' : ''}><span>${esc(c)}</span></label>`).join('')}
        </div>
      </div>

      <div class="v2-filter-group is-open">
        <button type="button" class="v2-filter-group__head" aria-expanded="true"><span>Silhouette</span><span class="v2-filter-group__chev">${V2_ICONS.chevDown}</span></button>
        <div class="v2-filter-group__body">
          ${sils.map((s) => `<label class="v2-check"><input type="checkbox" data-f="silhouette" value="${esc(s)}" ${this.state.silhouettes.includes(s) ? 'checked' : ''}><span>${esc(s)}</span></label>`).join('')}
        </div>
      </div>

      <div class="v2-filter-group is-open">
        <button type="button" class="v2-filter-group__head" aria-expanded="true"><span>Max Price</span><span class="v2-filter-group__chev">${V2_ICONS.chevDown}</span></button>
        <div class="v2-filter-group__body">
          <div style="display:flex; justify-content:space-between; font-size:var(--fs-xs); margin-bottom:8px;">
            <span>LKR 0</span><strong data-price-label>Up to ${formatMoney(this.state.maxPrice)}</strong>
          </div>
          <input type="range" data-f="price" style="width:100%; accent-color:var(--v2-olive);" min="6000" max="${this.maxPriceLimit}" step="500" value="${this.state.maxPrice}">
        </div>
      </div>

      <div class="v2-filter-group">
        <button type="button" class="v2-filter-group__head" aria-expanded="false"><span>Women&rsquo;s Size</span><span class="v2-filter-group__chev">${V2_ICONS.chevDown}</span></button>
        <div class="v2-filter-group__body">
          <div class="v2-size-matrix">
            ${sizes.map((s) => `<button type="button" class="v2-size-pill ${this.state.sizes.includes(s) ? 'is-active' : ''}" data-f-size="${esc(s)}">${esc(s)}</button>`).join('')}
          </div>
        </div>
      </div>

      <div class="v2-filter-group">
        <button type="button" class="v2-filter-group__head" aria-expanded="false"><span>Shade</span><span class="v2-filter-group__chev">${V2_ICONS.chevDown}</span></button>
        <div class="v2-filter-group__body">
          <div class="v2-colour-list">
            ${Array.from(colours.entries()).map(([n, hex]) => `<button type="button" class="v2-colour-chip ${this.state.colours.includes(n) ? 'is-active' : ''}" data-f-col="${esc(n)}"><span class="v2-colour-chip__box" style="background:${esc(hex)};"></span><span>${esc(n)}</span></button>`).join('')}
          </div>
        </div>
      </div>

      <div class="v2-filter-group is-open">
        <button type="button" class="v2-filter-group__head" aria-expanded="true"><span>Highlights</span><span class="v2-filter-group__chev">${V2_ICONS.chevDown}</span></button>
        <div class="v2-filter-group__body">
          <label class="v2-check"><input type="checkbox" data-f="instock" ${this.state.inStock ? 'checked' : ''}><span>In Stock Only</span></label>
          <label class="v2-check"><input type="checkbox" data-f="sale" ${this.state.saleOnly ? 'checked' : ''}><span>Archive Offers</span></label>
          <label class="v2-check"><input type="checkbox" data-f="new" ${this.state.newOnly ? 'checked' : ''}><span>New Arrivals</span></label>
        </div>
      </div>`;
  }

  bindEvents() {
    document.querySelectorAll('[data-v2-tab]').forEach((t) => {
      t.addEventListener('click', () => {
        const val = t.getAttribute('data-v2-tab');
        this.state.tab = val;
        this.state.categories = this.preset?.categories && val === 'all' ? [...this.preset.categories] : [];
        this.state.newOnly = false;
        this.state.query = '';
        if (val === 'new') this.state.newOnly = true;
        else if (val !== 'all') this.state.categories = [val];
        this.syncFilterDom();
        this.render();
      });
    });

    const sortSel = document.getElementById('v2-sort-select');
    if (sortSel) {
      sortSel.value = this.state.sort;
      sortSel.addEventListener('change', (e) => { this.state.sort = e.target.value; this.render(); });
    }

    document.querySelectorAll('[data-density]').forEach((btn) => {
      btn.addEventListener('click', () => this.applyDensity(Number(btn.getAttribute('data-density'))));
    });

    const toggleBtn = document.getElementById('v2-filter-toggle');
    const shell = document.getElementById('v2-shop-shell');
    const drawer = document.getElementById('v2-mobile-filter-drawer');
    const closeBtn = document.getElementById('v2-mobile-filter-close');
    const applyBtn = document.getElementById('v2-mobile-filter-apply');
    const backdrop = document.getElementById('v2-backdrop');

    const closeMobileFilter = () => {
      if (!drawer) return;
      drawer.classList.remove('is-open');
      drawer.setAttribute('aria-hidden', 'true');
      if (backdrop && !document.querySelector('.v2-drawer.is-open')) {
        backdrop.classList.remove('is-open');
        document.body.classList.remove('no-scroll');
      }
      releaseFocus();
    };

    if (toggleBtn) {
      toggleBtn.addEventListener('click', () => {
        if (window.innerWidth > 1024 && shell) {
          shell.classList.toggle('is-sidebar-collapsed');
        } else if (drawer && backdrop) {
          this.renderFilterMarkup('v2-mobile-filter-body');
          drawer.classList.add('is-open');
          drawer.setAttribute('aria-hidden', 'false');
          backdrop.classList.add('is-open');
          document.body.classList.add('no-scroll');
          trapFocus(drawer);
        }
      });
    }
    if (closeBtn) closeBtn.addEventListener('click', closeMobileFilter);
    if (applyBtn) applyBtn.addEventListener('click', closeMobileFilter);

    ['v2-sidebar-body', 'v2-mobile-filter-body'].forEach((id) => {
      const box = document.getElementById(id);
      if (!box) return;
      box.addEventListener('change', (e) => {
        const f = e.target.getAttribute('data-f');
        if (!f) return;
        const val = e.target.value;
        const checked = e.target.checked;
        if (f === 'silhouette') this.toggleArr('silhouettes', val, checked);
        if (f === 'category') this.toggleArr('categories', val, checked);
        if (f === 'collection') this.toggleArr('collections', val, checked);
        if (f === 'instock') this.state.inStock = checked;
        if (f === 'sale') this.state.saleOnly = checked;
        if (f === 'new') this.state.newOnly = checked;
        this.syncFilterDom();
        this.render();
      });
      box.addEventListener('input', (e) => {
        if (e.target.getAttribute('data-f') === 'price') {
          this.state.maxPrice = Number(e.target.value);
          document.querySelectorAll('[data-price-label]').forEach((l) => (l.textContent = `Up to ${formatMoney(this.state.maxPrice)}`));
          this.render();
        }
      });
      box.addEventListener('click', (e) => {
        const sb = e.target.closest('[data-f-size]');
        if (sb) {
          const v = sb.getAttribute('data-f-size');
          this.toggleArr('sizes', v, !this.state.sizes.includes(v));
          this.syncFilterDom();
          this.render();
          return;
        }
        const cb = e.target.closest('[data-f-col]');
        if (cb) {
          const v = cb.getAttribute('data-f-col');
          this.toggleArr('colours', v, !this.state.colours.includes(v));
          this.syncFilterDom();
          this.render();
        }
      });
    });

    document.addEventListener('click', (e) => {
      if (e.target.closest('[data-v2-reset]')) return this.reset();
      const rm = e.target.closest('[data-v2-rm-chip]');
      if (rm) {
        const [k, v] = rm.getAttribute('data-v2-rm-chip').split('::');
        if (k === 'silhouette') this.state.silhouettes = this.state.silhouettes.filter((x) => x !== v);
        if (k === 'category') this.state.categories = this.state.categories.filter((x) => x !== v);
        if (k === 'collection') this.state.collections = this.state.collections.filter((x) => x !== v);
        if (k === 'size') this.state.sizes = this.state.sizes.filter((x) => x !== v);
        if (k === 'colour') this.state.colours = this.state.colours.filter((x) => x !== v);
        if (k === 'price') this.state.maxPrice = this.maxPriceLimit;
        if (k === 'instock') this.state.inStock = false;
        if (k === 'sale') this.state.saleOnly = false;
        if (k === 'new') this.state.newOnly = false;
        if (k === 'query') this.state.query = '';
        this.syncFilterDom();
        this.render();
      }
    });
  }

  toggleArr(prop, val, add) {
    if (add && !this.state[prop].includes(val)) this.state[prop].push(val);
    if (!add) this.state[prop] = this.state[prop].filter((x) => x !== val);
  }

  syncFilterDom() {
    this.renderFilterMarkup('v2-sidebar-body');
    this.renderFilterMarkup('v2-mobile-filter-body');
  }

  applyDensity(cols) {
    this.cols = cols;
    V2Storage.set(V2_CONFIG.storageKeys.gridCols, cols);
    if (this.grid) this.grid.setAttribute('data-cols', String(cols));
    document.querySelectorAll('[data-density]').forEach((b) => b.classList.toggle('is-active', Number(b.getAttribute('data-density')) === cols));
  }

  reset() {
    this.state = {
      tab: 'all',
      silhouettes: [],
      categories: this.preset?.categories ? [...this.preset.categories] : [],
      collections: this.preset?.collection ? [this.preset.collection] : [],
      sizes: [],
      colours: [],
      maxPrice: this.maxPriceLimit,
      inStock: false,
      saleOnly: false,
      newOnly: false,
      query: '',
      sort: this.state.sort
    };
    this.syncFilterDom();
    this.render();
  }

  filtered() {
    let list = this.state.query ? V2Catalogue.search(this.state.query) : [...this.all];
    if (this.state.silhouettes.length) list = list.filter((p) => this.state.silhouettes.includes(p.silhouette));
    if (this.state.categories.length) list = list.filter((p) => this.state.categories.includes(p.category));
    if (this.state.collections.length) list = list.filter((p) => this.state.collections.includes(p.collection));
    if (this.state.sizes.length) list = list.filter((p) => this.state.sizes.some((s) => p.variants.some((v) => v.size === s && v.stock > 0)));
    if (this.state.colours.length) list = list.filter((p) => p.colours.some((c) => this.state.colours.includes(c.name)));
    if (this.state.maxPrice < this.maxPriceLimit) list = list.filter((p) => p.price <= this.state.maxPrice);
    if (this.state.inStock) list = list.filter((p) => V2Catalogue.totalStock(p) > 0);
    if (this.state.saleOnly) list = list.filter((p) => p.discount > 0);
    if (this.state.newOnly) list = list.filter((p) => p.isNew);

    if (this.state.sort === 'price-asc') list.sort((a, b) => a.price - b.price);
    else if (this.state.sort === 'price-desc') list.sort((a, b) => b.price - a.price);
    else if (this.state.sort === 'newest') list.sort((a, b) => Number(b.isNew) - Number(a.isNew));
    else if (this.state.sort === 'bestselling') list.sort((a, b) => Number(b.isBest) - Number(a.isBest));
    return list;
  }

  render() {
    const items = this.filtered();
    mountGrid(this.grid, items);

    document.querySelectorAll('[data-v2-tab]').forEach((t) => {
      const val = t.getAttribute('data-v2-tab');
      const active = (val === 'all' && this.state.tab === 'all') ||
        (val === 'new' && this.state.newOnly && !this.state.categories.length) ||
        (this.state.categories.length === 1 && this.state.categories[0] === val);
      t.classList.toggle('is-active', active);
    });

    const countEl = document.getElementById('v2-shop-count');
    if (countEl) countEl.textContent = `${items.length} ${items.length === 1 ? 'Piece' : 'Pieces'}`;

    const fBadge = document.getElementById('v2-filter-badge');
    const fc = this.filterCount();
    if (fBadge) {
      fBadge.textContent = String(fc);
      fBadge.style.display = fc ? 'inline-flex' : 'none';
    }

    const chips = [];
    if (!this.preset?.collection) this.state.collections.forEach((v) => chips.push(['collection', v, v]));
    if (!this.preset?.categories) this.state.categories.forEach((v) => chips.push(['category', v, v]));
    this.state.silhouettes.forEach((v) => chips.push(['silhouette', v, v]));
    this.state.sizes.forEach((v) => chips.push(['size', v, `Size ${v}`]));
    this.state.colours.forEach((v) => chips.push(['colour', v, v]));
    if (this.state.maxPrice < this.maxPriceLimit) chips.push(['price', '1', `Under ${formatMoney(this.state.maxPrice)}`]);
    if (this.state.inStock) chips.push(['instock', '1', 'In Stock']);
    if (this.state.saleOnly) chips.push(['sale', '1', 'Archive Offers']);
    if (this.state.newOnly) chips.push(['new', '1', 'New Arrivals']);
    if (this.state.query) chips.push(['query', this.state.query, `"${this.state.query}"`]);

    const chipBox = document.getElementById('v2-active-chips');
    if (chipBox) {
      chipBox.innerHTML = chips.length
        ? chips.map(([k, v, lbl]) => `<button type="button" class="v2-chip" data-v2-rm-chip="${esc(k)}::${esc(v)}">${esc(lbl)} &times;</button>`).join('') +
          `<button type="button" class="v2-chip__clear" data-v2-reset>Clear all</button>`
        : '';
    }

    if (!this.preset) {
      updateUrlParams({
        silhouette: this.state.silhouettes,
        category: this.state.categories,
        collection: this.state.collections,
        filter: this.state.newOnly ? 'new' : this.state.saleOnly ? 'sale' : null,
        q: this.state.query || null,
        sort: this.state.sort !== 'recommended' ? this.state.sort : null
      });
    }
  }
}
