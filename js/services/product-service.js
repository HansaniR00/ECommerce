/* ==========================================================================
   KÉVOR — Product & Content Service Layer
   ========================================================================== */

import { CONFIG } from '../config.js';
import { PRODUCTS, COLLECTIONS, JOURNAL_ARTICLES } from '../data/products.js';

class ProductServiceClass {
  async getAllProducts() {
    if (CONFIG.api.useRemoteApi) {
      const res = await fetch(`${CONFIG.api.baseUrl}/products`);
      if (!res.ok) throw new Error('Unable to load products');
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
    return (
      product.variants.find(
        (v) => v.colour.toLowerCase() === String(colourName).toLowerCase() && v.size === size
      ) || null
    );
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
    const q = String(query || '').trim().toLowerCase();
    if (!q) return [];
    const tokens = q.split(/\s+/).filter(Boolean);
    return PRODUCTS.filter((p) => {
      const haystack = [
        p.name,
        p.category,
        p.collection,
        p.silhouette || '',
        p.description,
        p.material,
        ...p.colours.map((c) => c.name),
        ...(p.keywords || [])
      ]
        .join(' ')
        .toLowerCase();
      return tokens.every((t) => haystack.includes(t));
    });
  }

  getRelatedProducts(product, limit = 4) {
    if (!product) return PRODUCTS.slice(0, limit);
    return PRODUCTS.filter((p) => p.id !== product.id)
      .sort((a, b) => {
        const scoreA =
          (a.category === product.category ? 3 : 0) +
          (a.collection === product.collection ? 2 : 0) +
          (a.silhouette === product.silhouette ? 1 : 0);
        const scoreB =
          (b.category === product.category ? 3 : 0) +
          (b.collection === product.collection ? 2 : 0) +
          (b.silhouette === product.silhouette ? 1 : 0);
        return scoreB - scoreA;
      })
      .slice(0, limit);
  }

  getCompleteTheLook(product, limit = 4) {
    if (!product) return PRODUCTS.slice(0, limit);
    return PRODUCTS.filter((p) => p.id !== product.id && p.category !== product.category).slice(0, limit);
  }
}

export const ProductService = new ProductServiceClass();
