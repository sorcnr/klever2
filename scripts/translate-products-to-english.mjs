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
  console.error('Hata: SHOPIER_PAT veya SANITY_API_TOKEN bulunamadı!');
  process.exit(1);
}

// Read existing product summary to reuse already uploaded Sanity images
const summaryPath = path.resolve(process.cwd(), 'scratch/created_products_summary.json');
const prevSummary = JSON.parse(fs.readFileSync(summaryPath, 'utf8'));

// Fetch existing Sanity documents to retrieve the exact Sanity asset references
async function getExistingSanityDocs() {
  const url = `https://${SANITY_PROJECT_ID}.api.sanity.io/v2023-05-03/data/query/${SANITY_DATASET}?query=${encodeURIComponent('*[_type == "product"] { _id, shopierId, images }')}`;
  const res = await fetch(url, {
    headers: { 'Authorization': `Bearer ${SANITY_API_TOKEN}` }
  });
  const data = await res.json();
  return data.result || [];
}

const englishProductsDef = [
  {
    idKey: 'kitchen-savoy',
    oldShopierId: '51079994',
    title: 'Savoy Chef Bib Apron | Custom Logo Hospitality Chef Apron',
    slug: 'savoy-chef-bib-apron-hospitality-chef-apron',
    category: 'kitchen',
    badge: 'Chef Series',
    price: 3700,
    currency: 'TRY',
    minOrder: 10,
    stockQuantity: 100,
    description: `Savoy Chef Bib Apron – Professional Chef & Open Kitchen Apron (Min. 10 Pieces)

Designed for professional chefs, open kitchens, hotel restaurants, and premium gastronomy concepts, the Savoy Chef Bib Apron combines a distinctive vertical stripe pattern with the heavy-duty performance required for intensive culinary service.

Its full-length bib construction ensures optimal garment protection, while the adjustable neck strap with metal adjuster and generous waist ties provide an ergonomic, tailored fit throughout demanding shifts.

Product Details:
• Fabric: 65% Polyester, 35% Viscose (220 gsm Premium Textured Gabardine)
• Design: Classic black & ivory vertical stripe pattern
• Protection: Full bib coverage for professional kitchen environments
• Adjustable Neck Strap: Metal buckle adjuster, extends up to 70 cm / 27.5 in
• Utility Pockets: Designed for chef tools, tweezers, pens, order notes, and service essentials
• Fabric Performance: Liquid- and stain-repellent finish, wrinkle-resistant and breathable
• Laundering: Engineered to withstand repeated industrial laundering with color retention
• Fit: Unisex professional culinary fit

Measurements:
• Total Length: 85 cm / 33.5 in | Width: 70 cm / 27.5 in
• Bib Panel: 28 cm H × 26 cm W / 11.0 × 10.2 in
• Front Utility Pocket: 28 × 20 cm / 11.0 × 7.9 in
• Waist Ties: 90 cm / 35.4 in on each side

Custom Logo Embroidery & Branding:
Elevate your culinary brand with custom embroidery or precision print. We accept vector artworks (AI, PDF, SVG) or high-resolution PNG files. Logo placement and size are verified before production.

Production & Shipping:
• Minimum Order: 10 pieces
• Production Lead Time: Approx. 7 business days following artwork confirmation
• Worldwide Express Delivery (USA DDP Shipping: customs clearance and import duties included)`,
    specs: [
      '65% Polyester, 35% Viscose (220 gsm Premium Textured Gabardine)',
      'Black & Ivory Vertical Stripe Signature Culinary Design',
      'Full-Length Bib Coverage (85 × 70 cm / 33.5 × 27.5 in)',
      'Adjustable Neck Strap with Metal Hardware (Up to 70 cm / 27.5 in)',
      'Spacious Front Utility Pocket for Kitchen Tools (28 × 20 cm)',
      'Extra-Long Waist Ties (90 cm / 35.4 in each side)',
      'Liquid & Stain-Resistant Coating, Industrial Laundry Safe',
      'Minimum Order: 10 Pieces (Custom Logo Embroidery Available)',
      'Worldwide Shipping with USA DDP Delivery Included'
    ],
    seo: {
      metaTitle: 'Savoy Chef Bib Apron | Custom Logo Chef Hospitality Apron — Klever',
      metaDescription: 'Professional Savoy Chef Bib Apron in black & ivory gabardine. Designed for fine dining chefs & open kitchens with custom logo embroidery. Min. 10 pcs.',
      metaKeywords: [
        'chef bib apron',
        'custom hospitality apron',
        'luxury chef uniform',
        'striped chef apron',
        'restaurant kitchen apron',
        'embroidered chef apron',
        'klever textile'
      ]
    }
  },
  {
    idKey: 'service-rouge-bistro',
    oldShopierId: '51080012',
    title: 'Rouge Bistro Apron | Custom Logo Hospitality & Barista Apron',
    slug: 'rouge-bistro-apron-hospitality-barista-apron',
    category: 'corporate',
    badge: 'Bistro Collection',
    price: 3700,
    currency: 'TRY',
    minOrder: 10,
    stockQuantity: 100,
    description: `Rouge Bistro Apron – Professional Hospitality Apron (Min. 10 Pieces)

Designed for cafés, bistros, bakeries, restaurants, and boutique hospitality concepts, the Rouge Bistro Apron combines a strong visual identity with reliable everyday performance.

Its deep rouge tone is balanced with contrasting ivory straps and visible topstitching, creating a refined, artisanal appearance suitable for both front-of-house service and café teams. The adjustable neck strap, long waist ties, and reinforced utility pockets ensure comfort and practical functionality throughout long shifts.

Product Details:
• Design: Deep rouge red body with contrasting ivory straps and ties
• Style Options: Available in full bib apron and classic waist apron silhouettes
• Hardware: Adjustable neck strap with metal buckle and reinforced stress points
• Storage: 1 chest pocket (12 × 14 cm) + 2 generous front utility pockets (22 × 24 cm)
• Suitable For: Waiters, baristas, bartenders, bakery and front-of-house service brigades
• Minimum Order: 10 pieces

Measurements (Bib Apron):
• Total Length: 80 cm / 31.5 in | Width: 70 cm / 27.6 in
• Bib Dimensions: 28 cm H × 24 cm W / 11 × 9.4 in
• Chest Pocket: 12 × 14 cm | Front Pockets: 22 × 24 cm
• Adjustable Neck Strap: Up to 70 cm / 27.6 in | Waist Ties: 85 cm / 33.5 in each side

Measurements (Waist Apron):
• Dimensions: 60 cm L × 70 cm W / 23.6 × 27.6 in | Front Pocket: 22 × 24 cm | Ties: 85 cm

Custom Logo Embroidery & Branding:
Personalize with your hotel, café, or restaurant logo in custom embroidery or screen print. Custom colors and dimensions are available upon request.

Production & Shipping:
• Minimum Order: 10 pieces
• Production Lead Time: Approx. 7 business days following logo approval
• Worldwide Express Shipping (DDP available for effortless customs clearance)`,
    specs: [
      'Premium Textured Fabric with Deep Rouge & Ivory Contrast Detailing',
      'Full-Length Bib (80 × 70 cm) & Classic Waist (60 × 70 cm) Options',
      'Adjustable Neck Strap with Metal Buckle (Up to 70 cm)',
      '1 Chest Pocket (12 × 14 cm) + 2 Large Front Pockets (22 × 24 cm)',
      'Reinforced Waist Ties (85 cm / 33.5 in on each side)',
      'Tailored for Baristas, Waiters, Bakeries, and Café Teams',
      'Stain-Resistant Treatment with High Industrial Wash Durability',
      'Minimum Order: 10 Pieces (Custom Logo Embroidery Available)',
      'Fast Global Express Delivery with DDP Shipping Option'
    ],
    seo: {
      metaTitle: 'Rouge Bistro Apron | Custom Logo Barista & Service Apron — Klever',
      metaDescription: 'Handcrafted Rouge Bistro Apron with contrast ivory straps for cafes, bakeries, and restaurants. Custom logo embroidery available. Min. 10 pcs.',
      metaKeywords: [
        'bistro apron',
        'barista apron',
        'custom hospitality apron',
        'red bib apron',
        'cafe server apron',
        'embroidered hospitality uniform',
        'klever textile'
      ]
    }
  },
  {
    idKey: 'service-savoy',
    oldShopierId: '51080041',
    title: 'Savoy Service Apron | Striped Luxury Restaurant & Hotel Apron',
    slug: 'savoy-service-apron-striped-hotel-hospitality-apron',
    category: 'corporate',
    badge: 'Savoy Collection',
    price: 3700,
    currency: 'TRY',
    minOrder: 10,
    stockQuantity: 100,
    description: `Savoy Service Apron – Luxury Restaurant, Hotel & Cocktail Bar Apron (Min. 10 Pieces)

Designed for upscale restaurants, boutique hotels, cocktail bars, and premium hospitality venues, the Savoy Service Apron pairs an iconic black-and-ivory vertical stripe motif with a structured, professional silhouette.

Engineered to maintain its crisp, tailored drape throughout long service shifts, this apron combines refined aesthetics with functional utility for modern service professionals.

Product Details:
• Fabric: 65% Polyester, 35% Viscose (220 gsm Premium Textured Gabardine)
• Pattern: Iconic black & ivory vertical stripe pattern
• Silhouettes: Available in full bib apron and tailored waist-tie apron models
• Storage: Functional front utility pockets sized for order pads, smartphones, and POS devices
• Performance: Breathable weave, wrinkle-resistant drape, and stain-repellent finish
• Durability: Formulated for repeated industrial hospitality laundering with color retention
• Fit: Contemporary unisex service fit

Measurements (Bib Apron):
• Total Length: 85 cm / 33.5 in | Width: 70 cm / 27.5 in
• Bib Size: 28 cm H × 26 cm W | Utility Pocket: 28 × 20 cm / 11.0 × 7.9 in
• Adjustable Neck Strap: Metal buckle, up to 70 cm | Waist Ties: 90 cm / 35.4 in each side

Measurements (Waist Apron):
• Length: 58 cm / 22.8 in | Width: 70 cm / 27.5 in
• Dual Pockets: 20 × 18 cm each | Waistband Height: 6 cm | Ties: 90 cm each side

Custom Logo Embroidery & Branding:
Custom logo embroidery or debossed patch branding is available for hospitality brigades and corporate orders. Minimum order is 10 pieces.

Production & Shipping:
• Minimum Order: 10 pieces
• Production Lead Time: Approx. 7 business days following artwork confirmation
• International DDP Delivery Available`,
    specs: [
      '65% Polyester, 35% Viscose (220 gsm Premium Gabardine)',
      'Signature Black & Ivory Vertical Stripe Hospitality Aesthetic',
      'Full Bib (85 × 70 cm) and Waist-Tie (58 × 70 cm) Silhouettes',
      'Ergonomic Utility Pockets Sized for POS Terminals & Notepads',
      'Adjustable Neck Strap with Metal Buckle Adjuster (Up to 70 cm)',
      'Extra-Long 90 cm / 35.4 in Reinforced Waist Ties',
      'Wrinkle-Resistant, Breathable & Stain-Repellent Coating',
      'Minimum Order: 10 Pieces (Custom Brand Embroidery Available)',
      'Worldwide Express DDP Shipping'
    ],
    seo: {
      metaTitle: 'Savoy Service Apron | Striped Luxury Hotel & Server Apron — Klever',
      metaDescription: 'Iconic black & ivory striped Savoy Service Apron for boutique hotels, fine dining, and cocktail lounges. Custom logo embroidery available. Min. 10 pcs.',
      metaKeywords: [
        'striped service apron',
        'luxury hotel apron',
        'fine dining waiter apron',
        'hospitality apron',
        'custom restaurant uniform',
        'klever textile'
      ]
    }
  },
  {
    idKey: 'service-sumi-collection',
    oldShopierId: '51080083',
    title: 'Sumi Collection Apron | Japanese Minimalist Luxury Hospitality Apron',
    slug: 'sumi-collection-apron-japanese-minimalist-hospitality-apron',
    category: 'corporate',
    badge: 'Signature Collection',
    price: 3700,
    currency: 'TRY',
    minOrder: 10,
    stockQuantity: 100,
    description: `Sumi Collection Apron – Japanese Minimalist Gastronomy & Hotel Apron (Min. 10 Pieces)

Inspired by contemporary Japanese aesthetic principles, the Sumi Collection Apron embodies minimal form, refined two-tone contrast, and flawless tailoring. Designed for Michelin-starred establishments, luxury boutique hotels, and modern gastronomy destinations.

Crafted from heavy-draping, smooth-textured gabardine, it provides service staff with an impeccable silhouette while the liquid- and stain-repellent finish effortlessly resists the demands of intense hospitality service.

Product Details:
• Fabric: 65% Polyester, 35% Viscose (220 gsm Premium Textured Gabardine Weave)
• Design Concept: Japanese-inspired dual-tone minimal contrast
• Style Options: Available in full bib apron and sleek waist-tie apron
• Ergonomic Storage: 28 × 20 cm utility pocket optimized for POS devices, tablets, and guest checks
• Fabric Innovation: Liquid- and stain-repellent finish, high tear strength, color-fast
• Hardware & Details: Structured waistband and 90 cm extra-long waist ties
• Fit: Clean, modern unisex hospitality silhouette

Measurements (Bib Apron):
• Total Length: 85 cm / 33.5 in | Width: 70 cm / 27.5 in
• Bib Dimensions: 28 cm H × 26 cm W | Pocket Size: 28 × 20 cm / 11 × 7.9 in
• Adjustable Neck Strap: Up to 70 cm / 27.5 in | Waist Ties: 90 cm / 35.4 in each side

Measurements (Waist Apron):
• Total Length: 68 cm / 26.8 in | Width: 70 cm / 27.5 in
• Front Pocket: 28 × 20 cm | Structured Waistband | Waist Ties: 90 cm on each side

Custom Sizing & Logo Embroidery:
Custom measurements can be accommodated during ordering. Your establishment's logo can be embroidered or precision-printed onto the front chest panel. Minimum order is 10 pieces.

Production & Shipping:
• Minimum Order: 10 pieces
• Production Lead Time: Approx. 7 business days following artwork confirmation
• Worldwide DDP Shipping Available`,
    specs: [
      '65% Polyester, 35% Viscose (220 gsm Premium Gabardine Weave)',
      'Japanese-Inspired Dual-Tone Minimalist Aesthetic',
      'Full Bib (85 × 70 cm) and Waist-Tie (68 × 70 cm) Variations',
      'Ergonomic 28 × 20 cm Utility Pocket for Order Pads & POS Devices',
      'Adjustable Neck Strap with Metal Adjuster (Up to 70 cm)',
      'Structured Waistband with 90 cm / 35.4 in Extra-Long Ties',
      'Liquid- & Stain-Repellent Coating, Industrial Wash Resistant',
      'Minimum Order: 10 Pieces (Custom Logo Embroidery Available)',
      'Worldwide Express Shipping with DDP Options'
    ],
    seo: {
      metaTitle: 'Sumi Collection Apron | Japanese Minimalist Service Apron — Klever',
      metaDescription: 'Japanese minimalist Sumi Collection Apron in two-tone textured gabardine for luxury restaurants and hotels. Custom logo embroidery. Min. 10 pcs.',
      metaKeywords: [
        'japanese minimalist apron',
        'sumi apron',
        'luxury hospitality apron',
        'fine dining server apron',
        'boutique hotel uniform',
        'custom logo apron',
        'klever textile'
      ]
    }
  }
];

async function main() {
  console.log('🌐 Translating all 4 products to English on Shopier and Sanity...\n');

  const existingDocs = await getExistingSanityDocs();
  console.log(`Found ${existingDocs.length} existing documents in Sanity.`);

  const updatedSummary = [];

  for (const p of englishProductsDef) {
    console.log(`\n==================================================`);
    console.log(`📦 Updating product to English: [${p.idKey}] -> "${p.title}"`);

    // Match previous product summary to reuse already uploaded Sanity image assets
    const prevProduct = prevSummary.find(item => item.idKey === p.idKey);
    const prevSanityDoc = existingDocs.find(doc => doc.shopierId === p.oldShopierId || doc._id === `product-${p.oldShopierId}`);

    if (!prevProduct || !prevProduct.imagesUrls) {
      throw new Error(`Previous images not found for ${p.idKey}`);
    }

    // 1. Delete previous Shopier product
    if (p.oldShopierId) {
      console.log(`  🗑️ Deleting previous Shopier product: ${p.oldShopierId}...`);
      try {
        const delRes = await fetch(`https://api.shopier.com/v1/products/${p.oldShopierId}`, {
          method: 'DELETE',
          headers: {
            'Authorization': `Bearer ${SHOPIER_PAT}`,
            'Accept': 'application/json',
          },
        });
        console.log(`  Delete status: ${delRes.status}`);
      } catch (err) {
        console.warn(`  Warning deleting old Shopier product:`, err.message);
      }
    }

    // 2. Prepare media for Shopier (max 5 images from existing Sanity CDN URLs)
    const shopierMedia = prevProduct.imagesUrls.slice(0, 5).map((url, index) => ({
      type: 'image',
      url,
      placement: index + 1,
    }));

    // 3. Create fresh English product on Shopier API
    console.log(`  🛍️ Creating fresh English product on Shopier API...`);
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
      customNote: 'Please specify your custom logo embroidery details and sizing preferences.',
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
      throw new Error(`Shopier API Product Creation Error [${shopierRes.status}]: ${errText}`);
    }

    const shopierData = await shopierRes.json();
    console.log(`  ✅ Successfully created on Shopier! New ID: ${shopierData.id} | URL: ${shopierData.url}`);

    const primaryImageUrl = shopierData.media?.[0]?.url || prevProduct.imagesUrls[0];

    // 4. Delete old Sanity doc if ID changed
    const newSanityId = `product-${shopierData.id}`;
    const oldSanityId = `product-${p.oldShopierId}`;

    const sanityMutations = [];
    if (oldSanityId !== newSanityId) {
      sanityMutations.push({ delete: { id: oldSanityId } });
    }

    const sanityDoc = {
      _id: newSanityId,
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
      images: prevSanityDoc?.images || [],
      description: p.description,
      specs: p.specs,
      customizable: true,
      seo: {
        metaTitle: p.seo.metaTitle,
        metaDescription: p.seo.metaDescription,
        metaKeywords: p.seo.metaKeywords,
      },
    };

    sanityMutations.push({ createOrReplace: sanityDoc });

    // 5. Update Sanity
    console.log(`  ✨ Saving English product to Sanity CMS (${newSanityId})...`);
    const sanityMutateUrl = `https://${SANITY_PROJECT_ID}.api.sanity.io/v2023-05-03/data/mutate/${SANITY_DATASET}`;
    const sanityRes = await fetch(sanityMutateUrl, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${SANITY_API_TOKEN}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ mutations: sanityMutations }),
    });

    if (!sanityRes.ok) {
      const sErr = await sanityRes.text();
      throw new Error(`Sanity Mutation Error [${sanityRes.status}]: ${sErr}`);
    }

    console.log(`  ✅ Successfully updated in Sanity CMS!`);

    updatedSummary.push({
      ...p,
      shopierId: String(shopierData.id),
      shopierUrl: shopierData.url,
      imageUrl: primaryImageUrl,
      sanityId: newSanityId,
      slug: sanityDoc.slug.current,
      imagesUrls: prevProduct.imagesUrls,
    });
  }

  // Save new summary
  fs.writeFileSync(
    path.resolve(process.cwd(), 'scratch/created_products_summary.json'),
    JSON.stringify(updatedSummary, null, 2),
    'utf8'
  );

  console.log('\n🎉 ALL 4 PRODUCTS SUCCESSFULLY UPDATED TO ENGLISH!');
}

main().catch(err => {
  console.error('\n❌ Translation Execution Error:', err);
  process.exit(1);
});
