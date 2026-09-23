export interface CartVariant {
  size?: string;
  color?: string;
  [key: string]: unknown;
}

export interface CartItem {
  id?: string;
  productId?: string;
  title: string;
  price: number;
  priceUsd?: number;
  quantity: number;
  category?: string;
  imageUrl?: string;
  shopierUrl?: string;
  variant?: CartVariant;
}

export interface BuyerInfo {
  firstName: string;
  lastName: string;
  email?: string;
  phone: string;
  address: string;
  city: string;
  district: string;
  orderNote?: string;
}

export interface ShopierMedia {
  type: 'image' | 'video';
  url: string;
  placement?: number;
}

export interface ShopierPriceData {
  currency: string;
  price: string;
}

export interface ShopierProductPayload {
  title: string;
  description: string;
  type: 'physical' | 'digital';
  media: ShopierMedia[];
  priceData: ShopierPriceData;
  stockQuantity: number;
  shippingPayer: 'sellerPays' | 'buyerPays';
  customListing?: boolean;
  customNote?: string;
}

export interface ShopierProductItem {
  id: string | number;
  title?: string;
  description?: string;
  priceData?: {
    currency?: string;
    price?: string;
  };
  media?: Array<{
    type?: string;
    url?: string;
  }>;
  stockStatus?: string;
  url?: string;
  [key: string]: unknown;
}

export type ShopierWebhookEvent =
  | 'product.created'
  | 'product.updated'
  | 'order.created'
  | 'order.fulfilled'
  | 'order.addressUpdated'
  | 'refund.requested'
  | 'refund.updated';

export interface ShopierWebhookPayload {
  event: ShopierWebhookEvent;
  data?: unknown;
  [key: string]: unknown;
}

export interface WebhookResult {
  ok: boolean;
  synced?: boolean;
  event?: string;
  productId?: string | number;
  orderReceived?: boolean;
  orderId?: string | number;
  unhandledEvent?: string;
  error?: string;
  status?: number;
}

export interface CheckoutSessionResult {
  redirectUrl: string;
  orderId?: string;
  productId?: string;
}
