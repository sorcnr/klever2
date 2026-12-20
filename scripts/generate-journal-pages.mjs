import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { PortableText } from '@portabletext/react';
import { createImageUrlBuilder } from '@sanity/image-url';
import localPosts from '../src/lib/localJournalPosts.json' with { type: 'json' };

const dist = fileURLToPath(new URL('../dist/', import.meta.url));
const site = 'https://www.klevertextile.com';
const siteName = 'Klever Textile';
const defaultImage = `${site}/og-image.png`;
const blogDescription = 'Klever Textile Journal: insights into luxury hospitality uniforms, bespoke tailoring trends, and high-performance textile innovations.';
const projectId = 'bsdd39m4';
const dataset = 'production';
const imageBuilder = createImageUrlBuilder({ projectId, dataset });
const slugPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const h = React.createElement;

function sanityImage(source, width, height) {
  if (!source) return null;
  try {
    let image = imageBuilder.image(source).width(width).auto('format');
    if (height) image = image.height(height).fit('crop');
    return image.url();
  } catch {
    return null;
  }
}

function articleHref(value) {
  return typeof value === 'string' && /^(https?:\/\/|\/(?!\/)|mailto:|tel:)/i.test(value) ? value : null;
}

const portableComponents = {
  marks: {
    link: ({ value, children }) => {
      const href = articleHref(value?.href);
      return href ? h('a', { href }, children) : h('span', null, children);
    },
  },
  types: {
    image: ({ value }) => {
      const src = sanityImage(value, 1000);
      return src ? h('figure', null,
        h('img', { src, alt: value.alt || '', loading: 'lazy' }),
        value.caption ? h('figcaption', null, value.caption) : null) : null;
    },
  },
};

async function fetchPosts() {
  const query = '*[_type == "post" && defined(slug.current)] | order(publishedAt desc) {title, "slug": slug.current, mainImage, body, publishedAt, _updatedAt, seo, "authorName": author->name, "category": categories[0]->title}';
  const url = new URL(`https://${projectId}.api.sanity.io/v2023-05-03/data/query/${dataset}`);
  url.searchParams.set('query', query);
  try {
    const res = await fetch(url, { signal: AbortSignal.timeout(10000) });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const { result } = await res.json();
    if (!Array.isArray(result)) throw new Error('Missing post list');
    return result;
  } catch (error) {
    // Preserve the existing client router when the CMS is unavailable at build time.
    console.warn('[Journal] Sanity prerender unavailable; publishing local articles only:', error.message);
    return [];
  }
}

function dateLabel(value) {
  return new Intl.DateTimeFormat('en', { dateStyle: 'long', timeZone: 'Europe/Istanbul' }).format(new Date(value));
}

function copyPost(post) {
  const bodyText = post.body?.flatMap((block) => block.children?.map((span) => span.text || '') ?? []).join(' ') || '';
  const desc = post.seo?.metaDescription || post.description || bodyText.slice(0, 157).trim();
  const title = post.seo?.metaTitle || post.metaTitle || post.title;
  return {
    ...post,
    description: desc,
    pageTitle: /klever/i.test(title) ? title : `${title} — ${siteName}`,
    url: `${site}/blog/${post.slug}`,
    image: sanityImage(post.seo?.ogImage || post.mainImage, 1200, 630) || defaultImage,
  };
}

function renderLocalBody(post) {
  const rows = [];
  let list = null;
  for (const { type, text } of post.sections) {
    if (type === 'bullet' || type === 'number') {
      const kind = type === 'bullet' ? 'ul' : 'ol';
      if (!list || list.kind !== kind) {
        list = { kind, items: [] };
        rows.push(list);
      }
      list.items.push(text);
    } else {
      list = null;
      rows.push({ kind: type === 'h2' || type === 'h3' ? type : 'p', text });
    }
  }
  return [
    ...rows.map((row, i) => h(row.kind, { key: `section-${i}` },
      row.items ? row.items.map((text, j) => h('li', { key: j }, text)) : row.text)),
    ...(post.links ?? []).map(({ label, href }, i) => h('p', { key: `link-${i}` },
      articleHref(href) ? h('a', { href }, label) : label)),
  ];
}

function renderPage(post, posts) {
  const nav = h('nav', { 'aria-label': 'Klever Textile' },
    h('a', { href: '/' }, 'Klever Textile'), ' / ', h('a', { href: '/blog' }, 'Journal'));
  if (!post) {
    return renderToStaticMarkup(h('main', { className: 'journal-initial' }, nav,
      h('h1', null, 'Klever Journal'),
      h('p', null, 'Deep dives into luxury hospitality textiles, bespoke tailoring trends, and high-performance material innovations.'),
      h('ul', null, posts.map((item) => h('li', { key: item.slug },
        h('h2', null, h('a', { href: `/blog/${item.slug}` }, item.title)),
        h('p', null, item.description))))));
  }

  const mainImage = sanityImage(post.mainImage, 1200);
  return renderToStaticMarkup(h('main', { className: 'journal-initial' }, nav,
    h('article', null,
      h('h1', null, post.title),
      post.authorName || post.publishedAt ? h('p', null, post.authorName,
        post.authorName && post.publishedAt ? ' · ' : '',
        post.publishedAt && Number.isFinite(Date.parse(post.publishedAt))
          ? h('time', { dateTime: post.publishedAt }, dateLabel(post.publishedAt)) : null) : null,
      mainImage ? h('img', { src: mainImage, alt: post.title, width: 1200, height: 675 }) : null,
      Array.isArray(post.sections) ? renderLocalBody(post)
        : h(PortableText, { value: post.body || [], components: portableComponents, onMissingComponent: false })
    )));
}

function inject(template, { title, description, url, image, post, content }) {
  const author = post?.authorName || siteName;
  const escapeAttr = (value) => String(value).replace(/[&<>"']/g,
    (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
  const meta = (kind, name, value) =>
    [new RegExp(`<meta\\s+${kind}="${name}"[^>]*>`, 'i'), `<meta ${kind}="${name}" content="${escapeAttr(value)}" />`];
  const tags = [
    [/<title>[\s\S]*?<\/title>/i, `<title>${escapeAttr(title)}</title>`],
    [/<link\s+rel="canonical"[^>]*>/i, `<link rel="canonical" href="${escapeAttr(url)}" />`],
    meta('name', 'description', description),
    meta('name', 'author', author),
    meta('property', 'og:type', post ? 'article' : 'website'),
    meta('property', 'og:title', title),
    meta('property', 'og:description', description),
    meta('property', 'og:url', url),
    meta('property', 'og:image', image),
    meta('name', 'twitter:title', title),
    meta('name', 'twitter:description', description),
    meta('name', 'twitter:image', image),
  ];
  const updated = tags.reduce((html, [pattern, tag]) => html.replace(pattern, () => tag), template);
  const publisher = { '@type': 'Organization', name: siteName, logo: { '@type': 'ImageObject', url: `${site}/android-chrome-512x512.png` } };
  const entity = post ? {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description,
    url,
    mainEntityOfPage: { '@type': 'WebPage', '@id': url },
    image,
    inLanguage: 'en',
    datePublished: post.publishedAt || undefined,
    dateModified: post._updatedAt || post.publishedAt || undefined,
    author: { '@type': author === siteName ? 'Organization' : 'Person', name: author },
    publisher,
    articleSection: post.category || undefined,
  } : { '@context': 'https://schema.org', '@type': 'CollectionPage', name: title, description, url, publisher };
  const json = JSON.stringify(entity).replace(/</g, '\\u003c');
  // The React app replaces this initial root upon mounting. Reuse the same schema ID.
  return updated
    .replace('</head>', () => `<script id="json-ld-page" type="application/ld+json">${json}</script>
<style>.journal-initial{max-width:50rem;margin:0 auto;padding:2rem 1.25rem;color:#efe9dd;background:#1c1c1a;font:1rem/1.65 system-ui}.journal-initial h1{font:2.65rem/1.15 Georgia,serif;margin:1em 0 0.5em}.journal-initial h2{font:1.6rem/1.3 Georgia,serif;margin:1.2em 0 .35em}.journal-initial p,.journal-initial ul,.journal-initial ol{margin:.75em 0}.journal-initial ul{list-style:disc;padding-left:1.25em}.journal-initial ol{list-style:decimal;padding-left:1.25em}.journal-initial img{max-width:100%;height:auto}.journal-initial a{color:#e2c99f;text-decoration:underline}</style></head>`)
    .replace(/<div id="root"><\/div>/, () => `<div id="root">${content}</div>`);
}

const template = await fs.readFile(path.join(dist, 'index.html'), 'utf8');
if (!template.includes('<div id="root"></div>')) throw new Error('Journal prerender could not find the React root.');
const postsBySlug = new Map();
for (const post of [...localPosts, ...await fetchPosts()]) {
  if (!slugPattern.test(post.slug) || !post.title) continue;
  postsBySlug.set(post.slug, copyPost(post));
}
const posts = [...postsBySlug.values()].sort((a, b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt));
await fs.mkdir(path.join(dist, 'blog'), { recursive: true });
await fs.writeFile(path.join(dist, 'blog.html'), inject(template, {
  title: `Blog — ${siteName}`, description: blogDescription,
  url: `${site}/blog`, image: defaultImage, content: renderPage(null, posts),
}));
for (const post of posts) {
  await fs.writeFile(path.join(dist, 'blog', `${post.slug}.html`), inject(template, {
    title: post.pageTitle, description: post.description,
    url: post.url, image: post.image, post, content: renderPage(post, posts),
  }));
}
console.log(`[Journal] Prerendered the journal and ${posts.length} article pages.`);
