import localJournalPosts from '../src/lib/localJournalPosts.json' with { type: 'json' };
const BASE_URL = 'https://www.klevertextile.com';
const SANITY_PROJECT_ID = 'bsdd39m4';
const SANITY_DATASET = 'production';
const SANITY_API_VERSION = '2023-05-03';

export default async function handler(_req, res) {
  try {
    const today = new Date().toISOString().split('T')[0];

    // Static pages with their priority and change frequency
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
        headers: { Accept: 'application/json' },
      });

      if (response.ok) {
        const data = await response.json();
        dynamicItems = data.result || [];
      }
    } catch (err) {
      console.error('[Sitemap API] Error fetching from Sanity:', err);
    }

    const existingPostSlugs = new Set(dynamicItems.filter((item) => item._type === 'post').map((item) => item.slug));
    dynamicItems.push(...localJournalPosts
      .filter((item) => /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(item.slug) && !existingPostSlugs.has(item.slug))
      .map((item) => ({ _type: 'post', slug: item.slug, publishedAt: item.publishedAt })));

    const xmlUrls = [];

    // Add static pages
    for (const page of staticPages) {
      xmlUrls.push(`  <url>
    <loc>${page.url}</loc>
    <lastmod>${page.lastmod}</lastmod>
    <changefreq>${page.changefreq}</changefreq>
    <priority>${page.priority}</priority>
  </url>`);
    }

    // Add Sanity blog posts and shop products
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
</urlset>`;

    res.statusCode = 200;
    res.setHeader('Content-Type', 'application/xml; charset=utf-8');
    res.setHeader('Cache-Control', 's-maxage=3600, stale-while-revalidate=86400');
    res.end(sitemapXml);
  } catch (error) {
    console.error('[Sitemap API] Fatal error:', error);
    res.statusCode = 500;
    res.setHeader('Content-Type', 'text/plain; charset=utf-8');
    res.end('Error generating sitemap');
  }
}
