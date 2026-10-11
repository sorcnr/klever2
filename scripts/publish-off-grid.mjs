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

async function uploadDirectoryImages(dirPath, fileNames) {
  const uploaded = [];
  for (const fn of fileNames) {
    const fullPath = path.resolve(process.cwd(), dirPath, fn);
    if (!fs.existsSync(fullPath)) {
      console.warn(`  ⚠️ Missing image: ${fullPath}`);
      continue;
    }
    const asset = await uploadImageToSanity(fullPath, `${path.basename(dirPath)}-${fn}`);
    uploaded.push(asset);
  }
  return uploaded;
}

async function main() {
  console.log('🚀 Publishing OFF GRID Collection (4 Standalone Products) to Sanity CMS...\n');
  const sanityMutateUrl = `https://${SANITY_PROJECT_ID}.api.sanity.io/v${SANITY_API_VERSION}/data/mutate/${SANITY_DATASET}`;

  // 1. Upload Women Jacket
  console.log('--- 1. OFF GRID Asymmetric Chef Jacket — Women ---');
  const womenJacketFiles = [
    'cover-lifestyle.png',
    'duo-lifestyle.png',
    'model-portrait.png',
    'technical-details.png',
    'kitchen-action.png',
  ];
  const womenJacketAssets = await uploadDirectoryImages(
    'src/img/products/off-grid-chef-jacket-women',
    womenJacketFiles
  );

  // 2. Upload Men Jacket
  console.log('--- 2. OFF GRID Asymmetric Chef Jacket — Men ---');
  const menJacketFiles = [
    'cover-lifestyle.png',
    'action-flames.png',
    'action-plating.png',
    'duo-lifestyle.png',
    'model-portrait.png',
    'studio-front.png',
    'studio-back.png',
    'technical-details.png',
  ];
  const menJacketAssets = await uploadDirectoryImages(
    'src/img/products/off-grid-chef-jacket-men',
    menJacketFiles
  );

  // 3. Upload Women Cargo Pants
  console.log('--- 3. OFF GRID Wide-Leg Cargo Chef Pants — Women ---');
  const womenPantsFiles = [
    'cover-lifestyle.png',
    'model-portrait.png',
    'duo-lifestyle.png',
    'technical-details.png',
  ];
  const womenPantsAssets = await uploadDirectoryImages(
    'src/img/products/off-grid-chef-cargo-pants-women',
    womenPantsFiles
  );

  // 4. Upload Men Cargo Pants
  console.log('--- 4. OFF GRID Wide-Leg Cargo Chef Pants — Men ---');
  const menPantsFiles = [
    'cover-lifestyle.png',
    'action-flames.png',
    'action-plating.png',
    'model-portrait.png',
    'studio-front.png',
    'studio-back.png',
    'technical-details.png',
    'duo-lifestyle.png',
  ];
  const menPantsAssets = await uploadDirectoryImages(
    'src/img/products/off-grid-chef-cargo-pants-men',
    menPantsFiles
  );

  function makeSanityImages(assets) {
    return assets.map((a, idx) => ({
      _key: `img_${idx}_${a.id.slice(-6)}`,
      _type: 'image',
      asset: {
        _type: 'reference',
        _ref: a.id,
      },
    }));
  }

  const products = [
    {
      _id: 'product-53010107',
      _type: 'product',
      title: 'OFF GRID Asymmetric Chef Jacket — Women | Contemporary Utility Culinary Uniform',
      slug: {
        _type: 'slug',
        current: 'off-grid-asymmetric-chef-jacket-women-53010107',
      },
      shopierId: '53010107',
      shopierUrl: 'https://www.shopier.com/klevertextile/53010107',
      price: 16000,
      priceUsd: 320,
      currency: 'TRY',
      category: 'kitchen',
      badge: 'OFF GRID COLLECTION',
      minOrder: 1,
      inStock: true,
      stockQuantity: 100,
      imageUrl: womenJacketAssets[0].url,
      images: makeSanityImages(womenJacketAssets),
      description: `OFF GRID Asymmetric Chef Jacket — Women | Contemporary Luxury Chefwear (Single & Brigade Orders)

Break the rules of traditional chefwear.

The OFF GRID Asymmetric Chef Jacket by Klever Textile combines contemporary streetwear aesthetics with professional kitchen functionality, tailored specifically with an ergonomic women's culinary cut. Crafted from high-density premium gabardine, the jacket features a bold olive and black color-block design, an asymmetric front closure, and a modern structured silhouette.

Engineered for executive chefs, culinary pioneers, and modern gastronomy brigades who refuse to compromise between avant-garde visual identity and shift-long comfort.

Key Features & Construction:
• Premium Gabardine Fabric: High-density, stain- and heat-resistant gabardine built for high-tempo professional kitchens
• Asymmetric Design: Distinctive olive khaki and deep black geometric panels with contrasting black snap-button closures
• Back Action Pleat: Engineered center-back box pleat provides unrestricted shoulder and torso mobility during fast-paced service
• Adjustable Roll-Up Sleeves: Engineered roll-up sleeves with secure snap-button tabs
• Functional Sleeve Pocket: Dedicated compartment for culinary tweezers, tasting spoons, and pens
• Contemporary Women's Cut: Sculpted feminine silhouette offering tailored elegance without restricting kitchen agility
• Custom Logo Embroidery: Custom venue branding and chef name embroidery available ("Logo Nakış Opsiyonu")
• Tailor-Made Sizing: Available in standard XS–XXL or bespoke custom body measurements upon request

Production & Shipping:
• Minimum Order: 1 piece (Single & Brigade Orders Available)
• Production Time: Approx. 7 business days following design approval
• Worldwide Express Shipping (USA Orders: DDP delivery included — import duties and taxes covered)
• Designed by Klever Textile. Made in Türkiye.
• Beyond the Kitchen. Beyond the Uniform.`,
      specs: [
        "Premium High-Density Performance Gabardine (Stain & Heat Resistant)",
        "Ergonomic Contemporary Women's Utility Culinary Silhouette",
        "Distinctive Asymmetric Olive Khaki & Deep Black Geometric Color-Blocking",
        "Engineered Center-Back Action Box Pleat for Maximum Arm Mobility",
        "Roll-Up Sleeves with Heavy-Duty Snap-Button Fastening Tabs",
        "Dedicated Upper Sleeve Instrument Pocket (Tweezers & Pens)",
        "Chef Name & Restaurant Logo Embroidery Option Available",
        "Minimum Order: 1 Piece (Single & Brigade Orders Available)",
        "Available Sizes: XS, S, M, L, XL, XXL + Bespoke Custom Tailoring",
        "Worldwide Express Delivery with USA DDP Duties Included"
      ],
      customizable: true,
      seo: {
        _type: 'seo',
        metaTitle: 'OFF GRID Asymmetric Chef Jacket — Women | Luxury Culinary Uniform — Klever',
        metaDescription: 'Contemporary olive khaki and black asymmetric chef jacket for women in premium gabardine. Back action pleat, snap-button closure. Min. 1 pc.',
        metaKeywords: [
          'off grid chef jacket',
          'women chef jacket',
          'asymmetric chef jacket',
          'khaki chef jacket',
          'luxury culinary uniform',
          'custom embroidered chef jacket',
          'klever textile'
        ]
      }
    },
    {
      _id: 'product-53010108',
      _type: 'product',
      title: 'OFF GRID Asymmetric Chef Jacket — Men | Contemporary Utility Culinary Uniform',
      slug: {
        _type: 'slug',
        current: 'off-grid-asymmetric-chef-jacket-men-53010108',
      },
      shopierId: '53010108',
      shopierUrl: 'https://www.shopier.com/klevertextile/53010108',
      price: 16000,
      priceUsd: 320,
      currency: 'TRY',
      category: 'kitchen',
      badge: 'OFF GRID COLLECTION',
      minOrder: 1,
      inStock: true,
      stockQuantity: 100,
      imageUrl: menJacketAssets[0].url,
      images: makeSanityImages(menJacketAssets),
      description: `OFF GRID Asymmetric Chef Jacket — Men | Contemporary Luxury Chefwear (Single & Brigade Orders)

Break the rules of traditional chefwear.

The OFF GRID Asymmetric Chef Jacket by Klever Textile combines contemporary streetwear aesthetics with professional kitchen functionality, tailored with a bold, structured men's culinary cut. Crafted from high-density premium gabardine, the jacket features a bold olive and black color-block design, an asymmetric front closure, and a modern architectural silhouette.

Built for executive chefs, grill masters, and forward-thinking culinary teams demanding heavy-duty service resilience and cutting-edge aesthetics.

Key Features & Construction:
• Premium Gabardine Fabric: High-density, stain- and heat-resistant gabardine built for intense kitchen heat and extended shifts
• Asymmetric Design: Distinctive olive khaki and deep black geometric panels with contrasting black snap-button closures
• Back Action Pleat: Engineered center-back box pleat provides extra chest and shoulder mobility during demanding service
• Adjustable Roll-Up Sleeves: Engineered roll-up sleeves with secure snap-button tabs
• Functional Sleeve Pocket: Dedicated compartment for culinary tweezers, tasting spoons, and pens
• Contemporary Men's Cut: Structured masculine utility silhouette with room for full movement
• Custom Logo Embroidery: Custom venue branding and chef name embroidery available ("Logo Nakış Opsiyonu")
• Tailor-Made Sizing: Available in standard XS–XXL or bespoke custom body measurements upon request

Production & Shipping:
• Minimum Order: 1 piece (Single & Brigade Orders Available)
• Production Time: Approx. 7 business days following design approval
• Worldwide Express Shipping (USA Orders: DDP delivery included — import duties and taxes covered)
• Designed by Klever Textile. Made in Türkiye.
• Beyond the Kitchen. Beyond the Uniform.`,
      specs: [
        "Premium High-Density Performance Gabardine (Stain & Heat Resistant)",
        "Structured Contemporary Men's Utility Culinary Silhouette",
        "Distinctive Asymmetric Olive Khaki & Deep Black Geometric Color-Blocking",
        "Engineered Center-Back Action Box Pleat for Maximum Arm Mobility",
        "Roll-Up Sleeves with Heavy-Duty Snap-Button Fastening Tabs",
        "Dedicated Upper Sleeve Instrument Pocket (Tweezers & Pens)",
        "Chef Name & Restaurant Logo Embroidery Option Available",
        "Minimum Order: 1 Piece (Single & Brigade Orders Available)",
        "Available Sizes: XS, S, M, L, XL, XXL + Bespoke Custom Tailoring",
        "Worldwide Express Delivery with USA DDP Duties Included"
      ],
      customizable: true,
      seo: {
        _type: 'seo',
        metaTitle: 'OFF GRID Asymmetric Chef Jacket — Men | Luxury Culinary Uniform — Klever',
        metaDescription: 'Contemporary olive khaki and black asymmetric chef jacket for men in premium gabardine. Back action pleat, snap-button closure. Min. 1 pc.',
        metaKeywords: [
          'off grid chef jacket',
          'men chef jacket',
          'asymmetric chef jacket',
          'khaki chef jacket',
          'luxury culinary uniform',
          'custom embroidered chef jacket',
          'klever textile'
        ]
      }
    },
    {
      _id: 'product-53010109',
      _type: 'product',
      title: 'OFF GRID Wide-Leg Cargo Chef Pants — Women | Luxury Utility Culinary Trousers',
      slug: {
        _type: 'slug',
        current: 'off-grid-wide-leg-cargo-chef-pants-women-53010109',
      },
      shopierId: '53010109',
      shopierUrl: 'https://www.shopier.com/klevertextile/53010109',
      price: 14500,
      priceUsd: 290,
      currency: 'TRY',
      category: 'kitchen',
      badge: 'OFF GRID COLLECTION',
      minOrder: 1,
      inStock: true,
      stockQuantity: 100,
      imageUrl: womenPantsAssets[0].url,
      images: makeSanityImages(womenPantsAssets),
      variations: [
        {
          _key: 'var_women',
          id: 'women',
          name: "Women's Fit",
          nameTr: 'Kadın Kalıp',
          imageUrl: womenPantsAssets[0].url,
        },
        {
          _key: 'var_men',
          id: 'men',
          name: "Men's Fit",
          nameTr: 'Erkek Kalıp',
          imageUrl: menPantsAssets[0].url,
        }
      ],
      description: `OFF GRID Wide-Leg Cargo Chef Pants — Women | Luxury Utility Culinary Trousers (Single & Brigade Orders)

Professional functionality meets contemporary streetwear.

Designed as part of the OFF GRID Collection, these wide-leg cargo chef pants redefine traditional kitchen uniforms through bold proportions, practical detailing, and a relaxed silhouette tailored for women. Made from premium-quality deep black gabardine with contrasting olive cargo accents, the pants combine durability, comfort, and a distinctive oversized aesthetic.

Engineered to coordinate seamlessly with the OFF GRID Asymmetric Chef Jacket for the complete avant-garde culinary brigade uniform.

Key Features & Construction:
• Premium Gabardine Fabric: High-density, tear-resistant performance fabric engineered for heavy-duty kitchen environments
• Oversized Wide-Leg Fit: Relaxed full-length silhouette tailored for women, offering complete ease and effortless fluidity of motion
• Functional Cargo Pockets: Spacious side cargo pockets with contrasting olive flap details and secure snap-button closures
• Dual Side Hand Pockets: Deep slash pockets for daily service essentials
• Coordinating Olive & Black Palette: Perfectly matches the OFF GRID Asymmetric Chef Jacket
• Tailor-Made Sizing: Send us your waist, hip, inseam, and length measurements for bespoke custom tailoring
• Custom Logo Embroidery: Venue logo or monogram embroidery available upon request

Production & Shipping:
• Minimum Order: 1 piece (Single & Brigade Orders Available)
• Available Sizes: XS, S, M, L, XL, XXL + Bespoke Custom Sizing
• Worldwide Express Delivery (USA DDP Shipping: import duties and taxes included)
• Designed by Klever Textile. Made in Türkiye.
• Beyond the Kitchen. Beyond the Uniform.`,
      specs: [
        "Premium High-Density Performance Black Gabardine",
        "Oversized Wide-Leg Relaxed Silhouette (Tailored Women's Cut)",
        "Spacious Dual Side Cargo Pockets with Contrast Olive Flaps & Snap Closures",
        "Deep Front Slash Hand Pockets & Reinforced Stress Points",
        "Designed to Coordinate Perfectly with the OFF GRID Asymmetric Chef Jacket",
        "Industrial Commercial Laundry Tested for Color Fastness & Wear Durability",
        "Chef Monogram & Restaurant Logo Embroidery Option Available",
        "Minimum Order: 1 Piece (Single & Brigade Orders Available)",
        "Available Sizes: XS, S, M, L, XL, XXL + Bespoke Tailor-Made Measurements",
        "Worldwide Express Shipping with USA DDP Duties Included"
      ],
      customizable: true,
      seo: {
        _type: 'seo',
        metaTitle: 'OFF GRID Wide-Leg Cargo Chef Pants — Women | Luxury Culinary Trousers — Klever',
        metaDescription: 'Contemporary black and olive wide-leg cargo chef pants for women in premium gabardine. Oversized fit, spacious cargo pockets. Min. 1 pc.',
        metaKeywords: [
          'off grid chef pants',
          'women chef cargo pants',
          'wide leg chef trousers',
          'oversized culinary pants',
          'luxury kitchen trousers',
          'custom chef uniform',
          'klever textile'
        ]
      }
    },
    {
      _id: 'product-53010110',
      _type: 'product',
      title: 'OFF GRID Wide-Leg Cargo Chef Pants — Men | Luxury Utility Culinary Trousers',
      slug: {
        _type: 'slug',
        current: 'off-grid-wide-leg-cargo-chef-pants-men-53010110',
      },
      shopierId: '53010110',
      shopierUrl: 'https://www.shopier.com/klevertextile/53010110',
      price: 14500,
      priceUsd: 290,
      currency: 'TRY',
      category: 'kitchen',
      badge: 'OFF GRID COLLECTION',
      minOrder: 1,
      inStock: true,
      stockQuantity: 100,
      imageUrl: menPantsAssets[0].url,
      images: makeSanityImages(menPantsAssets),
      variations: [
        {
          _key: 'var_women',
          id: 'women',
          name: "Women's Fit",
          nameTr: 'Kadın Kalıp',
          imageUrl: womenPantsAssets[0].url,
        },
        {
          _key: 'var_men',
          id: 'men',
          name: "Men's Fit",
          nameTr: 'Erkek Kalıp',
          imageUrl: menPantsAssets[0].url,
        }
      ],
      description: `OFF GRID Wide-Leg Cargo Chef Pants — Men | Luxury Utility Culinary Trousers (Single & Brigade Orders)

Professional functionality meets contemporary streetwear.

Designed as part of the OFF GRID Collection, these wide-leg cargo chef pants redefine traditional kitchen uniforms through bold proportions, practical detailing, and a relaxed silhouette tailored for men. Made from premium-quality deep black gabardine with contrasting olive cargo accents, the pants combine durability, comfort, and a distinctive oversized aesthetic.

Engineered to coordinate seamlessly with the OFF GRID Asymmetric Chef Jacket for the complete avant-garde culinary brigade uniform.

Key Features & Construction:
• Premium Gabardine Fabric: High-density, tear-resistant performance fabric engineered for heavy-duty kitchen environments
• Oversized Wide-Leg Fit: Relaxed full-length silhouette tailored for men, offering complete ease and effortless fluidity of motion
• Functional Cargo Pockets: Spacious side cargo pockets with contrasting olive flap details and secure snap-button closures
• Dual Side Hand Pockets: Deep slash pockets for daily service essentials
• Coordinating Olive & Black Palette: Perfectly matches the OFF GRID Asymmetric Chef Jacket
• Tailor-Made Sizing: Send us your waist, hip, inseam, and length measurements for bespoke custom tailoring
• Custom Logo Embroidery: Venue logo or monogram embroidery available upon request

Production & Shipping:
• Minimum Order: 1 piece (Single & Brigade Orders Available)
• Available Sizes: XS, S, M, L, XL, XXL + Bespoke Custom Sizing
• Worldwide Express Delivery (USA DDP Shipping: import duties and taxes included)
• Designed by Klever Textile. Made in Türkiye.
• Beyond the Kitchen. Beyond the Uniform.`,
      specs: [
        "Premium High-Density Performance Black Gabardine",
        "Oversized Wide-Leg Relaxed Silhouette (Tailored Men's Cut)",
        "Spacious Dual Side Cargo Pockets with Contrast Olive Flaps & Snap Closures",
        "Deep Front Slash Hand Pockets & Reinforced Stress Points",
        "Designed to Coordinate Perfectly with the OFF GRID Asymmetric Chef Jacket",
        "Industrial Commercial Laundry Tested for Color Fastness & Wear Durability",
        "Chef Monogram & Restaurant Logo Embroidery Option Available",
        "Minimum Order: 1 Piece (Single & Brigade Orders Available)",
        "Available Sizes: XS, S, M, L, XL, XXL + Bespoke Tailor-Made Measurements",
        "Worldwide Express Shipping with USA DDP Duties Included"
      ],
      customizable: true,
      seo: {
        _type: 'seo',
        metaTitle: 'OFF GRID Wide-Leg Cargo Chef Pants — Men | Luxury Culinary Trousers — Klever',
        metaDescription: 'Contemporary black and olive wide-leg cargo chef pants for men in premium gabardine. Oversized fit, spacious cargo pockets. Min. 1 pc.',
        metaKeywords: [
          'off grid chef pants',
          'men chef cargo pants',
          'wide leg chef trousers',
          'oversized culinary pants',
          'luxury kitchen trousers',
          'custom chef uniform',
          'klever textile'
        ]
      }
    }
  ];

  const mutations = products.map((p) => ({
    createOrReplace: p,
  }));

  console.log(`\n📡 Submitting ${mutations.length} product mutations to Sanity...`);
  const res = await fetch(sanityMutateUrl, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${SANITY_API_TOKEN}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ mutations }),
  });

  if (!res.ok) {
    const errText = await res.text();
    console.error('❌ Failed to mutate Sanity:', errText);
    process.exit(1);
  }

  const result = await res.json();
  console.log('✅ Successfully created/replaced 4 OFF GRID products on Sanity CMS:', result);

  // Save summary to scratch
  const summary = products.map((p) => ({
    id: p._id,
    title: p.title,
    slug: p.slug.current,
    price: p.price,
    priceUsd: p.priceUsd,
    imageUrl: p.imageUrl,
    images: p.images.map((img) => img.asset._ref),
  }));

  fs.writeFileSync(
    path.resolve(process.cwd(), 'scratch/created_off_grid_products_sanity.json'),
    JSON.stringify(summary, null, 2)
  );
  console.log('🎉 Done! Summary saved to scratch/created_off_grid_products_sanity.json');
}

main().catch((err) => {
  console.error('Fatal:', err);
  process.exit(1);
});
