import crypto from 'crypto';
import fs from 'fs';
import path from 'path';
import type {
  CartItem,
  BuyerInfo,
  ShopierProductPayload,
  ShopierProductItem,
  ShopierWebhookPayload,
  WebhookResult,
  CheckoutSessionResult,
} from './types';

// Verified fallback Shopier CDN assets
export const SHOPIER_FALLBACK_IMAGES = {
  default: 'https://cdn.shopier.app/pictures_large/cosmocraft_a68214f3974a6dfe11f0654422956109.png',
  hotel: 'https://cdn.shopier.app/pictures_large/cosmocraft_5a2bd32748c581e77f0216da0033c9fa.png',
  spa: 'https://cdn.shopier.app/pictures_large/cosmocraft_290931b3e94aa85385b0c1f655799f8d.png',
  corporate: 'https://cdn.shopier.app/pictures_large/klevertextile_47b48dc7-40b6-4fb2-98a6-3112af70b74d.png',
} as const;

/**
 * Reads an environment variable from process.env or falls back to reading .env file directly.
 */
export function getEnv(key: string): string | undefined {
  if (process.env[key]) return process.env[key];
  try {
    const envPath = path.resolve(process.cwd(), '.env');
    if (fs.existsSync(envPath)) {
      const content = fs.readFileSync(envPath, 'utf8');
      const match = content.match(new RegExp(`${key}\\s*=\\s*["']?([^"'\\r\\n]+)["']?`));
      if (match) return match[1].trim();
    }
  } catch {
    // Ignore .env read error
  }
  return undefined;
}

/**
 * Validates and maps a cart item's image URL to an allowed Shopier CDN / CloudFront image URL.
 * Prevents Shopier 400 rejection on unauthorized image hosts.
 */
export function getValidShopierMediaUrl(item: Partial<CartItem>): string {
  const url = item?.imageUrl;
  if (url && typeof url === 'string') {
    if (
      (url.includes('cdn.shopier.app') || url.includes('cloudfront.net')) &&
      !url.includes('localhost') &&
      !url.includes('127.0.0.1')
    ) {
      return url;
    }
  }

  const title = (item?.title || '').toLowerCase();
  const cat = (item?.category || '').toLowerCase();
  const id = (item?.productId || item?.id || '').toLowerCase();

  if (cat === 'hotel' || id.includes('hotel') || title.includes('nevre') || title.includes('otel')) {
    return SHOPIER_FALLBACK_IMAGES.hotel;
  }
  if (cat === 'spa' || id.includes('spa') || title.includes('bornoz') || title.includes('havlu')) {
    return SHOPIER_FALLBACK_IMAGES.spa;
  }
  if (cat === 'corporate' || id.includes('chef') || title.includes('ceket') || title.includes('kostüm')) {
    return SHOPIER_FALLBACK_IMAGES.corporate;
  }

  return SHOPIER_FALLBACK_IMAGES.default;
}

/**
 * Creates a dynamic checkout product on Shopier for a given cart, or falls back to direct URL.
 */
export async function createShopierCheckoutSession(
  cart: CartItem[],
  buyer: BuyerInfo,
  totalAmount: number
): Promise<CheckoutSessionResult> {
  const pat = getEnv('SHOPIER_PAT');
  const shopSlug = getEnv('SHOPIER_SHOP_SLUG') || 'klevertextile';
  const defaultProductUrl = `https://www.shopier.com/${shopSlug}/51080291`;

  const firstItem = cart && cart[0];
  const directShopierUrl =
    firstItem?.shopierUrl && !firstItem.shopierUrl.endsWith(shopSlug)
      ? firstItem.shopierUrl
      : defaultProductUrl;

  if (!pat) {
    console.log('[Shopier] SHOPIER_PAT not found. Returning direct Shopier URL or simulation.');
    return { redirectUrl: directShopierUrl };
  }

  const orderId = `KLV-${Date.now()}-${Math.floor(1000 + Math.random() * 9000)}`;

  try {
    const itemsDescription = (cart || [])
      .map((item) => {
        const styleInfo = item.variant?.style ? ` [${item.variant.style}]` : '';
        const sizeInfo = ` (${item.variant?.size || 'Standart'})`;
        return `${item.quantity}x ${item.title}${styleInfo}${sizeInfo}`;
      })
      .join(', ');

    const fullDescription = `Sipariş No: ${orderId}\nMüşteri: ${buyer.firstName} ${buyer.lastName} (${buyer.phone})\nAdres: ${buyer.address}, ${buyer.district}/${buyer.city}\nÜrünler: ${itemsDescription}\nNot: ${buyer.orderNote || '-'}`;

    const mediaUrl = getValidShopierMediaUrl(firstItem);
    console.log('[Shopier] Creating dynamic checkout product with mediaUrl:', mediaUrl);

    const payload: ShopierProductPayload = {
      title: `Klever Textile Sipariş #${orderId}`,
      description: fullDescription,
      type: 'physical',
      media: [
        {
          type: 'image',
          url: mediaUrl,
          placement: 1,
        },
      ],
      priceData: {
        currency: 'TRY',
        price: totalAmount.toFixed(2),
      },
      stockQuantity: 1,
      shippingPayer: 'sellerPays',
      customListing: true,
      customNote: buyer.orderNote || 'Klever Textile Özel Üretim',
    };

    const response = await fetch('https://api.shopier.com/v1/products', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${pat}`,
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      },
      body: JSON.stringify(payload),
    });

    if (response.ok) {
      const product = await response.json();
      if (product && product.url) {
        console.log('[Shopier] Successfully created checkout product:', product.id, product.url);
        return { redirectUrl: product.url, orderId, productId: product.id };
      }
    } else {
      const errText = await response.text();
      console.warn('[Shopier] Failed to create dynamic product on Shopier:', response.status, errText);
    }
  } catch (err) {
    console.error('[Shopier] Error creating checkout product:', err);
  }

  console.log('[Shopier] Falling back to direct URL:', directShopierUrl);
  return { redirectUrl: directShopierUrl, orderId };
}

/**
 * Synchronizes a Shopier product document into Sanity dataset.
 */
export async function syncProductToSanity(shopierProduct: ShopierProductItem): Promise<boolean> {
  const sanityToken = getEnv('SANITY_API_TOKEN');
  const projectId = 'bsdd39m4';
  const dataset = 'production';

  if (!sanityToken) {
    console.warn('[Sanity Sync] SANITY_API_TOKEN not set, skipping automatic Sanity update.');
    return false;
  }

  const slug = (shopierProduct.title || 'urun')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');

  const doc = {
    _id: `product-${shopierProduct.id}`,
    _type: 'product',
    title: shopierProduct.title,
    slug: {
      _type: 'slug',
      current: `${slug}-${shopierProduct.id}`,
    },
    shopierId: String(shopierProduct.id),
    shopierUrl: shopierProduct.url || `https://www.shopier.com/klevertextile/${shopierProduct.id}`,
    price: parseFloat(shopierProduct.priceData?.price || 0),
    currency: shopierProduct.priceData?.currency || 'TRY',
    category: 'kitchen',
    badge: 'Yeni',
    inStock: shopierProduct.stockStatus !== 'outOfStock',
    imageUrl: shopierProduct.media?.[0]?.url || '',
    description: shopierProduct.description || '',
    customizable: true,
  };

  const mutationUrl = `https://${projectId}.api.sanity.io/v2023-05-03/data/mutate/${dataset}`;

  try {
    const res = await fetch(mutationUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${sanityToken}`,
      },
      body: JSON.stringify({
        mutations: [{ createOrReplace: doc }],
      }),
    });
    return res.ok;
  } catch (e) {
    console.error('[Sanity Sync] Mutation error:', e);
    return false;
  }
}

/**
 * Verifies the HMAC-SHA256 signature in the Shopier-Signature header.
 */
export function verifyShopierSignature(rawBody: string, signature: string | undefined): boolean {
  const secret = getEnv('SHOPIER_WEBHOOK_SECRET');
  if (!secret) {
    console.warn('[Shopier Webhook] SHOPIER_WEBHOOK_SECRET is not configured in .env. Accepting request without signature check.');
    return true;
  }

  if (!signature) {
    console.error('[Shopier Webhook] Missing Shopier-Signature header');
    return false;
  }

  const expectedSignature = crypto
    .createHmac('sha256', secret)
    .update(rawBody)
    .digest('hex');

  try {
    return crypto.timingSafeEqual(Buffer.from(expectedSignature, 'utf8'), Buffer.from(signature, 'utf8'));
  } catch {
    return false;
  }
}

/**
 * Processes incoming Shopier webhook requests.
 */
export async function handleShopierWebhook(
  rawBody: string,
  signature: string | undefined
): Promise<WebhookResult> {
  if (!verifyShopierSignature(rawBody, signature)) {
    return { ok: false, error: 'Unauthorized: Invalid Shopier signature', status: 401 };
  }

  let payload: ShopierWebhookPayload;
  try {
    payload = typeof rawBody === 'string' ? JSON.parse(rawBody) : rawBody;
  } catch {
    return { ok: false, error: 'Invalid JSON payload', status: 400 };
  }

  const event = payload.event;
  console.log(`[Shopier Webhook] Received event: ${event}`);

  if (event === 'product.created' || event === 'product.updated') {
    const product = payload.data || payload;
    const synced = await syncProductToSanity(product);
    return { ok: true, synced, event, productId: product?.id };
  }

  if (event === 'order.created') {
    const order = payload.data || payload;
    console.log(`[Shopier Webhook] New order created #${order?.id || order?.orderId}`);
    return { ok: true, orderReceived: true, event, orderId: order?.id };
  }

  return { ok: true, unhandledEvent: event };
}
