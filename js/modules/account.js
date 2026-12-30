/* ==========================================================================
   KÉVOR — Demonstration Customer Account Module
   Designed for future backend Auth API integration.
   Security: Does NOT implement client-side auth or store passwords in LocalStorage.
   ========================================================================== */

import { CONFIG } from '../config.js';
import { StorageService } from '../services/storage-service.js';
import { formatPrice, escapeHtml } from '../utils/format.js';
import { showToast } from '../utils/dom.js';

const DEFAULT_DEMO_USER = {
  name: 'Nadia Perera',
  email: 'nadia.perera@example.com',
  phone: '+94 77 450 8821',
  memberSince: 'March 2025',
  newsletter: true
};

const DEFAULT_ADDRESSES = [
  {
    id: 'addr-1',
    label: 'Home — Colombo 07',
    recipient: 'Nadia Perera',
    street: '18 Barnes Place, Cinnamon Gardens',
    city: 'Colombo',
    postal: '00700',
    phone: '+94 77 450 8821',
    isDefault: true
  },
  {
    id: 'addr-2',
    label: 'Studio Office',
    recipient: 'Nadia Perera',
    street: 'Level 4, Park Street Mews',
    city: 'Colombo',
    postal: '00200',
    phone: '+94 77 450 8821',
    isDefault: false
  }
];

const DEFAULT_DEMO_ORDERS = [
  {
    reference: 'KV-2026-481209',
    date: '18 October 2026',
    status: 'Delivered',
    totals: { total: 23400 },
    items: [{ name: 'Espresso French Terry Sweatshirt', quantity: 1 }, { name: 'Pleated Sandstone Atelier Midi Skirt', quantity: 1 }]
  },
  {
    reference: 'KV-2026-392044',
    date: '04 September 2026',
    status: 'Delivered',
    totals: { total: 15600 },
    items: [{ name: 'Ecru Draped Linen Midi Dress', quantity: 1 }]
  }
];

export function initAccountPages(pageType) {
  if (pageType === 'login') initDemoLogin();
  if (pageType === 'register') initDemoRegister();
  if (pageType === 'forgot-password') initDemoForgot();
  if (pageType === 'account') initAccountDashboard();
}

function initDemoLogin() {
  const form = document.getElementById('login-form');
  if (!form) return;
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = form.querySelector('#login-email')?.value.trim();
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      showToast('Please enter a valid email address.', { type: 'error' });
      return;
    }
    // Store only non-sensitive display profile (never passwords)
    const displayName = email.split('@')[0].replace(/[._]/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
    StorageService.set(CONFIG.storageKeys.demoUser, {
      ...DEFAULT_DEMO_USER,
      name: displayName,
      email
    });
    showToast('Entered demonstration account session.', { type: 'success' });
    setTimeout(() => { window.location.href = 'account.html'; }, 450);
  });
}

function initDemoRegister() {
  const form = document.getElementById('register-form');
  if (!form) return;
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = form.querySelector('#reg-name')?.value.trim();
    const email = form.querySelector('#reg-email')?.value.trim();
    if (!name || name.length < 2) {
      showToast('Please enter your full name.', { type: 'error' });
      return;
    }
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      showToast('Please enter a valid email address.', { type: 'error' });
      return;
    }
    StorageService.set(CONFIG.storageKeys.demoUser, {
      ...DEFAULT_DEMO_USER,
      name,
      email,
      memberSince: 'Today (Demo)'
    });
    showToast('Demo profile created. Redirecting to your account...', { type: 'success' });
    setTimeout(() => { window.location.href = 'account.html'; }, 450);
  });
}

function initDemoForgot() {
  const form = document.getElementById('forgot-form');
  if (!form) return;
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = form.querySelector('#forgot-email')?.value.trim();
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      showToast('Please enter a valid email address.', { type: 'error' });
      return;
    }
    const status = document.getElementById('forgot-status');
    if (status) {
      status.innerHTML = `<div class="demo-notice" style="margin-top:var(--space-5);">If an account exists for <strong>${escapeHtml(email)}</strong>, password recovery instructions would be dispatched by the backend API.</div>`;
    }
    form.reset();
  });
}

function initAccountDashboard() {
  const mount = document.getElementById('account-dashboard-mount');
  if (!mount) return;

  const user = StorageService.get(CONFIG.storageKeys.demoUser, DEFAULT_DEMO_USER);
  const storedOrders = StorageService.get(CONFIG.storageKeys.demoOrders, []);
  const orders = [...storedOrders, ...DEFAULT_DEMO_ORDERS];
  let addresses = StorageService.get(CONFIG.storageKeys.demoAddresses, DEFAULT_ADDRESSES);

  const render = (activeTab = 'profile') => {
    mount.innerHTML = `
      <div class="demo-notice" style="margin-bottom: var(--space-8);">
        <strong>Demonstration Account Mode:</strong> Viewing sample customer interface ready for secure backend authentication API integration. No credentials are stored in the browser.
      </div>

      <div class="account-layout">
        <nav class="account-nav" aria-label="Account sections">
          <button type="button" class="account-nav__btn ${activeTab === 'profile' ? 'is-active' : ''}" data-acc-tab="profile">Customer Profile</button>
          <button type="button" class="account-nav__btn ${activeTab === 'orders' ? 'is-active' : ''}" data-acc-tab="orders">Order History (${orders.length})</button>
          <button type="button" class="account-nav__btn ${activeTab === 'addresses' ? 'is-active' : ''}" data-acc-tab="addresses">Saved Addresses (${addresses.length})</button>
          <button type="button" class="account-nav__btn ${activeTab === 'settings' ? 'is-active' : ''}" data-acc-tab="settings">Account Settings</button>
          <a href="wishlist.html" class="account-nav__btn">Saved Wishlist</a>
          <a href="login.html" class="account-nav__btn" id="demo-signout-link">Switch / Sign Out (Demo)</a>
        </nav>

        <div>
          <!-- Profile Panel -->
          <section class="account-panel ${activeTab === 'profile' ? 'is-active' : ''}">
            <div class="info-card">
              <p class="eyebrow">Member Profile</p>
              <h2 class="heading-md" style="margin-top:6px;">${escapeHtml(user.name)}</h2>
              <p class="body-sm" style="margin-top:4px;">${escapeHtml(user.email)} &middot; Member since ${escapeHtml(user.memberSince)}</p>
              <div style="margin-top: var(--space-6); display:grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: var(--space-4); border-top: 1px solid var(--color-border-subtle); padding-top: var(--space-5);">
                <div>
                  <span class="eyebrow">Phone</span>
                  <p class="body-sm" style="color:var(--color-text-primary); margin-top:4px;">${escapeHtml(user.phone || '+94 77 450 8821')}</p>
                </div>
                <div>
                  <span class="eyebrow">Preferred Currency</span>
                  <p class="body-sm" style="color:var(--color-text-primary); margin-top:4px;">${CONFIG.currency.code} (${CONFIG.currency.symbol})</p>
                </div>
                <div>
                  <span class="eyebrow">Recent Orders</span>
                  <p class="body-sm" style="color:var(--color-text-primary); margin-top:4px;">${orders.length} recorded</p>
                </div>
              </div>
            </div>
          </section>

          <!-- Orders Panel -->
          <section class="account-panel ${activeTab === 'orders' ? 'is-active' : ''}">
            <div class="info-card">
              <h2 class="heading-md" style="margin-bottom: var(--space-5);">Order History</h2>
              ${orders
                .map(
                  (ord) => `
                <div class="order-row">
                  <div>
                    <strong>${escapeHtml(ord.reference)}</strong>
                    <div class="caption">${escapeHtml(ord.items.map((i) => `${i.name} (${i.quantity})`).join(', '))}</div>
                  </div>
                  <div class="caption">${escapeHtml(ord.date)}</div>
                  <div><span class="status-pill">${escapeHtml(ord.status)}</span></div>
                  <div style="text-align:right; font-variant-numeric:tabular-nums; font-weight:500;">${formatPrice(ord.totals.total)}</div>
                </div>`
                )
                .join('')}
            </div>
          </section>

          <!-- Addresses Panel -->
          <section class="account-panel ${activeTab === 'addresses' ? 'is-active' : ''}">
            <div class="form-grid">
              ${addresses
                .map(
                  (addr) => `
                <div class="info-card" style="margin-bottom:0;">
                  <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:var(--space-3);">
                    <strong style="font-size:var(--text-sm);">${escapeHtml(addr.label)}</strong>
                    ${addr.isDefault ? `<span class="badge badge--new">Default</span>` : ''}
                  </div>
                  <p class="body-sm" style="color:var(--color-text-primary);">
                    ${escapeHtml(addr.recipient)}<br>
                    ${escapeHtml(addr.street)}<br>
                    ${escapeHtml(addr.city)} ${escapeHtml(addr.postal)}<br>
                    ${escapeHtml(addr.phone)}
                  </p>
                  <button type="button" class="bag-item__action-btn" data-delete-addr="${escapeHtml(addr.id)}" style="margin-top:var(--space-4); text-decoration:underline;">Remove</button>
                </div>`
                )
                .join('')}
            </div>

            <div class="info-card" style="margin-top: var(--space-6);">
              <h3 class="heading-sm" style="margin-bottom: var(--space-4);">Add New Address (Demo)</h3>
              <form id="add-address-form" class="form-grid">
                <div class="form-group">
                  <label class="form-label" for="addr-label">Label</label>
                  <input class="form-input" id="addr-label" placeholder="e.g. Residence" required>
                </div>
                <div class="form-group">
                  <label class="form-label" for="addr-city">City</label>
                  <input class="form-input" id="addr-city" placeholder="Colombo" required>
                </div>
                <div class="form-group form-group--full">
                  <label class="form-label" for="addr-street">Street Address</label>
                  <input class="form-input" id="addr-street" placeholder="Street & house/apartment number" required>
                </div>
                <div class="form-group form-group--full">
                  <button type="submit" class="btn btn--primary btn--sm">Save Address</button>
                </div>
              </form>
            </div>
          </section>

          <!-- Settings Panel -->
          <section class="account-panel ${activeTab === 'settings' ? 'is-active' : ''}">
            <div class="info-card">
              <h2 class="heading-md" style="margin-bottom: var(--space-5);">Account Settings</h2>
              <form id="account-settings-form" class="form-grid">
                <div class="form-group">
                  <label class="form-label" for="set-name">Full Name</label>
                  <input class="form-input" id="set-name" value="${escapeHtml(user.name)}" required>
                </div>
                <div class="form-group">
                  <label class="form-label" for="set-phone">Mobile Number</label>
                  <input class="form-input" id="set-phone" value="${escapeHtml(user.phone || '')}">
                </div>
                <div class="form-group form-group--full">
                  <label class="form-label" for="set-email">Email Address</label>
                  <input class="form-input" type="email" id="set-email" value="${escapeHtml(user.email)}" required>
                </div>
                <div class="form-group form-group--full">
                  <button type="submit" class="btn btn--primary btn--sm">Update Demo Profile</button>
                </div>
              </form>
            </div>
          </section>
        </div>
      </div>`;

    mount.querySelectorAll('[data-acc-tab]').forEach((btn) => {
      btn.addEventListener('click', () => render(btn.getAttribute('data-acc-tab')));
    });

    const signOut = document.getElementById('demo-signout-link');
    if (signOut) {
      signOut.addEventListener('click', () => {
        StorageService.remove(CONFIG.storageKeys.demoUser);
      });
    }

    mount.querySelectorAll('[data-delete-addr]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-delete-addr');
        addresses = addresses.filter((a) => a.id !== id);
        StorageService.set(CONFIG.storageKeys.demoAddresses, addresses);
        showToast('Address removed.');
        render('addresses');
      });
    });

    const addrForm = document.getElementById('add-address-form');
    if (addrForm) {
      addrForm.addEventListener('submit', (e) => {
        e.preventDefault();
        addresses.push({
          id: `addr-${Date.now()}`,
          label: addrForm.querySelector('#addr-label').value.trim(),
          recipient: user.name,
          street: addrForm.querySelector('#addr-street').value.trim(),
          city: addrForm.querySelector('#addr-city').value.trim(),
          postal: '00700',
          phone: user.phone || '+94 77 450 8821',
          isDefault: false
        });
        StorageService.set(CONFIG.storageKeys.demoAddresses, addresses);
        showToast('Address saved.', { type: 'success' });
        render('addresses');
      });
    }

    const settingsForm = document.getElementById('account-settings-form');
    if (settingsForm) {
      settingsForm.addEventListener('submit', (e) => {
        e.preventDefault();
        user.name = settingsForm.querySelector('#set-name').value.trim();
        user.phone = settingsForm.querySelector('#set-phone').value.trim();
        user.email = settingsForm.querySelector('#set-email').value.trim();
        StorageService.set(CONFIG.storageKeys.demoUser, user);
        showToast('Profile settings updated.', { type: 'success' });
        render('settings');
      });
    }
  };

  render('profile');
}
