import { Product } from '../types/shop';
import { fallbackProducts } from '../data/shopProducts';
import { client } from '../lib/sanity';

const PRODUCTS_STORAGE_KEY = 'klever_custom_products_v1';

function getStoredCustomProducts(): Product[] {
  try {
    const raw = localStorage.getItem(PRODUCTS_STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveStoredCustomProducts(products: Product[]) {
  try {
    localStorage.setItem(PRODUCTS_STORAGE_KEY, JSON.stringify(products));
  } catch (e) {
    console.error('Failed to store custom products:', e);
  }
}

export const productService = {
  /**
   * Retrieves merged list of products (defaults + custom edits/additions)
   */
  async getProducts(): Promise<Product[]> {
    // 1. First get locally stored custom products / overrides
    const customList = getStoredCustomProducts();

    // 2. Try fetching from Sanity or API if possible
    let sanityList: Product[] = [];
    try {
      const data = await client.fetch<Product[]>(
        `*[_type == "product"] | order(_createdAt desc) {
          _id,
          title,
          slug,
          shopierId,
          shopierUrl,
          price,
          priceUsd,
          currency,
          category,
          badge,
          minOrder,
          inStock,
          stockQuantity,
          imageUrl,
          images,
          image,
          description,
          specs,
          customizable,
          variations,
          seo
        }`
      );
      if (Array.isArray(data) && data.length > 0) {
        sanityList = data;
      }
    } catch {
      // Fallback
    }

    // Merge baseline: start with fallbackProducts
    const baseMap = new Map<string, Product>();
    fallbackProducts.forEach((p) => baseMap.set(p._id, p));

    // Overlay Sanity products (preserving curated lifestyle images from fallbackProducts if defined)
    sanityList.forEach((p) => {
      const fallback = baseMap.get(p._id);
      if (fallback) {
        baseMap.set(p._id, {
          ...p,
          imageUrl: fallback.imageUrl || p.imageUrl,
          images: fallback.images && fallback.images.length > 0 ? fallback.images : p.images,
          variations: p.variations && p.variations.length > 0 ? p.variations : fallback.variations,
        });
      } else {
        baseMap.set(p._id, p);
      }
    });

    // Overlay Custom / Admin overrides
    customList.forEach((p) => baseMap.set(p._id, { ...baseMap.get(p._id), ...p }));

    return Array.from(baseMap.values());
  },

  /**
   * Get single product by id or slug
   */
  async getProduct(id: string): Promise<Product | null> {
    const all = await this.getProducts();
    const cleanId = id.trim().toLowerCase();
    const found = all.find(
      (p) =>
        p._id.toLowerCase() === cleanId ||
        p.slug.current.toLowerCase() === cleanId ||
        (p.shopierId && p.shopierId.toLowerCase() === cleanId)
    );
    return found || null;
  },

  /**
   * Adds a new product to the catalog
   */
  async createProduct(productData: Partial<Product>): Promise<Product> {
    const customList = getStoredCustomProducts();
    const randomId = `${Math.floor(10000000 + Math.random() * 90000000)}`;
    const slugBase = (productData.title || 'urun')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');

    const newProd: Product = {
      _id: productData._id || `product-${randomId}`,
      title: productData.title || 'Yeni Klever Ürünü',
      slug: productData.slug || { current: `${slugBase}-${randomId}` },
      price: productData.price || 0,
      priceUsd: productData.priceUsd,
      currency: productData.currency || 'TRY',
      category: productData.category || 'kitchen',
      badge: productData.badge || 'YENİ KOLEKSİYON',
      minOrder: productData.minOrder || 10,
      inStock: productData.inStock !== false,
      stockQuantity: productData.stockQuantity || 100,
      imageUrl:
        productData.imageUrl ||
        'https://cdn.shopier.app/pictures_large/klevertextile_a956a722-ed62-474c-9e86-48da4a3547a8.png',
      images: productData.images || [],
      description: productData.description || '',
      specs: productData.specs || [],
      customizable: productData.customizable !== false,
      shopierId: randomId,
      shopierUrl: `https://www.shopier.com/klevertextile/${randomId}`,
    };

    customList.unshift(newProd);
    saveStoredCustomProducts(customList);

    // Also inform backend if available
    try {
      await fetch('/api/admin/products', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newProd),
      });
    } catch {
      // Offline
    }

    return newProd;
  },

  /**
   * Updates an existing product
   */
  async updateProduct(id: string, updates: Partial<Product>): Promise<Product> {
    const customList = getStoredCustomProducts();
    const existingIdx = customList.findIndex((p) => p._id === id || p.shopierId === id);

    let updated: Product;
    if (existingIdx !== -1) {
      updated = { ...customList[existingIdx], ...updates };
      customList[existingIdx] = updated;
    } else {
      // Find from fallbacks
      const base = fallbackProducts.find((p) => p._id === id || p.shopierId === id);
      updated = { ...(base as Product), ...updates, _id: id };
      customList.unshift(updated);
    }

    saveStoredCustomProducts(customList);

    // Sync to backend
    try {
      await fetch(`/api/admin/products/${encodeURIComponent(id)}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updated),
      });
    } catch {
      // Offline
    }

    return updated;
  },

  /**
   * Toggles inStock state for a product
   */
  async toggleStock(id: string): Promise<Product> {
    const prod = await this.getProduct(id);
    if (!prod) throw new Error('Product not found');
    const newState = !prod.inStock;
    return this.updateProduct(id, { inStock: newState });
  },

  /**
   * Deletes a custom product or marks default as inactive
   */
  async deleteProduct(id: string): Promise<boolean> {
    const customList = getStoredCustomProducts();
    const filtered = customList.filter((p) => p._id !== id && p.shopierId !== id);
    saveStoredCustomProducts(filtered);

    try {
      await fetch(`/api/admin/products/${encodeURIComponent(id)}`, {
        method: 'DELETE',
      });
    } catch {
      // Offline
    }

    return true;
  },

  /**
   * Resets all custom products to the defaults
   */
  resetToDefaults(): void {
    localStorage.removeItem(PRODUCTS_STORAGE_KEY);
  },
};
