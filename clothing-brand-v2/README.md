# KÉVOR (`clothing-brand-v2`) — Alternative European Editorial Clothing Storefront

An independent, fully static premium clothing brand website built with **HTML5, CSS3, and Vanilla ES6+ JavaScript** (zero frameworks). Designed in a completely distinct visual direction from the original workspace website—featuring a Warm Ivory (`#F7F5F0`), Charcoal (`#1C1C1C`), Warm Stone (`#D8D2C8`), and Muted Olive (`#72765B`) palette paired with `Cormorant Garamond` display typography and `DM Sans` UI typography.

---

## Creative Direction & Key Differences vs Original Site

- **Dual-Gender Contemporary European Positioning**: Dedicated **Men's (`men.html`)**, **Women's (`women.html`)**, and **All Archive (`shop.html`)** experiences.
- **Transparent-to-Solid Navigation**: Full-bleed fixed transparent navigation over the `94svh` campaign hero that transitions smoothly into a warm ivory architectural header on scroll.
- **Asymmetric Editorial Magazine Layouts**: Varying-height campaign blocks with olive italic indices (`01–04`), interactive **Shop the Look** clickable image hotspots, and a contrasting dark charcoal Brand Story band & dark charcoal Footer.
- **Redesigned Catalogue & Product Cards**: 3:4 portrait editorial cards with split title/price rows, rectangular architectural colour chips, olive sale flags, desktop **collapsible left Filter Sidebar**, and a **Grid Density Switcher (`II / III / IV` columns)**.
- **Editorial Stack Product Details Page**: Scrollable high-resolution vertical plates with floating jump-rail and sticky architectural specification panel on desktop, and a touch-swipeable horizontal carousel + sticky Add to Bag bar on mobile.
- **Isolated LocalStorage Namespace**: All persisted keys are prefixed with `clothing_v2_` so both websites run side-by-side without storage collisions.

---

## Running Locally

Serve `clothing-brand-v2/` directly over any static HTTP server (use port `8090` if running alongside the original site on `8080`):

```bash
cd clothing-brand-v2
npx serve -l 8090
# or with Node built-in http module / Python:
python -m http.server 8090
```

Then visit `http://127.0.0.1:8090/index.html` or `http://127.0.0.1:8090/shop.html`.

---

## Static Hosting Deployment

Every asset uses relative paths inside `clothing-brand-v2/`, with zero build step or backend runtime required. Upload or point **GitHub Pages**, **Netlify**, **Vercel**, or **Cloudflare Pages** directly at the `clothing-brand-v2/` directory.

---

## Demonstration Promo Codes

- `KEVOR10` — 10% Atelier Privilege
- `BLOOM15` — 15% Welcome Discount
- `OLIVE2000` — LKR 2,000 off orders above LKR 15,000
