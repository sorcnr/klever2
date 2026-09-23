export interface ProductVariation {
  id: string; // e.g. 'full-bib' | 'waist'
  name: string; // e.g. 'Full Bib Apron'
  nameTr?: string; // e.g. 'Tam Boy Önlük (Askılı)'
  sku?: string;
  price?: number; // Optional price override
  imageUrl?: string; // Specific preview image
  images?: string[]; // Specific image gallery
}

export interface ProductVariant {
  id: string;
  name: string;
  options: string[];
}

export interface Product {
  _id: string;
  title: string;
  slug: {
    current: string;
  };
  shopierId?: string;
  shopierUrl?: string;
  price: number;
  priceUsd?: number;
  currency: string;
  category: 'kitchen' | 'hotel' | 'spa' | 'corporate' | string;
  badge?: string;
  minOrder?: number;
  inStock?: boolean;
  stockQuantity?: number;
  imageUrl?: string;
  images?: Array<unknown>;
  image?: unknown;
  description: string;
  specs?: string[];
  customizable?: boolean;
  variations?: ProductVariation[];
  seo?: {
    metaTitle?: string;
    metaDescription?: string;
    metaKeywords?: string[];
  };
}

export interface CartItem {
  id: string;
  productId: string;
  title: string;
  price: number;
  priceUsd?: number;
  currency: string;
  imageUrl: string;
  quantity: number;
  minOrder: number;
  variation?: ProductVariation;
  variant?: {
    size?: string;
    color?: string;
    style?: string;
  };
  shopierUrl?: string;
  shopierId?: string;
}

export interface BuyerDetails {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  city: string;
  district: string;
  address: string;
  postcode?: string;
  orderNote?: string;
  companyName?: string;
  taxNumber?: string;
}

export type OrderStatus =
  | 'pending'           // Yeni Sipariş / Beklemede
  | 'in_production'     // Üretimde
  | 'quality_control'   // Kalite Kontrolde
  | 'shipped'           // Kargoda
  | 'delivered'         // Teslim Edildi
  | 'cancelled';        // İptal

export interface OrderTimelineEvent {
  status: OrderStatus;
  timestamp: string;
  title: string;
  note?: string;
  author?: string;
}

export interface OrderItem {
  id: string;
  productId: string;
  title: string;
  price: number;
  priceUsd?: number;
  quantity: number;
  imageUrl?: string;
  variation?: string;
  size?: string;
  color?: string;
}

export interface Order {
  id: string; // e.g. KLV-2026-0819
  createdAt: string;
  updatedAt: string;
  buyer: BuyerDetails;
  items: OrderItem[];
  subtotal: number;
  shippingCost: number;
  totalAmount: number;
  currency: string;
  status: OrderStatus;
  paymentMethod: string;
  paymentStatus: 'paid' | 'pending' | 'failed' | 'refunded';
  cargoCompany?: string; // 'Yurtiçi Kargo' | 'MNG Kargo' | 'Aras Kargo' | 'DHL' | etc.
  trackingNumber?: string;
  trackingUrl?: string;
  internalNotes?: string;
  timeline: OrderTimelineEvent[];
}

export interface AdminStats {
  totalRevenue: number;
  totalOrders: number;
  averageOrderValue: number;
  counts: {
    pending: number;
    in_production: number;
    quality_control: number;
    shipped: number;
    delivered: number;
    cancelled: number;
  };
  recentOrders: Order[];
}

