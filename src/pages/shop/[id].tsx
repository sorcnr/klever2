import { siteCopy } from "../../lib/siteCopy";
import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { productService } from '../../services/productService';
import { Product, ProductVariation } from '../../types/shop';
import { useTranslation, Trans } from 'react-i18next';
import { ProductGallery } from '../../components/shop/ProductGallery';
import { useSeo } from '../../lib/useSeo';
import {
  SparklesIcon,
  ShieldCheckIcon,
} from '@heroicons/react/24/outline';

function isApronProduct(p: Product): boolean {
  const t = (p.title || '').toLowerCase();
  const s = (typeof p.slug === 'string' ? p.slug : p.slug?.current || '').toLowerCase();
  return t.includes('apron') || t.includes('önlük') || s.includes('apron') || s.includes('onluk');
}

export default function ProductDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { t, i18n } = useTranslation();
  const copy = siteCopy(i18n.resolvedLanguage || i18n.language);
  const isTr = (i18n?.resolvedLanguage || i18n?.language || 'en').toLowerCase().startsWith('tr');

  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedVariation, setSelectedVariation] = useState<ProductVariation | null>(null);
  const [selectedSize, setSelectedSize] = useState<string>('Standart');
  useEffect(() => {
    if (product) {
      if (isApronProduct(product)) {
        setSelectedSize('Standart');
      } else if (selectedSize === 'Standart') {
        setSelectedSize('M');
      }
      if (product.variations && product.variations.length > 0 && !selectedVariation) {
        setSelectedVariation(product.variations[0]);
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

  // Dynamic Head Metadata & JSON-LD Structured Data
  useSeo(
    product
      ? {
          type: 'product',
          product,
          id,
        }
      : { type: 'shop-list' }
  );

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

  const isApron = product ? isApronProduct(product) : false;
  const sizes = isApron ? ['Standart'] : ['XS', 'S', 'M', 'L', 'XL', 'XXL'];

  return (
    <div className="min-h-screen bg-klever-primary text-klever-text-primary pt-24 pb-24 transition-colors duration-300">
      {/* Breadcrumb */}
      <div className="container-max px-5 md:px-8 lg:px-20 py-4 text-xs font-mono text-klever-text-muted flex items-center gap-2">
        <Link to="/" className="hover:text-klever-text-primary transition-colors">
          {t('shop.nav.home')}
        </Link>
        <span>/</span>
        <Link to="/shop" className="hover:text-klever-text-primary transition-colors">
          {copy.catalogNav}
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
                  {product.variations.some((v) => v.id === 'women' || v.id === 'men')
                    ? isTr
                      ? 'Kalıp / Model Seçimi'
                      : 'Fit / Model Selection'
                    : t('shop.detail.variationSelect')}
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

            <div className="pt-6 border-t border-klever-border/10">
              <Link to={`/?product=${encodeURIComponent(product.title)}#contact`}
                className="btn-primary inline-flex !px-6 !py-3.5 text-xs">
                {copy.quote}
              </Link>
              <p className="mt-3 text-xs text-klever-text-secondary">{copy.catalogIntro}</p>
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
