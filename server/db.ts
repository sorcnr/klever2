import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import type { Order, OrderStatus, AdminStats } from '../src/types/shop';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DATA_DIR = path.resolve(__dirname, 'data');
const ORDERS_FILE = path.join(DATA_DIR, 'orders.json');
const PRODUCTS_FILE = path.join(DATA_DIR, 'products.json');

// Ensure data directory exists
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

// Initial realistic seed orders to demonstrate all statuses
const SEED_ORDERS: Order[] = [
  {
    id: 'KLV-948123',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 18).toISOString(), // 18 hours ago
    updatedAt: new Date(Date.now() - 1000 * 60 * 60 * 4).toISOString(),
    status: 'in_production',
    paymentStatus: 'paid',
    paymentMethod: 'Shopier / Kredi Kartı',
    subtotal: 185000,
    shippingCost: 0,
    totalAmount: 185000,
    currency: 'TRY',
    buyer: {
      firstName: 'Murat',
      lastName: 'Kaya',
      companyName: 'Kaya Palazzo Resort Bodrum',
      email: 'm.kaya@kayahotels.com.tr',
      phone: '+90 532 444 89 21',
      city: 'Muğla',
      district: 'Bodrum',
      address: 'Torba Mah. Rıza Anter Cad. No:95, Kaya Palazzo Resort Mutfak Satın Alma',
      orderNote: 'Göğüs kısmında altın simli nakış logo yer alacak. Vektörel logo e-posta ile iletildi.',
    },
    items: [
      {
        id: 'item-1',
        productId: 'product-51080291',
        title: 'Savoy Chef Bib Apron | Özel Logo Nakışlı Şef Önlüğü',
        price: 3700,
        quantity: 50,
        imageUrl: 'https://cdn.shopier.app/pictures_large/klevertextile_a956a722-ed62-474c-9e86-48da4a3547a8.png',
        variation: 'Askılı Tam Boy Önlük',
        size: 'Standart (Ayarlanabilir)',
      },
    ],
    internalNotes: 'Kumaş kesimi tamamlandı. Atölyede göğüs nakışı işleniyor. Cuma gününe kadar kalite kontrole devredilecek.',
    timeline: [
      {
        status: 'pending',
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 18).toISOString(),
        title: 'Sipariş Alındı',
        note: 'Online ödeme başarıyla onaylandı.',
      },
      {
        status: 'in_production',
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 12).toISOString(),
        title: 'Üretime Alındı',
        note: 'Kumaş kesim ve nakış bandına aktarıldı.',
      },
    ],
  },
  {
    id: 'KLV-942851',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 42).toISOString(), // ~2 days ago
    updatedAt: new Date(Date.now() - 1000 * 60 * 60 * 6).toISOString(),
    status: 'quality_control',
    paymentStatus: 'paid',
    paymentMethod: 'Havale / EFT Kurumsal',
    subtotal: 92500,
    shippingCost: 0,
    totalAmount: 92500,
    currency: 'TRY',
    buyer: {
      firstName: 'Zeynep',
      lastName: 'Erdoğan',
      companyName: 'Zevq Brasserie & Lounge',
      email: 'zeynep@zevq.com',
      phone: '+90 533 111 23 45',
      city: 'İstanbul',
      district: 'Şişli',
      address: 'Abdi İpekçi Cad. No:24/A Nişantaşı',
      orderNote: 'Ön cep üzerine minimalist Z harfi nakış yapılacak.',
    },
    items: [
      {
        id: 'item-2',
        productId: 'product-51104233',
        title: 'Savoy Striped Service Bib Apron | Lüks Çizgili Servis Önlüğü',
        price: 3700,
        quantity: 25,
        imageUrl: 'https://cdn.shopier.app/pictures_large/klevertextile_176cf95b-0a5e-41d0-81b9-0b4395e28402.png',
        variation: 'Dikey Çizgili Klasik Kesim',
        size: 'Standart',
      },
    ],
    internalNotes: 'Dikiş ve overlok tamamlandı. Kalite kontrol masasında iplik temizleme ve dikiş sıklığı inceleniyor.',
    timeline: [
      {
        status: 'pending',
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 42).toISOString(),
        title: 'Sipariş Onaylandı',
        note: 'Kurumsal fatura ve nakış tasarımı onaylandı.',
      },
      {
        status: 'in_production',
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 28).toISOString(),
        title: 'Üretimde',
        note: 'Dikiş ve montaj tamamlandı.',
      },
      {
        status: 'quality_control',
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 6).toISOString(),
        title: 'Kalite Kontrolde',
        note: 'Ölçü, dikiş mukavemeti ve nakış netliği kontrol ediliyor.',
      },
    ],
  },
  {
    id: 'KLV-938210',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 72).toISOString(), // 3 days ago
    updatedAt: new Date(Date.now() - 1000 * 60 * 60 * 10).toISOString(),
    status: 'shipped',
    paymentStatus: 'paid',
    paymentMethod: 'Shopier / Kredi Kartı',
    subtotal: 74000,
    shippingCost: 0,
    totalAmount: 74000,
    currency: 'TRY',
    cargoCompany: 'Yurtiçi Kargo',
    trackingNumber: 'YK-849201948',
    trackingUrl: 'https://www.yurticikargo.com/tr/online-servisler/gonderi-sorgula?code=YK-849201948',
    buyer: {
      firstName: 'Can',
      lastName: 'Öztürk',
      companyName: 'Biblos Resort Alaçatı',
      email: 'c.ozturk@biblosalacati.com',
      phone: '+90 530 890 12 34',
      city: 'İzmir',
      district: 'Çeşme',
      address: 'Alaçatı Mah. 18012 Sok. No:2/A, Biblos Resort Satın Alma Ofisi',
      orderNote: 'Acil yaz sezonu açılışı için kargoya verilmesi rica olunur.',
    },
    items: [
      {
        id: 'item-3',
        productId: 'product-51080291',
        title: 'Savoy Chef Bib Apron | Custom Logo Hospitality Chef Apron',
        price: 3700,
        quantity: 20,
        imageUrl: 'https://cdn.shopier.app/pictures_large/klevertextile_a956a722-ed62-474c-9e86-48da4a3547a8.png',
        variation: 'Koleksiyon Özel',
      },
    ],
    internalNotes: 'Özel Klever koruyucu kutulama ile paketlendi. Yurtiçi Kargo kuryesine teslim edildi.',
    timeline: [
      {
        status: 'pending',
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 72).toISOString(),
        title: 'Sipariş Oluşturuldu',
      },
      {
        status: 'in_production',
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 48).toISOString(),
        title: 'Üretimde',
      },
      {
        status: 'quality_control',
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 20).toISOString(),
        title: 'Kalite Kontrol Başarılı',
        note: 'Tüm kontrollerden tam not aldı, ütülendi ve paketlendi.',
      },
      {
        status: 'shipped',
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 10).toISOString(),
        title: 'Kargoya Verildi',
        note: 'Yurtiçi Kargo (Takip No: YK-849201948)',
      },
    ],
  },
  {
    id: 'KLV-927110',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 120).toISOString(), // 5 days ago
    updatedAt: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(),
    status: 'delivered',
    paymentStatus: 'paid',
    paymentMethod: 'Shopier / Kredi Kartı',
    subtotal: 55500,
    shippingCost: 0,
    totalAmount: 55500,
    currency: 'TRY',
    cargoCompany: 'Aras Kargo',
    trackingNumber: 'ARAS-718293019',
    buyer: {
      firstName: 'Selin',
      lastName: 'Aksoy',
      companyName: 'Casa Mimas Butik Otel',
      email: 'selin@casamimas.com',
      phone: '+90 535 777 88 99',
      city: 'İzmir',
      district: 'Karaburun',
      address: 'Mordoğan Mah. İskele Mevkii No:12 Karaburun',
      orderNote: 'Logo baskılı.',
    },
    items: [
      {
        id: 'item-4',
        productId: 'product-51104233',
        title: 'Savoy Striped Service Bib Apron',
        price: 3700,
        quantity: 15,
        imageUrl: 'https://cdn.shopier.app/pictures_large/klevertextile_176cf95b-0a5e-41d0-81b9-0b4395e28402.png',
      },
    ],
    internalNotes: 'Müşteri memnuniyet teyidi alındı.',
    timeline: [
      {
        status: 'pending',
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 120).toISOString(),
        title: 'Sipariş Alındı',
      },
      {
        status: 'in_production',
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 96).toISOString(),
        title: 'Üretimde',
      },
      {
        status: 'quality_control',
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 48).toISOString(),
        title: 'Kalite Kontrolde',
      },
      {
        status: 'shipped',
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 36).toISOString(),
        title: 'Kargoya Verildi',
      },
      {
        status: 'delivered',
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(),
        title: 'Teslim Edildi',
        note: 'Selin Aksoy tarafından teslim alındı.',
      },
    ],
  },
  {
    id: 'KLV-915432',
    createdAt: new Date(Date.now() - 1000 * 60 * 45).toISOString(), // 45 mins ago
    updatedAt: new Date(Date.now() - 1000 * 60 * 45).toISOString(),
    status: 'pending',
    paymentStatus: 'paid',
    paymentMethod: 'Shopier / Kredi Kartı',
    subtotal: 37000,
    shippingCost: 0,
    totalAmount: 37000,
    currency: 'TRY',
    buyer: {
      firstName: 'Emre',
      lastName: 'Demir',
      companyName: 'Bornova Gastronomi Akademisi',
      email: 'emre@bornovagastro.com',
      phone: '+90 544 321 00 11',
      city: 'İzmir',
      district: 'Bornova',
      address: 'Kazımdirik Mah. Sanayi Cad. No:18/2',
      orderNote: 'Logo örneği WhatsApp üzerinden gönderildi.',
    },
    items: [
      {
        id: 'item-5',
        productId: 'product-51080291',
        title: 'Savoy Chef Bib Apron',
        price: 3700,
        quantity: 10,
        imageUrl: 'https://cdn.shopier.app/pictures_large/klevertextile_a956a722-ed62-474c-9e86-48da4a3547a8.png',
      },
    ],
    internalNotes: 'Yeni gelen sipariş. Atölye şefine logo aktarılacak.',
    timeline: [
      {
        status: 'pending',
        timestamp: new Date(Date.now() - 1000 * 60 * 45).toISOString(),
        title: 'Yeni Sipariş Alındı',
        note: 'Ödeme onaylandı. Üretim sırası bekleniyor.',
      },
    ],
  },
];

/**
 * Reads all orders from JSON file (or seeds with defaults if empty/missing)
 */
export function readOrders(): Order[] {
  try {
    if (!fs.existsSync(ORDERS_FILE)) {
      writeOrders(SEED_ORDERS);
      return SEED_ORDERS;
    }
    const data = fs.readFileSync(ORDERS_FILE, 'utf-8');
    const parsed = JSON.parse(data);
    if (!Array.isArray(parsed) || parsed.length === 0) {
      writeOrders(SEED_ORDERS);
      return SEED_ORDERS;
    }
    return parsed;
  } catch (err) {
    console.error('[DB] Error reading orders:', err);
    return SEED_ORDERS;
  }
}

/**
 * Writes orders to JSON file safely
 */
export function writeOrders(orders: Order[]): void {
  try {
    fs.writeFileSync(ORDERS_FILE, JSON.stringify(orders, null, 2), 'utf-8');
  } catch (err) {
    console.error('[DB] Error writing orders:', err);
  }
}

/**
 * Finds order by ID or tracking number
 */
export function getOrderById(id: string): Order | undefined {
  const orders = readOrders();
  const cleanId = id.trim().toLowerCase();
  return orders.find(
    (o) =>
      o.id.toLowerCase() === cleanId ||
      (o.trackingNumber && o.trackingNumber.toLowerCase() === cleanId) ||
      o.buyer.phone.replace(/\D/g, '') === cleanId.replace(/\D/g, '')
  );
}

/**
 * Creates a new order
 */
export function createOrder(orderData: Partial<Order>): Order {
  const orders = readOrders();
  const id = orderData.id || `KLV-${Math.floor(100000 + Math.random() * 900000)}`;
  const now = new Date().toISOString();

  const newOrder: Order = {
    id,
    createdAt: orderData.createdAt || now,
    updatedAt: now,
    buyer: orderData.buyer || {
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      city: '',
      district: '',
      address: '',
    },
    items: orderData.items || [],
    subtotal: orderData.subtotal || 0,
    shippingCost: orderData.shippingCost || 0,
    totalAmount: orderData.totalAmount || 0,
    currency: orderData.currency || 'TRY',
    status: orderData.status || 'pending',
    paymentMethod: orderData.paymentMethod || 'Kredi Kartı',
    paymentStatus: orderData.paymentStatus || 'paid',
    cargoCompany: orderData.cargoCompany,
    trackingNumber: orderData.trackingNumber,
    trackingUrl: orderData.trackingUrl,
    internalNotes: orderData.internalNotes,
    timeline: orderData.timeline || [
      {
        status: orderData.status || 'pending',
        timestamp: now,
        title: 'Sipariş Oluşturuldu',
        note: 'Sipariş sisteme kaydedildi.',
      },
    ],
  };

  orders.unshift(newOrder);
  writeOrders(orders);
  return newOrder;
}

/**
 * Status titles in Turkish for timeline events
 */
const STATUS_LABELS: Record<OrderStatus, string> = {
  pending: 'Yeni Sipariş Alındı',
  in_production: 'Üretime Alındı (Atölye)',
  quality_control: 'Kalite Kontrol Aşamasına Geçti',
  shipped: 'Kargoya Verildi',
  delivered: 'Müşteriye Teslim Edildi',
  cancelled: 'Sipariş İptal Edildi',
};

/**
 * Updates an existing order
 */
export function updateOrder(id: string, updates: Partial<Order>): Order | null {
  const orders = readOrders();
  const index = orders.findIndex((o) => o.id.toLowerCase() === id.toLowerCase());
  if (index === -1) return null;

  const current = orders[index];
  const now = new Date().toISOString();

  // If status is changed, push a new timeline event
  const updatedTimeline = [...(current.timeline || [])];
  if (updates.status && updates.status !== current.status) {
    const title = STATUS_LABELS[updates.status] || 'Durum Güncellendi';
    let note = '';
    if (updates.status === 'in_production') note = 'Kesim, dikim veya nakış bandında.';
    if (updates.status === 'quality_control') note = 'Son kalite ve paketleme kontrolünde.';
    if (updates.status === 'shipped') {
      const cargo = updates.cargoCompany || current.cargoCompany || 'Kargo';
      const tracking = updates.trackingNumber || current.trackingNumber || '';
      note = `${cargo} ile gönderildi. ${tracking ? `(Takip: ${tracking})` : ''}`;
    }
    if (updates.status === 'delivered') note = 'Teslimat başarıyla tamamlandı.';
    if (updates.status === 'cancelled') note = 'Sipariş iptal edildi.';

    updatedTimeline.push({
      status: updates.status,
      timestamp: now,
      title,
      note,
      author: 'Admin',
    });
  }

  const updatedOrder: Order = {
    ...current,
    ...updates,
    updatedAt: now,
    timeline: updatedTimeline,
  };

  orders[index] = updatedOrder;
  writeOrders(orders);
  return updatedOrder;
}

/**
 * Deletes an order
 */
export function deleteOrder(id: string): boolean {
  const orders = readOrders();
  const filtered = orders.filter((o) => o.id.toLowerCase() !== id.toLowerCase());
  if (filtered.length === orders.length) return false;
  writeOrders(filtered);
  return true;
}

/**
 * Calculates aggregated shop & order statistics
 */
export function getAdminStats(): AdminStats {
  const orders = readOrders();
  const totalOrders = orders.length;
  const validOrders = orders.filter((o) => o.status !== 'cancelled');
  const totalRevenue = validOrders.reduce((sum, o) => sum + (o.totalAmount || 0), 0);
  const averageOrderValue = validOrders.length > 0 ? Math.round(totalRevenue / validOrders.length) : 0;

  const counts: Record<OrderStatus, number> = {
    pending: 0,
    in_production: 0,
    quality_control: 0,
    shipped: 0,
    delivered: 0,
    cancelled: 0,
  };

  orders.forEach((o) => {
    if (counts[o.status] !== undefined) {
      counts[o.status]++;
    }
  });

  return {
    totalRevenue,
    totalOrders,
    averageOrderValue,
    counts,
    recentOrders: orders.slice(0, 10),
  };
}

/**
 * Reads products from products.json
 */
export function readCustomProducts(): any[] {
  try {
    if (!fs.existsSync(PRODUCTS_FILE)) {
      return [];
    }
    const data = fs.readFileSync(PRODUCTS_FILE, 'utf-8');
    return JSON.parse(data);
  } catch (err) {
    console.error('[DB] Error reading custom products:', err);
    return [];
  }
}

/**
 * Writes products to products.json
 */
export function writeCustomProducts(products: any[]): void {
  try {
    fs.writeFileSync(PRODUCTS_FILE, JSON.stringify(products, null, 2), 'utf-8');
  } catch (err) {
    console.error('[DB] Error writing custom products:', err);
  }
}
