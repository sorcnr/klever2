import { useEffect } from 'react';
import { urlFor } from './sanity';
import type { Product } from '../types/shop';
import { resolvePrimaryProductImage } from '../utils/productImages';

const SITE_URL = 'https://www.klevertextile.com';
const SITE_NAME = 'Klever Textile';
const HIGH_RES_LOGO = `${SITE_URL}/android-chrome-512x512.png`;

const DEFAULT_TITLE = 'KLEVER - Luxury Staff Uniforms, Hospitality & Corporate Apparel';
const DEFAULT_DESC =
  'Klever specializes in bespoke hospitality uniforms, luxury hotel staff attire, and premium corporate clothing tailored with artisanal craftsmanship.';
const DEFAULT_CANONICAL = `${SITE_URL}/`;
const DEFAULT_IMAGE = `${SITE_URL}/og-image.png`;

interface BlogListSeoProps {
  type: 'blog-list';
}

interface BlogPostSeoProps {
  type: 'blog-post';
  title: string;
  description?: string;
  keywords?: string[];
  slug: string;
  publishedAt?: string;
  updatedAt?: string;
  mainImage?: Parameters<typeof urlFor>[0];
  authorName?: string;
  categories?: { title: string }[];
}

interface ShopListSeoProps {
  type: 'shop-list';
}

interface ProductSeoProps {
  type: 'product';
  product: Product;
  id?: string;
}

export type SeoProps = BlogListSeoProps | BlogPostSeoProps | ShopListSeoProps | ProductSeoProps;

function setMeta(name: string, content: string, isProperty = false) {
  const attr = isProperty ? 'property' : 'name';
  let el = document.querySelector(`meta[${attr}="${name}"]`) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, name);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function setLink(rel: string, href: string) {
  let el = document.querySelector(`link[rel="${rel}"]`) as HTMLLinkElement | null;
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

function removeScript(id: string) {
  const existing = document.getElementById(id);
  if (existing) existing.remove();
}

function injectJsonLd(id: string, data: object) {
  removeScript(id);
  const script = document.createElement('script');
  script.id = id;
  script.type = 'application/ld+json';
  script.textContent = JSON.stringify(data);
  document.head.appendChild(script);
}

/**
 * Ensures title doesn't contain duplicated brand names like "Title - Klever — Klever Textile"
 */
function formatTitle(title: string): string {
  const trimmed = title.trim();
  if (trimmed.toLowerCase().includes('klever')) {
    return trimmed;
  }
  return `${trimmed} — ${SITE_NAME}`;
}

export function useSeo(props: SeoProps) {
  const serialized = JSON.stringify(props);

  useEffect(() => {
    const activeProps = JSON.parse(serialized) as SeoProps;

    if (activeProps.type === 'blog-list') {
      const title = formatTitle('Blog');
      const description =
        'Klever Textile Journal: insights into luxury hospitality uniforms, bespoke tailoring trends, and high-performance textile innovations.';
      const url = `${SITE_URL}/blog`;
      const image = DEFAULT_IMAGE;

      document.title = title;
      setMeta('description', description);
      setMeta('robots', 'index, follow');
      setLink('canonical', url);

      // Open Graph
      setMeta('og:type', 'website', true);
      setMeta('og:title', title, true);
      setMeta('og:description', description, true);
      setMeta('og:url', url, true);
      setMeta('og:image', image, true);
      setMeta('og:image:width', '1200', true);
      setMeta('og:image:height', '630', true);
      setMeta('og:site_name', SITE_NAME, true);
      setMeta('og:locale', 'en_US', true);
      setMeta('og:locale:alternate', 'tr_TR', true);

      // Twitter Card
      setMeta('twitter:card', 'summary_large_image');
      setMeta('twitter:title', title);
      setMeta('twitter:description', description);
      setMeta('twitter:image', image);

      // JSON-LD: CollectionPage
      injectJsonLd('json-ld-page', {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: title,
        description,
        url,
        publisher: {
          '@type': 'Organization',
          name: SITE_NAME,
          logo: { '@type': 'ImageObject', url: HIGH_RES_LOGO },
        },
      });

      return () => {
        removeScript('json-ld-page');
        resetToDefaultSeo();
      };
    }

    if (activeProps.type === 'blog-post') {
      const {
        title,
        description = '',
        keywords = [],
        slug,
        publishedAt,
        updatedAt,
        mainImage,
        authorName,
        categories = [],
      } = activeProps;

      const pageTitle = formatTitle(title);
      const url = `${SITE_URL}/blog/${slug}`;
      const imageUrl =
        mainImage && urlFor(mainImage)
          ? urlFor(mainImage)!.width(1200).height(630).fit('crop').auto('format').url()
          : DEFAULT_IMAGE;

      // Detect language (existing Sanity blog posts are Turkish)
      const isTurkish = /[çğıöşüÇĞİÖŞÜ]/.test(title + description);
      const locale = isTurkish ? 'tr_TR' : 'en_US';

      // --- Core ---
      document.title = pageTitle;
      setMeta('description', description);
      setMeta('keywords', [...keywords, ...categories.map((c) => c.title), SITE_NAME].join(', '));
      setMeta('robots', 'index, follow');
      setMeta('author', authorName || SITE_NAME);
      setLink('canonical', url);

      // --- Open Graph (article) ---
      setMeta('og:type', 'article', true);
      setMeta('og:title', pageTitle, true);
      setMeta('og:description', description, true);
      setMeta('og:url', url, true);
      setMeta('og:image', imageUrl, true);
      setMeta('og:image:width', '1200', true);
      setMeta('og:image:height', '630', true);
      setMeta('og:site_name', SITE_NAME, true);
      setMeta('og:locale', locale, true);
      if (publishedAt) setMeta('article:published_time', publishedAt, true);
      if (updatedAt) setMeta('article:modified_time', updatedAt, true);
      if (authorName) setMeta('article:author', authorName, true);
      categories.forEach((cat) => setMeta('article:section', cat.title, true));

      // --- Twitter Card ---
      setMeta('twitter:card', 'summary_large_image');
      setMeta('twitter:title', pageTitle);
      setMeta('twitter:description', description);
      setMeta('twitter:image', imageUrl);

      // --- JSON-LD: Article ---
      injectJsonLd('json-ld-page', {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: title,
        description,
        url,
        image: imageUrl,
        inLanguage: isTurkish ? 'tr' : 'en',
        datePublished: publishedAt,
        dateModified: updatedAt || publishedAt,
        author: {
          '@type': 'Person',
          name: authorName || SITE_NAME,
        },
        publisher: {
          '@type': 'Organization',
          name: SITE_NAME,
          logo: { '@type': 'ImageObject', url: HIGH_RES_LOGO },
        },
        mainEntityOfPage: {
          '@type': 'WebPage',
          '@id': url,
        },
        keywords: [...keywords, ...categories.map((c) => c.title)].join(', '),
        ...(categories.length > 0 && { articleSection: categories[0].title }),
      });

      // --- JSON-LD: BreadcrumbList ---
      injectJsonLd('json-ld-breadcrumb', {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
          { '@type': 'ListItem', position: 2, name: 'Blog', item: `${SITE_URL}/blog` },
          { '@type': 'ListItem', position: 3, name: title, item: url },
        ],
      });

      return () => {
        removeScript('json-ld-page');
        removeScript('json-ld-breadcrumb');
        resetToDefaultSeo();
      };
    }

    if (activeProps.type === 'shop-list') {
      const title = formatTitle('Shop — Luxury Hospitality Uniforms & Aprons');
      const description =
        'Discover Klever Textile’s bespoke collection of luxury chef aprons, artisanal service attire, and premium hospitality workwear engineered for fine dining and hotels.';
      const url = `${SITE_URL}/shop`;
      const image = DEFAULT_IMAGE;

      document.title = title;
      setMeta('description', description);
      setMeta('keywords', 'luxury aprons, hospitality uniforms, chef jackets, chef aprons, bistro aprons, hotel apparel, klever textile');
      setMeta('robots', 'index, follow');
      setLink('canonical', url);

      // Open Graph
      setMeta('og:type', 'website', true);
      setMeta('og:title', title, true);
      setMeta('og:description', description, true);
      setMeta('og:url', url, true);
      setMeta('og:image', image, true);
      setMeta('og:image:width', '1200', true);
      setMeta('og:image:height', '630', true);
      setMeta('og:site_name', SITE_NAME, true);
      setMeta('og:locale', 'en_US', true);
      setMeta('og:locale:alternate', 'tr_TR', true);

      // Twitter Card
      setMeta('twitter:card', 'summary_large_image');
      setMeta('twitter:title', title);
      setMeta('twitter:description', description);
      setMeta('twitter:image', image);

      // JSON-LD: CollectionPage
      injectJsonLd('json-ld-page', {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: title,
        description,
        url,
        publisher: {
          '@type': 'Organization',
          name: SITE_NAME,
          logo: { '@type': 'ImageObject', url: HIGH_RES_LOGO },
        },
      });

      return () => {
        removeScript('json-ld-page');
        resetToDefaultSeo();
      };
    }

    if (activeProps.type === 'product') {
      const { product, id } = activeProps;
      const pageTitle = product.seo?.metaTitle || formatTitle(product.title);
      const metaDesc =
        product.seo?.metaDescription ||
        (product.description || '').replace(/[\n\r]+/g, ' ').slice(0, 160);
      const keywords =
        product.seo?.metaKeywords?.join(', ') ||
        'şef önlüğü, servis önlüğü, lüks personel üniforması, özel logo nakış opsiyonu, klever textile, hospitality apron, luxury chef jacket';
      const slugVal = typeof product.slug === 'string' ? product.slug : product.slug?.current || id || product._id;
      const url = `${SITE_URL}/shop/${slugVal}`;

      // Resolve primary cover image and guarantee absolute URL
      const rawImage = resolvePrimaryProductImage(product);
      let imageUrl = rawImage;
      if (imageUrl && !imageUrl.startsWith('http://') && !imageUrl.startsWith('https://')) {
        imageUrl = `${SITE_URL}${imageUrl.startsWith('/') ? '' : '/'}${imageUrl}`;
      }
      if (!imageUrl) {
        imageUrl = DEFAULT_IMAGE;
      }

      const isTurkish = /[çğıöşüÇĞİÖŞÜ]/.test(product.title + (product.description || ''));
      const locale = isTurkish ? 'tr_TR' : 'en_US';

      // --- Core Meta ---
      document.title = pageTitle;
      setMeta('description', metaDesc);
      setMeta('keywords', keywords);
      setMeta('robots', 'index, follow');
      setLink('canonical', url);

      // --- Open Graph (product) ---
      setMeta('og:type', 'product', true);
      setMeta('og:title', pageTitle, true);
      setMeta('og:description', metaDesc, true);
      setMeta('og:url', url, true);
      setMeta('og:image', imageUrl, true);
      setMeta('og:image:width', '1200', true);
      setMeta('og:image:height', '630', true);
      setMeta('og:site_name', SITE_NAME, true);
      setMeta('og:locale', locale, true);
      setMeta('og:locale:alternate', isTurkish ? 'en_US' : 'tr_TR', true);

      // --- Twitter Card ---
      setMeta('twitter:card', 'summary_large_image');
      setMeta('twitter:title', pageTitle);
      setMeta('twitter:description', metaDesc);
      setMeta('twitter:image', imageUrl);

      // --- JSON-LD: Product ---
      injectJsonLd('json-ld-product', {
        '@context': 'https://schema.org',
        '@type': 'Product',
        name: product.title,
        image: imageUrl ? [imageUrl] : [],
        description: metaDesc,
        sku: product.shopierId || product._id,
        brand: {
          '@type': 'Brand',
          name: SITE_NAME,
        },
        offers: {
          '@type': 'Offer',
          url,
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
      });

      // --- JSON-LD: BreadcrumbList ---
      injectJsonLd('json-ld-breadcrumb', {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
          { '@type': 'ListItem', position: 2, name: 'Shop', item: `${SITE_URL}/shop` },
          { '@type': 'ListItem', position: 3, name: product.title, item: url },
        ],
      });

      return () => {
        removeScript('json-ld-product');
        removeScript('json-ld-breadcrumb');
        resetToDefaultSeo();
      };
    }
  }, [serialized]);
}

/**
 * Resets document title and primary meta tags back to the English default baseline
 * when navigating away from subpages back to home.
 */
function resetToDefaultSeo() {
  document.title = DEFAULT_TITLE;
  setMeta('description', DEFAULT_DESC);
  setMeta('robots', 'index, follow');
  setLink('canonical', DEFAULT_CANONICAL);

  setMeta('og:type', 'website', true);
  setMeta('og:title', DEFAULT_TITLE, true);
  setMeta('og:description', DEFAULT_DESC, true);
  setMeta('og:url', DEFAULT_CANONICAL, true);
  setMeta('og:image', DEFAULT_IMAGE, true);
  setMeta('og:locale', 'en_US', true);

  setMeta('twitter:card', 'summary_large_image');
  setMeta('twitter:title', DEFAULT_TITLE);
  setMeta('twitter:description', DEFAULT_DESC);
  setMeta('twitter:image', DEFAULT_IMAGE);
}
