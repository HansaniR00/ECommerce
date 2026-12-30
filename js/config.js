/* ==========================================================================
   KÉVOR — Application Configuration (Women's Minimalist Fashion House)
   ========================================================================== */

export const CONFIG = {
  brand: {
    name: 'KÉVOR',
    wordmark: 'KÉVOR',
    tagline: 'Designed for the Everyday. Made to Stand Out.',
    email: 'concierge@kevor.example',
    phone: '+94 11 234 5678',
    address: '42 Horton Place, Colombo 07, Sri Lanka',
    hours: 'Monday – Saturday, 10:00 AM – 7:00 PM',
    instagram: '@kevorstudio',
    copyrightYear: new Date().getFullYear(),
    logoMark: 'assets/icons/kevor-mark.png',
    logoWordmark: 'assets/icons/kevor-wordmark.png',
    logoFull: 'assets/icons/kevor-logo-full.png'
  },

  currency: {
    code: 'LKR',
    symbol: 'Rs.',
    locale: 'en-LK',
    decimals: 0
  },

  shipping: {
    freeThreshold: 10000,
    standardFee: 650,
    expressFee: 1450,
    standardDays: '2–4 business days',
    expressDays: 'Next business day (Colombo & suburbs)'
  },

  promoCodes: {
    KEVOR10: { type: 'percent', value: 10, label: '10% off your order' },
    WELCOME15: { type: 'percent', value: 15, label: '15% welcome privilege' },
    ESSENTIALS: { type: 'fixed', value: 1500, label: 'Rs. 1,500 off orders above Rs. 12,000', minSubtotal: 12000 }
  },

  announcements: [
    { text: 'Complimentary delivery on orders above Rs. 10,000', link: 'shop.html', cta: 'Shop now' },
    { text: 'Discover the KÉVOR Women’s Autumn / Everyday 26 Collection', link: 'collections.html', cta: 'Explore' }
  ],

  storageKeys: {
    cart: 'kevor_cart_v1',
    wishlist: 'kevor_wishlist_v1',
    recentSearches: 'kevor_recent_searches_v1',
    recentlyViewed: 'kevor_recently_viewed_v1',
    announcementDismissed: 'kevor_announcement_dismissed_v1',
    demoUser: 'kevor_demo_user_v1',
    demoOrders: 'kevor_demo_orders_v1',
    demoAddresses: 'kevor_demo_addresses_v1',
    lastOrder: 'kevor_last_order_v1'
  },

  api: {
    useRemoteApi: false,
    baseUrl: '/api/v1'
  }
};
