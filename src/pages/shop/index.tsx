import { useState, useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { MagnifyingGlassIcon, FunnelIcon, TruckIcon, ShieldCheckIcon } from '@heroicons/react/24/outline';
import { fallbackProducts } from '../../data/shopProducts';
import { productService } from '../../services/productService';
import { Product } from '../../types/shop';
import { ProductCard } from '../../components/shop/ProductCard';
import { useTranslation } from 'react-i18next';
import { useSeo } from '../../lib/useSeo';

export default function ShopIndex() {
  useSeo({ type: 'shop-list' });
  const { t, i18n } = useTranslation();
  const [products, setProducts] = useState<Product[]>(fallbackProducts);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc'>('featured');

  useEffect(() => {
    let isMounted = true;
    productService
      .getProducts()
      .then((data) => {
        if (!isMounted) return;
        if (data && data.length > 0) {
          setProducts(data);
        }
      })
      .catch((err) => {
        if (!isMounted) return;
        console.warn('Failed to load products from service:', err);
      })
      .finally(() => {
        if (isMounted) setLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, []);

  const categories = [
    { id: 'all', label: t('shop.categories.all') },
    { id: 'kitchen', label: t('shop.categories.kitchen') },
    { id: 'hotel', label: t('shop.categories.hotel') },
    { id: 'spa', label: t('shop.categories.spa') },
    { id: 'corporate', label: t('shop.categories.corporate') },
  ];

  const filteredProducts = useMemo(() => {
    return products
      .filter((product) => {
        const matchesCategory =
          selectedCategory === 'all' || product.category === selectedCategory;
        const matchesSearch =
          searchQuery.trim() === '' ||
          product.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          product.description.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesCategory && matchesSearch;
      })
      .sort((a, b) => {
        if (sortBy === 'price-asc') return a.price - b.price;
        if (sortBy === 'price-desc') return b.price - a.price;
        return 0;
      });
  }, [products, selectedCategory, searchQuery, sortBy]);

  return (
    <div className="min-h-screen bg-klever-primary text-klever-text-primary pb-24 transition-colors duration-300">
      {/* Hero Banner */}
      <section className="relative pt-28 pb-16 px-5 md:px-8 lg:px-20 border-b border-klever-border/10 bg-gradient-to-b from-klever-void to-klever-primary">
        <div className="container-max">
          <div className="max-w-3xl">
            <span className="text-xs uppercase tracking-widest text-klever-gold-primary font-mono block mb-3">
              {t('shop.index.tagline')}
            </span>
            <h1 className="text-3xl md:text-5xl font-serif text-klever-text-primary dark:text-white font-light mb-4 tracking-tight leading-tight">
              {i18n.language === 'tr' ? (
                <>
                  Seçkin Hospitality &amp;{' '}
                  <span className="italic text-klever-gold-primary">
                    Kurumsal Tekstil Koleksiyonu
                  </span>
                </>
              ) : i18n.language === 'de' ? (
                <>
                  Exklusive Hospitality- &amp;{' '}
                  <span className="italic text-klever-gold-primary">
                    Unternehmenstextil-Kollektion
                  </span>
                </>
              ) : i18n.language === 'es' ? (
                <>
                  Exclusiva Colección Textil para{' '}
                  <span className="italic text-klever-gold-primary">
                    Hostelería y Empresas
                  </span>
                </>
              ) : i18n.language === 'ru' ? (
                <>
                  Эксклюзивная коллекция текстиля для{' '}
                  <span className="italic text-klever-gold-primary">
                    отелей и бизнеса
                  </span>
                </>
              ) : i18n.language === 'ar' ? (
                <>
                  مجموعة منسوجات الضيافة{' '}
                  <span className="italic text-klever-gold-primary">
                    والشركات الراقية
                  </span>
                </>
              ) : (
                <>
                  Premium Hospitality &amp;{' '}
                  <span className="italic text-klever-gold-primary">
                    Corporate Textile Collection
                  </span>
                </>
              )}
            </h1>
            <p className="text-sm md:text-base text-klever-text-secondary leading-relaxed font-sans">
              {t('shop.index.heroDesc')}
            </p>
          </div>

          {/* Quick Features */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-8 pt-8 border-t border-klever-border/10 text-xs">
            <div className="flex items-center gap-2">
              <span className="text-klever-gold-primary">✦</span>
              <span className="text-klever-text-secondary">{t('shop.index.feature1')}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-klever-gold-primary">✦</span>
              <span className="text-klever-text-secondary">{t('shop.index.feature2')}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-klever-gold-primary">✦</span>
              <span className="text-klever-text-secondary">{t('shop.index.feature3')}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-klever-gold-primary">✦</span>
              <span className="text-klever-text-secondary">{t('shop.index.feature4')}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Catalog Main Container */}
      <main className="container-max px-5 md:px-8 lg:px-20 pt-8">
        {/* Top utility links: Sipariş Takibi & Yönetici Paneli */}
        <div className="flex items-center justify-between pb-4 mb-4 border-b border-klever-border/10 text-xs">
          <Link
            to="/shop/track"
            className="flex items-center gap-1.5 text-klever-gold-primary hover:text-klever-gold-light transition-colors font-mono text-[11px] tracking-wider"
          >
            <TruckIcon className="w-4 h-4" />
            <span>Siparişini Canlı Takip Et</span>
          </Link>

          <Link
            to="/admin"
            className="flex items-center gap-1.5 text-klever-text-muted hover:text-klever-gold-primary transition-colors text-[11px] font-mono"
          >
            <ShieldCheckIcon className="w-3.5 h-3.5" />
            <span>Yönetici Paneli</span>
          </Link>
        </div>

        {/* Filters & Search Bar */}
        <div className="flex flex-col gap-6 pb-8 border-b border-klever-border/10">
          {/* Category Tabs: Full width, spacious, no clipping */}
          <div className="relative -mx-5 w-[calc(100%+2.5rem)] md:mx-0 md:w-full overflow-hidden">
            <div className="flex items-center md:flex-wrap gap-2 sm:gap-2.5 overflow-x-auto no-scrollbar py-1 px-5 md:px-0 scroll-smooth">
              {categories.map((cat) => {
                const isSelected = selectedCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    onClick={(e) => {
                      setSelectedCategory(cat.id);
                      e.currentTarget.scrollIntoView({
                        behavior: 'smooth',
                        inline: 'center',
                        block: 'nearest',
                      });
                    }}
                    className={`px-4 sm:px-5 py-2 sm:py-2.5 rounded-full text-[10px] sm:text-[11px] uppercase tracking-[0.14em] transition-all duration-300 flex-shrink-0 font-medium whitespace-nowrap active:scale-95 ${
                      isSelected
                        ? 'bg-klever-gold-primary text-klever-text-dark font-semibold shadow-[0_2px_12px_rgba(196,169,106,0.25)] ring-1 ring-klever-gold-light/40'
                        : 'bg-klever-surface text-klever-text-secondary border border-klever-border/10 hover:border-klever-gold-primary/40 hover:text-klever-text-primary'
                    }`}
                  >
                    {cat.label}
                  </button>
                );
              })}
              {/* Spacer on mobile so the last item can be scrolled cleanly into view */}
              <div className="w-5 flex-shrink-0 md:hidden" aria-hidden="true" />
            </div>
          </div>

          {/* Sub-bar / Controls: Product Count + Search + Sort */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-1">
            {/* Product Count Indicator */}
            <div className="text-[11px] sm:text-xs uppercase tracking-wider text-klever-text-muted font-mono font-medium">
              {filteredProducts.length === 1
                ? t('shop.index.singleProductCount', { count: filteredProducts.length, defaultValue: '1 Ürün Listeleniyor' })
                : t('shop.index.productsCount', { count: filteredProducts.length, defaultValue: `${filteredProducts.length} Ürün Listeleniyor` })
              }
            </div>

            {/* Search & Sort Controls */}
            <div className="flex items-center gap-3">
              {/* Search */}
              <div className="relative flex-1 sm:w-64">
                <MagnifyingGlassIcon className="w-4 h-4 text-klever-text-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  aria-label={t('shop.index.searchPlaceholder')}
                  placeholder={t('shop.index.searchPlaceholder')}
                  className="w-full bg-klever-surface border border-klever-border/15 rounded-full pl-9 pr-4 py-2 text-xs text-klever-text-primary placeholder-klever-text-muted focus:outline-none focus:border-klever-gold-primary transition-colors"
                />
              </div>

              {/* Sort Dropdown */}
              <div className="relative">
                <select
                  value={sortBy}
                  aria-label={t('shop.sort.featured')}
                  onChange={(e) => setSortBy(e.target.value as 'featured' | 'price-asc' | 'price-desc')}
                  className="bg-klever-surface border border-klever-border/15 rounded-full px-4 py-2 text-xs text-klever-text-secondary focus:outline-none focus:border-klever-gold-primary cursor-pointer transition-colors"
                >
                  <option value="featured" className="bg-klever-surface text-klever-text-primary">
                    {t('shop.sort.featured')}
                  </option>
                  <option value="price-asc" className="bg-klever-surface text-klever-text-primary">
                    {t('shop.sort.priceAsc')}
                  </option>
                  <option value="price-desc" className="bg-klever-surface text-klever-text-primary">
                    {t('shop.sort.priceDesc')}
                  </option>
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Products Grid */}
        <div className="pt-8">
          {loading ? (
            <div className="shop-masonry-grid">
              {[...Array(6)].map((_, i) => (
                <div
                  key={i}
                  className="shop-masonry-item bg-klever-surface animate-pulse rounded-sm"
                  style={{ height: i % 3 === 0 ? '380px' : i % 3 === 1 ? '460px' : '410px' }}
                />
              ))}
            </div>
          ) : filteredProducts.length === 0 ? (
            <div className="py-20 text-center">
              <FunnelIcon className="w-10 h-10 text-klever-text-muted mx-auto mb-3" />
              <p className="text-lg font-serif text-klever-text-primary mb-1">{t('shop.index.noResultsTitle')}</p>
              <p className="text-xs text-klever-text-muted mb-4">{t('shop.index.noResultsDesc')}</p>
              <button
                onClick={() => {
                  setSelectedCategory('all');
                  setSearchQuery('');
                }}
                className="btn-secondary !py-2 !px-4 text-xs"
              >
                {t('shop.index.resetFilters')}
              </button>
            </div>
          ) : (
            <div className="shop-masonry-grid">
              {filteredProducts.map((product) => (
                <ProductCard key={product._id} product={product} />
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
