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
