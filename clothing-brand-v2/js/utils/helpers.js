/* ==========================================================================
   KÉVOR — Utility Helpers, Focus Trap, Toasts & Scroll Reveal
   ========================================================================== */

import { V2_CONFIG } from '../config.js';

export function formatMoney(amount) {
  const num = Math.round(Number(amount) || 0);
  const formatted = new Intl.NumberFormat(V2_CONFIG.currency.locale).format(num);
  return `${V2_CONFIG.currency.symbol} ${formatted}`;
}

export function esc(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function debounce(fn, ms = 200) {
  let id;
  return (...args) => {
    clearTimeout(id);
    id = setTimeout(() => fn(...args), ms);
  };
}

export function getParam(key) {
  return new URLSearchParams(window.location.search).get(key);
}

export function updateUrlParams(obj = {}) {
  try {
    const url = new URL(window.location.href);
    Object.entries(obj).forEach(([k, v]) => {
      if (v === null || v === undefined || v === '' || (Array.isArray(v) && !v.length)) {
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

export function makeOrderRef() {
  return `KV-${new Date().getFullYear()}-${Math.floor(100000 + Math.random() * 900000)}`;
}

export const FALLBACK_IMG =
  'data:image/svg+xml;charset=UTF-8,' +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="900" height="1200" viewBox="0 0 900 1200"><rect width="900" height="1200" fill="#E9E5DD"/><text x="50%" y="50%" text-anchor="middle" font-family="Georgia,serif" font-size="28" letter-spacing="10" fill="#72765B">KÉVOR</text></svg>`
  );

let trapTarget = null;
let prevFocus = null;
const FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function trapFocus(el) {
  if (!el) return;
  prevFocus = document.activeElement;
  trapTarget = el;
  const list = el.querySelectorAll(FOCUSABLE);
  if (list.length) setTimeout(() => list[0].focus(), 50);
}

export function releaseFocus() {
  trapTarget = null;
  if (prevFocus && typeof prevFocus.focus === 'function') prevFocus.focus();
  prevFocus = null;
}

document.addEventListener('keydown', (e) => {
  if (e.key !== 'Tab' || !trapTarget) return;
  const list = Array.from(trapTarget.querySelectorAll(FOCUSABLE)).filter((n) => n.offsetParent !== null);
  if (!list.length) return;
  if (e.shiftKey && document.activeElement === list[0]) {
    e.preventDefault();
    list[list.length - 1].focus();
  } else if (!e.shiftKey && document.activeElement === list[list.length - 1]) {
    e.preventDefault();
    list[0].focus();
  }
});

export function toast(message, { type = 'default', actionLabel = '', onAction = null, ms = 3200 } = {}) {
  let box = document.getElementById('v2-toasts');
  if (!box) {
    box = document.createElement('div');
    box.id = 'v2-toasts';
    box.className = 'v2-toasts';
    box.setAttribute('role', 'status');
    box.setAttribute('aria-live', 'polite');
    document.body.appendChild(box);
  }
  const el = document.createElement('div');
  el.className = `v2-toast ${type === 'error' ? 'v2-toast--error' : ''}`;
  el.innerHTML = `<span>${esc(message)}</span>`;
  if (actionLabel && onAction) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'v2-toast__act';
    btn.textContent = actionLabel;
    btn.onclick = () => { onAction(); el.remove(); };
    el.appendChild(btn);
  }
  box.appendChild(el);
  setTimeout(() => el.remove(), ms);
}

export function initReveals() {
  const nodes = document.querySelectorAll('.v2-reveal');
  if (!nodes.length) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) {
    nodes.forEach((n) => n.classList.add('is-in'));
    return;
  }
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((ent) => {
        if (ent.isIntersecting) {
          ent.target.classList.add('is-in');
          io.unobserve(ent.target);
        }
      });
    },
    { threshold: 0.1 }
  );
  nodes.forEach((n) => io.observe(n));
}

export function initAccordions() {
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('.v2-acc__btn, .v2-filter-group__head');
    if (!btn) return;
    const parent = btn.closest('.v2-acc__item, .v2-filter-group');
    if (!parent) return;
    const open = parent.classList.toggle('is-open');
    btn.setAttribute('aria-expanded', String(open));
  });
}
