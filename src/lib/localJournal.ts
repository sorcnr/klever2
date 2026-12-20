import items from './localJournalPosts.json';

export const localJournalPosts = items.map((item) => ({
  _id: `local-journal-${item.slug}`,
  title: item.title,
  slug: { current: item.slug },
  mainImage: null,
  publishedAt: item.publishedAt,
  authorName: item.authorName,
  seo: { metaTitle: item.metaTitle, metaDescription: item.description },
  categories: item.category ? [{ title: item.category }] : [],
  body: [
    ...item.sections.map(({ type, text }, index) => ({
      _key: `section-${index}`,
      _type: 'block',
      style: type === 'h2' || type === 'h3' ? type : 'normal',
      ...((type === 'bullet' || type === 'number') && { listItem: type, level: 1 }),
      markDefs: [],
      children: [{ _type: 'span', _key: `text-${index}`, text, marks: [] }],
    })),
    ...(item.links ?? []).map(({ label, href }, index) => ({
      _key: `link-${index}`,
      _type: 'block',
      style: 'normal',
      markDefs: [{ _type: 'link', _key: `href-${index}`, href }],
      children: [{ _type: 'span', _key: `label-${index}`, text: label, marks: [`href-${index}`] }],
    })),
  ] as Array<Record<string, unknown>>,
}));

export function mergeJournalPosts<T extends { slug: { current: string }; publishedAt: string }>(
  published: T[],
) {
  const known = new Set(published.map((post) => post.slug?.current));
  return [...published, ...localJournalPosts.filter((post) => !known.has(post.slug.current))]
    .sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime());
}
