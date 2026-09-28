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

// 2. Helper to upload image binary to Sanity Asset API
async function uploadImageToSanity(filePath, filename) {
  console.log(`  ⬆ Uploading to Sanity: ${filename}...`);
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
    name: filename,
  };
}

// 3. Chef Jackets Product Definitions
const chefJacketsDef = [
  {
    id: 'product-53010101',
    shopierId: '53010101',
    shopierUrl: 'https://www.shopier.com/klevertextile/53010101',
    title: 'Executive Chef Jacket – Double Crepe | Luxury Kitchen Uniform',
    slug: 'executive-chef-jacket-double-crepe-53010101',
    category: 'kitchen',
    badge: 'ATELIER CHEF COLLECTION',
    price: 9450,
    priceUsd: 189,
    currency: 'TRY',
    minOrder: 1,
    stockQuantity: 100,
    imageDir: 'src/img/products/executive-chef-jacket-double-crepe',
    imageFiles: [
      'cover-lifestyle.png',
      'model-front.png',
      'model-side.png',
      'model-back.png',
      'details-composite.png',
    ],
    description: `Executive Chef Jacket – Double Crepe | Luxury Culinary Collection (Single & Team Orders)

Designed for executive chefs and professional culinary brigades, this chef jacket combines a clean contemporary silhouette with the refined drape and breathable structure of premium double crepe fabric.

The minimalist design delivers an authoritative, polished appearance, while the modern stand collar, concealed front closure, and functional sleeve pen pocket provide effortless utility for intensive service shifts.

Product Details:
• Fabric: 1st Quality Premium Double Crepe Hospitality Textile
• Collar: Modern architectural stand collar
• Closure: Clean concealed front closure
• Sleeves: Full-length tailored sleeves with generous fold-back cuffs
• Utility: Dedicated sleeve pen & tweezers pocket
• Silhouette: Clean, structured modern culinary fit
• Production: Made in Türkiye
• Suitable For: Executive chefs, private chefs, luxury hotel brigades, and fine-dining kitchen teams

Custom Branding & Tailoring:
This jacket can be fully customized with:
• Chef name embroidery
• Restaurant or hotel logo embroidery
• Custom embroidery placement (chest, collar, sleeve)
• Tailor-made sizing and dimension adjustments upon request

Production & Shipping:
• Minimum Order: 1 piece (Single & Brigade Orders Available)
• Production Time: Approx. 7 business days following artwork confirmation
• Worldwide Express Delivery (USA DDP Shipping: customs duties included)`,
    specs: [
      '1st Quality Premium Double Crepe Fabric (Breathable & Elegant Drape)',
      'Modern Architectural Stand Collar',
      'Concealed Front Snap-Button Closure',
      'Tailored Long Sleeves with Wide Fold-Back Cuffs',
      'Dedicated Functional Sleeve Pen & Tweezers Pocket',
      'Clean Structured Silhouette Engineered for Executive Kitchens',
      'Custom Chef Name & Venue Logo Embroidery Available',
      'Minimum Order: 1 Piece (Custom Sizing Available)',
      'Worldwide Express Delivery with USA DDP Shipping Included',
    ],
    seo: {
      metaTitle: 'Executive Chef Jacket – Double Crepe | Luxury Culinary Uniform — Klever',
      metaDescription: 'Luxury Executive Chef Jacket crafted from double crepe fabric with concealed closure and stand collar. Custom logo and name embroidery. Single & team orders.',
      metaKeywords: [
        'executive chef jacket',
        'double crepe chef jacket',
        'luxury chef uniform',
        'custom embroidered chef jacket',
        'fine dining culinary uniform',
        'klever textile',
      ],
    },
  },
  {
    id: 'product-53010102',
    shopierId: '53010102',
    shopierUrl: 'https://www.shopier.com/klevertextile/53010102',
    title: 'LINEA Premium Chef Jacket | Professional Gabardine Chef Jacket',
    slug: 'linea-premium-chef-jacket-53010102',
    category: 'kitchen',
    badge: 'LINEA COLLECTION',
    price: 8450,
    priceUsd: 169,
    currency: 'TRY',
    minOrder: 1,
    stockQuantity: 100,
    imageDir: 'src/img/products/linea-premium-chef-jacket',
    imageFiles: [
      'cover-lifestyle.png',
      'lifestyle-kitchen.png',
      'model-front.png',
      'flats-front-back.png',
      'features-details.png',
      'lifestyle-action.png',
    ],
    description: `LINEA Premium Chef Jacket | Professional Gabardine Culinary Collection (Single & Team Orders)

Designed for professional kitchens where comfort, ventilation, and an immaculate silhouette are paramount. Made from 1st quality premium gabardine fabric, the LINEA chef jacket delivers structured elegance, exceptional wash durability, and all-day performance.

Engineered with breathable underarm mesh ventilation, a modern mandarin collar, concealed snap-button closure, and a straight back yoke, it maintains its sharp architectural form throughout long, high-heat working shifts.

Product Details:
• Fabric: 1st Quality Heavy-Duty Gabardine Hospitality Weave
• Features: Breathable underarm mesh ventilation panels
• Collar: Modern structured mandarin collar
• Closure: Concealed snap-button front closure
• Cuffs: Reinforced snap-button cuffs
• Storage: Ergonomic sleeve utility / pen pocket
• Back: Clean straight back yoke with tailored side vents
• Laundering: Formulated for repeated industrial kitchen laundering with superior color retention
• Production: Designed & Produced by Klever Textile — Türkiye

Custom Branding & Team Production:
Custom production is available for restaurants, hotels, resorts, and complete kitchen brigades. Customization options include chef name embroidery, venue logo embroidery, bespoke sizing, and project-specific trims.

Production & Shipping:
• Minimum Order: 1 piece (Single & Brigade Orders Available)
• Production Time: Approx. 7 business days following artwork confirmation
• Worldwide Express Delivery (USA DDP Shipping: customs duties included)`,
    specs: [
      'Premium 1st Quality Textured Gabardine (High-Heat & Tear Resistant)',
      'Breathable Underarm Technical Mesh Ventilation Panels',
      'Modern Mandarin Collar with Clean Concealed Snap-Button Closure',
      'Reinforced Snap-Button Cuffs for Quick Adjustment',
      'Ergonomic Sleeve Utility & Pen Pocket',
      'Straight Back Yoke for Ergonomic Range of Movement',
      'Engineered for Intensive Commercial Hospitality Laundering',
      'Minimum Order: 1 Piece (Custom Logo & Name Embroidery Available)',
      'Worldwide Express Shipping with USA DDP Delivery Included',
    ],
    seo: {
      metaTitle: 'LINEA Premium Chef Jacket | Professional Hospitality Uniform — Klever',
      metaDescription: 'Professional LINEA Chef Jacket in premium gabardine with underarm mesh ventilation and concealed snaps. Custom logo & name embroidery. Min. 1 pc.',
      metaKeywords: [
        'linea chef jacket',
        'premium chef jacket',
        'ventilated chef jacket',
        'gabardine chef uniform',
        'luxury restaurant kitchen uniform',
        'custom embroidered chef jacket',
        'klever textile',
      ],
    },
  },
  {
    id: 'product-53010103',
    shopierId: '53010103',
    shopierUrl: 'https://www.shopier.com/klevertextile/53010103',
    title: 'Oversized Chef Jacket — Black | Modern Gabardine Chef Jacket',
    slug: 'oversized-chef-jacket-black-53010103',
    category: 'kitchen',
    badge: 'OVERSIZED CHEF COLLECTION',
    price: 9500,
    priceUsd: 190,
    currency: 'TRY',
    minOrder: 1,
    stockQuantity: 100,
    imageDir: 'src/img/products/oversized-chef-jacket-black',
    imageFiles: [
      'cover-lifestyle.png',
      'model-front.png',
      'model-detail.png',
      'model-back.png',
      'flat-studio.png',
    ],
    description: `Oversized Chef Jacket — Black | Modern Gabardine Culinary Collection (Single & Team Orders)

A modern oversized chef jacket designed for professional kitchens, combining a relaxed silhouette with a clean, contemporary culinary look.

Made from first-quality gabardine fabric, the structured weave gives the jacket a premium appearance while maintaining durability for daily professional use. The oversized cut provides extra freedom of movement and creates a more modern, forward-thinking alternative to traditional fitted chef jackets.

Product Details:
• Fabric: 1st Quality Heavy-Duty Gabardine Hospitality Weave
• Fit: Oversized / Relaxed Unisex Fit
• Collar: Minimal architectural stand collar
• Closure: Clean asymmetric front closure
• Sleeves: Long tailored sleeves with generous turn-up cuffs
• Utility: Dedicated functional sleeve pen pocket
• Durability: Reinforced stitching engineered for daily professional kitchen service
• Production: Designed & Produced by Klever Textile — Türkiye
• Suitable For: Head chefs, creative culinary artists, modern restaurant & bistro brigades

Custom Branding & Team Production:
Custom production is available for restaurants, hotels, bakeries, and culinary teams:
• Chef name embroidery
• Venue logo embroidery
• Custom embroidery placement (chest, collar, sleeve)
• Tailor-made sizing and bespoke dimension adjustments upon request

Production & Shipping:
• Minimum Order: 1 piece (Single & Brigade Orders Available)
• Production Time: Approx. 7 business days following artwork confirmation
• Worldwide Express Delivery (USA DDP Shipping: customs duties included)`,
    specs: [
      '1st Quality Heavy-Duty Gabardine Hospitality Fabric',
      'Modern Oversized / Relaxed Unisex Silhouette',
      'Minimal Architectural Stand Collar',
      'Clean Asymmetric Front Closure',
      'Long Tailored Sleeves with Generous Turn-Up Cuffs',
      'Engineered for Freedom of Movement in Intensive Kitchen Shifts',
      'Custom Chef Name & Restaurant Logo Embroidery Available',
      'Minimum Order: 1 Piece (Custom Sizing & Bulk Team Orders Available)',
      'Worldwide Express Shipping with USA DDP Delivery Included',
    ],
    seo: {
      metaTitle: 'Oversized Chef Jacket — Black | Modern Gabardine Culinary Uniform — Klever',
      metaDescription: 'Modern oversized chef jacket in black premium gabardine. Asymmetric closure, stand collar, and relaxed fit. Custom logo & name embroidery. Min. 1 pc.',
      metaKeywords: [
        'oversized chef jacket',
        'black chef jacket',
        'modern chef uniform',
        'gabardine chef jacket',
        'relaxed fit chef jacket',
        'custom embroidered chef jacket',
        'klever textile',
      ],
    },
  },
];

async function main() {
  console.log('🚀 Starting Chef Jackets Ingestion to Sanity CMS...');
  const sanityMutateUrl = `https://${SANITY_PROJECT_ID}.api.sanity.io/v2023-05-03/data/mutate/${SANITY_DATASET}`;
  const createdChefJackets = [];

  for (const p of chefJacketsDef) {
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
      createdChefJackets.push({
        ...sanityDoc,
        rawImages: uploadedAssets.map((a) => a.url),
      });
    }
  }

  // Save summary to scratch
  const summaryPath = path.resolve(process.cwd(), 'scratch/created_chef_jackets_sanity.json');
  fs.writeFileSync(summaryPath, JSON.stringify(createdChefJackets, null, 2));
  console.log(`\n🎉 Done! Saved created chef jackets output to ${summaryPath}`);
}

main().catch(console.error);
