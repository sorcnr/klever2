import { urlFor } from '../lib/sanity';
import { Product } from '../types/shop';

const FALLBACK_IMAGE = '/img/main-klever.jpg';

/**
 * Safely converts an unknown image item (Sanity image object, string URL, or imported asset)
 * into a valid image URL string.
 */
export function resolveSingleImageUrl(source: unknown): string | null {
  if (!source) return null;

  // If already a direct string URL or path
  if (typeof source === 'string') {
    const trimmed = source.trim();
    return trimmed.length > 0 ? trimmed : null;
  }

  // If an object with a direct url property (e.g. Shopier media object { url: "..." })
  if (typeof source === 'object' && source !== null) {
    const obj = source as Record<string, unknown>;
    if (typeof obj.url === 'string' && obj.url.trim().length > 0) {
      return obj.url.trim();
    }
    if (typeof obj.secure_url === 'string' && obj.secure_url.trim().length > 0) {
      return obj.secure_url.trim();
    }

    // Attempt to resolve through Sanity image builder
    try {
      // Sanity image asset references usually have an `asset` property or `_type: 'image'`
      const sanityUrl = urlFor(source as Parameters<typeof urlFor>[0])
        ?.auto('format')
        ?.width(1400)
        ?.quality(90)
        ?.url();

      if (sanityUrl) return sanityUrl;
    } catch {
      // Ignore Sanity builder parsing errors for non-Sanity objects
    }
  }

  return null;
}

/**
 * Resolves an array of high-resolution image URLs for a product.
 * Checks `images` (array), `image` (legacy single), and `imageUrl` (external URL).
 */
export function resolveProductImages(product: Product | null | undefined): string[] {
  if (!product) return [FALLBACK_IMAGE];

  const results: string[] = [];

  // 1. Check images array
  if (Array.isArray(product.images) && product.images.length > 0) {
    for (const item of product.images) {
      const url = resolveSingleImageUrl(item);
      if (url && !results.includes(url)) {
        results.push(url);
      }
    }
  }

  // 2. Check legacy single image
  if (product.image) {
    const url = resolveSingleImageUrl(product.image);
    if (url && !results.includes(url)) {
      results.push(url);
    }
  }

  // 3. Check imageUrl string
  if (product.imageUrl) {
    const url = resolveSingleImageUrl(product.imageUrl);
    if (url && !results.includes(url)) {
      results.push(url);
    }
  }

  return results.length > 0 ? results : [FALLBACK_IMAGE];
}

/**
 * Returns the primary (cover) image URL for a product.
 */
export function resolvePrimaryProductImage(product: Product | null | undefined): string {
  const images = resolveProductImages(product);
  return images[0] || FALLBACK_IMAGE;
}
