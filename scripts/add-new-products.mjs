import fs from 'fs';
import path from 'path';

// 1. Read environment variables
const envPath = path.resolve(process.cwd(), '.env');
const envContent = fs.readFileSync(envPath, 'utf8');

function getEnvVal(key) {
  const match = envContent.match(new RegExp(`${key}\\s*=\\s*["']?([^"'\\r\\n]+)["']?`));
  return match ? match[1].trim() : process.env[key];
}

const SHOPIER_PAT = getEnvVal('SHOPIER_PAT');
const SANITY_API_TOKEN = getEnvVal('SANITY_API_TOKEN');
const SANITY_PROJECT_ID = getEnvVal('SANITY_PROJECT_ID') || 'bsdd39m4';
const SANITY_DATASET = getEnvVal('SANITY_DATASET') || 'production';

if (!SHOPIER_PAT || !SANITY_API_TOKEN) {
  console.error('Hata: SHOPIER_PAT veya SANITY_API_TOKEN .env dosyasında bulunamadı!');
  process.exit(1);
}

const BASE_DIR = path.resolve(process.cwd(), 'scratch/new products/drive-download-20260921T161817Z-1-001');

// Helper to upload image binary to Sanity Asset API
async function uploadImageToSanity(filePath, filename) {
  console.log(`  ⬆ Sanity Asset yükleniyor: ${filename}...`);
  const fileBuffer = fs.readFileSync(filePath);
  const ext = path.extname(filename).toLowerCase().replace('.', '');
  const mimeType = ext === 'png' ? 'image/png' : ext === 'webp' ? 'image/webp' : 'image/jpeg';

  const uploadUrl = `https://${SANITY_PROJECT_ID}.api.sanity.io/v2023-05-03/assets/images/${SANITY_DATASET}?filename=${encodeURIComponent(filename)}`;
  const res = await fetch(uploadUrl, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${SANITY_API_TOKEN}`,
      'Content-Type': mimeType,
    },
    body: fileBuffer,
  });

  if (!res.ok) {
    const err = await res.text();
    throw new Error(`Sanity image upload failed [${res.status}]: ${err}`);
  }

  const data = await res.json();
  return {
    id: data.document._id,
    url: data.document.url,
  };
}

// 4 Product Configurations with Google SEO optimization
const productsDef = [
  {
    idKey: 'kitchen-savoy',
    folder: 'KITCHEN SAVOY ',
    title: 'Savoy Chef Bib Apron | Özel Logo Nakışlı Profesyonel Şef Mutfak Önlüğü',
    slug: 'savoy-chef-bib-apron-sef-mutfak-onlugu',
    category: 'kitchen',
    badge: 'Yeni Şef Serisi',
    price: 3700,
    currency: 'TRY',
    minOrder: 10,
    stockQuantity: 100,
    description: `Savoy Chef Bib Apron – Profesyonel Şef ve Mutfak Önlüğü (Min. 10 Adet)

Açık mutfaklar, profesyonel şefler, otel restoranları ve gastronomi konseptleri için tasarlanan Savoy Chef Bib Apron; güçlü siyah-ekru dikey çizgili tasarımı, yoğun mutfak temposuna uygun yüksek dayanıklılıkla bir araya getirir.

Tam boy askılı (bib) göğüs koruması, ayarlanabilir metal tokalı boyun askısı ve uzun bel bağcıkları sayesinde tüm vardiya boyunca ergonomik ve konforlu bir kullanım sunar.

Öne Çıkan Özellikler:
• Kumaş: %65 Polyester, %35 Viskon (220 gsm Premium Dokulu Gabardin)
• Tasarım: Siyah & Ekru dikey çizgili artisan görünüm
• Koruma: Mutfak için tam boy üstün koruma (Full-length bib)
• Ayarlanabilir Boyun Askısı: Metal tokalı, 70 cm'ye kadar ayarlanabilir
• Fonksiyonel Cepler: Şef ekipmanları, servis cımbızı, not defteri ve kalemler için özel bölmeler
• Kumaş Teknolojisi: Nefes alabilir, leke tutmaz ve sıvı itici apreli doku
• Yıkama Dayanımı: Tekrarlanan endüstriyel mutfak yıkamalarına yüksek dayanım
• Kalıp: Unisex profesyonel şef kalıbı

Ölçüler:
• Boy: 85 cm / 33.5 in | En: 70 cm / 27.5 in
• Göğüs Paneli: 28 cm × 26 cm
• Ön Kullanım Cebi: 28 cm × 20 cm
• Bel Bağcıkları: Her iki tarafta 90 cm

Kurumsal Özelleştirme & Logo Nakışı:
Restoran, otel veya şef markanıza özel yüksek çözünürlüklü nakış veya baskı logo uygulaması yapılır (AI, PDF, SVG veya PNG formatında).

Üretim & Kargo:
• Minimum Sipariş: 10 Adet
• Üretim Süresi: Logo onayından sonra yaklaşık 7 iş günü
• Dünya Çapında Gönderim | USA siparişlerinde DDP gümrük vergileri dahil teslimat`,
    specs: [
      '%65 Polyester, %35 Viskon (220 gsm Premium Dokulu Gabardin)',
      'Siyah & Ekru Dikey Çizgili Klasik Şef Tasarımı',
      'Tam Boy Göğüs Korumalı Askılı (Bib) Kesim (85 × 70 cm)',
      'Ayarlanabilir Metal Tokalı Boyun Askısı (70 cm)',
      'Geniş Mutfak Alet ve Not Defteri Cebi (28 × 20 cm)',
      'Uzun Bel Bağcıkları (90 cm her iki taraf)',
      'Leke ve Sıvı İtici Apre, Endüstriyel Yıkamaya Uygun',
      'Minimum Sipariş: 10 Adet (Özel Logo Nakış / Baskı Seçeneği)',
      'USA ve Uluslararası DDP Hızlı Kargo'
    ],
    seo: {
      metaTitle: 'Savoy Chef Bib Apron | Profesyonel Şef Mutfak Önlüğü — Klever',
      metaDescription: 'Özel logo nakışlı Savoy Chef Bib Apron. %65 polyester %35 viskon gabardin kumaş, siyah-ekru çizgili profesyonel şef önlüğü. Min. 10 adet.',
      metaKeywords: [
        'şef önlüğü',
        'profesyonel mutfak önlüğü',
        'chef bib apron',
        'özel logo nakışlı önlük',
        'çizgili şef önlüğü',
        'restoran mutfak üniforması',
        'klever textile'
      ]
    },
    // Priority order for photos:
    priorityImages: [
      'd29e090a-d243-4d52-b646-97ef56bd23c1.png',
      'ChatGPT Image Sep 21, 2026, 06_28_14 PM.png',
      '0ae0f7f2-1110-4534-a6ac-499536907fe1.png',
      'ChatGPT Image Sep 19, 2026, 09_34_30 PM (4).png',
      'image_2026-09-19_213500605.png'
    ]
  },
  {
    idKey: 'service-rouge-bistro',
    folder: 'SERVICE ROUGE BISTRO  ',
    title: 'Rouge Bistro Apron | Özel Logo Nakışlı Barista, Kafe & Servis Önlüğü',
    slug: 'rouge-bistro-apron-barista-servis-onlugu',
    category: 'corporate',
    badge: 'Bistro Serisi',
    price: 3700,
    currency: 'TRY',
    minOrder: 10,
    stockQuantity: 100,
    description: `Rouge Bistro Apron – Barista, Kafe, Restoran & Servis Ekipleri İçin Premium Önlük (Min. 10 Adet)

Kafeler, bistrolar, fırınlar, restoranlar ve butik servis konseptleri için özel olarak tasarlanan Rouge Bistro Apron; derin kırmızı (rouge) gövdeyi kontrast ekru askı ve bağcık detaylarıyla buluşturarak prestijli bir servis (front-of-house) görünümü sunar.

Hem boyundan askılı hem de belden bağlamalı kullanım opsiyonları, geniş ön servis cepleri ve hafif nefes alabilir gabardin kumaşıyla uzun servis saatleri boyunca maksimum konfor ve zarafet sağlar.

Öne Çıkan Özellikler:
• Tasarım: Canlı Rouge kırmızı gövde, ekru dikiş ve askı kontrastı
• Model Seçenekleri: Boyundan askılı göğüs cepli model ve belden bağlamalı servis modeli
• Donanım: Ayarlanabilir metal tokalı boyun askısı ve takviyeli dikişler
• Depolama: 1 adet göğüs cebi + 2 adet geniş ön servis cebi (adisyon, POS cihazı, havlu uyumlu)
• Kullanım Alanı: Garson, barista, miksolojist, fırıncı ve kafe servis ekipleri
• Minimum Sipariş: 10 Adet

Ölçüler (Askılı Model):
• Boy: 80 cm / 31.5 in | En: 70 cm / 27.6 in
• Göğüs Paneli: 28 cm × 24 cm
• Göğüs Cebi: 12 × 14 cm | Ön Cepler: 22 × 24 cm
• Boyun Askısı: 70 cm'ye kadar ayarlanabilir | Bel Bağcıkları: 85 cm

Ölçüler (Belden Bağlamalı Model):
• Boy: 60 cm | En: 70 cm | Cep: 22 × 24 cm | Bel Bağcıkları: 85 cm

Kurumsal Özelleştirme & Logo Nakışı:
Kurumsal kimliğinize uygun yüksek kaliteli logo nakışı veya baskı uygulaması yapılmaktadır.

Üretim & Kargo:
• Minimum Sipariş: 10 Adet
• Üretim Süresi: Logo onayından itibaren ~7 iş günü
• DDP Hızlı Kargo (Tüm gümrük ve vergiler dahil kapınıza teslim)`,
    specs: [
      'Premium Dokulu Dayanıklı Kumaş (Rouge Kırmızı & Ekru Kontrast)',
      'Boyundan Askılı (80 × 70 cm) ve Belden Bağlamalı (60 × 70 cm) Seçenekler',
      'Ayarlanabilir Metal Tokalı Boyun Askısı (70 cm)',
      '1 Göğüs Cebi (12 × 14 cm) + 2 Geniş Ön Servis Cebi (22 × 24 cm)',
      'Uzun Bel Bağcıkları (85 cm her iki taraf)',
      'Barista, Garson, Fırın ve Kafe Ekipleri İçin Ergonomik Kalıp',
      'Leke Tutmaz, Endüstriyel Yıkamaya Yüksek Mukavemet',
      'Minimum Sipariş: 10 Adet (Kurumsal Logo Nakış Uygulaması)',
      'USA ve Avrupa DDP Hızlı Kargo'
    ],
    seo: {
      metaTitle: 'Rouge Bistro Apron | Barista Kafe ve Servis Önlüğü — Klever',
      metaDescription: 'Özel logo nakışlı Rouge Bistro Apron. Barista, garson ve kafe ekipleri için kontrast askılı kırmızı şık servis önlüğü. Min. 10 adet.',
      metaKeywords: [
        'bistro önlüğü',
        'barista önlüğü',
        'kafe garson önlüğü',
        'servis önlüğü',
        'kırmızı önlük',
        'özel logo nakışlı servis önlüğü',
        'hospitality bib apron',
        'klever textile'
      ]
    },
    priorityImages: [
      'red&white bib apron/ChatGPT Image Sep 21, 2026, 07_05_28 PM.png',
      'white bib apron/ChatGPT Image Sep 21, 2026, 07_08_08 PM.png',
      'red bib apron/ChatGPT Image Sep 21, 2026, 07_01_23 PM.png',
      'kırmızı belden bağlama/ChatGPT Image Sep 21, 2026, 06_56_27 PM.png',
      'kırmızı belden bağlama/07abc622-95fa-4e54-afe1-0e0ddb26e29f.png'
    ]
  },
  {
    idKey: 'service-savoy',
    folder: 'SERVICE SAVOY',
    title: 'Savoy Service Apron | Çizgili Lüks Restoran & Otel Servis Önlüğü',
    slug: 'savoy-service-apron-cizgili-otel-servis-onlugu',
    category: 'corporate',
    badge: 'Savoy Koleksiyonu',
    price: 3700,
    currency: 'TRY',
    minOrder: 10,
    stockQuantity: 100,
    description: `Savoy Service Apron – Lüks Restoran, Otel ve Bar Servis Önlüğü (Min. 10 Adet)

Lüks restoranlar, butik oteller, kokteyl barları ve üst segment ağırlama (hospitality) mekanları için tasarlanan Savoy Service Apron; karakteristik siyah-ekru dikey çizgili deseniyle ekibinize zamansız ve seçkin bir kimlik kazandırır.

Boyundan askılı ve belden bağlamalı seçenekleriyle servis personelinin gün boyu şık, düzenli ve profesyonel görünmesini sağlar.

Öne Çıkan Özellikler:
• Kumaş: %65 Polyester, %35 Viskon (220 gsm Premium Gabardin)
• Desen: İkonik siyah ve ekru dikey çizgili Savoy deseni
• Kalıp: Unisex çağdaş servis formu
• Cepler: Akıllı telefon, sipariş defteri, açacak ve POS cihazı için fonksiyonel ön cepler
• Kumaş Özelliği: Kırışmaya dirençli, nefes alabilir, leke tutmaz kaplama
• Dayanıklılık: Endüstriyel çamaşırhane yıkamalarına ve renk solmasına karşı yüksek direnç

Ölçüler (Askılı Model):
• Boy: 85 cm / 33.5 in | En: 70 cm / 27.5 in
• Cep Ölçüsü: 28 × 20 cm | Bel Bağcıkları: 90 cm çift taraflı
• Ayarlanabilir Boyun Askısı: Metal ayar tokalı (70 cm)

Ölçüler (Belden Bağlamalı Model):
• Boy: 58 cm / 22.8 in | En: 70 cm / 27.5 in
• Çift Ön Cep: 20 × 18 cm | Bel Kemeri: 6 cm yükseklik | Bağcıklar: 90 cm

Logo & Kurumsal Sipariş:
İşletmenizin logosu özenle önlüğe nakış veya baskı olarak işlenir. Minimum sipariş adedi 10 adettir.`,
    specs: [
      '%65 Polyester, %35 Viskon (220 gsm Dokulu Gabardin)',
      'Siyah & Ekru Dikey Çizgili Klasik Savoy Tasarımı',
      'Boyundan Askılı (85 × 70 cm) ve Belden Bağlamalı (58 × 70 cm) Modeller',
      'Fonksiyonel Ön Cepler (POS Cihazı, Adisyon ve Akıllı Telefon Uyumlu)',
      'Metal Tokalı Ayarlanabilir Boyun Askısı (70 cm)',
      '90 cm Ekstra Uzun Bel Bağcıkları (Her İki Taraf)',
      'Kırışmaz, Leke Tutmaz ve Endüstriyel Yıkamaya Dayanıklı',
      'Minimum Sipariş: 10 Adet (Kurumsal Logo Nakışlı Üretim)',
      'DDP Hızlı Uluslararası Kargo'
    ],
    seo: {
      metaTitle: 'Savoy Service Apron | Çizgili Restoran ve Otel Servis Önlüğü — Klever',
      metaDescription: 'Lüks otel ve restoran servis ekipleri için siyah-ekru çizgili Savoy Service Apron. Boyundan askılı ve belden modeller, logo nakışlı. Min. 10 adet.',
      metaKeywords: [
        'çizgili servis önlüğü',
        'otel garson önlüğü',
        'restoran servis önlüğü',
        'savoy apron',
        'lüks hospitality önlük',
        'özel nakışlı garson önlüğü',
        'klever textile'
      ]
    },
    priorityImages: [
      'boyundan/ChatGPT Image Sep 21, 2026, 06_15_02 PM.png',
      'boyundan/2872daa1-6379-4418-a7b0-e0df3f222c74.png',
      'belden/ChatGPT Image Sep 21, 2026, 06_04_49 PM.png',
      'belden/314ad6a8-c13f-4a19-adbf-26caf0456571.png',
      'boyundan/d9df0af7-db06-4545-be98-dea9efe6aab0.png'
    ]
  },
  {
    idKey: 'service-sumi-collection',
    folder: 'SERVICE SUMI COLLECTION',
    title: 'Sumi Collection Apron | Japon Minimalist Tasarım Lüks Servis Önlüğü',
    slug: 'sumi-collection-apron-japon-minimalist-servis-onlugu',
    category: 'corporate',
    badge: 'Özel Koleksiyon',
    price: 3700,
    currency: 'TRY',
    minOrder: 10,
    stockQuantity: 100,
    description: `Sumi Collection Apron – Çağdaş Japon Estetiği & Üst Düzey Gastronomi Önlüğü (Min. 10 Adet)

Modern Japon minimalizminden ilham alan Sumi Collection Apron; rafine iki tonlu kontrast yapısı ve kusursuz terzilik işçiliği ile michelin yıldızlı restoranlar, butik oteller ve çağdaş gastronomi mekanları için tasarlanmıştır.

Ağır dökümlü, pürüzsüz ve dayanıklı gabardin kumaşı sayesinde servis personeline gün boyu kusursuz bir silüet sunarken leke itici kaplamasıyla zorlu servis koşullarına meydan okur.

Öne Çıkan Özellikler:
• Kumaş: %65 Polyester, %35 Viskon (220 gsm İki Renkli Dokulu Gabardin)
• Konsept: Modern Japon çizgileri, minimalist ve asil duruş
• Model Alternatifleri: Boyundan askılı tam boy önlük ve belden bağlamalı şık bistro önlük
• Cep Mimarisi: 28 × 20 cm ergonomik ön cep (POS, adisyon ve telefon bölmeli)
• Kumaş Teknolojisi: Sıvı ve leke tutmaz kaplama, endüstriyel yıkamaya tam dayanıklılık
• Detaylar: Yapılandırılmış bel bandı ve 90 cm ekstra uzun bel bağcıkları

Ölçüler (Askılı Model):
• Boy: 85 cm / 33.5 in | En: 70 cm / 27.5 in
• Ayarlanabilir Boyun Askısı: 70 cm'ye kadar | Bel Bağcığı: 90 cm her iki taraf

Ölçüler (Belden Bağlamalı Model):
• Boy: 68 cm / 26.8 in | En: 70 cm / 27.5 in
• Cep: 28 × 20 cm | Bel Bağcıkları: 90 cm çift taraflı

Logo & Özel Ölçü İsteği:
Sipariş sırasında özel beden ölçüleri verilebilir; kurumsal logonuz ön panelde nakış veya baskı olarak uygulanabilir.
Minimum sipariş adedi 10 adettir.`,
    specs: [
      '%65 Polyester, %35 Viskon (220 gsm Premium Gabardin)',
      'Modern Japon Minimalizmi & İki Tonlu Kontrast Estetik',
      'Boyundan Askılı (85 × 70 cm) ve Belden Bağlamalı (68 × 70 cm) Opsiyonlar',
      'Geniş Ergonomik Ön Cep (28 × 20 cm - POS ve Cihaz Uyumlu)',
      'Ayarlanabilir Boyun Askısı (70 cm) ve 90 cm Uzun Bel Bağcıkları',
      'Sıvı ve Leke İtici Apre Kaplaması',
      'Yüksek Yıkama Mukavemeti ve Form Koruma',
      'Minimum Sipariş: 10 Adet (Özel Logo Nakışlı Üretim)',
      'Uluslararası DDP Express Kargo'
    ],
    seo: {
      metaTitle: 'Sumi Collection Apron | Japon Minimalist Servis Önlüğü — Klever',
      metaDescription: 'Michelin restoranları ve butik oteller için tasarlanan Sumi Collection Apron. Japon minimalizmi, kontrast detaylar, logo nakışlı servis önlüğü. Min. 10 adet.',
      metaKeywords: [
        'japon minimalist önlük',
        'sumi collection apron',
        'lüks restoran garson önlüğü',
        'butik otel servis önlüğü',
        'özel nakışlı servis önlüğü',
        'gastronomi önlüğü',
        'klever textile'
      ]
    },
    priorityImages: [
      'ChatGPT Image Sep 21, 2026, 04_49_35 PM (1).png',
      '86d76234-59c3-4191-b13e-e8bdb3a16976.png',
      'belden bağlama /ChatGPT Image Sep 21, 2026, 05_50_42 PM.png',
      'belden bağlama /2d14fc76-16ec-47c2-95ad-92fcb165bd63.png',
      'sumi (1).png'
    ]
  }
];

async function main() {
  console.log('🚀 4 Yeni Ürünün Sanity ve Shopier Entegrasyonu Başlatılıyor...\n');

  const createdProducts = [];

  for (const p of productsDef) {
    console.log(`\n==================================================`);
    console.log(`📦 [${p.idKey.toUpperCase()}] İşleniyor: ${p.title}`);
    const productDir = path.join(BASE_DIR, p.folder);

    // 1. Gather all images
    const allImages = [];
    function walkDir(dir) {
      for (const item of fs.readdirSync(dir)) {
        const full = path.join(dir, item);
        if (fs.statSync(full).isDirectory()) {
          walkDir(full);
        } else if (item.toLowerCase().endsWith('.png')) {
          allImages.push({
            fullPath: full,
            relPath: path.relative(productDir, full),
            fileName: item,
          });
        }
      }
    }
    walkDir(productDir);
    console.log(`  📸 Bulunan toplam görsel sayısı: ${allImages.length}`);

    // Sort images putting priorityImages first
    const sortedImages = [...allImages].sort((a, b) => {
      const idxA = p.priorityImages.indexOf(a.relPath);
      const idxB = p.priorityImages.indexOf(b.relPath);
      if (idxA !== -1 && idxB !== -1) return idxA - idxB;
      if (idxA !== -1) return -1;
      if (idxB !== -1) return 1;
      return a.fileName.localeCompare(b.fileName);
    });

    // 2. Upload each image to Sanity Asset API
    const uploadedAssets = [];
    for (const img of sortedImages) {
      try {
        const asset = await uploadImageToSanity(img.fullPath, `${p.idKey}-${path.basename(img.fileName)}`);
        uploadedAssets.push({
          ...asset,
          relPath: img.relPath,
        });
      } catch (err) {
        console.warn(`  ⚠️ Görsel yüklenirken uyarı:`, err.message);
      }
    }

    if (uploadedAssets.length === 0) {
      throw new Error(`Ürün için hiçbir görsel yüklenemedi: ${p.title}`);
    }

    // 3. Prepare media for Shopier (max 5 images)
    const shopierMedia = uploadedAssets.slice(0, 5).map((asset, index) => ({
      type: 'image',
      url: asset.url,
      placement: index + 1,
    }));

    // 4. Create product on Shopier API
    console.log(`  🛍️ Shopier API'ye ürün ekleniyor...`);
    const shopierPayload = {
      title: p.title,
      description: p.description,
      type: 'physical',
      priceData: {
        currency: p.currency,
        price: p.price.toFixed(2),
      },
      stockQuantity: p.stockQuantity,
      shippingPayer: 'sellerPays',
      media: shopierMedia,
      customListing: false,
      customNote: 'Özel logo nakış talebinizi ve varsa beden/ölçü notunuzu bu alana yazabilirsiniz.',
    };

    const shopierRes = await fetch('https://api.shopier.com/v1/products', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${SHOPIER_PAT}`,
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      },
      body: JSON.stringify(shopierPayload),
    });

    if (!shopierRes.ok) {
      const errText = await shopierRes.text();
      throw new Error(`Shopier API Ürün Ekleme Hatası [${shopierRes.status}]: ${errText}`);
    }

    const shopierData = await shopierRes.json();
    console.log(`  ✅ Shopier'da oluşturuldu! ID: ${shopierData.id} | URL: ${shopierData.url}`);

    // Primary image URL (prefer Shopier re-hosted CDN or Sanity CDN)
    const primaryImageUrl = shopierData.media?.[0]?.url || uploadedAssets[0].url;

    // 5. Create product in Sanity CMS
    console.log(`  ✨ Sanity CMS'e ürün kaydediliyor...`);
    const sanityDoc = {
      _id: `product-${shopierData.id}`,
      _type: 'product',
      title: p.title,
      slug: {
        _type: 'slug',
        current: `${p.slug}-${shopierData.id}`,
      },
      shopierId: String(shopierData.id),
      shopierUrl: shopierData.url,
      price: p.price,
      currency: p.currency,
      category: p.category,
      badge: p.badge,
      minOrder: p.minOrder,
      inStock: true,
      stockQuantity: p.stockQuantity,
      imageUrl: primaryImageUrl,
      images: uploadedAssets.map((asset, i) => ({
        _key: `img_${i}_${Date.now()}`,
        _type: 'image',
        asset: {
          _type: 'reference',
          _ref: asset.id,
        },
      })),
      description: p.description,
      specs: p.specs,
      customizable: true,
      seo: {
        metaTitle: p.seo.metaTitle,
        metaDescription: p.seo.metaDescription,
        metaKeywords: p.seo.metaKeywords,
      },
    };

    const sanityMutateUrl = `https://${SANITY_PROJECT_ID}.api.sanity.io/v2023-05-03/data/mutate/${SANITY_DATASET}`;
    const sanityRes = await fetch(sanityMutateUrl, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${SANITY_API_TOKEN}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        mutations: [
          {
            createOrReplace: sanityDoc,
          },
        ],
      }),
    });

    if (!sanityRes.ok) {
      const sErr = await sanityRes.text();
      throw new Error(`Sanity Mutation Hatası [${sanityRes.status}]: ${sErr}`);
    }

    console.log(`  ✅ Sanity CMS'e başarıyla kaydedildi: product-${shopierData.id}`);

    createdProducts.push({
      ...p,
      shopierId: String(shopierData.id),
      shopierUrl: shopierData.url,
      imageUrl: primaryImageUrl,
      sanityId: `product-${shopierData.id}`,
      slug: sanityDoc.slug.current,
      imagesUrls: uploadedAssets.map(a => a.url),
    });
  }

  // 6. Delete old legacy product from Sanity
  console.log('\n🧹 Eski ürün Sanity üzerinden temizleniyor (product-50889763)...');
  try {
    const delRes = await fetch(`https://${SANITY_PROJECT_ID}.api.sanity.io/v2023-05-03/data/mutate/${SANITY_DATASET}`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${SANITY_API_TOKEN}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        mutations: [{ delete: { id: 'product-50889763' } }],
      }),
    });
    console.log('  Eski ürün silme sonucu:', delRes.status === 200 ? 'Başarılı (Silindi)' : await delRes.text());
  } catch (err) {
    console.warn('  Eski ürün silinirken uyarı:', err.message);
  }

  // Save summary JSON
  fs.writeFileSync(
    path.resolve(process.cwd(), 'scratch/created_products_summary.json'),
    JSON.stringify(createdProducts, null, 2),
    'utf8'
  );

  console.log('\n🎉 TÜM 4 ÜRÜN SHOPIER VE SANITY SİSTEMİNE EKLENDİ!');
  console.log('Özet: scratch/created_products_summary.json dosyasına yazıldı.');
}

main().catch(err => {
  console.error('\n❌ Genel Hata:', err);
  process.exit(1);
});
