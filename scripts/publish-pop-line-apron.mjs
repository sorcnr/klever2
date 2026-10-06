import fs from 'fs';
import path from 'path';
import crypto from 'crypto';
import { execSync } from 'child_process';

const envPath = path.resolve(process.cwd(), '.env');
const envContent = fs.readFileSync(envPath, 'utf8');

function getEnvVal(key) {
  const match = envContent.match(new RegExp(`${key}\\s*=\\s*["']?([^"'\\r\\n]+)["']?`));
  return match ? match[1].trim() : process.env[key];
}

const SANITY_API_TOKEN = getEnvVal('SANITY_API_TOKEN');
const SANITY_PROJECT_ID = getEnvVal('SANITY_PROJECT_ID') || 'bsdd39m4';
const SANITY_DATASET = getEnvVal('SANITY_DATASET') || 'production';
const SANITY_API_VERSION = '2023-05-03';

if (!SANITY_API_TOKEN) {
  console.error('❌ SANITY_API_TOKEN not found in .env!');
  process.exit(1);
}

const cachePath = path.resolve(process.cwd(), 'scratch/sanity_asset_cache.json');
let assetCache = {};
if (fs.existsSync(cachePath)) {
  try {
    assetCache = JSON.parse(fs.readFileSync(cachePath, 'utf8'));
  } catch (e) {}
}

function saveAssetCache() {
  fs.writeFileSync(cachePath, JSON.stringify(assetCache, null, 2));
}

async function uploadImageToSanity(filePath, filename) {
  const fileBuffer = fs.readFileSync(filePath);
  const hash = crypto.createHash('sha256').update(fileBuffer).digest('hex');

  if (assetCache[hash]) {
    console.log(`  ⚡ Reusing cached Sanity asset for ${filename}: ${assetCache[hash].url}`);
    return assetCache[hash];
  }

  console.log(`  ⬆ Uploading via curl to Sanity: ${filename}...`);
  const ext = path.extname(filename).toLowerCase().replace('.', '');
  const mimeType = ext === 'png' ? 'image/png' : ext === 'webp' ? 'image/webp' : 'image/jpeg';
  const uploadUrl = `https://${SANITY_PROJECT_ID}.api.sanity.io/v${SANITY_API_VERSION}/assets/images/${SANITY_DATASET}?filename=${encodeURIComponent(filename)}`;

  const curlCmd = `curl --http1.1 -s -S --retry 3 --retry-delay 2 --max-time 120 -X POST -H "Authorization: Bearer ${SANITY_API_TOKEN}" -H "Content-Type: ${mimeType}" --data-binary @"${filePath}" "${uploadUrl}"`;
  const rawRes = execSync(curlCmd, { maxBuffer: 10 * 1024 * 1024 }).toString();
  const parsed = JSON.parse(rawRes);
  if (!parsed.document || !parsed.document._id) {
    throw new Error(`Sanity upload failed: ${rawRes}`);
  }

  const asset = {
    id: parsed.document._id,
    url: parsed.document.url,
    name: filename,
  };

  assetCache[hash] = asset;
  saveAssetCache();
  return asset;
}

async function main() {
  console.log('🚀 Publishing POP Line Chef Bib Apron to Sanity CMS...\n');
  const sanityMutateUrl = `https://${SANITY_PROJECT_ID}.api.sanity.io/v${SANITY_API_VERSION}/data/mutate/${SANITY_DATASET}`;

  const imageFiles = [
    'cover-lifestyle.png',
    'model-portrait.png',
    'action-plating.png',
    'lifestyle-culinary.png',
    'model-standing.png',
    'flats-apron.png',
    'technical-dimensions.png',
  ];

  const imageDir = 'src/img/products/pop-line-chef-apron';
  const uploadedAssets = [];

  for (const filename of imageFiles) {
    const fullPath = path.resolve(process.cwd(), imageDir, filename);
    if (!fs.existsSync(fullPath)) {
      console.warn(`  ⚠️ File not found: ${fullPath}`);
      continue;
    }
    const asset = await uploadImageToSanity(fullPath, filename);
    uploadedAssets.push(asset);
  }

  if (uploadedAssets.length === 0) {
    console.error('  ❌ No images found for POP Line Chef Bib Apron');
    process.exit(1);
  }

  const primaryImageUrl = uploadedAssets[0].url;

  const description = `POP Line Chef Bib Apron – Modern Hospitality & Kitchen Apron (Min. 10 Pieces)

Modern chefwear, built for real culinary service.

The POP Line Chef Bib Apron combines a clean off-white natural canvas base with architectural teal, sunflower-yellow, and warm orange color accents for a fresh, contemporary kitchen look. Designed for executive chefs, culinary brigades, specialty cafés, cocktail lounges, and modern gastronomy concepts that demand distinctive visual identity alongside professional durability.

Engineered with stain-repellent performance weave, an adjustable split-contrast neck strap with metal hardware, and multi-compartment utility storage, the POP Line apron delivers all-day comfort and ergonomic functionality throughout high-heat, fast-paced shifts.

Product Details:
• Fabric: 65% Polyester, 35% Viscose (220 gsm Stain-Repellent Gabardine Weave)
• Design: Contemporary color-blocked hospitality styling with clean off-white base
• Neck Strap: Contrast teal & mustard-yellow adjustable neck strap with metal buckle
• Storage: Small chest utility pocket with orange accent + dual large flapless front pockets with teal and mustard welt details
• Fit: Ergonomic unisex professional culinary cut with generous coverage
• Stitching: Industrial-grade reinforced stress points and clean straight hem
• Performance: Liquid- and stain-repellent finish, wrinkle-resistant and breathable
• Laundering: Tested for repeated commercial laundering with high color retention
• Production: Designed & Handcrafted by Klever Textile — Türkiye

Measurements:
• Total Length: 85 cm / 33.5 in | Width: 70 cm / 27.6 in
• Bib Panel: 28 cm H × 26 cm W / 11.0 × 10.2 in
• Front Pockets: Dual spacious utility pockets for order pads, tweezers, and chef tools
• Waist Ties: 90 cm / 35.4 in on each side for front or back tying

Custom Logo Embroidery & Brigade Orders:
Elevate your culinary brigade with custom logo embroidery or precision screen print. Logo placement options include upper chest, waist pockets, and custom coordinate embroidery. Minimum order is 10 pieces.

Production & Shipping:
• Minimum Order: 10 pieces
• Production Lead Time: Approx. 7 business days following artwork confirmation
• Worldwide Express Delivery (USA DDP Shipping: customs duties and clearance included)`;

  const specs = [
    '65% Polyester, 35% Viscose (220 gsm Premium Stain-Repellent Gabardine)',
    'Contemporary Color-Blocked Natural Canvas Design with Teal, Yellow & Orange Accents',
    'Full-Length Bib Coverage Silhouette (85 × 70 cm / 33.5 × 27.6 in)',
    'Adjustable Contrast Teal & Mustard-Yellow Neck Strap with Metal Hardware',
    'Small Chest Utility Pocket with Orange Accent + Dual Spacious Front Pockets',
    'Extra-Long 90 cm / 35.4 in Reinforced Waist Ties (Front or Back Tie)',
    'Liquid- & Stain-Resistant Performance Finish, Industrial Laundry Safe',
    'Minimum Order: 10 Pieces (Custom Logo Embroidery Available)',
    'Worldwide Express Shipping with USA DDP Delivery Included',
  ];

  const sanityDoc = {
    _id: 'product-52010104',
    _type: 'product',
    title: 'POP Line Chef Bib Apron | Modern Color-Blocked Hospitality Apron',
    slug: {
      _type: 'slug',
      current: 'pop-line-chef-bib-apron-52010104',
    },
    shopierId: '52010104',
    shopierUrl: 'https://www.shopier.com/klevertextile/52010104',
    price: 3700,
    priceUsd: 75,
    currency: 'TRY',
    category: 'kitchen',
    badge: 'POP LINE COLLECTION',
    minOrder: 10,
    inStock: true,
    stockQuantity: 100,
    imageUrl: primaryImageUrl,
    images: uploadedAssets.map((asset, i) => ({
      _key: `img_${i}_${Date.now()}`,
      _type: 'image',
      asset: {
        _type: 'reference',
        _ref: asset.id,
      },
    })),
    description,
    specs,
    customizable: true,
    seo: {
      metaTitle: 'POP Line Chef Bib Apron | Modern Color-Blocked Kitchen Apron — Klever',
      metaDescription: 'Modern color-blocked chef bib apron in stain-repellent gabardine with teal, mustard, and orange accents. Dual front utility pockets. Min. 10 pcs.',
      metaKeywords: [
        'pop line chef apron',
        'color blocked chef apron',
        'kitchen bib apron',
        'modern hospitality apron',
        'luxury chef uniform',
        'custom embroidered chef apron',
        'klever textile',
      ],
    },
  };

  const sanityRes = await fetch(sanityMutateUrl, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${SANITY_API_TOKEN}`,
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
    const err = await sanityRes.text();
    console.error(`  ❌ Failed to create product-52010104: ${err}`);
    process.exit(1);
  }

  console.log(`  ✅ Successfully created product-52010104 in Sanity CMS!`);
  const summaryPath = path.resolve(process.cwd(), 'scratch/created_pop_line_apron_sanity.json');
  fs.writeFileSync(
    summaryPath,
    JSON.stringify(
      {
        ...sanityDoc,
        rawImages: uploadedAssets.map((a) => a.url),
      },
      null,
      2
    )
  );
  console.log(`🎉 Done! Saved summary to ${summaryPath}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
