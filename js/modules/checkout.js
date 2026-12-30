/* ==========================================================================
   KÉVOR — Checkout Validation, Demo Payment & Order Confirmation Module
   Note: Strictly front-end demonstration; never stores card numbers in LocalStorage.
   ========================================================================== */

import { CONFIG } from '../config.js';
import { StorageService } from '../services/storage-service.js';
import { Cart } from './cart.js';
import { formatPrice, escapeHtml, generateOrderReference, formatDate, FALLBACK_SVG_DATA } from '../utils/format.js';
import { showToast } from '../utils/dom.js';

export function initCheckoutPage() {
  const form = document.getElementById('checkout-form');
  const summaryEl = document.getElementById('checkout-summary-mount');
  if (!form || !summaryEl) return;

  if (Cart.getItemCount() === 0) {
    const main = document.getElementById('checkout-page-container');
    if (main) {
      main.innerHTML = `
        <div class="empty-state">
          <h1 class="empty-state__title">Your bag is empty</h1>
          <p class="empty-state__text">Add pieces to your shopping bag before proceeding to checkout.</p>
          <a href="shop.html" class="btn btn--primary">Explore Shop</a>
        </div>`;
    }
    return;
  }

  let deliveryMethod = 'standard';
  let paymentMethod = 'cod';

  const renderSummary = () => {
    const items = Cart.getItems();
    const totals = Cart.getTotals({ deliveryMethod });

    summaryEl.innerHTML = `
      <h2 class="summary-box__title">Order Summary (${Cart.getItemCount()})</h2>
      <div style="display:flex; flex-direction:column; gap: var(--space-4); margin-bottom: var(--space-5);">
        ${items
          .map(
            (item) => `
          <div style="display:grid; grid-template-columns:56px 1fr auto; gap:var(--space-3); align-items:center;">
            <img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.name)}" style="width:56px; aspect-ratio:4/5; object-fit:cover; background:var(--color-bg-image);" onerror="this.src='${FALLBACK_SVG_DATA}'">
            <div>
              <div style="font-size:var(--text-sm); color:var(--color-text-primary);">${escapeHtml(item.name)}</div>
              <div class="caption">${escapeHtml(item.colour)} / ${escapeHtml(item.size)} &times; ${item.quantity}</div>
            </div>
            <div style="font-size:var(--text-sm); font-variant-numeric:tabular-nums;">${formatPrice(item.price * item.quantity)}</div>
          </div>`
          )
          .join('')}
      </div>

      <div class="promo-form">
        <label for="checkout-promo-input" class="sr-only">Promotional code</label>
        <input type="text" id="checkout-promo-input" class="form-input" placeholder="Promo code (e.g. KEVOR10)" value="${escapeHtml(Cart.promoCode || '')}">
        <button type="button" id="checkout-promo-apply" class="btn btn--secondary btn--sm">Apply</button>
      </div>
      <p id="checkout-promo-msg" class="caption" style="margin-top:-10px; margin-bottom:var(--space-4);"></p>

      <div class="bag-summary__row">
        <span>Subtotal</span>
        <span>${formatPrice(totals.subtotal)}</span>
      </div>
      ${
        totals.discount > 0
          ? `<div class="bag-summary__row" style="color:var(--color-success);">
              <span>Promo (${escapeHtml(Cart.promoCode)})</span>
              <span>&minus;${formatPrice(totals.discount)}</span>
            </div>`
          : ''
      }
      <div class="bag-summary__row">
        <span>Delivery (${deliveryMethod === 'express' ? 'Express' : 'Standard'})</span>
        <span>${totals.delivery === 0 ? 'Complimentary' : formatPrice(totals.delivery)}</span>
      </div>
      <div class="bag-summary__row bag-summary__row--total">
        <span>Total</span>
        <span>${formatPrice(totals.total)}</span>
      </div>
      <p class="caption">All taxes and duties included. Demonstration checkout only.</p>`;

    const applyBtn = document.getElementById('checkout-promo-apply');
    if (applyBtn) {
      applyBtn.addEventListener('click', () => {
        const input = document.getElementById('checkout-promo-input');
        const res = Cart.applyPromo(input ? input.value : '');
        renderSummary();
        const msg = document.getElementById('checkout-promo-msg');
        if (msg) {
          msg.textContent = res.message;
          msg.style.color = res.valid ? 'var(--color-success)' : 'var(--color-error)';
        }
      });
    }
  };

  // Delivery method changes
  form.querySelectorAll('input[name="deliveryMethod"]').forEach((radio) => {
    radio.addEventListener('change', (e) => {
      deliveryMethod = e.target.value;
      renderSummary();
    });
  });

  // Payment method panels
  const cardPanel = document.getElementById('payment-panel-card');
  const bankPanel = document.getElementById('payment-panel-bank');
  form.querySelectorAll('input[name="paymentMethod"]').forEach((radio) => {
    radio.addEventListener('change', (e) => {
      paymentMethod = e.target.value;
      if (cardPanel) cardPanel.style.display = paymentMethod === 'card' ? 'block' : 'none';
      if (bankPanel) bankPanel.style.display = paymentMethod === 'bank' ? 'block' : 'none';
    });
  });

  // Prefill from demo user if signed in
  const demoUser = StorageService.get(CONFIG.storageKeys.demoUser, null);
  if (demoUser) {
    const nameInput = form.querySelector('#checkout-name');
    const emailInput = form.querySelector('#checkout-email');
    if (nameInput && !nameInput.value) nameInput.value = demoUser.name || '';
    if (emailInput && !emailInput.value) emailInput.value = demoUser.email || '';
  }

  // Inline validation & submission
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const errors = validateCheckoutForm(form, paymentMethod);
    if (errors.length > 0) {
      errors[0].focus();
      showToast('Please correct the highlighted fields to continue.', { type: 'error' });
      return;
    }

    const totals = Cart.getTotals({ deliveryMethod });
    const orderRecord = {
      reference: generateOrderReference(),
      date: formatDate(new Date()),
      isDemo: true,
      customer: {
        name: form.querySelector('#checkout-name').value.trim(),
        email: form.querySelector('#checkout-email').value.trim(),
        phone: form.querySelector('#checkout-phone').value.trim(),
        address: form.querySelector('#checkout-address').value.trim(),
        city: form.querySelector('#checkout-city').value.trim(),
        postalCode: form.querySelector('#checkout-postal').value.trim()
      },
      deliveryMethod: deliveryMethod === 'express' ? 'Express Courier (Next Day)' : 'Standard Island-Wide Delivery',
      paymentMethod:
        paymentMethod === 'cod'
          ? 'Cash on Delivery'
          : paymentMethod === 'card'
            ? 'Card Payment (Demo Simulation — Not Stored)'
            : 'Bank Transfer',
      items: Cart.getItems().map((i) => ({ ...i })),
      totals,
      promoCode: Cart.promoCode,
      status: 'Confirmed (Demo)'
    };

    // Save non-sensitive order summary for confirmation page & demo history
    StorageService.set(CONFIG.storageKeys.lastOrder, orderRecord);
    const orders = StorageService.get(CONFIG.storageKeys.demoOrders, []);
    orders.unshift(orderRecord);
    StorageService.set(CONFIG.storageKeys.demoOrders, orders.slice(0, 10));

    Cart.clear();
    window.location.href = 'order-confirmation.html';
  });

  renderSummary();
}

function validateCheckoutForm(form, paymentMethod) {
  const invalidFields = [];
  const rules = [
    { id: 'checkout-name', test: (v) => v.trim().length >= 2, msg: 'Please enter your full name.' },
    { id: 'checkout-email', test: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()), msg: 'Please enter a valid email address.' },
    { id: 'checkout-phone', test: (v) => /^[+\d\s()-]{8,18}$/.test(v.trim()), msg: 'Please enter a valid mobile number.' },
    { id: 'checkout-address', test: (v) => v.trim().length >= 6, msg: 'Please enter your complete street address.' },
    { id: 'checkout-city', test: (v) => v.trim().length >= 2, msg: 'Please enter your city.' },
    { id: 'checkout-postal', test: (v) => /^[A-Za-z0-9\s-]{3,10}$/.test(v.trim()), msg: 'Please enter a valid postal code.' }
  ];

  if (paymentMethod === 'card') {
    rules.push(
      { id: 'demo-card-name', test: (v) => v.trim().length >= 2, msg: 'Enter a demonstration cardholder name.' }
    );
  }

  // Clear previous errors
  form.querySelectorAll('.is-invalid').forEach((el) => el.classList.remove('is-invalid'));
  form.querySelectorAll('.form-error').forEach((el) => (el.textContent = ''));

  rules.forEach((rule) => {
    const input = form.querySelector(`#${rule.id}`);
    if (!input) return;
    const errorEl = form.querySelector(`[data-error-for="${rule.id}"]`);
    if (!rule.test(input.value)) {
      input.classList.add('is-invalid');
      if (errorEl) errorEl.textContent = rule.msg;
      invalidFields.push(input);
    }
  });

  return invalidFields;
}

export function initOrderConfirmationPage() {
  const mount = document.getElementById('order-confirmation-mount');
  if (!mount) return;

  const order = StorageService.get(CONFIG.storageKeys.lastOrder, null);
  if (!order) {
    mount.innerHTML = `
      <div class="empty-state">
        <h1 class="empty-state__title">No recent order found</h1>
        <p class="empty-state__text">Complete a demonstration checkout to view an order confirmation summary.</p>
        <a href="shop.html" class="btn btn--primary">Return to Shop</a>
      </div>`;
    return;
  }

  mount.innerHTML = `
    <div style="max-width: 780px; margin-inline: auto;">
      <div class="demo-notice" style="margin-bottom: var(--space-8);">
        <strong>Demonstration Order:</strong> This confirmation is a front-end simulation. No payment was processed and no physical shipment will be dispatched.
      </div>

      <p class="eyebrow" style="color: var(--color-success);">Order Confirmed</p>
      <h1 class="heading-xl" style="margin-top: var(--space-2);">Thank you, ${escapeHtml(order.customer.name)}.</h1>
      <p class="body-lg" style="margin-top: var(--space-3);">
        Your simulated order reference is <strong style="color:var(--color-text-primary);">${escapeHtml(order.reference)}</strong>. A confirmation summary has been recorded for ${escapeHtml(order.customer.email)}.
      </p>

      <div class="info-card" style="margin-top: var(--space-8);">
        <div class="form-grid" style="margin-bottom: var(--space-6); padding-bottom: var(--space-6); border-bottom: 1px solid var(--color-border-subtle);">
          <div>
            <p class="eyebrow">Shipping Destination</p>
            <p class="body-sm" style="margin-top:6px; color:var(--color-text-primary);">
              ${escapeHtml(order.customer.name)}<br>
              ${escapeHtml(order.customer.address)}<br>
              ${escapeHtml(order.customer.city)}, ${escapeHtml(order.customer.postalCode)}<br>
              ${escapeHtml(order.customer.phone)}
            </p>
          </div>
          <div>
            <p class="eyebrow">Order Details</p>
            <p class="body-sm" style="margin-top:6px; color:var(--color-text-primary);">
              Date: ${escapeHtml(order.date)}<br>
              Delivery: ${escapeHtml(order.deliveryMethod)}<br>
              Payment: ${escapeHtml(order.paymentMethod)}
            </p>
          </div>
        </div>

        <h2 class="heading-sm" style="margin-bottom: var(--space-4);">Items Ordered</h2>
        <div style="display:flex; flex-direction:column; gap: var(--space-4); margin-bottom: var(--space-6);">
          ${order.items
            .map(
              (item) => `
            <div style="display:grid; grid-template-columns:64px 1fr auto; gap:var(--space-4); align-items:center;">
              <img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.name)}" style="width:64px; aspect-ratio:4/5; object-fit:cover; background:var(--color-bg-image);" onerror="this.src='${FALLBACK_SVG_DATA}'">
              <div>
                <div style="font-size:var(--text-sm); font-weight:500;">${escapeHtml(item.name)}</div>
                <div class="caption">${escapeHtml(item.colour)} &middot; Size ${escapeHtml(item.size)} &middot; Qty ${item.quantity}</div>
              </div>
              <div style="font-size:var(--text-sm); font-variant-numeric:tabular-nums;">${formatPrice(item.price * item.quantity)}</div>
            </div>`
            )
            .join('')}
        </div>

        <div style="border-top: 1px solid var(--color-border-subtle); padding-top: var(--space-4);">
          <div class="bag-summary__row"><span>Subtotal</span><span>${formatPrice(order.totals.subtotal)}</span></div>
          ${order.totals.discount > 0 ? `<div class="bag-summary__row" style="color:var(--color-success);"><span>Discount</span><span>&minus;${formatPrice(order.totals.discount)}</span></div>` : ''}
          <div class="bag-summary__row"><span>Delivery</span><span>${order.totals.delivery === 0 ? 'Complimentary' : formatPrice(order.totals.delivery)}</span></div>
          <div class="bag-summary__row bag-summary__row--total"><span>Total Paid (Demo)</span><span>${formatPrice(order.totals.total)}</span></div>
        </div>
      </div>

      <div style="display:flex; gap: var(--space-4); flex-wrap:wrap; margin-top: var(--space-6);">
        <a href="shop.html" class="btn btn--primary">Continue Shopping</a>
        <a href="account.html" class="btn btn--secondary">View Demo Order History</a>
      </div>
    </div>`;
}
