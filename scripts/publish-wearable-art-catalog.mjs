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

// 3. Price updates for 9 existing products
const existingPriceUpdates = [
  { id: 'product-51080291', title: 'Savoy Chef Bib', price: 3200, priceUsd: 65 },
  { id: 'product-51104233', title: 'Savoy Striped Service Bib', price: 3200, priceUsd: 65 },
  { id: 'product-51104319', title: 'Savoy Striped Service Waist', price: 2700, priceUsd: 55 },
  { id: 'product-51104417', title: 'Sumi Minimalist Service Bib', price: 3200, priceUsd: 65 },
  { id: 'product-51104564', title: 'Sumi Minimalist Service Waist', price: 2700, priceUsd: 55 },
  { id: 'product-51104614', title: 'Rouge Bistro Red Bib', price: 2700, priceUsd: 55 },
  { id: 'product-51104630', title: 'Rouge Bistro Ivory & Rouge Bib', price: 2700, priceUsd: 55 },
  { id: 'product-51104650', title: 'Rouge Bistro Contrast Bib', price: 2700, priceUsd: 55 },
  { id: 'product-51104659', title: 'Rouge Bistro Red Waist', price: 2200, priceUsd: 45 },
];

// 4. Definitions for 3 new products
const newProductsDef = [
  {
    id: 'product-52010101',
    shopierId: '52010101',
    shopierUrl: 'https://www.shopier.com/klevertextile/52010101',
    title: 'Jardin Noir Wearable Art Waist Apron | Luxury Botanical Hospitality Apron',
    slug: 'jardin-noir-wearable-art-waist-apron-52010101',
    category: 'corporate',
    badge: 'WEARABLE ART COLLECTION',
    price: 2700,
    priceUsd: 55,
    currency: 'TRY',
    minOrder: 10,
    stockQuantity: 100,
    imageDir: 'src/img/products/jardin-noir',
    imageFiles: [
      'cover-studio.png',
      'dimensions.png',
      'lifestyle-1.png',
      'lifestyle-2.png',
      'lifestyle-3.png',
      'artwork-board.png',
    ],
    description: `Jardin Noir Wearable Art Waist Apron – Luxury Hospitality Collection (Min. 10 Pieces)

Part of Klever Textile’s Wearable Art Hospitality Collection 01, Jardin Noir transforms a professional hospitality apron into a visual statement. Designed for restaurants, cafés, cocktail bars, and boutique hospitality concepts, it combines an artistic botanical print with a clean black silhouette for a distinctive, premium look.

Product Details:
• Style: Luxury waist apron / half-apron silhouette
• Dimensions: 60 cm L × 70 cm W / 23.6 × 27.5 in
• Waist Ties: 90 cm / 35.4 in on each side
• Print: Statement artistic botanical illustration on premium structured textile
• Waistband & Ties: Contrast black waistband and reinforced ties
• Liquid- & stain-resistant performance coating
• Fit: One Size – Adjustable / Contemporary Unisex Hospitality Fit
• Laundering: Formulated for repeated commercial hospitality laundering with high color retention
• Designed to belong. Made to stand out.

Custom Sizing & Logo Embroidery:
Custom sizing can be specified during checkout. Corporate logo embroidery or subtle monogramming is available upon request. Logo placement and size are verified before production.

Production & Shipping:
• Minimum Order: 10 pieces
• Production Lead Time: Approx. 7 business days following artwork confirmation
• Worldwide Express Delivery (USA DDP Shipping: customs clearance and import duties included)`,
    specs: [
      'Premium Structured Poly-Viscose Hospitality Textile (220 gsm)',
      'Artistic Botanical Print with Deep Black Silhouette',
      'Waist Apron Silhouette (60 cm L × 70 cm W / 23.6 × 27.5 in)',
      'Extra-Long Reinforced Black Waist Ties (90 cm / 35.4 in each side)',
      'Liquid- and Stain-Resistant Fabric Treatment',
      'Adjustable Unisex Service Fit for Front of House & Sommelier Brigades',
      'Minimum Order: 10 Pieces (Custom Logo Embroidery Available)',
      'Worldwide Express Shipping with USA DDP Delivery Included',
    ],
    seo: {
      metaTitle: 'Jardin Noir Wearable Art Waist Apron | Luxury Hospitality Uniform — Klever',
      metaDescription: 'Artistic botanical Jardin Noir Waist Apron for luxury restaurants, cocktail bars, and boutique hotels. Custom logo embroidery available. Min. 10 pcs.',
      metaKeywords: [
        'jardin noir apron',
        'wearable art apron',
        'botanical waist apron',
        'luxury hospitality apron',
        'sommelier apron',
        'custom embroidered apron',
        'klever textile',
      ],
    },
  },
  {
    id: 'product-52010102',
    shopierId: '52010102',
    shopierUrl: 'https://www.shopier.com/klevertextile/52010102',
    title: 'Red Labyrinth Bib Apron | Wearable Art Hospitality Bib Apron',
    slug: 'red-labyrinth-bib-apron-52010102',
    category: 'corporate',
    badge: 'WEARABLE ART COLLECTION',
    price: 3200,
    priceUsd: 65,
    currency: 'TRY',
    minOrder: 10,
    stockQuantity: 100,
    imageDir: 'src/img/products/red-labyrinth-bib',
    imageFiles: [
      'cover-studio.png',
      'lifestyle-1.png',
      'lifestyle-2.png',
      'lifestyle-3.png',
      'dimensions.png',
    ],
    description: `Red Labyrinth Bib Apron – Wearable Art Hospitality Collection (Min. 10 Pieces)

Part of Klever Textile’s Wearable Art Collection, the Red Labyrinth Bib Apron brings a graphic, architectural character to professional hospitality uniforms. Its deep red labyrinth-inspired pattern is balanced with soft ivory contrast straps, creating a distinctive piece for restaurants, cafés, bars, boutique hotels, and concept-driven hospitality spaces.

Designed for everyday professional service, the apron features an adjustable neck strap and long waist ties for a flexible, ergonomic fit. The full bib construction provides practical coverage while keeping the silhouette clean and contemporary.

Product Details:
• Style: Full bib service apron
• Total Length: 85 cm / 33.5 in | Waist & Hem Width: 70 cm / 27.6 in
• Bib Panel: 28 cm H × 26 cm W / 11.0 × 10.2 in
• Adjustable Neck Strap: Metal buckle adjuster, extends up to 70 cm / 27.6 in
• Waist Ties: 90 cm / 35.4 in each side
• Fabric: Water-repellent and stain-resistant hospitality fabric
• Details: Soft ivory contrast straps and reinforced stress points
• Laundering: Formulated for repeated industrial hospitality laundering with superior color retention
• Fit: One Size – Adjustable / Contemporary Unisex Service Fit
• Designed to belong. Made to stand out.

Custom Sizing & Logo Embroidery:
Custom sizing can be specified during checkout. Corporate logo embroidery or custom branding is available upon request. Logo placement and sizing are confirmed before production.

Production & Shipping:
• Minimum Order: 10 pieces
• Production Lead Time: Approx. 7 business days following design approval
• Worldwide Express Shipping Available (USA DDP Shipping: customs duties included)`,
    specs: [
      'Premium Water-Repellent Hospitality Gabardine',
      'Architectural Red Labyrinth Pattern with Soft Ivory Contrast Straps',
      'Full Bib Coverage Silhouette (85 cm L × 70 cm W / 33.5 × 27.6 in)',
      'Adjustable Neck Strap with Metal Hardware (Up to 70 cm / 27.6 in)',
      'Extra-Long Reinforced Ivory Waist Ties (90 cm / 35.4 in each side)',
      'Liquid- and Stain-Resistant Performance Treatment',
      'Engineered for Intensive Commercial Hospitality Laundering',
      'Minimum Order: 10 Pieces (Custom Logo Embroidery Available)',
      'Worldwide Express Shipping with USA DDP Delivery Included',
    ],
    seo: {
      metaTitle: 'Red Labyrinth Bib Apron | Wearable Art Hospitality Apron — Klever',
      metaDescription: 'Architectural Red Labyrinth Bib Apron with ivory contrast straps for fine dining, boutique hotels, and concept cafés. Water-repellent with custom logo embroidery. Min. 10 pcs.',
      metaKeywords: [
        'red labyrinth apron',
        'wearable art bib apron',
        'architectural service apron',
        'hospitality bib apron',
        'luxury uniform apron',
        'custom embroidered apron',
        'klever textile',
      ],
    },
  },
  {
    id: 'product-52010103',
    shopierId: '52010103',
    shopierUrl: 'https://www.shopier.com/klevertextile/52010103',
    title: 'Red Labyrinth Waist Apron | Wearable Art Hospitality Waist Apron',
    slug: 'red-labyrinth-waist-apron-52010103',
    category: 'corporate',
    badge: 'WEARABLE ART COLLECTION',
    price: 2700,
    priceUsd: 55,
    currency: 'TRY',
    minOrder: 10,
    stockQuantity: 100,
    imageDir: 'src/img/products/red-labyrinth-waist',
    imageFiles: [
      'cover-studio.png',
      'model-white.png',
      'lifestyle-kitchen.png',
      'lifestyle-2.png',
      'lifestyle-3.png',
      'fabric-swatch.jpeg',
    ],
    description: `Red Labyrinth Waist Apron – Hospitality Collection (Min. 10 Pieces)

Designed for restaurants, cafés, bars, boutique hotels, and contemporary hospitality concepts, the Red Labyrinth Waist Apron combines a distinctive geometric labyrinth pattern with a clean, professional service silhouette.

The rich red patterned body is finished with contrasting ivory waist ties for a refined and recognizable look. Made from water-repellent fabric, it is designed for practical everyday use in professional hospitality environments. The apron comes without a front pocket as standard, while a functional service pocket can be added upon request.

Product Details:
• Style: Classic waist apron / half-apron silhouette
• Dimensions: 60 cm L × 70 cm W / 23.6 × 27.6 in
• Waist Ties: 90 cm / 35.4 in on each side
• Fit: One Size – Adjustable / Contemporary Unisex Service Fit
• Fabric: Water-repellent and stain-resistant hospitality fabric
• Details: Contrasting ivory waist ties, reinforced stress points
• Optional Pocket: Front service pocket available upon request
• Suitable For: Restaurants, cafés, bars, boutique hotels, events, and hospitality teams
• Designed to belong. Made to stand out.

Customization & Logo Embroidery:
Custom sizing can be requested when placing your order. Logo embroidery or precision screen printing can also be added depending on your brand requirements.

Production & Shipping:
• Minimum Order: 10 pieces
• Production Time: Approx. 7 business days after design/logo approval
• Worldwide Express Shipping Available (USA Orders: DDP shipping included)`,
    specs: [
      'Water-Repellent & Stain-Resistant Hospitality Fabric',
      'Distinctive Red Geometric Labyrinth Pattern',
      'Waist Apron Silhouette (60 cm L × 70 cm W / 23.6 × 27.6 in)',
      'Contrasting Ivory Reinforced Waist Ties (90 cm / 35.4 in each side)',
      'Clean Front Silhouette (Service Pocket Available upon Request)',
      'Industrial Hospitality Laundry Tested for Color Fastness',
      'Minimum Order: 10 Pieces (Custom Logo Embroidery Available)',
      'Worldwide Express Shipping with USA DDP Delivery Included',
    ],
    seo: {
      metaTitle: 'Red Labyrinth Waist Apron | Luxury Hospitality Uniform — Klever',
      metaDescription: 'Graphic Red Labyrinth Waist Apron with contrast ivory ties for restaurants, boutique hotels, and bars. Water-repellent with custom logo embroidery. Min. 10 pcs.',
      metaKeywords: [
        'red labyrinth waist apron',
        'geometric waist apron',
        'luxury server apron',
        'hospitality half apron',
        'boutique hotel uniform',
        'custom embroidered apron',
        'klever textile',
      ],
    },
  },
];

async function main() {
  console.log('🚀 Starting Sanity Catalog Ingestion & Price Updates...');
  const sanityMutateUrl = `https://${SANITY_PROJECT_ID}.api.sanity.io/v2023-05-03/data/mutate/${SANITY_DATASET}`;

  // 1. Update prices for 9 existing products
  console.log('\n--- 1. Updating 9 Existing Product Prices ---');
  for (const item of existingPriceUpdates) {
    console.log(`Updating ${item.id} (${item.title}) -> ${item.price} ₺ / $${item.priceUsd}...`);
    const mutatePayload = {
      mutations: [
        {
          patch: {
            id: item.id,
            set: {
              price: item.price,
              priceUsd: item.priceUsd,
            },
          },
        },
      ],
    };

    const res = await fetch(sanityMutateUrl, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${SANITY_API_TOKEN}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(mutatePayload),
    });

    if (!res.ok) {
      const err = await res.text();
      console.error(`  ❌ Failed to patch ${item.id}: ${err}`);
    } else {
      console.log(`  ✅ Successfully updated ${item.id}`);
    }
  }

  // 2. Upload images and create 3 new products
  console.log('\n--- 2. Uploading Assets & Creating 3 New Products ---');
  const createdProductsData = [];

  for (const p of newProductsDef) {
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
      console.log(`  ✅ Successfully created ${p.id} in Sanity!`);
      createdProductsData.push({
        ...sanityDoc,
        rawImages: uploadedAssets.map((a) => a.url),
      });
    }
  }

  // Save uploaded data summary to scratch
  const summaryPath = path.resolve(process.cwd(), 'scratch/created_products_sanity.json');
  fs.writeFileSync(summaryPath, JSON.stringify(createdProductsData, null, 2));
  console.log(`\n🎉 Done! Saved created products output to ${summaryPath}`);
}

main().catch(console.error);
