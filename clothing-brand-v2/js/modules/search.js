/* ==========================================================================
   KÉVOR — Fullscreen Search Overlay (`clothing_v2_recent_searches`)
   ========================================================================== */

import { V2_CONFIG } from '../config.js';
import { V2Storage } from '../services/storage.js';
import { V2Catalogue } from '../services/catalogue-service.js';
import { formatMoney, esc, debounce, FALLBACK_IMG, trapFocus, releaseFocus } from '../utils/helpers.js';

const POPULAR = ['Striped Dress', 'Bloom Co-Ord', 'Dusty Rose', 'Eucalyptus Sage', 'Crimson Ruffle', 'Crop Top'];

class SearchOverlay {
  constructor() {
    this.recent = V2Storage.get(V2_CONFIG.storageKeys.recentSearches, []);
    this.isOpen = false;
  }

  init() {
    const overlay = document.getElementById('v2-search');
    const input = document.getElementById('v2-search-input');
    if (!overlay || !input) return;

    const run = debounce((val) => this.renderResults(val), 180);
    input.addEventListener('input', (e) => run(e.target.value));
    input.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && input.value.trim()) {
        this.pushRecent(input.value.trim());
        this.renderResults(input.value.trim());
      }
    });

    overlay.addEventListener('click', (e) => {
      const tag = e.target.closest('[data-v2-term]');
      if (tag) {
        const term = tag.getAttribute('data-v2-term');
        input.value = term;
        this.pushRecent(term);
        this.renderResults(term);
      }
      if (e.target.closest('[data-v2-clear-hist]')) {
        this.recent = [];
        V2Storage.set(V2_CONFIG.storageKeys.recentSearches, []);
        this.renderMeta();
      }
    });
    this.renderMeta();
  }

  pushRecent(term) {
    this.recent = [term, ...this.recent.filter((x) => x.toLowerCase() !== term.toLowerCase())].slice(0, 6);
    V2Storage.set(V2_CONFIG.storageKeys.recentSearches, this.recent);
    this.renderMeta();
  }

  open() {
    const o = document.getElementById('v2-search');
    const inp = document.getElementById('v2-search-input');
    if (!o) return;
    this.renderMeta();
    o.classList.add('is-open');
    o.setAttribute('aria-hidden', 'false');
    document.body.classList.add('no-scroll');
    this.isOpen = true;
    trapFocus(o);
    if (inp) setTimeout(() => inp.focus(), 60);
  }

  close() {
    const o = document.getElementById('v2-search');
    if (!o) return;
    o.classList.remove('is-open');
    o.setAttribute('aria-hidden', 'true');
    if (!document.querySelector('.v2-drawer.is-open')) document.body.classList.remove('no-scroll');
    this.isOpen = false;
    releaseFocus();
  }

  renderMeta() {
    const el = document.getElementById('v2-search-meta');
    if (!el) return;
    el.innerHTML = `
      <div>
        <div style="display:flex; justify-content:space-between; align-items:center;">
          <span class="kicker">Recent Searches</span>
          ${this.recent.length ? `<button type="button" class="meta-sm" data-v2-clear-hist style="text-decoration:underline;">Clear</button>` : ''}
        </div>
        <div class="v2-tags">${this.recent.length ? this.recent.map((t) => `<button type="button" class="v2-tag" data-v2-term="${esc(t)}">${esc(t)}</button>`).join('') : '<span class="meta-sm">No recent searches.</span>'}</div>
      </div>
      <div>
        <span class="kicker">Popular Queries</span>
        <div class="v2-tags">${POPULAR.map((t) => `<button type="button" class="v2-tag" data-v2-term="${esc(t)}">${esc(t)}</button>`).join('')}</div>
      </div>
      <div>
        <span class="kicker">Browse Edits</span>
        <div class="v2-tags">
          <a href="bloom.html" class="v2-tag">Bloom Collection</a>
          <a href="dresses.html" class="v2-tag">Dresses &amp; Co-Ords</a>
          <a href="shop.html?collection=Evening+Edit" class="v2-tag">Evening Edit</a>
          <a href="shop.html" class="v2-tag">All KÉVOR Pieces</a>
        </div>
      </div>`;
  }

  renderResults(q) {
    const res = document.getElementById('v2-search-results');
    const meta = document.getElementById('v2-search-meta');
    if (!res) return;
    const clean = String(q || '').trim();
    if (!clean) {
      if (meta) meta.style.display = '';
      res.innerHTML = '';
      return;
    }
    if (meta) meta.style.display = 'none';
    const hits = V2Catalogue.search(clean);
    if (!hits.length) {
      res.innerHTML = `<div class="v2-empty">
        <h3 class="heading-section">No results for &ldquo;${esc(clean)}&rdquo;</h3>
        <p class="muted" style="margin:8px 0 20px;">Try searching for wool, linen, blazer, denim, olive, or sneakers.</p>
        <a href="shop.html" class="v2-btn v2-btn--outline v2-btn--sm">Browse All</a>
      </div>`;
      return;
    }
    res.innerHTML = `
      <div style="display:flex; justify-content:space-between; align-items:center;">
        <span class="kicker">${hits.length} ${hits.length === 1 ? 'Piece' : 'Pieces'} Found</span>
        <a href="shop.html?q=${encodeURIComponent(clean)}" class="band-head__link">View All in Shop</a>
      </div>
      <div class="v2-search__grid">${hits.slice(0, 8).map((p) => `
        <a href="product.html?slug=${encodeURIComponent(p.slug)}" style="display:flex; flex-direction:column; gap:6px;">
          <div style="aspect-ratio:3/4; background:var(--v2-img-bg); overflow:hidden;">
            <img src="${esc(p.primaryImage)}" alt="${esc(p.name)}" style="width:100%; height:100%; object-fit:cover;" onerror="this.src='${FALLBACK_IMG}'">
          </div>
          <span style="font-size:var(--fs-sm); font-weight:500;">${esc(p.name)}</span>
          <span class="meta-sm">${formatMoney(p.price)}</span>
        </a>`).join('')}
      </div>`;
  }
}

export const V2Search = new SearchOverlay();
