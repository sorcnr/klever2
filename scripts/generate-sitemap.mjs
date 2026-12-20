import localJournalPosts from '../src/lib/localJournalPosts.json' with { type: 'json' };
import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

const BASE_URL = 'https://www.klevertextile.com';
const SANITY_PROJECT_ID = 'bsdd39m4';
const SANITY_DATASET = 'production';
const SANITY_API_VERSION = '2023-05-03';

async function generateSitemap() {
  console.log('🗺️ Generating sitemap.xml...');
  const today = new Date().toISOString().split('T')[0];

  const staticPages = [
    { url: `${BASE_URL}/`, priority: '1.0', changefreq: 'weekly', lastmod: today },
    { url: `${BASE_URL}/shop`, priority: '0.9', changefreq: 'daily', lastmod: today },
    { url: `${BASE_URL}/blog`, priority: '0.9', changefreq: 'daily', lastmod: today },
  ];

  let dynamicItems = [];

  try {
    const query = encodeURIComponent(
      '*[_type in ["post", "product"] && defined(slug.current)]{_type, "slug": slug.current, _updatedAt, publishedAt}'
    );
    const apiUrl = `https://${SANITY_PROJECT_ID}.api.sanity.io/v${SANITY_API_VERSION}/data/query/${SANITY_DATASET}?query=${query}`;
    
    const response = await fetch(apiUrl, {
      headers: { 'Accept': 'application/json' },
    });

    if (response.ok) {
      const data = await response.json();
      dynamicItems = data.result || [];
      console.log(`📦 Fetched ${dynamicItems.length} items from Sanity for sitemap`);
    } else {
      console.warn('⚠️ Sanity API returned non-200 for sitemap query');
    }
  } catch (err) {
    console.error('⚠️ Could not fetch from Sanity during build, using fallback:', err.message);
  }

  const existingPostSlugs = new Set(dynamicItems.filter((item) => item._type === 'post').map((item) => item.slug));
  dynamicItems.push(...localJournalPosts
    .filter((item) => /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(item.slug) && !existingPostSlugs.has(item.slug))
    .map((item) => ({ _type: 'post', slug: item.slug, publishedAt: item.publishedAt })));

  const xmlUrls = [];

  // Static pages
  for (const page of staticPages) {
    xmlUrls.push(`  <url>
    <loc>${page.url}</loc>
    <lastmod>${page.lastmod}</lastmod>
    <changefreq>${page.changefreq}</changefreq>
    <priority>${page.priority}</priority>
  </url>`);
  }

  // Dynamic pages
  for (const item of dynamicItems) {
    if (!item.slug) continue;
    const pathPrefix = item._type === 'post' ? 'blog' : 'shop';
    const lastmodDate = item._updatedAt || item.publishedAt || today;
    const formattedDate = lastmodDate.split('T')[0];

    xmlUrls.push(`  <url>
    <loc>${BASE_URL}/${pathPrefix}/${item.slug}</loc>
    <lastmod>${formattedDate}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>`);
  }

  const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${xmlUrls.join('\n')}
</urlset>
`;

  const publicPath = path.join(rootDir, 'public', 'sitemap.xml');
  await fs.writeFile(publicPath, sitemapXml, 'utf-8');
  console.log(`✅ Successfully written sitemap.xml to ${publicPath} (${xmlUrls.length} URLs)`);
}

generateSitemap();
