import { Product } from '../types/shop';
import mas1 from '../img/masonry/masonry1.webp';
import mas2 from '../img/masonry/masonry2.webp';
import mas3 from '../img/masonry/masonry3.webp';
import mas4 from '../img/masonry/masonry4.webp';
import work2 from '../img/work-2.jpg';
import work3 from '../img/work-3.jpg';
import working1 from '../img/working-1.jpg';

export const fallbackProducts: Product[] = [
  {
    _id: 'product-50889763',
    title: 'Custom Hospitality Apron | Personalized Logo | Min. Order 10 Pieces',
    slug: { current: 'custom-hospitality-apron-50889763' },
    shopierId: '50889763',
    shopierUrl: 'https://www.shopier.com/klevertextile/50889763',
    price: 3700,
    currency: 'TRY',
    category: 'kitchen',
    badge: 'Shopier Aktif',
    minOrder: 10,
    inStock: true,
    stockQuantity: 100,
    imageUrl: 'https://cdn.shopier.app/pictures_large/cosmocraft_a68214f3974a6dfe11f0654422956109.png',
    images: [
      'https://cdn.shopier.app/pictures_large/cosmocraft_a68214f3974a6dfe11f0654422956109.png',
      mas2,
      work2,
      working1,
    ],
    description: `Custom Hospitality Apron – Minimum Order 10 Pieces.
Designed for cafés, restaurants, hotels, bakeries and hospitality teams.
This professional bib apron can be customized with your company, hotel or restaurant logo and is produced specifically for your team.

Product Details:
• Adjustable neck strap (up to 70 cm / 27.5")
• Comfortable unisex fit
• Large front utility pocket (28 × 20 cm)
• Long waist ties (90 cm each side)
• Custom logo application
• Suitable for professional hospitality use`,
    specs: [
      'Özel Logo Baskı veya Nakış Uygulaması',
      '85 cm Boy × 70 cm En',
      'Ayarlanabilir Boyun Askısı (70 cm)',
      'Geniş Ön Kullanım Cebi (28×20 cm)',
      'Uzun Bel Bağcıkları (90 cm her iki taraf)',
      'Minimum Sipariş: 10 Adet',
      'Üretim Süresi: Yaklaşık 7 İş Günü',
      'USA DDP Kargo Dahil'
    ],
    customizable: true
  },
  {
    _id: 'product-hotel-percale-01',
    title: 'Lüks Percale 300TC Otel Nevresim Takımı',
    slug: { current: 'luks-percale-300tc-otel-nevresim-takimi' },
    shopierId: '50889764',
    shopierUrl: 'https://www.shopier.com/klevertextile',
    price: 4250,
    currency: 'TRY',
    category: 'hotel',
    badge: 'Otel Koleksiyonu',
    minOrder: 1,
    inStock: true,
    stockQuantity: 50,
    imageUrl: mas1,
    images: [mas1, mas3, work3, mas4],
    description: '5 yıldızlı otellerin tercihi %100 uzun elyaflı Mısır pamuğundan dokunmuş 300 iplik sıklığında nefes alabilir, ipeksi tuşeli nevresim seti. Endüstriyel yıkamaya yüksek mukavemetlidir.',
    specs: [
      '%100 Organik Taraklı Mısır Pamuğu',
      '300 TC (Thread Count) Sık Dokuma',
      'Çift Kişilik: 200x220 cm Nevresim + 2x Yastık Kılıfı',
      'Yıkama Dayanımı: 90°C Endüstriyel Yıkamaya Uygun',
      'OEKO-TEX Standard 100 Sertifikalı'
    ],
    customizable: true
  },
  {
    _id: 'product-spa-bathrobe-02',
    title: 'Waffle Dokuma Kadife Spa Bornoz',
    slug: { current: 'waffle-dokuma-kadife-spa-bornoz' },
    shopierId: '50889765',
    shopierUrl: 'https://www.shopier.com/klevertextile',
    price: 2890,
    currency: 'TRY',
    category: 'spa',
    badge: 'Premium Spa',
    minOrder: 1,
    inStock: true,
    stockQuantity: 40,
    imageUrl: mas3,
    images: [mas3, mas1, working1],
    description: 'İçi su emici bukle havlu, dışı şık balıksırtı waffle dokuma. Şal yaka lüks spa ve termal otel bornozu. Otel veya kişisel nakış logosu uygulanabilir.',
    specs: [
      '%100 Ege Pamuğu',
      '450 GSM Ağırlık',
      'Şal Yaka, İki Yan Cep ve Kuşaklı',
      'Unisex Rahat Kesim (S/M, L/XL)',
      'Hızlı Kuruma Teknolojisi'
    ],
    customizable: true
  },
  {
    _id: 'product-chef-jacket-03',
    title: 'Executive İtalyan Yaka Keten Şef Ceketi',
    slug: { current: 'executive-italyan-yaka-keten-sef-ceketi' },
    shopierId: '50889766',
    shopierUrl: 'https://www.shopier.com/klevertextile',
    price: 2450,
    currency: 'TRY',
    category: 'kitchen',
    badge: 'Özel Terzilik',
    minOrder: 1,
    inStock: true,
    stockQuantity: 60,
    imageUrl: mas2,
    images: [mas2, work2, mas4],
    description: 'Mutfakta maksimum konfor ve zarafet için tasarlandı. Nefes alabilir keten-pamuk karışımı kumaş, gizli paslanmaz çıtçıtlar, sol kol termometre/kalem cebi.',
    specs: [
      '%55 Keten, %45 Pamuk Karışımı',
      'Sırtta Havalandırma File Paneli',
      'Leke Tutmaz ve Kolay Ütülenir Kumaş',
      'Beden Seçenekleri: S, M, L, XL, XXL',
      'Kişiye Özel İsim & Logo Nakış İmkanı'
    ],
    customizable: true
  },
  {
    _id: 'product-corporate-vest-04',
    title: 'Özel Dikim Resepsiyon & Servis Yeleği',
    slug: { current: 'ozel-dikim-resepsiyon-servis-yelegi' },
    shopierId: '50889767',
    shopierUrl: 'https://www.shopier.com/klevertextile',
    price: 1950,
    currency: 'TRY',
    category: 'corporate',
    badge: 'Kurumsal',
    minOrder: 5,
    inStock: true,
    stockQuantity: 80,
    imageUrl: mas4,
    images: [mas4, work3, mas1],
    description: 'Butik otel ve lüks restoran ön büro & servis ekipleri için özel kalıplanmış klasik yelek. Tok duruşlu İtalyan gabardin kumaş ve saten sırt astarı.',
    specs: [
      'Yüksek Kalite Yün-Viskon Karışımı',
      'Arka Ayarlanabilir Metal Tokalı Kemer',
      'Çift Fileto Cep Detayı',
      'Leke Dirençli Kumaş Teknolojisi'
    ],
    customizable: true
  }
];
