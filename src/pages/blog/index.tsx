import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { client, urlFor } from '../../lib/sanity';
import { localJournalPosts, mergeJournalPosts } from '../../lib/localJournal';
import { useSeo } from '../../lib/useSeo';

interface Post {
  _id: string;
  title: string;
  slug: { current: string };
  publishedAt: string;
  mainImage: Parameters<typeof urlFor>[0] | null;
  seo?: { metaDescription?: string };
  authorName?: string;
  categories?: { title: string }[];
  body?: Array<Record<string, unknown>>;
}

export default function BlogIndex() {
  const { i18n } = useTranslation();
  const isTr = i18n.language === 'tr';

  const [posts, setPosts] = useState<Post[]>(localJournalPosts);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('All');

  useSeo({ type: 'blog-list' });

  useEffect(() => {
    let isMounted = true;
    client
      .fetch<Post[]>(
        `*[_type == "post"] | order(publishedAt desc) {
          _id,
          title,
          slug,
          publishedAt,
          mainImage,
          seo,
          "authorName": author->name,
          "categories": categories[]->{ title },
          body
        }`
      )
      .then((data) => {
        if (!isMounted) return;
        setPosts(mergeJournalPosts(data || []));
        setLoading(false);
      })
      .catch((err) => {
        if (!isMounted) return;
        console.warn('Blog posts fetch error:', err);
        setLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, []);

  const allLabel = isTr ? 'Tümü' : 'All';

  // Extract unique categories
  const categories = [
    allLabel,
    ...Array.from(
      new Set(
        posts.flatMap((p) => p.categories?.map((c) => c.title) || []).filter(Boolean)
      )
    ),
  ];

  // Filter posts
  const filteredPosts = posts.filter((post) => {
    if (
      selectedCategory === allLabel ||
      selectedCategory === 'All' ||
      selectedCategory === 'Tümü'
    ) {
      return true;
    }
    return post.categories?.some((c) => c.title === selectedCategory);
  });

  const featured = filteredPosts[0];
  const remaining = filteredPosts.slice(1);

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

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: [0.25, 0.1, 0.25, 1],
      },
    },
  };

  return (
    <div className="bg-klever-primary min-h-screen text-klever-text-primary overflow-hidden">
      {/* ── Page Header ── */}
      <section className="relative pt-24 pb-16 md:pt-32 md:pb-24 overflow-hidden border-b border-klever-border/10">
        {/* Background Decorative Grid */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:14px_24px] pointer-events-none" />
        <div className="absolute top-0 right-0 w-96 h-96 bg-klever-gold-primary/5 blur-[120px] rounded-full pointer-events-none" />

        <div className="container-max px-5 md:px-8 lg:px-20 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="max-w-2xl"
          >
            <span className="eyebrow block mb-4">INSIGHTS &amp; STORIES</span>
            <h1 className="text-[44px] md:text-[60px] font-serif font-light leading-[1.1] mb-6">
              Klever <span className="italic text-klever-gold-primary">Journal</span>
            </h1>
            <p className="text-klever-text-secondary text-sm md:text-base leading-relaxed font-light max-w-lg">
              {isTr
                ? 'Hospitality tekstili, tasarım trendleri ve lüks otel konseptlerine dair derinlemesine incelemeler.'
                : 'Deep dives into luxury hospitality textiles, bespoke tailoring trends, and high-performance material innovations.'}
            </p>
          </motion.div>
        </div>
      </section>

      {/* ── Sticky Category Filter ── */}
      <div className="sticky top-16 z-40 bg-klever-primary/95 backdrop-blur-md border-b border-klever-border/10">
        <div className="container-max px-0 md:px-8 lg:px-20 py-2.5 md:py-3.5 flex items-center justify-between gap-4">
          <div className="relative w-full overflow-hidden">
            {/* Right Fade Mask for mobile scroll hint */}
            <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-10 bg-gradient-to-l from-klever-primary via-klever-primary/80 to-transparent z-10 lg:hidden" />

            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-1 px-5 md:px-0 scroll-smooth">
              {categories.map((cat) => {
                const isSelected = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    onClick={(e) => {
                      setSelectedCategory(cat);
                      e.currentTarget.scrollIntoView({
                        behavior: 'smooth',
                        inline: 'center',
                        block: 'nearest',
                      });
                    }}
                    className={`px-4 py-2 rounded-full text-[10px] md:text-[11px] uppercase tracking-[0.14em] transition-all duration-300 flex-shrink-0 font-medium whitespace-nowrap active:scale-95 ${
                      isSelected
                        ? 'bg-klever-gold-primary text-klever-text-dark font-semibold shadow-[0_2px_12px_rgba(196,169,106,0.25)] ring-1 ring-klever-gold-light/40'
                        : 'bg-klever-surface text-klever-text-secondary border border-klever-border/15 hover:border-klever-gold-primary/40 hover:text-klever-text-primary'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
              {/* Spacer so the last item can be scrolled cleanly into view */}
              <div className="w-6 flex-shrink-0 lg:hidden" aria-hidden="true" />
            </div>
          </div>

          <span className="hidden lg:inline text-[11px] text-klever-text-muted font-light uppercase tracking-wider whitespace-nowrap">
            {isTr
              ? `${filteredPosts.length} içerik bulundu`
              : `${filteredPosts.length} articles published`}
          </span>
        </div>
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-48">
          <div className="relative w-12 h-12">
            <div className="absolute inset-0 border-2 border-klever-gold-primary/20 rounded-full" />
            <div className="absolute inset-0 border-2 border-klever-gold-primary border-t-transparent rounded-full animate-spin" />
          </div>
        </div>
      ) : filteredPosts.length === 0 ? (
        <div className="container-max px-5 md:px-8 lg:px-20 py-32 text-center">
          <p className="text-klever-text-muted text-xs uppercase tracking-[0.2em]">
            {isTr ? 'Henüz bu kategoride yazı eklenmedi' : 'No articles in this category yet'}
          </p>
        </div>
      ) : (
        <div className="container-max px-5 md:px-8 lg:px-20 py-16 lg:py-24">
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedCategory}
              initial="hidden"
              animate="show"
              variants={containerVariants}
              className="space-y-16 lg:space-y-24"
            >
              {/* ── Featured Post (Cinematic Layout) ── */}
              {featured && (
                <motion.div variants={itemVariants}>
                  <Link
                    to={`/blog/${featured.slug?.current}`}
                    className="group block relative overflow-hidden bg-klever-surface border border-klever-border/10 hover:border-klever-gold-primary/30 transition-all duration-700"
                  >
                    <div className="flex flex-col lg:flex-row min-h-[420px] lg:min-h-[500px]">
                      {/* Image Area */}
                      <div className="lg:w-[60%] relative overflow-hidden min-h-[300px] lg:min-h-auto">
                        {featured.mainImage ? (
                          <img
                            src={urlFor(featured.mainImage)!.width(1200).height(800).auto('format').url()}
                            alt={featured.title}
                            className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-[1200ms] ease-out"
                          />
                        ) : (
                          <div className="absolute inset-0 bg-gradient-to-br from-klever-elevated to-klever-surface" />
                        )}
                        <div className="absolute inset-0 bg-gradient-to-t lg:bg-gradient-to-r from-klever-primary via-transparent to-transparent pointer-events-none" />
                      </div>

                      {/* Content Area */}
                      <div className="lg:w-[40%] p-8 lg:p-16 flex flex-col justify-center relative z-10 bg-klever-surface/40 backdrop-blur-sm">
                        <div className="flex items-center gap-3 mb-6">
                          <span className="eyebrow">{isTr ? 'Öne Çıkan' : 'Featured'}</span>
                          <span className="w-1.5 h-1.5 bg-klever-gold-primary rounded-full" />
                          <span className="text-[10px] uppercase tracking-widest text-klever-text-muted">
                            {getReadingTime(featured.body)}
                          </span>
                        </div>

                        {featured.categories && featured.categories.length > 0 && (
                          <div className="flex flex-wrap gap-2 mb-6">
                            {featured.categories.map((cat, i) => (
                              <span
                                key={i}
                                className="text-[9px] uppercase tracking-widest text-klever-gold-primary/80 border border-klever-gold-primary/20 px-2 py-0.5"
                              >
                                {cat.title}
                              </span>
                            ))}
                          </div>
                        )}

                        <h2 className="text-2xl lg:text-4xl font-serif font-light text-klever-text-primary leading-tight mb-6 group-hover:text-klever-gold-primary transition-colors duration-300">
                          {featured.title}
                        </h2>

                        {featured.seo?.metaDescription && (
                          <p className="text-sm text-klever-text-secondary leading-relaxed mb-8 line-clamp-3 font-light">
                            {featured.seo.metaDescription}
                          </p>
                        )}

                        <div className="mt-auto pt-6 border-t border-klever-border/10 flex items-center justify-between">
                          <div className="text-[10px] uppercase tracking-widest text-klever-text-muted flex items-center gap-2">
                            {featured.authorName && (
                              <span className="text-klever-text-secondary">{featured.authorName}</span>
                            )}
                            {featured.publishedAt && (
                              <>
                                <span className="opacity-40">•</span>
                                <span>
                                  {new Date(featured.publishedAt).toLocaleDateString(
                                    isTr ? 'tr-TR' : 'en-US',
                                    {
                                      year: 'numeric',
                                      month: 'long',
                                      day: 'numeric',
                                    }
                                  )}
                                </span>
                              </>
                            )}
                          </div>
                          <span className="text-klever-gold-primary text-[10px] uppercase tracking-widest font-medium group-hover:tracking-[0.2em] transition-all duration-300">
                            {isTr ? 'Yazıyı Oku →' : 'Read Article →'}
                          </span>
                        </div>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              )}

              {/* ── Magazine Grid Layout ── */}
              {remaining.length > 0 && (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {remaining.map((post, index) => {
                    const isLargeCard = index % 5 === 0 || index % 5 === 3;
                    return (
                      <motion.div
                        key={post._id}
                        variants={itemVariants}
                        className={`${isLargeCard ? 'lg:col-span-2' : 'lg:col-span-1'}`}
                      >
                        <Link
                          to={`/blog/${post.slug?.current}`}
                          className="group flex flex-col h-full bg-klever-surface border border-klever-border/10 hover:border-klever-gold-primary/20 transition-all duration-500 overflow-hidden"
                        >
                          {/* Image */}
                          <div
                            className={`relative overflow-hidden bg-klever-elevated ${
                              isLargeCard ? 'h-64 lg:h-80' : 'h-60'
                            }`}
                          >
                            {post.mainImage ? (
                              <img
                                src={urlFor(post.mainImage)!.width(800).height(500).auto('format').url()}
                                alt={post.title}
                                loading="lazy"
                                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-[1000ms] ease-out"
                              />
                            ) : (
                              <div className="absolute inset-0 flex items-center justify-center">
                                <span className="text-klever-text-disabled text-[10px] uppercase tracking-widest">
                                  {isTr ? 'Görsel Yok' : 'No Image'}
                                </span>
                              </div>
                            )}

                            {/* Tags */}
                            <div className="absolute top-4 left-4 flex flex-wrap gap-1.5 z-10">
                              {post.categories && post.categories[0] && (
                                <span className="text-[9px] uppercase tracking-[0.15em] text-klever-text-primary bg-klever-surface/90 px-3 py-1 font-medium backdrop-blur-sm border border-klever-border/15">
                                  {post.categories[0].title}
                                </span>
                              )}
                              <span className="text-[9px] uppercase tracking-[0.15em] bg-klever-gold-primary/95 text-klever-text-dark px-3 py-1 font-medium">
                                {getReadingTime(post.body)}
                              </span>
                            </div>
                          </div>

                          {/* Content */}
                          <div className="flex flex-col flex-1 p-8">
                            <h3 className="text-xl font-serif font-light text-klever-text-primary leading-snug mb-4 group-hover:text-klever-gold-primary transition-colors duration-300">
                              {post.title}
                            </h3>

                            {post.seo?.metaDescription && (
                              <p className="text-[13px] text-klever-text-secondary leading-relaxed font-light line-clamp-3 mb-6">
                                {post.seo.metaDescription}
                              </p>
                            )}

                            <div className="mt-auto pt-5 border-t border-klever-border/10 flex items-center justify-between">
                              <span className="text-[10px] text-klever-text-muted uppercase tracking-wider font-light">
                                {post.publishedAt
                                  ? new Date(post.publishedAt).toLocaleDateString(
                                      isTr ? 'tr-TR' : 'en-US',
                                      {
                                        month: 'long',
                                        day: 'numeric',
                                        year: 'numeric',
                                      }
                                    )
                                  : ''}
                              </span>
                              <span className="text-klever-gold-primary text-[10px] uppercase tracking-widest font-medium group-hover:tracking-[0.18em] transition-all duration-300">
                                {isTr ? 'Oku →' : 'Read →'}
                              </span>
                            </div>
                          </div>
                        </Link>
                      </motion.div>
                    );
                  })}
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      )}

      {/* ── Call To Action Band ── */}
      <section className="bg-klever-gold-primary text-klever-text-dark relative overflow-hidden py-20 lg:py-28">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-white/10 via-transparent to-transparent pointer-events-none" />
        <div className="container-max px-5 md:px-8 lg:px-20 text-center relative z-10">
          <span className="text-[10px] uppercase tracking-[0.2em] text-klever-text-dark/80 block mb-4">
            {isTr ? 'İLETİŞİMDE KALIN' : 'STAY INFORMED'}
          </span>
          <h2 className="text-3xl md:text-5xl font-serif font-light leading-tight mb-6 max-w-2xl mx-auto">
            {isTr ? (
              <>
                Gelişmelerden ve Yeni Koleksiyonlardan{' '}
                <span className="italic font-serif">İlk Siz Haberdar Olun</span>
              </>
            ) : (
              <>
                Be the First to Discover{' '}
                <span className="italic font-serif">New Collections &amp; Insights</span>
              </>
            )}
          </h2>
          <p className="text-sm text-klever-text-dark/70 max-w-md mx-auto mb-10 font-light leading-relaxed">
            {isTr
              ? 'Klever Textile tasarım atölyesinden en son haberler, yenilikçi kumaş teknolojileri ve özel yayınlar.'
              : 'The latest insights from the Klever Textile design studio, innovative fabric technologies, and exclusive releases.'}
          </p>

          <div className="flex flex-col sm:flex-row justify-center items-center gap-4 max-w-md mx-auto">
            <input
              type="email"
              aria-label={isTr ? 'E-posta Adresiniz' : 'Your Email Address'}
              placeholder={isTr ? 'E-posta Adresiniz' : 'Your Email Address'}
              className="w-full px-5 py-3.5 bg-klever-surface text-klever-text-primary border border-klever-border/20 focus:border-klever-text-dark focus:outline-none text-xs placeholder-klever-text-muted transition-colors"
            />
            <button className="w-full sm:w-auto bg-klever-text-dark text-klever-gold-primary px-8 py-3.5 uppercase tracking-button text-[11px] font-medium hover:bg-klever-primary hover:text-klever-text-primary transition-colors duration-300 whitespace-nowrap">
              {isTr ? 'Abone Ol' : 'Subscribe'}
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
