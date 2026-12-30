/* ==========================================================================
   KÉVOR — Formatting, URL & Utility Helpers
   ========================================================================== */

import { CONFIG } from '../config.js';

export function formatPrice(amount) {
  const numeric = Number(amount) || 0;
  const formatted = new Intl.NumberFormat(CONFIG.currency.locale, {
    minimumFractionDigits: CONFIG.currency.decimals,
    maximumFractionDigits: CONFIG.currency.decimals
  }).format(Math.round(numeric));
  return `${CONFIG.currency.symbol} ${formatted}`;
}

export function escapeHtml(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function debounce(fn, delay = 220) {
  let timer = null;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), delay);
  };
}

export function getQueryParam(key) {
  return new URLSearchParams(window.location.search).get(key);
}

export function setQueryParams(params = {}) {
  try {
    const url = new URL(window.location.href);
    Object.entries(params).forEach(([k, v]) => {
      if (v === null || v === undefined || v === '' || (Array.isArray(v) && v.length === 0)) {
        url.searchParams.delete(k);
      } else {
        url.searchParams.set(k, Array.isArray(v) ? v.join(',') : String(v));
      }
    });
    window.history.replaceState({}, '', url.toString());
  } catch {
    // Ignore history API restrictions on file:// protocol
  }
}

export function renderStars(rating = 4.5) {
  const full = Math.floor(rating);
  const hasHalf = rating - full >= 0.4;
  let html = '<span class="rating-stars" aria-hidden="true">';
  for (let i = 1; i <= 5; i++) {
    if (i <= full) {
      html += `<svg viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="1.5"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`;
    } else if (i === full + 1 && hasHalf) {
      html += `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><defs><linearGradient id="halfStar"><stop offset="50%" stop-color="currentColor"/><stop offset="50%" stop-color="transparent"/></linearGradient></defs><polygon fill="url(#halfStar)" points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`;
    } else {
      html += `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`;
    }
  }
  html += '</span>';
  return html;
}

export function generateOrderReference() {
  const num = Math.floor(100000 + Math.random() * 900000);
  return `KV-${new Date().getFullYear()}-${num}`;
}

export function formatDate(dateInput = new Date()) {
  const d = new Date(dateInput);
  return d.toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  });
}

export const FALLBACK_SVG_DATA =
  'data:image/svg+xml;charset=UTF-8,' +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="1000" viewBox="0 0 800 1000"><rect width="800" height="1000" fill="#ECECE8"/><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" font-family="Georgia,serif" font-size="24" letter-spacing="6" fill="#999994">KÉVOR</text></svg>`
  );
