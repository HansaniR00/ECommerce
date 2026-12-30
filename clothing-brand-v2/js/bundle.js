(() => {
  // clothing-brand-v2/js/config.js
  var V2_CONFIG = {
    brand: {
      name: "K\xC9VOR",
      subtitle: "Colombo \xB7 Tropical Modernist Womenswear",
      tagline: "Bloom in Every Shade.",
      email: "concierge@kevor.example",
      phone: "+94 11 482 9000",
      address: "14 Ward Place, Colombo 07, Sri Lanka",
      instagram: "@kevor.lk",
      year: (/* @__PURE__ */ new Date()).getFullYear(),
      markDark: "assets/icons/kevor-mark.png",
      wordDark: "assets/icons/kevor-wordmark.png",
      markLight: "assets/icons/kevor-mark-light.png",
      wordLight: "assets/icons/kevor-wordmark-light.png",
      fullLight: "assets/icons/kevor-logo-full-light.png"
    },
    currency: {
      code: "LKR",
      symbol: "LKR",
      locale: "en-LK"
    },
    shipping: {
      freeThreshold: 12e3,
      standardFee: 650,
      expressFee: 1450
    },
    promoCodes: {
      KEVOR10: { type: "percent", value: 10, label: "10% K\xC9VOR Privilege" },
      BLOOM15: { type: "percent", value: 15, label: "15% Bloom Collection Welcome" },
      OLIVE2000: { type: "fixed", value: 2e3, label: "LKR 2,000 off orders above LKR 15,000", minSubtotal: 15e3 }
    },
    storageKeys: {
      cart: "clothing_v2_cart",
      wishlist: "clothing_v2_wishlist",
      recentSearches: "clothing_v2_recent_searches",
      recentlyViewed: "clothing_v2_recently_viewed",
      gridCols: "clothing_v2_grid_cols",
      demoUser: "clothing_v2_demo_user",
      demoOrders: "clothing_v2_demo_orders",
      demoAddresses: "clothing_v2_demo_addresses",
      lastOrder: "clothing_v2_last_order"
    }
  };

  // clothing-brand-v2/js/components/icons.js
  var V2_ICONS = {
    menu: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><line x1="3" y1="7" x2="21" y2="7"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="17" x2="15" y2="17"/></svg>`,
    search: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="11" cy="11" r="7"/><line x1="20" y1="20" x2="16.65" y2="16.65"/></svg>`,
    user: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>`,
    heart: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>`,
    bag: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>`,
    close: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>`,
    chevDown: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><polyline points="6 9 12 15 18 9"/></svg>`,
    arrowRight: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><line x1="4" y1="12" x2="20" y2="12"/><polyline points="14 6 20 12 14 18"/></svg>`,
    trash: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>`,
    sliders: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><line x1="4" y1="6" x2="20" y2="6"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="18" x2="20" y2="18"/><circle cx="9" cy="6" r="2" fill="currentColor"/><circle cx="15" cy="12" r="2" fill="currentColor"/><circle cx="11" cy="18" r="2" fill="currentColor"/></svg>`
  };

  // clothing-brand-v2/js/services/storage.js
  var V2Storage = {
    get(key, fallback = null) {
      try {
        const raw = window.localStorage.getItem(key);
        return raw === null ? fallback : JSON.parse(raw);
      } catch {
        return fallback;
      }
    },
    set(key, value) {
      try {
        window.localStorage.setItem(key, JSON.stringify(value));
        return true;
      } catch {
        return false;
      }
    },
    remove(key) {
      try {
        window.localStorage.removeItem(key);
      } catch {
      }
    }
  };

  // clothing-brand-v2/js/data/catalogue.js
  var K = {
    stripedBlazer: "assets/images/kevor/striped-dress-blazer.jpg",
    stripedCourtyard: "assets/images/kevor/striped-dress-courtyard.jpg",
    stripedStreet: "assets/images/kevor/striped-dress-street.jpg",
    stripedDusk: "assets/images/kevor/striped-dress-dusk.jpg",
    bloomTrio: "assets/images/kevor/bloom-collection-trio.jpg",
    bloomSageDetail: "assets/images/kevor/bloom-sage-detail.jpg",
    bloomRoseFull: "assets/images/kevor/bloom-rose-full.jpg",
    bloomRoseDetail: "assets/images/kevor/bloom-rose-detail.jpg",
    crimsonCoord: "assets/images/kevor/crimson-ruffle-coord.jpg"
  };
  function makeStock(colours, sizes) {
    const out = [];
    colours.forEach((c, ci) => {
      sizes.forEach((sz, si) => {
        out.push({
          colour: c.name,
          size: sz,
          stock: (ci * 3 + si * 2 + 5) % 10 + 3
        });
      });
    });
    return out;
  }
  var RAW = [
    {
      id: "kv2-01",
      slug: "striped-basque-waist-midi-dress",
      name: "Striped Basque-Waist Midi Dress",
      silhouette: "Basque Waist",
      category: "Dresses",
      collection: "Signature Edit",
      price: 11800,
      originalPrice: null,
      discount: 0,
      colours: [
        { name: "Coastal Stripe", hex: "#8899AB", image: K.stripedCourtyard },
        { name: "Dusk Edit", hex: "#5D6E82", image: K.stripedDusk }
      ],
      sizes: ["XS", "S", "M", "L", "XL"],
      primaryImage: K.stripedCourtyard,
      secondaryImage: K.stripedStreet,
      gallery: [K.stripedCourtyard, K.stripedStreet, K.stripedBlazer, K.stripedDusk],
      isNew: true,
      isBest: true,
      material: "100% Yarn-Dyed Breathable Cotton-Linen",
      care: "Cold gentle hand wash; steam vertically.",
      specs: {
        Silhouette: "Sculpted V-basque drop waist",
        Neckline: "Minimal boat neckline",
        Length: "Below-knee flared midi",
        Craft: "Small-batch Colombo atelier"
      },
      description: "K\xC9VOR\u2019s signature sleeveless striped midi dress tailored with an elongating V-shaped basque bodice and softly gathered full skirt\u2014effortless from sunlit courtyards to city evenings."
    },
    {
      id: "kv2-02",
      slug: "bloom-linen-coord-set-dusty-rose",
      name: "Bloom Linen Co-Ord Set \u2014 Dusty Rose",
      silhouette: "Drop Waist",
      category: "Co-Ord Sets",
      collection: "Bloom Collection",
      price: 13500,
      originalPrice: null,
      discount: 0,
      colours: [
        { name: "Dusty Rose", hex: "#CFA3B5", image: K.bloomRoseFull },
        { name: "Eucalyptus Sage", hex: "#A9C1B6", image: K.bloomSageDetail },
        { name: "All Bloom Shades", hex: "#DCD5CE", image: K.bloomTrio }
      ],
      sizes: ["XS", "S", "M", "L", "XL"],
      primaryImage: K.bloomRoseFull,
      secondaryImage: K.bloomRoseDetail,
      gallery: [K.bloomRoseFull, K.bloomRoseDetail, K.bloomTrio],
      isNew: true,
      isBest: true,
      material: "100% Pre-Washed Soft Linen-Cotton Blend",
      care: "Cold gentle wash; line dry in shade.",
      specs: {
        Pieces: "Tie-shoulder crop top + gathered maxi skirt",
        Waist: "Contoured drop-waist yoke",
        Collection: "Bloom \u2014 Bloom in every shade"
      },
      description: "From the K\xC9VOR Bloom Collection: a romantic dusty-rose linen two-piece co-ord pairing a tie-ribbon cropped bodice with an ankle-sweeping gathered drop-waist maxi skirt."
    },
    {
      id: "kv2-03",
      slug: "bloom-linen-coord-set-eucalyptus-sage",
      name: "Bloom Linen Co-Ord Set \u2014 Eucalyptus Sage",
      silhouette: "Drop Waist",
      category: "Co-Ord Sets",
      collection: "Bloom Collection",
      price: 13500,
      originalPrice: null,
      discount: 0,
      colours: [
        { name: "Eucalyptus Sage", hex: "#A9C1B6", image: K.bloomSageDetail },
        { name: "Dusty Rose", hex: "#CFA3B5", image: K.bloomRoseFull },
        { name: "All Bloom Shades", hex: "#DCD5CE", image: K.bloomTrio }
      ],
      sizes: ["XS", "S", "M", "L", "XL"],
      primaryImage: K.bloomSageDetail,
      secondaryImage: K.bloomTrio,
      gallery: [K.bloomSageDetail, K.bloomTrio, K.bloomRoseFull],
      isNew: true,
      isBest: true,
      material: "100% Pre-Washed Soft Linen-Cotton Blend",
      care: "Cold gentle wash; line dry in shade.",
      specs: {
        Pieces: "Square-neck cropped top + V-yoke maxi skirt",
        Detail: "Signature pointed V-hip gather",
        Collection: "Bloom Collection"
      },
      description: "Serene eucalyptus-sage edition of the Bloom two-piece set showcasing K\xC9VOR\u2019s sculpted V-yoke gathered maxi skirt and breezy cropped linen top."
    },
    {
      id: "kv2-04",
      slug: "crimson-ruffle-halter-coord-set",
      name: "Crimson Ruffle Halter Co-Ord Set",
      silhouette: "Evening Fluid",
      category: "Co-Ord Sets",
      collection: "Evening Edit",
      price: 14800,
      originalPrice: null,
      discount: 0,
      colours: [
        { name: "Crimson Red", hex: "#C62828", image: K.crimsonCoord }
      ],
      sizes: ["XS", "S", "M", "L"],
      primaryImage: K.crimsonCoord,
      secondaryImage: K.crimsonCoord,
      gallery: [K.crimsonCoord],
      isNew: true,
      isBest: true,
      material: "100% Fine Fluid Cotton Voile",
      care: "Cold hand wash separately; steam lightly.",
      specs: {
        Pieces: "Tiered ruffle halter crop top + frill-waist gathered skirt",
        Neckline: "Gathered high halter with slim ties",
        Occasion: "Evening & Resort Celebrations"
      },
      description: "A luminous statement evening co-ord in rich crimson red featuring a softly gathered ruffle-collar halter top with layered peplum hem and matching ruffled tie-waist skirt."
    },
    {
      id: "kv2-05",
      slug: "striped-midi-dress-blazer-styling-edit",
      name: "Striped Midi Dress \u2014 Atelier Styled Edit",
      silhouette: "Basque Waist",
      category: "Dresses",
      collection: "Signature Edit",
      price: 18900,
      originalPrice: 21500,
      discount: 12,
      colours: [
        { name: "Stripe & Ivory", hex: "#E8E3DA", image: K.stripedBlazer },
        { name: "Coastal Stripe", hex: "#8899AB", image: K.stripedStreet }
      ],
      sizes: ["XS", "S", "M", "L"],
      primaryImage: K.stripedBlazer,
      secondaryImage: K.stripedDusk,
      gallery: [K.stripedBlazer, K.stripedDusk, K.stripedStreet, K.stripedCourtyard],
      isNew: true,
      isBest: true,
      material: "Cotton-Linen Dress with Softly Tailored Ivory Layering",
      care: "Dry clean blazer; cold gentle wash dress.",
      specs: {
        Set: "Striped Basque Midi Dress + Ivory Shoulder-Drape Blazer",
        Fit: "Structured yet breathable",
        Occasion: "City to Evening"
      },
      description: "Our complete city-to-evening ensemble pairing the Striped Basque-Waist Midi Dress with a fluid warm ivory tailored blazer for instant architectural polish."
    },
    {
      id: "kv2-06",
      slug: "bloom-tie-shoulder-linen-crop-top",
      name: "Bloom Tie-Shoulder Linen Crop Top",
      silhouette: "Drop Waist",
      category: "Tops",
      collection: "Bloom Collection",
      price: 6400,
      originalPrice: null,
      discount: 0,
      colours: [
        { name: "Dusty Rose", hex: "#CFA3B5", image: K.bloomRoseDetail },
        { name: "Eucalyptus Sage", hex: "#A9C1B6", image: K.bloomSageDetail }
      ],
      sizes: ["XS", "S", "M", "L", "XL"],
      primaryImage: K.bloomRoseDetail,
      secondaryImage: K.bloomRoseFull,
      gallery: [K.bloomRoseDetail, K.bloomRoseFull, K.bloomTrio],
      isNew: true,
      isBest: false,
      material: "100% Pre-Washed Breathable Linen-Cotton",
      care: "Cold hand wash; dry flat in shade.",
      specs: {
        Straps: "Adjustable self-tie ribbon bows",
        Neckline: "Clean straight square cut",
        Collection: "Bloom Collection"
      },
      description: "Minimal square-neck cropped linen top finished with delicate tie-shoulder ribbons\u2014offered individually in Dusty Rose and Eucalyptus Sage."
    }
  ];
  var V2_PRODUCTS = RAW.map((p) => ({
    ...p,
    variants: makeStock(p.colours, p.sizes)
  }));
  var V2_LOOK_HOTSPOTS = [
    { num: 1, x: 48, y: 29, productId: "kv2-06", label: "Tie-Shoulder Top" },
    { num: 2, x: 52, y: 58, productId: "kv2-02", label: "Full Bloom Co-Ord Set" }
  ];
  var V2_JOURNAL = [
    {
      slug: "bloom-in-every-shade",
      category: "Campaign Story",
      date: "22 November 2026",
      readTime: "4 min read",
      title: "Bloom in Every Shade: Inside the K\xC9VOR Bloom Collection",
      excerpt: "Celebrating breathable linen, sculpted V-yoke gathers, and serene shades\u2014Pearl, Dusty Rose, and Eucalyptus Sage\u2014photographed amidst lush tropical foliage.",
      image: K.bloomTrio,
      author: "K\xC9VOR Studio",
      paragraphs: [
        "The Bloom Collection was conceived around a simple belief: effortless resort clothing should flatter every silhouette while staying cool and luminous in tropical warmth.",
        "By pairing softly structured tie-shoulder cropped tops with our signature sculpted V-yoke gathered maxi skirts, each Bloom co-ord transitions gracefully from sunlit garden gatherings to coastal evenings.",
        "Every piece is cut in measured small runs so each botanical shade retains crisp stitching and natural movement."
      ]
    },
    {
      slug: "art-of-the-basque-waist",
      category: "Design Notes",
      date: "08 November 2026",
      readTime: "4 min read",
      title: "The Art of the Basque Waist: From Courtyard Morning to Dusk",
      excerpt: "How an elongated V-shaped waist seam and vertical coastal stripes create instant architectural poise across every hour of the day.",
      image: K.stripedStreet,
      author: "K\xC9VOR Design Desk",
      paragraphs: [
        "A subtle V-shaped basque seam gently lengthens the torso while allowing the lower skirt to flare with effortless rhythm. Paired with crisp vertical stripes, the silhouette reads timeless from every angle.",
        "Wear the Striped Basque-Waist Midi Dress solo with minimal white sandals by day, or layer it beneath a warm ivory tailored blazer as golden hour settles."
      ]
    },
    {
      slug: "evening-in-crimson",
      category: "Evening Edit",
      date: "29 October 2026",
      readTime: "3 min read",
      title: "Evening in Crimson: Fluid Ruffles & Sculpted Minimalism",
      excerpt: "Exploring rich crimson cotton voile, delicate gathered halter necklines, and statement simplicity for after-dark resort occasions.",
      image: K.crimsonCoord,
      author: "K\xC9VOR Editorial Desk",
      paragraphs: [
        "When evening calls for colour without clutter, deep crimson red paired with airy gathered tiers offers effortless impact.",
        "Styled simply with sculptural gold jewellery, the Crimson Ruffle Halter Co-Ord Set moves with cool fluidity through warm nights."
      ]
    }
  ];

  // clothing-brand-v2/js/services/catalogue-service.js
  var V2Catalogue = {
    all() {
      return V2_PRODUCTS;
    },
    bySlug(slug) {
      return V2_PRODUCTS.find((p) => p.slug === slug) || V2_PRODUCTS[0];
    },
    byId(id) {
      return V2_PRODUCTS.find((p) => p.id === id) || null;
    },
    journal() {
      return V2_JOURNAL;
    },
    article(slug) {
      return V2_JOURNAL.find((a) => a.slug === slug) || V2_JOURNAL[0];
    },
    hotspots() {
      return V2_LOOK_HOTSPOTS;
    },
    stockOf(product, colour, size) {
      if (!product) return 0;
      const v = product.variants.find(
        (x) => x.colour.toLowerCase() === String(colour).toLowerCase() && x.size === size
      );
      return v ? v.stock : 0;
    },
    totalStock(product) {
      return product ? product.variants.reduce((s, v) => s + (v.stock || 0), 0) : 0;
    },
    search(q) {
      const clean = String(q || "").trim().toLowerCase();
      if (!clean) return [];
      const tokens = clean.split(/\s+/).filter(Boolean);
      return V2_PRODUCTS.filter((p) => {
        const text = [p.name, p.silhouette, p.category, p.collection, p.material, p.description, ...p.colours.map((c) => c.name)].join(" ").toLowerCase();
        return tokens.every((t) => text.includes(t));
      });
    },
    related(product, n = 4) {
      return V2_PRODUCTS.filter((p) => p.id !== product.id).sort((a, b) => {
        const sa = (a.category === product.category ? 3 : 0) + (a.collection === product.collection ? 2 : 0) + (a.silhouette === product.silhouette ? 1 : 0);
        const sb = (b.category === product.category ? 3 : 0) + (b.collection === product.collection ? 2 : 0) + (b.silhouette === product.silhouette ? 1 : 0);
        return sb - sa;
      }).slice(0, n);
    },
    completeLook(product, n = 4) {
      return V2_PRODUCTS.filter((p) => p.id !== product.id && p.category !== product.category).slice(0, n);
    }
  };

  // clothing-brand-v2/js/utils/helpers.js
  function formatMoney(amount) {
    const num = Math.round(Number(amount) || 0);
    const formatted = new Intl.NumberFormat(V2_CONFIG.currency.locale).format(num);
    return `${V2_CONFIG.currency.symbol} ${formatted}`;
  }
  function esc(str = "") {
    return String(str).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }
  function debounce(fn, ms = 200) {
    let id;
    return (...args) => {
      clearTimeout(id);
      id = setTimeout(() => fn(...args), ms);
    };
  }
  function getParam(key) {
    return new URLSearchParams(window.location.search).get(key);
  }
  function updateUrlParams(obj = {}) {
    try {
      const url = new URL(window.location.href);
      Object.entries(obj).forEach(([k, v]) => {
        if (v === null || v === void 0 || v === "" || Array.isArray(v) && !v.length) {
          url.searchParams.delete(k);
        } else {
          url.searchParams.set(k, Array.isArray(v) ? v.join(",") : String(v));
        }
      });
      window.history.replaceState({}, "", url.toString());
    } catch {
    }
  }
  function makeOrderRef() {
    return `KV-${(/* @__PURE__ */ new Date()).getFullYear()}-${Math.floor(1e5 + Math.random() * 9e5)}`;
  }
  var FALLBACK_IMG = "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="900" height="1200" viewBox="0 0 900 1200"><rect width="900" height="1200" fill="#E9E5DD"/><text x="50%" y="50%" text-anchor="middle" font-family="Georgia,serif" font-size="28" letter-spacing="10" fill="#72765B">K\xC9VOR</text></svg>`
  );
  var trapTarget = null;
  var prevFocus = null;
  var FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';
  function trapFocus(el) {
    if (!el) return;
    prevFocus = document.activeElement;
    trapTarget = el;
    const list = el.querySelectorAll(FOCUSABLE);
    if (list.length) setTimeout(() => list[0].focus(), 50);
  }
  function releaseFocus() {
    trapTarget = null;
    if (prevFocus && typeof prevFocus.focus === "function") prevFocus.focus();
    prevFocus = null;
  }
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Tab" || !trapTarget) return;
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
  function toast(message, { type = "default", actionLabel = "", onAction = null, ms = 3200 } = {}) {
    let box = document.getElementById("v2-toasts");
    if (!box) {
      box = document.createElement("div");
      box.id = "v2-toasts";
      box.className = "v2-toasts";
      box.setAttribute("role", "status");
      box.setAttribute("aria-live", "polite");
      document.body.appendChild(box);
    }
    const el = document.createElement("div");
    el.className = `v2-toast ${type === "error" ? "v2-toast--error" : ""}`;
    el.innerHTML = `<span>${esc(message)}</span>`;
    if (actionLabel && onAction) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "v2-toast__act";
      btn.textContent = actionLabel;
      btn.onclick = () => {
        onAction();
        el.remove();
      };
      el.appendChild(btn);
    }
    box.appendChild(el);
    setTimeout(() => el.remove(), ms);
  }
  function initReveals() {
    const nodes = document.querySelectorAll(".v2-reveal");
    if (!nodes.length) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) {
      nodes.forEach((n) => n.classList.add("is-in"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((ent) => {
          if (ent.isIntersecting) {
            ent.target.classList.add("is-in");
            io.unobserve(ent.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    nodes.forEach((n) => io.observe(n));
  }
  function initAccordions() {
    document.addEventListener("click", (e) => {
      const btn = e.target.closest(".v2-acc__btn, .v2-filter-group__head");
      if (!btn) return;
      const parent = btn.closest(".v2-acc__item, .v2-filter-group");
      if (!parent) return;
      const open = parent.classList.toggle("is-open");
      btn.setAttribute("aria-expanded", String(open));
    });
  }

  // clothing-brand-v2/js/modules/bag.js
  var BagManager = class {
    constructor() {
      this.items = V2Storage.get(V2_CONFIG.storageKeys.cart, []);
      this.promo = null;
      this.isOpen = false;
    }
    count() {
      return this.items.reduce((s, i) => s + i.qty, 0);
    }
    subtotal() {
      return this.items.reduce((s, i) => s + i.price * i.qty, 0);
    }
    discount(code = this.promo) {
      if (!code) return 0;
      const rule = V2_CONFIG.promoCodes[code.toUpperCase()];
      if (!rule) return 0;
      const sub = this.subtotal();
      if (rule.minSubtotal && sub < rule.minSubtotal) return 0;
      return rule.type === "percent" ? Math.round(sub * rule.value / 100) : Math.min(sub, rule.value);
    }
    shipping(method = "standard") {
      const sub = this.subtotal();
      if (!sub) return 0;
      if (method === "express") return V2_CONFIG.shipping.expressFee;
      return sub >= V2_CONFIG.shipping.freeThreshold ? 0 : V2_CONFIG.shipping.standardFee;
    }
    totals(method = "standard") {
      const subtotal = this.subtotal();
      const discount = this.discount();
      const delivery = this.shipping(method);
      const total = Math.max(0, subtotal - discount + delivery);
      const remain = Math.max(0, V2_CONFIG.shipping.freeThreshold - subtotal);
      const pct = Math.min(100, Math.round(subtotal / V2_CONFIG.shipping.freeThreshold * 100));
      return { subtotal, discount, delivery, total, remain, pct };
    }
    persist() {
      V2Storage.set(V2_CONFIG.storageKeys.cart, this.items);
      this.sync();
    }
    add(productId, colour, size, qty = 1, { open = true } = {}) {
      const p = V2Catalogue.byId(productId);
      if (!p) return false;
      const colObj = p.colours.find((c) => c.name.toLowerCase() === String(colour).toLowerCase()) || p.colours[0];
      const colName = colObj.name;
      const sz = size || p.sizes[0];
      const max = V2Catalogue.stockOf(p, colName, sz);
      if (max <= 0) {
        toast("Selected size & colour is out of stock.", { type: "error" });
        return false;
      }
      const key = `${p.id}__${colName}__${sz}`;
      const existing = this.items.find((i) => i.key === key);
      const next = (existing ? existing.qty : 0) + qty;
      if (next > max) {
        toast(`Only ${max} left in stock for ${colName} / ${sz}.`, { type: "error" });
        return false;
      }
      if (existing) {
        existing.qty = next;
        existing.max = max;
      } else {
        this.items.push({
          key,
          productId: p.id,
          slug: p.slug,
          name: p.name,
          colour: colName,
          size: sz,
          price: p.price,
          image: colObj.image || p.primaryImage,
          qty,
          max
        });
      }
      this.persist();
      if (open) this.openDrawer();
      else toast(`Added ${p.name} (${sz}) to bag.`, { actionLabel: "Open Bag", onAction: () => this.openDrawer() });
      return true;
    }
    setDelta(key, delta) {
      const item = this.items.find((i) => i.key === key);
      if (!item) return;
      const p = V2Catalogue.byId(item.productId);
      const max = p ? V2Catalogue.stockOf(p, item.colour, item.size) : item.max || 10;
      const next = item.qty + delta;
      if (next <= 0) return this.remove(key);
      if (next > max) {
        toast(`Maximum stock (${max}) reached.`, { type: "error" });
        return;
      }
      item.qty = next;
      item.max = max;
      this.persist();
    }
    remove(key) {
      this.items = this.items.filter((i) => i.key !== key);
      this.persist();
    }
    clear() {
      this.items = [];
      this.promo = null;
      this.persist();
    }
    applyPromo(raw) {
      const code = String(raw || "").trim().toUpperCase();
      const rule = V2_CONFIG.promoCodes[code];
      if (!rule) return { ok: false, msg: "Invalid code. Try KEVOR10 or BLOOM15." };
      if (rule.minSubtotal && this.subtotal() < rule.minSubtotal) {
        return { ok: false, msg: `Minimum subtotal ${formatMoney(rule.minSubtotal)} required.` };
      }
      this.promo = code;
      this.sync();
      return { ok: true, msg: `${code} applied (${rule.label}).` };
    }
    openDrawer() {
      const d = document.getElementById("v2-bag-drawer");
      const bg = document.getElementById("v2-backdrop");
      if (!d || !bg) return;
      this.renderDrawer();
      d.classList.add("is-open");
      d.setAttribute("aria-hidden", "false");
      bg.classList.add("is-open");
      document.body.classList.add("no-scroll");
      this.isOpen = true;
      trapFocus(d);
    }
    closeDrawer() {
      const d = document.getElementById("v2-bag-drawer");
      const bg = document.getElementById("v2-backdrop");
      if (!d) return;
      d.classList.remove("is-open");
      d.setAttribute("aria-hidden", "true");
      if (bg && !document.querySelector(".v2-drawer.is-open")) {
        bg.classList.remove("is-open");
        document.body.classList.remove("no-scroll");
      }
      this.isOpen = false;
      releaseFocus();
    }
    sync() {
      const c = this.count();
      document.querySelectorAll("[data-v2-bag-count]").forEach((el) => {
        el.textContent = String(c);
        el.setAttribute("data-count", String(c));
      });
      this.renderDrawer();
      this.renderCartPage();
    }
    renderDrawer() {
      const bar = document.getElementById("v2-bag-bar");
      const body = document.getElementById("v2-bag-body");
      const foot = document.getElementById("v2-bag-foot");
      const titleCount = document.getElementById("v2-bag-title-count");
      if (!body || !foot) return;
      const c = this.count();
      const t = this.totals();
      if (titleCount) titleCount.textContent = `(${c})`;
      if (bar) {
        bar.innerHTML = `
        <div>${t.remain === 0 && c > 0 ? "<strong>Complimentary delivery</strong> unlocked." : `Add <strong>${formatMoney(t.remain)}</strong> for complimentary delivery.`}</div>
        <div class="v2-free-bar__track"><div class="v2-free-bar__fill" style="width:${c ? t.pct : 0}%"></div></div>`;
      }
      if (!c) {
        body.innerHTML = `<div class="v2-empty">
        <p class="kicker">Shopping Bag</p>
        <h3 class="heading-section" style="margin:8px 0 12px;">Your bag is empty</h3>
        <p class="muted" style="margin-bottom:24px;">Explore contemporary tailoring, organic jersey, and seasonal pieces.</p>
        <a href="shop.html" class="v2-btn v2-btn--solid">Explore Catalogue</a>
      </div>`;
        foot.innerHTML = "";
        return;
      }
      body.innerHTML = this.items.map((i) => `
      <article class="v2-bag-row">
        <a href="product.html?slug=${encodeURIComponent(i.slug)}" class="v2-bag-row__img">
          <img src="${esc(i.image)}" alt="${esc(i.name)}" onerror="this.src='${FALLBACK_IMG}'">
        </a>
        <div style="display:flex; flex-direction:column; justify-content:space-between;">
          <div>
            <div style="display:flex; justify-content:space-between; gap:12px;">
              <a href="product.html?slug=${encodeURIComponent(i.slug)}" style="font-weight:500; font-size:var(--fs-sm);">${esc(i.name)}</a>
              <span style="font-size:var(--fs-sm); white-space:nowrap;">${formatMoney(i.price * i.qty)}</span>
            </div>
            <p class="meta-sm" style="margin-top:2px;">${esc(i.colour)} &middot; Size ${esc(i.size)}</p>
          </div>
          <div style="display:flex; align-items:center; justify-content:space-between; margin-top:10px;">
            <div class="v2-qty">
              <button type="button" data-v2-dec="${esc(i.key)}" aria-label="Decrease">&minus;</button>
              <span>${i.qty}</span>
              <button type="button" data-v2-inc="${esc(i.key)}" aria-label="Increase"${i.qty >= i.max ? " disabled" : ""}>+</button>
            </div>
            <div style="display:flex; gap:12px; align-items:center;">
              <button type="button" class="meta-sm" style="text-decoration:underline;" data-v2-save="${esc(i.key)}">Save</button>
              <button type="button" class="meta-sm" data-v2-rem="${esc(i.key)}" aria-label="Remove">${V2_ICONS.trash}</button>
            </div>
          </div>
        </div>
      </article>`).join("");
      foot.innerHTML = `
      <div style="display:flex; justify-content:space-between; margin-bottom:6px; font-size:var(--fs-sm);">
        <span>Subtotal</span><strong>${formatMoney(t.subtotal)}</strong>
      </div>
      <div style="display:flex; justify-content:space-between; margin-bottom:14px; font-size:var(--fs-xs); color:var(--v2-grey);">
        <span>Estimated Delivery</span><span>${t.delivery === 0 ? "Complimentary" : formatMoney(t.delivery)}</span>
      </div>
      <a href="checkout.html" class="v2-btn v2-btn--solid v2-btn--full">Checkout &mdash; ${formatMoney(t.total)}</a>
      <a href="cart.html" style="display:block; text-align:center; margin-top:12px; font-size:var(--fs-2xs); letter-spacing:0.16em; text-transform:uppercase; color:var(--v2-grey);">View Full Shopping Bag</a>`;
    }
    renderCartPage() {
      const mount = document.getElementById("v2-cart-page");
      if (!mount) return;
      const c = this.count();
      const t = this.totals();
      if (!c) {
        mount.innerHTML = `<div class="v2-empty">
        <h2 class="heading-section" style="margin-bottom:12px;">Your shopping bag is empty</h2>
        <p class="muted" style="margin-bottom:24px;">Browse our Bloom Collection, striped linen dresses, and resort tailoring.</p>
        <a href="shop.html" class="v2-btn v2-btn--solid">Explore Shop</a>
      </div>`;
        return;
      }
      mount.innerHTML = `
      <div class="v2-split-commerce">
        <div>
          <div class="v2-free-bar" style="border:1px solid var(--v2-stone); margin-bottom:var(--sp-6);">
            <div>${t.remain === 0 ? "<strong>Complimentary delivery</strong> unlocked." : `Add <strong>${formatMoney(t.remain)}</strong> for complimentary delivery.`}</div>
            <div class="v2-free-bar__track"><div class="v2-free-bar__fill" style="width:${t.pct}%"></div></div>
          </div>
          ${this.items.map((i) => `
            <article style="display:grid; grid-template-columns:100px 1fr auto; gap:var(--sp-5); padding-block:var(--sp-5); border-bottom:1px solid var(--v2-stone);">
              <a href="product.html?slug=${encodeURIComponent(i.slug)}" class="v2-bag-row__img"><img src="${esc(i.image)}" alt="${esc(i.name)}" onerror="this.src='${FALLBACK_IMG}'"></a>
              <div>
                <a href="product.html?slug=${encodeURIComponent(i.slug)}" class="heading-sub">${esc(i.name)}</a>
                <p class="meta-sm" style="margin-top:4px;">${esc(i.colour)} &middot; Size ${esc(i.size)} &middot; Unit ${formatMoney(i.price)}</p>
                <div style="display:flex; gap:16px; align-items:center; margin-top:14px; flex-wrap:wrap;">
                  <div class="v2-qty">
                    <button type="button" data-v2-dec="${esc(i.key)}" aria-label="Decrease">&minus;</button>
                    <span>${i.qty}</span>
                    <button type="button" data-v2-inc="${esc(i.key)}" aria-label="Increase"${i.qty >= i.max ? " disabled" : ""}>+</button>
                  </div>
                  <button type="button" class="meta-sm" style="text-decoration:underline;" data-v2-save="${esc(i.key)}">Move to Wishlist</button>
                  <button type="button" class="meta-sm" style="text-decoration:underline;" data-v2-rem="${esc(i.key)}">Remove</button>
                </div>
              </div>
              <strong style="font-variant-numeric:tabular-nums;">${formatMoney(i.price * i.qty)}</strong>
            </article>`).join("")}
        </div>

        <aside class="v2-summary-panel">
          <h2 class="heading-section" style="font-size:1.5rem; padding-bottom:12px; border-bottom:1px solid var(--v2-stone); margin-bottom:16px;">Order Summary</h2>
          <div style="display:flex; justify-content:space-between; margin-bottom:8px;"><span>Subtotal</span><span>${formatMoney(t.subtotal)}</span></div>
          ${t.discount ? `<div style="display:flex; justify-content:space-between; margin-bottom:8px; color:var(--v2-olive);"><span>Promo (${esc(this.promo)})</span><span>&minus;${formatMoney(t.discount)}</span></div>` : ""}
          <div style="display:flex; justify-content:space-between; margin-bottom:14px;"><span>Standard Delivery</span><span>${t.delivery === 0 ? "Complimentary" : formatMoney(t.delivery)}</span></div>
          <div style="display:flex; justify-content:space-between; padding-top:12px; border-top:1px solid var(--v2-stone); font-weight:600; font-size:var(--fs-md); margin-bottom:18px;">
            <span>Total</span><span>${formatMoney(t.total)}</span>
          </div>
          <form id="v2-cart-promo" style="display:flex; gap:8px; margin-bottom:8px;">
            <input type="text" id="v2-cart-promo-in" class="v2-input" placeholder="Code (KEVOR10 / BLOOM15)" value="${esc(this.promo || "")}">
            <button type="submit" class="v2-btn v2-btn--outline v2-btn--sm">Apply</button>
          </form>
          <p id="v2-cart-promo-msg" class="meta-sm" style="margin-bottom:18px;"></p>
          <a href="checkout.html" class="v2-btn v2-btn--solid v2-btn--full">Proceed to Checkout</a>
        </aside>
      </div>`;
      const pf = document.getElementById("v2-cart-promo");
      if (pf) {
        pf.addEventListener("submit", (e) => {
          e.preventDefault();
          const res = this.applyPromo(document.getElementById("v2-cart-promo-in")?.value);
          const msg = document.getElementById("v2-cart-promo-msg");
          if (msg) {
            msg.textContent = res.msg;
            msg.style.color = res.ok ? "var(--v2-olive)" : "var(--v2-error)";
          }
        });
      }
    }
  };
  var V2Bag = new BagManager();

  // clothing-brand-v2/js/modules/wishlist.js
  var WishlistManager = class {
    constructor() {
      this.ids = V2Storage.get(V2_CONFIG.storageKeys.wishlist, []);
    }
    has(id) {
      return this.ids.includes(id);
    }
    count() {
      return this.ids.length;
    }
    save() {
      V2Storage.set(V2_CONFIG.storageKeys.wishlist, this.ids);
      this.sync();
    }
    add(id, { silent = false } = {}) {
      if (!this.has(id)) {
        this.ids.unshift(id);
        this.save();
        if (!silent) toast("Saved to wishlist.");
      }
    }
    remove(id, { silent = false } = {}) {
      if (this.has(id)) {
        this.ids = this.ids.filter((x) => x !== id);
        this.save();
        if (!silent) toast("Removed from wishlist.");
      }
    }
    toggle(id) {
      if (this.has(id)) this.remove(id);
      else this.add(id);
    }
    sync() {
      const c = this.count();
      document.querySelectorAll("[data-v2-wish-count]").forEach((el) => {
        el.textContent = String(c);
        el.setAttribute("data-count", String(c));
      });
      document.querySelectorAll("[data-v2-wish]").forEach((btn) => {
        const active = this.has(btn.getAttribute("data-v2-wish"));
        btn.classList.toggle("is-active", active);
        btn.setAttribute("aria-pressed", String(active));
      });
      this.renderPage();
    }
    renderPage() {
      const mount = document.getElementById("v2-wishlist-page");
      if (!mount) return;
      const list = this.ids.map((id) => V2Catalogue.byId(id)).filter(Boolean);
      const label = document.getElementById("v2-wishlist-count-label");
      if (label) label.textContent = `${list.length} saved ${list.length === 1 ? "piece" : "pieces"}`;
      if (!list.length) {
        mount.innerHTML = `<div class="v2-empty">
        <h2 class="heading-section" style="margin-bottom:10px;">Your wishlist is empty</h2>
        <p class="muted" style="margin-bottom:24px;">Bookmark pieces you love to revisit or move directly into your shopping bag.</p>
        <a href="shop.html" class="v2-btn v2-btn--solid">Explore Catalogue</a>
      </div>`;
        return;
      }
      mount.innerHTML = `<div class="v2-grid">${list.map((p) => {
        const stock = V2Catalogue.totalStock(p);
        const col = p.colours[0].name;
        const sz = p.sizes.find((s) => V2Catalogue.stockOf(p, col, s) > 0) || p.sizes[0];
        return `
        <article class="v2-card">
          <div class="v2-card__media">
            <button type="button" class="v2-card__wish is-active" data-v2-wish="${esc(p.id)}" aria-label="Remove from wishlist">${V2_ICONS.heart}</button>
            <a href="product.html?slug=${encodeURIComponent(p.slug)}">
              <img class="v2-card__img v2-card__img--main" src="${esc(p.primaryImage)}" alt="${esc(p.name)}" loading="lazy" onerror="this.src='${FALLBACK_IMG}'">
            </a>
          </div>
          <div class="v2-card__body">
            <span class="v2-card__cat">${esc(p.collection)} &middot; ${esc(p.category)}</span>
            <div class="v2-card__row">
              <a href="product.html?slug=${encodeURIComponent(p.slug)}" class="v2-card__title">${esc(p.name)}</a>
              <span class="v2-card__price">${formatMoney(p.price)}</span>
            </div>
            <button type="button" class="v2-btn v2-btn--solid v2-btn--sm v2-btn--full" style="margin-top:10px;" data-v2-move-bag="${esc(p.id)}" data-col="${esc(col)}" data-sz="${esc(sz)}"${stock <= 0 ? " disabled" : ""}>
              ${stock > 0 ? `Move to Bag (${esc(sz)})` : "Sold Out"}
            </button>
          </div>
        </article>`;
      }).join("")}</div>`;
      mount.querySelectorAll("[data-v2-move-bag]").forEach((b) => {
        b.addEventListener("click", () => {
          const id = b.getAttribute("data-v2-move-bag");
          if (V2Bag.add(id, b.getAttribute("data-col"), b.getAttribute("data-sz"), 1, { open: true })) {
            this.remove(id, { silent: true });
          }
        });
      });
    }
  };
  var V2Wishlist = new WishlistManager();

  // clothing-brand-v2/js/modules/search.js
  var POPULAR = ["Striped Dress", "Bloom Co-Ord", "Dusty Rose", "Eucalyptus Sage", "Crimson Ruffle", "Crop Top"];
  var SearchOverlay = class {
    constructor() {
      this.recent = V2Storage.get(V2_CONFIG.storageKeys.recentSearches, []);
      this.isOpen = false;
    }
    init() {
      const overlay = document.getElementById("v2-search");
      const input = document.getElementById("v2-search-input");
      if (!overlay || !input) return;
      const run = debounce((val) => this.renderResults(val), 180);
      input.addEventListener("input", (e) => run(e.target.value));
      input.addEventListener("keydown", (e) => {
        if (e.key === "Enter" && input.value.trim()) {
          this.pushRecent(input.value.trim());
          this.renderResults(input.value.trim());
        }
      });
      overlay.addEventListener("click", (e) => {
        const tag = e.target.closest("[data-v2-term]");
        if (tag) {
          const term = tag.getAttribute("data-v2-term");
          input.value = term;
          this.pushRecent(term);
          this.renderResults(term);
        }
        if (e.target.closest("[data-v2-clear-hist]")) {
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
      const o = document.getElementById("v2-search");
      const inp = document.getElementById("v2-search-input");
      if (!o) return;
      this.renderMeta();
      o.classList.add("is-open");
      o.setAttribute("aria-hidden", "false");
      document.body.classList.add("no-scroll");
      this.isOpen = true;
      trapFocus(o);
      if (inp) setTimeout(() => inp.focus(), 60);
    }
    close() {
      const o = document.getElementById("v2-search");
      if (!o) return;
      o.classList.remove("is-open");
      o.setAttribute("aria-hidden", "true");
      if (!document.querySelector(".v2-drawer.is-open")) document.body.classList.remove("no-scroll");
      this.isOpen = false;
      releaseFocus();
    }
    renderMeta() {
      const el = document.getElementById("v2-search-meta");
      if (!el) return;
      el.innerHTML = `
      <div>
        <div style="display:flex; justify-content:space-between; align-items:center;">
          <span class="kicker">Recent Searches</span>
          ${this.recent.length ? `<button type="button" class="meta-sm" data-v2-clear-hist style="text-decoration:underline;">Clear</button>` : ""}
        </div>
        <div class="v2-tags">${this.recent.length ? this.recent.map((t) => `<button type="button" class="v2-tag" data-v2-term="${esc(t)}">${esc(t)}</button>`).join("") : '<span class="meta-sm">No recent searches.</span>'}</div>
      </div>
      <div>
        <span class="kicker">Popular Queries</span>
        <div class="v2-tags">${POPULAR.map((t) => `<button type="button" class="v2-tag" data-v2-term="${esc(t)}">${esc(t)}</button>`).join("")}</div>
      </div>
      <div>
        <span class="kicker">Browse Edits</span>
        <div class="v2-tags">
          <a href="bloom.html" class="v2-tag">Bloom Collection</a>
          <a href="dresses.html" class="v2-tag">Dresses &amp; Co-Ords</a>
          <a href="shop.html?collection=Evening+Edit" class="v2-tag">Evening Edit</a>
          <a href="shop.html" class="v2-tag">All K\xC9VOR Pieces</a>
        </div>
      </div>`;
    }
    renderResults(q) {
      const res = document.getElementById("v2-search-results");
      const meta = document.getElementById("v2-search-meta");
      if (!res) return;
      const clean = String(q || "").trim();
      if (!clean) {
        if (meta) meta.style.display = "";
        res.innerHTML = "";
        return;
      }
      if (meta) meta.style.display = "none";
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
        <span class="kicker">${hits.length} ${hits.length === 1 ? "Piece" : "Pieces"} Found</span>
        <a href="shop.html?q=${encodeURIComponent(clean)}" class="band-head__link">View All in Shop</a>
      </div>
      <div class="v2-search__grid">${hits.slice(0, 8).map((p) => `
        <a href="product.html?slug=${encodeURIComponent(p.slug)}" style="display:flex; flex-direction:column; gap:6px;">
          <div style="aspect-ratio:3/4; background:var(--v2-img-bg); overflow:hidden;">
            <img src="${esc(p.primaryImage)}" alt="${esc(p.name)}" style="width:100%; height:100%; object-fit:cover;" onerror="this.src='${FALLBACK_IMG}'">
          </div>
          <span style="font-size:var(--fs-sm); font-weight:500;">${esc(p.name)}</span>
          <span class="meta-sm">${formatMoney(p.price)}</span>
        </a>`).join("")}
      </div>`;
    }
  };
  var V2Search = new SearchOverlay();

  // clothing-brand-v2/js/components/chrome.js
  function initV2Chrome(active = "") {
    const head = document.getElementById("v2-header-mount");
    const foot = document.getElementById("v2-footer-mount");
    const B = V2_CONFIG.brand;
    const dualLogoHtml = `
    <span class="v2-brand__dark">
      <img src="${B.markDark}" alt="" class="v2-brand__mark" width="26" height="30">
      <img src="${B.wordDark}" alt="${B.name}" class="v2-brand__word" width="61" height="16">
    </span>
    <span class="v2-brand__light">
      <img src="${B.markLight}" alt="" class="v2-brand__mark" width="26" height="30">
      <img src="${B.wordLight}" alt="${B.name}" class="v2-brand__word" width="61" height="16">
    </span>`;
    if (head) {
      head.innerHTML = `
      <a href="#main" class="skip-link">Skip to main content</a>
      <header class="v2-header" id="v2-header">
        <div class="wrap v2-header__inner">
          <div style="display:flex; align-items:center; gap:10px;">
            <button type="button" class="v2-menu-toggle" id="v2-mob-open" aria-label="Open navigation" aria-controls="v2-mob-drawer">
              ${V2_ICONS.menu}
            </button>
            <a href="index.html" class="v2-brand" aria-label="${B.name} Home">
              ${dualLogoHtml}
            </a>
          </div>

          <nav class="v2-nav" aria-label="Primary">
            <a href="shop.html" class="v2-nav__link ${active === "shop" ? "is-active" : ""}">Shop All</a>
            <a href="bloom.html" class="v2-nav__link ${active === "bloom" ? "is-active" : ""}">Bloom Collection</a>
            <a href="dresses.html" class="v2-nav__link ${active === "dresses" ? "is-active" : ""}">Dresses</a>
            <a href="collections.html" class="v2-nav__link ${active === "collections" ? "is-active" : ""}">Collections</a>
            <a href="journal.html" class="v2-nav__link ${active === "journal" ? "is-active" : ""}">Journal</a>
          </nav>

          <div class="v2-utils">
            <button type="button" class="v2-util-btn" id="v2-search-open" aria-label="Search">
              ${V2_ICONS.search}
              <span class="v2-util-label">Search</span>
            </button>
            <a href="account.html" class="v2-util-btn" aria-label="Account">
              ${V2_ICONS.user}
              <span class="v2-util-label">Account</span>
            </a>
            <a href="wishlist.html" class="v2-util-btn" aria-label="Wishlist">
              ${V2_ICONS.heart}
              <span class="v2-count-pill" data-v2-wish-count data-count="0">0</span>
            </a>
            <button type="button" class="v2-util-btn" id="v2-bag-open" aria-label="Shopping Bag">
              ${V2_ICONS.bag}
              <span class="v2-count-pill" data-v2-bag-count data-count="0">0</span>
            </button>
          </div>
        </div>
      </header>

      <div class="v2-backdrop" id="v2-backdrop"></div>

      <!-- Mobile Navigation Drawer -->
      <aside class="v2-drawer v2-drawer--left" id="v2-mob-drawer" role="dialog" aria-modal="true" aria-label="Menu" aria-hidden="true">
        <div class="v2-drawer__head">
          <a href="index.html" class="v2-brand" aria-label="${B.name}">
            <img src="${B.markDark}" alt="" class="v2-brand__mark" width="24" height="28">
            <img src="${B.wordDark}" alt="${B.name}" class="v2-brand__word" width="56" height="15">
          </a>
          <button type="button" class="v2-drawer__close" id="v2-mob-close" aria-label="Close menu">${V2_ICONS.close}</button>
        </div>
        <div class="v2-drawer__body">
          <ul style="display:flex; flex-direction:column; gap:18px; padding-bottom:24px; border-bottom:1px solid var(--v2-stone);">
            <li><a href="shop.html" style="font-family:var(--font-serif); font-size:1.6rem;">Shop All Women</a></li>
            <li><a href="bloom.html" style="font-family:var(--font-serif); font-size:1.6rem;">Bloom Collection</a></li>
            <li><a href="dresses.html" style="font-family:var(--font-serif); font-size:1.6rem;">Dresses &amp; Co-Ords</a></li>
            <li><a href="collections.html" style="font-family:var(--font-serif); font-size:1.6rem;">All Collections</a></li>
            <li><a href="shop.html?filter=new" style="font-family:var(--font-serif); font-size:1.6rem;">New Arrivals</a></li>
            <li><a href="journal.html" style="font-family:var(--font-serif); font-size:1.6rem;">Fashion Journal</a></li>
            <li><a href="about.html" style="font-family:var(--font-serif); font-size:1.6rem;">About K\xC9VOR</a></li>
          </ul>
          <ul style="display:flex; flex-direction:column; gap:12px; margin-top:20px; font-size:var(--fs-sm); color:var(--v2-grey);">
            <li><a href="account.html">Customer Account</a></li>
            <li><a href="wishlist.html">Saved Wishlist</a></li>
            <li><a href="size-guide.html">Women&rsquo;s Size Guide</a></li>
            <li><a href="shipping.html">Shipping &amp; Delivery</a></li>
            <li><a href="returns.html">Returns &amp; Exchanges</a></li>
            <li><a href="contact.html">Contact Atelier</a></li>
          </ul>
        </div>
      </aside>

      <!-- Slide-In Shopping Bag Drawer -->
      <aside class="v2-drawer v2-drawer--right" id="v2-bag-drawer" role="dialog" aria-modal="true" aria-label="Shopping bag" aria-hidden="true">
        <div class="v2-drawer__head">
          <h2 class="v2-drawer__title">Shopping Bag <span class="meta-sm" id="v2-bag-title-count">(0)</span></h2>
          <button type="button" class="v2-drawer__close" id="v2-bag-close" aria-label="Close bag">${V2_ICONS.close}</button>
        </div>
        <div class="v2-free-bar" id="v2-bag-bar"></div>
        <div class="v2-drawer__body" id="v2-bag-body"></div>
        <div class="v2-drawer__foot" id="v2-bag-foot"></div>
      </aside>

      <!-- Fullscreen Editorial Search Overlay -->
      <div class="v2-search" id="v2-search" role="dialog" aria-modal="true" aria-label="Search K\xC9VOR" aria-hidden="true">
        <div class="v2-search__top">
          <div class="wrap v2-search__bar">
            ${V2_ICONS.search}
            <label for="v2-search-input" class="sr-only">Search women's clothing</label>
            <input type="search" id="v2-search-input" class="v2-search__input" placeholder="Search Bloom co-ords, striped midi dresses, blazers, linen..." autocomplete="off">
            <button type="button" id="v2-search-close" class="v2-drawer__close" aria-label="Close search">${V2_ICONS.close}</button>
          </div>
        </div>
        <div class="v2-search__body">
          <div class="wrap">
            <div class="v2-search__meta" id="v2-search-meta"></div>
            <div id="v2-search-results"></div>
          </div>
        </div>
      </div>`;
    }
    if (foot) {
      foot.innerHTML = `
      <footer class="v2-footer">
        <div class="wrap">
          <div class="v2-footer__top">
            <div class="v2-footer__brand-col">
              <a href="index.html" aria-label="${B.name} Home" style="display:inline-block;">
                <img src="${B.fullLight}" alt="${B.name}" class="v2-footer__logo" width="72" height="58">
              </a>
              <p class="v2-footer__desc">Contemporary Sri Lankan women&rsquo;s clothing house. Basque-waist midi dresses, Bloom linen co-ord sets, and effortless resort tailoring crafted for warm climates.</p>
              <p style="margin-top:16px; font-size:11px; letter-spacing:0.14em; text-transform:uppercase; color:var(--v2-olive);">${B.subtitle}</p>
            </div>

            <div>
              <h3 class="v2-footer__head">Shop Women</h3>
              <ul class="v2-footer__list">
                <li><a href="bloom.html" class="v2-footer__link">Bloom Collection</a></li>
                <li><a href="dresses.html" class="v2-footer__link">Dresses &amp; Co-Ords</a></li>
                <li><a href="shop.html?collection=Evening+Edit" class="v2-footer__link">Evening Edit</a></li>
                <li><a href="shop.html?collection=Signature+Edit" class="v2-footer__link">Signature Edit</a></li>
                <li><a href="collections.html" class="v2-footer__link">All Collections</a></li>
              </ul>
            </div>

            <div>
              <h3 class="v2-footer__head">Client Care</h3>
              <ul class="v2-footer__list">
                <li><a href="contact.html" class="v2-footer__link">Contact Atelier</a></li>
                <li><a href="faq.html" class="v2-footer__link">FAQs</a></li>
                <li><a href="size-guide.html" class="v2-footer__link">Women&rsquo;s Size Guide</a></li>
                <li><a href="shipping.html" class="v2-footer__link">Shipping &amp; Delivery</a></li>
                <li><a href="returns.html" class="v2-footer__link">Returns &amp; Exchanges</a></li>
              </ul>
            </div>

            <div>
              <h3 class="v2-footer__head">House</h3>
              <ul class="v2-footer__list">
                <li><a href="about.html" class="v2-footer__link">About K\xC9VOR</a></li>
                <li><a href="journal.html" class="v2-footer__link">Fashion Journal</a></li>
                <li><a href="privacy.html" class="v2-footer__link">Privacy Policy</a></li>
                <li><a href="terms.html" class="v2-footer__link">Terms &amp; Conditions</a></li>
              </ul>
            </div>

            <div class="v2-footer__news-col">
              <h3 class="v2-footer__head">Private Dispatch</h3>
              <p style="font-size:var(--fs-sm); color:#A5A19A;">Early access to Bloom drops, resort lookbooks, and 15% off your first order.</p>
              <form class="v2-footer__form" id="v2-footer-news" novalidate>
                <label for="v2-f-email" class="sr-only">Email</label>
                <input type="email" id="v2-f-email" class="v2-footer__input" placeholder="Email address" required>
                <button type="submit" class="v2-footer__submit">Join</button>
              </form>
              <div style="display:flex; gap:18px; margin-top:20px; font-size:11px; letter-spacing:0.14em; text-transform:uppercase;">
                <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" class="v2-footer__link">Instagram</a>
                <a href="https://pinterest.com" target="_blank" rel="noopener noreferrer" class="v2-footer__link">Pinterest</a>
                <a href="https://tiktok.com" target="_blank" rel="noopener noreferrer" class="v2-footer__link">TikTok</a>
              </div>
            </div>
          </div>

          <div class="v2-footer__bottom">
            <p>&copy; ${B.year} ${B.name} Ladies&rsquo; Ready-to-Wear. All rights reserved. Currency: ${V2_CONFIG.currency.code}.</p>
            <div class="v2-payments">
              <span class="v2-pay-tag">Visa</span>
              <span class="v2-pay-tag">Mastercard</span>
              <span class="v2-pay-tag">Amex</span>
              <span class="v2-pay-tag">Bank Transfer</span>
              <span class="v2-pay-tag">COD</span>
            </div>
          </div>
        </div>
      </footer>`;
    }
    const headerEl = document.getElementById("v2-header");
    if (headerEl && document.body.classList.contains("has-transparent-hero")) {
      const onScroll = () => headerEl.classList.toggle("is-scrolled", window.scrollY > 48);
      onScroll();
      window.addEventListener("scroll", onScroll, { passive: true });
    }
    const mobDrawer = document.getElementById("v2-mob-drawer");
    const backdrop = document.getElementById("v2-backdrop");
    const closeAll = () => {
      mobDrawer?.classList.remove("is-open");
      mobDrawer?.setAttribute("aria-hidden", "true");
      V2Bag.closeDrawer();
      document.getElementById("v2-mobile-filter-drawer")?.classList.remove("is-open");
      backdrop?.classList.remove("is-open");
      document.body.classList.remove("no-scroll");
      releaseFocus();
    };
    document.getElementById("v2-mob-open")?.addEventListener("click", () => {
      mobDrawer.classList.add("is-open");
      mobDrawer.setAttribute("aria-hidden", "false");
      backdrop.classList.add("is-open");
      document.body.classList.add("no-scroll");
      trapFocus(mobDrawer);
    });
    document.getElementById("v2-mob-close")?.addEventListener("click", closeAll);
    backdrop?.addEventListener("click", closeAll);
    document.getElementById("v2-bag-open")?.addEventListener("click", () => V2Bag.openDrawer());
    document.getElementById("v2-bag-close")?.addEventListener("click", () => V2Bag.closeDrawer());
    document.getElementById("v2-search-open")?.addEventListener("click", () => V2Search.open());
    document.getElementById("v2-search-close")?.addEventListener("click", () => V2Search.close());
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        if (V2Search.isOpen) V2Search.close();
        closeAll();
        document.querySelectorAll(".v2-modal.is-open").forEach((m) => {
          m.classList.remove("is-open");
          m.setAttribute("aria-hidden", "true");
          document.body.classList.remove("no-scroll");
        });
      }
    });
    document.addEventListener("click", (e) => {
      const inc = e.target.closest("[data-v2-inc]");
      if (inc) return V2Bag.setDelta(inc.getAttribute("data-v2-inc"), 1);
      const dec = e.target.closest("[data-v2-dec]");
      if (dec) return V2Bag.setDelta(dec.getAttribute("data-v2-dec"), -1);
      const rem = e.target.closest("[data-v2-rem]");
      if (rem) return V2Bag.remove(rem.getAttribute("data-v2-rem"));
      const save = e.target.closest("[data-v2-save]");
      if (save) {
        const k = save.getAttribute("data-v2-save");
        const item = V2Bag.items.find((x) => x.key === k);
        if (item) {
          V2Wishlist.add(item.productId, { silent: true });
          V2Bag.remove(k);
          toast(`Moved ${item.name} to wishlist.`);
        }
        return;
      }
      const wish = e.target.closest("[data-v2-wish]");
      if (wish) {
        e.preventDefault();
        e.stopPropagation();
        V2Wishlist.toggle(wish.getAttribute("data-v2-wish"));
      }
    });
    document.querySelectorAll("#v2-footer-news, #v2-home-news").forEach((f) => {
      f.addEventListener("submit", (e) => {
        e.preventDefault();
        const inp = f.querySelector('input[type="email"]');
        if (!inp || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(inp.value.trim())) return toast("Please enter a valid email address.", { type: "error" });
        inp.value = "";
        toast("Welcome to K\xC9VOR. Use code BLOOM15 at checkout for 15% off.");
      });
    });
    V2Search.init();
    V2Bag.sync();
    V2Wishlist.sync();
  }

  // clothing-brand-v2/js/modules/cards.js
  function renderCard(p) {
    const wish = V2Wishlist.has(p.id);
    const total = V2Catalogue.totalStock(p);
    const defCol = p.colours[0];
    return `
    <article class="v2-card" data-pid="${esc(p.id)}" data-col="${esc(defCol.name)}">
      <div class="v2-card__media">
        <div class="v2-card__tags">
          ${p.discount > 0 ? `<span class="v2-tag-flag v2-tag-flag--sale">&minus;${p.discount}%</span>` : ""}
          ${p.isNew && !p.discount ? `<span class="v2-tag-flag v2-tag-flag--new">New</span>` : ""}
          ${total <= 0 ? `<span class="v2-tag-flag v2-tag-flag--sold">Sold Out</span>` : ""}
        </div>
        <button type="button" class="v2-card__wish ${wish ? "is-active" : ""}" data-v2-wish="${esc(p.id)}" aria-label="Toggle wishlist" aria-pressed="${wish}">${V2_ICONS.heart}</button>
        <a href="product.html?slug=${encodeURIComponent(p.slug)}" aria-label="${esc(p.name)}">
          <img class="v2-card__img v2-card__img--main" src="${esc(p.primaryImage)}" alt="${esc(p.name)}" loading="lazy" width="900" height="1200" onerror="this.src='${FALLBACK_IMG}'">
          ${p.secondaryImage ? `<img class="v2-card__img v2-card__img--alt" src="${esc(p.secondaryImage)}" alt="" loading="lazy" width="900" height="1200" onerror="this.style.display='none'">` : ""}
        </a>
        ${total > 0 ? `
          <div class="v2-card__quick">
            <span class="v2-quick__title">Quick Add &mdash; Size</span>
            <div class="v2-quick__sizes">
              ${p.sizes.map((sz) => {
      const st = V2Catalogue.stockOf(p, defCol.name, sz);
      return `<button type="button" class="v2-quick__btn" data-v2-quick="${esc(sz)}"${st <= 0 ? " disabled" : ""}>${esc(sz)}</button>`;
    }).join("")}
            </div>
          </div>` : ""}
      </div>

      <div class="v2-card__body">
        <span class="v2-card__cat">${esc(p.collection)} &middot; ${esc(p.category)}</span>
        <div class="v2-card__row">
          <a href="product.html?slug=${encodeURIComponent(p.slug)}" class="v2-card__title">${esc(p.name)}</a>
          <div class="v2-card__price">
            <span>${formatMoney(p.price)}</span>
            ${p.originalPrice ? `<span class="v2-card__orig">${formatMoney(p.originalPrice)}</span>` : ""}
          </div>
        </div>
        <div class="v2-card__foot">
          <div class="v2-swatches" role="group" aria-label="Colours">
            ${p.colours.map((c, idx) => `
              <button type="button" class="v2-swatch ${idx === 0 ? "is-active" : ""}" style="background:${esc(c.hex)};" title="${esc(c.name)}" aria-label="${esc(c.name)}" data-v2-swatch="${esc(c.name)}" data-v2-img="${esc(c.image || p.primaryImage)}"></button>
            `).join("")}
          </div>
          <span class="v2-card__avail ${total <= 0 ? "v2-card__avail--out" : ""}">${total > 0 ? "In Stock" : "Sold Out"}</span>
        </div>
      </div>
    </article>`;
  }
  function mountGrid(el, products) {
    if (!el) return;
    if (!products.length) {
      el.innerHTML = `<div class="v2-empty" style="grid-column:1/-1;">
      <h3 class="heading-section">No pieces match your filters</h3>
      <p class="muted" style="margin:8px 0 22px;">Clear one or more filters to explore the full K\xC9VOR archive.</p>
      <button type="button" class="v2-btn v2-btn--outline v2-btn--sm" data-v2-reset>Reset Filters</button>
    </div>`;
      return;
    }
    el.innerHTML = products.map(renderCard).join("");
  }
  var bound = false;
  function initCardDelegation() {
    if (bound) return;
    bound = true;
    document.addEventListener("click", (e) => {
      const sw = e.target.closest("[data-v2-swatch]");
      if (sw) {
        e.preventDefault();
        const card = sw.closest(".v2-card");
        const pid = card.getAttribute("data-pid");
        const col = sw.getAttribute("data-v2-swatch");
        const img = sw.getAttribute("data-v2-img");
        card.setAttribute("data-col", col);
        card.querySelectorAll(".v2-swatch").forEach((s) => s.classList.toggle("is-active", s === sw));
        const mainImg = card.querySelector(".v2-card__img--main");
        if (mainImg && img) mainImg.src = img;
        const p = V2Catalogue.byId(pid);
        if (p) {
          card.querySelectorAll("[data-v2-quick]").forEach((b) => {
            b.disabled = V2Catalogue.stockOf(p, col, b.getAttribute("data-v2-quick")) <= 0;
          });
        }
        return;
      }
      const q = e.target.closest("[data-v2-quick]");
      if (q && !q.disabled) {
        e.preventDefault();
        const card = q.closest(".v2-card");
        V2Bag.add(card.getAttribute("data-pid"), card.getAttribute("data-col"), q.getAttribute("data-v2-quick"), 1, { open: true });
      }
    });
  }

  // clothing-brand-v2/js/modules/shop.js
  var V2ShopController = class {
    constructor(preset = null) {
      this.preset = preset;
      this.all = V2Catalogue.all();
      this.maxPriceLimit = Math.max(...this.all.map((p) => p.price), 2e4);
      this.cols = Number(V2Storage.get(V2_CONFIG.storageKeys.gridCols, 3)) || 3;
      this.state = {
        tab: "all",
        silhouettes: [],
        categories: preset?.categories ? [...preset.categories] : [],
        collections: preset?.collection ? [preset.collection] : [],
        sizes: [],
        colours: [],
        maxPrice: this.maxPriceLimit,
        inStock: false,
        saleOnly: false,
        newOnly: false,
        query: "",
        sort: "recommended"
      };
    }
    init() {
      this.grid = document.getElementById("v2-shop-grid");
      if (!this.grid) return;
      this.readUrl();
      this.renderFilterMarkup("v2-sidebar-body");
      this.renderFilterMarkup("v2-mobile-filter-body");
      this.bindEvents();
      this.applyDensity(this.cols);
      this.render();
    }
    readUrl() {
      const s = getParam("silhouette");
      const c = getParam("category");
      const col = getParam("collection");
      const f = getParam("filter");
      const q = getParam("q");
      const sort = getParam("sort");
      if (s) this.state.silhouettes = s.split(",").filter(Boolean);
      if (!this.preset?.categories && c) this.state.categories = c.split(",").filter(Boolean);
      if (!this.preset?.collection && col) this.state.collections = col.split(",").filter(Boolean);
      if (f === "new") {
        this.state.newOnly = true;
        this.state.tab = "new";
      }
      if (f === "sale") this.state.saleOnly = true;
      if (q) this.state.query = q;
      if (sort) this.state.sort = sort;
    }
    filterCount() {
      let n = this.state.silhouettes.length + (this.preset?.categories ? 0 : this.state.categories.length) + (this.preset?.collection ? 0 : this.state.collections.length) + this.state.sizes.length + this.state.colours.length;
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
      const sizes = ["XS", "S", "M", "L", "XL"];
      const colours = /* @__PURE__ */ new Map();
      this.all.forEach((p) => p.colours.forEach((c) => {
        if (!colours.has(c.name)) colours.set(c.name, c.hex);
      }));
      root.innerHTML = `
      ${!this.preset?.collection ? `
        <div class="v2-filter-group is-open">
          <button type="button" class="v2-filter-group__head" aria-expanded="true"><span>Collection</span><span class="v2-filter-group__chev">${V2_ICONS.chevDown}</span></button>
          <div class="v2-filter-group__body">
            ${cols.map((c) => `<label class="v2-check"><input type="checkbox" data-f="collection" value="${esc(c)}" ${this.state.collections.includes(c) ? "checked" : ""}><span>${esc(c)}</span></label>`).join("")}
          </div>
        </div>` : ""}

      <div class="v2-filter-group is-open">
        <button type="button" class="v2-filter-group__head" aria-expanded="true"><span>Category</span><span class="v2-filter-group__chev">${V2_ICONS.chevDown}</span></button>
        <div class="v2-filter-group__body">
          ${cats.map((c) => `<label class="v2-check"><input type="checkbox" data-f="category" value="${esc(c)}" ${this.state.categories.includes(c) ? "checked" : ""}><span>${esc(c)}</span></label>`).join("")}
        </div>
      </div>

      <div class="v2-filter-group is-open">
        <button type="button" class="v2-filter-group__head" aria-expanded="true"><span>Silhouette</span><span class="v2-filter-group__chev">${V2_ICONS.chevDown}</span></button>
        <div class="v2-filter-group__body">
          ${sils.map((s) => `<label class="v2-check"><input type="checkbox" data-f="silhouette" value="${esc(s)}" ${this.state.silhouettes.includes(s) ? "checked" : ""}><span>${esc(s)}</span></label>`).join("")}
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
            ${sizes.map((s) => `<button type="button" class="v2-size-pill ${this.state.sizes.includes(s) ? "is-active" : ""}" data-f-size="${esc(s)}">${esc(s)}</button>`).join("")}
          </div>
        </div>
      </div>

      <div class="v2-filter-group">
        <button type="button" class="v2-filter-group__head" aria-expanded="false"><span>Shade</span><span class="v2-filter-group__chev">${V2_ICONS.chevDown}</span></button>
        <div class="v2-filter-group__body">
          <div class="v2-colour-list">
            ${Array.from(colours.entries()).map(([n, hex]) => `<button type="button" class="v2-colour-chip ${this.state.colours.includes(n) ? "is-active" : ""}" data-f-col="${esc(n)}"><span class="v2-colour-chip__box" style="background:${esc(hex)};"></span><span>${esc(n)}</span></button>`).join("")}
          </div>
        </div>
      </div>

      <div class="v2-filter-group is-open">
        <button type="button" class="v2-filter-group__head" aria-expanded="true"><span>Highlights</span><span class="v2-filter-group__chev">${V2_ICONS.chevDown}</span></button>
        <div class="v2-filter-group__body">
          <label class="v2-check"><input type="checkbox" data-f="instock" ${this.state.inStock ? "checked" : ""}><span>In Stock Only</span></label>
          <label class="v2-check"><input type="checkbox" data-f="sale" ${this.state.saleOnly ? "checked" : ""}><span>Archive Offers</span></label>
          <label class="v2-check"><input type="checkbox" data-f="new" ${this.state.newOnly ? "checked" : ""}><span>New Arrivals</span></label>
        </div>
      </div>`;
    }
    bindEvents() {
      document.querySelectorAll("[data-v2-tab]").forEach((t) => {
        t.addEventListener("click", () => {
          const val = t.getAttribute("data-v2-tab");
          this.state.tab = val;
          this.state.categories = this.preset?.categories && val === "all" ? [...this.preset.categories] : [];
          this.state.newOnly = false;
          this.state.query = "";
          if (val === "new") this.state.newOnly = true;
          else if (val !== "all") this.state.categories = [val];
          this.syncFilterDom();
          this.render();
        });
      });
      const sortSel = document.getElementById("v2-sort-select");
      if (sortSel) {
        sortSel.value = this.state.sort;
        sortSel.addEventListener("change", (e) => {
          this.state.sort = e.target.value;
          this.render();
        });
      }
      document.querySelectorAll("[data-density]").forEach((btn) => {
        btn.addEventListener("click", () => this.applyDensity(Number(btn.getAttribute("data-density"))));
      });
      const toggleBtn = document.getElementById("v2-filter-toggle");
      const shell = document.getElementById("v2-shop-shell");
      const drawer = document.getElementById("v2-mobile-filter-drawer");
      const closeBtn = document.getElementById("v2-mobile-filter-close");
      const applyBtn = document.getElementById("v2-mobile-filter-apply");
      const backdrop = document.getElementById("v2-backdrop");
      const closeMobileFilter = () => {
        if (!drawer) return;
        drawer.classList.remove("is-open");
        drawer.setAttribute("aria-hidden", "true");
        if (backdrop && !document.querySelector(".v2-drawer.is-open")) {
          backdrop.classList.remove("is-open");
          document.body.classList.remove("no-scroll");
        }
        releaseFocus();
      };
      if (toggleBtn) {
        toggleBtn.addEventListener("click", () => {
          if (window.innerWidth > 1024 && shell) {
            shell.classList.toggle("is-sidebar-collapsed");
          } else if (drawer && backdrop) {
            this.renderFilterMarkup("v2-mobile-filter-body");
            drawer.classList.add("is-open");
            drawer.setAttribute("aria-hidden", "false");
            backdrop.classList.add("is-open");
            document.body.classList.add("no-scroll");
            trapFocus(drawer);
          }
        });
      }
      if (closeBtn) closeBtn.addEventListener("click", closeMobileFilter);
      if (applyBtn) applyBtn.addEventListener("click", closeMobileFilter);
      ["v2-sidebar-body", "v2-mobile-filter-body"].forEach((id) => {
        const box = document.getElementById(id);
        if (!box) return;
        box.addEventListener("change", (e) => {
          const f = e.target.getAttribute("data-f");
          if (!f) return;
          const val = e.target.value;
          const checked = e.target.checked;
          if (f === "silhouette") this.toggleArr("silhouettes", val, checked);
          if (f === "category") this.toggleArr("categories", val, checked);
          if (f === "collection") this.toggleArr("collections", val, checked);
          if (f === "instock") this.state.inStock = checked;
          if (f === "sale") this.state.saleOnly = checked;
          if (f === "new") this.state.newOnly = checked;
          this.syncFilterDom();
          this.render();
        });
        box.addEventListener("input", (e) => {
          if (e.target.getAttribute("data-f") === "price") {
            this.state.maxPrice = Number(e.target.value);
            document.querySelectorAll("[data-price-label]").forEach((l) => l.textContent = `Up to ${formatMoney(this.state.maxPrice)}`);
            this.render();
          }
        });
        box.addEventListener("click", (e) => {
          const sb = e.target.closest("[data-f-size]");
          if (sb) {
            const v = sb.getAttribute("data-f-size");
            this.toggleArr("sizes", v, !this.state.sizes.includes(v));
            this.syncFilterDom();
            this.render();
            return;
          }
          const cb = e.target.closest("[data-f-col]");
          if (cb) {
            const v = cb.getAttribute("data-f-col");
            this.toggleArr("colours", v, !this.state.colours.includes(v));
            this.syncFilterDom();
            this.render();
          }
        });
      });
      document.addEventListener("click", (e) => {
        if (e.target.closest("[data-v2-reset]")) return this.reset();
        const rm = e.target.closest("[data-v2-rm-chip]");
        if (rm) {
          const [k, v] = rm.getAttribute("data-v2-rm-chip").split("::");
          if (k === "silhouette") this.state.silhouettes = this.state.silhouettes.filter((x) => x !== v);
          if (k === "category") this.state.categories = this.state.categories.filter((x) => x !== v);
          if (k === "collection") this.state.collections = this.state.collections.filter((x) => x !== v);
          if (k === "size") this.state.sizes = this.state.sizes.filter((x) => x !== v);
          if (k === "colour") this.state.colours = this.state.colours.filter((x) => x !== v);
          if (k === "price") this.state.maxPrice = this.maxPriceLimit;
          if (k === "instock") this.state.inStock = false;
          if (k === "sale") this.state.saleOnly = false;
          if (k === "new") this.state.newOnly = false;
          if (k === "query") this.state.query = "";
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
      this.renderFilterMarkup("v2-sidebar-body");
      this.renderFilterMarkup("v2-mobile-filter-body");
    }
    applyDensity(cols) {
      this.cols = cols;
      V2Storage.set(V2_CONFIG.storageKeys.gridCols, cols);
      if (this.grid) this.grid.setAttribute("data-cols", String(cols));
      document.querySelectorAll("[data-density]").forEach((b) => b.classList.toggle("is-active", Number(b.getAttribute("data-density")) === cols));
    }
    reset() {
      this.state = {
        tab: "all",
        silhouettes: [],
        categories: this.preset?.categories ? [...this.preset.categories] : [],
        collections: this.preset?.collection ? [this.preset.collection] : [],
        sizes: [],
        colours: [],
        maxPrice: this.maxPriceLimit,
        inStock: false,
        saleOnly: false,
        newOnly: false,
        query: "",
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
      if (this.state.sort === "price-asc") list.sort((a, b) => a.price - b.price);
      else if (this.state.sort === "price-desc") list.sort((a, b) => b.price - a.price);
      else if (this.state.sort === "newest") list.sort((a, b) => Number(b.isNew) - Number(a.isNew));
      else if (this.state.sort === "bestselling") list.sort((a, b) => Number(b.isBest) - Number(a.isBest));
      return list;
    }
    render() {
      const items = this.filtered();
      mountGrid(this.grid, items);
      document.querySelectorAll("[data-v2-tab]").forEach((t) => {
        const val = t.getAttribute("data-v2-tab");
        const active = val === "all" && this.state.tab === "all" || val === "new" && this.state.newOnly && !this.state.categories.length || this.state.categories.length === 1 && this.state.categories[0] === val;
        t.classList.toggle("is-active", active);
      });
      const countEl = document.getElementById("v2-shop-count");
      if (countEl) countEl.textContent = `${items.length} ${items.length === 1 ? "Piece" : "Pieces"}`;
      const fBadge = document.getElementById("v2-filter-badge");
      const fc = this.filterCount();
      if (fBadge) {
        fBadge.textContent = String(fc);
        fBadge.style.display = fc ? "inline-flex" : "none";
      }
      const chips = [];
      if (!this.preset?.collection) this.state.collections.forEach((v) => chips.push(["collection", v, v]));
      if (!this.preset?.categories) this.state.categories.forEach((v) => chips.push(["category", v, v]));
      this.state.silhouettes.forEach((v) => chips.push(["silhouette", v, v]));
      this.state.sizes.forEach((v) => chips.push(["size", v, `Size ${v}`]));
      this.state.colours.forEach((v) => chips.push(["colour", v, v]));
      if (this.state.maxPrice < this.maxPriceLimit) chips.push(["price", "1", `Under ${formatMoney(this.state.maxPrice)}`]);
      if (this.state.inStock) chips.push(["instock", "1", "In Stock"]);
      if (this.state.saleOnly) chips.push(["sale", "1", "Archive Offers"]);
      if (this.state.newOnly) chips.push(["new", "1", "New Arrivals"]);
      if (this.state.query) chips.push(["query", this.state.query, `"${this.state.query}"`]);
      const chipBox = document.getElementById("v2-active-chips");
      if (chipBox) {
        chipBox.innerHTML = chips.length ? chips.map(([k, v, lbl]) => `<button type="button" class="v2-chip" data-v2-rm-chip="${esc(k)}::${esc(v)}">${esc(lbl)} &times;</button>`).join("") + `<button type="button" class="v2-chip__clear" data-v2-reset>Clear all</button>` : "";
      }
      if (!this.preset) {
        updateUrlParams({
          silhouette: this.state.silhouettes,
          category: this.state.categories,
          collection: this.state.collections,
          filter: this.state.newOnly ? "new" : this.state.saleOnly ? "sale" : null,
          q: this.state.query || null,
          sort: this.state.sort !== "recommended" ? this.state.sort : null
        });
      }
    }
  };

  // clothing-brand-v2/js/modules/pdp.js
  function initV2ProductPage() {
    const mount = document.getElementById("v2-pdp-mount");
    if (!mount) return;
    const product = V2Catalogue.bySlug(getParam("slug"));
    if (!product) return;
    document.title = `${product.name} \u2014 ${V2_CONFIG.brand.name}`;
    document.body.classList.add("v2-has-sticky-pdp");
    const recent = V2Storage.get(V2_CONFIG.storageKeys.recentlyViewed, []);
    const nextRecent = [product.id, ...recent.filter((id) => id !== product.id)].slice(0, 8);
    V2Storage.set(V2_CONFIG.storageKeys.recentlyViewed, nextRecent);
    let activeCol = product.colours[0];
    let activeSz = product.sizes.find((s) => V2Catalogue.stockOf(product, activeCol.name, s) > 0) || product.sizes[0];
    let qty = 1;
    const getPlates = () => {
      const s = new Set([activeCol.image, product.primaryImage, product.secondaryImage, ...product.gallery || []].filter(Boolean));
      return Array.from(s);
    };
    const render = () => {
      const plates = getPlates();
      const stock = V2Catalogue.stockOf(product, activeCol.name, activeSz);
      if (qty > stock && stock > 0) qty = stock;
      if (qty < 1) qty = 1;
      const wish = V2Wishlist.has(product.id);
      mount.innerHTML = `
      <nav style="font-size:var(--fs-xs); color:var(--v2-grey); margin-bottom:var(--sp-6); display:flex; gap:8px; flex-wrap:wrap;">
        <a href="index.html">Home</a> /
        <a href="shop.html">Shop</a> /
        <a href="shop.html?collection=${encodeURIComponent(product.collection)}">${esc(product.collection)}</a> /
        <span style="color:var(--v2-charcoal);">${esc(product.name)}</span>
      </nav>

      <div class="v2-pdp__grid">
        <!-- Thumbnail Jump Rail (Desktop) -->
        <div class="v2-pdp__rail" aria-label="Jump to view">
          ${plates.map((src, idx) => `
            <button type="button" class="v2-pdp__thumb ${idx === 0 ? "is-active" : ""}" data-jump-plate="${idx}" aria-label="View plate ${idx + 1}">
              <img src="${esc(src)}" alt="" onerror="this.src='${FALLBACK_IMG}'">
            </button>`).join("")}
        </div>

        <!-- Stacked High-Res Editorial Plates (Swipeable Carousel on Mobile) -->
        <div class="v2-pdp__plates" id="v2-pdp-plates">
          ${plates.map((src, idx) => `
            <div class="v2-pdp__plate" id="v2-plate-${idx}" data-plate-idx="${idx}">
              <img src="${esc(src)}" alt="${esc(product.name)} \u2014 view ${idx + 1}" onerror="this.src='${FALLBACK_IMG}'">
            </div>`).join("")}
        </div>

        <!-- Sticky Architectural Specification & Purchase Column -->
        <div class="v2-pdp__info">
          <span class="kicker">${esc(product.collection)} &middot; ${esc(product.category)}</span>
          <h1 class="v2-pdp__title">${esc(product.name)}</h1>

          <div class="v2-pdp__price-bar">
            <strong>${formatMoney(product.price)}</strong>
            ${product.originalPrice ? `<span class="v2-card__orig" style="font-size:var(--fs-sm);">${formatMoney(product.originalPrice)}</span>` : ""}
            ${product.discount ? `<span class="v2-tag-flag v2-tag-flag--sale">&minus;${product.discount}%</span>` : ""}
          </div>

          <p class="muted" style="margin-top:var(--sp-5); line-height:1.7;">${esc(product.description)}</p>

          <!-- Colour -->
          <div style="margin-top:var(--sp-6);">
            <div style="display:flex; justify-content:space-between; font-size:var(--fs-xs);">
              <span class="caps">Colour</span><strong>${esc(activeCol.name)}</strong>
            </div>
            <div class="v2-pdp__swatches">
              ${product.colours.map((c) => `
                <button type="button" class="v2-pdp__swatch ${c.name === activeCol.name ? "is-active" : ""}" style="background:${esc(c.hex)};" data-pdp-col="${esc(c.name)}" aria-label="${esc(c.name)}"></button>`).join("")}
            </div>
          </div>

          <!-- Size -->
          <div style="margin-top:var(--sp-6);">
            <div style="display:flex; justify-content:space-between; font-size:var(--fs-xs);">
              <span class="caps">Size</span>
              <button type="button" id="v2-open-sg" style="text-decoration:underline; color:var(--v2-olive);">Size Guide</button>
            </div>
            <div class="v2-pdp__sizes">
              ${product.sizes.map((s) => {
        const st = V2Catalogue.stockOf(product, activeCol.name, s);
        return `<button type="button" class="v2-pdp__size ${s === activeSz ? "is-active" : ""}" data-pdp-sz="${esc(s)}"${st <= 0 ? " disabled" : ""}>${esc(s)}</button>`;
      }).join("")}
            </div>
          </div>

          <p style="font-size:var(--fs-xs); margin-top:14px; color:${stock > 0 ? "var(--v2-olive)" : "var(--v2-error)"};">
            ${stock > 0 ? `In Stock &mdash; ${stock} available in ${esc(activeCol.name)} / ${esc(activeSz)}` : "Currently Out of Stock"}
          </p>

          <!-- Quantity & Actions -->
          <div style="display:grid; grid-template-columns:auto 1fr 48px; gap:10px; margin-top:var(--sp-5);">
            <div class="v2-qty" style="height:46px;">
              <button type="button" id="v2-qty-dec"${qty <= 1 ? " disabled" : ""}>&minus;</button>
              <span>${qty}</span>
              <button type="button" id="v2-qty-inc"${qty >= stock || stock <= 0 ? " disabled" : ""}>+</button>
            </div>
            <button type="button" class="v2-btn v2-btn--solid" id="v2-pdp-add"${stock <= 0 ? " disabled" : ""}>
              ${stock > 0 ? "Add to Bag" : "Sold Out"}
            </button>
            <button type="button" class="v2-btn v2-btn--outline ${wish ? "is-active" : ""}" style="padding:0;" data-v2-wish="${esc(product.id)}" aria-label="Wishlist">${V2_ICONS.heart}</button>
          </div>

          <!-- Specifications Matrix -->
          <dl class="v2-specs">
            <dt>SKU</dt><dd>${esc(product.id.toUpperCase())}</dd>
            ${Object.entries(product.specs || {}).map(([k, v]) => `<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join("")}
          </dl>

          <!-- Accordions -->
          <div class="v2-acc">
            <div class="v2-acc__item is-open">
              <button type="button" class="v2-acc__btn" aria-expanded="true"><span>Material &amp; Care</span>${V2_ICONS.chevDown}</button>
              <div class="v2-acc__panel">
                <p><strong>Composition:</strong> ${esc(product.material)}</p>
                <p style="margin-top:6px;"><strong>Care:</strong> ${esc(product.care)}</p>
              </div>
            </div>
            <div class="v2-acc__item">
              <button type="button" class="v2-acc__btn" aria-expanded="false"><span>Shipping &amp; Delivery</span>${V2_ICONS.chevDown}</button>
              <div class="v2-acc__panel">
                Complimentary standard delivery on orders above ${formatMoney(V2_CONFIG.shipping.freeThreshold)} (2\u20134 business days). Express next-day courier available at checkout.
              </div>
            </div>
            <div class="v2-acc__item">
              <button type="button" class="v2-acc__btn" aria-expanded="false"><span>Returns &amp; Exchanges</span>${V2_ICONS.chevDown}</button>
              <div class="v2-acc__panel">
                Complimentary 30-day returns and size exchanges on unworn garments with original tags. <a href="returns.html" style="text-decoration:underline;">View full policy</a>.
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="v2-mobile-pdp-bar">
        <div>
          <div style="font-size:var(--fs-xs); font-weight:500;">${esc(product.name)}</div>
          <div class="meta-sm">${formatMoney(product.price)} &middot; ${esc(activeSz)}</div>
        </div>
        <button type="button" class="v2-btn v2-btn--solid v2-btn--sm" id="v2-pdp-mob-add"${stock <= 0 ? " disabled" : ""}>${stock > 0 ? "Add to Bag" : "Sold Out"}</button>
      </div>`;
      bindEvents();
    };
    const bindEvents = () => {
      mount.querySelectorAll("[data-jump-plate]").forEach((b) => {
        b.addEventListener("click", () => {
          const idx = b.getAttribute("data-jump-plate");
          mount.querySelectorAll("[data-jump-plate]").forEach((x) => x.classList.toggle("is-active", x === b));
          document.getElementById(`v2-plate-${idx}`)?.scrollIntoView({ behavior: "smooth", block: "center" });
        });
      });
      mount.querySelectorAll(".v2-pdp__plate").forEach((pl) => {
        const img = pl.querySelector("img");
        pl.addEventListener("click", () => pl.classList.toggle("is-zoomed"));
        pl.addEventListener("mousemove", (e) => {
          if (!pl.classList.contains("is-zoomed")) return;
          const r = pl.getBoundingClientRect();
          img.style.transformOrigin = `${(e.clientX - r.left) / r.width * 100}% ${(e.clientY - r.top) / r.height * 100}%`;
        });
        pl.addEventListener("mouseleave", () => pl.classList.remove("is-zoomed"));
      });
      mount.querySelectorAll("[data-pdp-col]").forEach((b) => {
        b.addEventListener("click", () => {
          activeCol = product.colours.find((c) => c.name === b.getAttribute("data-pdp-col")) || product.colours[0];
          if (V2Catalogue.stockOf(product, activeCol.name, activeSz) <= 0) {
            activeSz = product.sizes.find((s) => V2Catalogue.stockOf(product, activeCol.name, s) > 0) || product.sizes[0];
          }
          qty = 1;
          render();
        });
      });
      mount.querySelectorAll("[data-pdp-sz]").forEach((b) => {
        b.addEventListener("click", () => {
          if (!b.disabled) {
            activeSz = b.getAttribute("data-pdp-sz");
            qty = 1;
            render();
          }
        });
      });
      document.getElementById("v2-qty-dec")?.addEventListener("click", () => {
        if (qty > 1) {
          qty--;
          render();
        }
      });
      document.getElementById("v2-qty-inc")?.addEventListener("click", () => {
        if (qty < V2Catalogue.stockOf(product, activeCol.name, activeSz)) {
          qty++;
          render();
        }
      });
      const addFn = () => V2Bag.add(product.id, activeCol.name, activeSz, qty, { open: true });
      document.getElementById("v2-pdp-add")?.addEventListener("click", addFn);
      document.getElementById("v2-pdp-mob-add")?.addEventListener("click", addFn);
      document.getElementById("v2-open-sg")?.addEventListener("click", () => {
        const m = document.getElementById("v2-sg-modal");
        if (!m) return;
        m.classList.add("is-open");
        m.setAttribute("aria-hidden", "false");
        document.body.classList.add("no-scroll");
        trapFocus(m);
      });
    };
    render();
    mountGrid(document.getElementById("v2-pdp-complete"), V2Catalogue.completeLook(product, 4));
    mountGrid(document.getElementById("v2-pdp-related"), V2Catalogue.related(product, 4));
    const recSec = document.getElementById("v2-pdp-recent-sec");
    const recItems = nextRecent.filter((id) => id !== product.id).map((id) => V2Catalogue.byId(id)).filter(Boolean).slice(0, 4);
    if (recSec && recItems.length) {
      recSec.style.display = "";
      mountGrid(document.getElementById("v2-pdp-recent"), recItems);
    }
    document.querySelectorAll("[data-v2-close-modal]").forEach((b) => {
      b.addEventListener("click", () => {
        const m = b.closest(".v2-modal");
        m.classList.remove("is-open");
        m.setAttribute("aria-hidden", "true");
        document.body.classList.remove("no-scroll");
        releaseFocus();
      });
    });
  }

  // clothing-brand-v2/js/modules/checkout-account.js
  function initV2Checkout() {
    const form = document.getElementById("v2-checkout-form");
    const sum = document.getElementById("v2-checkout-summary");
    if (!form || !sum) return;
    if (!V2Bag.count()) {
      document.getElementById("v2-checkout-shell").innerHTML = `<div class="v2-empty">
      <h1 class="heading-section">Your bag is empty</h1>
      <p class="muted" style="margin:10px 0 24px;">Add pieces to your bag before checking out.</p>
      <a href="shop.html" class="v2-btn v2-btn--solid">Explore Shop</a>
    </div>`;
      return;
    }
    let delivery = "standard";
    let payment = "cod";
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
          </div>`).join("")}
      </div>
      <div style="display:flex; gap:8px; margin-bottom:8px;">
        <input id="v2-co-promo" class="v2-input" placeholder="Promo code (KEVOR10)" value="${esc(V2Bag.promo || "")}">
        <button type="button" id="v2-co-promo-btn" class="v2-btn v2-btn--outline v2-btn--sm">Apply</button>
      </div>
      <p id="v2-co-promo-msg" class="meta-sm" style="margin-bottom:14px;"></p>
      <div style="display:flex; justify-content:space-between; margin-bottom:6px; font-size:var(--fs-sm);"><span>Subtotal</span><span>${formatMoney(t.subtotal)}</span></div>
      ${t.discount ? `<div style="display:flex; justify-content:space-between; margin-bottom:6px; font-size:var(--fs-sm); color:var(--v2-olive);"><span>Discount</span><span>&minus;${formatMoney(t.discount)}</span></div>` : ""}
      <div style="display:flex; justify-content:space-between; margin-bottom:12px; font-size:var(--fs-sm);"><span>Delivery</span><span>${t.delivery === 0 ? "Complimentary" : formatMoney(t.delivery)}</span></div>
      <div style="display:flex; justify-content:space-between; padding-top:12px; border-top:1px solid var(--v2-stone); font-weight:600;"><span>Total</span><span>${formatMoney(t.total)}</span></div>`;
      document.getElementById("v2-co-promo-btn")?.addEventListener("click", () => {
        const r = V2Bag.applyPromo(document.getElementById("v2-co-promo")?.value);
        drawSummary();
        const m = document.getElementById("v2-co-promo-msg");
        if (m) {
          m.textContent = r.msg;
          m.style.color = r.ok ? "var(--v2-olive)" : "var(--v2-error)";
        }
      });
    };
    form.querySelectorAll('input[name="delivery"]').forEach((r) => r.addEventListener("change", (e) => {
      delivery = e.target.value;
      drawSummary();
    }));
    form.querySelectorAll('input[name="payment"]').forEach((r) => r.addEventListener("change", (e) => {
      payment = e.target.value;
      document.getElementById("v2-pay-card-note").style.display = payment === "card" ? "block" : "none";
      document.getElementById("v2-pay-bank-note").style.display = payment === "bank" ? "block" : "none";
    }));
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const checks = [
        ["v2-name", (v) => v.trim().length >= 2, "Enter your full name."],
        ["v2-email", (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()), "Enter a valid email address."],
        ["v2-phone", (v) => /^[+\d\s()-]{8,18}$/.test(v.trim()), "Enter a valid phone number."],
        ["v2-addr", (v) => v.trim().length >= 5, "Enter your street address."],
        ["v2-city", (v) => v.trim().length >= 2, "Enter your city."],
        ["v2-post", (v) => /^[A-Za-z0-9\s-]{3,10}$/.test(v.trim()), "Enter a valid postal code."]
      ];
      form.querySelectorAll(".is-invalid").forEach((n) => n.classList.remove("is-invalid"));
      form.querySelectorAll(".v2-error").forEach((n) => n.textContent = "");
      let firstBad = null;
      checks.forEach(([id, fn, msg]) => {
        const inp = document.getElementById(id);
        if (inp && !fn(inp.value)) {
          inp.classList.add("is-invalid");
          const err = form.querySelector(`[data-err="${id}"]`);
          if (err) err.textContent = msg;
          if (!firstBad) firstBad = inp;
        }
      });
      if (firstBad) {
        firstBad.focus();
        toast("Please complete the highlighted checkout fields.", { type: "error" });
        return;
      }
      const order = {
        ref: makeOrderRef(),
        date: (/* @__PURE__ */ new Date()).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" }),
        customer: {
          name: document.getElementById("v2-name").value.trim(),
          email: document.getElementById("v2-email").value.trim(),
          phone: document.getElementById("v2-phone").value.trim(),
          addr: document.getElementById("v2-addr").value.trim(),
          city: document.getElementById("v2-city").value.trim(),
          post: document.getElementById("v2-post").value.trim()
        },
        delivery: delivery === "express" ? "Express Next-Day Courier" : "Standard Delivery",
        payment: payment === "cod" ? "Cash on Delivery" : payment === "card" ? "Card Payment (Demo Simulation)" : "Bank Transfer",
        items: V2Bag.items.map((x) => ({ ...x })),
        totals: V2Bag.totals(delivery),
        status: "Confirmed (Demo)"
      };
      V2Storage.set(V2_CONFIG.storageKeys.lastOrder, order);
      const hist = V2Storage.get(V2_CONFIG.storageKeys.demoOrders, []);
      hist.unshift(order);
      V2Storage.set(V2_CONFIG.storageKeys.demoOrders, hist.slice(0, 10));
      V2Bag.clear();
      window.location.href = "order-confirmation.html";
    });
    drawSummary();
  }
  function initV2Confirmation() {
    const mount = document.getElementById("v2-confirm-mount");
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
        ${o.items.map((i) => `<div style="display:flex; justify-content:space-between; padding-block:8px; font-size:var(--fs-sm);"><span>${esc(i.name)} (${esc(i.colour)} / ${esc(i.size)}) &times; ${i.qty}</span><strong>${formatMoney(i.price * i.qty)}</strong></div>`).join("")}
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
  function initV2Account(page) {
    if (page === "login") {
      document.getElementById("v2-login-form")?.addEventListener("submit", (e) => {
        e.preventDefault();
        const email = document.getElementById("v2-login-email")?.value.trim();
        if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return toast("Enter a valid email.", { type: "error" });
        const name = email.split("@")[0].replace(/[._]/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
        V2Storage.set(V2_CONFIG.storageKeys.demoUser, { name, email, memberSince: "2026" });
        toast("Signed into demonstration account.");
        setTimeout(() => window.location.href = "account.html", 350);
      });
    } else if (page === "register") {
      document.getElementById("v2-reg-form")?.addEventListener("submit", (e) => {
        e.preventDefault();
        const name = document.getElementById("v2-reg-name")?.value.trim();
        const email = document.getElementById("v2-reg-email")?.value.trim();
        if (!name || !email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return toast("Enter a valid name and email.", { type: "error" });
        V2Storage.set(V2_CONFIG.storageKeys.demoUser, { name, email, memberSince: "Today (Demo)" });
        toast("Demonstration profile created.");
        setTimeout(() => window.location.href = "account.html", 350);
      });
    } else if (page === "account") {
      const mount = document.getElementById("v2-account-mount");
      if (!mount) return;
      const user = V2Storage.get(V2_CONFIG.storageKeys.demoUser, { name: "Nadia Perera", email: "nadia.perera@example.com", memberSince: "2025" });
      const orders = [
        ...V2Storage.get(V2_CONFIG.storageKeys.demoOrders, []),
        { ref: "KV-2026-841920", date: "14 October 2026", status: "Delivered", totals: { total: 25300 }, items: [{ name: "Striped Basque-Waist Linen Midi Dress", qty: 1 }, { name: "Bloom Linen Co-Ord Set \u2014 Eucalyptus", qty: 1 }] }
      ];
      const renderTab = (tab = "profile") => {
        mount.innerHTML = `
        <div class="v2-notice" style="margin-bottom:var(--sp-8);"><strong>Demonstration Account:</strong> Static client-side showcase using isolated <code>clothing_v2_</code> storage. No passwords are stored.</div>
        <div class="v2-account-grid">
          <nav class="v2-account-tabs">
            <button type="button" class="v2-account-tab ${tab === "profile" ? "is-active" : ""}" data-at="profile">Profile</button>
            <button type="button" class="v2-account-tab ${tab === "orders" ? "is-active" : ""}" data-at="orders">Order History (${orders.length})</button>
            <a href="wishlist.html" class="v2-account-tab">Wishlist</a>
            <a href="login.html" class="v2-account-tab">Switch Account</a>
          </nav>
          <div style="background:var(--v2-white); border:1px solid var(--v2-stone); padding:var(--sp-6);">
            ${tab === "profile" ? `
              <span class="kicker">Member Profile</span>
              <h2 class="heading-section" style="margin-top:6px;">${esc(user.name)}</h2>
              <p class="muted" style="margin-top:4px;">${esc(user.email)} &middot; Member since ${esc(user.memberSince)}</p>
            ` : `
              <span class="kicker">Recorded Orders</span>
              <div style="margin-top:var(--sp-4);">
                ${orders.map((o) => `
                  <div style="display:flex; justify-content:space-between; gap:16px; padding-block:14px; border-bottom:1px solid var(--v2-stone-light); flex-wrap:wrap;">
                    <div><strong>${esc(o.ref)}</strong><div class="meta-sm">${esc(o.date)} &middot; ${esc(o.items.map((x) => x.name).join(", "))}</div></div>
                    <div style="text-align:right;"><span class="v2-tag-flag v2-tag-flag--sale">${esc(o.status)}</span><div style="margin-top:4px; font-weight:500;">${formatMoney(o.totals.total)}</div></div>
                  </div>`).join("")}
              </div>`}
          </div>
        </div>`;
        mount.querySelectorAll("[data-at]").forEach((b) => b.addEventListener("click", () => renderTab(b.getAttribute("data-at"))));
      };
      renderTab("profile");
    }
  }

  // clothing-brand-v2/js/app.js
  document.addEventListener("DOMContentLoaded", () => {
    const page = document.body.getAttribute("data-page") || "home";
    const nav = document.body.getAttribute("data-nav") || "";
    initV2Chrome(nav);
    initAccordions();
    initCardDelegation();
    if (page === "home") initHome();
    else if (page === "shop") new V2ShopController(null).init();
    else if (page === "bloom") new V2ShopController({ collection: "Bloom Collection" }).init();
    else if (page === "dresses") new V2ShopController({ categories: ["Dresses", "Co-Ord Sets"] }).init();
    else if (page === "product") initV2ProductPage();
    else if (page === "cart") V2Bag.renderCartPage();
    else if (page === "wishlist") V2Wishlist.renderPage();
    else if (page === "checkout") initV2Checkout();
    else if (page === "confirm") initV2Confirmation();
    else if (["login", "register", "account"].includes(page)) initV2Account(page);
    else if (page === "journal") initJournal();
    else if (page === "article") initArticle();
    else if (page === "contact") initContact();
    initReveals();
  });
  function initHome() {
    const all = V2Catalogue.all();
    mountGrid(document.getElementById("v2-home-featured"), all);
    mountGrid(document.getElementById("v2-home-bestsellers"), all.filter((p) => p.isBest).slice(0, 4));
    const heroImg = document.getElementById("v2-hero-parallax");
    if (heroImg && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      window.addEventListener("scroll", () => {
        const y = Math.min(window.scrollY, 900);
        heroImg.style.transform = `translateY(${y * 0.14}px)`;
      }, { passive: true });
    }
    const canvas = document.getElementById("v2-look-canvas");
    const panel = document.getElementById("v2-look-panel");
    if (canvas && panel) {
      const hotspots = V2Catalogue.hotspots();
      let activeNum = 1;
      const drawLook = () => {
        canvas.querySelectorAll(".v2-hotspot").forEach((n) => n.remove());
        panel.innerHTML = hotspots.map((h) => {
          const p = V2Catalogue.byId(h.productId);
          if (!p) return "";
          const col = p.colours[0].name;
          const sz = p.sizes.find((s) => V2Catalogue.stockOf(p, col, s) > 0) || p.sizes[0];
          return `
          <article class="v2-look-item ${h.num === activeNum ? "is-highlighted" : ""}" data-hl-num="${h.num}">
            <a href="product.html?slug=${encodeURIComponent(p.slug)}" class="v2-look-item__thumb">
              <img src="${esc(p.primaryImage)}" alt="${esc(p.name)}" onerror="this.src='${FALLBACK_IMG}'">
            </a>
            <div>
              <span class="kicker">0${h.num} &middot; ${esc(h.label)}</span>
              <a href="product.html?slug=${encodeURIComponent(p.slug)}" style="display:block; font-weight:500; margin-top:3px;">${esc(p.name)}</a>
              <p class="meta-sm" style="margin-top:2px;">${formatMoney(p.price)} &middot; ${esc(col)}</p>
            </div>
            <button type="button" class="v2-btn v2-btn--solid v2-btn--sm" data-hl-add="${esc(p.id)}" data-col="${esc(col)}" data-sz="${esc(sz)}">Add (${esc(sz)})</button>
          </article>`;
        }).join("");
        panel.querySelectorAll("[data-hl-num]").forEach((card) => {
          card.addEventListener("mouseenter", () => {
            const n = Number(card.getAttribute("data-hl-num"));
            if (n !== activeNum) {
              activeNum = n;
              drawLook();
            }
          });
        });
        panel.querySelectorAll("[data-hl-add]").forEach((b) => {
          b.addEventListener("click", () => {
            V2Bag.add(b.getAttribute("data-hl-add"), b.getAttribute("data-col"), b.getAttribute("data-sz"), 1, { open: true });
          });
        });
      };
      drawLook();
    }
    const jRow = document.getElementById("v2-home-journal");
    if (jRow) {
      jRow.innerHTML = V2Catalogue.journal().map((a) => `
      <article class="v2-journal-card v2-reveal">
        <a href="article.html?slug=${encodeURIComponent(a.slug)}" class="v2-journal-card__img">
          <img src="${esc(a.image)}" alt="${esc(a.title)}" loading="lazy">
        </a>
        <span class="kicker">${esc(a.category)} &middot; ${esc(a.readTime)}</span>
        <h3 style="font-size:1.5rem;"><a href="article.html?slug=${encodeURIComponent(a.slug)}">${esc(a.title)}</a></h3>
        <p class="muted">${esc(a.excerpt)}</p>
      </article>`).join("");
    }
  }
  function initJournal() {
    const m = document.getElementById("v2-journal-list");
    if (!m) return;
    m.innerHTML = V2Catalogue.journal().map((a) => `
    <article class="v2-journal-card">
      <a href="article.html?slug=${encodeURIComponent(a.slug)}" class="v2-journal-card__img">
        <img src="${esc(a.image)}" alt="${esc(a.title)}" loading="lazy">
      </a>
      <span class="kicker">${esc(a.category)} &middot; ${esc(a.date)}</span>
      <h2 style="font-size:1.7rem;"><a href="article.html?slug=${encodeURIComponent(a.slug)}">${esc(a.title)}</a></h2>
      <p class="muted">${esc(a.excerpt)}</p>
    </article>`).join("");
  }
  function initArticle() {
    const m = document.getElementById("v2-article-mount");
    if (!m) return;
    const a = V2Catalogue.article(getParam("slug"));
    document.title = `${a.title} \u2014 K\xC9VOR Journal`;
    m.innerHTML = `
    <article>
      <header style="max-width:760px; margin:0 auto var(--sp-10); text-align:center;">
        <span class="kicker">${esc(a.category)} &middot; ${esc(a.readTime)}</span>
        <h1 class="heading-editorial" style="margin-top:12px;">${esc(a.title)}</h1>
        <p class="meta-sm" style="margin-top:12px;">By ${esc(a.author)} &middot; ${esc(a.date)}</p>
      </header>
      <div style="max-width:980px; margin:0 auto var(--sp-12); aspect-ratio:16/10; overflow:hidden; background:var(--v2-img-bg);">
        <img src="${esc(a.image)}" alt="${esc(a.title)}" style="width:100%; height:100%; object-fit:cover;">
      </div>
      <div class="v2-prose">
        <p style="font-size:1.125rem; color:var(--v2-charcoal);">${esc(a.excerpt)}</p>
        ${a.paragraphs.map((p) => `<p>${esc(p)}</p>`).join("")}
        <div style="margin-top:var(--sp-10); padding-top:var(--sp-6); border-top:1px solid var(--v2-stone); display:flex; justify-content:space-between; flex-wrap:wrap; gap:14px;">
          <a href="journal.html" class="v2-btn v2-btn--outline v2-btn--sm">&larr; Back to Journal</a>
          <a href="shop.html" class="v2-btn v2-btn--solid v2-btn--sm">Shop the Edit</a>
        </div>
      </div>
    </article>`;
  }
  function initContact() {
    document.getElementById("v2-contact-form")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const n = document.getElementById("v2-c-name")?.value.trim();
      const em = document.getElementById("v2-c-email")?.value.trim();
      const msg = document.getElementById("v2-c-msg")?.value.trim();
      if (!n || !em || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em) || !msg) return toast("Complete all required fields.", { type: "error" });
      e.target.reset();
      toast("Thank you. Our atelier team will reply within 24 hours.");
    });
  }
})();
