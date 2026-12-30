/* ==========================================================================
   KÉVOR (V2) — Ladies' Catalogue Service Layer
   ========================================================================== */

import { V2_PRODUCTS, V2_JOURNAL, V2_LOOK_HOTSPOTS } from '../data/catalogue.js';

export const V2Catalogue = {
  all() { return V2_PRODUCTS; },
  bySlug(slug) { return V2_PRODUCTS.find((p) => p.slug === slug) || V2_PRODUCTS[0]; },
  byId(id) { return V2_PRODUCTS.find((p) => p.id === id) || null; },
  journal() { return V2_JOURNAL; },
  article(slug) { return V2_JOURNAL.find((a) => a.slug === slug) || V2_JOURNAL[0]; },
  hotspots() { return V2_LOOK_HOTSPOTS; },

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
    const clean = String(q || '').trim().toLowerCase();
    if (!clean) return [];
    const tokens = clean.split(/\s+/).filter(Boolean);
    return V2_PRODUCTS.filter((p) => {
      const text = [p.name, p.silhouette, p.category, p.collection, p.material, p.description, ...p.colours.map((c) => c.name)].join(' ').toLowerCase();
      return tokens.every((t) => text.includes(t));
    });
  },

  related(product, n = 4) {
    return V2_PRODUCTS.filter((p) => p.id !== product.id)
      .sort((a, b) => {
        const sa = (a.category === product.category ? 3 : 0) + (a.collection === product.collection ? 2 : 0) + (a.silhouette === product.silhouette ? 1 : 0);
        const sb = (b.category === product.category ? 3 : 0) + (b.collection === product.collection ? 2 : 0) + (b.silhouette === product.silhouette ? 1 : 0);
        return sb - sa;
      })
      .slice(0, n);
  },

  completeLook(product, n = 4) {
    return V2_PRODUCTS.filter((p) => p.id !== product.id && p.category !== product.category).slice(0, n);
  }
};
