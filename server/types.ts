export interface CartVariant {
  size?: string;
  color?: string;
  [key: string]: any;
}

export interface CartItem {
  id?: string;
  productId?: string;
  title: string;
  price: number;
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
  data?: any;
  [key: string]: any;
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
