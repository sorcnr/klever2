import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { client, urlFor } from '../../lib/sanity';
import { localJournalPosts } from '../../lib/localJournal';
import { useSeo } from '../../lib/useSeo';
import { PortableText, PortableTextComponents } from '@portabletext/react';
import ReadingProgress from '../../components/ReadingProgress';

interface Post {
  _id: string;
  title: string;
  mainImage: Parameters<typeof urlFor>[0] | null;
  body: Array<Record<string, unknown>>;
  publishedAt: string;
  _updatedAt?: string;
  slug: { current: string };
  seo?: {
    metaTitle?: string;
    metaDescription?: string;
    metaKeywords?: string[];
    ogImage?: Parameters<typeof urlFor>[0];
  };
  authorName?: string;
  authorImage?: Parameters<typeof urlFor>[0];
  categories?: { title: string }[];
}

const portableTextComponents: PortableTextComponents = {
  types: {
    image: ({ value }) => {
      const imageUrl = urlFor(value);
      if (!imageUrl) return null;
      return (
        <figure className="my-10 border border-klever-border/10 bg-klever-surface/50 p-2 md:p-4 text-center">
          <img
            src={imageUrl.width(1000).auto('format').url()}
            alt={value.alt || ''}
            loading="lazy"
            className="w-full h-auto max-h-[850px] object-contain mx-auto"
          />
          {value.caption && (
            <figcaption className="mt-3 text-center text-[10px] uppercase tracking-[0.15em] text-klever-text-muted">
              {value.caption}
            </figcaption>
          )}
        </figure>
      );
    },
  },
  block: {
    normal: ({ children }) => (
      <p className="text-[15px] md:text-[16px] text-klever-text-secondary leading-[1.85] mb-6 font-light font-sans">
        {children}
      </p>
    ),
    h2: ({ children }) => {
      const text = Array.isArray(children)
        ? children.join('')
        : typeof children === 'string'
        ? children
        : '';
      const id = text ? text.toLowerCase().replace(/[^a-z0-9]+/g, '-') : undefined;
      return (
        <h2
          id={id}
          className="text-2xl lg:text-3xl font-serif font-light text-klever-text-primary mt-12 mb-5 leading-tight scroll-mt-24"
        >
          {children}
        </h2>
      );
    },
    h3: ({ children }) => (
      <h3 className="text-xl font-serif font-light text-klever-text-primary mt-10 mb-4">
        {children}
      </h3>
    ),
    blockquote: ({ children }) => (
      <blockquote className="border-l-2 border-klever-gold-primary bg-gradient-to-r from-klever-surface/50 to-transparent pl-6 pr-4 py-5 my-8 italic text-klever-text-secondary text-lg leading-relaxed font-light">
        {children}
      </blockquote>
    ),
  },
  marks: {
    strong: ({ children }) => (
      <strong className="font-medium text-klever-text-primary">{children}</strong>
    ),
    link: ({ value, children }) => {
      const href = value?.href || '';
      const isSafe = /^(https?:\/\/|\/|mailto:|tel:)/i.test(href);
      if (!isSafe) {
        return <span className="text-klever-gold-primary font-medium">{children}</span>;
      }
      return (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="text-klever-gold-primary underline underline-offset-4 hover:text-klever-gold-light transition-colors font-medium"
        >
          {children}
        </a>
      );
    },
  },
  list: {
    bullet: ({ children }) => (
      <ul className="list-none space-y-3 my-6 pl-0">{children}</ul>
    ),
    number: ({ children }) => (
      <ol className="list-decimal list-inside space-y-3 my-6 text-klever-text-secondary text-[15px]">
        {children}
      </ol>
    ),
  },
  listItem: {
    bullet: ({ children }) => (
      <li className="flex items-start gap-3 text-[15px] md:text-[16px] text-klever-text-secondary font-light">
        <span className="mt-2.5 w-1.5 h-1.5 bg-klever-gold-primary flex-shrink-0 rounded-full" />
        <div>{children}</div>
      </li>
    ),
  },
};

export default function BlogPost() {
  const { slug } = useParams<{ slug: string }>();
  const { i18n } = useTranslation();
  const isTr = i18n.language === 'tr';

  const localPost = localJournalPosts.find((item) => item.slug.current === slug);
  const [post, setPost] = useState<Post | null>(localPost ?? null);
  const [relatedPosts, setRelatedPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(!localPost);
  const [copied, setCopied] = useState(false);

  // SEO hook — generates metadata for each post dynamically
  useSeo(
    post && post.slug.current === slug
      ? {
          type: 'blog-post',
          title: post.seo?.metaTitle || post.title,
          description: post.seo?.metaDescription || '',
          keywords: post.seo?.metaKeywords || [],
          slug,
          publishedAt: post.publishedAt,
          updatedAt: post._updatedAt,
          mainImage: post.seo?.ogImage ?? post.mainImage ?? undefined,
          authorName: post.authorName,
          categories: post.categories,
        }
      : loading ? null : { type: 'blog-list' }
  );

  useEffect(() => {
    if (!slug) return;
    let isMounted = true;
    setPost(localPost ?? null);
    setLoading(!localPost);

    client
      .fetch<Post>(
        `*[_type == "post" && slug.current == $slug][0]{
          _id,
          title,
          slug,
          mainImage,
          body,
          publishedAt,
          _updatedAt,
          seo,
          "authorName": author->name,
          "authorImage": author->image,
          "categories": categories[]->{ title }
        }`,
        { slug }
      )
      .then((data) => {
        if (!isMounted) return;
        const activePost = data ?? localPost;
        setPost(activePost ?? null);
        setLoading(false);

        // Fetch related posts matching current categories
        const currentCategories = activePost?.categories?.map((c) => c.title) || [];
        if (currentCategories.length > 0) {
          client
            .fetch<Post[]>(
              `*[_type == "post" && slug.current != $slug && count((categories[]->title)[@ in $categories]) > 0] | order(publishedAt desc)[0...3] {
                _id,
                title,
                slug,
                publishedAt,
                mainImage,
                "authorName": author->name,
                "categories": categories[]->{ title },
                body
              }`,
              { slug, categories: currentCategories }
            )
            .then((res) => {
              if (isMounted) setRelatedPosts(res);
            })
            .catch((err) => {
              console.warn('Related posts fetch error:', err);
            });
        } else {
          // Fallback to latest 3
          client
            .fetch<Post[]>(
              `*[_type == "post" && slug.current != $slug] | order(publishedAt desc)[0...3] {
                _id,
                title,
                slug,
                publishedAt,
                mainImage,
                "authorName": author->name,
                "categories": categories[]->{ title },
                body
              }`,
              { slug }
            )
            .then((res) => {
              if (isMounted) setRelatedPosts(res);
            })
            .catch((err) => {
              console.warn('Latest posts fallback fetch error:', err);
            });
        }
      })
      .catch((err) => {
        if (!isMounted) return;
        console.warn('Post fetch error:', err);
        setLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, [slug, localPost]);

  // Extract Table of Contents from h2 headers in body
  const toc =
    post?.body
      ?.filter((block) => {
        const b = block as { _type?: string; style?: string };
        return b._type === 'block' && b.style === 'h2';
      })
      ?.map((block) => {
        const b = block as { children?: Array<{ text?: string }> };
        const text = b.children?.map((c) => c.text || '').join('') || '';
        const id = text.toLowerCase().replace(/[^a-z0-9]+/g, '-');
        return { text, id };
      }) || [];

  // Helper to calculate reading time
  const getReadingTime = (body: Array<Record<string, unknown>> | undefined) => {
    if (!body) return isTr ? '3 dk okuma' : '3 min read';
    const text = body
      .map((block) => {
        const b = block as { _type?: string; children?: Array<{ text?: string }> };
        if (b._type !== 'block' || !b.children) return '';
        return b.children.map((c) => c.text || '').join(' ');
      })
      .join(' ');
    const words = text.split(/\s+/).length;
    const minutes = Math.max(1, Math.ceil(words / 200));
    return isTr ? `${minutes} dk okuma` : `${minutes} min read`;
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-klever-primary">
        <div className="relative w-10 h-10">
          <div className="absolute inset-0 border-2 border-klever-gold-primary/20 rounded-full" />
          <div className="absolute inset-0 border-2 border-klever-gold-primary border-t-transparent rounded-full animate-spin" />
        </div>
      </div>
    );
  }

  if (!post) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-klever-primary">
        <div className="text-center">
          <p className="text-klever-text-muted text-[11px] uppercase tracking-[0.2em] mb-6">
            {isTr ? 'Yazı Bulunamadı' : 'Article Not Found'}
          </p>
          <Link to="/blog" className="btn-secondary">
            {isTr ? 'Bloga Dön' : 'Back to Journal'}
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-klever-primary min-h-screen text-klever-text-primary">
      {/* Scroll Progress Bar */}
      <ReadingProgress />

      {/* ── Hero Image & Background ── */}
      <section className="relative w-full h-[60vh] lg:h-[70vh] overflow-hidden bg-klever-elevated">
        {post.mainImage ? (
          <img
            src={urlFor(post.mainImage)!.width(1600).height(900).auto('format').url()}
            alt={post.title}
            className="absolute inset-0 w-full h-full object-cover"
          />
        ) : (
          <div className="absolute inset-0 bg-gradient-to-br from-klever-elevated to-klever-primary" />
        )}
        <div className="absolute inset-0 bg-gradient-to-b from-klever-primary/20 via-klever-primary/60 to-klever-primary" />
      </section>

      {/* ── Main Container (2 Column Layout) ── */}
      <div className="container-max px-5 md:px-8 lg:px-20 -mt-32 relative z-10 pb-24">
        {/* Article Wrapper */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_300px] gap-12 lg:gap-16">
          {/* Left Column: Post Header & Content */}
          <article className="bg-klever-surface/40 backdrop-blur-md border border-klever-border/10 p-8 md:p-12 lg:p-16">
            {/* Breadcrumbs */}
            <div className="pb-6 border-b border-klever-border/10 mb-8 flex items-center gap-2 text-[10px] uppercase tracking-[0.15em] text-klever-text-muted">
              <Link to="/" className="hover:text-klever-gold-primary transition-colors">
                {isTr ? 'Ana Sayfa' : 'Home'}
              </Link>
              <span>›</span>
              <Link to="/blog" className="hover:text-klever-gold-primary transition-colors">
                Journal
              </Link>
              <span>›</span>
              <span className="text-klever-text-disabled truncate max-w-[150px] md:max-w-[300px]">
                {post.title}
              </span>
            </div>

            {/* Categories & Reading Time */}
            <div className="flex flex-wrap items-center gap-3 mb-6">
              {post.categories &&
                post.categories.map((cat, i) => (
                  <span
                    key={i}
                    className="text-[9px] uppercase tracking-widest text-klever-gold-primary border border-klever-gold-primary/30 px-2.5 py-0.5"
                  >
                    {cat.title}
                  </span>
                ))}
              <span className="text-[10px] uppercase tracking-widest text-klever-text-muted">
                {getReadingTime(post.body)}
              </span>
            </div>

            {/* Title */}
            <h1 className="text-3xl md:text-4xl lg:text-[44px] font-serif font-light leading-[1.15] text-klever-text-primary mb-8">
              {post.title}
            </h1>

            {/* Author Meta */}
            <div className="flex items-center gap-4 pb-8 border-b border-klever-border/10 mb-10">
              {post.authorImage && urlFor(post.authorImage) && (
                <img
                  src={urlFor(post.authorImage)!.width(96).height(96).auto('format').url()}
                  alt={post.authorName}
                  loading="lazy"
                  className="w-11 h-11 rounded-full object-cover border border-klever-border/15"
                />
              )}
              <div>
                {post.authorName && (
                  <p className="text-[11px] text-klever-text-primary font-medium uppercase tracking-wider">
                    {post.authorName}
                  </p>
                )}
                {post.publishedAt && (
                  <p className="text-[10px] text-klever-text-muted tracking-wider">
                    {new Date(post.publishedAt).toLocaleDateString(
                      isTr ? 'tr-TR' : 'en-US',
                      {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric',
                      }
                    )}
                  </p>
                )}
              </div>
            </div>

            {/* Body */}
            <div className="prose dark:prose-invert max-w-none">
              <PortableText value={post.body} components={portableTextComponents} />
            </div>

            {/* Footer */}
            <div className="mt-16 pt-8 border-t border-klever-border/10 flex items-center justify-between">
              <Link
                to="/blog"
                className="group flex items-center gap-2 text-[10px] uppercase tracking-widest font-medium text-klever-gold-primary"
              >
                <span className="group-hover:-translate-x-1 transition-transform">←</span>{' '}
                {isTr ? 'Tüm Yazılar' : 'All Articles'}
              </Link>
              <span className="text-[10px] uppercase tracking-widest text-klever-text-disabled">
                Klever Journal
              </span>
            </div>
          </article>

          {/* Right Column: Sticky Sidebar */}
          <aside className="space-y-8 lg:sticky lg:top-32 h-fit">
            {/* Table of Contents */}
            {toc.length > 0 && (
              <div className="bg-klever-surface border border-klever-border/10 p-6 lg:p-8">
                <h4 className="text-[10px] uppercase tracking-[0.2em] text-klever-gold-primary mb-4 font-medium">
                  {isTr ? 'BU YAZIDA' : 'IN THIS ARTICLE'}
                </h4>
                <ul className="space-y-3">
                  {toc.map((item) => (
                    <li key={item.id}>
                      <a
                        href={`#${item.id}`}
                        onClick={(e) => {
                          e.preventDefault();
                          document.getElementById(item.id)?.scrollIntoView({ behavior: 'smooth' });
                        }}
                        className="text-xs text-klever-text-secondary hover:text-klever-gold-primary transition-colors leading-normal block font-light"
                      >
                        {item.text}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Author Profile */}
            {post.authorName && (
              <div className="bg-klever-surface border border-klever-border/10 p-6 lg:p-8">
                <div className="flex items-center gap-4 mb-4">
                  {post.authorImage && urlFor(post.authorImage) && (
                    <img
                      src={urlFor(post.authorImage)!.width(80).height(80).auto('format').url()}
                      alt={post.authorName}
                      loading="lazy"
                      className="w-10 h-10 rounded-full object-cover border border-klever-border/15"
                    />
                  )}
                  <div>
                    <span className="text-[9px] uppercase tracking-widest text-klever-gold-primary block">
                      {isTr ? 'YAZAR' : 'AUTHOR'}
                    </span>
                    <h5 className="text-sm font-medium text-klever-text-primary">
                      {post.authorName}
                    </h5>
                  </div>
                </div>
                <p className="text-xs text-klever-text-secondary font-light leading-relaxed">
                  {isTr
                    ? 'Klever Textile tasarım atölyesi, tekstil mühendisliği ve lüks personel giyim uzmanları.'
                    : 'The master tailors, textile engineers, and styling directors at Klever Atelier.'}
                </p>
              </div>
            )}

            {/* Share / Tools */}
            <div className="bg-klever-surface border border-klever-border/10 p-6 lg:p-8">
              <h4 className="text-[10px] uppercase tracking-[0.2em] text-klever-gold-primary mb-4 font-medium">
                {isTr ? 'PAYLAŞ' : 'SHARE'}
              </h4>
              <div className="flex flex-wrap gap-2.5">
                <button
                  onClick={handleCopyLink}
                  className="px-4 py-2 border border-klever-border/15 text-klever-text-secondary text-[10px] uppercase tracking-wider hover:border-klever-gold-primary hover:text-klever-gold-primary transition-all duration-300 w-full text-center"
                >
                  {copied ? (isTr ? 'Kopyalandı!' : 'Copied!') : (isTr ? 'Bağlantıyı Kopyala' : 'Copy Link')}
                </button>
                <a
                  href={`https://api.whatsapp.com/send?text=${encodeURIComponent(post.title + ' ' + window.location.href)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-2 border border-klever-border/15 text-klever-text-secondary text-[10px] uppercase tracking-wider hover:border-klever-gold-primary hover:text-klever-gold-primary transition-all duration-300 flex-1 text-center"
                >
                  WhatsApp
                </a>
                <a
                  href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(window.location.href)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-2 border border-klever-border/15 text-klever-text-secondary text-[10px] uppercase tracking-wider hover:border-klever-gold-primary hover:text-klever-gold-primary transition-all duration-300 flex-1 text-center"
                >
                  LinkedIn
                </a>
                <a
                  href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(window.location.href)}&text=${encodeURIComponent(post.title)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-2 border border-klever-border/15 text-klever-text-secondary text-[10px] uppercase tracking-wider hover:border-klever-gold-primary hover:text-klever-gold-primary transition-all duration-300 flex-1 text-center"
                >
                  X
                </a>
              </div>
            </div>
          </aside>
        </div>

        {/* ── Related Posts Section ── */}
        {relatedPosts.length > 0 && (
          <section className="mt-24 pt-16 border-t border-klever-border/10">
            <div className="flex items-end justify-between mb-12">
              <div>
                <span className="eyebrow block mb-3">
                  {isTr ? 'DEVAMINI OKUYUN' : 'CONTINUE READING'}
                </span>
                <h3 className="text-2xl md:text-3xl font-serif font-light text-klever-text-primary">
                  {isTr ? (
                    <>
                      İlgili <span className="italic text-klever-gold-primary">Yazılar</span>
                    </>
                  ) : (
                    <>
                      Related <span className="italic text-klever-gold-primary">Articles</span>
                    </>
                  )}
                </h3>
              </div>
              <Link
                to="/blog"
                className="text-[11px] uppercase tracking-widest text-klever-gold-primary font-medium hover:tracking-[0.18em] transition-all duration-300"
              >
                {isTr ? 'Tüm Blog →' : 'Explore All →'}
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {relatedPosts.map((rPost) => (
                <Link
                  key={rPost._id}
                  to={`/blog/${rPost.slug?.current}`}
                  className="group flex flex-col bg-klever-surface border border-klever-border/10 hover:border-klever-gold-primary/20 transition-all duration-500 overflow-hidden"
                >
                  <div className="relative h-56 overflow-hidden bg-klever-elevated">
                    {rPost.mainImage ? (
                      <img
                        src={urlFor(rPost.mainImage)!.width(600).height(400).auto('format').url()}
                        alt={rPost.title}
                        loading="lazy"
                        className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                    ) : (
                      <div className="absolute inset-0 flex items-center justify-center">
                        <span className="text-klever-text-disabled text-[10px] uppercase tracking-widest">
                          {isTr ? 'Görsel Yok' : 'No Image'}
                        </span>
                      </div>
                    )}
                    {rPost.categories && rPost.categories[0] && (
                      <span className="absolute top-4 left-4 text-[9px] uppercase tracking-widest text-klever-text-primary bg-klever-surface/90 px-2.5 py-1 font-medium border border-klever-border/15">
                        {rPost.categories[0].title}
                      </span>
                    )}
                  </div>
                  <div className="flex flex-col flex-1 p-6">
                    <h4 className="text-lg font-serif font-light text-klever-text-primary mb-3 leading-snug group-hover:text-klever-gold-primary transition-colors duration-300">
                      {rPost.title}
                    </h4>
                    <div className="mt-auto pt-4 border-t border-klever-border/10 flex items-center justify-between text-[10px] text-klever-text-muted uppercase">
                      <span>
                        {rPost.publishedAt
                          ? new Date(rPost.publishedAt).toLocaleDateString(
                              isTr ? 'tr-TR' : 'en-US',
                              {
                                month: 'short',
                                day: 'numeric',
                                year: 'numeric',
                              }
                            )
                          : ''}
                      </span>
                      <span className="text-klever-gold-primary font-medium group-hover:translate-x-1 transition-transform">
                        →
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
