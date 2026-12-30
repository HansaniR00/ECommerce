/* ==========================================================================
   KÉVOR — DOM Utilities, Focus Trapping, Toasts & Scroll Reveal
   ========================================================================== */

import { escapeHtml } from './format.js';

let activeTrapContainer = null;
let previousFocusedElement = null;

const FOCUSABLE_SELECTORS =
  'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function trapFocus(container) {
  if (!container) return;
  previousFocusedElement = document.activeElement;
  activeTrapContainer = container;

  const focusables = container.querySelectorAll(FOCUSABLE_SELECTORS);
  if (focusables.length > 0) {
    setTimeout(() => focusables[0].focus(), 50);
  }
}

export function releaseFocus() {
  activeTrapContainer = null;
  if (previousFocusedElement && typeof previousFocusedElement.focus === 'function') {
    previousFocusedElement.focus();
  }
  previousFocusedElement = null;
}

document.addEventListener('keydown', (event) => {
  if (event.key !== 'Tab' || !activeTrapContainer) return;
  const focusables = Array.from(activeTrapContainer.querySelectorAll(FOCUSABLE_SELECTORS)).filter(
    (el) => el.offsetParent !== null
  );
  if (!focusables.length) return;

  const first = focusables[0];
  const last = focusables[focusables.length - 1];

  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    first.focus();
  }
});

/**
 * Displays an understated luxury toast notification.
 */
export function showToast(message, { type = 'default', actionLabel = '', onAction = null, duration = 3200 } = {}) {
  let container = document.getElementById('toast-container');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toast-container';
    container.className = 'toast-container';
    container.setAttribute('role', 'status');
    container.setAttribute('aria-live', 'polite');
    document.body.appendChild(container);
  }

  const toast = document.createElement('div');
  toast.className = `toast ${type !== 'default' ? `toast--${type}` : ''}`;

  const textSpan = document.createElement('span');
  textSpan.innerHTML = escapeHtml(message);
  toast.appendChild(textSpan);

  if (actionLabel && typeof onAction === 'function') {
    const actionBtn = document.createElement('button');
    actionBtn.type = 'button';
    actionBtn.className = 'toast__action';
    actionBtn.textContent = actionLabel;
    actionBtn.addEventListener('click', () => {
      onAction();
      dismiss();
    });
    toast.appendChild(actionBtn);
  }

  container.appendChild(toast);

  const dismiss = () => {
    toast.classList.add('is-leaving');
    setTimeout(() => toast.remove(), 220);
  };

  const timer = setTimeout(dismiss, duration);
  toast.addEventListener('mouseenter', () => clearTimeout(timer), { once: true });
}

/**
 * Scroll-triggered subtle reveal for `.reveal` elements.
 */
export function initScrollReveals() {
  const els = document.querySelectorAll('.reveal');
  if (!els.length) return;

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) {
    els.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
  );

  els.forEach((el) => observer.observe(el));
}

/**
 * Global accordion handler (event delegation).
 */
export function initAccordions() {
  document.addEventListener('click', (event) => {
    const trigger = event.target.closest('.accordion__trigger, .filter-group__trigger');
    if (!trigger) return;
    const item = trigger.closest('.accordion__item, .filter-group');
    if (!item) return;
    const isOpen = item.classList.toggle('is-open');
    trigger.setAttribute('aria-expanded', String(isOpen));
  });
}
