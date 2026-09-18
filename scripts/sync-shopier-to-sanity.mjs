import fs from 'fs';
import path from 'path';

const envPath = path.resolve(process.cwd(), '.env');
let sanityToken = process.env.SANITY_API_TOKEN;

if (!sanityToken && fs.existsSync(envPath)) {
  const envContent = fs.readFileSync(envPath, 'utf8');
  const match = envContent.match(/SANITY_API_TOKEN\s*=\s*["']?([^"'\r\n]+)["']?/);
  if (match) {
    sanityToken = match[1].trim();
  }
}

// Fallback command line arg: node scripts/sync-shopier-to-sanity.mjs <token>
if (!sanityToken && process.argv[2]) {
  sanityToken = process.argv[2].trim();
}

const SANITY_PROJECT_ID = 'bsdd39m4';
const SANITY_DATASET = 'production';

// Active Shopier product retrieved from klevertextile
const productPayload = {
  _id: 'product-50889763',
  _type: 'product',
  title: 'Custom Hospitality Apron | Personalized Logo | Min. Order 10 Pieces',
  slug: {
    _type: 'slug',
    current: 'custom-hospitality-apron-50889763',
  },
  shopierId: '50889763',
  shopierUrl: 'https://www.shopier.com/klevertextile/50889763',
  price: 3700,
  currency: 'TRY',
  category: 'kitchen',
  badge: 'Yeni',
  minOrder: 10,
  inStock: true,
  stockQuantity: 100,
  imageUrl: 'https://cdn.shopier.app/pictures_large/cosmocraft_a68214f3974a6dfe11f0654422956109.png',
  description: `Custom Hospitality Apron – Minimum Order 10 Pieces
Designed for cafés, restaurants, hotels, bakeries and hospitality teams.
This professional bib apron can be customized with your company, hotel or restaurant logo and is produced specifically for your team.

Product Details:
- Adjustable neck strap
- Comfortable unisex fit
- Large front utility pocket
- Long waist ties
- Custom logo application
- Suitable for professional hospitality use

Approximate Measurements:
- Total Length: 85 cm / 33.5"
- Apron Width: 70 cm / 27.5"
- Bib Width: 26 cm / 10.2"
- Bib Height: 28 cm / 11"
- Adjustable Neck Strap: up to 70 cm / 27.5"
- Waist Tie Length: 90 cm / 35.4" each side
- Front Pocket: 28 × 20 cm / 11 × 7.9"

Production & Shipping:
- Production takes approximately 7 business days after final logo approval.
- Estimated shipping time: 3–7 business days.
- USA Orders: DDP shipping is included (customs clearance & import duties covered).`,
  specs: [
    'Özel Logo Baskı / Nakış Uygulaması',
    '85 cm Boy × 70 cm En',
    'Ayarlanabilir Boyun Askısı (70 cm)',
    'Geniş Ön Kullanım Cebi (28×20 cm)',
    'Uzun Bel Bağcıkları (90 cm her iki taraf)',
    'Minimum Sipariş: 10 Adet',
    'Üretim Süresi: ~7 İş Günü',
    'USA DDP Kargo Dahil'
  ],
  customizable: true
};

async function syncToSanity() {
  if (!sanityToken) {
    console.error('\x1b[31m%s\x1b[0m', 'HATA: SANITY_API_TOKEN bulunamadı!');
    console.log('\nLütfen Sanity projenizden (bsdd39m4) bir Editor/Write API token oluşturup .env dosyanıza ekleyin:');
    console.log('https://www.sanity.io/manage/project/bsdd39m4/api#tokens -> "Add API token" (Permissions: Editor)');
    console.log('\x1b[33m%s\x1b[0m', 'SANITY_API_TOKEN=sk...\n');
    console.log('Veya doğrudan çalıştırın: node scripts/sync-shopier-to-sanity.mjs <token>');
    process.exit(1);
  }

  console.log('\x1b[36m%s\x1b[0m', `Sanity projesine (ID: ${SANITY_PROJECT_ID}, Dataset: ${SANITY_DATASET}) ürün aktarılıyor...`);

  const mutationUrl = `https://${SANITY_PROJECT_ID}.api.sanity.io/v2023-05-03/data/mutate/${SANITY_DATASET}`;

  try {
    const response = await fetch(mutationUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${sanityToken}`,
      },
      body: JSON.stringify({
        mutations: [
          {
            createOrReplace: productPayload,
          },
        ],
      }),
    });

    const result = await response.json();

    if (!response.ok) {
      console.error('\x1b[31m%s\x1b[0m', 'Sanity Aktarım Hatası:', JSON.stringify(result, null, 2));
      process.exit(1);
    }

    console.log('\x1b[32m%s\x1b[0m', '✓ Ürün başarıyla Sanity içerisine eklendi!');
    console.log(JSON.stringify(result, null, 2));
  } catch (err) {
    console.error('\x1b[31m%s\x1b[0m', 'Bağlantı hatası:', err);
    process.exit(1);
  }
}

syncToSanity();
