import fs from 'fs';
import path from 'path';

// 1. Read environment variables from .env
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
  console.error('Error: SHOPIER_PAT or SANITY_API_TOKEN not found in .env!');
  process.exit(1);
}

const BASE_DIR = path.resolve(process.cwd(), 'scratch/new products/drive-download-20260921T161817Z-1-001');

// Helper to upload image binary to Sanity Asset API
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
  };
}

// 8 NEW PRODUCTS DEFINITION (Standalone products, flat white background image as #1)
const newProductsDef = [
  // 1. Savoy Service Bib Apron
  {
    key: 'service-savoy-bib',
    folder: 'SERVICE SAVOY/boyundan',
    title: 'Savoy Striped Service Bib Apron | Luxury Hospitality Bib Apron',
    slug: 'savoy-striped-service-bib-apron',
    category: 'corporate',
    badge: 'Savoy Collection',
    price: 3700,
    currency: 'TRY',
    minOrder: 10,
    stockQuantity: 100,
    // The flat, text-free, white-background image is primary (#1)
    orderedImages: [
      'd9df0af7-db06-4545-be98-dea9efe6aab0.png', // Flat white background
      'ChatGPT Image Sep 21, 2026, 06_15_02 PM.png', // Technical diagram
      '2872daa1-6379-4418-a7b0-e0df3f222c74.png', // Lifestyle model
    ],
    description: `Savoy Striped Service Bib Apron – Technical Specifications & Details (Min. 10 Pieces)

Designed for upscale restaurants, boutique hotels, cocktail lounges, and premium hospitality venues, the Savoy Striped Service Bib Apron combines an iconic black-and-ivory vertical stripe motif with a structured, professional silhouette.

Its full bib construction delivers maximum garment protection, while the adjustable neck strap with metal hardware and extra-long waist ties ensure an ergonomic, custom fit throughout long service shifts.

Product Details:
• Fabric Composition: 65% Polyester, 35% Viscose (220 gsm Premium Gabardine)
• Pattern: Iconic black & ivory vertical stripe pattern
• Construction: Full bib coverage with tailored drape
• Adjustable Neck Strap: Metal buckle adjuster, extends up to 70 cm / 27.5 in
• Utility Pocket: Functional front utility pocket (28 × 20 cm) sized for POS devices, tablets, and order pads
• Waist Ties: 90 cm / 35.4 in on each side for front or back tying
• Fabric Performance: Liquid- and stain-repellent finish, wrinkle-resistant and breathable
• Laundering: Formulated for repeated industrial hospitality laundering with high color retention
• Fit: Contemporary unisex service fit

Measurements:
• Total Length: 85 cm / 33.5 in | Total Width: 70 cm / 27.5 in
• Bib Panel: 28 cm H × 26 cm W / 11.0 × 10.2 in
• Utility Pocket: 28 × 20 cm / 11.0 × 7.9 in
• Adjustable Neck Strap: Up to 70 cm / 27.5 in
• Waist Ties: 90 cm / 35.4 in on each side

Custom Size Option:
Need a custom size? You can specify your preferred measurements during checkout. The Savoy Bib Apron can be produced according to your requested dimensions.

Custom Logo Embroidery & Branding:
Elevate your service brigade with custom embroidery or precision print. We accept vector artworks (AI, PDF, SVG) or high-resolution PNG files. Logo placement and sizing are confirmed before production.

Production & Shipping:
• Minimum Order: 10 pieces
• Production Lead Time: Approx. 7 business days following logo approval
• Shipping: Approx. 3–7 business days worldwide | USA orders include DDP shipping`,
    specs: [
      '65% Polyester, 35% Viscose (220 gsm Premium Textured Gabardine)',
      'Iconic Black & Ivory Vertical Stripe Pattern',
      'Full Bib Coverage Silhouette (85 × 70 cm / 33.5 × 27.5 in)',
      'Adjustable Neck Strap with Metal Adjuster (Up to 70 cm / 27.5 in)',
      'Functional Front Utility Pocket (28 × 20 cm / 11.0 × 7.9 in)',
      'Extra-Long 90 cm / 35.4 in Reinforced Waist Ties',
      'Liquid- & Stain-Resistant Coating, Industrial Laundering Safe',
      'Minimum Order: 10 Pieces (Custom Logo Embroidery Available)',
      'Worldwide Express Shipping with USA DDP Delivery Included'
    ],
    seo: {
      metaTitle: 'Savoy Striped Service Bib Apron | Luxury Hospitality Uniform — Klever',
      metaDescription: 'Luxury black & ivory striped Savoy Service Bib Apron for fine dining, hotels, and cocktail bars. Premium gabardine with custom logo embroidery. Min. 10 pcs.',
      metaKeywords: [
        'striped service apron',
        'hospitality bib apron',
        'luxury waiter apron',
        'hotel service uniform',
        'custom embroidered apron',
        'restaurant front of house apron',
        'klever textile'
      ]
    }
  },

  // 2. Savoy Service Waist Apron
  {
    key: 'service-savoy-waist',
    folder: 'SERVICE SAVOY/belden',
    title: 'Savoy Striped Service Waist Apron | Luxury Hospitality Waist Apron',
    slug: 'savoy-striped-service-waist-apron',
    category: 'corporate',
    badge: 'Savoy Collection',
    price: 3700,
    currency: 'TRY',
    minOrder: 10,
    stockQuantity: 100,
    orderedImages: [
      '314ad6a8-c13f-4a19-adbf-26caf0456571.png', // Flat white background
      'ChatGPT Image Sep 21, 2026, 06_04_49 PM.png', // Technical diagram
      'ChatGPT Image Sep 19, 2026, 10_03_11 PM (1).png', // Model 1
      'ChatGPT Image Sep 19, 2026, 10_03_11 PM (2).png', // Model 2
    ],
    description: `Savoy Striped Service Waist Apron – Technical Specifications & Details (Min. 10 Pieces)

Designed for restaurants, cafés, boutique hotels, and premium hospitality venues, the Savoy Waist-Tie Apron combines a bold vertical stripe identity with a clean, modern waist silhouette.

Its structured form maintains a crisp, polished appearance throughout demanding shifts, while dual ergonomic patch pockets provide quick access to essential service tools.

Product Details:
• Fabric Composition: 65% Polyester, 35% Viscose (220 gsm Premium Gabardine)
• Design: Black and ivory vertical stripe pattern
• Waistband: Structured 6 cm / 2.4 in black waistband
• Pockets: Two functional front patch pockets (20 × 18 cm each)
• Waist Ties: 90 cm / 35.4 in on each side for versatile front or wrap-around tying
• Fabric Performance: Liquid- and stain-repellent finish, breathable and wrinkle-resistant
• Laundering: Developed for professional hospitality use with high wash durability
• Fit: Modern unisex service fit

Measurements:
• Overall Length: 58 cm / 22.8 in | Overall Width: 70 cm / 27.5 in
• Dual Pocket Size: 20 × 18 cm / 7.9 × 7.1 in each
• Waistband Height: 6 cm / 2.4 in
• Waist Ties: 90 cm / 35.4 in on each side

Custom Size Option:
Need a custom size? You can specify your preferred measurements during checkout. The Savoy Waist Apron can be produced according to your requested dimensions.

Custom Logo Embroidery & Branding:
Custom logo embroidery or branding can be added for hospitality teams and corporate orders. Please provide your logo in AI, PDF, SVG or high-resolution PNG format.

Production & Shipping:
• Minimum Order: 10 pieces
• Production Lead Time: Approx. 7 business days following logo approval
• Global Express Shipping | DDP customs clearance available`,
    specs: [
      '65% Polyester, 35% Viscose (220 gsm Premium Textured Gabardine)',
      'Black & Ivory Vertical Stripe Pattern with Structured Black Waistband',
      'Modern Waist Silhouette (58 × 70 cm / 22.8 × 27.5 in)',
      'Dual Ergonomic Front Patch Pockets (20 × 18 cm each)',
      'Extra-Long 90 cm / 35.4 in Reinforced Waist Ties',
      'Stain-Resistant & Breathable Fabric Construction',
      'Engineered for Repeated Industrial Laundering',
      'Minimum Order: 10 Pieces (Custom Logo Embroidery Available)',
      'Fast Worldwide Express Delivery'
    ],
    seo: {
      metaTitle: 'Savoy Striped Service Waist Apron | Luxury Server Apron — Klever',
      metaDescription: 'Striped Savoy Waist Apron in black & ivory gabardine. Features dual front pockets and 90cm ties for restaurant and cafe teams. Min. 10 pcs.',
      metaKeywords: [
        'striped waist apron',
        'bistro waist apron',
        'luxury server apron',
        'cafe half apron',
        'custom embroidered waist apron',
        'restaurant hospitality uniform',
        'klever textile'
      ]
    }
  },

  // 3. Sumi Minimalist Service Bib Apron
  {
    key: 'service-sumi-bib',
    folder: 'SERVICE SUMI COLLECTION',
    title: 'Sumi Minimalist Service Bib Apron | Japanese Luxury Hospitality Apron',
    slug: 'sumi-minimalist-service-bib-apron',
    category: 'corporate',
    badge: 'Signature Collection',
    price: 3700,
    currency: 'TRY',
    minOrder: 10,
    stockQuantity: 100,
    orderedImages: [
      'ChatGPT Image Sep 21, 2026, 04_49_35 PM (1).png', // Flat studio apron front view
      'ChatGPT Image Sep 21, 2026, 04_49_36 PM (4).png', // Technical diagram with dimensions
      '86d76234-59c3-4191-b13e-e8bdb3a16976.png', // Models in restaurant setting
      'ChatGPT Image Sep 21, 2026, 04_49_36 PM (2).png', // Male model
      'ChatGPT Image Sep 21, 2026, 04_49_36 PM (3).png', // Female model
      'sumi (1).png', // Poster overview
    ],
    description: `Sumi Collection Bib Apron – Japanese Minimalist Hospitality Apron (Min. 10 Pieces)

Designed for luxury hotels, Michelin-starred restaurants, and premium gastronomy venues, the Sumi Collection Bib Apron combines refined Japanese aesthetic principles with heavy-duty operational durability.

Crafted from smooth-draping gabardine in a signature two-tone contrast, it delivers all-day comfort, minimal elegance, and a polished appearance throughout high-tempo service shifts.

Product Details:
• Fabric: 65% Polyester, 35% Viscose (220 gsm Premium Gabardine Weave)
• Design Concept: Japanese-inspired dual-tone minimal contrast with subtle textured weave
• Protection: Full bib coverage engineered for culinary and front-of-house excellence
• Utility Pocket: Functional 28 × 20 cm pocket optimized for order pads, smartphones, and POS terminals
• Neck Hardware: Adjustable neck strap with metal adjuster (up to 70 cm / 27.5 in)
• Waist Ties: 90 cm / 35.4 in on each side for versatile styling
• Fabric Innovation: Liquid- and stain-repellent finish, color-fast, tear-resistant
• Laundering: High resistance to repeated industrial washing and color fading
• Fit: Clean, modern unisex hospitality silhouette

Measurements:
• Total Length: 85 cm / 33.5 in | Total Width: 70 cm / 27.5 in
• Bib Panel: 28 cm H × 26 cm W / 11.0 × 10.2 in
• Utility Pocket: 28 × 20 cm / 11.0 × 7.9 in
• Adjustable Neck Strap: Up to 70 cm / 27.5 in
• Waist Ties: 90 cm / 35.4 in on each side

Custom Sizing & Logo Embroidery:
Need a custom size? Simply specify your preferred measurements during checkout. Your establishment's logo can be embroidered or precision-printed onto the bib panel.

Production & Shipping:
• Minimum Order: 10 pieces
• Production Lead Time: Approx. 7 business days following artwork confirmation
• Worldwide DDP Shipping Available`,
    specs: [
      '65% Polyester, 35% Viscose (220 gsm Premium Textured Gabardine Weave)',
      'Japanese Minimalist Two-Tone Asymmetric Contrast Aesthetic',
      'Full Bib Coverage Silhouette (85 × 70 cm / 33.5 × 27.5 in)',
      'Adjustable Neck Strap with Metal Hardware (Up to 70 cm / 27.5 in)',
      'Ergonomic Front Utility Pocket (28 × 20 cm / 11.0 × 7.9 in)',
      'Extra-Long 90 cm / 35.4 in Waist Ties',
      'Liquid- & Stain-Repellent Treatment, Industrial Laundry Safe',
      'Minimum Order: 10 Pieces (Custom Logo Embroidery Available)',
      'Worldwide Express Delivery with DDP Shipping Option'
    ],
    seo: {
      metaTitle: 'Sumi Minimalist Service Bib Apron | Japanese Luxury Uniform — Klever',
      metaDescription: 'Japanese minimalist Sumi Bib Apron in two-tone gabardine. Designed for fine dining and luxury hotel teams with custom logo embroidery. Min. 10 pcs.',
      metaKeywords: [
        'japanese minimalist apron',
        'sumi bib apron',
        'luxury hospitality apron',
        'fine dining waiter apron',
        'two tone chef apron',
        'custom embroidered hospitality uniform',
        'klever textile'
      ]
    }
  },

  // 4. Sumi Minimalist Service Waist Apron
  {
    key: 'service-sumi-waist',
    folder: 'SERVICE SUMI COLLECTION/belden bağlama ',
    title: 'Sumi Minimalist Service Waist Apron | Japanese Two-Tone Waist Apron',
    slug: 'sumi-minimalist-service-waist-apron',
    category: 'corporate',
    badge: 'Signature Collection',
    price: 3700,
    currency: 'TRY',
    minOrder: 10,
    stockQuantity: 100,
    orderedImages: [
      'b1f98dfe-da56-4541-854c-e7c43cc07393.png', // Flat white background single apron
      '2d14fc76-16ec-47c2-95ad-92fcb165bd63.png', // Front/back/detail views
      'ChatGPT Image Sep 21, 2026, 05_50_42 PM.png', // Technical diagram
      '934c34b6-24d9-46b5-8014-c691bc75b6dc.png', // Model 1
      'eab860f3-4bff-4a32-9436-87b7cc612685.png', // Model 2
      '710e02ae-4eff-4673-81a7-18fd17b14cc8.png', // Model 3
    ],
    description: `Sumi Collection Waist-Tie Apron – Minimal Japanese Hospitality Uniform (Min. 10 Pieces)

Minimal form, refined contrast, and professional functionality. Designed for luxury restaurants, boutique hotels, and premium hospitality venues, the Sumi Collection Waist-Tie Apron combines a contemporary Japanese-inspired aesthetic with practical everyday service performance.

Made from premium textured gabardine, its two-tone overlap construction creates a distinctive yet understated look that integrates seamlessly with modern architectural interiors.

Product Details:
• Fabric: 65% Polyester, 35% Viscose (220 gsm Premium Textured Gabardine)
• Design: Two-tone asymmetric overlap wrap construction
• Waistband: Structured contrast waistband
• Utility Pocket: Functional 28 × 20 cm / 11 × 7.9 in utility pocket with contrast piping
• Waist Ties: 90 cm / 35.4 in on each side for secure wrap-around tying
• Fabric Finish: Liquid- and stain-repellent treatment
• Laundering: Built for repeated industrial hospitality washing
• Fit: Contemporary unisex service silhouette

Measurements:
• Overall Size: 68 cm L × 70 cm W / 26.8 × 27.5 in
• Utility Pocket: 28 × 20 cm / 11 × 7.9 in
• Waist Ties: 90 cm / 35.4 in on each side

Custom Size Option:
Need a custom size? You can specify your preferred measurements during checkout. We can produce your apron according to your requested dimensions.

Custom Logo Embroidery & Branding:
Add your venue's logo in bespoke embroidery or precision printing. Minimum order is 10 pieces.

Production & Shipping:
• Minimum Order: 10 pieces
• Production Lead Time: Approx. 7 business days after design approval
• Fast International Delivery`,
    specs: [
      '65% Polyester, 35% Viscose (220 gsm Premium Gabardine)',
      'Japanese Minimalist Two-Tone Wrap Construction',
      'Modern Waist Silhouette (68 × 70 cm / 26.8 × 27.5 in)',
      'Functional Utility Pocket with Contrast Trim (28 × 20 cm)',
      'Structured Contrast Waistband with 90 cm / 35.4 in Ties',
      'Liquid- & Stain-Resistant Protective Finish',
      'Engineered for High-Temperature Industrial Laundering',
      'Minimum Order: 10 Pieces (Custom Brand Embroidery Available)',
      'Worldwide Express Shipping'
    ],
    seo: {
      metaTitle: 'Sumi Minimalist Service Waist Apron | Two-Tone Hospitality Apron — Klever',
      metaDescription: 'Modern Japanese two-tone Sumi Waist Apron in textured gabardine. Designed for boutique hotels and luxury dining brigades. Min. 10 pcs.',
      metaKeywords: [
        'two tone waist apron',
        'japanese waist apron',
        'luxury restaurant half apron',
        'bistro waist apron',
        'custom embroidered server apron',
        'hospitality uniform',
        'klever textile'
      ]
    }
  },

  // 5. Rouge Bistro Red Bib Apron
  {
    key: 'rouge-bistro-red-bib',
    folder: 'SERVICE ROUGE BISTRO  /red bib apron',
    title: 'Rouge Bistro Red Bib Apron | Hospitality & Barista Bib Apron',
    slug: 'rouge-bistro-red-bib-apron',
    category: 'corporate',
    badge: 'Bistro Collection',
    price: 3700,
    currency: 'TRY',
    minOrder: 10,
    stockQuantity: 100,
    orderedImages: [
      'ChatGPT Image Sep 18, 2026, 07_20_06 PM (2) (2).png', // Clean flat red bib apron on white background
      'ChatGPT Image Sep 21, 2026, 07_01_23 PM.png', // Technical diagram
      'ChatGPT Image Sep 18, 2026, 07_17_39 PM (2).png', // Lifestyle model
    ],
    description: `Rouge Bistro Red Bib Apron – Professional Hospitality & Café Apron (Min. 10 Pieces)

Designed for cafés, bistros, bakeries, restaurants, and boutique hospitality concepts, the Rouge Bistro Red Bib Apron combines a striking visual identity with practical everyday service performance.

Its deep rouge tone is balanced with contrasting ivory straps, creating a warm, artisanal look suitable for both front-of-house teams and specialty baristas. The adjustable neck strap, long waist ties, and multiple pockets ensure all-day comfort and functionality.

Product Details:
• Style: Full-length bib apron silhouette
• Color Scheme: Deep rouge red body with contrasting ivory straps and ties
• Hardware: Adjustable neck strap with durable metal buckle
• Storage: 1 chest utility pocket (12 × 14 cm) + 2 large front utility pockets (22 × 24 cm)
• Suitable For: Baristas, waiters, bartenders, bakery teams, and café brigades
• Fabric Performance: Liquid- and stain-resistant finish, wrinkle-resistant
• Durability: High wash durability for intensive hospitality usage
• Fit: Unisex ergonomic fit

Measurements:
• Total Length: 80 cm / 31.5 in | Width: 70 cm / 27.6 in
• Bib Height: 28 cm / 11 in | Top Width: 24 cm / 9.4 in
• Chest Pocket: 12 × 14 cm / 4.7 × 5.5 in
• Front Pockets: 22 × 24 cm / 8.7 × 9.4 in
• Adjustable Neck Strap: Up to 70 cm / 27.6 in
• Waist Ties: 85 cm / 33.5 in on each side

Custom Logo Embroidery & Branding:
Personalize with your venue's logo in high-definition embroidery or precision print. We accept vector files (AI, PDF, SVG) or high-res PNG.

Production & Shipping:
• Minimum Order: 10 pieces
• Production Lead Time: Approx. 7 business days following logo approval
• Global Express Shipping Available`,
    specs: [
      'Premium Textured Fabric with Deep Rouge Red & Contrast Ivory Detailing',
      'Full-Length Bib Apron Silhouette (80 × 70 cm / 31.5 × 27.6 in)',
      'Adjustable Neck Strap with Metal Buckle (Up to 70 cm / 27.6 in)',
      '1 Chest Pocket (12 × 14 cm) + 2 Large Front Pockets (22 × 24 cm)',
      'Reinforced Contrast Ivory Waist Ties (85 cm / 33.5 in each side)',
      'Tailored for Baristas, Waiters, Bakeries, and Café Brigades',
      'Stain-Resistant Treatment with High Wash Durability',
      'Minimum Order: 10 Pieces (Custom Logo Embroidery Available)',
      'Worldwide Express Delivery'
    ],
    seo: {
      metaTitle: 'Rouge Bistro Red Bib Apron | Barista & Hospitality Apron — Klever',
      metaDescription: 'Vibrant Rouge Bistro Red Bib Apron with contrast ivory straps for cafes, bakeries, and bistros. Custom logo embroidery available. Min. 10 pcs.',
      metaKeywords: [
        'red bib apron',
        'barista bib apron',
        'bistro apron',
        'cafe waiter apron',
        'custom embroidered bistro apron',
        'hospitality uniform',
        'klever textile'
      ]
    }
  },

  // 6. Rouge Bistro Ivory & Rouge Bib Apron
  {
    key: 'rouge-bistro-ivory-bib',
    folder: 'SERVICE ROUGE BISTRO  /white bib apron',
    title: 'Rouge Bistro Ivory & Rouge Bib Apron | Hospitality & Barista Bib Apron',
    slug: 'rouge-bistro-ivory-bib-apron',
    category: 'corporate',
    badge: 'Bistro Collection',
    price: 3700,
    currency: 'TRY',
    minOrder: 10,
    stockQuantity: 100,
    orderedImages: [
      'ChatGPT Image Sep 18, 2026, 07_20_06 PM (2) (1).png', // Clean flat ivory bib apron with red straps on light background
      'ChatGPT Image Sep 21, 2026, 07_08_08 PM.png', // Technical diagram
      'ChatGPT Image Sep 18, 2026, 07_17_38 PM (1).png', // Lifestyle model
    ],
    description: `Rouge Bistro Ivory Apron – Professional Hospitality Apron (Min. 10 Pieces)

Designed for cafés, bistros, bakeries, restaurants, and boutique hospitality concepts, the Rouge Bistro Ivory Apron combines a clean ivory base with deep rouge details for a refined front-of-house look.

The adjustable neck strap, long rouge waist ties, and practical chest pocket make it suitable for daily professional use while maintaining a polished, contemporary appearance.

Product Details:
• Style: Full-length bib apron
• Color Scheme: Ivory body with deep rouge contrast straps and ties
• Neck Hardware: Adjustable neck strap with metal buckle (up to 70 cm, 4 cm strap width)
• Storage: 1 tailored chest utility pocket (12 × 14 cm)
• Suitable For: Waiter, barista, bakery, and café teams
• Finish: Stain-repellent and liquid-resistant protective coating
• Laundering: Machine washable, suitable for industrial laundering
• Customization: Custom logo embroidery or print available

Measurements:
• Total Length: 80 cm / 31.5 in | Width: 70 cm / 27.6 in
• Bib Height: 28 cm / 11 in | Top Width: 24 cm / 9.4 in
• Chest Pocket: 12 × 14 cm / 4.7 × 5.5 in
• Adjustable Neck Strap: Up to 70 cm / 27.6 in (Width: 4 cm / 1.6 in)
• Waist Ties: 85 cm / 33.5 in on each side

Custom Size & Logo Embroidery:
Upload your logo in AI, PDF, SVG, or high-resolution PNG format. Logo placement and dimensions are confirmed before production. Custom measurements can also be specified when ordering.

Production & Shipping:
• Minimum Order: 10 pieces
• Production Time: Approx. 7 business days following artwork approval
• Worldwide Express Shipping Available`,
    specs: [
      'Clean Ivory Body with Deep Rouge Contrast Straps and Trims',
      'Full-Length Bib Apron Silhouette (80 × 70 cm / 31.5 × 27.6 in)',
      'Adjustable Neck Strap with Metal Buckle (Up to 70 cm / 27.6 in)',
      'Tailored Front Chest Utility Pocket (12 × 14 cm / 4.7 × 5.5 in)',
      'Long Rouge Contrast Waist Ties (85 cm / 33.5 in on each side)',
      'Designed for Café Brigades, Bakeries, and Service Teams',
      'Stain-Resistant & Easy-Care Industrial Fabric',
      'Minimum Order: 10 Pieces (Custom Logo Embroidery Available)',
      'Worldwide Fast Delivery'
    ],
    seo: {
      metaTitle: 'Rouge Bistro Ivory & Rouge Bib Apron | Hospitality Uniform — Klever',
      metaDescription: 'Elegant Ivory & Rouge Bistro Bib Apron with red straps for boutique cafes, bakeries, and restaurants. Custom logo embroidery available. Min. 10 pcs.',
      metaKeywords: [
        'ivory bib apron',
        'white bistro apron',
        'barista apron',
        'bakery uniform',
        'custom embroidered cafe apron',
        'boutique hospitality apron',
        'klever textile'
      ]
    }
  },

  // 7. Rouge Bistro Contrast Bib Apron
  {
    key: 'rouge-bistro-contrast-bib',
    folder: 'SERVICE ROUGE BISTRO  /red&white bib apron',
    title: 'Rouge Bistro Contrast Bib Apron | Two-Tone Hospitality & Barista Apron',
    slug: 'rouge-bistro-contrast-bib-apron',
    category: 'corporate',
    badge: 'Bistro Collection',
    price: 3700,
    currency: 'TRY',
    minOrder: 10,
    stockQuantity: 100,
    orderedImages: [
      'ChatGPT Image Sep 18, 2026, 07_20_08 PM (3).png', // Clean flat half red / half ivory apron on light background
      'ChatGPT Image Sep 21, 2026, 07_05_28 PM.png', // Technical diagram
      'ChatGPT Image Sep 18, 2026, 07_17_39 PM (3).png', // Lifestyle model
    ],
    description: `Rouge Bistro Contrast Bib Apron – Two-Tone Hospitality Apron (Min. 10 Pieces)

Designed for cafés, bistros, bakeries, restaurants, and boutique hospitality concepts, the Rouge Bistro Contrast Bib Apron combines a bold two-tone visual identity with practical everyday performance.

Its half-ivory, half-rouge panel construction is accented with rouge straps and visible topstitching, creating an artisanal, high-energy front-of-house presence. The adjustable neck strap, long waist ties, and multi-pocket configuration ensure comfortable and versatile utility.

Product Details:
• Style: Full-length two-tone bib apron
• Design: Half-ivory and half-rouge vertical contrast construction
• Hardware: Adjustable neck strap with metal buckle
• Storage: 1 chest utility pocket (12 × 14 cm) + 2 large front pockets (22 × 24 cm)
• Suitable For: Waiter, barista, bakery, cocktail, and café brigades
• Finish: Stain-resistant protective treatment, wrinkle-resistant drape
• Laundering: Built for repetitive industrial washing with color stability
• Fit: Unisex modern hospitality fit

Measurements:
• Total Length: 80 cm / 31.5 in | Width: 70 cm / 27.6 in
• Bib Height: 28 cm / 11 in | Top Width: 24 cm / 9.4 in
• Chest Pocket: 12 × 14 cm / 4.7 × 5.5 in
• Front Pockets: 22 × 24 cm / 8.7 × 9.4 in
• Adjustable Neck Strap: Up to 70 cm / 27.6 in
• Waist Ties: 85 cm / 33.5 in each side

Custom Sizing & Logo Embroidery:
Send your logo in AI, PDF, SVG, or high-resolution PNG format. Logo placement and size are verified before production. Custom dimensions can be accommodated upon request.

Production & Shipping:
• Minimum Order: 10 pieces
• Production Lead Time: Approx. 7 business days following artwork confirmation
• Worldwide Express Shipping Available`,
    specs: [
      'Striking Half-Ivory & Half-Rouge Vertical Split Construction',
      'Full-Length Bib Apron Silhouette (80 × 70 cm / 31.5 × 27.6 in)',
      'Adjustable Neck Strap with Metal Buckle (Up to 70 cm / 27.6 in)',
      '1 Chest Pocket (12 × 14 cm) + 2 Large Front Pockets (22 × 24 cm)',
      'Reinforced Contrast Rouge Waist Ties (85 cm / 33.5 in on each side)',
      'Tailored for Baristas, Servers, Bakeries, and Modern Dining Concepts',
      'Stain-Resistant Treatment with High Industrial Wash Durability',
      'Minimum Order: 10 Pieces (Custom Logo Embroidery Available)',
      'Worldwide Fast Express Delivery'
    ],
    seo: {
      metaTitle: 'Rouge Bistro Contrast Bib Apron | Two-Tone Barista Apron — Klever',
      metaDescription: 'Two-tone red & ivory Rouge Bistro Contrast Bib Apron for trendy cafes, bakeries, and bistros. Custom logo embroidery available. Min. 10 pcs.',
      metaKeywords: [
        'two tone bib apron',
        'contrast bistro apron',
        'barista apron',
        'red and ivory apron',
        'custom embroidered cafe uniform',
        'hospitality bib apron',
        'klever textile'
      ]
    }
  },

  // 8. Rouge Bistro Red Waist Apron
  {
    key: 'rouge-bistro-red-waist',
    folder: 'SERVICE ROUGE BISTRO  /kırmızı belden bağlama',
    title: 'Rouge Bistro Red Waist Apron | Classic Hospitality Waist Apron',
    slug: 'rouge-bistro-red-waist-apron',
    category: 'corporate',
    badge: 'Bistro Collection',
    price: 3700,
    currency: 'TRY',
    minOrder: 10,
    stockQuantity: 100,
    orderedImages: [
      'a5c3a298-12e7-4d26-934c-c979c695aebc.png', // Clean flat red waist apron on light background
      'ChatGPT Image Sep 21, 2026, 06_56_27 PM.png', // Technical diagram
      '07abc622-95fa-4e54-afe1-0e0ddb26e29f.png', // Lifestyle model
    ],
    description: `Rouge Bistro Red Waist Apron – Classic Hospitality Collection (Min. 10 Pieces)

Designed for cafés, bakeries, restaurants, and boutique hospitality concepts, this classic waist apron combines a clean silhouette with practical everyday service performance.

The deep red body is finished with contrasting ivory waist ties and visible topstitching for a refined, artisan look. Made for demanding professional service environments, the apron features a generous front patch pocket and long waist ties for a comfortable, secure fit.

Product Details:
• Style: Classic waist apron silhouette
• Color Scheme: Deep red body with contrasting ivory waist ties and topstitching
• Storage: Large front utility patch pocket (22 × 24 cm)
• Waist Ties: Approx. 85 cm / 33.5 in on each side for front or rear tying
• Suitable For: Servers, baristas, bakery retail, and café staff
• Fabric Finish: Breathable, stain-resistant, and wrinkle-resistant
• Laundering: High durability against frequent commercial washing
• Fit: Unisex versatile service fit

Measurements:
• Dimensions: 60 cm L × 70 cm W / 23.6 × 27.6 in
• Large Front Pocket: 22 × 24 cm / 8.7 × 9.4 in
• Waist Ties: Approx. 85 cm / 33.5 in on each side

Custom Sizing & Logo Embroidery:
Custom sizing can be requested when placing your order. Logo embroidery or screen printing can be added to the front pocket or waistband.

Production & Shipping:
• Minimum Order: 10 pieces
• Production Time: Approx. 7 business days after design approval
• Worldwide Express Shipping Available`,
    specs: [
      'Deep Rouge Red Body with Contrasting Ivory Ties & Visible Topstitching',
      'Classic Half-Apron Waist Silhouette (60 × 70 cm / 23.6 × 27.6 in)',
      'Generous Front Utility Patch Pocket (22 × 24 cm / 8.7 × 9.4 in)',
      'Extra-Long Contrast Ivory Waist Ties (Approx. 85 cm / 33.5 in each)',
      'Tailored for Café Staff, Baristas, Bakeries, and Restaurant Brigades',
      'Stain-Resistant Treatment with High Wash Durability',
      'Minimum Order: 10 Pieces (Custom Brand Embroidery Available)',
      'Worldwide Express Shipping'
    ],
    seo: {
      metaTitle: 'Rouge Bistro Red Waist Apron | Classic Cafe Server Apron — Klever',
      metaDescription: 'Classic deep red Rouge Bistro Waist Apron with contrast ivory ties and utility pocket for cafe and bistro teams. Custom logo embroidery. Min. 10 pcs.',
      metaKeywords: [
        'red waist apron',
        'bistro half apron',
        'cafe server apron',
        'barista waist apron',
        'custom embroidered waist apron',
        'hospitality uniform',
        'klever textile'
      ]
    }
  },
];

async function main() {
  console.log('🚀 Starting 9-Product Split Migration...\n');

  // 1. Delete old merged products on Shopier
  const oldShopierIds = ['51080295', '51080297', '51080298'];
  console.log('🗑️ Deleting old merged products on Shopier...');
  for (const oldId of oldShopierIds) {
    try {
      const delRes = await fetch(`https://api.shopier.com/v1/products/${oldId}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${SHOPIER_PAT}`,
          'Accept': 'application/json',
        },
      });
      console.log(`  Shopier ${oldId} delete status: ${delRes.status}`);
    } catch (err) {
      console.warn(`  Warning deleting Shopier product ${oldId}:`, err.message);
    }
  }

  // 2. Delete old merged products on Sanity
  console.log('\n🧹 Deleting old merged products on Sanity...');
  const oldSanityIds = ['product-51080295', 'product-51080297', 'product-51080298'];
  try {
    const sanityMutateUrl = `https://${SANITY_PROJECT_ID}.api.sanity.io/v2023-05-03/data/mutate/${SANITY_DATASET}`;
    const delRes = await fetch(sanityMutateUrl, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${SANITY_API_TOKEN}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        mutations: oldSanityIds.map(id => ({ delete: { id } })),
      }),
    });
    console.log('  Sanity old products delete status:', delRes.status === 200 ? 'Success (Deleted)' : await delRes.text());
  } catch (err) {
    console.warn('  Warning deleting Sanity products:', err.message);
  }

  // 3. Keep Savoy Chef Bib Apron (51080291) as Product #1
  const all9Products = [];

  // Read existing summary for 51080291
  const prevSummaryPath = path.resolve(process.cwd(), 'scratch/created_products_summary.json');
  if (fs.existsSync(prevSummaryPath)) {
    const prevList = JSON.parse(fs.readFileSync(prevSummaryPath, 'utf8'));
    const chefBib = prevList.find(p => p.shopierId === '51080291');
    if (chefBib) {
      all9Products.push(chefBib);
      console.log(`\n📌 Product 1/9 retained: Savoy Chef Bib Apron (Shopier ID: 51080291)`);
    }
  }

  // 4. Create the 8 New Standalone Products
  for (let idx = 0; idx < newProductsDef.length; idx++) {
    const p = newProductsDef[idx];
    console.log(`\n======================================================`);
    console.log(`📦 Creating Product ${idx + 2}/9: ${p.title}`);
    console.log(`======================================================`);

    // A. Upload images to Sanity in exact order (image #0 is flat white background)
    const uploadedAssets = [];
    for (const imgName of p.orderedImages) {
      const fullImgPath = path.resolve(BASE_DIR, p.folder, imgName);
      if (!fs.existsSync(fullImgPath)) {
        throw new Error(`Image file not found: ${fullImgPath}`);
      }
      const asset = await uploadImageToSanity(fullImgPath, `${p.key}-${imgName}`);
      uploadedAssets.push({
        name: imgName,
        ...asset,
      });
    }

    console.log(`  ✅ Uploaded ${uploadedAssets.length} images to Sanity CDN.`);
    console.log(`  ⭐ Primary Cover Image: ${uploadedAssets[0].name} -> ${uploadedAssets[0].url}`);

    // B. Prepare media array for Shopier (max 5 images, first is flat white background)
    const shopierMedia = uploadedAssets.slice(0, 5).map((asset, i) => ({
      type: 'image',
      url: asset.url,
      placement: i + 1,
    }));

    // C. Create product on Shopier API
    console.log(`  🛍️ Calling Shopier POST /v1/products...`);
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
    console.log(`  ✅ Created on Shopier! ID: ${shopierData.id} | URL: ${shopierData.url}`);

    // Primary image: Shopier media URL or Sanity CDN URL
    const primaryImageUrl = shopierData.media?.[0]?.url || uploadedAssets[0].url;

    // D. Create product document in Sanity CMS
    console.log(`  ✨ Creating document in Sanity CMS (product-${shopierData.id})...`);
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
      throw new Error(`Sanity Mutation Error [${sanityRes.status}]: ${sErr}`);
    }

    console.log(`  ✅ Successfully saved to Sanity CMS!`);

    all9Products.push({
      idKey: p.key,
      title: p.title,
      slug: sanityDoc.slug.current,
      category: p.category,
      badge: p.badge,
      price: p.price,
      currency: p.currency,
      minOrder: p.minOrder,
      stockQuantity: p.stockQuantity,
      description: p.description,
      specs: p.specs,
      seo: p.seo,
      shopierId: String(shopierData.id),
      shopierUrl: shopierData.url,
      imageUrl: primaryImageUrl,
      sanityId: `product-${shopierData.id}`,
      imagesUrls: uploadedAssets.map(a => a.url),
    });
  }

  // 5. Save updated 9-products summary
  fs.writeFileSync(
    path.resolve(process.cwd(), 'scratch/created_products_summary.json'),
    JSON.stringify(all9Products, null, 2),
    'utf8'
  );

  console.log(`\n🎉 SUCCESS! ALL 9 PRODUCTS CREATED & LIVE ON SHOPIER AND SANITY!`);
  console.log(`Summary written to scratch/created_products_summary.json`);
}

main().catch(err => {
  console.error('\n❌ Migration Failed:', err);
  process.exit(1);
});
