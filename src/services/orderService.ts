import { Order, OrderStatus, AdminStats } from '../types/shop';

const ORDERS_STORAGE_KEY = 'klever_admin_orders_cache';

// Seed sample orders if completely empty
const DEFAULT_ORDERS: Order[] = [
  {
    id: 'KLV-948123',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 18).toISOString(),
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
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 42).toISOString(),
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
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 72).toISOString(),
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
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 120).toISOString(),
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
    createdAt: new Date(Date.now() - 1000 * 60 * 45).toISOString(),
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

function getCachedOrders(): Order[] {
  try {
    const raw = localStorage.getItem(ORDERS_STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(DEFAULT_ORDERS));
      return DEFAULT_ORDERS;
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : DEFAULT_ORDERS;
  } catch {
    return DEFAULT_ORDERS;
  }
}

function saveCachedOrders(orders: Order[]) {
  try {
    localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(orders));
  } catch (e) {
    console.error('Failed to cache orders:', e);
  }
}

export const orderService = {
  /**
   * Fetches all orders from backend with localStorage fallback
   */
  async fetchOrders(query?: string): Promise<Order[]> {
    try {
      const url = query ? `/api/admin/orders?q=${encodeURIComponent(query)}` : '/api/admin/orders';
      const res = await fetch(url);
      if (res.ok) {
        const data = await res.json();
        if (Array.isArray(data) && data.length > 0) {
          saveCachedOrders(data);
          return data;
        }
      }
    } catch {
      // Offline fallback
    }

    const cached = getCachedOrders();
    if (!query) return cached;
    const q = query.toLowerCase();
    return cached.filter(
      (o) =>
        o.id.toLowerCase().includes(q) ||
        o.buyer.firstName.toLowerCase().includes(q) ||
        o.buyer.lastName.toLowerCase().includes(q) ||
        (o.buyer.companyName && o.buyer.companyName.toLowerCase().includes(q)) ||
        (o.trackingNumber && o.trackingNumber.toLowerCase().includes(q))
    );
  },

  /**
   * Look up an order by ID or tracking code or phone
   */
  async getOrder(id: string): Promise<Order | null> {
    const cleanId = id.trim();
    try {
      const res = await fetch(`/api/admin/orders/${encodeURIComponent(cleanId)}`);
      if (res.ok) {
        const data = await res.json();
        return data;
      }
    } catch {
      // Offline
    }

    const cached = getCachedOrders();
    const found = cached.find(
      (o) =>
        o.id.toLowerCase() === cleanId.toLowerCase() ||
        (o.trackingNumber && o.trackingNumber.toLowerCase() === cleanId.toLowerCase()) ||
        o.buyer.phone.replace(/\D/g, '') === cleanId.replace(/\D/g, '')
    );
    return found || null;
  },

  /**
   * Updates order status with automatic timeline event addition
   */
  async updateOrderStatus(
    orderId: string,
    status: OrderStatus,
    note?: string,
    author = 'Yönetici'
  ): Promise<Order> {
    const now = new Date().toISOString();
    const statusTitles: Record<OrderStatus, string> = {
      pending: 'Sipariş Beklemede / Yeni',
      in_production: 'Üretime Alındı (Atölye)',
      quality_control: 'Kalite Kontrol Aşamasına Geçti',
      shipped: 'Kargoya Teslim Edildi',
      delivered: 'Sipariş Teslim Edildi',
      cancelled: 'Sipariş İptal Edildi',
    };

    const newEvent = {
      status,
      timestamp: now,
      title: statusTitles[status] || 'Durum Güncellendi',
      note: note || undefined,
      author,
    };

    try {
      const res = await fetch(`/api/admin/orders/${encodeURIComponent(orderId)}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status }),
      });
      if (res.ok) {
        const updated = await res.json();
        // Update local cache as well
        const cached = getCachedOrders().map((o) => (o.id === orderId ? updated : o));
        saveCachedOrders(cached);
        return updated;
      }
    } catch {
      // Fallback
    }

    // Local update
    const cached = getCachedOrders();
    const idx = cached.findIndex((o) => o.id === orderId);
    if (idx !== -1) {
      const current = cached[idx];
      const updated: Order = {
        ...current,
        status,
        updatedAt: now,
        timeline: [...(current.timeline || []), newEvent],
      };
      cached[idx] = updated;
      saveCachedOrders(cached);
      return updated;
    }
    throw new Error('Order not found');
  },

  /**
   * Full order update (cargo info, notes, items, etc.)
   */
  async updateOrder(orderId: string, updates: Partial<Order>): Promise<Order> {
    try {
      const res = await fetch(`/api/admin/orders/${encodeURIComponent(orderId)}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updates),
      });
      if (res.ok) {
        const updated = await res.json();
        const cached = getCachedOrders().map((o) => (o.id === orderId ? updated : o));
        saveCachedOrders(cached);
        return updated;
      }
    } catch {
      // Fallback
    }

    const cached = getCachedOrders();
    const idx = cached.findIndex((o) => o.id === orderId);
    if (idx !== -1) {
      const updated: Order = {
        ...cached[idx],
        ...updates,
        updatedAt: new Date().toISOString(),
      };
      cached[idx] = updated;
      saveCachedOrders(cached);
      return updated;
    }
    throw new Error('Order not found');
  },

  /**
   * Creates a new order (e.g. from checkout or manual admin creation)
   */
  async createOrder(orderData: Partial<Order>): Promise<Order> {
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
      status: orderData.status || 'in_production',
      paymentMethod: orderData.paymentMethod || 'Kredi Kartı',
      paymentStatus: orderData.paymentStatus || 'paid',
      cargoCompany: orderData.cargoCompany,
      trackingNumber: orderData.trackingNumber,
      trackingUrl: orderData.trackingUrl,
      internalNotes: orderData.internalNotes,
      timeline: orderData.timeline || [
        {
          status: orderData.status || 'in_production',
          timestamp: now,
          title: 'Sipariş Oluşturuldu',
          note: 'Sipariş sisteme kaydedildi.',
        },
      ],
    };

    try {
      const res = await fetch('/api/admin/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newOrder),
      });
      if (res.ok) {
        const created = await res.json();
        const cached = getCachedOrders();
        cached.unshift(created);
        saveCachedOrders(cached);
        return created;
      }
    } catch {
      // Fallback
    }

    const cached = getCachedOrders();
    cached.unshift(newOrder);
    saveCachedOrders(cached);
    return newOrder;
  },

  /**
   * Deletes an order
   */
  async deleteOrder(orderId: string): Promise<boolean> {
    try {
      const res = await fetch(`/api/admin/orders/${encodeURIComponent(orderId)}`, {
        method: 'DELETE',
      });
      if (res.ok) {
        const cached = getCachedOrders().filter((o) => o.id !== orderId);
        saveCachedOrders(cached);
        return true;
      }
    } catch {
      // Fallback
    }

    const cached = getCachedOrders().filter((o) => o.id !== orderId);
    saveCachedOrders(cached);
    return true;
  },

  /**
   * Calculates admin dashboard statistics
   */
  async getStats(): Promise<AdminStats> {
    try {
      const res = await fetch('/api/admin/stats');
      if (res.ok) {
        return await res.json();
      }
    } catch {
      // Fallback
    }

    const orders = getCachedOrders();
    const valid = orders.filter((o) => o.status !== 'cancelled');
    const totalRevenue = valid.reduce((sum, o) => sum + (o.totalAmount || 0), 0);
    const averageOrderValue = valid.length > 0 ? Math.round(totalRevenue / valid.length) : 0;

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
      totalOrders: orders.length,
      averageOrderValue,
      counts,
      recentOrders: orders.slice(0, 10),
    };
  },

  /**
   * Export orders to CSV string
   */
  exportOrdersToCsv(orders: Order[]): void {
    const headers = [
      'Siparis No',
      'Tarih',
      'Durum',
      'Musteri Adi',
      'Firma',
      'Telefon',
      'E-posta',
      'Sehir',
      'Urunler',
      'Toplam Tutar (TL)',
      'Kargo Firmasi',
      'Takip No',
    ];

    const rows = orders.map((o) => [
      o.id,
      new Date(o.createdAt).toLocaleDateString('tr-TR'),
      o.status,
      `"${o.buyer.firstName} ${o.buyer.lastName}"`,
      `"${o.buyer.companyName || '-'}"`,
      o.buyer.phone,
      o.buyer.email,
      o.buyer.city,
      `"${o.items.map((i) => `${i.quantity}x ${i.title}`).join('; ')}"`,
      o.totalAmount,
      o.cargoCompany || '-',
      o.trackingNumber || '-',
    ]);

    const csvContent =
      'data:text/csv;charset=utf-8,\uFEFF' +
      [headers.join(','), ...rows.map((e) => e.join(','))].join('\n');

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `klever-siparisler-${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  },
};
