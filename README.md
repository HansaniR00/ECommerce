# KÉVOR — Minimalist Premium Clothing Brand E-Commerce Storefront

A complete, commercial-grade minimalist fashion e-commerce website built with **HTML5, CSS3, and Vanilla ES6+ JavaScript** (zero UI frameworks). Designed with a quiet-luxury neutral palette (`#F5F5F2`, `#EAEAE6`, `#171717`, `#A89B8C`), editorial typography (`Inter`, `Manrope`, `Playfair Display`), and modular architecture ready for future REST API integration.

---

## Features

- **Editorial Homepage (`index.html`)** — Asymmetric split hero with subtle GSAP entrance, New Arrivals product grid, Featured Collections (Dresses, Tops & Knitwear, Tailoring & Outerwear, New Arrivals, Core Essentials, Accessories), *"Less, but Better."* campaign, Best Sellers, Shop the Look with direct Add-to-Bag, Brand Philosophy, Instagram-inspired gallery, and Newsletter signup.
- **Primary Shop & Product Listing (`shop.html`)** — Sticky 3-column optically centered header, horizontal category toolbar with active underlines (`All products`, `Men`, `Women`, `New Arrivals`, `Accessories`), `Sort by` dropdown (6 sort modes), slide-in `Filter` drawer with active count badge, active filter chips, 4:5 frameless product cards with hover image swap, top-left pill discount badges, wishlist toggle, subtle Quick Add size bar, ratings, and interactive colour swatches that dynamically swap product photos and variant stock.
- **Product Details Page (`product.html`)** — Vertical thumbnail gallery, click-to-zoom & pan, mobile swipe gestures, fullscreen lightbox viewer, dynamic colour & size variant stock validation, Size Guide modal, Quantity stepper, Add to Bag / Buy Now / Wishlist, expandable product & care accordions, Complete the Look, You May Also Like, Recently Viewed, Customer Reviews, and JSON-LD `Product` structured data.
- **Shopping Bag (`cart.html` + Slide-In Drawer)** — Persistent via `LocalStorage`, variant-level stock capping, live free-delivery progress bar (`Rs. 10,000` threshold), promo codes (`KEVOR10`, `WELCOME15`, `ESSENTIALS`), move-to-wishlist, and instant totals recalculation.
- **Wishlist (`wishlist.html`)** — Globally synchronized heart buttons and header counts, persistent in `LocalStorage`, direct Move-to-Bag.
- **Fullscreen Search Overlay** — Debounced real-time search across names, categories, collections, colours, fabrics, and keywords, plus recent searches, popular searches, suggested categories, and `Escape` key closing.
- **Checkout & Order Confirmation (`checkout.html`, `order-confirmation.html`)** — Full inline form validation, standard/express delivery options, demonstration payment modes (Cash on Delivery, Demo Card Preview without storing card inputs, Bank Transfer), and simulated order confirmation with generated reference ID.
- **Demonstration Account Suite (`account.html`, `login.html`, `register.html`, `forgot-password.html`)** — Clean customer profile, order history, saved addresses, and account settings prepared for backend authentication (zero password storage in LocalStorage).
- **Editorial, Customer Care & Legal Pages** — `collections.html`, `about.html`, `journal.html`, `article.html`, `contact.html`, `faq.html`, `shipping.html`, `returns.html`, `size-guide.html`, `privacy.html`, `terms.html`, and `404.html`.

---

## Project Structure

```text
├── index.html, shop.html, product.html, collections.html
├── wishlist.html, cart.html, checkout.html, order-confirmation.html
├── account.html, login.html, register.html, forgot-password.html
├── about.html, journal.html, article.html, contact.html
├── faq.html, shipping.html, returns.html, size-guide.html
├── privacy.html, terms.html, 404.html
├── assets/images/{banners,collections,editorial,products}/
├── css/
│   ├── variables.css, reset.css, typography.css, layout.css
│   ├── components.css, animations.css, responsive.css
│   └── pages/{home.css, product.css, checkout.css, editorial.css}
└── js/
    ├── app.js, config.js
    ├── data/products.js
    ├── services/{product-service.js, storage-service.js}
    ├── modules/{products.js, filters.js, cart.js, wishlist.js, search.js, checkout.js, variants.js, account.js}
    ├── components/{icons.js, layout.js}
    └── utils/{format.js, dom.js}
```

---

## Running Locally

Because the project uses native ES6 Modules (`<script type="module">`), serve it over a local HTTP server rather than opening `file://` directly:

### Option 1 — Python (built-in)
```bash
python -m http.server 8080
```

### Option 2 — Node.js (`npx serve`)
```bash
npx serve -l 8080
```

### Option 3 — VS Code Live Server
Open the workspace folder in VS Code and click **Go Live**.

Then visit `http://localhost:8080/index.html` or `http://localhost:8080/shop.html`.

---

## Configuration & Future Backend Integration

- **Brand & Currency:** Edit `js/config.js` to change the brand name (`KÉVOR`), currency (`LKR` / `Rs.`), free delivery threshold, shipping fees, and promo codes.
- **API Migration:** Flip `CONFIG.api.useRemoteApi` to `true` and implement REST calls inside `js/services/product-service.js` without changing UI components.
- **Demo Promo Codes:** `KEVOR10` (10% off), `WELCOME15` (15% off), `ESSENTIALS` (Rs. 1,500 off orders above Rs. 12,000).
