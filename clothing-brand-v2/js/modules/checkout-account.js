/* ==========================================================================
   KÉVOR — Checkout, Order Confirmation & Demo Account Suite (`clothing_v2_*`)
   ========================================================================== */

import { V2_CONFIG } from '../config.js';
import { V2Storage } from '../services/storage.js';
import { V2Bag } from './bag.js';
import { formatMoney, esc, makeOrderRef, FALLBACK_IMG, toast } from '../utils/helpers.js';

export function initV2Checkout() {
  const form = document.getElementById('v2-checkout-form');
  const sum = document.getElementById('v2-checkout-summary');
  if (!form || !sum) return;

  if (!V2Bag.count()) {
    document.getElementById('v2-checkout-shell').innerHTML = `<div class="v2-empty">
      <h1 class="heading-section">Your bag is empty</h1>
      <p class="muted" style="margin:10px 0 24px;">Add pieces to your bag before checking out.</p>
      <a href="shop.html" class="v2-btn v2-btn--solid">Explore Shop</a>
    </div>`;
    return;
  }

  let delivery = 'standard';
  let payment = 'cod';

  const drawSummary = () => {
    const t = V2Bag.totals(delivery);
    sum.innerHTML = `
      <h2 class="heading-section" style="font-size:1.45rem; padding-bottom:12px; border-bottom:1px solid var(--v2-stone); margin-bottom:16px;">Order Summary (${V2Bag.count()})</h2>
      <div style="display:flex; flex-direction:column; gap:12px; margin-bottom:18px;">
        ${V2Bag.items.map((i) => `
          <div style="display:grid; grid-template-columns:54px 1fr auto; gap:12px; align-items:center;">
            <img src="${esc(i.image)}" alt="${esc(i.name)}" style="width:54px; aspect-ratio:3/4; object-fit:cover; background:var(--v2-img-bg);" onerror="this.src='${FALLBACK_IMG}'">
            <div><div style="font-size:var(--fs-sm); font-weight:500;">${esc(i.name)}</div><div class="meta-sm">${esc(i.colour)} / ${esc(i.size)} &times; ${i.qty}</div></div>
            <span style="font-size:var(--fs-sm);">${formatMoney(i.price * i.qty)}</span>
          </div>`).join('')}
      </div>
      <div style="display:flex; gap:8px; margin-bottom:8px;">
        <input id="v2-co-promo" class="v2-input" placeholder="Promo code (KEVOR10)" value="${esc(V2Bag.promo || '')}">
        <button type="button" id="v2-co-promo-btn" class="v2-btn v2-btn--outline v2-btn--sm">Apply</button>
      </div>
      <p id="v2-co-promo-msg" class="meta-sm" style="margin-bottom:14px;"></p>
      <div style="display:flex; justify-content:space-between; margin-bottom:6px; font-size:var(--fs-sm);"><span>Subtotal</span><span>${formatMoney(t.subtotal)}</span></div>
      ${t.discount ? `<div style="display:flex; justify-content:space-between; margin-bottom:6px; font-size:var(--fs-sm); color:var(--v2-olive);"><span>Discount</span><span>&minus;${formatMoney(t.discount)}</span></div>` : ''}
      <div style="display:flex; justify-content:space-between; margin-bottom:12px; font-size:var(--fs-sm);"><span>Delivery</span><span>${t.delivery === 0 ? 'Complimentary' : formatMoney(t.delivery)}</span></div>
      <div style="display:flex; justify-content:space-between; padding-top:12px; border-top:1px solid var(--v2-stone); font-weight:600;"><span>Total</span><span>${formatMoney(t.total)}</span></div>`;

    document.getElementById('v2-co-promo-btn')?.addEventListener('click', () => {
      const r = V2Bag.applyPromo(document.getElementById('v2-co-promo')?.value);
      drawSummary();
      const m = document.getElementById('v2-co-promo-msg');
      if (m) { m.textContent = r.msg; m.style.color = r.ok ? 'var(--v2-olive)' : 'var(--v2-error)'; }
    });
  };

  form.querySelectorAll('input[name="delivery"]').forEach((r) => r.addEventListener('change', (e) => { delivery = e.target.value; drawSummary(); }));
  form.querySelectorAll('input[name="payment"]').forEach((r) => r.addEventListener('change', (e) => {
    payment = e.target.value;
    document.getElementById('v2-pay-card-note').style.display = payment === 'card' ? 'block' : 'none';
    document.getElementById('v2-pay-bank-note').style.display = payment === 'bank' ? 'block' : 'none';
  }));

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const checks = [
      ['v2-name', (v) => v.trim().length >= 2, 'Enter your full name.'],
      ['v2-email', (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()), 'Enter a valid email address.'],
      ['v2-phone', (v) => /^[+\d\s()-]{8,18}$/.test(v.trim()), 'Enter a valid phone number.'],
      ['v2-addr', (v) => v.trim().length >= 5, 'Enter your street address.'],
      ['v2-city', (v) => v.trim().length >= 2, 'Enter your city.'],
      ['v2-post', (v) => /^[A-Za-z0-9\s-]{3,10}$/.test(v.trim()), 'Enter a valid postal code.']
    ];
    form.querySelectorAll('.is-invalid').forEach((n) => n.classList.remove('is-invalid'));
    form.querySelectorAll('.v2-error').forEach((n) => (n.textContent = ''));

    let firstBad = null;
    checks.forEach(([id, fn, msg]) => {
      const inp = document.getElementById(id);
      if (inp && !fn(inp.value)) {
        inp.classList.add('is-invalid');
        const err = form.querySelector(`[data-err="${id}"]`);
        if (err) err.textContent = msg;
        if (!firstBad) firstBad = inp;
      }
    });
    if (firstBad) {
      firstBad.focus();
      toast('Please complete the highlighted checkout fields.', { type: 'error' });
      return;
    }

    const order = {
      ref: makeOrderRef(),
      date: new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }),
      customer: {
        name: document.getElementById('v2-name').value.trim(),
        email: document.getElementById('v2-email').value.trim(),
        phone: document.getElementById('v2-phone').value.trim(),
        addr: document.getElementById('v2-addr').value.trim(),
        city: document.getElementById('v2-city').value.trim(),
        post: document.getElementById('v2-post').value.trim()
      },
      delivery: delivery === 'express' ? 'Express Next-Day Courier' : 'Standard Delivery',
      payment: payment === 'cod' ? 'Cash on Delivery' : payment === 'card' ? 'Card Payment (Demo Simulation)' : 'Bank Transfer',
      items: V2Bag.items.map((x) => ({ ...x })),
      totals: V2Bag.totals(delivery),
      status: 'Confirmed (Demo)'
    };

    V2Storage.set(V2_CONFIG.storageKeys.lastOrder, order);
    const hist = V2Storage.get(V2_CONFIG.storageKeys.demoOrders, []);
    hist.unshift(order);
    V2Storage.set(V2_CONFIG.storageKeys.demoOrders, hist.slice(0, 10));
    V2Bag.clear();
    window.location.href = 'order-confirmation.html';
  });

  drawSummary();
}

export function initV2Confirmation() {
  const mount = document.getElementById('v2-confirm-mount');
  if (!mount) return;
  const o = V2Storage.get(V2_CONFIG.storageKeys.lastOrder, null);
  if (!o) {
    mount.innerHTML = `<div class="v2-empty"><h1 class="heading-section">No recent order found</h1><p class="muted" style="margin:10px 0 24px;">Place a demonstration order to view confirmation details.</p><a href="shop.html" class="v2-btn v2-btn--solid">Return to Shop</a></div>`;
    return;
  }
  mount.innerHTML = `
    <div style="max-width:760px; margin-inline:auto;">
      <div class="v2-notice" style="margin-bottom:var(--sp-8);"><strong>Demonstration Confirmation:</strong> Simulated static checkout. No payment was processed.</div>
      <span class="kicker">Order Confirmed</span>
      <h1 class="heading-editorial" style="margin-top:8px;">Thank you, <em>${esc(o.customer.name)}</em>.</h1>
      <p class="lead" style="margin-top:10px;">Reference <strong>${esc(o.ref)}</strong> &middot; ${esc(o.date)}</p>

      <div style="background:var(--v2-white); border:1px solid var(--v2-stone); padding:var(--sp-6); margin-top:var(--sp-8);">
        <div class="v2-form-grid" style="padding-bottom:var(--sp-5); margin-bottom:var(--sp-5); border-bottom:1px solid var(--v2-stone-light);">
          <div><span class="kicker">Shipping Address</span><p class="muted" style="color:var(--v2-charcoal); margin-top:6px;">${esc(o.customer.addr)}<br>${esc(o.customer.city)} ${esc(o.customer.post)}<br>${esc(o.customer.phone)}</p></div>
          <div><span class="kicker">Fulfilment</span><p class="muted" style="color:var(--v2-charcoal); margin-top:6px;">${esc(o.delivery)}<br>${esc(o.payment)}</p></div>
        </div>
        ${o.items.map((i) => `<div style="display:flex; justify-content:space-between; padding-block:8px; font-size:var(--fs-sm);"><span>${esc(i.name)} (${esc(i.colour)} / ${esc(i.size)}) &times; ${i.qty}</span><strong>${formatMoney(i.price * i.qty)}</strong></div>`).join('')}
        <div style="display:flex; justify-content:space-between; padding-top:14px; margin-top:10px; border-top:1px solid var(--v2-stone); font-weight:600;">
          <span>Total (Demo)</span><span>${formatMoney(o.totals.total)}</span>
        </div>
      </div>

      <div style="display:flex; gap:14px; margin-top:var(--sp-6); flex-wrap:wrap;">
        <a href="shop.html" class="v2-btn v2-btn--solid">Continue Shopping</a>
        <a href="account.html" class="v2-btn v2-btn--outline">View Demo Account</a>
      </div>
    </div>`;
}

export function initV2Account(page) {
  if (page === 'login') {
    document.getElementById('v2-login-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = document.getElementById('v2-login-email')?.value.trim();
      if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return toast('Enter a valid email.', { type: 'error' });
      const name = email.split('@')[0].replace(/[._]/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
      V2Storage.set(V2_CONFIG.storageKeys.demoUser, { name, email, memberSince: '2026' });
      toast('Signed into demonstration account.');
      setTimeout(() => (window.location.href = 'account.html'), 350);
    });
  } else if (page === 'register') {
    document.getElementById('v2-reg-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('v2-reg-name')?.value.trim();
      const email = document.getElementById('v2-reg-email')?.value.trim();
      if (!name || !email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return toast('Enter a valid name and email.', { type: 'error' });
      V2Storage.set(V2_CONFIG.storageKeys.demoUser, { name, email, memberSince: 'Today (Demo)' });
      toast('Demonstration profile created.');
      setTimeout(() => (window.location.href = 'account.html'), 350);
    });
  } else if (page === 'account') {
    const mount = document.getElementById('v2-account-mount');
    if (!mount) return;
    const user = V2Storage.get(V2_CONFIG.storageKeys.demoUser, { name: 'Nadia Perera', email: 'nadia.perera@example.com', memberSince: '2025' });
    const orders = [
      ...V2Storage.get(V2_CONFIG.storageKeys.demoOrders, []),
      { ref: 'KV-2026-841920', date: '14 October 2026', status: 'Delivered', totals: { total: 25300 }, items: [{ name: 'Striped Basque-Waist Linen Midi Dress', qty: 1 }, { name: 'Bloom Linen Co-Ord Set — Eucalyptus', qty: 1 }] }
    ];

    const renderTab = (tab = 'profile') => {
      mount.innerHTML = `
        <div class="v2-notice" style="margin-bottom:var(--sp-8);"><strong>Demonstration Account:</strong> Static client-side showcase using isolated <code>clothing_v2_</code> storage. No passwords are stored.</div>
        <div class="v2-account-grid">
          <nav class="v2-account-tabs">
            <button type="button" class="v2-account-tab ${tab === 'profile' ? 'is-active' : ''}" data-at="profile">Profile</button>
            <button type="button" class="v2-account-tab ${tab === 'orders' ? 'is-active' : ''}" data-at="orders">Order History (${orders.length})</button>
            <a href="wishlist.html" class="v2-account-tab">Wishlist</a>
            <a href="login.html" class="v2-account-tab">Switch Account</a>
          </nav>
          <div style="background:var(--v2-white); border:1px solid var(--v2-stone); padding:var(--sp-6);">
            ${tab === 'profile' ? `
              <span class="kicker">Member Profile</span>
              <h2 class="heading-section" style="margin-top:6px;">${esc(user.name)}</h2>
              <p class="muted" style="margin-top:4px;">${esc(user.email)} &middot; Member since ${esc(user.memberSince)}</p>
            ` : `
              <span class="kicker">Recorded Orders</span>
              <div style="margin-top:var(--sp-4);">
                ${orders.map((o) => `
                  <div style="display:flex; justify-content:space-between; gap:16px; padding-block:14px; border-bottom:1px solid var(--v2-stone-light); flex-wrap:wrap;">
                    <div><strong>${esc(o.ref)}</strong><div class="meta-sm">${esc(o.date)} &middot; ${esc(o.items.map((x) => x.name).join(', '))}</div></div>
                    <div style="text-align:right;"><span class="v2-tag-flag v2-tag-flag--sale">${esc(o.status)}</span><div style="margin-top:4px; font-weight:500;">${formatMoney(o.totals.total)}</div></div>
                  </div>`).join('')}
              </div>`}
          </div>
        </div>`;
      mount.querySelectorAll('[data-at]').forEach((b) => b.addEventListener('click', () => renderTab(b.getAttribute('data-at'))));
    };
    renderTab('profile');
  }
}
