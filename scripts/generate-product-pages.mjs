import fs from 'fs/promises';
import fsSync from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

const BASE_URL = 'https://www.klevertextile.com';
const SITE_NAME = 'Klever Textile';
const SANITY_PROJECT_ID = 'bsdd39m4';
const SANITY_DATASET = 'production';
const SANITY_API_VERSION = '2023-05-03';
const DEFAULT_IMAGE = `${BASE_URL}/og-image.png`;

function escapeHtml(str) {
  if (!str) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function ensureAbsoluteUrl(url) {
  if (!url) return DEFAULT_IMAGE;
  const trimmed = String(url).trim();
  if (trimmed.startsWith('http://') || trimmed.startsWith('https://')) {
    return trimmed;
  }
  return `${BASE_URL}${trimmed.startsWith('/') ? '' : '/'}${trimmed}`;
}

function formatTitle(title) {
  const trimmed = (title || '').trim();
  if (trimmed.toLowerCase().includes('klever')) {
    return trimmed;
  }
  return `${trimmed} — ${SITE_NAME}`;
}

async function loadFallbackProducts() {
  const filePath = path.join(rootDir, 'src/data/shopProducts.ts');
  const content = await fs.readFile(filePath, 'utf8');
  const equalIndex = content.indexOf('=');
  const jsonPart = content.substring(
    content.indexOf('[', equalIndex),
    content.lastIndexOf(']') + 1
  );
  return JSON.parse(jsonPart);
}

async function fetchSanityProducts() {
  try {
    const query = encodeURIComponent(
      '*[_type == "product" && defined(slug.current)]{_id, title, slug, shopierId, imageUrl, images, description, specs, seo, price, currency, inStock}'
    );
    const apiUrl = `https://${SANITY_PROJECT_ID}.api.sanity.io/v${SANITY_API_VERSION}/data/query/${SANITY_DATASET}?query=${query}`;
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 6000);

    const res = await fetch(apiUrl, {
      headers: { Accept: 'application/json' },
      signal: controller.signal,
    });
    clearTimeout(timeout);

    if (res.ok) {
      const data = await res.json();
      return data.result || [];
    }
  } catch (err) {
    console.warn('⚠️ Could not fetch from Sanity during page generation, using fallbacks:', err.message);
  }
  return [];
}

function injectMetaTags(template, meta) {
  let html = template;

  const escapedTitle = escapeHtml(meta.title);
  const escapedDesc = escapeHtml(meta.description);
  const escapedKeywords = escapeHtml(meta.keywords);
  const escapedUrl = escapeHtml(meta.url);
  const escapedImage = escapeHtml(meta.image);
  const ogType = escapeHtml(meta.type || 'website');

  // 1. Title Tag
  html = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapedTitle}</title>`);

  // 2. Meta Description
  if (/<meta\s+name=["']description["'][\s\S]*?>/i.test(html)) {
    html = html.replace(
      /<meta\s+name=["']description["'][\s\S]*?>/i,
      `<meta name="description" content="${escapedDesc}" />`
    );
  } else {
    html = html.replace('</head>', `  <meta name="description" content="${escapedDesc}" />\n  </head>`);
  }

  // 3. Meta Keywords
  if (/<meta\s+name=["']keywords["'][\s\S]*?>/i.test(html)) {
    html = html.replace(
      /<meta\s+name=["']keywords["'][\s\S]*?>/i,
      `<meta name="keywords" content="${escapedKeywords}" />`
    );
  }

  // 4. Canonical Link
  if (/<link\s+rel=["']canonical["'][\s\S]*?>/i.test(html)) {
    html = html.replace(
      /<link\s+rel=["']canonical["'][\s\S]*?>/i,
      `<link rel="canonical" href="${escapedUrl}" />`
    );
  } else {
    html = html.replace('</head>', `  <link rel="canonical" href="${escapedUrl}" />\n  </head>`);
  }

  // 5. Open Graph Meta Tags
  html = html.replace(
    /<meta\s+property=["']og:type["'][\s\S]*?>/i,
    `<meta property="og:type" content="${ogType}" />`
  );
  html = html.replace(
    /<meta\s+property=["']og:title["'][\s\S]*?>/i,
    `<meta property="og:title" content="${escapedTitle}" />`
  );
  html = html.replace(
    /<meta\s+property=["']og:description["'][\s\S]*?>/i,
    `<meta property="og:description" content="${escapedDesc}" />`
  );
  html = html.replace(
    /<meta\s+property=["']og:url["'][\s\S]*?>/i,
    `<meta property="og:url" content="${escapedUrl}" />`
  );
  html = html.replace(
    /<meta\s+property=["']og:image["'][\s\S]*?>/i,
    `<meta property="og:image" content="${escapedImage}" />`
  );

  // 6. Twitter Card Meta Tags
  html = html.replace(
    /<meta\s+name=["']twitter:title["'][\s\S]*?>/i,
    `<meta name="twitter:title" content="${escapedTitle}" />`
  );
  html = html.replace(
    /<meta\s+name=["']twitter:description["'][\s\S]*?>/i,
    `<meta name="twitter:description" content="${escapedDesc}" />`
  );
  html = html.replace(
    /<meta\s+name=["']twitter:image["'][\s\S]*?>/i,
    `<meta name="twitter:image" content="${escapedImage}" />`
  );

  // 7. Inject Structured Data if provided
  if (meta.jsonLd) {
    const jsonLdScript = `\n  <script type="application/ld+json" id="seo-jsonld">\n  ${JSON.stringify(meta.jsonLd, null, 2)}\n  </script>\n`;
    html = html.replace('</head>', `${jsonLdScript}</head>`);
  }

  return html;
}

async function writeHtmlPages(targetDir, fileName, content) {
  await fs.mkdir(targetDir, { recursive: true });
  await fs.writeFile(path.join(targetDir, fileName), content, 'utf8');
}

async function generatePages() {
  console.log('🏷️  Generating Open Graph & SEO static pages for Shop catalog...');

  const distPath = path.join(rootDir, 'dist');
  const indexHtmlPath = path.join(distPath, 'index.html');

  if (!fsSync.existsSync(indexHtmlPath)) {
    console.error('❌ dist/index.html not found! Ensure `vite build` has executed first.');
    process.exit(1);
  }

  const indexTemplate = await fs.readFile(indexHtmlPath, 'utf8');

  // 1. Load Fallback Products & Sanity CMS Products
  const fallbackList = await loadFallbackProducts();
  const sanityList = await fetchSanityProducts();

  // Merge products: Keep fallback curated lifestyle images precedence (GEMINI.md Invariant)
  const productMap = new Map();
  fallbackList.forEach((p) => productMap.set(p._id, p));

  sanityList.forEach((p) => {
    const fallback = productMap.get(p._id);
    if (fallback) {
      productMap.set(p._id, {
        ...p,
        imageUrl: fallback.imageUrl || p.imageUrl,
        images: fallback.images && fallback.images.length > 0 ? fallback.images : p.images,
      });
    } else {
      productMap.set(p._id, p);
    }
  });

  const allProducts = Array.from(productMap.values());
  console.log(`📦 Loaded ${allProducts.length} total products to prerender metadata.`);

  // 2. Generate /shop page
  const shopMeta = {
    title: 'Klever Shop — Luxury Chef Aprons & Hospitality Uniforms',
    description:
      'Discover Klever Textile’s bespoke collection of luxury chef aprons, artisanal service attire, and premium hospitality workwear engineered for fine dining and hotels.',
    keywords:
      'luxury aprons, hospitality uniforms, chef jackets, chef aprons, bistro aprons, hotel apparel, klever textile',
    url: `${BASE_URL}/shop`,
    image: DEFAULT_IMAGE,
    type: 'website',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: 'Klever Shop — Luxury Chef Aprons & Hospitality Uniforms',
      description:
        'Discover Klever Textile’s bespoke collection of luxury chef aprons, artisanal service attire, and premium hospitality workwear.',
      url: `${BASE_URL}/shop`,
      publisher: {
        '@type': 'Organization',
        name: SITE_NAME,
        logo: { '@type': 'ImageObject', url: `${BASE_URL}/android-chrome-512x512.png` },
      },
    },
  };
  const shopHtml = injectMetaTags(indexTemplate, shopMeta);
  await writeHtmlPages(path.join(distPath, 'shop'), 'index.html', shopHtml);
  await writeHtmlPages(distPath, 'shop.html', shopHtml);

  // 3. Generate pages for each product
  let productCount = 0;
  for (const product of allProducts) {
    const slug = typeof product.slug === 'string' ? product.slug : product.slug?.current || product._id;
    const pageTitle = product.seo?.metaTitle || formatTitle(product.title);
    const rawDesc =
      product.seo?.metaDescription ||
      (product.description || '').replace(/[\n\r]+/g, ' ').slice(0, 160);
    const keywords =
      (product.seo?.metaKeywords || []).join(', ') ||
      'şef önlüğü, servis önlüğü, lüks personel üniforması, özel logo nakış opsiyonu, klever textile, hospitality apron, luxury chef jacket';
    const pageUrl = `${BASE_URL}/shop/${slug}`;

    const rawImage = product.imageUrl || (Array.isArray(product.images) && product.images[0]);
    const imageUrl = ensureAbsoluteUrl(rawImage);

    const productMeta = {
      title: pageTitle,
      description: rawDesc,
      keywords,
      url: pageUrl,
      image: imageUrl,
      type: 'product',
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'Product',
        name: product.title,
        image: [imageUrl],
        description: rawDesc,
        sku: product.shopierId || product._id,
        brand: {
          '@type': 'Brand',
          name: SITE_NAME,
        },
        offers: {
          '@type': 'Offer',
          url: pageUrl,
          priceCurrency: product.currency || 'TRY',
          price: product.price,
          availability:
            product.inStock !== false
              ? 'https://schema.org/InStock'
              : 'https://schema.org/OutOfStock',
          priceValidUntil: '2027-12-31',
          itemCondition: 'https://schema.org/NewCondition',
          seller: {
            '@type': 'Organization',
            name: SITE_NAME,
          },
        },
      },
    };

    const productHtml = injectMetaTags(indexTemplate, productMeta);

    // Save under multiple identifier aliases so all link patterns resolve with correct OG image:
    // 1. By slug (/shop/savoy-chef-bib-apron-...)
    await writeHtmlPages(path.join(distPath, 'shop', slug), 'index.html', productHtml);
    await writeHtmlPages(path.join(distPath, 'shop'), `${slug}.html`, productHtml);

    // 2. By _id (/shop/product-51080291)
    if (product._id && product._id !== slug) {
      await writeHtmlPages(path.join(distPath, 'shop', product._id), 'index.html', productHtml);
      await writeHtmlPages(path.join(distPath, 'shop'), `${product._id}.html`, productHtml);
    }

    // 3. By shopierId (/shop/51080291)
    if (product.shopierId && product.shopierId !== slug && product.shopierId !== product._id) {
      await writeHtmlPages(path.join(distPath, 'shop', product.shopierId), 'index.html', productHtml);
      await writeHtmlPages(path.join(distPath, 'shop'), `${product.shopierId}.html`, productHtml);
    }

    productCount++;
  }

  console.log(`✅ Successfully generated OG-optimized static pages for ${productCount} products in dist/shop/!`);
}

generatePages().catch((err) => {
  console.error('❌ Error generating product pages:', err);
  process.exit(1);
});
