/* ==========================================================================
   KÉVOR (V2 Editorial Edition) — Configuration (100% Ladies Clothing Brand)
   Isolated LocalStorage keys prefixed with `clothing_v2_`.
   ========================================================================== */

export const V2_CONFIG = {
  brand: {
    name: 'KÉVOR',
    subtitle: 'Colombo · Tropical Modernist Womenswear',
    tagline: 'Bloom in Every Shade.',
    email: 'concierge@kevor.example',
    phone: '+94 11 482 9000',
    address: '14 Ward Place, Colombo 07, Sri Lanka',
    instagram: '@kevor.lk',
    year: new Date().getFullYear(),
    markDark: 'assets/icons/kevor-mark.png',
    wordDark: 'assets/icons/kevor-wordmark.png',
    markLight: 'assets/icons/kevor-mark-light.png',
    wordLight: 'assets/icons/kevor-wordmark-light.png',
    fullLight: 'assets/icons/kevor-logo-full-light.png'
  },

  currency: {
    code: 'LKR',
    symbol: 'LKR',
    locale: 'en-LK'
  },

  shipping: {
    freeThreshold: 12000,
    standardFee: 650,
    expressFee: 1450
  },

  promoCodes: {
    KEVOR10: { type: 'percent', value: 10, label: '10% KÉVOR Privilege' },
    BLOOM15: { type: 'percent', value: 15, label: '15% Bloom Collection Welcome' },
    OLIVE2000: { type: 'fixed', value: 2000, label: 'LKR 2,000 off orders above LKR 15,000', minSubtotal: 15000 }
  },

  storageKeys: {
    cart: 'clothing_v2_cart',
    wishlist: 'clothing_v2_wishlist',
    recentSearches: 'clothing_v2_recent_searches',
    recentlyViewed: 'clothing_v2_recently_viewed',
    gridCols: 'clothing_v2_grid_cols',
    demoUser: 'clothing_v2_demo_user',
    demoOrders: 'clothing_v2_demo_orders',
    demoAddresses: 'clothing_v2_demo_addresses',
    lastOrder: 'clothing_v2_last_order'
  }
};
