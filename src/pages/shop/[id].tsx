import { useState, useEffect, useRef } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { productService } from '../../services/productService';
import { Product, ProductVariation } from '../../types/shop';
import { useCart } from '../../context/CartContext';
import { useTranslation, Trans } from 'react-i18next';
import { ProductGallery } from '../../components/shop/ProductGallery';
import {
  ShoppingBagIcon,
  SparklesIcon,
  ShieldCheckIcon,
  TruckIcon,
  ArrowPathIcon,
  CheckIcon,
} from '@heroicons/react/24/outline';

function isApronProduct(p: Product): boolean {
  const t = (p.title || '').toLowerCase();
  const s = (typeof p.slug === 'string' ? p.slug : p.slug?.current || '').toLowerCase();
  return t.includes('apron') || t.includes('önlük') || s.includes('apron') || s.includes('onluk');
}

export default function ProductDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { addItem } = useCart();
  const { t, i18n } = useTranslation();
  const isTr = (i18n?.resolvedLanguage || i18n?.language || 'en').toLowerCase().startsWith('tr');

  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState<number>(1);
  const [selectedVariation, setSelectedVariation] = useState<ProductVariation | null>(null);
  const [selectedSize, setSelectedSize] = useState<string>('Standart');
  const [added, setAdded] = useState(false);
  const addedTimerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    return () => {
      if (addedTimerRef.current) clearTimeout(addedTimerRef.current);
    };
  }, []);

  useEffect(() => {
    if (product) {
      if (isApronProduct(product)) {
        setSelectedSize('Standart');
      } else if (selectedSize === 'Standart') {
        setSelectedSize('M');
      }
    }
  }, [product]);

  useEffect(() => {
    let isMounted = true;
    if (!id) return;

    productService
      .getProduct(id)
      .then((data) => {
        if (!isMounted) return;
        if (data) {
          setProduct(data);
          setQuantity(data.minOrder || 1);
          if (data.variations && data.variations.length > 0) {
            setSelectedVariation(data.variations[0]);
          }
        }
      })
      .catch((err) => {
        if (!isMounted) return;
        console.warn('Product fetch error:', err);
      })
      .finally(() => {
        if (isMounted) setLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, [id]);

  // Google SEO Optimization Effect: Dynamic Head Metadata & JSON-LD Structured Data
  useEffect(() => {
    if (!product) return;

    const pageTitle = product.seo?.metaTitle || `${product.title} | Klever Textile`;
    const metaDesc =
      product.seo?.metaDescription ||
      product.description.replace(/[\n\r]+/g, ' ').slice(0, 160);
    const keywords =
      product.seo?.metaKeywords?.join(', ') ||
      'şef önlüğü, servis önlüğü, özel logo nakışlı önlük, klever textile, hospitality apron';
    const pageUrl = `https://www.klevertextile.com/shop/${product.slug?.current || id}`;
    const mainImg = product.imageUrl || '';

    // Title
    document.title = pageTitle;

    // Helper to set meta tags
    const setMeta = (name: string, content: string, isProp = false) => {
      const attr = isProp ? 'property' : 'name';
      let el = document.querySelector(`meta[${attr}="${name}"]`) as HTMLMetaElement | null;
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute(attr, name);
        document.head.appendChild(el);
      }
      el.setAttribute('content', content);
    };

    setMeta('description', metaDesc);
    setMeta('keywords', keywords);
    setMeta('robots', 'index, follow');

    // OpenGraph
    setMeta('og:title', pageTitle, true);
    setMeta('og:description', metaDesc, true);
    setMeta('og:url', pageUrl, true);
    setMeta('og:type', 'product', true);
    if (mainImg) setMeta('og:image', mainImg, true);

    // Canonical link
    let canonical = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', pageUrl);

    // Google Product JSON-LD Structured Data
    const scriptId = 'product-jsonld';
    const existing = document.getElementById(scriptId);
    if (existing) existing.remove();

    const jsonLdData = {
      '@context': 'https://schema.org',
      '@type': 'Product',
      name: product.title,
      image: product.imageUrl ? [product.imageUrl] : [],
      description: metaDesc,
      sku: product.shopierId || product._id,
      brand: {
        '@type': 'Brand',
        name: 'Klever Textile',
      },
      offers: {
        '@type': 'Offer',
        url: pageUrl,
        priceCurrency: product.currency || 'TRY',
        price: product.price,
        availability: product.inStock !== false ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock',
        priceValidUntil: '2027-12-31',
        itemCondition: 'https://schema.org/NewCondition',
        seller: {
          '@type': 'Organization',
          name: 'Klever Textile',
        },
      },
    };

    const script = document.createElement('script');
    script.id = scriptId;
    script.type = 'application/ld+json';
    script.textContent = JSON.stringify(jsonLdData);
    document.head.appendChild(script);

    return () => {
      const el = document.getElementById(scriptId);
      if (el) el.remove();
    };
  }, [product, id]);

  if (loading && !product) {
    return (
      <div className="min-h-screen bg-klever-primary flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-klever-gold-primary border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-klever-primary flex flex-col items-center justify-center p-5 text-center">
        <h1 className="text-2xl font-serif text-klever-text-primary dark:text-white mb-2">{t('shop.detail.notFoundTitle')}</h1>
        <p className="text-sm text-klever-text-secondary mb-6">
          {t('shop.detail.notFoundDesc')}
        </p>
        <Link to="/shop" className="btn-primary !py-2.5 !px-6 text-xs">
          {t('shop.detail.backToShop')}
        </Link>
      </div>
    );
  }

  const minOrder = product.minOrder || 1;

  const handleAddToCart = () => {
    const finalQty = Math.max(minOrder, quantity || minOrder);
    addItem(
      product,
      finalQty,
      { size: selectedSize, style: selectedVariation?.name },
      selectedVariation || undefined
    );
    setAdded(true);
    if (addedTimerRef.current) clearTimeout(addedTimerRef.current);
    addedTimerRef.current = setTimeout(() => setAdded(false), 2000);
  };

  const handleBuyNow = () => {
    const finalQty = Math.max(minOrder, quantity || minOrder);
    addItem(
      product,
      finalQty,
      { size: selectedSize, style: selectedVariation?.name },
      selectedVariation || undefined
    );
    navigate('/shop/checkout');
  };

  const isApron = product ? isApronProduct(product) : false;
  const sizes = isApron ? ['Standart'] : ['S', 'M', 'L', 'XL', 'XXL'];

  return (
    <div className="min-h-screen bg-klever-primary text-klever-text-primary pt-24 pb-24 transition-colors duration-300">
      {/* Breadcrumb */}
      <div className="container-max px-5 md:px-8 lg:px-20 py-4 text-xs font-mono text-klever-text-muted flex items-center gap-2">
        <Link to="/" className="hover:text-klever-text-primary transition-colors">
          {t('shop.nav.home')}
        </Link>
        <span>/</span>
        <Link to="/shop" className="hover:text-klever-text-primary transition-colors">
          {t('Nav.shop')}
        </Link>
        <span>/</span>
        <span className="text-klever-gold-primary truncate max-w-xs">{product.title}</span>
      </div>

      <div className="container-max px-5 md:px-8 lg:px-20 mt-4">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
          {/* Left Column - Product Imagery Gallery */}
          <div className="lg:col-span-6">
            <ProductGallery product={product} activeImageUrl={selectedVariation?.imageUrl} />
          </div>

          {/* Right Column - Product Info & Actions */}
          <div className="lg:col-span-6 flex flex-col">
            <div className="pb-6 border-b border-klever-border/10">
              <span className="text-xs uppercase tracking-widest text-klever-gold-primary font-mono block mb-2">
                {product.category === 'kitchen' && t('shop.categories.kitchen')}
                {product.category === 'hotel' && t('shop.categories.hotel')}
                {product.category === 'spa' && t('shop.categories.spa')}
                {product.category === 'corporate' && t('shop.categories.corporate')}
              </span>

              <h1 className="text-2xl md:text-3xl font-serif text-klever-text-primary dark:text-white font-light tracking-tight leading-snug mb-3">
                {product.title}
              </h1>

              <div className="flex items-baseline gap-3">
                <span className="text-2xl md:text-3xl font-mono font-semibold text-klever-text-primary dark:text-white">
                  {isTr
                    ? `${product.price.toLocaleString('tr-TR')} ₺`
                    : `$${product.priceUsd ?? Math.round(product.price / 35)}`}
                </span>
                <span className="text-xs text-klever-text-muted font-mono">
                  {t('shop.detail.unitPrice')}
                </span>
                {!isTr && (
                  <span className="text-xs text-klever-text-muted font-mono">
                    (~{product.price.toLocaleString('tr-TR')} ₺)
                  </span>
                )}
              </div>
            </div>

            {/* Customization / Min Order Notice */}
            <div className="py-4 space-y-2">
              {product.customizable && (
                <div className="p-3 bg-klever-surface border border-klever-gold-primary/30 rounded text-xs text-amber-500 flex items-center gap-2">
                  <SparklesIcon className="w-4 h-4 text-klever-gold-primary flex-shrink-0" />
                  <span>
                    <strong>{t('shop.detail.customizationTitle')}</strong>{' '}
                    {t('shop.detail.customizationDesc')}
                  </span>
                </div>
              )}

              {minOrder > 1 && (
                <div className="p-3 bg-klever-surface border border-klever-border/10 rounded text-xs text-klever-text-secondary flex items-center gap-2">
                  <ShieldCheckIcon className="w-4 h-4 text-klever-gold-primary flex-shrink-0" />
                  <span>
                    <Trans
                      i18nKey="shop.detail.minOrderNotice"
                      values={{ count: minOrder }}
                      components={[<strong key="0" />]}
                    />
                  </span>
                </div>
              )}

              {minOrder === 1 && (
                <div className="p-3 bg-klever-surface border border-klever-gold-primary/20 rounded text-xs text-klever-text-secondary flex items-center gap-2">
                  <ShieldCheckIcon className="w-4 h-4 text-klever-gold-primary flex-shrink-0" />
                  <span>
                    {isTr
                      ? 'Tekil şef siparişleri ve kurumsal mutfak ekipleri için 1 adetten itibaren üretilmektedir.'
                      : 'Available starting from 1 piece for individual chefs and culinary brigades.'}
                  </span>
                </div>
              )}
            </div>

            {/* Model / Style Variation Selector */}
            {product.variations && product.variations.length > 0 && (
              <div className="py-4 border-t border-klever-border/10">
                <span id="variation-selector-label" className="text-xs uppercase tracking-wider text-klever-text-muted font-mono block mb-2">
                  {t('shop.detail.variationSelect')}
                </span>
                <div
                  role="radiogroup"
                  aria-labelledby="variation-selector-label"
                  className="flex flex-wrap gap-2.5"
                >
                  {product.variations.map((v) => {
                    const isSelected = selectedVariation?.id === v.id;
                    const label = i18n.language === 'tr' && v.nameTr ? v.nameTr : v.name;
                    return (
                      <button
                        key={v.id}
                        type="button"
                        role="radio"
                        aria-checked={isSelected}
                        onClick={() => setSelectedVariation(v)}
                        className={`px-3.5 py-2 text-xs font-mono rounded border transition-all flex items-center gap-2 ${
                          isSelected
                            ? 'bg-klever-gold-primary text-klever-text-dark border-klever-gold-primary font-semibold shadow-sm'
                            : 'bg-klever-surface text-klever-text-secondary border-klever-border/15 hover:border-klever-gold-primary/40'
                        }`}
                      >
                        {v.imageUrl && (
                          <img
                            src={v.imageUrl}
                            alt={label}
                            className="w-5 h-5 rounded-full object-cover border border-black/15 flex-shrink-0"
                          />
                        )}
                        <span>{label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Variant Selector */}
            <div className="py-4 border-t border-klever-border/10">
              <div className="flex items-center justify-between mb-2">
                <span id="size-selector-label" className="text-xs uppercase tracking-wider text-klever-text-muted font-mono">
                  {t('shop.detail.sizeSelect')}
                </span>
                {isApron && (
                  <span className="text-[10px] font-mono text-klever-gold-primary uppercase tracking-wider">
                    {isTr ? 'Ayarlanabilir Tek Beden' : 'One Size Fits All'}
                  </span>
                )}
              </div>
              <div
                role="radiogroup"
                aria-labelledby="size-selector-label"
                className="flex flex-wrap gap-2"
              >
                {sizes.map((s) => (
                  <button
                    key={s}
                    role="radio"
                    aria-checked={selectedSize === s}
                    onClick={() => setSelectedSize(s)}
                    className={`px-4 py-2 text-xs font-mono rounded border transition-all ${
                      selectedSize === s
                        ? 'bg-klever-gold-primary text-klever-text-dark border-klever-gold-primary font-semibold shadow-sm'
                        : 'bg-klever-surface text-klever-text-secondary border-klever-border/15 hover:border-klever-gold-primary/40'
                    }`}
                  >
                    {s === 'Standart'
                      ? isTr
                        ? 'Standart Beden (Tek Beden)'
                        : 'Standard (One Size)'
                      : s}
                  </button>
                ))}
              </div>
              {isApron && (
                <p className="mt-2 text-[11px] text-klever-text-muted leading-relaxed font-sans">
                  {isTr
                    ? 'Tüm önlük modellerimiz ayarlanabilir askı ve bel bağlama detayları sayesinde tüm bedenlere kusursuz uyum sağlar.'
                    : 'All aprons feature adjustable neck and waist straps engineered for an ergonomic fit across all body types.'}
                </p>
              )}
            </div>

            {/* Quantity Stepper */}
            <div className="py-4 border-t border-klever-border/10">
              <span id="quantity-stepper-label" className="text-xs uppercase tracking-wider text-klever-text-muted font-mono block mb-2">
                {t('shop.detail.quantity')}
              </span>
              <div className="flex items-center gap-4">
                <div className="flex items-center border border-klever-border/20 rounded bg-klever-surface overflow-hidden">
                  <button
                    type="button"
                    aria-label={t('shop.detail.decreaseQuantity', 'Miktarı Azalt')}
                    onClick={() => setQuantity((q) => Math.max(minOrder, (q || minOrder) - 1))}
                    disabled={quantity <= minOrder}
                    className="px-3 py-2 text-sm text-klever-text-secondary hover:text-klever-text-primary disabled:opacity-30 disabled:cursor-not-allowed hover:bg-klever-elevated/40 transition-colors"
                  >
                    -
                  </button>
                  <input
                    type="number"
                    min={minOrder}
                    value={quantity === 0 ? '' : quantity}
                    onChange={(e) => {
                      const val = e.target.value;
                      if (val === '') {
                        setQuantity(0);
                      } else {
                        const parsed = parseInt(val, 10);
                        if (!isNaN(parsed)) setQuantity(parsed);
                      }
                    }}
                    onBlur={() => {
                      if (quantity < minOrder) {
                        setQuantity(minOrder);
                      }
                    }}
                    aria-label={t('shop.detail.quantity')}
                    className="w-14 py-2 text-sm font-mono font-medium text-klever-text-primary bg-transparent text-center focus:outline-none focus:bg-klever-elevated/30 [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                  />
                  <button
                    type="button"
                    aria-label={t('shop.detail.increaseQuantity', 'Miktarı Artır')}
                    onClick={() => setQuantity((q) => (q || minOrder) + 1)}
                    className="px-3 py-2 text-sm text-klever-text-secondary hover:text-klever-text-primary hover:bg-klever-elevated/40 transition-colors"
                  >
                    +
                  </button>
                </div>

                <div className="text-xs text-klever-text-muted font-mono">
                  {t('shop.detail.total')}{' '}
                  <strong className="text-klever-text-primary">
                    {isTr
                      ? `${(product.price * (quantity < minOrder ? minOrder : quantity)).toLocaleString('tr-TR')} ₺`
                      : `$${((product.priceUsd ?? Math.round(product.price / 35)) * (quantity < minOrder ? minOrder : quantity)).toLocaleString('en-US')}`}
                  </strong>
                  {!isTr && (
                    <span className="ml-1 text-[11px] text-klever-text-muted">
                      (~{(product.price * (quantity < minOrder ? minOrder : quantity)).toLocaleString('tr-TR')} ₺)
                    </span>
                  )}
                </div>
              </div>
            </div>

            {/* CTAs */}
            <div className="pt-6 border-t border-klever-border/10 flex flex-col sm:flex-row gap-3">
              <button
                onClick={handleAddToCart}
                className="flex-1 btn-primary !py-3.5 flex items-center justify-center gap-2 text-xs tracking-widest uppercase font-semibold"
              >
                {added ? (
                  <>
                    <CheckIcon className="w-4 h-4 text-emerald-400" />
                    <span>{t('shop.detail.addedToCart')}</span>
                  </>
                ) : (
                  <>
                    <ShoppingBagIcon className="w-4 h-4" />
                    <span>{t('shop.product.addToCart')}</span>
                  </>
                )}
              </button>

              <button
                onClick={handleBuyNow}
                className="flex-1 btn-secondary !py-3.5 flex items-center justify-center gap-2 text-xs tracking-widest uppercase font-semibold"
              >
                <span>{t('shop.detail.buyNow')}</span>
              </button>
            </div>

            {/* Trust Badges */}
            <div className="grid grid-cols-3 gap-3 mt-8 pt-6 border-t border-klever-border/10 text-[11px] text-klever-text-muted">
              <div className="flex flex-col items-center text-center p-3 rounded bg-klever-surface border border-klever-border/10">
                <TruckIcon className="w-5 h-5 text-klever-gold-primary mb-1.5" />
                <span>{t('shop.detail.trustShipping')}</span>
              </div>
              <div className="flex flex-col items-center text-center p-3 rounded bg-klever-surface border border-klever-border/10">
                <ShieldCheckIcon className="w-5 h-5 text-klever-gold-primary mb-1.5" />
                <span>{t('shop.detail.trustSecure')}</span>
              </div>
              <div className="flex flex-col items-center text-center p-3 rounded bg-klever-surface border border-klever-border/10">
                <ArrowPathIcon className="w-5 h-5 text-klever-gold-primary mb-1.5" />
                <span>{t('shop.detail.trustQuality')}</span>
              </div>
            </div>

            {/* Specs & Description Section */}
            <div className="mt-8 pt-8 border-t border-klever-border/10 space-y-6">
              <div>
                <h3 className="text-sm font-serif text-klever-text-primary mb-2">
                  {t('shop.detail.descriptionTitle')}
                </h3>
                <p className="text-xs text-klever-text-secondary leading-relaxed whitespace-pre-line">
                  {product.description}
                </p>
              </div>

              {product.specs && product.specs.length > 0 && (
                <div>
                  <h3 className="text-sm font-serif text-klever-text-primary mb-2">
                    {t('shop.detail.specsTitle')}
                  </h3>
                  <ul className="space-y-1.5 text-xs text-klever-text-secondary">
                    {product.specs.map((spec, i) => (
                      <li key={i} className="flex items-center gap-2">
                        <span className="text-klever-gold-primary text-xs">✦</span>
                        <span>{spec}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
