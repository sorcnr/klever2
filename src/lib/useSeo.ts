import { useEffect } from 'react';
import { urlFor } from './sanity';

const SITE_URL = 'https://www.klevertextile.com';
const SITE_NAME = 'Klever Textile';
const SITE_LOGO = `${SITE_URL}/favicon-32x32.png`;

interface BlogSeoProps {
  type: 'blog-list';
}

interface PostSeoProps {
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

type SeoProps = BlogSeoProps | PostSeoProps;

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

export function useSeo(props: SeoProps) {
  useEffect(() => {
    if (props.type === 'blog-list') {
      const title = `Blog — ${SITE_NAME}`;
      const description = 'Klever Textile blogu: personel giyim, üniforma tasarımı ve kumaş dünyasından güncel içerikler.';
      const url = `${SITE_URL}/blog`;
      const image = `${SITE_URL}/og-image.png`;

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
      setMeta('og:site_name', SITE_NAME, true);
      setMeta('og:locale', 'tr_TR', true);

      // Twitter Card
      setMeta('twitter:card', 'summary_large_image');
      setMeta('twitter:title', title);
      setMeta('twitter:description', description);
      setMeta('twitter:image', image);

      // JSON-LD: Blog (CollectionPage)
      injectJsonLd('json-ld-page', {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: title,
        description,
        url,
        publisher: {
          '@type': 'Organization',
          name: SITE_NAME,
          logo: { '@type': 'ImageObject', url: SITE_LOGO },
        },
      });

      return () => removeScript('json-ld-page');
    }

    if (props.type === 'blog-post') {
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
      } = props;

      const pageTitle = `${title} — ${SITE_NAME}`;
      const url = `${SITE_URL}/blog/${slug}`;
      const imageUrl =
        mainImage && urlFor(mainImage)
          ? urlFor(mainImage)!.width(1200).height(630).fit('crop').url()
          : `${SITE_URL}/og-image.png`;

      // --- Core ---
      document.title = pageTitle;
      setMeta('description', description);
      setMeta('keywords', [...keywords, ...categories.map((c) => c.title), SITE_NAME].join(', '));
      setMeta('robots', 'index, follow');
      setMeta('author', authorName || SITE_NAME);
      setLink('canonical', url);

      // --- Open Graph (article) ---
      setMeta('og:type', 'article', true);
      setMeta('og:title', title, true);
      setMeta('og:description', description, true);
      setMeta('og:url', url, true);
      setMeta('og:image', imageUrl, true);
      setMeta('og:image:width', '1200', true);
      setMeta('og:image:height', '630', true);
      setMeta('og:site_name', SITE_NAME, true);
      setMeta('og:locale', 'tr_TR', true);
      if (publishedAt) setMeta('article:published_time', publishedAt, true);
      if (updatedAt) setMeta('article:modified_time', updatedAt, true);
      if (authorName) setMeta('article:author', authorName, true);
      categories.forEach((cat) => setMeta('article:section', cat.title, true));

      // --- Twitter Card ---
      setMeta('twitter:card', 'summary_large_image');
      setMeta('twitter:title', title);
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
        datePublished: publishedAt,
        dateModified: updatedAt || publishedAt,
        author: {
          '@type': 'Person',
          name: authorName || SITE_NAME,
        },
        publisher: {
          '@type': 'Organization',
          name: SITE_NAME,
          logo: { '@type': 'ImageObject', url: SITE_LOGO },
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
          { '@type': 'ListItem', position: 1, name: 'Ana Sayfa', item: SITE_URL },
          { '@type': 'ListItem', position: 2, name: 'Blog', item: `${SITE_URL}/blog` },
          { '@type': 'ListItem', position: 3, name: title, item: url },
        ],
      });

      return () => {
        removeScript('json-ld-page');
        removeScript('json-ld-breadcrumb');
      };
    }
  }, [props]);
}
