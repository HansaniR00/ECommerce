(() => {
  // js/config.js
  var CONFIG = {
    brand: {
      name: "K\xC9VOR",
      wordmark: "K\xC9VOR",
      tagline: "Designed for the Everyday. Made to Stand Out.",
      email: "concierge@kevor.example",
      phone: "+94 11 234 5678",
      address: "42 Horton Place, Colombo 07, Sri Lanka",
      hours: "Monday \u2013 Saturday, 10:00 AM \u2013 7:00 PM",
      instagram: "@kevorstudio",
      copyrightYear: (/* @__PURE__ */ new Date()).getFullYear(),
      logoMark: "assets/icons/kevor-mark.png",
      logoWordmark: "assets/icons/kevor-wordmark.png",
      logoFull: "assets/icons/kevor-logo-full.png"
    },
    currency: {
      code: "LKR",
      symbol: "Rs.",
      locale: "en-LK",
      decimals: 0
    },
    shipping: {
      freeThreshold: 1e4,
      standardFee: 650,
      expressFee: 1450,
      standardDays: "2\u20134 business days",
      expressDays: "Next business day (Colombo & suburbs)"
    },
    promoCodes: {
      KEVOR10: { type: "percent", value: 10, label: "10% off your order" },
      WELCOME15: { type: "percent", value: 15, label: "15% welcome privilege" },
      ESSENTIALS: { type: "fixed", value: 1500, label: "Rs. 1,500 off orders above Rs. 12,000", minSubtotal: 12e3 }
    },
    announcements: [
      { text: "Complimentary delivery on orders above Rs. 10,000", link: "shop.html", cta: "Shop now" },
      { text: "Discover the K\xC9VOR Women\u2019s Autumn / Everyday 26 Collection", link: "collections.html", cta: "Explore" }
    ],
    storageKeys: {
      cart: "kevor_cart_v1",
      wishlist: "kevor_wishlist_v1",
      recentSearches: "kevor_recent_searches_v1",
      recentlyViewed: "kevor_recently_viewed_v1",
      announcementDismissed: "kevor_announcement_dismissed_v1",
      demoUser: "kevor_demo_user_v1",
      demoOrders: "kevor_demo_orders_v1",
      demoAddresses: "kevor_demo_addresses_v1",
      lastOrder: "kevor_last_order_v1"
    },
    api: {
      useRemoteApi: false,
      baseUrl: "/api/v1"
    }
  };

  // js/services/storage-service.js
  var StorageService = {
    get(key, fallback = null) {
      try {
        const raw = window.localStorage.getItem(key);
        if (raw === null) return fallback;
        return JSON.parse(raw);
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

  // js/components/icons.js
  var ICONS = {
    brandMark: `<svg class="nav-brand__mark" viewBox="0 0 28 28" fill="none" aria-hidden="true">
    <g stroke="currentColor" stroke-width="1.8" stroke-linecap="round">
      <line x1="14" y1="3" x2="14" y2="9"/>
      <line x1="14" y1="19" x2="14" y2="25"/>
      <line x1="3" y1="14" x2="9" y2="14"/>
      <line x1="19" y1="14" x2="25" y2="14"/>
      <line x1="6.2" y1="6.2" x2="10.4" y2="10.4"/>
      <line x1="17.6" y1="17.6" x2="21.8" y2="21.8"/>
      <line x1="21.8" y1="6.2" x2="17.6" y2="10.4"/>
      <line x1="10.4" y1="17.6" x2="6.2" y2="21.8"/>
    </g>
    <circle cx="14" cy="14" r="2.2" fill="currentColor"/>
  </svg>`,
    menu: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><line x1="3" y1="7" x2="21" y2="7"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="17" x2="21" y2="17"/></svg>`,
    search: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><line x1="20" y1="20" x2="16.65" y2="16.65"/></svg>`,
    heart: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>`,
    bag: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>`,
    user: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>`,
    close: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>`,
    chevronDown: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="6 9 12 15 18 9"/></svg>`,
    chevronRight: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="9 18 15 12 9 6"/></svg>`,
    chevronLeft: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="15 18 9 12 15 6"/></svg>`,
    arrowRight: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>`,
    trash: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>`,
    check: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>`,
    expand: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="15 3 21 3 21 9"/><polyline points="9 21 3 21 3 15"/><line x1="21" y1="3" x2="14" y2="10"/><line x1="3" y1="21" x2="10" y2="14"/></svg>`,
    sliders: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><line x1="4" y1="6" x2="20" y2="6"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="18" x2="20" y2="18"/><circle cx="9" cy="6" r="2" fill="currentColor"/><circle cx="15" cy="12" r="2" fill="currentColor"/><circle cx="10" cy="18" r="2" fill="currentColor"/></svg>`
  };

  // js/data/products.js
  var IMG = {
    camelCoat: "assets/images/products/camel-belted-coat.jpg",
    espressoSweat: "assets/images/products/espresso-sweatshirt.jpg",
    pleatedSandSkirt: "assets/images/products/pleated-sand-skirt.jpg",
    noirAlineSkirt: "assets/images/products/noir-aline-skirt.jpg",
    blushTrousers: "assets/images/products/blush-tailored-trousers.jpg",
    tailoredBlazer: "assets/images/products/tailored-wool-blazer.jpg",
    ivorySummerDress: "assets/images/products/ivory-summer-dress.jpg",
    ivoryTurtleneck: "assets/images/products/ivory-turtleneck-set.jpg",
    chambrayDress: "assets/images/products/chambray-midi-dress.jpg",
    sheerNoirBlouse: "assets/images/products/sheer-noir-blouse.jpg",
    softKnitRail: "assets/images/products/soft-knitwear-rail.jpg",
    stripedBlouse: "assets/images/products/striped-poplin-blouse.jpg",
    ecruLinenDress: "assets/images/products/ecru-linen-dress.jpg",
    oatmealCardigan: "assets/images/products/oatmeal-ribbed-cardigan.jpg",
    creamKnit: "assets/images/products/cream-knit-poncho.jpg",
    ivorySweat: "assets/images/products/ivory-crew-sweatshirt.jpg",
    heatherTee: "assets/images/products/heather-organic-tee.jpg",
    whiteHangerTee: "assets/images/products/white-hanger-tee.jpg",
    sageRack: "assets/images/products/sage-tees-rack.jpg",
    indigoShirt: "assets/images/products/indigo-chambray-shirt.jpg",
    terracottaBomber: "assets/images/products/terracotta-bomber.jpg",
    blackLeather: "assets/images/products/black-leather-jacket.jpg",
    earthShirts: "assets/images/products/earth-tone-shirts.jpg",
    poplinShirts: "assets/images/products/poplin-folded-shirts.jpg",
    rawIndigoDenim: "assets/images/products/raw-indigo-denim.jpg",
    selvedgeStack: "assets/images/products/selvedge-denim-stack.jpg",
    neutralLinen: "assets/images/products/neutral-linen-collection.jpg",
    sandKnitRail: "assets/images/products/sand-knitwear-rail.jpg",
    charcoalSet: "assets/images/products/charcoal-minimal-set.jpg",
    merinoBeanie: "assets/images/products/merino-rib-beanie.jpg",
    whiteSneakers: "assets/images/products/white-court-sneakers.jpg"
  };
  function buildVariants(colours, sizes, stockOverrides = {}) {
    const variants = [];
    colours.forEach((c, cIdx) => {
      sizes.forEach((sz, sIdx) => {
        const key = `${c.name}:${sz}`;
        const baseStock = key in stockOverrides ? stockOverrides[key] : (cIdx * 5 + sIdx * 3 + 7) % 12 + 2;
        variants.push({
          colour: c.name,
          size: sz,
          stock: baseStock
        });
      });
    });
    return variants;
  }
  var RAW_PRODUCTS = [
    {
      id: "kv-001",
      slug: "espresso-heavyweight-french-terry-sweatshirt",
      name: "Espresso French Terry Sweatshirt",
      description: "Architectural crewneck sweatshirt crafted from unbrushed 420gsm loopback organic cotton terry in roasted espresso with clean tonal rib trims.",
      silhouette: "Relaxed",
      category: "Knitwear & Sweatshirts",
      collection: "Essentials",
      price: 10500,
      originalPrice: 13200,
      discountPercentage: 20,
      colours: [
        { name: "Espresso", hex: "#3E312B", image: IMG.espressoSweat },
        { name: "Ivory Chalk", hex: "#F1EFEA", image: IMG.ivorySweat },
        { name: "Oatmeal", hex: "#D3C9BC", image: IMG.oatmealCardigan }
      ],
      sizes: ["XS", "S", "M", "L", "XL"],
      primaryImage: IMG.espressoSweat,
      secondaryImage: IMG.ivorySweat,
      gallery: [IMG.espressoSweat, IMG.ivorySweat, IMG.sandKnitRail],
      rating: 4.9,
      reviewCount: 222,
      isNewArrival: true,
      isBestSeller: true,
      material: "100% Heavyweight Organic Cotton French Terry (420gsm)",
      care: "Machine wash cold inside out. Dry flat away from direct sunlight.",
      fitNote: `Model is 176cm / 5'9" wearing size S for an effortless relaxed drape.`,
      keywords: ["sweatshirt", "crewneck", "brown", "espresso", "lounge", "womens"]
    },
    {
      id: "kv-002",
      slug: "camel-belted-double-face-wool-coat",
      name: "Camel Belted Wool-Blend Coat",
      description: "Hand-finished double-faced wool-blend overcoat tailored with sculptural lapels, concealed horn buttons, and a detachable tonal waist belt.",
      silhouette: "Tailored",
      category: "Outerwear & Blazers",
      collection: "Seasonal",
      price: 34500,
      originalPrice: 42e3,
      discountPercentage: 18,
      colours: [
        { name: "Warm Camel", hex: "#B38559", image: IMG.camelCoat },
        { name: "Stone Sand", hex: "#D6C8B8", image: IMG.sandKnitRail }
      ],
      sizes: ["XS", "S", "M", "L"],
      primaryImage: IMG.camelCoat,
      secondaryImage: IMG.sandKnitRail,
      gallery: [IMG.camelCoat, IMG.sandKnitRail, IMG.neutralLinen],
      rating: 4.9,
      reviewCount: 164,
      isNewArrival: true,
      isBestSeller: true,
      material: "75% Responsible Wool Standard (RWS) Wool, 25% Recycled Polyamide",
      care: "Specialist dry clean only. Steam lightly between wears.",
      fitNote: `Model is 178cm / 5'10" wearing size S. Designed to layer smoothly over knitwear.`,
      keywords: ["coat", "camel", "wool", "outerwear", "tailored", "trench"]
    },
    {
      id: "kv-003",
      slug: "pleated-sandstone-atelier-midi-skirt",
      name: "Pleated Sandstone Atelier Midi Skirt",
      description: "Fine knife-pleated midi skirt cut from fluid matte crepe in warm travertine sand, designed with a clean concealed side zip and softly structured waistband.",
      silhouette: "Fluid",
      category: "Trousers & Skirts",
      collection: "Atelier",
      price: 12900,
      originalPrice: null,
      discountPercentage: 0,
      colours: [
        { name: "Warm Sandstone", hex: "#C6B199", image: IMG.pleatedSandSkirt },
        { name: "Noir Black", hex: "#1B1B1B", image: IMG.noirAlineSkirt }
      ],
      sizes: ["XS", "S", "M", "L"],
      primaryImage: IMG.pleatedSandSkirt,
      secondaryImage: IMG.ivoryTurtleneck,
      gallery: [IMG.pleatedSandSkirt, IMG.ivoryTurtleneck, IMG.noirAlineSkirt],
      rating: 4.9,
      reviewCount: 148,
      isNewArrival: true,
      isBestSeller: true,
      material: "68% EcoVero Viscose, 32% Recycled Matte Crepe",
      care: "Hand wash cold or delicate dry clean. Hang to dry to maintain pleat memory.",
      fitNote: `Model is 175cm / 5'9" wearing size S. High-waisted below-knee sweep.`,
      keywords: ["skirt", "pleated", "midi", "sand", "beige", "atelier"]
    },
    {
      id: "kv-004",
      slug: "sculpted-noir-viscose-aline-skirt",
      name: "Sculpted Noir Viscose A-Line Skirt",
      description: "Minimalist structured A-line skirt crafted in compact matte black viscose twill with crisp tailored volume and invisible back zip.",
      silhouette: "Tailored",
      category: "Trousers & Skirts",
      collection: "Atelier",
      price: 11400,
      originalPrice: 13800,
      discountPercentage: 17,
      colours: [
        { name: "Obsidian Noir", hex: "#171717", image: IMG.noirAlineSkirt },
        { name: "Warm Sandstone", hex: "#C6B199", image: IMG.pleatedSandSkirt }
      ],
      sizes: ["XS", "S", "M", "L"],
      primaryImage: IMG.noirAlineSkirt,
      secondaryImage: IMG.pleatedSandSkirt,
      gallery: [IMG.noirAlineSkirt, IMG.pleatedSandSkirt],
      rating: 4.8,
      reviewCount: 132,
      isNewArrival: false,
      isBestSeller: true,
      material: "74% EcoVero Viscose, 22% Polyamide, 4% Elastane",
      care: "Dry clean or cold delicate cycle.",
      fitNote: "High-rise fitted waist flaring cleanly into an architectural A-line.",
      keywords: ["skirt", "black", "noir", "a-line", "workwear", "tailored"]
    },
    {
      id: "kv-005",
      slug: "blush-taupe-tailored-tapered-trousers",
      name: "Rose-Taupe Tailored Linen Trousers",
      description: "Softly tailored high-waisted tapered trousers in muted rose-taupe linen-cotton with utility patch pockets and refined cuffed hems.",
      silhouette: "Tailored",
      category: "Trousers & Skirts",
      collection: "Essentials",
      price: 11800,
      originalPrice: null,
      discountPercentage: 0,
      colours: [
        { name: "Rose Taupe", hex: "#C5A59D", image: IMG.blushTrousers },
        { name: "Warm Stone", hex: "#D4C8B8", image: IMG.neutralLinen }
      ],
      sizes: ["XS", "S", "M", "L", "XL"],
      primaryImage: IMG.blushTrousers,
      secondaryImage: IMG.neutralLinen,
      gallery: [IMG.blushTrousers, IMG.neutralLinen],
      rating: 4.8,
      reviewCount: 115,
      isNewArrival: true,
      isBestSeller: true,
      material: "58% European Flax Linen, 42% Organic Cotton",
      care: "Machine wash cold at 30\xB0C. Warm iron on reverse.",
      fitNote: "Model is 177cm wearing size S. Clean ankle-length silhouette.",
      keywords: ["trousers", "pants", "blush", "taupe", "linen", "tailored"]
    },
    {
      id: "kv-006",
      slug: "minimal-italian-leather-court-sneakers",
      name: "Minimal Leather Court Sneakers",
      description: "Low-profile tonal court sneakers handcrafted from supple matte full-grain calfskin with a stitched rubber cupsole and vegetable-tanned leather footbed.",
      silhouette: "Tailored",
      category: "Sneakers",
      collection: "Essentials",
      price: 19800,
      originalPrice: null,
      discountPercentage: 0,
      colours: [
        { name: "Optic White", hex: "#F7F7F5", image: IMG.whiteSneakers },
        { name: "Chalk & Slate", hex: "#D9D8D3", image: IMG.charcoalSet }
      ],
      sizes: ["36", "37", "38", "39", "40"],
      primaryImage: IMG.whiteSneakers,
      secondaryImage: IMG.charcoalSet,
      gallery: [IMG.whiteSneakers, IMG.charcoalSet],
      rating: 4.9,
      reviewCount: 165,
      isNewArrival: true,
      isBestSeller: true,
      material: "100% Full-Grain Italian Calfskin Upper, Natural Rubber Sole",
      care: "Wipe clean with a damp cloth and condition leather periodically.",
      fitNote: "True to EU women\u2019s sizing. If between sizes, size down.",
      keywords: ["sneakers", "shoes", "white", "leather", "minimal", "footwear"]
    },
    {
      id: "kv-007",
      slug: "oversized-charcoal-heritage-wool-blazer",
      name: "Oversized Charcoal Wool Blazer",
      description: "Structured single-breasted blazer with softly squared shoulders, fine heritage check depth, and fluid cupro lining for day-to-evening dressing.",
      silhouette: "Oversized",
      category: "Outerwear & Blazers",
      collection: "Atelier",
      price: 24900,
      originalPrice: null,
      discountPercentage: 0,
      colours: [
        { name: "Deep Charcoal", hex: "#22282B", image: IMG.tailoredBlazer },
        { name: "Warm Camel", hex: "#B38559", image: IMG.camelCoat }
      ],
      sizes: ["XS", "S", "M", "L"],
      primaryImage: IMG.tailoredBlazer,
      secondaryImage: IMG.camelCoat,
      gallery: [IMG.tailoredBlazer, IMG.camelCoat, IMG.poplinShirts],
      rating: 4.9,
      reviewCount: 92,
      isNewArrival: true,
      isBestSeller: false,
      material: "80% Responsible Virgin Wool, 20% Recycled Polyamide; Cupro Lining",
      care: "Dry clean only. Hang on a structured wooden hanger.",
      fitNote: "Model is 175cm wearing size S. Intentionally relaxed architectural cut.",
      keywords: ["blazer", "jacket", "wool", "tailoring", "oversized", "coat"]
    },
    {
      id: "kv-008",
      slug: "ecru-draped-european-linen-midi-dress",
      name: "Ecru Draped Linen Midi Dress",
      description: "Fluid sleeveless midi dress tailored from pre-washed Belgian flax linen with subtle side-seam pockets and an understated A-line sweep.",
      silhouette: "Fluid",
      category: "Dresses",
      collection: "Seasonal",
      price: 15600,
      originalPrice: null,
      discountPercentage: 0,
      colours: [
        { name: "Unbleached Ecru", hex: "#E8E2D5", image: IMG.ecruLinenDress },
        { name: "Warm Sand", hex: "#C8B9A6", image: IMG.neutralLinen }
      ],
      sizes: ["XS", "S", "M", "L"],
      primaryImage: IMG.ecruLinenDress,
      secondaryImage: IMG.neutralLinen,
      gallery: [IMG.ecruLinenDress, IMG.neutralLinen, IMG.sandKnitRail],
      rating: 4.9,
      reviewCount: 138,
      isNewArrival: true,
      isBestSeller: true,
      material: "100% Certified European Flax Linen (185gsm)",
      care: "Cold gentle machine wash. Line dry in shade; steam lightly.",
      fitNote: "Relaxed effortless drape. True to size.",
      keywords: ["dress", "linen", "ecru", "midi", "summer", "fluid"]
    },
    {
      id: "kv-009",
      slug: "ivory-fine-rib-merino-turtleneck",
      name: "Ivory Fine-Rib Merino Turtleneck",
      description: "Second-skin lightweight turtleneck finely spun from breathable extrafine merino wool\u2014crafted to tuck effortlessly into pleated skirts and high-rise denim.",
      silhouette: "Tailored",
      category: "Knitwear & Sweatshirts",
      collection: "Atelier",
      price: 11200,
      originalPrice: 13500,
      discountPercentage: 17,
      colours: [
        { name: "Ivory Cream", hex: "#F3F0E9", image: IMG.ivoryTurtleneck },
        { name: "Espresso", hex: "#3E312B", image: IMG.espressoSweat }
      ],
      sizes: ["XS", "S", "M", "L"],
      primaryImage: IMG.ivoryTurtleneck,
      secondaryImage: IMG.softKnitRail,
      gallery: [IMG.ivoryTurtleneck, IMG.softKnitRail, IMG.pleatedSandSkirt],
      rating: 4.9,
      reviewCount: 109,
      isNewArrival: true,
      isBestSeller: true,
      material: "100% Extrafine RWS Merino Wool",
      care: "Hand wash cold with wool detergent and dry flat.",
      fitNote: "Model is 176cm wearing size S. Slim sculpted silhouette.",
      keywords: ["turtleneck", "knit", "ivory", "merino", "top", "layering"]
    },
    {
      id: "kv-010",
      slug: "sheer-noir-silk-organza-evening-blouse",
      name: "Noir Silk-Organza Evening Blouse",
      description: "Whisper-light translucent silk-blend blouse featuring clean minimal French seams and softly elongated cuffs for understated evening poise.",
      silhouette: "Fluid",
      category: "Blouses & Shirts",
      collection: "Evening & Lounge",
      price: 14200,
      originalPrice: null,
      discountPercentage: 0,
      colours: [
        { name: "Noir Black", hex: "#161616", image: IMG.sheerNoirBlouse },
        { name: "Ivory Silk", hex: "#F4F1EA", image: IMG.ivoryTurtleneck }
      ],
      sizes: ["XS", "S", "M", "L"],
      primaryImage: IMG.sheerNoirBlouse,
      secondaryImage: IMG.noirAlineSkirt,
      gallery: [IMG.sheerNoirBlouse, IMG.noirAlineSkirt],
      rating: 4.8,
      reviewCount: 74,
      isNewArrival: true,
      isBestSeller: false,
      material: "72% Mulberry Silk, 28% Recycled Viscose Organza",
      care: "Dry clean or gentle cold hand wash.",
      fitNote: "Model is 177cm wearing size S. Fluid translucent layer.",
      keywords: ["blouse", "silk", "evening", "black", "sheer", "top"]
    },
    {
      id: "kv-011",
      slug: "chambray-button-front-flare-midi-dress",
      name: "Washed Chambray Button-Front Dress",
      description: "Soft enzyme-washed organic cotton chambray day dress cut with a crisp shirt collar, pearlized snaps, and gently flared waist seam.",
      silhouette: "Tailored",
      category: "Dresses",
      collection: "Essentials",
      price: 12400,
      originalPrice: 14800,
      discountPercentage: 16,
      colours: [
        { name: "Washed Indigo", hex: "#687C94", image: IMG.chambrayDress },
        { name: "Unbleached Ecru", hex: "#E8E2D5", image: IMG.ecruLinenDress }
      ],
      sizes: ["XS", "S", "M", "L"],
      primaryImage: IMG.chambrayDress,
      secondaryImage: IMG.indigoShirt,
      gallery: [IMG.chambrayDress, IMG.indigoShirt],
      rating: 4.7,
      reviewCount: 88,
      isNewArrival: false,
      isBestSeller: true,
      material: "100% Organic Cotton Chambray (7.5oz)",
      care: "Machine wash cold with similar colours. Line dry.",
      fitNote: "Fitted through bodice with gentle A-line skirt.",
      keywords: ["dress", "denim", "chambray", "blue", "day dress"]
    },
    {
      id: "kv-012",
      slug: "ivory-cotton-poplin-summer-mini-dress",
      name: "Ivory Poplin Resort Mini Dress",
      description: "Crisp organic cotton poplin resort dress featuring an elasticated off-shoulder neckline, defined smocked waist, and airy layered hem.",
      silhouette: "Fluid",
      category: "Dresses",
      collection: "Seasonal",
      price: 11900,
      originalPrice: null,
      discountPercentage: 0,
      colours: [
        { name: "Chalk Ivory", hex: "#FAF8F4", image: IMG.ivorySummerDress },
        { name: "Warm Sand", hex: "#D4C8B8", image: IMG.ecruLinenDress }
      ],
      sizes: ["XS", "S", "M", "L"],
      primaryImage: IMG.ivorySummerDress,
      secondaryImage: IMG.ecruLinenDress,
      gallery: [IMG.ivorySummerDress, IMG.ecruLinenDress],
      rating: 4.8,
      reviewCount: 96,
      isNewArrival: true,
      isBestSeller: false,
      material: "100% Organic Cotton Poplin",
      care: "Machine wash cold on gentle cycle. Steam lightly.",
      fitNote: "Model is 173cm wearing size XS. Elasticated waist for flexible fit.",
      keywords: ["dress", "white", "ivory", "summer", "resort", "mini"]
    },
    {
      id: "kv-013",
      slug: "pinstripe-organic-poplin-atelier-blouse",
      name: "Pinstripe Poplin Atelier Shirt",
      description: "Relaxed boyfriend-cut button-down shirt tailored in crisp navy-and-chalk yarn-dyed organic cotton poplin with mother-of-pearl buttons.",
      silhouette: "Relaxed",
      category: "Blouses & Shirts",
      collection: "Atelier",
      price: 9800,
      originalPrice: null,
      discountPercentage: 0,
      colours: [
        { name: "Ink Pinstripe", hex: "#2F3945", image: IMG.stripedBlouse },
        { name: "Midnight Navy", hex: "#232B3A", image: IMG.poplinShirts },
        { name: "Faded Indigo", hex: "#4B5E71", image: IMG.indigoShirt }
      ],
      sizes: ["XS", "S", "M", "L", "XL"],
      primaryImage: IMG.stripedBlouse,
      secondaryImage: IMG.poplinShirts,
      gallery: [IMG.stripedBlouse, IMG.poplinShirts, IMG.noirAlineSkirt],
      rating: 4.8,
      reviewCount: 112,
      isNewArrival: false,
      isBestSeller: true,
      material: "100% Long-Staple Organic Cotton Poplin",
      care: "Machine wash cold at 30\xB0C. Warm iron while slightly damp.",
      fitNote: "Relaxed menswear-inspired proportion tailored for women.",
      keywords: ["shirt", "blouse", "stripe", "poplin", "workwear"]
    },
    {
      id: "kv-014",
      slug: "oatmeal-chunky-ribbed-merino-cardigan",
      name: "Oatmeal Ribbed Merino Cardigan",
      description: "Tactile fisherman-ribbed knitwear spun from extrafine Australian merino wool in soft marled oatmeal, engineered for warmth without bulk.",
      silhouette: "Oversized",
      category: "Knitwear & Sweatshirts",
      collection: "Seasonal",
      price: 17400,
      originalPrice: 21e3,
      discountPercentage: 17,
      colours: [
        { name: "Marled Oatmeal", hex: "#D8CFC2", image: IMG.oatmealCardigan },
        { name: "Cream Ivory", hex: "#EFECE4", image: IMG.creamKnit }
      ],
      sizes: ["XS", "S", "M", "L"],
      primaryImage: IMG.oatmealCardigan,
      secondaryImage: IMG.creamKnit,
      gallery: [IMG.oatmealCardigan, IMG.creamKnit, IMG.sandKnitRail],
      rating: 4.9,
      reviewCount: 121,
      isNewArrival: false,
      isBestSeller: true,
      material: "100% Extrafine Merino Wool (RWS Certified)",
      care: "Hand wash cold with wool detergent. Dry flat on a towel.",
      fitNote: "Relaxed cocooning fit with generous sleeves.",
      keywords: ["cardigan", "knitwear", "merino", "wool", "oatmeal", "sweater"]
    },
    {
      id: "kv-015",
      slug: "heather-mist-organic-classic-tee",
      name: "Heather Mist Organic Classic Tee",
      description: "An everyday wardrobe anchor knitted in airy slub organic cotton with subtle heathered depth, refined crew neckline, and single-needle hems.",
      silhouette: "Relaxed",
      category: "Tops & Tees",
      collection: "Essentials",
      price: 4600,
      originalPrice: null,
      discountPercentage: 0,
      colours: [
        { name: "Heather Mist", hex: "#AEBAC2", image: IMG.heatherTee },
        { name: "Chalk White", hex: "#F4F3EF", image: IMG.whiteHangerTee },
        { name: "Sage Grey", hex: "#7D8B84", image: IMG.sageRack }
      ],
      sizes: ["XS", "S", "M", "L", "XL"],
      primaryImage: IMG.heatherTee,
      secondaryImage: IMG.sageRack,
      gallery: [IMG.heatherTee, IMG.sageRack, IMG.whiteHangerTee],
      rating: 4.8,
      reviewCount: 156,
      isNewArrival: false,
      isBestSeller: true,
      material: "100% Combed Organic Cotton (210gsm)",
      care: "Machine wash cold with similar colours. Line dry in shade.",
      fitNote: "Clean relaxed fit designed for easy French-tucking.",
      keywords: ["tee", "t-shirt", "top", "organic", "cotton", "heather"]
    },
    {
      id: "kv-016",
      slug: "merino-ribbed-watch-beanie",
      name: "Merino Ribbed Watch Beanie",
      description: "Fine double-knit beanie spun from soft itch-free merino wool with a clean fold-over cuff and subtle tonal finish.",
      silhouette: "Relaxed",
      category: "Accessories",
      collection: "Essentials",
      price: 3900,
      originalPrice: null,
      discountPercentage: 0,
      colours: [
        { name: "Obsidian", hex: "#1E1E1D", image: IMG.merinoBeanie },
        { name: "Muted Blush", hex: "#C7A9A2", image: IMG.merinoBeanie },
        { name: "Forest Moss", hex: "#37473D", image: IMG.merinoBeanie }
      ],
      sizes: ["One Size"],
      primaryImage: IMG.merinoBeanie,
      secondaryImage: IMG.whiteSneakers,
      gallery: [IMG.merinoBeanie, IMG.whiteSneakers],
      rating: 4.8,
      reviewCount: 142,
      isNewArrival: false,
      isBestSeller: true,
      material: "100% Extrafine Merino Wool",
      care: "Hand wash cold and dry flat.",
      fitNote: "Stretch ribbed knit fits comfortably.",
      keywords: ["beanie", "hat", "merino", "accessories", "wool"]
    },
    {
      id: "kv-017",
      slug: "gallery-pure-white-supima-tee",
      name: "Gallery Pure White Supima Tee",
      description: "Opaque 220gsm Supima cotton t-shirt with clean mitred neckline, tailored for effortless solo wear or layering beneath wool blazers.",
      silhouette: "Tailored",
      category: "Tops & Tees",
      collection: "Essentials",
      price: 4900,
      originalPrice: 6100,
      discountPercentage: 20,
      colours: [
        { name: "Pure White", hex: "#FFFFFF", image: IMG.whiteHangerTee },
        { name: "Heather Mist", hex: "#B4BCC2", image: IMG.heatherTee },
        { name: "Muted Sage", hex: "#6E7F72", image: IMG.sageRack }
      ],
      sizes: ["XS", "S", "M", "L", "XL"],
      primaryImage: IMG.whiteHangerTee,
      secondaryImage: IMG.heatherTee,
      gallery: [IMG.whiteHangerTee, IMG.heatherTee, IMG.sageRack],
      rating: 4.8,
      reviewCount: 194,
      isNewArrival: false,
      isBestSeller: true,
      material: "100% Extra-Long Staple Supima Cotton",
      care: "Machine wash cold. Reshape and line dry.",
      fitNote: "Clean classic women\u2019s silhouette.",
      keywords: ["white", "t-shirt", "tee", "top", "supima", "essential"]
    },
    {
      id: "kv-018",
      slug: "ivory-loopback-lounge-sweatshirt",
      name: "Ivory Loopback Lounge Sweatshirt",
      description: "Clean-lined crewneck sweatshirt in pure unbleached chalk ivory, finished with flatlock seam detailing and a gently cropped boxy hem.",
      silhouette: "Relaxed",
      category: "Knitwear & Sweatshirts",
      collection: "Evening & Lounge",
      price: 9400,
      originalPrice: null,
      discountPercentage: 0,
      colours: [
        { name: "Ivory Chalk", hex: "#F3F2EE", image: IMG.ivorySweat },
        { name: "Espresso", hex: "#3E312B", image: IMG.espressoSweat }
      ],
      sizes: ["XS", "S", "M", "L"],
      primaryImage: IMG.ivorySweat,
      secondaryImage: IMG.espressoSweat,
      gallery: [IMG.ivorySweat, IMG.espressoSweat],
      rating: 4.7,
      reviewCount: 89,
      isNewArrival: false,
      isBestSeller: false,
      material: "100% Organic Loopback Cotton (380gsm)",
      care: "Machine wash cold at 30\xB0C. Dry flat.",
      fitNote: "Slightly boxy relaxed silhouette.",
      keywords: ["sweatshirt", "white", "ivory", "crewneck", "loungewear"]
    },
    {
      id: "kv-019",
      slug: "cream-handknit-draped-cape-sweater",
      name: "Cream Textured Draped Knit",
      description: "Airy open-stitch cotton-linen knit cape sweater in warm natural cream, offering effortless coastal-to-city layering over silk camisoles.",
      silhouette: "Fluid",
      category: "Knitwear & Sweatshirts",
      collection: "Seasonal",
      price: 13200,
      originalPrice: null,
      discountPercentage: 0,
      colours: [
        { name: "Natural Cream", hex: "#EAE3D4", image: IMG.creamKnit },
        { name: "Marled Oatmeal", hex: "#D4CBBF", image: IMG.oatmealCardigan }
      ],
      sizes: ["XS", "S", "M", "L"],
      primaryImage: IMG.creamKnit,
      secondaryImage: IMG.oatmealCardigan,
      gallery: [IMG.creamKnit, IMG.oatmealCardigan],
      rating: 4.8,
      reviewCount: 68,
      isNewArrival: true,
      isBestSeller: false,
      material: "65% Organic Cotton, 35% Natural Linen",
      care: "Hand wash cold. Reshape and dry flat.",
      fitNote: "Fluid draped silhouette designed for easy layering.",
      keywords: ["knit", "cream", "sweater", "poncho", "cape"]
    },
    {
      id: "kv-020",
      slug: "architectural-black-lambskin-moto-jacket",
      name: "Architectural Black Leather Jacket",
      description: "Supple matte-finished vegetable-tanned lambskin jacket stripped back to clean seams, brushed silver hardware, and satin cupro lining.",
      silhouette: "Tailored",
      category: "Outerwear & Blazers",
      collection: "Atelier",
      price: 38500,
      originalPrice: null,
      discountPercentage: 0,
      colours: [
        { name: "Matte Noir", hex: "#161616", image: IMG.blackLeather },
        { name: "Clay Terracotta", hex: "#A56F57", image: IMG.terracottaBomber }
      ],
      sizes: ["XS", "S", "M", "L"],
      primaryImage: IMG.blackLeather,
      secondaryImage: IMG.tailoredBlazer,
      gallery: [IMG.blackLeather, IMG.tailoredBlazer],
      rating: 5,
      reviewCount: 59,
      isNewArrival: true,
      isBestSeller: false,
      material: "100% Vegetable-Tanned Lambskin Leather; 100% Cupro Lining",
      care: "Specialist leather clean only.",
      fitNote: "Structured contemporary women\u2019s cut.",
      keywords: ["leather", "jacket", "noir", "black", "outerwear"]
    },
    {
      id: "kv-021",
      slug: "sage-half-sleeve-relaxed-tee",
      name: "Sage Half-Sleeve Relaxed Tee",
      description: "Elongated half-sleeve silhouette crafted in breathable combed organic cotton with a subtly lustrous matte surface.",
      silhouette: "Oversized",
      category: "Tops & Tees",
      collection: "Essentials",
      price: 5200,
      originalPrice: 6500,
      discountPercentage: 20,
      colours: [
        { name: "Muted Sage", hex: "#6E7F72", image: IMG.sageRack },
        { name: "Pure White", hex: "#F3F2EE", image: IMG.whiteHangerTee },
        { name: "Clay Earth", hex: "#A4654F", image: IMG.earthShirts }
      ],
      sizes: ["XS", "S", "M", "L", "XL"],
      primaryImage: IMG.sageRack,
      secondaryImage: IMG.earthShirts,
      gallery: [IMG.sageRack, IMG.earthShirts, IMG.whiteHangerTee],
      rating: 4.7,
      reviewCount: 120,
      isNewArrival: false,
      isBestSeller: true,
      material: "100% Organic Cotton Jersey (230gsm)",
      care: "Machine wash cold at 30\xB0C.",
      fitNote: "Relaxed boxy drape with elbow-grazing sleeves.",
      keywords: ["half sleeve", "tee", "sage", "green", "top"]
    },
    {
      id: "kv-022",
      slug: "terracotta-matte-cropped-bomber",
      name: "Terracotta Matte Cropped Bomber",
      description: "Minimalist zip-front cropped blouson cut from water-repellent Japanese matte twill in muted clay terracotta with tonal rib collar and cuffs.",
      silhouette: "Relaxed",
      category: "Outerwear & Blazers",
      collection: "Seasonal",
      price: 18900,
      originalPrice: 23500,
      discountPercentage: 20,
      colours: [
        { name: "Clay Terracotta", hex: "#A56F57", image: IMG.terracottaBomber },
        { name: "Noir Black", hex: "#1B1B1B", image: IMG.blackLeather }
      ],
      sizes: ["XS", "S", "M", "L"],
      primaryImage: IMG.terracottaBomber,
      secondaryImage: IMG.earthShirts,
      gallery: [IMG.terracottaBomber, IMG.earthShirts],
      rating: 4.8,
      reviewCount: 77,
      isNewArrival: true,
      isBestSeller: false,
      material: "68% Organic Cotton, 32% Recycled Technical Nylon",
      care: "Gentle cold machine wash or dry clean.",
      fitNote: "Cropped boxy waist proportion.",
      keywords: ["bomber", "jacket", "terracotta", "outerwear"]
    },
    {
      id: "kv-023",
      slug: "raw-indigo-high-rise-straight-denim",
      name: "Raw Indigo High-Rise Straight Denim",
      description: "13oz shuttle-loom organic cotton selvedge denim cut in a flattering high-rise straight leg with matte hardware and tonal stitching.",
      silhouette: "Tailored",
      category: "Denim",
      collection: "Essentials",
      price: 14800,
      originalPrice: null,
      discountPercentage: 0,
      colours: [
        { name: "Raw Indigo", hex: "#242E3D", image: IMG.rawIndigoDenim },
        { name: "Washed Charcoal", hex: "#343638", image: IMG.selvedgeStack }
      ],
      sizes: ["XS", "S", "M", "L", "XL"],
      primaryImage: IMG.rawIndigoDenim,
      secondaryImage: IMG.selvedgeStack,
      gallery: [IMG.rawIndigoDenim, IMG.selvedgeStack],
      rating: 4.9,
      reviewCount: 134,
      isNewArrival: true,
      isBestSeller: true,
      material: "100% Organic Cotton Selvedge Denim (13oz)",
      care: "Wash infrequently in cold water inside out.",
      fitNote: "High-rise fitted hip with clean straight leg.",
      keywords: ["denim", "jeans", "indigo", "selvedge", "high rise"]
    },
    {
      id: "kv-024",
      slug: "washed-charcoal-relaxed-selvedge-jeans",
      name: "Charcoal Washed Selvedge Jeans",
      description: "Enzyme-washed charcoal grey selvedge denim cut with a relaxed straight silhouette and subtle natural fading along the seams.",
      silhouette: "Relaxed",
      category: "Denim",
      collection: "Essentials",
      price: 14200,
      originalPrice: null,
      discountPercentage: 0,
      colours: [
        { name: "Washed Charcoal", hex: "#333436", image: IMG.selvedgeStack },
        { name: "Raw Indigo", hex: "#263142", image: IMG.rawIndigoDenim }
      ],
      sizes: ["XS", "S", "M", "L"],
      primaryImage: IMG.selvedgeStack,
      secondaryImage: IMG.rawIndigoDenim,
      gallery: [IMG.selvedgeStack, IMG.rawIndigoDenim],
      rating: 4.7,
      reviewCount: 69,
      isNewArrival: false,
      isBestSeller: false,
      material: "100% Organic Cotton Denim (13oz)",
      care: "Machine wash cold inside out.",
      fitNote: "High-rise relaxed straight leg.",
      keywords: ["jeans", "denim", "charcoal", "grey"]
    },
    {
      id: "kv-025",
      slug: "structured-wide-pleated-linen-trousers",
      name: "Wide-Leg Pleated Linen Trousers",
      description: "Effortless high-waisted wide-leg trousers tailored from breathable unbleached linen-viscose that moves with quiet fluidity.",
      silhouette: "Fluid",
      category: "Trousers & Skirts",
      collection: "Seasonal",
      price: 13800,
      originalPrice: 16500,
      discountPercentage: 16,
      colours: [
        { name: "Warm Stone", hex: "#D4C8B8", image: IMG.neutralLinen },
        { name: "Rose Taupe", hex: "#C5A59D", image: IMG.blushTrousers }
      ],
      sizes: ["XS", "S", "M", "L"],
      primaryImage: IMG.neutralLinen,
      secondaryImage: IMG.ecruLinenDress,
      gallery: [IMG.neutralLinen, IMG.ecruLinenDress, IMG.blushTrousers],
      rating: 4.9,
      reviewCount: 103,
      isNewArrival: true,
      isBestSeller: true,
      material: "62% European Flax Linen, 38% EcoVero Viscose",
      care: "Cold gentle cycle. Line dry and steam lightly.",
      fitNote: "High-waisted full-length wide silhouette.",
      keywords: ["trousers", "wide leg", "linen", "pleated", "pants"]
    },
    {
      id: "kv-026",
      slug: "indigo-chambray-relaxed-shirt",
      name: "Indigo Chambray Relaxed Shirt",
      description: "Lightweight slub chambray button-down blouse featuring micro-woven texture, soft collar, and corozo buttons for effortless transeasonal styling.",
      silhouette: "Relaxed",
      category: "Blouses & Shirts",
      collection: "Essentials",
      price: 9200,
      originalPrice: 11200,
      discountPercentage: 18,
      colours: [
        { name: "Faded Indigo", hex: "#4B5E71", image: IMG.indigoShirt },
        { name: "Ink Pinstripe", hex: "#2F3945", image: IMG.stripedBlouse }
      ],
      sizes: ["XS", "S", "M", "L"],
      primaryImage: IMG.indigoShirt,
      secondaryImage: IMG.poplinShirts,
      gallery: [IMG.indigoShirt, IMG.poplinShirts],
      rating: 4.7,
      reviewCount: 74,
      isNewArrival: false,
      isBestSeller: false,
      material: "100% Organic Cotton Chambray",
      care: "Machine wash cold. Hang dry and steam lightly.",
      fitNote: "Relaxed fit designed to wear tucked or open over a tank.",
      keywords: ["shirt", "blouse", "chambray", "indigo"]
    },
    {
      id: "kv-027",
      slug: "architectural-leather-cardholder-eyewear-edit",
      name: "Grained Leather Cardholder & Acetate Sunglasses",
      description: "Our signature travel accessory pairing: a four-slot full-grain black calfskin cardholder alongside handcrafted matte-black Italian acetate UV400 sunglasses.",
      silhouette: "Tailored",
      category: "Accessories",
      collection: "Atelier",
      price: 12500,
      originalPrice: null,
      discountPercentage: 0,
      colours: [
        { name: "Matte Black", hex: "#171717", image: IMG.whiteSneakers }
      ],
      sizes: ["One Size"],
      primaryImage: IMG.whiteSneakers,
      secondaryImage: IMG.merinoBeanie,
      gallery: [IMG.whiteSneakers, IMG.merinoBeanie],
      rating: 4.9,
      reviewCount: 61,
      isNewArrival: true,
      isBestSeller: false,
      material: "Italian Full-Grain Calfskin & Mazzucchelli Bio-Acetate",
      care: "Store eyewear in microfibre pouch; wipe leather gently with dry cloth.",
      fitNote: "Universal architectural frame width (140mm).",
      keywords: ["accessories", "cardholder", "sunglasses", "leather", "gift"]
    },
    {
      id: "kv-028",
      slug: "soft-boucle-sage-atelier-blouse",
      name: "Sage Lace-Weave Atelier Blouse",
      description: "Delicate tonal lace-textured cotton blouse in pale sage mist, cut with a clean round neckline and softly gathered cuffs.",
      silhouette: "Fluid",
      category: "Blouses & Shirts",
      collection: "Evening & Lounge",
      price: 10800,
      originalPrice: null,
      discountPercentage: 0,
      colours: [
        { name: "Pale Sage", hex: "#B4BDB6", image: IMG.softKnitRail },
        { name: "Natural Cream", hex: "#EAE3D4", image: IMG.creamKnit }
      ],
      sizes: ["XS", "S", "M", "L"],
      primaryImage: IMG.softKnitRail,
      secondaryImage: IMG.creamKnit,
      gallery: [IMG.softKnitRail, IMG.creamKnit],
      rating: 4.8,
      reviewCount: 63,
      isNewArrival: true,
      isBestSeller: false,
      material: "82% Organic Cotton, 18% Mulberry Silk",
      care: "Cold hand wash and dry flat.",
      fitNote: "Soft romantic drape with subtle transparency.",
      keywords: ["blouse", "lace", "sage", "evening", "top"]
    },
    {
      id: "kv-029",
      slug: "earth-tone-brushed-twill-overshirt",
      name: "Earth-Tone Brushed Twill Overshirt",
      description: "Midweight softly brushed organic cotton twill shacket dyed in mineral earth pigments with tonal horn buttons for transitional layering.",
      silhouette: "Oversized",
      category: "Outerwear & Blazers",
      collection: "Seasonal",
      price: 11800,
      originalPrice: null,
      discountPercentage: 0,
      colours: [
        { name: "Muted Clay", hex: "#A46F5C", image: IMG.earthShirts },
        { name: "Sage Mist", hex: "#7C8A80", image: IMG.sageRack },
        { name: "Warm Oatmeal", hex: "#D8CFC2", image: IMG.sandKnitRail }
      ],
      sizes: ["XS", "S", "M", "L"],
      primaryImage: IMG.earthShirts,
      secondaryImage: IMG.sandKnitRail,
      gallery: [IMG.earthShirts, IMG.sandKnitRail, IMG.sageRack],
      rating: 4.8,
      reviewCount: 95,
      isNewArrival: true,
      isBestSeller: false,
      material: "100% Brushed Organic Cotton Twill (290gsm)",
      care: "Cold gentle wash. Reshape and hang dry.",
      fitNote: "Generous overshirt cut suited for layering.",
      keywords: ["overshirt", "shacket", "twill", "earth", "jacket"]
    },
    {
      id: "kv-030",
      slug: "midnight-poplin-architectural-shirt",
      name: "Midnight Poplin Architectural Shirt",
      description: "Crisp fine-woven midnight navy cotton poplin shirt with a relaxed boxy yoke and minimalist concealed button stand.",
      silhouette: "Relaxed",
      category: "Blouses & Shirts",
      collection: "Atelier",
      price: 10400,
      originalPrice: null,
      discountPercentage: 0,
      colours: [
        { name: "Midnight Navy", hex: "#232B3A", image: IMG.poplinShirts },
        { name: "Ink Pinstripe", hex: "#374252", image: IMG.stripedBlouse }
      ],
      sizes: ["XS", "S", "M", "L"],
      primaryImage: IMG.poplinShirts,
      secondaryImage: IMG.stripedBlouse,
      gallery: [IMG.poplinShirts, IMG.stripedBlouse],
      rating: 4.8,
      reviewCount: 62,
      isNewArrival: false,
      isBestSeller: false,
      material: "100% Organic Cotton Poplin",
      care: "Machine wash cold. Warm iron.",
      fitNote: "Relaxed architectural cut.",
      keywords: ["shirt", "navy", "poplin", "office", "blouse"]
    },
    {
      id: "kv-031",
      slug: "sandstone-cashmere-blend-knit-pullover",
      name: "Sandstone Cashmere-Blend Pullover",
      description: "Cloud-soft fine-gauge crewneck knit blending recycled cashmere with extrafine merino in warm desert sandstone.",
      silhouette: "Relaxed",
      category: "Knitwear & Sweatshirts",
      collection: "Seasonal",
      price: 18600,
      originalPrice: 22e3,
      discountPercentage: 15,
      colours: [
        { name: "Desert Sand", hex: "#C8B8A4", image: IMG.sandKnitRail },
        { name: "Marled Oatmeal", hex: "#D8CFC2", image: IMG.oatmealCardigan }
      ],
      sizes: ["XS", "S", "M", "L"],
      primaryImage: IMG.sandKnitRail,
      secondaryImage: IMG.oatmealCardigan,
      gallery: [IMG.sandKnitRail, IMG.oatmealCardigan],
      rating: 4.9,
      reviewCount: 84,
      isNewArrival: true,
      isBestSeller: true,
      material: "70% Extrafine Merino Wool, 30% Recycled Cashmere",
      care: "Hand wash cold with gentle wool wash. Dry flat.",
      fitNote: "Relaxed drape with ribbed cuffs and hem.",
      keywords: ["cashmere", "knit", "sweater", "pullover", "sand"]
    },
    {
      id: "kv-032",
      slug: "charcoal-heavyweight-studio-lounge-tee",
      name: "Charcoal Heavyweight Studio Tee",
      description: "Garment-dyed heavyweight organic cotton jersey t-shirt washed for a soft lived-in hand feel and clean architectural drape.",
      silhouette: "Oversized",
      category: "Tops & Tees",
      collection: "Evening & Lounge",
      price: 5400,
      originalPrice: 6800,
      discountPercentage: 20,
      colours: [
        { name: "Charcoal", hex: "#2A2A29", image: IMG.charcoalSet },
        { name: "Pure White", hex: "#F3F2EE", image: IMG.whiteHangerTee },
        { name: "Heather Mist", hex: "#B4BCC2", image: IMG.heatherTee }
      ],
      sizes: ["XS", "S", "M", "L", "XL"],
      primaryImage: IMG.charcoalSet,
      secondaryImage: IMG.whiteHangerTee,
      gallery: [IMG.charcoalSet, IMG.whiteHangerTee, IMG.heatherTee],
      rating: 4.8,
      reviewCount: 151,
      isNewArrival: false,
      isBestSeller: true,
      material: "100% Organic Cotton Heavy Jersey (260gsm)",
      care: "Machine wash cold with dark colours. Dry flat.",
      fitNote: "Relaxed oversized dropped-shoulder cut.",
      keywords: ["tee", "t-shirt", "charcoal", "black", "lounge", "top"]
    }
  ];
  var PRODUCTS = RAW_PRODUCTS.map((p, index) => ({
    ...p,
    variants: buildVariants(
      p.colours,
      p.sizes,
      index % 5 === 0 && p.sizes.length > 1 ? { [`${p.colours[0].name}:${p.sizes[p.sizes.length - 1]}`]: 0 } : {}
    )
  }));
  var COLLECTIONS = [
    {
      id: "dresses",
      title: "Dresses",
      eyebrow: "Fluid Silhouettes",
      description: "Pre-washed European flax linen, crisp poplin, and washed chambray dresses cut for effortless elegance.",
      image: "assets/images/collections/col-dresses.jpg",
      href: "shop.html?category=Dresses"
    },
    {
      id: "tops-knitwear",
      title: "Tops & Knitwear",
      eyebrow: "Tactile Layers",
      description: "Heavyweight organic cotton tees, loopback French terry, and extrafine merino knitwear in serene neutrals.",
      image: "assets/images/collections/col-tops-knitwear.jpg",
      href: "shop.html?category=Knitwear+%26+Sweatshirts"
    },
    {
      id: "tailoring",
      title: "Tailoring & Outerwear",
      eyebrow: "Atelier Precision",
      description: "Sculptural wool coats, softly squared blazers, and knife-pleated skirts tailored for modern poise.",
      image: "assets/images/collections/col-tailoring.jpg",
      href: "shop.html?category=Outerwear+%26+Blazers"
    },
    {
      id: "new-arrivals",
      title: "New Arrivals",
      eyebrow: "Autumn / Everyday 26",
      description: "Our latest small-batch women\u2019s releases exploring mineral earth tones, silk organza, and unbleached linen.",
      image: "assets/images/collections/col-new-arrivals.jpg",
      href: "shop.html?filter=new"
    },
    {
      id: "essentials",
      title: "Core Essentials",
      eyebrow: "Permanent Wardrobe",
      description: "Seasonless foundation pieces perfected in weight, seam placement, and quiet longevity.",
      image: "assets/images/collections/col-essentials.jpg",
      href: "shop.html?collection=Essentials"
    },
    {
      id: "accessories",
      title: "Accessories",
      eyebrow: "Objects of Daily Use",
      description: "Full-grain Italian leather goods, minimalist court sneakers, and extrafine merino cold-weather accents.",
      image: "assets/images/collections/accessories-flatlay.jpg",
      href: "shop.html?category=Accessories"
    }
  ];
  var JOURNAL_ARTICLES = [
    {
      slug: "architecture-of-everyday-fabric",
      category: "Materiality",
      date: "12 November 2026",
      readTime: "4 min read",
      title: "The Architecture of Everyday Fabric: Why Weight Matters",
      excerpt: "From 260gsm combed organic cotton to unbrushed loopback French terry, how textile density transforms the way a minimalist dress or knit holds space.",
      image: "assets/images/editorial/less-but-better.jpg",
      author: "Amara Wijesinghe, Creative Director",
      body: [
        "When ornamentation is removed from a garment, only three elements remain: proportion, seam construction, and fabric weight. At K\xC9VOR, every silhouette begins not with a sketch, but with a hand-loomed swatch held against daylight.",
        "A standard high-street tee or jersey dress typically weighs between 140 and 160 grams per square metre. While initially light, it loses its structural line after a handful of washes. By moving our permanent jersey programme to heavyweight combed organic cotton, the cloth drapes cleanly away from the body without clinging, creating an architectural silhouette that feels calm and composed.",
        "Equally important is the breathability of the weave. Through open-knit combed yarns and zero synthetic coatings, heavier natural textiles remain surprisingly airy even across warm coastal climates.",
        "True quiet luxury is felt primarily by the wearer. It is the quiet assurance of a neckline that never ripples, a linen dress that softens gracefully over five summers, and a wool coat whose neutral tone belongs to no single trend cycle."
      ]
    },
    {
      slug: "building-a-twelve-piece-neutral-capsule",
      category: "Wardrobe Notes",
      date: "28 October 2026",
      readTime: "5 min read",
      title: "Less, but Better: Building a Twelve-Piece Women\u2019s Capsule",
      excerpt: "A calm guide to pairing warm sandstone, unbleached ecru, rose-taupe, roasted espresso, and noir so every piece in your wardrobe works in quiet harmony.",
      image: "assets/images/editorial/atelier-rack.jpg",
      author: "K\xC9VOR Editorial Desk",
      body: [
        "Decision fatigue often begins in front of an overcrowded wardrobe. When colours clash and proportions compete, dressing becomes friction rather than ritual.",
        "Our Autumn / Everyday 26 palette was engineered around four grounding anchors: Chalk Ivory, Warm Sandstone, Roasted Espresso, and Obsidian Noir\u2014punctuated gently by Pale Sage and Rose-Taupe. Because every dye lot shares the same muted mineral undertone, any blouse or knit pairs effortlessly with any skirt or trouser.",
        "Start with two heavyweight foundation tees, one fine-rib merino turtleneck, one crisp poplin blouse, a knife-pleated midi skirt, high-rise straight denim, an unbleached linen dress, one structured wool blazer, and clean white leather court sneakers.",
        "Invest once in pieces constructed to be mended, steamed, and worn across years rather than weeks."
      ]
    },
    {
      slug: "caring-for-european-flax-and-merino",
      category: "Garment Care",
      date: "09 October 2026",
      readTime: "3 min read",
      title: "Slow Care: Extending the Life of Flax Linen & Extrafine Merino",
      excerpt: "Simple laundering rituals\u2014cold water, flat drying, and vertical steaming\u2014that keep natural fibres looking gallery-fresh for a decade.",
      image: "assets/images/editorial/natural-linen-rail.jpg",
      author: "Dilini Fernando, Textile Lead",
      body: [
        "The single most sustainable garment is the one already hanging in your closet. Natural fibres like European flax linen, mulberry silk, and RWS-certified merino wool possess remarkable self-refreshing properties when cared for gently.",
        "Merino wool fibres naturally resist odour; airing a knit sweater overnight on a flat towel often eliminates the need to wash it between wears. When washing is necessary, choose cold water and dry flat to preserve shoulder geometry.",
        "For linen dresses and pleated trousers, avoid harsh tumble drying. Remove garments slightly damp, smooth the seams by hand, and let gravity do the work on a wide wooden hanger."
      ]
    },
    {
      slug: "studio-dialogue-colombo-minimalism",
      category: "Atelier Diary",
      date: "21 September 2026",
      readTime: "4 min read",
      title: "Light, Plaster & Proportion: Inside the K\xC9VOR Design Studio",
      excerpt: "Drawing inspiration from tropical modernist architecture\u2014Bawa courtyards, raw concrete, and travertine stone\u2014to shape contemporary women\u2019s tailoring.",
      image: "assets/images/editorial/shop-the-look.jpg",
      author: "Amara Wijesinghe, Creative Director",
      body: [
        "Our studio sits behind a quiet lime-plastered courtyard where afternoon sun moves across pale stone floors in clean diagonal bands. That interplay of shadow, raw material, and cool air informs every women\u2019s collection we cut.",
        "Tropical modernism taught us that restraint is never cold when grounded in tactile, honest materials. We apply the same architectural discipline to ladies\u2019 ready-to-wear: unlined fluid linen, breathable open-weave knits, and knife-pleated skirts that move gracefully with every step."
      ]
    }
  ];

  // js/services/product-service.js
  var ProductServiceClass = class {
    async getAllProducts() {
      if (CONFIG.api.useRemoteApi) {
        const res = await fetch(`${CONFIG.api.baseUrl}/products`);
        if (!res.ok) throw new Error("Unable to load products");
        return res.json();
      }
      return PRODUCTS;
    }
    getAllProductsSync() {
      return PRODUCTS;
    }
    getProductBySlug(slug) {
      if (!slug) return PRODUCTS[0] || null;
      return PRODUCTS.find((p) => p.slug === slug) || PRODUCTS[0] || null;
    }
    getProductById(id) {
      return PRODUCTS.find((p) => p.id === id) || null;
    }
    getCollections() {
      return COLLECTIONS;
    }
    getJournalArticles() {
      return JOURNAL_ARTICLES;
    }
    getArticleBySlug(slug) {
      if (!slug) return JOURNAL_ARTICLES[0] || null;
      return JOURNAL_ARTICLES.find((a) => a.slug === slug) || JOURNAL_ARTICLES[0] || null;
    }
    getVariant(product, colourName, size) {
      if (!product || !Array.isArray(product.variants)) return null;
      return product.variants.find(
        (v) => v.colour.toLowerCase() === String(colourName).toLowerCase() && v.size === size
      ) || null;
    }
    getVariantStock(product, colourName, size) {
      const variant = this.getVariant(product, colourName, size);
      return variant ? variant.stock : 0;
    }
    getTotalStock(product) {
      if (!product || !Array.isArray(product.variants)) return 0;
      return product.variants.reduce((sum, v) => sum + (v.stock || 0), 0);
    }
    searchProducts(query) {
      const q = String(query || "").trim().toLowerCase();
      if (!q) return [];
      const tokens = q.split(/\s+/).filter(Boolean);
      return PRODUCTS.filter((p) => {
        const haystack = [
          p.name,
          p.category,
          p.collection,
          p.silhouette || "",
          p.description,
          p.material,
          ...p.colours.map((c) => c.name),
          ...p.keywords || []
        ].join(" ").toLowerCase();
        return tokens.every((t) => haystack.includes(t));
      });
    }
    getRelatedProducts(product, limit = 4) {
      if (!product) return PRODUCTS.slice(0, limit);
      return PRODUCTS.filter((p) => p.id !== product.id).sort((a, b) => {
        const scoreA = (a.category === product.category ? 3 : 0) + (a.collection === product.collection ? 2 : 0) + (a.silhouette === product.silhouette ? 1 : 0);
        const scoreB = (b.category === product.category ? 3 : 0) + (b.collection === product.collection ? 2 : 0) + (b.silhouette === product.silhouette ? 1 : 0);
        return scoreB - scoreA;
      }).slice(0, limit);
    }
    getCompleteTheLook(product, limit = 4) {
      if (!product) return PRODUCTS.slice(0, limit);
      return PRODUCTS.filter((p) => p.id !== product.id && p.category !== product.category).slice(0, limit);
    }
  };
  var ProductService = new ProductServiceClass();

  // js/utils/format.js
  function formatPrice(amount) {
    const numeric = Number(amount) || 0;
    const formatted = new Intl.NumberFormat(CONFIG.currency.locale, {
      minimumFractionDigits: CONFIG.currency.decimals,
      maximumFractionDigits: CONFIG.currency.decimals
    }).format(Math.round(numeric));
    return `${CONFIG.currency.symbol} ${formatted}`;
  }
  function escapeHtml(str = "") {
    return String(str).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }
  function debounce(fn, delay = 220) {
    let timer = null;
    return (...args) => {
      clearTimeout(timer);
      timer = setTimeout(() => fn(...args), delay);
    };
  }
  function getQueryParam(key) {
    return new URLSearchParams(window.location.search).get(key);
  }
  function setQueryParams(params = {}) {
    try {
      const url = new URL(window.location.href);
      Object.entries(params).forEach(([k, v]) => {
        if (v === null || v === void 0 || v === "" || Array.isArray(v) && v.length === 0) {
          url.searchParams.delete(k);
        } else {
          url.searchParams.set(k, Array.isArray(v) ? v.join(",") : String(v));
        }
      });
      window.history.replaceState({}, "", url.toString());
    } catch {
    }
  }
  function renderStars(rating = 4.5) {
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
    html += "</span>";
    return html;
  }
  function generateOrderReference() {
    const num = Math.floor(1e5 + Math.random() * 9e5);
    return `KV-${(/* @__PURE__ */ new Date()).getFullYear()}-${num}`;
  }
  function formatDate(dateInput = /* @__PURE__ */ new Date()) {
    const d = new Date(dateInput);
    return d.toLocaleDateString("en-GB", {
      day: "numeric",
      month: "long",
      year: "numeric"
    });
  }
  var FALLBACK_SVG_DATA = "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="1000" viewBox="0 0 800 1000"><rect width="800" height="1000" fill="#ECECE8"/><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" font-family="Georgia,serif" font-size="24" letter-spacing="6" fill="#999994">K\xC9VOR</text></svg>`
  );

  // js/utils/dom.js
  var activeTrapContainer = null;
  var previousFocusedElement = null;
  var FOCUSABLE_SELECTORS = 'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';
  function trapFocus(container) {
    if (!container) return;
    previousFocusedElement = document.activeElement;
    activeTrapContainer = container;
    const focusables = container.querySelectorAll(FOCUSABLE_SELECTORS);
    if (focusables.length > 0) {
      setTimeout(() => focusables[0].focus(), 50);
    }
  }
  function releaseFocus() {
    activeTrapContainer = null;
    if (previousFocusedElement && typeof previousFocusedElement.focus === "function") {
      previousFocusedElement.focus();
    }
    previousFocusedElement = null;
  }
  document.addEventListener("keydown", (event) => {
    if (event.key !== "Tab" || !activeTrapContainer) return;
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
  function showToast(message, { type = "default", actionLabel = "", onAction = null, duration = 3200 } = {}) {
    let container = document.getElementById("toast-container");
    if (!container) {
      container = document.createElement("div");
      container.id = "toast-container";
      container.className = "toast-container";
      container.setAttribute("role", "status");
      container.setAttribute("aria-live", "polite");
      document.body.appendChild(container);
    }
    const toast = document.createElement("div");
    toast.className = `toast ${type !== "default" ? `toast--${type}` : ""}`;
    const textSpan = document.createElement("span");
    textSpan.innerHTML = escapeHtml(message);
    toast.appendChild(textSpan);
    if (actionLabel && typeof onAction === "function") {
      const actionBtn = document.createElement("button");
      actionBtn.type = "button";
      actionBtn.className = "toast__action";
      actionBtn.textContent = actionLabel;
      actionBtn.addEventListener("click", () => {
        onAction();
        dismiss();
      });
      toast.appendChild(actionBtn);
    }
    container.appendChild(toast);
    const dismiss = () => {
      toast.classList.add("is-leaving");
      setTimeout(() => toast.remove(), 220);
    };
    const timer = setTimeout(dismiss, duration);
    toast.addEventListener("mouseenter", () => clearTimeout(timer), { once: true });
  }
  function initScrollReveals() {
    const els = document.querySelectorAll(".reveal");
    if (!els.length) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("is-visible"));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
    );
    els.forEach((el) => observer.observe(el));
  }
  function initAccordions() {
    document.addEventListener("click", (event) => {
      const trigger = event.target.closest(".accordion__trigger, .filter-group__trigger");
      if (!trigger) return;
      const item = trigger.closest(".accordion__item, .filter-group");
      if (!item) return;
      const isOpen = item.classList.toggle("is-open");
      trigger.setAttribute("aria-expanded", String(isOpen));
    });
  }

  // js/modules/cart.js
  var CartModule = class {
    constructor() {
      this.items = StorageService.get(CONFIG.storageKeys.cart, []);
      this.promoCode = null;
      this.isOpen = false;
    }
    getItems() {
      return this.items;
    }
    getItemCount() {
      return this.items.reduce((sum, item) => sum + item.quantity, 0);
    }
    getSubtotal() {
      return this.items.reduce((sum, item) => sum + item.price * item.quantity, 0);
    }
    getDiscountAmount(promoCodeKey = this.promoCode) {
      if (!promoCodeKey) return 0;
      const promo = CONFIG.promoCodes[promoCodeKey.toUpperCase()];
      if (!promo) return 0;
      const subtotal = this.getSubtotal();
      if (promo.minSubtotal && subtotal < promo.minSubtotal) return 0;
      if (promo.type === "percent") {
        return Math.round(subtotal * promo.value / 100);
      }
      return Math.min(subtotal, promo.value);
    }
    getDeliveryFee(method = "standard") {
      const subtotal = this.getSubtotal();
      if (subtotal === 0) return 0;
      if (method === "express") return CONFIG.shipping.expressFee;
      return subtotal >= CONFIG.shipping.freeThreshold ? 0 : CONFIG.shipping.standardFee;
    }
    getTotals({ deliveryMethod = "standard", promoCode = this.promoCode } = {}) {
      const subtotal = this.getSubtotal();
      const discount = this.getDiscountAmount(promoCode);
      const delivery = this.getDeliveryFee(deliveryMethod);
      const total = Math.max(0, subtotal - discount + delivery);
      const remainingForFree = Math.max(0, CONFIG.shipping.freeThreshold - subtotal);
      const freeProgress = Math.min(100, Math.round(subtotal / CONFIG.shipping.freeThreshold * 100));
      return { subtotal, discount, delivery, total, remainingForFree, freeProgress };
    }
    save() {
      StorageService.set(CONFIG.storageKeys.cart, this.items);
      this.syncUI();
      window.dispatchEvent(new CustomEvent("kora:cart-updated", { detail: { count: this.getItemCount() } }));
    }
    addItem(productId, colourName, size, quantity = 1, { openDrawer = true } = {}) {
      const product = ProductService.getProductById(productId);
      if (!product) return false;
      const colourObj = product.colours.find((c) => c.name.toLowerCase() === String(colourName).toLowerCase()) || product.colours[0];
      const resolvedColour = colourObj ? colourObj.name : "Default";
      const resolvedSize = size || product.sizes[0] || "One Size";
      const maxStock = ProductService.getVariantStock(product, resolvedColour, resolvedSize);
      if (maxStock <= 0) {
        showToast("This size & colour is currently out of stock.", { type: "error" });
        return false;
      }
      const key = `${product.id}__${resolvedColour}__${resolvedSize}`;
      const existing = this.items.find((i) => i.key === key);
      const nextQty = (existing ? existing.quantity : 0) + quantity;
      if (nextQty > maxStock) {
        showToast(`Only ${maxStock} left in stock for ${resolvedColour} / ${resolvedSize}.`, { type: "error" });
        return false;
      }
      if (existing) {
        existing.quantity = nextQty;
        existing.maxStock = maxStock;
      } else {
        this.items.push({
          key,
          productId: product.id,
          slug: product.slug,
          name: product.name,
          colour: resolvedColour,
          colourHex: colourObj ? colourObj.hex : "#171717",
          size: resolvedSize,
          price: product.price,
          originalPrice: product.originalPrice,
          image: colourObj && colourObj.image || product.primaryImage,
          quantity,
          maxStock
        });
      }
      this.save();
      if (openDrawer) {
        this.openDrawer();
      } else {
        showToast(`Added ${product.name} (${resolvedSize}) to your bag.`, {
          type: "success",
          actionLabel: "View Bag",
          onAction: () => this.openDrawer()
        });
      }
      return true;
    }
    updateQuantity(key, delta) {
      const item = this.items.find((i) => i.key === key);
      if (!item) return;
      const product = ProductService.getProductById(item.productId);
      const maxStock = product ? ProductService.getVariantStock(product, item.colour, item.size) : item.maxStock || 10;
      const nextQty = item.quantity + delta;
      if (nextQty <= 0) {
        this.removeItem(key);
        return;
      }
      if (nextQty > maxStock) {
        showToast(`Maximum available stock (${maxStock}) reached.`, { type: "error" });
        return;
      }
      item.quantity = nextQty;
      item.maxStock = maxStock;
      this.save();
    }
    removeItem(key) {
      const removed = this.items.find((i) => i.key === key);
      this.items = this.items.filter((i) => i.key !== key);
      this.save();
      if (removed) {
        showToast(`Removed ${removed.name} from bag.`);
      }
    }
    clear() {
      this.items = [];
      this.promoCode = null;
      this.save();
    }
    applyPromo(code) {
      const normalized = String(code || "").trim().toUpperCase();
      if (!normalized) {
        this.promoCode = null;
        this.syncUI();
        return { valid: false, message: "Please enter a promotional code." };
      }
      const promo = CONFIG.promoCodes[normalized];
      if (!promo) {
        return { valid: false, message: "Invalid promotional code. Try KEVOR10 or WELCOME15." };
      }
      if (promo.minSubtotal && this.getSubtotal() < promo.minSubtotal) {
        return {
          valid: false,
          message: `Requires a minimum subtotal of ${formatPrice(promo.minSubtotal)}.`
        };
      }
      this.promoCode = normalized;
      this.syncUI();
      return { valid: true, message: `Code ${normalized} applied (${promo.label}).` };
    }
    openDrawer() {
      const drawer = document.getElementById("bag-drawer");
      const backdrop = document.getElementById("drawer-backdrop");
      if (!drawer || !backdrop) return;
      this.renderDrawer();
      drawer.classList.add("is-open");
      drawer.setAttribute("aria-hidden", "false");
      backdrop.classList.add("is-open");
      document.body.classList.add("no-scroll");
      this.isOpen = true;
      trapFocus(drawer);
    }
    closeDrawer() {
      const drawer = document.getElementById("bag-drawer");
      const backdrop = document.getElementById("drawer-backdrop");
      if (!drawer) return;
      drawer.classList.remove("is-open");
      drawer.setAttribute("aria-hidden", "true");
      if (backdrop && !document.querySelector(".drawer.is-open")) {
        backdrop.classList.remove("is-open");
        document.body.classList.remove("no-scroll");
      }
      this.isOpen = false;
      releaseFocus();
    }
    syncUI() {
      const count = this.getItemCount();
      document.querySelectorAll("[data-bag-count]").forEach((el) => {
        el.textContent = el.hasAttribute("data-bag-parens") ? `(${count})` : String(count);
        el.setAttribute("data-count", String(count));
      });
      this.renderDrawer();
      this.renderCartPage();
    }
    renderDrawer() {
      const body = document.getElementById("bag-drawer-body");
      const footer = document.getElementById("bag-drawer-footer");
      const meter = document.getElementById("bag-shipping-meter");
      const countLabel = document.getElementById("bag-drawer-count");
      if (!body || !footer) return;
      const count = this.getItemCount();
      if (countLabel) {
        countLabel.textContent = `(${count} ${count === 1 ? "Item" : "Items"})`;
      }
      const totals = this.getTotals();
      if (meter) {
        if (count === 0) {
          meter.innerHTML = `<p class="shipping-meter__text">Complimentary delivery on orders above <strong>${formatPrice(CONFIG.shipping.freeThreshold)}</strong>.</p>
          <div class="shipping-meter__track"><div class="shipping-meter__fill" style="width:0%"></div></div>`;
          meter.classList.remove("is-unlocked");
        } else if (totals.remainingForFree === 0) {
          meter.innerHTML = `<p class="shipping-meter__text">You have unlocked <strong>complimentary standard delivery</strong>.</p>
          <div class="shipping-meter__track"><div class="shipping-meter__fill" style="width:100%"></div></div>`;
          meter.classList.add("is-unlocked");
        } else {
          meter.innerHTML = `<p class="shipping-meter__text">Add <strong>${formatPrice(totals.remainingForFree)}</strong> more for complimentary delivery.</p>
          <div class="shipping-meter__track"><div class="shipping-meter__fill" style="width:${totals.freeProgress}%"></div></div>`;
          meter.classList.remove("is-unlocked");
        }
      }
      if (count === 0) {
        body.innerHTML = `
        <div class="empty-state">
          <div class="empty-state__icon">${ICONS.bag}</div>
          <h3 class="empty-state__title">Your bag is empty</h3>
          <p class="empty-state__text">Explore our curated essentials, tailored silhouettes, and seasonal pieces.</p>
          <a href="shop.html" class="btn btn--primary">Explore Shop</a>
        </div>`;
        footer.innerHTML = "";
        return;
      }
      body.innerHTML = `<div class="bag-items">${this.items.map(
        (item) => `
      <article class="bag-item" data-bag-key="${escapeHtml(item.key)}">
        <a href="product.html?slug=${encodeURIComponent(item.slug)}" class="bag-item__img">
          <img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.name)}" onerror="this.src='${FALLBACK_SVG_DATA}'">
        </a>
        <div class="bag-item__details">
          <div>
            <div class="bag-item__top">
              <a href="product.html?slug=${encodeURIComponent(item.slug)}" class="bag-item__title">${escapeHtml(item.name)}</a>
              <span class="bag-item__price">${formatPrice(item.price * item.quantity)}</span>
            </div>
            <p class="bag-item__meta">${escapeHtml(item.colour)} &middot; Size ${escapeHtml(item.size)}</p>
          </div>
          <div class="bag-item__controls">
            <div class="qty-stepper" aria-label="Quantity">
              <button type="button" class="qty-stepper__btn" data-bag-dec="${escapeHtml(item.key)}" aria-label="Decrease quantity">&minus;</button>
              <span class="qty-stepper__value">${item.quantity}</span>
              <button type="button" class="qty-stepper__btn" data-bag-inc="${escapeHtml(item.key)}" aria-label="Increase quantity"${item.quantity >= item.maxStock ? " disabled" : ""}>+</button>
            </div>
            <div class="bag-item__actions">
              <button type="button" class="bag-item__action-btn" data-bag-move-wishlist="${escapeHtml(item.key)}">Save</button>
              <button type="button" class="bag-item__action-btn" data-bag-remove="${escapeHtml(item.key)}" aria-label="Remove item">${ICONS.trash}</button>
            </div>
          </div>
        </div>
      </article>`
      ).join("")}</div>`;
      footer.innerHTML = `
      <div class="bag-summary__row">
        <span>Subtotal</span>
        <strong>${formatPrice(totals.subtotal)}</strong>
      </div>
      <div class="bag-summary__row">
        <span>Estimated Delivery</span>
        <span>${totals.delivery === 0 ? "Complimentary" : formatPrice(totals.delivery)}</span>
      </div>
      <p class="bag-summary__note">Taxes included. Promotional codes can be applied at checkout.</p>
      <div class="bag-summary__links">
        <a href="checkout.html" class="btn btn--primary btn--full">Checkout &mdash; ${formatPrice(totals.total)}</a>
        <a href="cart.html" class="bag-summary__view-link">View Full Shopping Bag</a>
      </div>`;
    }
    renderCartPage() {
      const container = document.getElementById("cart-page-content");
      if (!container) return;
      const count = this.getItemCount();
      const totals = this.getTotals();
      if (count === 0) {
        container.innerHTML = `
        <div class="empty-state">
          <div class="empty-state__icon">${ICONS.bag}</div>
          <h2 class="empty-state__title">Your shopping bag is currently empty</h2>
          <p class="empty-state__text">Discover timeless essentials crafted for everyday longevity.</p>
          <a href="shop.html" class="btn btn--primary">Continue Shopping</a>
        </div>`;
        return;
      }
      container.innerHTML = `
      <div class="commerce-layout">
        <div>
          <div class="shipping-meter ${totals.remainingForFree === 0 ? "is-unlocked" : ""}" style="margin-bottom: var(--space-6); border: 1px solid var(--color-border);">
            <p class="shipping-meter__text">
              ${totals.remainingForFree === 0 ? "You have unlocked <strong>complimentary standard delivery</strong>." : `Add <strong>${formatPrice(totals.remainingForFree)}</strong> more for complimentary delivery.`}
            </p>
            <div class="shipping-meter__track"><div class="shipping-meter__fill" style="width:${totals.freeProgress}%"></div></div>
          </div>

          <div class="cart-page-list">
            ${this.items.map(
        (item) => `
              <article class="cart-page-item">
                <a href="product.html?slug=${encodeURIComponent(item.slug)}" class="cart-page-item__img">
                  <img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.name)}" onerror="this.src='${FALLBACK_SVG_DATA}'">
                </a>
                <div>
                  <a href="product.html?slug=${encodeURIComponent(item.slug)}" class="heading-sm" style="display:block; margin-bottom: 4px;">${escapeHtml(item.name)}</a>
                  <p class="body-sm">Colour: ${escapeHtml(item.colour)} &nbsp;&middot;&nbsp; Size: ${escapeHtml(item.size)}</p>
                  <p class="caption" style="margin-top: 4px;">Unit Price: ${formatPrice(item.price)}</p>
                  <div style="display:flex; align-items:center; gap: var(--space-5); margin-top: var(--space-4); flex-wrap:wrap;">
                    <div class="qty-stepper">
                      <button type="button" class="qty-stepper__btn" data-bag-dec="${escapeHtml(item.key)}" aria-label="Decrease quantity">&minus;</button>
                      <span class="qty-stepper__value">${item.quantity}</span>
                      <button type="button" class="qty-stepper__btn" data-bag-inc="${escapeHtml(item.key)}" aria-label="Increase quantity"${item.quantity >= item.maxStock ? " disabled" : ""}>+</button>
                    </div>
                    <button type="button" class="bag-item__action-btn" data-bag-move-wishlist="${escapeHtml(item.key)}">Move to Wishlist</button>
                    <button type="button" class="bag-item__action-btn" data-bag-remove="${escapeHtml(item.key)}">Remove</button>
                  </div>
                </div>
                <div style="text-align:right;">
                  <strong style="font-variant-numeric: tabular-nums;">${formatPrice(item.price * item.quantity)}</strong>
                  ${item.originalPrice ? `<div class="product-card__price-original">${formatPrice(item.originalPrice * item.quantity)}</div>` : ""}
                </div>
              </article>`
      ).join("")}
          </div>

          <div style="margin-top: var(--space-6);">
            <a href="shop.html" class="btn btn--ghost">Continue Shopping</a>
          </div>
        </div>

        <aside class="summary-box">
          <h2 class="summary-box__title">Order Summary</h2>
          <div class="bag-summary__row">
            <span>Subtotal (${count} ${count === 1 ? "item" : "items"})</span>
            <span>${formatPrice(totals.subtotal)}</span>
          </div>
          ${totals.discount > 0 ? `<div class="bag-summary__row" style="color: var(--color-success);">
                  <span>Discount (${escapeHtml(this.promoCode)})</span>
                  <span>&minus;${formatPrice(totals.discount)}</span>
                </div>` : ""}
          <div class="bag-summary__row">
            <span>Standard Delivery</span>
            <span>${totals.delivery === 0 ? "Complimentary" : formatPrice(totals.delivery)}</span>
          </div>
          <div class="bag-summary__row bag-summary__row--total">
            <span>Estimated Total</span>
            <span>${formatPrice(totals.total)}</span>
          </div>

          <form class="promo-form" id="cart-promo-form" novalidate>
            <label for="cart-promo-input" class="sr-only">Promotional code</label>
            <input type="text" id="cart-promo-input" class="form-input" placeholder="Promo code (e.g. KEVOR10)" value="${escapeHtml(this.promoCode || "")}">
            <button type="submit" class="btn btn--secondary btn--sm">Apply</button>
          </form>
          <p id="cart-promo-msg" class="caption" style="margin-bottom: var(--space-5);"></p>

          <a href="checkout.html" class="btn btn--primary btn--full">Proceed to Checkout</a>
          <p class="caption text-center" style="margin-top: var(--space-4);">Complimentary 30-day returns & exchanges on unworn items.</p>
        </aside>
      </div>`;
      const promoForm = document.getElementById("cart-promo-form");
      if (promoForm) {
        promoForm.addEventListener("submit", (e) => {
          e.preventDefault();
          const input = document.getElementById("cart-promo-input");
          const res = this.applyPromo(input ? input.value : "");
          const msg = document.getElementById("cart-promo-msg");
          if (msg) {
            msg.textContent = res.message;
            msg.style.color = res.valid ? "var(--color-success)" : "var(--color-error)";
          }
        });
      }
    }
  };
  var Cart = new CartModule();

  // js/modules/wishlist.js
  var WishlistModule = class {
    constructor() {
      this.ids = StorageService.get(CONFIG.storageKeys.wishlist, []);
    }
    getIds() {
      return this.ids;
    }
    getCount() {
      return this.ids.length;
    }
    has(productId) {
      return this.ids.includes(productId);
    }
    save() {
      StorageService.set(CONFIG.storageKeys.wishlist, this.ids);
      this.syncUI();
      window.dispatchEvent(new CustomEvent("kora:wishlist-updated", { detail: { count: this.getCount() } }));
    }
    add(productId, { silent = false } = {}) {
      if (!this.has(productId)) {
        this.ids.unshift(productId);
        this.save();
        if (!silent) {
          const product = ProductService.getProductById(productId);
          showToast(product ? `Saved ${product.name} to wishlist.` : "Saved to wishlist.");
        }
      }
    }
    remove(productId, { silent = false } = {}) {
      if (this.has(productId)) {
        this.ids = this.ids.filter((id) => id !== productId);
        this.save();
        if (!silent) {
          showToast("Removed from wishlist.");
        }
      }
    }
    toggle(productId, buttonEl = null) {
      if (this.has(productId)) {
        this.remove(productId);
      } else {
        this.add(productId);
        if (buttonEl) {
          buttonEl.classList.add("is-pulsing");
          setTimeout(() => buttonEl.classList.remove("is-pulsing"), 340);
        }
      }
    }
    syncUI() {
      const count = this.getCount();
      document.querySelectorAll("[data-wishlist-count]").forEach((el) => {
        el.textContent = el.hasAttribute("data-wishlist-parens") ? `(${count})` : String(count);
        el.setAttribute("data-count", String(count));
      });
      document.querySelectorAll("[data-wishlist-toggle]").forEach((btn) => {
        const id = btn.getAttribute("data-wishlist-toggle");
        const active = this.has(id);
        btn.classList.toggle("is-active", active);
        btn.setAttribute("aria-pressed", String(active));
        btn.setAttribute("aria-label", active ? "Remove from wishlist" : "Add to wishlist");
      });
      this.renderWishlistPage();
    }
    renderWishlistPage() {
      const container = document.getElementById("wishlist-page-content");
      if (!container) return;
      const products = this.ids.map((id) => ProductService.getProductById(id)).filter(Boolean);
      const countEl = document.getElementById("wishlist-page-count");
      if (countEl) {
        countEl.textContent = `${products.length} saved ${products.length === 1 ? "piece" : "pieces"}`;
      }
      if (products.length === 0) {
        container.innerHTML = `
        <div class="empty-state">
          <div class="empty-state__icon">${ICONS.heart}</div>
          <h2 class="empty-state__title">Your wishlist is empty</h2>
          <p class="empty-state__text">Save pieces you love while browsing to revisit or move them to your bag anytime.</p>
          <a href="shop.html" class="btn btn--primary">Discover Collection</a>
        </div>`;
        return;
      }
      container.innerHTML = `<div class="product-grid">${products.map((product) => {
        const totalStock = ProductService.getTotalStock(product);
        const defaultColour = product.colours[0]?.name || "Default";
        const firstAvailableSize = product.sizes.find((s) => ProductService.getVariantStock(product, defaultColour, s) > 0) || product.sizes[0];
        return `
          <article class="product-card" data-product-id="${escapeHtml(product.id)}">
            <div class="product-card__media">
              <a href="product.html?slug=${encodeURIComponent(product.slug)}">
                <img class="product-card__img product-card__img--primary" src="${escapeHtml(product.primaryImage)}" alt="${escapeHtml(product.name)}" loading="lazy" onerror="this.src='${FALLBACK_SVG_DATA}'">
                ${product.secondaryImage ? `<img class="product-card__img product-card__img--secondary" src="${escapeHtml(product.secondaryImage)}" alt="" loading="lazy" onerror="this.style.display='none'">` : ""}
              </a>
              <button type="button" class="product-card__wishlist is-active" data-wishlist-toggle="${escapeHtml(product.id)}" aria-label="Remove from wishlist" aria-pressed="true">${ICONS.heart}</button>
            </div>
            <div class="product-card__info">
              <a href="product.html?slug=${encodeURIComponent(product.slug)}" class="product-card__title">${escapeHtml(product.name)}</a>
              <div class="product-card__price-row">
                <span>${formatPrice(product.price)}</span>
                ${product.originalPrice ? `<span class="product-card__price-original">${formatPrice(product.originalPrice)}</span>` : ""}
              </div>
              <p class="caption" style="margin-top:2px; color:${totalStock > 0 ? "var(--color-success)" : "var(--color-error)"};">
                ${totalStock > 0 ? "In Stock" : "Out of Stock"}
              </p>
              <div style="display:flex; gap:8px; margin-top: var(--space-3);">
                <button type="button" class="btn btn--primary btn--sm btn--full" data-move-to-bag="${escapeHtml(product.id)}" data-colour="${escapeHtml(defaultColour)}" data-size="${escapeHtml(firstAvailableSize)}"${totalStock <= 0 ? " disabled" : ""}>
                  ${totalStock > 0 ? "Move to Bag" : "Sold Out"}
                </button>
              </div>
            </div>
          </article>`;
      }).join("")}</div>`;
      container.querySelectorAll("[data-move-to-bag]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const id = btn.getAttribute("data-move-to-bag");
          const colour = btn.getAttribute("data-colour");
          const size = btn.getAttribute("data-size");
          if (Cart.addItem(id, colour, size, 1, { openDrawer: true })) {
            this.remove(id, { silent: true });
          }
        });
      });
    }
  };
  var Wishlist = new WishlistModule();

  // js/modules/search.js
  var POPULAR_SEARCHES = ["Linen Dress", "Pleated Skirt", "Wool Coat", "Cashmere Knit", "Tailored Blazer", "White Sneakers"];
  var SUGGESTED_CATEGORIES = [
    { label: "Dresses", href: "shop.html?category=Dresses" },
    { label: "Tops & Tees", href: "shop.html?category=Tops+%26+Tees" },
    { label: "Knitwear & Sweatshirts", href: "shop.html?category=Knitwear+%26+Sweatshirts" },
    { label: "Trousers & Skirts", href: "shop.html?category=Trousers+%26+Skirts" },
    { label: "New Arrivals", href: "shop.html?filter=new" },
    { label: "Accessories", href: "shop.html?category=Accessories" }
  ];
  var SearchModule = class {
    constructor() {
      this.recent = StorageService.get(CONFIG.storageKeys.recentSearches, []);
      this.isOpen = false;
    }
    init() {
      const overlay = document.getElementById("search-overlay");
      const input = document.getElementById("search-overlay-input");
      const clearBtn = document.getElementById("search-overlay-clear");
      if (!overlay || !input) return;
      const handleSearch = debounce((val) => {
        this.renderResults(val);
      }, 180);
      input.addEventListener("input", (e) => {
        const val = e.target.value;
        if (clearBtn) clearBtn.style.visibility = val ? "visible" : "hidden";
        handleSearch(val);
      });
      input.addEventListener("keydown", (e) => {
        if (e.key === "Enter" && input.value.trim()) {
          this.addRecentSearch(input.value.trim());
          this.renderResults(input.value.trim());
        }
      });
      if (clearBtn) {
        clearBtn.addEventListener("click", () => {
          input.value = "";
          clearBtn.style.visibility = "hidden";
          this.renderResults("");
          input.focus();
        });
      }
      overlay.addEventListener("click", (e) => {
        const tag = e.target.closest("[data-search-term]");
        if (tag) {
          const term = tag.getAttribute("data-search-term");
          input.value = term;
          if (clearBtn) clearBtn.style.visibility = "visible";
          this.addRecentSearch(term);
          this.renderResults(term);
          return;
        }
        if (e.target.closest("[data-clear-search-history]")) {
          this.recent = [];
          StorageService.set(CONFIG.storageKeys.recentSearches, []);
          this.renderMeta();
        }
      });
      this.renderMeta();
    }
    addRecentSearch(term) {
      const clean = term.trim();
      if (!clean) return;
      this.recent = [clean, ...this.recent.filter((t) => t.toLowerCase() !== clean.toLowerCase())].slice(0, 6);
      StorageService.set(CONFIG.storageKeys.recentSearches, this.recent);
      this.renderMeta();
    }
    open() {
      const overlay = document.getElementById("search-overlay");
      const input = document.getElementById("search-overlay-input");
      if (!overlay) return;
      this.renderMeta();
      overlay.classList.add("is-open");
      overlay.setAttribute("aria-hidden", "false");
      document.body.classList.add("no-scroll");
      this.isOpen = true;
      trapFocus(overlay);
      if (input) setTimeout(() => input.focus(), 80);
    }
    close() {
      const overlay = document.getElementById("search-overlay");
      if (!overlay) return;
      overlay.classList.remove("is-open");
      overlay.setAttribute("aria-hidden", "true");
      if (!document.querySelector(".drawer.is-open")) {
        document.body.classList.remove("no-scroll");
      }
      this.isOpen = false;
      releaseFocus();
    }
    renderMeta() {
      const metaEl = document.getElementById("search-overlay-meta");
      if (!metaEl) return;
      metaEl.innerHTML = `
      <div>
        <div style="display:flex; align-items:center; justify-content:space-between;">
          <span class="eyebrow">Recent Searches</span>
          ${this.recent.length ? `<button type="button" class="caption" data-clear-search-history style="text-decoration:underline;">Clear</button>` : ""}
        </div>
        <div class="search-tags">
          ${this.recent.length ? this.recent.map((term) => `<button type="button" class="search-tag" data-search-term="${escapeHtml(term)}">${escapeHtml(term)}</button>`).join("") : `<span class="caption">No recent searches yet.</span>`}
        </div>
      </div>
      <div>
        <span class="eyebrow">Popular Searches</span>
        <div class="search-tags">
          ${POPULAR_SEARCHES.map((term) => `<button type="button" class="search-tag" data-search-term="${escapeHtml(term)}">${escapeHtml(term)}</button>`).join("")}
        </div>
      </div>
      <div>
        <span class="eyebrow">Suggested Categories</span>
        <div class="search-tags">
          ${SUGGESTED_CATEGORIES.map((c) => `<a href="${c.href}" class="search-tag">${escapeHtml(c.label)}</a>`).join("")}
        </div>
      </div>`;
    }
    renderResults(query) {
      const resultsEl = document.getElementById("search-overlay-results");
      const metaEl = document.getElementById("search-overlay-meta");
      if (!resultsEl) return;
      const trimmed = String(query || "").trim();
      if (!trimmed) {
        if (metaEl) metaEl.style.display = "";
        resultsEl.innerHTML = "";
        return;
      }
      if (metaEl) metaEl.style.display = "none";
      const matches = ProductService.searchProducts(trimmed);
      if (matches.length === 0) {
        resultsEl.innerHTML = `
        <div class="empty-state">
          <h3 class="empty-state__title">No matches for &ldquo;${escapeHtml(trimmed)}&rdquo;</h3>
          <p class="empty-state__text">Try searching by category, silhouette, colour, or material such as linen, cotton, hoodie, or trousers.</p>
          <a href="shop.html" class="btn btn--secondary btn--sm">Browse All Products</a>
        </div>`;
        return;
      }
      resultsEl.innerHTML = `
      <div style="display:flex; align-items:center; justify-content:space-between; margin-bottom: var(--space-4);">
        <span class="eyebrow">${matches.length} ${matches.length === 1 ? "Result" : "Results"} for &ldquo;${escapeHtml(trimmed)}&rdquo;</span>
        <a href="shop.html?q=${encodeURIComponent(trimmed)}" class="section-header__link">View All in Shop</a>
      </div>
      <div class="search-results-grid">
        ${matches.slice(0, 8).map(
        (p) => `
          <a href="product.html?slug=${encodeURIComponent(p.slug)}" class="search-result-card">
            <div class="search-result-card__img">
              <img src="${escapeHtml(p.primaryImage)}" alt="${escapeHtml(p.name)}" loading="lazy" onerror="this.src='${FALLBACK_SVG_DATA}'">
            </div>
            <span class="search-result-card__title">${escapeHtml(p.name)}</span>
            <span class="search-result-card__price">${formatPrice(p.price)}</span>
          </a>`
      ).join("")}
      </div>`;
    }
  };
  var Search = new SearchModule();

  // js/components/layout.js
  function initSharedLayout(activeNav = "") {
    const headerMount = document.getElementById("site-header-mount");
    const footerMount = document.getElementById("site-footer-mount");
    const dismissed = StorageService.get(CONFIG.storageKeys.announcementDismissed, false);
    const brandLockupHtml = `
    <img src="${CONFIG.brand.logoMark}" alt="" class="nav-brand__mark" width="24" height="28">
    <img src="${CONFIG.brand.logoWordmark}" alt="${CONFIG.brand.name}" class="nav-brand__wordmark-img" width="60" height="15">
  `;
    if (headerMount) {
      headerMount.innerHTML = `
      <a href="#main-content" class="skip-link">Skip to main content</a>

      <div class="announcement-bar ${dismissed ? "is-hidden" : ""}" id="announcement-bar" role="region" aria-label="Promotions">
        <div class="announcement-bar__text">
          <span>${CONFIG.announcements[0].text}</span>
          <span class="announcement-bar__divider" aria-hidden="true">|</span>
          <span class="announcement-bar__secondary">${CONFIG.announcements[1].text} &mdash; <a href="${CONFIG.announcements[1].link}" class="announcement-bar__link">${CONFIG.announcements[1].cta}</a></span>
        </div>
        <button type="button" class="announcement-bar__close" id="announcement-close" aria-label="Dismiss announcement">
          ${ICONS.close}
        </button>
      </div>

      <header class="site-header" id="site-header">
        <div class="container site-header__inner">
          <div class="nav-left">
            <button type="button" class="nav-hamburger" id="mobile-menu-open" aria-label="Open menu" aria-controls="mobile-nav-drawer" aria-expanded="false">
              ${ICONS.menu}
            </button>
            <nav class="nav-links" aria-label="Primary navigation">
              <a href="shop.html" class="nav-link ${activeNav === "shop" ? "is-active" : ""}" id="nav-shop-trigger" aria-haspopup="true" aria-expanded="false">Shop</a>
              <a href="collections.html" class="nav-link ${activeNav === "collections" ? "is-active" : ""}">Collections</a>
              <a href="journal.html" class="nav-link ${activeNav === "journal" ? "is-active" : ""}">Journal</a>
              <a href="about.html" class="nav-link ${activeNav === "about" ? "is-active" : ""}">About</a>
            </nav>
          </div>

          <a href="index.html" class="nav-brand" aria-label="${CONFIG.brand.name} Home">
            ${brandLockupHtml}
          </a>

          <div class="nav-right">
            <a href="account.html" class="nav-action nav-action--text-hide-mobile ${activeNav === "account" ? "is-active" : ""}">
              <span>Account</span>
            </a>
            <a href="wishlist.html" class="nav-action nav-action--mobile-icon" aria-label="Wishlist">
              <span class="nav-action__label">Wishlist <span class="nav-count" data-wishlist-count data-wishlist-parens>(0)</span></span>
              <span class="nav-mobile-only" style="display:none;" aria-hidden="true">${ICONS.heart}</span>
              <span class="nav-mobile-badge" data-wishlist-count data-count="0">0</span>
            </a>
            <button type="button" class="nav-action nav-action--mobile-icon" id="bag-drawer-open" aria-label="Open shopping bag" aria-controls="bag-drawer">
              <span class="nav-action__label">Bag <span class="nav-count" data-bag-count data-bag-parens>(0)</span></span>
              <span class="nav-mobile-only" style="display:none;" aria-hidden="true">${ICONS.bag}</span>
              <span class="nav-mobile-badge" data-bag-count data-count="0">0</span>
            </button>
            <button type="button" class="nav-action nav-action--icon" id="search-overlay-open" aria-label="Search products" aria-controls="search-overlay">
              ${ICONS.search}
            </button>
          </div>
        </div>
      </header>

      <!-- Desktop Expandable Category Mega Menu (100% Ladies Clothing) -->
      <div class="mega-menu" id="mega-menu" aria-hidden="true">
        <div class="container mega-menu__grid">
          <div>
            <h2 class="mega-menu__heading">Highlights</h2>
            <ul class="mega-menu__list">
              <li><a href="shop.html" class="mega-menu__link">All Women&rsquo;s Pieces</a></li>
              <li><a href="shop.html?filter=new" class="mega-menu__link">New Arrivals</a></li>
              <li><a href="shop.html?sort=bestselling" class="mega-menu__link">Best Sellers</a></li>
              <li><a href="shop.html?filter=sale" class="mega-menu__link">Archive Offers</a></li>
            </ul>
          </div>
          <div>
            <h2 class="mega-menu__heading">Categories</h2>
            <ul class="mega-menu__list">
              <li><a href="shop.html?category=Dresses" class="mega-menu__link">Dresses</a></li>
              <li><a href="shop.html?category=Tops+%26+Tees" class="mega-menu__link">Tops &amp; Organic Tees</a></li>
              <li><a href="shop.html?category=Blouses+%26+Shirts" class="mega-menu__link">Blouses &amp; Shirts</a></li>
              <li><a href="shop.html?category=Knitwear+%26+Sweatshirts" class="mega-menu__link">Knitwear &amp; Sweatshirts</a></li>
              <li><a href="shop.html?category=Outerwear+%26+Blazers" class="mega-menu__link">Coats &amp; Blazers</a></li>
              <li><a href="shop.html?category=Trousers+%26+Skirts" class="mega-menu__link">Trousers, Skirts &amp; Denim</a></li>
              <li><a href="shop.html?category=Accessories" class="mega-menu__link">Footwear &amp; Accessories</a></li>
            </ul>
          </div>
          <div>
            <h2 class="mega-menu__heading">Curated Edits</h2>
            <ul class="mega-menu__list">
              <li><a href="shop.html?collection=Essentials" class="mega-menu__link">Core Essentials</a></li>
              <li><a href="shop.html?collection=Atelier" class="mega-menu__link">Atelier Tailoring</a></li>
              <li><a href="shop.html?collection=Seasonal" class="mega-menu__link">Autumn / Everyday 26</a></li>
              <li><a href="shop.html?collection=Evening+%26+Lounge" class="mega-menu__link">Evening &amp; Soft Lounge</a></li>
              <li><a href="size-guide.html" class="mega-menu__link">Women&rsquo;s Size Guide</a></li>
            </ul>
          </div>
          <div>
            <a href="collections.html" class="mega-menu__feature">
              <img src="assets/images/collections/col-dresses.jpg" alt="K\xC9VOR Women's Tailoring and Dresses">
              <span class="mega-menu__feature-caption">Explore Autumn / Everyday 26 &rarr;</span>
            </a>
          </div>
        </div>
      </div>

      <!-- Global Backdrop -->
      <div class="drawer-backdrop" id="drawer-backdrop"></div>

      <!-- Mobile & Full Navigation Drawer -->
      <aside class="drawer drawer--left" id="mobile-nav-drawer" role="dialog" aria-modal="true" aria-label="Site navigation" aria-hidden="true">
        <div class="drawer__header">
          <a href="index.html" class="nav-brand">${brandLockupHtml}</a>
          <button type="button" class="drawer__close" id="mobile-menu-close" aria-label="Close navigation menu">${ICONS.close}</button>
        </div>
        <div class="drawer__body">
          <div class="mobile-nav__section">
            <ul class="mobile-nav__list">
              <li><a href="shop.html" class="mobile-nav__link">Shop All ${ICONS.chevronRight}</a></li>
              <li><a href="shop.html?category=Dresses" class="mobile-nav__link">Dresses ${ICONS.chevronRight}</a></li>
              <li><a href="shop.html?category=Tops+%26+Tees" class="mobile-nav__link">Tops &amp; Knitwear ${ICONS.chevronRight}</a></li>
              <li><a href="shop.html?category=Trousers+%26+Skirts" class="mobile-nav__link">Trousers &amp; Skirts ${ICONS.chevronRight}</a></li>
              <li><a href="shop.html?category=Outerwear+%26+Blazers" class="mobile-nav__link">Coats &amp; Blazers ${ICONS.chevronRight}</a></li>
              <li><a href="shop.html?filter=new" class="mobile-nav__link">New Arrivals ${ICONS.chevronRight}</a></li>
              <li><a href="collections.html" class="mobile-nav__link">Collections ${ICONS.chevronRight}</a></li>
              <li><a href="journal.html" class="mobile-nav__link">Journal ${ICONS.chevronRight}</a></li>
              <li><a href="about.html" class="mobile-nav__link">About ${ICONS.chevronRight}</a></li>
            </ul>
          </div>
          <div class="mobile-nav__section">
            <p class="eyebrow" style="margin-bottom: var(--space-3);">Customer Care</p>
            <ul class="mobile-nav__sublist">
              <li><a href="account.html" class="mobile-nav__sublink">My Account</a></li>
              <li><a href="wishlist.html" class="mobile-nav__sublink">Wishlist</a></li>
              <li><a href="size-guide.html" class="mobile-nav__sublink">Size Guide</a></li>
              <li><a href="shipping.html" class="mobile-nav__sublink">Shipping &amp; Delivery</a></li>
              <li><a href="returns.html" class="mobile-nav__sublink">Returns &amp; Exchanges</a></li>
              <li><a href="contact.html" class="mobile-nav__sublink">Contact Us</a></li>
            </ul>
          </div>
        </div>
      </aside>

      <!-- Slide-In Shopping Bag Drawer -->
      <aside class="drawer drawer--right" id="bag-drawer" role="dialog" aria-modal="true" aria-label="Shopping bag" aria-hidden="true">
        <div class="drawer__header">
          <h2 class="drawer__title">${ICONS.bag} Your Bag <span class="caption" id="bag-drawer-count">(0 Items)</span></h2>
          <button type="button" class="drawer__close" id="bag-drawer-close" aria-label="Close shopping bag">${ICONS.close}</button>
        </div>
        <div class="shipping-meter" id="bag-shipping-meter"></div>
        <div class="drawer__body" id="bag-drawer-body"></div>
        <div class="drawer__footer" id="bag-drawer-footer"></div>
      </aside>

      <!-- Fullscreen Search Overlay -->
      <div class="search-overlay" id="search-overlay" role="dialog" aria-modal="true" aria-label="Search store" aria-hidden="true">
        <div class="search-overlay__top">
          <div class="container search-overlay__bar">
            ${ICONS.search}
            <label for="search-overlay-input" class="sr-only">Search women's garments, collections, or colours</label>
            <input type="search" id="search-overlay-input" class="search-overlay__input" placeholder="Search dresses, knitwear, trousers, fabrics, or colours..." autocomplete="off">
            <button type="button" id="search-overlay-clear" class="search-overlay__clear" style="visibility:hidden;">Clear</button>
            <button type="button" id="search-overlay-close" class="drawer__close" aria-label="Close search">${ICONS.close}</button>
          </div>
        </div>
        <div class="search-overlay__body">
          <div class="container">
            <div class="search-overlay__meta" id="search-overlay-meta"></div>
            <div id="search-overlay-results"></div>
          </div>
        </div>
      </div>`;
    }
    if (footerMount) {
      footerMount.innerHTML = `
      <footer class="site-footer">
        <div class="container">
          <div class="footer-grid">
            <div class="footer-brand">
              <a href="index.html" aria-label="${CONFIG.brand.name} Home" style="display:inline-block;">
                <img src="${CONFIG.brand.logoFull}" alt="${CONFIG.brand.name}" class="footer-brand__logo" width="67" height="54">
              </a>
              <p class="footer-brand__desc">
                Contemporary women&rsquo;s essentials and architectural tailoring designed for quiet longevity. Crafted in small batches from natural fibres.
              </p>
            </div>

            <div>
              <h2 class="footer-col__title">Shop</h2>
              <ul class="footer-col__list">
                <li><a href="shop.html?category=Dresses" class="footer-col__link">Dresses</a></li>
                <li><a href="shop.html?category=Tops+%26+Tees" class="footer-col__link">Tops &amp; Knitwear</a></li>
                <li><a href="shop.html?category=Trousers+%26+Skirts" class="footer-col__link">Trousers &amp; Skirts</a></li>
                <li><a href="shop.html?filter=new" class="footer-col__link">New Arrivals</a></li>
                <li><a href="collections.html" class="footer-col__link">Collections</a></li>
              </ul>
            </div>

            <div>
              <h2 class="footer-col__title">Customer Care</h2>
              <ul class="footer-col__list">
                <li><a href="contact.html" class="footer-col__link">Contact Us</a></li>
                <li><a href="faq.html" class="footer-col__link">FAQs</a></li>
                <li><a href="shipping.html" class="footer-col__link">Delivery Information</a></li>
                <li><a href="returns.html" class="footer-col__link">Returns &amp; Exchanges</a></li>
                <li><a href="size-guide.html" class="footer-col__link">Size Guide</a></li>
              </ul>
            </div>

            <div>
              <h2 class="footer-col__title">Company</h2>
              <ul class="footer-col__list">
                <li><a href="about.html" class="footer-col__link">About K\xC9VOR</a></li>
                <li><a href="journal.html" class="footer-col__link">Journal</a></li>
                <li><a href="privacy.html" class="footer-col__link">Privacy Policy</a></li>
                <li><a href="terms.html" class="footer-col__link">Terms &amp; Conditions</a></li>
              </ul>
            </div>

            <div class="footer-newsletter">
              <h2 class="footer-col__title">Stay Connected</h2>
              <p class="body-sm">Receive private invitations to seasonal drops, archival offers, and editorial notes.</p>
              <form class="footer-newsletter__form" id="footer-newsletter-form" novalidate>
                <label for="footer-newsletter-email" class="sr-only">Email address</label>
                <input type="email" id="footer-newsletter-email" class="footer-newsletter__input" placeholder="Enter your email" required>
                <button type="submit" class="footer-newsletter__btn">Join</button>
              </form>
              <div class="footer-socials" aria-label="Social media">
                <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" class="footer-socials__link">Instagram</a>
                <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" class="footer-socials__link">Facebook</a>
                <a href="https://tiktok.com" target="_blank" rel="noopener noreferrer" class="footer-socials__link">TikTok</a>
              </div>
            </div>
          </div>

          <div class="footer-bottom">
            <p>&copy; ${CONFIG.brand.copyrightYear} ${CONFIG.brand.name}. All rights reserved. Women&rsquo;s Ready-to-Wear &middot; ${CONFIG.currency.code}.</p>
            <div class="footer-payments" aria-label="Accepted payment methods">
              <span class="payment-pill">Visa</span>
              <span class="payment-pill">Mastercard</span>
              <span class="payment-pill">Amex</span>
              <span class="payment-pill">Bank Transfer</span>
              <span class="payment-pill">Cash on Delivery</span>
            </div>
          </div>
        </div>
      </footer>`;
    }
    const updateMobileIcons = () => {
      const isMobile = window.innerWidth <= 768;
      document.querySelectorAll(".nav-mobile-only").forEach((el) => {
        el.style.display = isMobile ? "inline-flex" : "none";
      });
    };
    updateMobileIcons();
    window.addEventListener("resize", updateMobileIcons);
    bindSharedEvents();
    Search.init();
    Cart.syncUI();
    Wishlist.syncUI();
  }
  function bindSharedEvents() {
    const annClose = document.getElementById("announcement-close");
    const annBar = document.getElementById("announcement-bar");
    if (annClose && annBar) {
      annClose.addEventListener("click", () => {
        annBar.classList.add("is-hidden");
        StorageService.set(CONFIG.storageKeys.announcementDismissed, true);
      });
    }
    const shopTrigger = document.getElementById("nav-shop-trigger");
    const megaMenu = document.getElementById("mega-menu");
    if (shopTrigger && megaMenu) {
      let closeTimer = null;
      const openMega = () => {
        clearTimeout(closeTimer);
        megaMenu.classList.add("is-open");
        megaMenu.setAttribute("aria-hidden", "false");
        shopTrigger.setAttribute("aria-expanded", "true");
      };
      const scheduleClose = () => {
        closeTimer = setTimeout(() => {
          megaMenu.classList.remove("is-open");
          megaMenu.setAttribute("aria-hidden", "true");
          shopTrigger.setAttribute("aria-expanded", "false");
        }, 180);
      };
      shopTrigger.addEventListener("mouseenter", openMega);
      shopTrigger.addEventListener("mouseleave", scheduleClose);
      megaMenu.addEventListener("mouseenter", openMega);
      megaMenu.addEventListener("mouseleave", scheduleClose);
    }
    const mobileOpen = document.getElementById("mobile-menu-open");
    const mobileClose = document.getElementById("mobile-menu-close");
    const mobileDrawer = document.getElementById("mobile-nav-drawer");
    const backdrop = document.getElementById("drawer-backdrop");
    const openMobileNav = () => {
      if (!mobileDrawer || !backdrop) return;
      mobileDrawer.classList.add("is-open");
      mobileDrawer.setAttribute("aria-hidden", "false");
      backdrop.classList.add("is-open");
      document.body.classList.add("no-scroll");
      if (mobileOpen) mobileOpen.setAttribute("aria-expanded", "true");
      trapFocus(mobileDrawer);
    };
    const closeMobileNav = () => {
      if (!mobileDrawer) return;
      mobileDrawer.classList.remove("is-open");
      mobileDrawer.setAttribute("aria-hidden", "true");
      if (mobileOpen) mobileOpen.setAttribute("aria-expanded", "false");
      if (backdrop && !document.querySelector(".drawer.is-open")) {
        backdrop.classList.remove("is-open");
        document.body.classList.remove("no-scroll");
      }
      releaseFocus();
    };
    if (mobileOpen) mobileOpen.addEventListener("click", openMobileNav);
    if (mobileClose) mobileClose.addEventListener("click", closeMobileNav);
    const bagOpen = document.getElementById("bag-drawer-open");
    const bagClose = document.getElementById("bag-drawer-close");
    if (bagOpen) bagOpen.addEventListener("click", () => Cart.openDrawer());
    if (bagClose) bagClose.addEventListener("click", () => Cart.closeDrawer());
    const searchOpen = document.getElementById("search-overlay-open");
    const searchClose = document.getElementById("search-overlay-close");
    if (searchOpen) searchOpen.addEventListener("click", () => Search.open());
    if (searchClose) searchClose.addEventListener("click", () => Search.close());
    if (backdrop) {
      backdrop.addEventListener("click", () => {
        closeMobileNav();
        Cart.closeDrawer();
        const filterDrawer = document.getElementById("filter-drawer");
        if (filterDrawer && filterDrawer.classList.contains("is-open")) {
          filterDrawer.classList.remove("is-open");
          filterDrawer.setAttribute("aria-hidden", "true");
        }
        backdrop.classList.remove("is-open");
        document.body.classList.remove("no-scroll");
        releaseFocus();
      });
    }
    document.addEventListener("keydown", (e) => {
      if (e.key !== "Escape") return;
      if (Search.isOpen) Search.close();
      if (Cart.isOpen) Cart.closeDrawer();
      if (mobileDrawer && mobileDrawer.classList.contains("is-open")) closeMobileNav();
      const filterDrawer = document.getElementById("filter-drawer");
      if (filterDrawer && filterDrawer.classList.contains("is-open")) {
        filterDrawer.classList.remove("is-open");
        filterDrawer.setAttribute("aria-hidden", "true");
        if (backdrop) backdrop.classList.remove("is-open");
        document.body.classList.remove("no-scroll");
        releaseFocus();
      }
      document.querySelectorAll(".modal.is-open").forEach((m) => {
        m.classList.remove("is-open");
        m.setAttribute("aria-hidden", "true");
        document.body.classList.remove("no-scroll");
        releaseFocus();
      });
    });
    document.addEventListener("click", (e) => {
      const incBtn = e.target.closest("[data-bag-inc]");
      if (incBtn) {
        Cart.updateQuantity(incBtn.getAttribute("data-bag-inc"), 1);
        return;
      }
      const decBtn = e.target.closest("[data-bag-dec]");
      if (decBtn) {
        Cart.updateQuantity(decBtn.getAttribute("data-bag-dec"), -1);
        return;
      }
      const remBtn = e.target.closest("[data-bag-remove]");
      if (remBtn) {
        Cart.removeItem(remBtn.getAttribute("data-bag-remove"));
        return;
      }
      const moveWishBtn = e.target.closest("[data-bag-move-wishlist]");
      if (moveWishBtn) {
        const key = moveWishBtn.getAttribute("data-bag-move-wishlist");
        const item = Cart.getItems().find((i) => i.key === key);
        if (item) {
          Wishlist.add(item.productId, { silent: true });
          Cart.removeItem(key);
          showToast(`Moved ${item.name} to your wishlist.`);
        }
        return;
      }
      const wishBtn = e.target.closest("[data-wishlist-toggle]");
      if (wishBtn) {
        e.preventDefault();
        e.stopPropagation();
        Wishlist.toggle(wishBtn.getAttribute("data-wishlist-toggle"), wishBtn);
      }
    });
    document.querySelectorAll("#footer-newsletter-form, #home-newsletter-form").forEach((form) => {
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const input = form.querySelector('input[type="email"]');
        const email = input ? input.value.trim() : "";
        if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
          showToast("Please enter a valid email address.", { type: "error" });
          return;
        }
        input.value = "";
        showToast("Welcome to K\xC9VOR. Use code WELCOME15 at checkout for 15% off.", { type: "success", duration: 4500 });
      });
    });
  }

  // js/modules/products.js
  function renderProductCard(product) {
    const isWishlisted = Wishlist.has(product.id);
    const totalStock = ProductService.getTotalStock(product);
    const defaultColour = product.colours[0] || { name: "Default", hex: "#171717", image: product.primaryImage };
    const badgesHtml = `
    <div class="product-card__badges">
      ${product.discountPercentage > 0 ? `<span class="badge badge--discount">&minus;${product.discountPercentage}%</span>` : ""}
      ${product.isNewArrival && product.discountPercentage === 0 ? `<span class="badge badge--new">New</span>` : ""}
      ${totalStock <= 0 ? `<span class="badge badge--soldout">Sold Out</span>` : ""}
    </div>`;
    const quickAddSizesHtml = product.sizes.map((size) => {
      const stock = ProductService.getVariantStock(product, defaultColour.name, size);
      return `<button type="button" class="quickadd__size-btn" data-quickadd-size="${escapeHtml(size)}"${stock <= 0 ? " disabled" : ""}>${escapeHtml(size)}</button>`;
    }).join("");
    const swatchesHtml = product.colours.map(
      (c, idx) => `
      <button
        type="button"
        class="swatch-dot ${idx === 0 ? "is-active" : ""}"
        style="background-color:${escapeHtml(c.hex)};"
        title="${escapeHtml(c.name)}"
        aria-label="Select colour ${escapeHtml(c.name)}"
        aria-pressed="${idx === 0 ? "true" : "false"}"
        data-swatch-colour="${escapeHtml(c.name)}"
        data-swatch-image="${escapeHtml(c.image || product.primaryImage)}"
      ></button>`
    ).join("");
    return `
    <article class="product-card" data-product-id="${escapeHtml(product.id)}" data-active-colour="${escapeHtml(defaultColour.name)}">
      <div class="product-card__media">
        ${badgesHtml}
        <button
          type="button"
          class="product-card__wishlist ${isWishlisted ? "is-active" : ""}"
          data-wishlist-toggle="${escapeHtml(product.id)}"
          aria-label="${isWishlisted ? "Remove from wishlist" : "Add to wishlist"}"
          aria-pressed="${isWishlisted ? "true" : "false"}"
        >${ICONS.heart}</button>

        <a href="product.html?slug=${encodeURIComponent(product.slug)}" aria-label="${escapeHtml(product.name)}">
          <img
            class="product-card__img product-card__img--primary"
            src="${escapeHtml(product.primaryImage)}"
            alt="${escapeHtml(product.name)}"
            loading="lazy"
            width="900"
            height="1125"
            onerror="this.src='${FALLBACK_SVG_DATA}'"
          >
          ${product.secondaryImage ? `<img
                  class="product-card__img product-card__img--secondary"
                  src="${escapeHtml(product.secondaryImage)}"
                  alt=""
                  loading="lazy"
                  width="900"
                  height="1125"
                  onerror="this.style.display='none'"
                >` : ""}
        </a>

        ${totalStock > 0 ? `<div class="product-card__quickadd" aria-label="Quick add size">
                <span class="quickadd__label">Quick Add</span>
                <div class="quickadd__sizes">${quickAddSizesHtml}</div>
              </div>` : ""}
      </div>

      <div class="product-card__info">
        <div class="product-card__rating" aria-label="Rated ${product.rating} out of 5 based on ${product.reviewCount} reviews">
          ${renderStars(product.rating)}
          <span>(${product.reviewCount})</span>
        </div>

        <a href="product.html?slug=${encodeURIComponent(product.slug)}" class="product-card__title">
          ${escapeHtml(product.name)}
        </a>

        <div class="product-card__price-row">
          <span>${formatPrice(product.price)}</span>
          ${product.originalPrice ? `<span class="product-card__price-original">${formatPrice(product.originalPrice)}</span>` : ""}
        </div>

        <div class="product-card__swatches" role="group" aria-label="Available colours">
          ${swatchesHtml}
        </div>
      </div>
    </article>`;
  }
  function renderProductGrid(container, products, { emptyHtml = "" } = {}) {
    if (!container) return;
    if (!products || products.length === 0) {
      container.innerHTML = emptyHtml || `<div class="empty-state" style="grid-column: 1 / -1;">
        <h3 class="empty-state__title">No pieces match your selection</h3>
        <p class="empty-state__text">Try broadening your filters or clearing active selections to explore the full catalogue.</p>
        <button type="button" class="btn btn--secondary btn--sm" data-reset-filters>Reset All Filters</button>
      </div>`;
      return;
    }
    container.innerHTML = products.map((p) => renderProductCard(p)).join("");
  }
  var cardDelegationInitialized = false;
  function initProductCardInteractions() {
    if (cardDelegationInitialized) return;
    cardDelegationInitialized = true;
    document.addEventListener("click", (event) => {
      const swatchBtn = event.target.closest(".swatch-dot[data-swatch-colour]");
      if (swatchBtn) {
        event.preventDefault();
        event.stopPropagation();
        const card = swatchBtn.closest(".product-card");
        if (!card) return;
        const productId = card.getAttribute("data-product-id");
        const colourName = swatchBtn.getAttribute("data-swatch-colour");
        const nextImg = swatchBtn.getAttribute("data-swatch-image");
        card.setAttribute("data-active-colour", colourName);
        card.querySelectorAll(".swatch-dot").forEach((dot) => {
          const active = dot === swatchBtn;
          dot.classList.toggle("is-active", active);
          dot.setAttribute("aria-pressed", String(active));
        });
        const primaryImg = card.querySelector(".product-card__img--primary");
        if (primaryImg && nextImg) {
          primaryImg.src = nextImg;
        }
        const product = ProductService.getProductById(productId);
        if (product) {
          card.querySelectorAll(".quickadd__size-btn").forEach((sizeBtn) => {
            const sz = sizeBtn.getAttribute("data-quickadd-size");
            const stock = ProductService.getVariantStock(product, colourName, sz);
            sizeBtn.disabled = stock <= 0;
          });
        }
        return;
      }
      const quickAddBtn = event.target.closest(".quickadd__size-btn[data-quickadd-size]");
      if (quickAddBtn && !quickAddBtn.disabled) {
        event.preventDefault();
        event.stopPropagation();
        const card = quickAddBtn.closest(".product-card");
        if (!card) return;
        const productId = card.getAttribute("data-product-id");
        const colourName = card.getAttribute("data-active-colour");
        const size = quickAddBtn.getAttribute("data-quickadd-size");
        Cart.addItem(productId, colourName, size, 1, { openDrawer: true });
      }
    });
  }

  // js/modules/filters.js
  var SORT_LABELS = {
    recommended: "Recommended",
    newest: "Newest arrivals",
    "price-asc": "Price: Low to High",
    "price-desc": "Price: High to Low",
    bestselling: "Best selling",
    rating: "Highest rated"
  };
  var ShopFilterController = class {
    constructor() {
      this.allProducts = ProductService.getAllProductsSync();
      this.maxCataloguePrice = Math.max(...this.allProducts.map((p) => p.price), 39e3);
      this.state = {
        tab: "all",
        // all | Dresses | Tops | Tailoring | new | Accessories
        silhouettes: [],
        categories: [],
        collections: [],
        sizes: [],
        colours: [],
        maxPrice: this.maxCataloguePrice,
        inStockOnly: false,
        discountedOnly: false,
        newArrivalsOnly: false,
        query: "",
        sort: "recommended"
      };
    }
    init() {
      this.gridEl = document.getElementById("shop-product-grid");
      if (!this.gridEl) return;
      this.hydrateFromUrl();
      this.renderFilterDrawerControls();
      this.bindEvents();
      this.applyAndRender();
    }
    hydrateFromUrl() {
      const silhouette = getQueryParam("silhouette");
      const category = getQueryParam("category");
      const collection = getQueryParam("collection");
      const filter = getQueryParam("filter");
      const q = getQueryParam("q");
      const sort = getQueryParam("sort");
      if (silhouette) {
        this.state.silhouettes = silhouette.split(",").filter(Boolean);
      }
      if (category) {
        this.state.categories = category.split(",").filter(Boolean);
        this.syncTabFromState();
      }
      if (collection) {
        this.state.collections = collection.split(",").filter(Boolean);
      }
      if (filter === "new") {
        this.state.tab = "new";
        this.state.newArrivalsOnly = true;
      }
      if (filter === "sale") {
        this.state.discountedOnly = true;
      }
      if (q) {
        this.state.query = q;
      }
      if (sort && SORT_LABELS[sort]) {
        this.state.sort = sort;
      }
    }
    getActiveFilterCount() {
      let count = 0;
      count += this.state.silhouettes.length;
      count += this.state.categories.length;
      count += this.state.collections.length;
      count += this.state.sizes.length;
      count += this.state.colours.length;
      if (this.state.maxPrice < this.maxCataloguePrice) count += 1;
      if (this.state.inStockOnly) count += 1;
      if (this.state.discountedOnly) count += 1;
      if (this.state.newArrivalsOnly) count += 1;
      if (this.state.query) count += 1;
      return count;
    }
    renderFilterDrawerControls() {
      const body = document.getElementById("filter-drawer-body");
      if (!body) return;
      const silhouettes = ["Tailored", "Relaxed", "Fluid", "Oversized"];
      const categories = [...new Set(this.allProducts.map((p) => p.category))].sort();
      const collections = [...new Set(this.allProducts.map((p) => p.collection))].sort();
      const sizes = ["XS", "S", "M", "L", "XL", "36", "37", "38", "39", "40", "One Size"];
      const colourMap = /* @__PURE__ */ new Map();
      this.allProducts.forEach((p) => {
        p.colours.forEach((c) => {
          if (!colourMap.has(c.name)) colourMap.set(c.name, c.hex);
        });
      });
      body.innerHTML = `
      <div class="filter-group is-open">
        <button type="button" class="filter-group__trigger" aria-expanded="true">
          <span>Category</span>
          <span class="filter-group__icon">${ICONS.chevronDown}</span>
        </button>
        <div class="filter-group__content">
          <div class="filter-options">
            ${categories.map(
        (cat) => `
              <label class="filter-checkbox">
                <input type="checkbox" name="filter-category" value="${escapeHtml(cat)}" ${this.state.categories.includes(cat) ? "checked" : ""}>
                <span>${escapeHtml(cat)}</span>
              </label>`
      ).join("")}
          </div>
        </div>
      </div>

      <div class="filter-group is-open">
        <button type="button" class="filter-group__trigger" aria-expanded="true">
          <span>Silhouette &amp; Fit</span>
          <span class="filter-group__icon">${ICONS.chevronDown}</span>
        </button>
        <div class="filter-group__content">
          <div class="filter-options">
            ${silhouettes.map(
        (s) => `
              <label class="filter-checkbox">
                <input type="checkbox" name="filter-silhouette" value="${escapeHtml(s)}" ${this.state.silhouettes.includes(s) ? "checked" : ""}>
                <span>${escapeHtml(s)}</span>
              </label>`
      ).join("")}
          </div>
        </div>
      </div>

      <div class="filter-group">
        <button type="button" class="filter-group__trigger" aria-expanded="false">
          <span>Collection</span>
          <span class="filter-group__icon">${ICONS.chevronDown}</span>
        </button>
        <div class="filter-group__content">
          <div class="filter-options">
            ${collections.map(
        (col) => `
              <label class="filter-checkbox">
                <input type="checkbox" name="filter-collection" value="${escapeHtml(col)}" ${this.state.collections.includes(col) ? "checked" : ""}>
                <span>${escapeHtml(col)}</span>
              </label>`
      ).join("")}
          </div>
        </div>
      </div>

      <div class="filter-group is-open">
        <button type="button" class="filter-group__trigger" aria-expanded="true">
          <span>Price Range</span>
          <span class="filter-group__icon">${ICONS.chevronDown}</span>
        </button>
        <div class="filter-group__content">
          <div class="price-range">
            <div class="price-range__values">
              <span>${formatPrice(0)}</span>
              <strong id="filter-price-display">Up to ${formatPrice(this.state.maxPrice)}</strong>
            </div>
            <input type="range" id="filter-price-slider" class="price-range__slider" min="3000" max="${this.maxCataloguePrice}" step="500" value="${this.state.maxPrice}">
          </div>
        </div>
      </div>

      <div class="filter-group">
        <button type="button" class="filter-group__trigger" aria-expanded="false">
          <span>Size</span>
          <span class="filter-group__icon">${ICONS.chevronDown}</span>
        </button>
        <div class="filter-group__content">
          <div class="filter-size-grid">
            ${sizes.map(
        (sz) => `
              <button type="button" class="filter-size-btn ${this.state.sizes.includes(sz) ? "is-active" : ""}" data-filter-size="${escapeHtml(sz)}">${escapeHtml(sz)}</button>`
      ).join("")}
          </div>
        </div>
      </div>

      <div class="filter-group">
        <button type="button" class="filter-group__trigger" aria-expanded="false">
          <span>Colour</span>
          <span class="filter-group__icon">${ICONS.chevronDown}</span>
        </button>
        <div class="filter-group__content">
          <div class="filter-colour-grid">
            ${Array.from(colourMap.entries()).map(
        ([name, hex]) => `
              <button type="button" class="filter-colour-item ${this.state.colours.includes(name) ? "is-active" : ""}" data-filter-colour="${escapeHtml(name)}">
                <span class="filter-colour-swatch" style="background-color:${escapeHtml(hex)};"></span>
                <span>${escapeHtml(name)}</span>
              </button>`
      ).join("")}
          </div>
        </div>
      </div>

      <div class="filter-group is-open">
        <button type="button" class="filter-group__trigger" aria-expanded="true">
          <span>Availability &amp; Highlights</span>
          <span class="filter-group__icon">${ICONS.chevronDown}</span>
        </button>
        <div class="filter-group__content">
          <div class="filter-options">
            <label class="filter-checkbox">
              <input type="checkbox" id="filter-instock" ${this.state.inStockOnly ? "checked" : ""}>
              <span>In Stock Only</span>
            </label>
            <label class="filter-checkbox">
              <input type="checkbox" id="filter-discounted" ${this.state.discountedOnly ? "checked" : ""}>
              <span>Discounted Items</span>
            </label>
            <label class="filter-checkbox">
              <input type="checkbox" id="filter-newarrivals" ${this.state.newArrivalsOnly ? "checked" : ""}>
              <span>New Arrivals</span>
            </label>
          </div>
        </div>
      </div>`;
    }
    bindEvents() {
      document.querySelectorAll(".shop-tab[data-shop-tab]").forEach((tab) => {
        tab.addEventListener("click", () => {
          const val = tab.getAttribute("data-shop-tab");
          this.state.tab = val;
          this.state.silhouettes = [];
          this.state.categories = [];
          this.state.newArrivalsOnly = false;
          this.state.query = "";
          if (val === "Dresses") {
            this.state.categories = ["Dresses"];
          } else if (val === "Tops") {
            this.state.categories = ["Tops & Tees", "Blouses & Shirts", "Knitwear & Sweatshirts"];
          } else if (val === "Tailoring") {
            this.state.categories = ["Outerwear & Blazers", "Trousers & Skirts", "Denim"];
          } else if (val === "new") {
            this.state.newArrivalsOnly = true;
          } else if (val === "Accessories") {
            this.state.categories = ["Accessories", "Sneakers"];
          }
          this.renderFilterDrawerControls();
          this.applyAndRender();
        });
      });
      const sortDropdown = document.getElementById("sort-dropdown");
      const sortTrigger = document.getElementById("sort-trigger");
      if (sortDropdown && sortTrigger) {
        sortTrigger.addEventListener("click", (e) => {
          e.stopPropagation();
          const open = sortDropdown.classList.toggle("is-open");
          sortTrigger.setAttribute("aria-expanded", String(open));
        });
        document.addEventListener("click", () => {
          sortDropdown.classList.remove("is-open");
          sortTrigger.setAttribute("aria-expanded", "false");
        });
        sortDropdown.querySelectorAll("[data-sort-value]").forEach((opt) => {
          opt.addEventListener("click", () => {
            this.state.sort = opt.getAttribute("data-sort-value");
            sortDropdown.classList.remove("is-open");
            this.applyAndRender();
          });
        });
      }
      const openBtn = document.getElementById("filter-drawer-open");
      const closeBtn = document.getElementById("filter-drawer-close");
      const applyBtn = document.getElementById("filter-apply-btn");
      const clearBtn = document.getElementById("filter-clear-btn");
      const drawer = document.getElementById("filter-drawer");
      const backdrop = document.getElementById("drawer-backdrop");
      const openDrawer = () => {
        if (!drawer || !backdrop) return;
        this.renderFilterDrawerControls();
        drawer.classList.add("is-open");
        drawer.setAttribute("aria-hidden", "false");
        backdrop.classList.add("is-open");
        document.body.classList.add("no-scroll");
        trapFocus(drawer);
      };
      const closeDrawer = () => {
        if (!drawer) return;
        drawer.classList.remove("is-open");
        drawer.setAttribute("aria-hidden", "true");
        if (backdrop && !document.querySelector(".drawer.is-open")) {
          backdrop.classList.remove("is-open");
          document.body.classList.remove("no-scroll");
        }
        releaseFocus();
      };
      if (openBtn) openBtn.addEventListener("click", openDrawer);
      if (closeBtn) closeBtn.addEventListener("click", closeDrawer);
      if (applyBtn) {
        applyBtn.addEventListener("click", () => {
          this.applyAndRender();
          closeDrawer();
        });
      }
      if (clearBtn) {
        clearBtn.addEventListener("click", () => this.resetAll());
      }
      const drawerBody = document.getElementById("filter-drawer-body");
      if (drawerBody) {
        drawerBody.addEventListener("change", (e) => {
          const target = e.target;
          if (target.name === "filter-silhouette") {
            this.state.silhouettes = this.getCheckedValues(drawerBody, "filter-silhouette");
            this.applyAndRender();
          } else if (target.name === "filter-category") {
            this.state.categories = this.getCheckedValues(drawerBody, "filter-category");
            this.syncTabFromState();
            this.applyAndRender();
          } else if (target.name === "filter-collection") {
            this.state.collections = this.getCheckedValues(drawerBody, "filter-collection");
            this.applyAndRender();
          } else if (target.id === "filter-instock") {
            this.state.inStockOnly = target.checked;
            this.applyAndRender();
          } else if (target.id === "filter-discounted") {
            this.state.discountedOnly = target.checked;
            this.applyAndRender();
          } else if (target.id === "filter-newarrivals") {
            this.state.newArrivalsOnly = target.checked;
            this.syncTabFromState();
            this.applyAndRender();
          }
        });
        drawerBody.addEventListener("input", (e) => {
          if (e.target.id === "filter-price-slider") {
            this.state.maxPrice = Number(e.target.value);
            const display = document.getElementById("filter-price-display");
            if (display) display.textContent = `Up to ${formatPrice(this.state.maxPrice)}`;
            this.applyAndRender();
          }
        });
        drawerBody.addEventListener("click", (e) => {
          const sizeBtn = e.target.closest("[data-filter-size]");
          if (sizeBtn) {
            const sz = sizeBtn.getAttribute("data-filter-size");
            if (this.state.sizes.includes(sz)) {
              this.state.sizes = this.state.sizes.filter((x) => x !== sz);
              sizeBtn.classList.remove("is-active");
            } else {
              this.state.sizes.push(sz);
              sizeBtn.classList.add("is-active");
            }
            this.applyAndRender();
            return;
          }
          const colBtn = e.target.closest("[data-filter-colour]");
          if (colBtn) {
            const col = colBtn.getAttribute("data-filter-colour");
            if (this.state.colours.includes(col)) {
              this.state.colours = this.state.colours.filter((x) => x !== col);
              colBtn.classList.remove("is-active");
            } else {
              this.state.colours.push(col);
              colBtn.classList.add("is-active");
            }
            this.applyAndRender();
          }
        });
      }
      document.addEventListener("click", (e) => {
        if (e.target.closest("[data-reset-filters]")) {
          this.resetAll();
          return;
        }
        const chip = e.target.closest("[data-remove-chip]");
        if (chip) {
          const [type, val] = chip.getAttribute("data-remove-chip").split("::");
          this.removeSingleFilter(type, val);
        }
      });
    }
    getCheckedValues(root, name) {
      return Array.from(root.querySelectorAll(`input[name="${name}"]:checked`)).map((el) => el.value);
    }
    syncTabFromState() {
      const cats = this.state.categories;
      if (cats.length === 1 && cats[0] === "Dresses" && !this.state.newArrivalsOnly) {
        this.state.tab = "Dresses";
      } else if (cats.length > 0 && cats.every((c) => ["Tops & Tees", "Blouses & Shirts", "Knitwear & Sweatshirts"].includes(c)) && !this.state.newArrivalsOnly) {
        this.state.tab = "Tops";
      } else if (cats.length > 0 && cats.every((c) => ["Outerwear & Blazers", "Trousers & Skirts", "Denim"].includes(c)) && !this.state.newArrivalsOnly) {
        this.state.tab = "Tailoring";
      } else if (cats.length > 0 && cats.every((c) => ["Accessories", "Sneakers"].includes(c)) && !this.state.newArrivalsOnly) {
        this.state.tab = "Accessories";
      } else if (this.state.newArrivalsOnly && cats.length === 0) {
        this.state.tab = "new";
      } else {
        this.state.tab = "all";
      }
    }
    removeSingleFilter(type, val) {
      if (type === "silhouette") this.state.silhouettes = this.state.silhouettes.filter((x) => x !== val);
      if (type === "category") this.state.categories = this.state.categories.filter((x) => x !== val);
      if (type === "collection") this.state.collections = this.state.collections.filter((x) => x !== val);
      if (type === "size") this.state.sizes = this.state.sizes.filter((x) => x !== val);
      if (type === "colour") this.state.colours = this.state.colours.filter((x) => x !== val);
      if (type === "price") this.state.maxPrice = this.maxCataloguePrice;
      if (type === "instock") this.state.inStockOnly = false;
      if (type === "discounted") this.state.discountedOnly = false;
      if (type === "new") this.state.newArrivalsOnly = false;
      if (type === "query") this.state.query = "";
      this.syncTabFromState();
      this.renderFilterDrawerControls();
      this.applyAndRender();
    }
    resetAll() {
      this.state = {
        tab: "all",
        silhouettes: [],
        categories: [],
        collections: [],
        sizes: [],
        colours: [],
        maxPrice: this.maxCataloguePrice,
        inStockOnly: false,
        discountedOnly: false,
        newArrivalsOnly: false,
        query: "",
        sort: this.state.sort
      };
      this.renderFilterDrawerControls();
      this.applyAndRender();
    }
    getFilteredAndSortedProducts() {
      let list = [...this.allProducts];
      if (this.state.query) {
        list = ProductService.searchProducts(this.state.query);
      }
      if (this.state.silhouettes.length > 0) {
        list = list.filter((p) => this.state.silhouettes.includes(p.silhouette));
      }
      if (this.state.categories.length > 0) {
        list = list.filter((p) => this.state.categories.includes(p.category));
      }
      if (this.state.collections.length > 0) {
        list = list.filter((p) => this.state.collections.includes(p.collection));
      }
      if (this.state.sizes.length > 0) {
        list = list.filter(
          (p) => this.state.sizes.some((sz) => p.variants.some((v) => v.size === sz && v.stock > 0))
        );
      }
      if (this.state.colours.length > 0) {
        list = list.filter((p) => p.colours.some((c) => this.state.colours.includes(c.name)));
      }
      if (this.state.maxPrice < this.maxCataloguePrice) {
        list = list.filter((p) => p.price <= this.state.maxPrice);
      }
      if (this.state.inStockOnly) {
        list = list.filter((p) => ProductService.getTotalStock(p) > 0);
      }
      if (this.state.discountedOnly) {
        list = list.filter((p) => p.discountPercentage > 0);
      }
      if (this.state.newArrivalsOnly) {
        list = list.filter((p) => p.isNewArrival);
      }
      switch (this.state.sort) {
        case "newest":
          list.sort((a, b) => Number(b.isNewArrival) - Number(a.isNewArrival) || b.id.localeCompare(a.id));
          break;
        case "price-asc":
          list.sort((a, b) => a.price - b.price);
          break;
        case "price-desc":
          list.sort((a, b) => b.price - a.price);
          break;
        case "bestselling":
          list.sort((a, b) => Number(b.isBestSeller) - Number(a.isBestSeller) || b.reviewCount - a.reviewCount);
          break;
        case "rating":
          list.sort((a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount);
          break;
        default:
          break;
      }
      return list;
    }
    renderActiveChips() {
      const chipsEl = document.getElementById("active-filter-chips");
      if (!chipsEl) return;
      const chips = [];
      this.state.categories.forEach((v) => chips.push({ type: "category", val: v, label: v }));
      this.state.silhouettes.forEach((v) => chips.push({ type: "silhouette", val: v, label: `${v} Fit` }));
      this.state.collections.forEach((v) => chips.push({ type: "collection", val: v, label: v }));
      this.state.sizes.forEach((v) => chips.push({ type: "size", val: v, label: `Size ${v}` }));
      this.state.colours.forEach((v) => chips.push({ type: "colour", val: v, label: v }));
      if (this.state.maxPrice < this.maxCataloguePrice) {
        chips.push({ type: "price", val: "max", label: `Under ${formatPrice(this.state.maxPrice)}` });
      }
      if (this.state.inStockOnly) chips.push({ type: "instock", val: "1", label: "In Stock" });
      if (this.state.discountedOnly) chips.push({ type: "discounted", val: "1", label: "Discounted" });
      if (this.state.newArrivalsOnly) chips.push({ type: "new", val: "1", label: "New Arrivals" });
      if (this.state.query) chips.push({ type: "query", val: this.state.query, label: `Search: "${this.state.query}"` });
      if (chips.length === 0) {
        chipsEl.innerHTML = "";
        return;
      }
      chipsEl.innerHTML = chips.map(
        (c) => `
        <button type="button" class="filter-chip" data-remove-chip="${escapeHtml(c.type)}::${escapeHtml(c.val)}" aria-label="Remove filter ${escapeHtml(c.label)}">
          <span>${escapeHtml(c.label)}</span>
          <span aria-hidden="true">&times;</span>
        </button>`
      ).join("") + `<button type="button" class="filter-chip__clear-all" data-reset-filters>Clear all</button>`;
    }
    applyAndRender() {
      const filtered = this.getFilteredAndSortedProducts();
      document.querySelectorAll(".shop-tab[data-shop-tab]").forEach((tab) => {
        const active = tab.getAttribute("data-shop-tab") === this.state.tab;
        tab.classList.toggle("is-active", active);
        tab.setAttribute("aria-selected", String(active));
      });
      const sortLabel = document.getElementById("sort-current-label");
      if (sortLabel) sortLabel.textContent = this.state.sort === "recommended" ? "Sort by" : SORT_LABELS[this.state.sort];
      document.querySelectorAll("[data-sort-value]").forEach((opt) => {
        opt.classList.toggle("is-active", opt.getAttribute("data-sort-value") === this.state.sort);
      });
      const count = this.getActiveFilterCount();
      const badge = document.getElementById("filter-active-count");
      if (badge) {
        badge.textContent = count > 0 ? String(count) : "";
        badge.setAttribute("data-count", String(count));
      }
      const drawerCount = document.getElementById("filter-drawer-match-count");
      if (drawerCount) {
        drawerCount.textContent = `View ${filtered.length} ${filtered.length === 1 ? "Piece" : "Pieces"}`;
      }
      const resultsMeta = document.getElementById("shop-results-count");
      if (resultsMeta) {
        resultsMeta.textContent = `Showing ${filtered.length} of ${this.allProducts.length} pieces`;
      }
      this.renderActiveChips();
      renderProductGrid(this.gridEl, filtered);
      setQueryParams({
        silhouette: this.state.silhouettes.length ? this.state.silhouettes : null,
        category: this.state.categories.length ? this.state.categories : null,
        collection: this.state.collections.length ? this.state.collections : null,
        filter: this.state.newArrivalsOnly ? "new" : this.state.discountedOnly ? "sale" : null,
        q: this.state.query || null,
        sort: this.state.sort !== "recommended" ? this.state.sort : null
      });
    }
  };

  // js/modules/variants.js
  function initProductDetailsPage() {
    const mount = document.getElementById("pdp-mount");
    if (!mount) return;
    const slug = getQueryParam("slug");
    const product = ProductService.getProductBySlug(slug);
    if (!product) return;
    document.title = `${product.name} \u2014 ${CONFIG.brand.name}`;
    document.body.classList.add("has-sticky-pdp");
    injectProductStructuredData(product);
    const recentIds = StorageService.get(CONFIG.storageKeys.recentlyViewed, []);
    const nextRecent = [product.id, ...recentIds.filter((id) => id !== product.id)].slice(0, 8);
    StorageService.set(CONFIG.storageKeys.recentlyViewed, nextRecent);
    let activeColour = product.colours[0] || { name: "Default", hex: "#171717", image: product.primaryImage };
    let activeSize = product.sizes.find((s) => ProductService.getVariantStock(product, activeColour.name, s) > 0) || product.sizes[0];
    let quantity = 1;
    let galleryImages = buildGallery(product, activeColour);
    let activeImageIdx = 0;
    const bcMount = document.getElementById("pdp-breadcrumbs");
    if (bcMount) {
      bcMount.innerHTML = `
      <a href="index.html">Home</a>
      <span class="breadcrumbs__sep">/</span>
      <a href="shop.html">Shop</a>
      <span class="breadcrumbs__sep">/</span>
      <a href="shop.html?category=${encodeURIComponent(product.category)}">${escapeHtml(product.category)}</a>
      <span class="breadcrumbs__sep">/</span>
      <span class="breadcrumbs__current">${escapeHtml(product.name)}</span>`;
    }
    const renderPDP = () => {
      const stock = ProductService.getVariantStock(product, activeColour.name, activeSize);
      if (quantity > stock && stock > 0) quantity = stock;
      if (quantity < 1) quantity = 1;
      const isWishlisted = Wishlist.has(product.id);
      const stockText = stock <= 0 ? `<span class="stock-dot stock-dot--out"></span> Out of stock in ${escapeHtml(activeColour.name)} / ${escapeHtml(activeSize)}` : stock <= 4 ? `<span class="stock-dot stock-dot--low"></span> Low stock \u2014 only ${stock} remaining` : `<span class="stock-dot"></span> In stock (${stock} available) \u2014 ready to dispatch`;
      mount.innerHTML = `
      <div class="pdp-layout">
        <!-- Left: Vertical Thumbnails + Main 4:5 Zoomable Stage -->
        <div class="pdp-gallery">
          <div class="pdp-thumbs" role="tablist" aria-label="Product views">
            ${galleryImages.map(
        (src, idx) => `
              <button type="button" class="pdp-thumb ${idx === activeImageIdx ? "is-active" : ""}" data-pdp-thumb="${idx}" aria-label="View image ${idx + 1}" aria-selected="${idx === activeImageIdx}">
                <img src="${escapeHtml(src)}" alt="${escapeHtml(product.name)} view ${idx + 1}" onerror="this.src='${FALLBACK_SVG_DATA}'">
              </button>`
      ).join("")}
          </div>

          <div class="pdp-stage" id="pdp-stage">
            <img class="pdp-stage__img" id="pdp-main-img" src="${escapeHtml(galleryImages[activeImageIdx])}" alt="${escapeHtml(product.name)} in ${escapeHtml(activeColour.name)}" onerror="this.src='${FALLBACK_SVG_DATA}'">
            <button type="button" class="pdp-stage__fullscreen" id="pdp-fullscreen-btn" aria-label="Open fullscreen viewer">${ICONS.expand}</button>
          </div>
        </div>

        <!-- Right: Product Info (Inspired by Reference Image 4) -->
        <div class="pdp-info">
          <p class="pdp-collection">${escapeHtml(product.collection)} &middot; ${escapeHtml(product.category)}</p>

          <div class="pdp-header">
            <h1 class="pdp-title">${escapeHtml(product.name)}</h1>
            <div class="pdp-price-block">
              <div class="pdp-price">${formatPrice(product.price)}</div>
              ${product.originalPrice ? `<span class="pdp-price-original">${formatPrice(product.originalPrice)}</span>` : ""}
            </div>
          </div>

          <div class="pdp-rating-row">
            ${renderStars(product.rating)}
            <span>${product.rating.toFixed(1)} (${product.reviewCount} reviews)</span>
            ${product.discountPercentage > 0 ? `<span class="badge badge--discount">Save ${product.discountPercentage}%</span>` : ""}
          </div>

          <p class="pdp-desc">${escapeHtml(product.description)}</p>

          <!-- Colour Selection -->
          <div class="pdp-selector-row">
            <div class="pdp-swatches" role="group" aria-label="Select colour">
              ${product.colours.map(
        (c) => `
                <button
                  type="button"
                  class="pdp-swatch ${c.name === activeColour.name ? "is-active" : ""}"
                  style="background-color:${escapeHtml(c.hex)};"
                  title="${escapeHtml(c.name)}"
                  aria-label="Colour ${escapeHtml(c.name)}"
                  aria-pressed="${c.name === activeColour.name}"
                  data-pdp-colour="${escapeHtml(c.name)}"
                ></button>`
      ).join("")}
            </div>
            <span class="pdp-colour-name">${escapeHtml(activeColour.name)}</span>
          </div>

          <!-- Size Selection -->
          <div class="pdp-selector-row">
            <div class="pdp-sizes" role="group" aria-label="Select size">
              ${product.sizes.map((sz) => {
        const szStock = ProductService.getVariantStock(product, activeColour.name, sz);
        return `<button type="button" class="pdp-size-btn ${sz === activeSize ? "is-active" : ""}" data-pdp-size="${escapeHtml(sz)}"${szStock <= 0 ? " disabled" : ""}>${escapeHtml(sz)}</button>`;
      }).join("")}
            </div>
            <button type="button" class="pdp-size-guide-btn" id="open-size-guide-modal">Size guide</button>
          </div>

          <p class="pdp-fit-note">${escapeHtml(product.fitNote || "True to size. Designed for an effortless modern drape.")}</p>
          <p class="pdp-stock-line">${stockText}</p>

          <!-- Purchase Controls -->
          <div class="pdp-purchase">
            <div class="pdp-cta-row">
              <div class="qty-stepper pdp-qty" aria-label="Quantity">
                <button type="button" class="qty-stepper__btn" id="pdp-qty-dec" aria-label="Decrease quantity"${quantity <= 1 ? " disabled" : ""}>&minus;</button>
                <span class="qty-stepper__value" id="pdp-qty-val">${quantity}</span>
                <button type="button" class="qty-stepper__btn" id="pdp-qty-inc" aria-label="Increase quantity"${quantity >= stock || stock <= 0 ? " disabled" : ""}>+</button>
              </div>

              <button type="button" class="btn btn--primary" id="pdp-add-to-bag"${stock <= 0 ? " disabled" : ""}>
                ${stock <= 0 ? "Out of Stock" : "Add to Bag"}
              </button>

              <button
                type="button"
                class="pdp-wishlist-btn ${isWishlisted ? "is-active" : ""}"
                data-wishlist-toggle="${escapeHtml(product.id)}"
                aria-label="${isWishlisted ? "Remove from wishlist" : "Add to wishlist"}"
                aria-pressed="${isWishlisted}"
              >${ICONS.heart}</button>
            </div>

            <button type="button" class="btn btn--secondary btn--full" id="pdp-buy-now"${stock <= 0 ? " disabled" : ""}>
              Buy Now
            </button>
          </div>

          <div class="pdp-delivery-box">
            <div><strong>Complimentary Delivery</strong> on orders above ${formatPrice(CONFIG.shipping.freeThreshold)} (${CONFIG.shipping.standardDays}).</div>
            <div><strong>Returns &amp; Exchanges:</strong> Complimentary 30-day return window on unworn items with original tags.</div>
          </div>

          <!-- Expandable Accordions -->
          <div class="accordion">
            <div class="accordion__item is-open">
              <button type="button" class="accordion__trigger" aria-expanded="true">
                <span>Product Details</span>
                <span class="accordion__icon">${ICONS.chevronDown}</span>
              </button>
              <div class="accordion__panel">
                <p>${escapeHtml(product.description)}</p>
                <p style="margin-top:8px;">SKU: ${escapeHtml(product.id.toUpperCase())} &middot; Collection: ${escapeHtml(product.collection)}</p>
              </div>
            </div>
            <div class="accordion__item">
              <button type="button" class="accordion__trigger" aria-expanded="false">
                <span>Materials and Composition</span>
                <span class="accordion__icon">${ICONS.chevronDown}</span>
              </button>
              <div class="accordion__panel">
                <p>${escapeHtml(product.material)}</p>
                <p style="margin-top:8px;">Responsibly milled with certified low-impact dye processes.</p>
              </div>
            </div>
            <div class="accordion__item">
              <button type="button" class="accordion__trigger" aria-expanded="false">
                <span>Size and Fit</span>
                <span class="accordion__icon">${ICONS.chevronDown}</span>
              </button>
              <div class="accordion__panel">
                <p>${escapeHtml(product.fitNote || "Relaxed architectural cut. Take your normal size for the intended drape, or size down for a closer fit.")}</p>
              </div>
            </div>
            <div class="accordion__item">
              <button type="button" class="accordion__trigger" aria-expanded="false">
                <span>Care Instructions</span>
                <span class="accordion__icon">${ICONS.chevronDown}</span>
              </button>
              <div class="accordion__panel">
                <p>${escapeHtml(product.care)}</p>
              </div>
            </div>
            <div class="accordion__item">
              <button type="button" class="accordion__trigger" aria-expanded="false">
                <span>Shipping and Delivery</span>
                <span class="accordion__icon">${ICONS.chevronDown}</span>
              </button>
              <div class="accordion__panel">
                <p>Standard island-wide delivery (${CONFIG.shipping.standardDays}) is ${formatPrice(CONFIG.shipping.standardFee)}, or complimentary on orders over ${formatPrice(CONFIG.shipping.freeThreshold)}. Express next-day courier (${formatPrice(CONFIG.shipping.expressFee)}) is available across Colombo &amp; suburbs.</p>
              </div>
            </div>
            <div class="accordion__item">
              <button type="button" class="accordion__trigger" aria-expanded="false">
                <span>Returns and Exchanges</span>
                <span class="accordion__icon">${ICONS.chevronDown}</span>
              </button>
              <div class="accordion__panel">
                <p>We gladly accept returns and size exchanges within 30 days of delivery. Garments must be unworn, unwashed, and returned with original tags intact. <a href="returns.html" style="text-decoration:underline;">View full return policy</a>.</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Sticky Mobile Add to Bag Bar -->
      <div class="mobile-sticky-bar">
        <div>
          <div style="font-size: var(--text-xs); font-weight:500;">${escapeHtml(product.name)}</div>
          <div style="font-size: var(--text-xs); color:var(--color-text-secondary);">${formatPrice(product.price)} &middot; ${escapeHtml(activeSize)}</div>
        </div>
        <button type="button" class="btn btn--primary btn--sm" id="pdp-mobile-add"${stock <= 0 ? " disabled" : ""}>
          ${stock <= 0 ? "Sold Out" : "Add to Bag"}
        </button>
      </div>`;
      bindPDPEvents();
    };
    const bindPDPEvents = () => {
      mount.querySelectorAll("[data-pdp-thumb]").forEach((btn) => {
        btn.addEventListener("click", () => {
          activeImageIdx = Number(btn.getAttribute("data-pdp-thumb"));
          renderPDP();
        });
      });
      const stage = document.getElementById("pdp-stage");
      const mainImg = document.getElementById("pdp-main-img");
      if (stage && mainImg) {
        stage.addEventListener("click", (e) => {
          if (e.target.closest("#pdp-fullscreen-btn")) return;
          stage.classList.toggle("is-zoomed");
        });
        stage.addEventListener("mousemove", (e) => {
          if (!stage.classList.contains("is-zoomed")) return;
          const rect = stage.getBoundingClientRect();
          const x = (e.clientX - rect.left) / rect.width * 100;
          const y = (e.clientY - rect.top) / rect.height * 100;
          mainImg.style.transformOrigin = `${x}% ${y}%`;
        });
        stage.addEventListener("mouseleave", () => {
          stage.classList.remove("is-zoomed");
        });
        let touchStartX = 0;
        stage.addEventListener("touchstart", (e) => {
          touchStartX = e.changedTouches[0].screenX;
        }, { passive: true });
        stage.addEventListener("touchend", (e) => {
          const diff = e.changedTouches[0].screenX - touchStartX;
          if (Math.abs(diff) > 45 && galleryImages.length > 1) {
            activeImageIdx = diff < 0 ? (activeImageIdx + 1) % galleryImages.length : (activeImageIdx - 1 + galleryImages.length) % galleryImages.length;
            renderPDP();
          }
        }, { passive: true });
      }
      const fsBtn = document.getElementById("pdp-fullscreen-btn");
      if (fsBtn) {
        fsBtn.addEventListener("click", () => openLightbox(galleryImages, activeImageIdx));
      }
      mount.querySelectorAll("[data-pdp-colour]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const cName = btn.getAttribute("data-pdp-colour");
          const found = product.colours.find((c) => c.name === cName);
          if (!found) return;
          activeColour = found;
          galleryImages = buildGallery(product, activeColour);
          activeImageIdx = 0;
          if (ProductService.getVariantStock(product, activeColour.name, activeSize) <= 0) {
            activeSize = product.sizes.find((s) => ProductService.getVariantStock(product, activeColour.name, s) > 0) || product.sizes[0];
          }
          renderPDP();
        });
      });
      mount.querySelectorAll("[data-pdp-size]").forEach((btn) => {
        btn.addEventListener("click", () => {
          if (btn.disabled) return;
          activeSize = btn.getAttribute("data-pdp-size");
          quantity = 1;
          renderPDP();
        });
      });
      const decBtn = document.getElementById("pdp-qty-dec");
      const incBtn = document.getElementById("pdp-qty-inc");
      if (decBtn) decBtn.addEventListener("click", () => {
        if (quantity > 1) {
          quantity--;
          renderPDP();
        }
      });
      if (incBtn) {
        incBtn.addEventListener("click", () => {
          const max = ProductService.getVariantStock(product, activeColour.name, activeSize);
          if (quantity < max) {
            quantity++;
            renderPDP();
          }
        });
      }
      const addBtn = document.getElementById("pdp-add-to-bag");
      const mobileAddBtn = document.getElementById("pdp-mobile-add");
      const buyNowBtn = document.getElementById("pdp-buy-now");
      const handleAdd = () => {
        Cart.addItem(product.id, activeColour.name, activeSize, quantity, { openDrawer: true });
      };
      if (addBtn) addBtn.addEventListener("click", handleAdd);
      if (mobileAddBtn) mobileAddBtn.addEventListener("click", handleAdd);
      if (buyNowBtn) {
        buyNowBtn.addEventListener("click", () => {
          if (Cart.addItem(product.id, activeColour.name, activeSize, quantity, { openDrawer: false })) {
            window.location.href = "checkout.html";
          }
        });
      }
      const sgBtn = document.getElementById("open-size-guide-modal");
      if (sgBtn) {
        sgBtn.addEventListener("click", () => {
          const modal = document.getElementById("size-guide-modal");
          if (!modal) return;
          modal.classList.add("is-open");
          modal.setAttribute("aria-hidden", "false");
          document.body.classList.add("no-scroll");
          trapFocus(modal);
        });
      }
    };
    renderPDP();
    renderBelowFoldSections(product, nextRecent);
    initModals();
  }
  function buildGallery(product, activeColour) {
    const set = /* @__PURE__ */ new Set();
    if (activeColour && activeColour.image) set.add(activeColour.image);
    if (product.primaryImage) set.add(product.primaryImage);
    if (product.secondaryImage) set.add(product.secondaryImage);
    (product.gallery || []).forEach((img) => set.add(img));
    return Array.from(set);
  }
  function renderBelowFoldSections(product, recentIds) {
    const completeGrid = document.getElementById("pdp-complete-look");
    if (completeGrid) {
      renderProductGrid(completeGrid, ProductService.getCompleteTheLook(product, 4));
    }
    const relatedGrid = document.getElementById("pdp-related-products");
    if (relatedGrid) {
      renderProductGrid(relatedGrid, ProductService.getRelatedProducts(product, 4));
    }
    const recentWrap = document.getElementById("pdp-recently-viewed-section");
    const recentGrid = document.getElementById("pdp-recently-viewed");
    if (recentGrid && recentWrap) {
      const recentProducts = recentIds.filter((id) => id !== product.id).map((id) => ProductService.getProductById(id)).filter(Boolean).slice(0, 4);
      if (recentProducts.length > 0) {
        recentWrap.style.display = "";
        renderProductGrid(recentGrid, recentProducts);
      } else {
        recentWrap.style.display = "none";
      }
    }
    const reviewsMount = document.getElementById("pdp-reviews-mount");
    if (reviewsMount) {
      const demoReviews = [
        {
          author: "Amaya D.",
          date: "14 November 2026",
          rating: 5,
          title: "Impeccable drape and fabric weight",
          body: `The fabric feels substantially heavier and more refined than standard high-street basics. Holds its structured silhouette beautifully after washing.`
        },
        {
          author: "Shenali R.",
          date: "29 October 2026",
          rating: 5,
          title: "True to size, understated finish",
          body: `Minimal stitching, clean neckline, and breathable even in warm Colombo weather. Instantly became a staple in my weekly rotation.`
        },
        {
          author: "Nadia S.",
          date: "11 October 2026",
          rating: 4,
          title: "Quiet luxury at a fair price",
          body: `Lovely neutral shade that pairs effortlessly with tailored trousers or denim. Delivery arrived nicely wrapped within two days.`
        }
      ];
      reviewsMount.innerHTML = `
      <div class="reviews-summary">
        <div>
          <p class="eyebrow">Verified Feedback</p>
          <div style="font-family:var(--font-display); font-size:2.5rem; margin: var(--space-2) 0;">${product.rating.toFixed(1)}</div>
          ${renderStars(product.rating)}
          <p class="caption" style="margin-top:6px;">Based on ${product.reviewCount} reviews</p>
        </div>
        <div class="reviews-list">
          ${demoReviews.map(
        (r) => `
            <article class="review-card">
              <div class="review-card__top">
                <span class="review-card__author">${escapeHtml(r.author)}</span>
                <span class="review-card__date">${escapeHtml(r.date)}</span>
              </div>
              ${renderStars(r.rating)}
              <h3 style="font-size:var(--text-sm); font-weight:500; margin-top:6px;">${escapeHtml(r.title)}</h3>
              <p class="review-card__body">${escapeHtml(r.body)}</p>
            </article>`
      ).join("")}
        </div>
      </div>`;
    }
  }
  function openLightbox(images, startIdx) {
    const modal = document.getElementById("pdp-lightbox");
    const img = document.getElementById("lightbox-img");
    if (!modal || !img) return;
    let current = startIdx;
    const update = () => {
      img.src = images[current];
    };
    update();
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("no-scroll");
    trapFocus(modal);
    const prev = document.getElementById("lightbox-prev");
    const next = document.getElementById("lightbox-next");
    if (prev) prev.onclick = () => {
      current = (current - 1 + images.length) % images.length;
      update();
    };
    if (next) next.onclick = () => {
      current = (current + 1) % images.length;
      update();
    };
  }
  function initModals() {
    document.querySelectorAll("[data-modal-close]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const modal = btn.closest(".modal");
        if (!modal) return;
        modal.classList.remove("is-open");
        modal.setAttribute("aria-hidden", "true");
        document.body.classList.remove("no-scroll");
        releaseFocus();
      });
    });
    document.querySelectorAll(".modal").forEach((modal) => {
      modal.addEventListener("click", (e) => {
        if (e.target === modal) {
          modal.classList.remove("is-open");
          modal.setAttribute("aria-hidden", "true");
          document.body.classList.remove("no-scroll");
          releaseFocus();
        }
      });
    });
  }
  function injectProductStructuredData(product) {
    const existing = document.getElementById("product-jsonld");
    if (existing) existing.remove();
    const script = document.createElement("script");
    script.id = "product-jsonld";
    script.type = "application/ld+json";
    script.textContent = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "Product",
      name: product.name,
      description: product.description,
      sku: product.id,
      brand: { "@type": "Brand", name: CONFIG.brand.name },
      offers: {
        "@type": "Offer",
        priceCurrency: CONFIG.currency.code,
        price: product.price,
        availability: ProductService.getTotalStock(product) > 0 ? "https://schema.org/InStock" : "https://schema.org/OutOfStock"
      },
      aggregateRating: {
        "@type": "AggregateRating",
        ratingValue: product.rating,
        reviewCount: product.reviewCount
      }
    });
    document.head.appendChild(script);
  }

  // js/modules/checkout.js
  function initCheckoutPage() {
    const form = document.getElementById("checkout-form");
    const summaryEl = document.getElementById("checkout-summary-mount");
    if (!form || !summaryEl) return;
    if (Cart.getItemCount() === 0) {
      const main = document.getElementById("checkout-page-container");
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
    let deliveryMethod = "standard";
    let paymentMethod = "cod";
    const renderSummary = () => {
      const items = Cart.getItems();
      const totals = Cart.getTotals({ deliveryMethod });
      summaryEl.innerHTML = `
      <h2 class="summary-box__title">Order Summary (${Cart.getItemCount()})</h2>
      <div style="display:flex; flex-direction:column; gap: var(--space-4); margin-bottom: var(--space-5);">
        ${items.map(
        (item) => `
          <div style="display:grid; grid-template-columns:56px 1fr auto; gap:var(--space-3); align-items:center;">
            <img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.name)}" style="width:56px; aspect-ratio:4/5; object-fit:cover; background:var(--color-bg-image);" onerror="this.src='${FALLBACK_SVG_DATA}'">
            <div>
              <div style="font-size:var(--text-sm); color:var(--color-text-primary);">${escapeHtml(item.name)}</div>
              <div class="caption">${escapeHtml(item.colour)} / ${escapeHtml(item.size)} &times; ${item.quantity}</div>
            </div>
            <div style="font-size:var(--text-sm); font-variant-numeric:tabular-nums;">${formatPrice(item.price * item.quantity)}</div>
          </div>`
      ).join("")}
      </div>

      <div class="promo-form">
        <label for="checkout-promo-input" class="sr-only">Promotional code</label>
        <input type="text" id="checkout-promo-input" class="form-input" placeholder="Promo code (e.g. KEVOR10)" value="${escapeHtml(Cart.promoCode || "")}">
        <button type="button" id="checkout-promo-apply" class="btn btn--secondary btn--sm">Apply</button>
      </div>
      <p id="checkout-promo-msg" class="caption" style="margin-top:-10px; margin-bottom:var(--space-4);"></p>

      <div class="bag-summary__row">
        <span>Subtotal</span>
        <span>${formatPrice(totals.subtotal)}</span>
      </div>
      ${totals.discount > 0 ? `<div class="bag-summary__row" style="color:var(--color-success);">
              <span>Promo (${escapeHtml(Cart.promoCode)})</span>
              <span>&minus;${formatPrice(totals.discount)}</span>
            </div>` : ""}
      <div class="bag-summary__row">
        <span>Delivery (${deliveryMethod === "express" ? "Express" : "Standard"})</span>
        <span>${totals.delivery === 0 ? "Complimentary" : formatPrice(totals.delivery)}</span>
      </div>
      <div class="bag-summary__row bag-summary__row--total">
        <span>Total</span>
        <span>${formatPrice(totals.total)}</span>
      </div>
      <p class="caption">All taxes and duties included. Demonstration checkout only.</p>`;
      const applyBtn = document.getElementById("checkout-promo-apply");
      if (applyBtn) {
        applyBtn.addEventListener("click", () => {
          const input = document.getElementById("checkout-promo-input");
          const res = Cart.applyPromo(input ? input.value : "");
          renderSummary();
          const msg = document.getElementById("checkout-promo-msg");
          if (msg) {
            msg.textContent = res.message;
            msg.style.color = res.valid ? "var(--color-success)" : "var(--color-error)";
          }
        });
      }
    };
    form.querySelectorAll('input[name="deliveryMethod"]').forEach((radio) => {
      radio.addEventListener("change", (e) => {
        deliveryMethod = e.target.value;
        renderSummary();
      });
    });
    const cardPanel = document.getElementById("payment-panel-card");
    const bankPanel = document.getElementById("payment-panel-bank");
    form.querySelectorAll('input[name="paymentMethod"]').forEach((radio) => {
      radio.addEventListener("change", (e) => {
        paymentMethod = e.target.value;
        if (cardPanel) cardPanel.style.display = paymentMethod === "card" ? "block" : "none";
        if (bankPanel) bankPanel.style.display = paymentMethod === "bank" ? "block" : "none";
      });
    });
    const demoUser = StorageService.get(CONFIG.storageKeys.demoUser, null);
    if (demoUser) {
      const nameInput = form.querySelector("#checkout-name");
      const emailInput = form.querySelector("#checkout-email");
      if (nameInput && !nameInput.value) nameInput.value = demoUser.name || "";
      if (emailInput && !emailInput.value) emailInput.value = demoUser.email || "";
    }
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const errors = validateCheckoutForm(form, paymentMethod);
      if (errors.length > 0) {
        errors[0].focus();
        showToast("Please correct the highlighted fields to continue.", { type: "error" });
        return;
      }
      const totals = Cart.getTotals({ deliveryMethod });
      const orderRecord = {
        reference: generateOrderReference(),
        date: formatDate(/* @__PURE__ */ new Date()),
        isDemo: true,
        customer: {
          name: form.querySelector("#checkout-name").value.trim(),
          email: form.querySelector("#checkout-email").value.trim(),
          phone: form.querySelector("#checkout-phone").value.trim(),
          address: form.querySelector("#checkout-address").value.trim(),
          city: form.querySelector("#checkout-city").value.trim(),
          postalCode: form.querySelector("#checkout-postal").value.trim()
        },
        deliveryMethod: deliveryMethod === "express" ? "Express Courier (Next Day)" : "Standard Island-Wide Delivery",
        paymentMethod: paymentMethod === "cod" ? "Cash on Delivery" : paymentMethod === "card" ? "Card Payment (Demo Simulation \u2014 Not Stored)" : "Bank Transfer",
        items: Cart.getItems().map((i) => ({ ...i })),
        totals,
        promoCode: Cart.promoCode,
        status: "Confirmed (Demo)"
      };
      StorageService.set(CONFIG.storageKeys.lastOrder, orderRecord);
      const orders = StorageService.get(CONFIG.storageKeys.demoOrders, []);
      orders.unshift(orderRecord);
      StorageService.set(CONFIG.storageKeys.demoOrders, orders.slice(0, 10));
      Cart.clear();
      window.location.href = "order-confirmation.html";
    });
    renderSummary();
  }
  function validateCheckoutForm(form, paymentMethod) {
    const invalidFields = [];
    const rules = [
      { id: "checkout-name", test: (v) => v.trim().length >= 2, msg: "Please enter your full name." },
      { id: "checkout-email", test: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()), msg: "Please enter a valid email address." },
      { id: "checkout-phone", test: (v) => /^[+\d\s()-]{8,18}$/.test(v.trim()), msg: "Please enter a valid mobile number." },
      { id: "checkout-address", test: (v) => v.trim().length >= 6, msg: "Please enter your complete street address." },
      { id: "checkout-city", test: (v) => v.trim().length >= 2, msg: "Please enter your city." },
      { id: "checkout-postal", test: (v) => /^[A-Za-z0-9\s-]{3,10}$/.test(v.trim()), msg: "Please enter a valid postal code." }
    ];
    if (paymentMethod === "card") {
      rules.push(
        { id: "demo-card-name", test: (v) => v.trim().length >= 2, msg: "Enter a demonstration cardholder name." }
      );
    }
    form.querySelectorAll(".is-invalid").forEach((el) => el.classList.remove("is-invalid"));
    form.querySelectorAll(".form-error").forEach((el) => el.textContent = "");
    rules.forEach((rule) => {
      const input = form.querySelector(`#${rule.id}`);
      if (!input) return;
      const errorEl = form.querySelector(`[data-error-for="${rule.id}"]`);
      if (!rule.test(input.value)) {
        input.classList.add("is-invalid");
        if (errorEl) errorEl.textContent = rule.msg;
        invalidFields.push(input);
      }
    });
    return invalidFields;
  }
  function initOrderConfirmationPage() {
    const mount = document.getElementById("order-confirmation-mount");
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
          ${order.items.map(
      (item) => `
            <div style="display:grid; grid-template-columns:64px 1fr auto; gap:var(--space-4); align-items:center;">
              <img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.name)}" style="width:64px; aspect-ratio:4/5; object-fit:cover; background:var(--color-bg-image);" onerror="this.src='${FALLBACK_SVG_DATA}'">
              <div>
                <div style="font-size:var(--text-sm); font-weight:500;">${escapeHtml(item.name)}</div>
                <div class="caption">${escapeHtml(item.colour)} &middot; Size ${escapeHtml(item.size)} &middot; Qty ${item.quantity}</div>
              </div>
              <div style="font-size:var(--text-sm); font-variant-numeric:tabular-nums;">${formatPrice(item.price * item.quantity)}</div>
            </div>`
    ).join("")}
        </div>

        <div style="border-top: 1px solid var(--color-border-subtle); padding-top: var(--space-4);">
          <div class="bag-summary__row"><span>Subtotal</span><span>${formatPrice(order.totals.subtotal)}</span></div>
          ${order.totals.discount > 0 ? `<div class="bag-summary__row" style="color:var(--color-success);"><span>Discount</span><span>&minus;${formatPrice(order.totals.discount)}</span></div>` : ""}
          <div class="bag-summary__row"><span>Delivery</span><span>${order.totals.delivery === 0 ? "Complimentary" : formatPrice(order.totals.delivery)}</span></div>
          <div class="bag-summary__row bag-summary__row--total"><span>Total Paid (Demo)</span><span>${formatPrice(order.totals.total)}</span></div>
        </div>
      </div>

      <div style="display:flex; gap: var(--space-4); flex-wrap:wrap; margin-top: var(--space-6);">
        <a href="shop.html" class="btn btn--primary">Continue Shopping</a>
        <a href="account.html" class="btn btn--secondary">View Demo Order History</a>
      </div>
    </div>`;
  }

  // js/modules/account.js
  var DEFAULT_DEMO_USER = {
    name: "Nadia Perera",
    email: "nadia.perera@example.com",
    phone: "+94 77 450 8821",
    memberSince: "March 2025",
    newsletter: true
  };
  var DEFAULT_ADDRESSES = [
    {
      id: "addr-1",
      label: "Home \u2014 Colombo 07",
      recipient: "Nadia Perera",
      street: "18 Barnes Place, Cinnamon Gardens",
      city: "Colombo",
      postal: "00700",
      phone: "+94 77 450 8821",
      isDefault: true
    },
    {
      id: "addr-2",
      label: "Studio Office",
      recipient: "Nadia Perera",
      street: "Level 4, Park Street Mews",
      city: "Colombo",
      postal: "00200",
      phone: "+94 77 450 8821",
      isDefault: false
    }
  ];
  var DEFAULT_DEMO_ORDERS = [
    {
      reference: "KV-2026-481209",
      date: "18 October 2026",
      status: "Delivered",
      totals: { total: 23400 },
      items: [{ name: "Espresso French Terry Sweatshirt", quantity: 1 }, { name: "Pleated Sandstone Atelier Midi Skirt", quantity: 1 }]
    },
    {
      reference: "KV-2026-392044",
      date: "04 September 2026",
      status: "Delivered",
      totals: { total: 15600 },
      items: [{ name: "Ecru Draped Linen Midi Dress", quantity: 1 }]
    }
  ];
  function initAccountPages(pageType) {
    if (pageType === "login") initDemoLogin();
    if (pageType === "register") initDemoRegister();
    if (pageType === "forgot-password") initDemoForgot();
    if (pageType === "account") initAccountDashboard();
  }
  function initDemoLogin() {
    const form = document.getElementById("login-form");
    if (!form) return;
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const email = form.querySelector("#login-email")?.value.trim();
      if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        showToast("Please enter a valid email address.", { type: "error" });
        return;
      }
      const displayName = email.split("@")[0].replace(/[._]/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
      StorageService.set(CONFIG.storageKeys.demoUser, {
        ...DEFAULT_DEMO_USER,
        name: displayName,
        email
      });
      showToast("Entered demonstration account session.", { type: "success" });
      setTimeout(() => {
        window.location.href = "account.html";
      }, 450);
    });
  }
  function initDemoRegister() {
    const form = document.getElementById("register-form");
    if (!form) return;
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = form.querySelector("#reg-name")?.value.trim();
      const email = form.querySelector("#reg-email")?.value.trim();
      if (!name || name.length < 2) {
        showToast("Please enter your full name.", { type: "error" });
        return;
      }
      if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        showToast("Please enter a valid email address.", { type: "error" });
        return;
      }
      StorageService.set(CONFIG.storageKeys.demoUser, {
        ...DEFAULT_DEMO_USER,
        name,
        email,
        memberSince: "Today (Demo)"
      });
      showToast("Demo profile created. Redirecting to your account...", { type: "success" });
      setTimeout(() => {
        window.location.href = "account.html";
      }, 450);
    });
  }
  function initDemoForgot() {
    const form = document.getElementById("forgot-form");
    if (!form) return;
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const email = form.querySelector("#forgot-email")?.value.trim();
      if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        showToast("Please enter a valid email address.", { type: "error" });
        return;
      }
      const status = document.getElementById("forgot-status");
      if (status) {
        status.innerHTML = `<div class="demo-notice" style="margin-top:var(--space-5);">If an account exists for <strong>${escapeHtml(email)}</strong>, password recovery instructions would be dispatched by the backend API.</div>`;
      }
      form.reset();
    });
  }
  function initAccountDashboard() {
    const mount = document.getElementById("account-dashboard-mount");
    if (!mount) return;
    const user = StorageService.get(CONFIG.storageKeys.demoUser, DEFAULT_DEMO_USER);
    const storedOrders = StorageService.get(CONFIG.storageKeys.demoOrders, []);
    const orders = [...storedOrders, ...DEFAULT_DEMO_ORDERS];
    let addresses = StorageService.get(CONFIG.storageKeys.demoAddresses, DEFAULT_ADDRESSES);
    const render = (activeTab = "profile") => {
      mount.innerHTML = `
      <div class="demo-notice" style="margin-bottom: var(--space-8);">
        <strong>Demonstration Account Mode:</strong> Viewing sample customer interface ready for secure backend authentication API integration. No credentials are stored in the browser.
      </div>

      <div class="account-layout">
        <nav class="account-nav" aria-label="Account sections">
          <button type="button" class="account-nav__btn ${activeTab === "profile" ? "is-active" : ""}" data-acc-tab="profile">Customer Profile</button>
          <button type="button" class="account-nav__btn ${activeTab === "orders" ? "is-active" : ""}" data-acc-tab="orders">Order History (${orders.length})</button>
          <button type="button" class="account-nav__btn ${activeTab === "addresses" ? "is-active" : ""}" data-acc-tab="addresses">Saved Addresses (${addresses.length})</button>
          <button type="button" class="account-nav__btn ${activeTab === "settings" ? "is-active" : ""}" data-acc-tab="settings">Account Settings</button>
          <a href="wishlist.html" class="account-nav__btn">Saved Wishlist</a>
          <a href="login.html" class="account-nav__btn" id="demo-signout-link">Switch / Sign Out (Demo)</a>
        </nav>

        <div>
          <!-- Profile Panel -->
          <section class="account-panel ${activeTab === "profile" ? "is-active" : ""}">
            <div class="info-card">
              <p class="eyebrow">Member Profile</p>
              <h2 class="heading-md" style="margin-top:6px;">${escapeHtml(user.name)}</h2>
              <p class="body-sm" style="margin-top:4px;">${escapeHtml(user.email)} &middot; Member since ${escapeHtml(user.memberSince)}</p>
              <div style="margin-top: var(--space-6); display:grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: var(--space-4); border-top: 1px solid var(--color-border-subtle); padding-top: var(--space-5);">
                <div>
                  <span class="eyebrow">Phone</span>
                  <p class="body-sm" style="color:var(--color-text-primary); margin-top:4px;">${escapeHtml(user.phone || "+94 77 450 8821")}</p>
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
          <section class="account-panel ${activeTab === "orders" ? "is-active" : ""}">
            <div class="info-card">
              <h2 class="heading-md" style="margin-bottom: var(--space-5);">Order History</h2>
              ${orders.map(
        (ord) => `
                <div class="order-row">
                  <div>
                    <strong>${escapeHtml(ord.reference)}</strong>
                    <div class="caption">${escapeHtml(ord.items.map((i) => `${i.name} (${i.quantity})`).join(", "))}</div>
                  </div>
                  <div class="caption">${escapeHtml(ord.date)}</div>
                  <div><span class="status-pill">${escapeHtml(ord.status)}</span></div>
                  <div style="text-align:right; font-variant-numeric:tabular-nums; font-weight:500;">${formatPrice(ord.totals.total)}</div>
                </div>`
      ).join("")}
            </div>
          </section>

          <!-- Addresses Panel -->
          <section class="account-panel ${activeTab === "addresses" ? "is-active" : ""}">
            <div class="form-grid">
              ${addresses.map(
        (addr) => `
                <div class="info-card" style="margin-bottom:0;">
                  <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:var(--space-3);">
                    <strong style="font-size:var(--text-sm);">${escapeHtml(addr.label)}</strong>
                    ${addr.isDefault ? `<span class="badge badge--new">Default</span>` : ""}
                  </div>
                  <p class="body-sm" style="color:var(--color-text-primary);">
                    ${escapeHtml(addr.recipient)}<br>
                    ${escapeHtml(addr.street)}<br>
                    ${escapeHtml(addr.city)} ${escapeHtml(addr.postal)}<br>
                    ${escapeHtml(addr.phone)}
                  </p>
                  <button type="button" class="bag-item__action-btn" data-delete-addr="${escapeHtml(addr.id)}" style="margin-top:var(--space-4); text-decoration:underline;">Remove</button>
                </div>`
      ).join("")}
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
          <section class="account-panel ${activeTab === "settings" ? "is-active" : ""}">
            <div class="info-card">
              <h2 class="heading-md" style="margin-bottom: var(--space-5);">Account Settings</h2>
              <form id="account-settings-form" class="form-grid">
                <div class="form-group">
                  <label class="form-label" for="set-name">Full Name</label>
                  <input class="form-input" id="set-name" value="${escapeHtml(user.name)}" required>
                </div>
                <div class="form-group">
                  <label class="form-label" for="set-phone">Mobile Number</label>
                  <input class="form-input" id="set-phone" value="${escapeHtml(user.phone || "")}">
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
      mount.querySelectorAll("[data-acc-tab]").forEach((btn) => {
        btn.addEventListener("click", () => render(btn.getAttribute("data-acc-tab")));
      });
      const signOut = document.getElementById("demo-signout-link");
      if (signOut) {
        signOut.addEventListener("click", () => {
          StorageService.remove(CONFIG.storageKeys.demoUser);
        });
      }
      mount.querySelectorAll("[data-delete-addr]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const id = btn.getAttribute("data-delete-addr");
          addresses = addresses.filter((a) => a.id !== id);
          StorageService.set(CONFIG.storageKeys.demoAddresses, addresses);
          showToast("Address removed.");
          render("addresses");
        });
      });
      const addrForm = document.getElementById("add-address-form");
      if (addrForm) {
        addrForm.addEventListener("submit", (e) => {
          e.preventDefault();
          addresses.push({
            id: `addr-${Date.now()}`,
            label: addrForm.querySelector("#addr-label").value.trim(),
            recipient: user.name,
            street: addrForm.querySelector("#addr-street").value.trim(),
            city: addrForm.querySelector("#addr-city").value.trim(),
            postal: "00700",
            phone: user.phone || "+94 77 450 8821",
            isDefault: false
          });
          StorageService.set(CONFIG.storageKeys.demoAddresses, addresses);
          showToast("Address saved.", { type: "success" });
          render("addresses");
        });
      }
      const settingsForm = document.getElementById("account-settings-form");
      if (settingsForm) {
        settingsForm.addEventListener("submit", (e) => {
          e.preventDefault();
          user.name = settingsForm.querySelector("#set-name").value.trim();
          user.phone = settingsForm.querySelector("#set-phone").value.trim();
          user.email = settingsForm.querySelector("#set-email").value.trim();
          StorageService.set(CONFIG.storageKeys.demoUser, user);
          showToast("Profile settings updated.", { type: "success" });
          render("settings");
        });
      }
    };
    render("profile");
  }

  // js/app.js
  document.addEventListener("DOMContentLoaded", () => {
    const page = document.body.getAttribute("data-page") || "home";
    const activeNav = document.body.getAttribute("data-nav") || "";
    initSharedLayout(activeNav);
    initAccordions();
    initProductCardInteractions();
    switch (page) {
      case "home":
        initHomePage();
        break;
      case "shop":
        new ShopFilterController().init();
        break;
      case "product":
        initProductDetailsPage();
        break;
      case "collections":
        initCollectionsPage();
        break;
      case "wishlist":
        Wishlist.renderWishlistPage();
        break;
      case "cart":
        Cart.renderCartPage();
        break;
      case "checkout":
        initCheckoutPage();
        break;
      case "order-confirmation":
        initOrderConfirmationPage();
        break;
      case "account":
      case "login":
      case "register":
      case "forgot-password":
        initAccountPages(page);
        break;
      case "journal":
        initJournalPage();
        break;
      case "article":
        initArticlePage();
        break;
      case "contact":
        initContactPage();
        break;
      default:
        break;
    }
    initScrollReveals();
    initSubtleGsapEntrance();
  });
  function initHomePage() {
    const products = ProductService.getAllProductsSync();
    const collections = ProductService.getCollections();
    const colGrid = document.getElementById("home-collections-grid");
    if (colGrid) {
      colGrid.innerHTML = collections.map(
        (col) => `
      <a href="${col.href}" class="collection-card reveal">
        <img src="${escapeHtml(col.image)}" alt="${escapeHtml(col.title)} collection" loading="lazy" width="900" height="1125" onerror="this.src='${FALLBACK_SVG_DATA}'">
        <div class="collection-card__overlay">
          <span class="collection-card__eyebrow">${escapeHtml(col.eyebrow)}</span>
          <h3 class="collection-card__title">
            <span>${escapeHtml(col.title)}</span>
            <span>${ICONS.arrowRight}</span>
          </h3>
        </div>
      </a>`
      ).join("");
    }
    const newArrivalsGrid = document.getElementById("home-new-arrivals");
    if (newArrivalsGrid) {
      const newItems = products.filter((p) => p.isNewArrival).slice(0, 8);
      renderProductGrid(newArrivalsGrid, newItems);
    }
    const bestGrid = document.getElementById("home-best-sellers");
    if (bestGrid) {
      const bestItems = products.filter((p) => p.isBestSeller && !p.isNewArrival).slice(0, 4);
      renderProductGrid(bestGrid, bestItems.length >= 4 ? bestItems : products.filter((p) => p.isBestSeller).slice(0, 4));
    }
    const lookList = document.getElementById("home-shop-the-look");
    if (lookList) {
      const lookIds = ["kv-003", "kv-009", "kv-002", "kv-006"];
      const lookProducts = lookIds.map((id) => ProductService.getProductById(id)).filter(Boolean);
      lookList.innerHTML = lookProducts.map((p) => {
        const col = p.colours[0]?.name || "Default";
        const sz = p.sizes.find((s) => ProductService.getVariantStock(p, col, s) > 0) || p.sizes[0];
        return `
          <div class="look-item">
            <a href="product.html?slug=${encodeURIComponent(p.slug)}" class="look-item__img">
              <img src="${escapeHtml(p.primaryImage)}" alt="${escapeHtml(p.name)}" loading="lazy" onerror="this.src='${FALLBACK_SVG_DATA}'">
            </a>
            <div>
              <p class="eyebrow">${escapeHtml(p.category)}</p>
              <a href="product.html?slug=${encodeURIComponent(p.slug)}" class="heading-sm" style="display:block; margin-top:4px;">${escapeHtml(p.name)}</a>
              <p class="body-sm" style="margin-top:4px; color:var(--color-text-primary);">${formatPrice(p.price)}</p>
            </div>
            <div class="look-item__cta">
              <button type="button" class="btn btn--secondary btn--sm" data-look-add="${escapeHtml(p.id)}" data-colour="${escapeHtml(col)}" data-size="${escapeHtml(sz)}">Add (${escapeHtml(sz)})</button>
            </div>
          </div>`;
      }).join("");
      lookList.querySelectorAll("[data-look-add]").forEach((btn) => {
        btn.addEventListener("click", () => {
          Cart.addItem(
            btn.getAttribute("data-look-add"),
            btn.getAttribute("data-colour"),
            btn.getAttribute("data-size"),
            1,
            { openDrawer: true }
          );
        });
      });
    }
  }
  function initCollectionsPage() {
    const grid = document.getElementById("collections-page-grid");
    if (!grid) return;
    const collections = ProductService.getCollections();
    grid.innerHTML = collections.map(
      (col) => `
    <article class="journal-card reveal">
      <a href="${col.href}" class="journal-card__img">
        <img src="${escapeHtml(col.image)}" alt="${escapeHtml(col.title)}" loading="lazy" onerror="this.src='${FALLBACK_SVG_DATA}'">
      </a>
      <span class="eyebrow">${escapeHtml(col.eyebrow)}</span>
      <h2 class="journal-card__title"><a href="${col.href}">${escapeHtml(col.title)}</a></h2>
      <p class="body-sm">${escapeHtml(col.description)}</p>
      <a href="${col.href}" class="btn btn--ghost" style="width:fit-content; margin-top:4px;">Explore ${escapeHtml(col.title)}</a>
    </article>`
    ).join("");
  }
  function initJournalPage() {
    const grid = document.getElementById("journal-grid-mount");
    if (!grid) return;
    const articles = ProductService.getJournalArticles();
    grid.innerHTML = articles.map(
      (a) => `
    <article class="journal-card reveal">
      <a href="article.html?slug=${encodeURIComponent(a.slug)}" class="journal-card__img">
        <img src="${escapeHtml(a.image)}" alt="${escapeHtml(a.title)}" loading="lazy" onerror="this.src='${FALLBACK_SVG_DATA}'">
      </a>
      <span class="eyebrow">${escapeHtml(a.category)} &middot; ${escapeHtml(a.readTime)}</span>
      <h2 class="journal-card__title"><a href="article.html?slug=${encodeURIComponent(a.slug)}">${escapeHtml(a.title)}</a></h2>
      <p class="body-sm">${escapeHtml(a.excerpt)}</p>
      <span class="caption">${escapeHtml(a.date)}</span>
    </article>`
    ).join("");
  }
  function initArticlePage() {
    const mount = document.getElementById("article-mount");
    if (!mount) return;
    const slug = getQueryParam("slug");
    const article = ProductService.getArticleBySlug(slug);
    if (!article) return;
    document.title = `${article.title} \u2014 K\xC9VOR Journal`;
    const others = ProductService.getJournalArticles().filter((a) => a.slug !== article.slug).slice(0, 3);
    mount.innerHTML = `
    <article>
      <header style="max-width:740px; margin: 0 auto var(--space-10); text-align:center;">
        <p class="eyebrow">${escapeHtml(article.category)} &middot; ${escapeHtml(article.readTime)}</p>
        <h1 class="heading-xl font-editorial" style="margin-top: var(--space-3);">${escapeHtml(article.title)}</h1>
        <p class="caption" style="margin-top: var(--space-4);">By ${escapeHtml(article.author)} &middot; ${escapeHtml(article.date)}</p>
      </header>

      <div style="max-width: 980px; margin: 0 auto var(--space-12); aspect-ratio: 16/10; overflow:hidden; background:var(--color-bg-image);">
        <img src="${escapeHtml(article.image)}" alt="${escapeHtml(article.title)}" style="width:100%; height:100%; object-fit:cover;">
      </div>

      <div class="prose">
        <p style="font-size: var(--text-lg); color: var(--color-text-primary);">${escapeHtml(article.excerpt)}</p>
        ${article.body.map((para) => `<p>${escapeHtml(para)}</p>`).join("")}
        <blockquote>&ldquo;Good design is as little design as possible\u2014honest materials, enduring proportion, and quiet restraint.&rdquo;</blockquote>
        <div style="margin-top: var(--space-10); padding-top: var(--space-6); border-top: 1px solid var(--color-border); display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:var(--space-4);">
          <a href="journal.html" class="btn btn--ghost">&larr; Back to Journal</a>
          <a href="shop.html" class="btn btn--primary btn--sm">Explore the Collection</a>
        </div>
      </div>
    </article>

    <section class="section" style="border-top:1px solid var(--color-border); margin-top:var(--space-16);">
      <div class="section-header">
        <h2 class="heading-lg">Continue Reading</h2>
        <a href="journal.html" class="section-header__link">All Stories</a>
      </div>
      <div class="journal-grid">
        ${others.map(
      (a) => `
          <article class="journal-card">
            <a href="article.html?slug=${encodeURIComponent(a.slug)}" class="journal-card__img">
              <img src="${escapeHtml(a.image)}" alt="${escapeHtml(a.title)}" loading="lazy">
            </a>
            <span class="eyebrow">${escapeHtml(a.category)}</span>
            <h3 class="journal-card__title"><a href="article.html?slug=${encodeURIComponent(a.slug)}">${escapeHtml(a.title)}</a></h3>
          </article>`
    ).join("")}
      </div>
    </section>`;
  }
  function initContactPage() {
    const form = document.getElementById("contact-form");
    if (!form) return;
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = form.querySelector("#contact-name")?.value.trim();
      const email = form.querySelector("#contact-email")?.value.trim();
      const msg = form.querySelector("#contact-message")?.value.trim();
      if (!name || !email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !msg) {
        showToast("Please complete all required fields with a valid email.", { type: "error" });
        return;
      }
      form.reset();
      showToast("Thank you for reaching out. Our concierge team will respond within 24 hours.", { type: "success", duration: 4500 });
    });
  }
  function initSubtleGsapEntrance() {
    if (typeof window.gsap === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const heroTargets = document.querySelectorAll(".hero__animate");
    if (heroTargets.length > 0) {
      window.gsap.from(heroTargets, {
        y: 20,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: "power3.out",
        clearProps: "transform,opacity"
      });
    }
  }
})();
