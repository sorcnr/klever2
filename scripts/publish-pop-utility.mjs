import fs from 'fs';
import path from 'path';

// 1. Read environment variables from .env
const envPath = path.resolve(process.cwd(), '.env');
const envContent = fs.readFileSync(envPath, 'utf8');

function getEnvVal(key) {
  const match = envContent.match(new RegExp(`${key}\\s*=\\s*["']?([^"'\\r\\n]+)["']?`));
  return match ? match[1].trim() : process.env[key];
}

const SANITY_API_TOKEN = getEnvVal('SANITY_API_TOKEN');
const SANITY_PROJECT_ID = getEnvVal('SANITY_PROJECT_ID') || 'bsdd39m4';
const SANITY_DATASET = getEnvVal('SANITY_DATASET') || 'production';

if (!SANITY_API_TOKEN) {
  console.error('Error: SANITY_API_TOKEN not found in .env!');
  process.exit(1);
}

import crypto from 'crypto';
import { execSync } from 'child_process';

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

// 2. Helper to upload image binary to Sanity Asset API via curl with persistent cache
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
  const uploadUrl = `https://${SANITY_PROJECT_ID}.api.sanity.io/v2023-05-03/assets/images/${SANITY_DATASET}?filename=${encodeURIComponent(filename)}`;

  const curlCmd = `curl -s -S --retry 3 --retry-delay 2 -X POST -H "Authorization: Bearer ${SANITY_API_TOKEN}" -H "Content-Type: ${mimeType}" --data-binary @"${filePath}" "${uploadUrl}"`;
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

// 3. POP Utility Products Definition
const popUtilityDef = [
  {
    id: 'product-53010104',
    shopierId: '53010104',
    shopierUrl: 'https://www.shopier.com/klevertextile/53010104',
    title: 'POP Utility Chef Jacket — Women | Luxury Color-Blocked Chef Jacket',
    slug: 'pop-utility-chef-jacket-women-53010104',
    category: 'kitchen',
    badge: 'POP UTILITY COLLECTION',
    price: 17000,
    priceUsd: 340,
    currency: 'TRY',
    minOrder: 1,
    stockQuantity: 100,
    imageDir: 'src/img/products/pop-utility-chef-jacket-women',
    imageFiles: [
      'cover-lifestyle.png',
      'lifestyle-action.png',
      'model-portrait.png',
      'model-triptych.png',
      'flats-jacket.png',
      'flats-pants.png',
    ],
    description: `POP Utility Chef Jacket — Women | Luxury Color-Blocked Culinary Collection (Single & Team Orders)

A new-generation chef jacket designed specifically for female chefs, executive culinary leaders, and modern professional kitchens where comfort, movement, and a distinctive visual identity meet.

The POP Utility Chef Jacket for women combines an immaculate cream base with bold architectural teal, sunflower yellow, and warm coral accents. Its asymmetric closure provides an authoritative contemporary silhouette, while technical details—such as premium stretch gabardine fabric and underarm ventilation mesh—deliver exceptional breathability and all-day comfort during intensive culinary services.

Product Details:
• Fabric: 65% Polyester, 32% Viscose, 3% Elastane (200–220 g/m² Premium Stretch Gabardine)
• Fit: Contemporary tailored women's chef fit engineered for ergonomic mobility
• Closure: Modern asymmetric front chef closure with concealed snap fastening
• Collar: Architectural mandarin collar with split contrast teal & yellow design
• Cuffs: Convertible contrast cuffs for effortless service adjustment
• Storage: Dedicated functional sleeve pen/tweezer pocket + chest pocket with coral welt detail
• Ventilation: High-airflow technical mesh underarm panels for optimal heat regulation
• Durability: Industrial-grade reinforced stitching designed for repeated commercial laundering
• Production: Designed & Handcrafted by Klever Textile — Türkiye
• Suitable For: Head chefs, fine-dining female culinary artists, pastry masters, boutique bistros

Custom Branding & Brigade Orders:
• Chef name & venue logo embroidery available upon request
• Custom placement options (chest, collar, sleeve)
• Tailor-made sizing and dimension adjustments available

Production & Shipping:
• Minimum Order: 1 piece (Single & Brigade Orders Available)
• Production Time: Approx. 7 business days following artwork confirmation
• Worldwide Express Delivery (USA DDP Shipping: customs duties included)`,
    specs: [
      '65% Polyester, 32% Viscose, 3% Elastane (200–220 g/m² Premium Stretch Gabardine)',
      "Contemporary Tailored Women's Chef Silhouette",
      'Modern Asymmetric Front Closure with Concealed Snap Fasteners',
      'Architectural Split Contrast Teal & Yellow Mandarin Collar',
      'Turn-Up Contrast Cuffs for Effortless Service Adjustment',
      'High-Airflow Technical Mesh Underarm Ventilation Panels',
      'Dedicated Sleeve Pen/Tweezer Pocket & Chest Pocket with Coral Welt',
      'Custom Venue Logo & Chef Name Embroidery Available',
      'Minimum Order: 1 Piece (Single & Brigade Orders Available)',
      'Worldwide Express Shipping with USA DDP Delivery Included',
    ],
    seo: {
      metaTitle: 'POP Utility Chef Jacket — Women | Luxury Color-Blocked Culinary Uniform — Klever',
      metaDescription: 'Modern color-blocked women’s chef jacket in premium stretch gabardine with teal, yellow and coral accents. Underarm mesh ventilation, concealed snaps. Min. 1 pc.',
      metaKeywords: [
        'pop utility chef jacket',
        'women chef jacket',
        'color blocked chef uniform',
        'luxury female chef jacket',
        'modern culinary uniform',
        'custom embroidered chef jacket',
        'klever textile',
      ],
    },
  },
  {
    id: 'product-53010105',
    shopierId: '53010105',
    shopierUrl: 'https://www.shopier.com/klevertextile/53010105',
    title: 'POP Utility Chef Jacket — Men | Luxury Color-Blocked Chef Jacket',
    slug: 'pop-utility-chef-jacket-men-53010105',
    category: 'kitchen',
    badge: 'POP UTILITY COLLECTION',
    price: 17000,
    priceUsd: 340,
    currency: 'TRY',
    minOrder: 1,
    stockQuantity: 100,
    imageDir: 'src/img/products/pop-utility-chef-jacket-men',
    imageFiles: [
      'cover-lifestyle.png',
      'model-front.png',
      'model-back.png',
      'flats-jacket.png',
      'flats-pants.png',
    ],
    description: `POP Utility Chef Jacket — Men | Luxury Color-Blocked Culinary Collection (Single & Team Orders)

A new-generation chef jacket designed specifically for male executive chefs, culinary brigades, and forward-thinking gastronomy concepts where high performance and bold streetwear-inspired utility meet.

The POP Utility Chef Jacket for men combines a clean, structured cream base with striking teal, sunflower yellow, and coral color-blocked accents. Engineered with an asymmetric front closure, functional utility pockets, and breathable stretch gabardine weave, it offers complete freedom of movement and thermal comfort through demanding, high-heat service shifts.

Product Details:
• Fabric: 65% Polyester, 32% Viscose, 3% Elastane (200–220 g/m² Premium Stretch Gabardine)
• Fit: Structured contemporary men's utility fit with extra room across the chest and shoulders
• Closure: Modern asymmetric front closure with concealed snap buttons
• Collar: Architectural split contrast teal & yellow stand collar
• Cuffs: Generous turn-up contrast cuffs with snap fasteners
• Utility: Dedicated sleeve tool/pen pocket + chest pocket with coral detail
• Ventilation: Technical underarm mesh panels for active airflow in high-heat zones
• Durability: Heavy-duty tear-resistant construction with reinforced stress points
• Production: Designed & Handcrafted by Klever Textile — Türkiye
• Suitable For: Executive chefs, grill & open-kitchen masters, high-energy modern restaurant teams

Custom Branding & Brigade Orders:
• Chef name & restaurant logo embroidery available
• Custom placement options (chest, collar, sleeve)
• Tailor-made sizing and bespoke dimension adjustments available

Production & Shipping:
• Minimum Order: 1 piece (Single & Brigade Orders Available)
• Production Time: Approx. 7 business days following artwork confirmation
• Worldwide Express Delivery (USA DDP Shipping: customs duties included)`,
    specs: [
      '65% Polyester, 32% Viscose, 3% Elastane (200–220 g/m² Premium Stretch Gabardine)',
      "Structured Contemporary Men's Utility Chef Cut",
      'Modern Asymmetric Front Closure with Concealed Snaps',
      'Architectural Split Contrast Teal & Yellow Mandarin Collar',
      'Turn-Up Contrast Cuffs with Snap Fasteners',
      'High-Airflow Technical Mesh Underarm Ventilation Panels',
      'Dedicated Sleeve Tool Pocket & Chest Pocket with Coral Detail',
      'Custom Venue Logo & Chef Name Embroidery Available',
      'Minimum Order: 1 Piece (Single & Brigade Orders Available)',
      'Worldwide Express Shipping with USA DDP Delivery Included',
    ],
    seo: {
      metaTitle: 'POP Utility Chef Jacket — Men | Luxury Color-Blocked Culinary Uniform — Klever',
      metaDescription: 'Modern color-blocked men’s chef jacket in stretch gabardine with teal, yellow and coral accents. Asymmetric closure, underarm mesh ventilation. Min. 1 pc.',
      metaKeywords: [
        'pop utility chef jacket',
        'men chef jacket',
        'color blocked chef uniform',
        'streetwear chef jacket',
        'luxury chef uniform',
        'custom embroidered chef jacket',
        'klever textile',
      ],
    },
  },
  {
    id: 'product-53010106',
    shopierId: '53010106',
    shopierUrl: 'https://www.shopier.com/klevertextile/53010106',
    title: 'POP Utility Chef Cargo Pants | Luxury Technical Culinary Trousers',
    slug: 'pop-utility-chef-cargo-pants-53010106',
    category: 'kitchen',
    badge: 'POP UTILITY COLLECTION',
    price: 16000,
    priceUsd: 320,
    currency: 'TRY',
    minOrder: 1,
    stockQuantity: 100,
    imageDir: 'src/img/products/pop-utility-chef-cargo-pants',
    imageFiles: [
      'cover-lifestyle.png',
      'flats-pants.png',
      'model-back.png',
      'model-female.png',
      'lifestyle-action.png',
    ],
    description: `POP Utility Chef Cargo Pants | Technical Stretch Culinary Collection (Single & Team Orders)

Functional chef trousers reinterpreted with a contemporary utility streetwear silhouette for modern culinary professionals.

The POP Utility Chef Cargo Pants feature a relaxed ergonomic cut, functional multi-pocket utility storage, and signature asymmetric color accents in teal, sunflower yellow, and coral. Made from high-performance stretch gabardine (65% Polyester / 32% Viscose / 3% Elastane), they provide superior wash durability, stain resistance, and unrestricted flexibility around the hips, knees, and ankles during long, fast-paced kitchen shifts.

Product Details:
• Fabric: 65% Polyester, 32% Viscose, 3% Elastane (200–220 g/m² Stretch Gabardine)
• Fit: Relaxed contemporary utility cargo fit (Unisex)
• Pockets: Dual side hand pockets + deep cargo flap pockets with contrast color details
• Ankles: Elastic jogger cuffs with distinctive color-blocking (one teal, one yellow)
• Mobility: Stretch fabric engineered for squatting, bending, and extended kitchen mobility
• Laundering: Tested for intensive commercial kitchen laundering with high color retention
• Production: Designed & Produced by Klever Textile — Türkiye
• Pairing: Designed to pair seamlessly with the POP Utility Chef Jacket for the complete brigade look

Custom Tailoring & Orders:
• Minimum Order: 1 piece (Single & Brigade Orders Available)
• Available Sizes: XS, S, M, L, XL, XXL + Bespoke Custom Sizing
• Worldwide Express Delivery (USA DDP Shipping: customs duties included)`,
    specs: [
      '65% Polyester, 32% Viscose, 3% Elastane (200–220 g/m² Premium Stretch Gabardine)',
      'Relaxed Contemporary Utility Cargo Fit (Unisex)',
      'Dual Side Hand Pockets & Deep Cargo Flap Pockets with Contrast Details',
      'Elastic Jogger Ankle Cuffs with Asymmetric Teal & Yellow Color Blocking',
      'Stretch Gabardine Engineered for Maximum Kitchen Mobility & Comfort',
      'Pairs Perfectly with the POP Utility Chef Jacket',
      'Minimum Order: 1 Piece (Single & Brigade Orders Available)',
      'Worldwide Express Shipping with USA DDP Delivery Included',
    ],
    seo: {
      metaTitle: 'POP Utility Chef Cargo Pants | Technical Culinary Trousers — Klever',
      metaDescription: 'Contemporary utility chef cargo pants in stretch gabardine with teal, yellow and coral accents. Elastic color-blocked cuffs, cargo pockets. Min. 1 pc.',
      metaKeywords: [
        'pop utility chef pants',
        'chef cargo pants',
        'culinary trousers',
        'color blocked chef trousers',
        'luxury kitchen trousers',
        'stretch chef pants',
        'klever textile',
      ],
    },
  },
];

async function main() {
  console.log('🚀 Starting POP Utility Products Ingestion to Sanity CMS...');
  const sanityMutateUrl = `https://${SANITY_PROJECT_ID}.api.sanity.io/v2023-05-03/data/mutate/${SANITY_DATASET}`;
  const createdProducts = [];

  for (const p of popUtilityDef) {
    console.log(`\n📦 Processing ${p.title}...`);
    const uploadedAssets = [];

    for (const filename of p.imageFiles) {
      const fullPath = path.resolve(process.cwd(), p.imageDir, filename);
      if (!fs.existsSync(fullPath)) {
        console.warn(`  ⚠️ File not found: ${fullPath}`);
        continue;
      }
      const asset = await uploadImageToSanity(fullPath, filename);
      uploadedAssets.push(asset);
    }

    if (uploadedAssets.length === 0) {
      console.error(`  ❌ No images found for ${p.title}`);
      continue;
    }

    const primaryImageUrl = uploadedAssets[0].url;

    const sanityDoc = {
      _id: p.id,
      _type: 'product',
      title: p.title,
      slug: {
        _type: 'slug',
        current: p.slug,
      },
      shopierId: p.shopierId,
      shopierUrl: p.shopierUrl,
      price: p.price,
      priceUsd: p.priceUsd,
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
      const err = await sanityRes.text();
      console.error(`  ❌ Failed to create ${p.id}: ${err}`);
    } else {
      console.log(`  ✅ Successfully created ${p.id} in Sanity CMS!`);
      createdProducts.push({
        ...sanityDoc,
        rawImages: uploadedAssets.map((a) => a.url),
      });
    }
  }

  // Save summary to scratch
  const summaryPath = path.resolve(process.cwd(), 'scratch/created_pop_utility_sanity.json');
  fs.writeFileSync(summaryPath, JSON.stringify(createdProducts, null, 2));
  console.log(`\n🎉 Done! Saved created POP Utility output to ${summaryPath}`);
}

main().catch(console.error);
