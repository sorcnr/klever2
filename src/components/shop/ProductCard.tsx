import { siteCopy } from "../../lib/siteCopy";
import React from 'react';
import { Link } from 'react-router-dom';
import { SparklesIcon } from '@heroicons/react/24/outline';
import { Product } from '../../types/shop';
import { useTranslation } from 'react-i18next';
import { resolveProductImages } from '../../utils/productImages';

interface ProductCardProps {
  product: Product;
}

function getProductType(product: Product, lang: string): string {
  const t = (product.title || '').toLowerCase();
  const s = (product.slug?.current || '').toLowerCase();
  const isTr = lang === 'tr';

  if (t.includes('pants') || s.includes('pants') || t.includes('pantolon') || s.includes('pantolon') || t.includes('trousers') || s.includes('trousers')) {
    return isTr ? 'Lüks Şef Pantolonu' : 'Luxury Chef Trousers';
  }
  if (t.includes('jacket') || s.includes('jacket') || t.includes('ceket') || s.includes('ceket')) {
    return isTr ? 'Lüks Şef Ceketi' : 'Luxury Chef Jacket';
  }
  if (t.includes('jardin') || s.includes('jardin')) {
    return isTr ? 'Sanatsal Servis Önlüğü' : 'Wearable Art Service Apron';
  }
  if (t.includes('labyr') || s.includes('labyr')) {
    return isTr ? 'Grafik Servis Önlüğü' : 'Graphic Service Apron';
  }
  if (t.includes('chef') || s.includes('chef')) {
    return isTr ? 'Mutfak & Şef Önlüğü' : 'Chef & Kitchen Apron';
  }
  if (t.includes('waist') || s.includes('waist') || t.includes('belden')) {
    return isTr ? 'Servis Bel Önlüğü' : 'Hospitality Waist Apron';
  }
  if (t.includes('bistro') || s.includes('bistro') || t.includes('rouge')) {
    return isTr ? 'Kafe & Bistro Önlüğü' : 'Café & Bistro Apron';
  }
  if (t.includes('sumi') || s.includes('sumi') || t.includes('savoy') || s.includes('service')) {
    return isTr ? 'Servis & Barista Önlüğü' : 'Hospitality Service Apron';
  }
  if (product.category === 'hotel') {
    return isTr ? 'Lüks Otel Tekstili' : 'Luxury Hotel Linen';
  }
  if (product.category === 'spa') {
    return isTr ? 'Spa & Bornoz' : 'Spa & Robe';
  }
  return isTr ? 'Hospitality & Servis' : 'Hospitality & Service';
}

function getCollectionName(product: Product): string {
  if (product.badge && product.badge.toUpperCase().includes('COLLECTION')) {
    return product.badge.toUpperCase();
  }
  const t = (product.title || '').toLowerCase();
  if (t.includes('off grid') || t.includes('off-grid')) return 'OFF GRID COLLECTION';
  if (t.includes('pop line') || t.includes('pop-line')) return 'POP LINE COLLECTION';
  if (t.includes('pop') || t.includes('utility')) return 'POP UTILITY COLLECTION';
  if (t.includes('linea')) return 'LINEA COLLECTION';
  if (t.includes('crepe') || t.includes('executive') || t.includes('atelier')) return 'ATELIER CHEF COLLECTION';
  if (t.includes('oversize')) return 'OVERSIZED CHEF COLLECTION';
  if (t.includes('jardin') || t.includes('labyr')) return 'WEARABLE ART COLLECTION';
  if (t.includes('rouge') || t.includes('bistro')) return 'ROUGE CAFÉ COLLECTION';
  if (t.includes('sumi')) return 'SUMI COLLECTION';
  if (t.includes('savoy')) return 'SAVOY COLLECTION';
  return product.badge ? product.badge.toUpperCase() : 'HOSPITALITY COLLECTION';
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { t, i18n } = useTranslation();
  const images = resolveProductImages(product);
  const primaryImage = images[0];
  const secondaryImage = images[1];

  // Clean short editorial title (stripping long SEO pipes for card display)
  const shortTitle = product.title.split('|')[0].trim();
  const isTr = (i18n?.resolvedLanguage || i18n?.language || 'en').toLowerCase().startsWith('tr');
  const usdPrice = product.priceUsd ?? Math.round(product.price / 35);
  const collectionName = getCollectionName(product);
  const productType = getProductType(product, i18n.language);

  return (
    <div className="shop-masonry-item group flex flex-col bg-klever-surface border border-klever-border/10 hover:border-klever-gold-primary/40 transition-all duration-300 rounded-sm overflow-hidden shadow-[0_2px_12px_rgba(0,0,0,0.02)] hover:shadow-[0_8px_30px_rgba(196,169,106,0.12)]">
      {/* 1. Masonry Visual Viewport - Natural Image Aspect Ratio */}
      <Link
        to={`/shop/${product.slug.current}`}
        className="w-full overflow-hidden bg-[#FBFBFA] dark:bg-[#121212] relative block border-b border-klever-border/10"
      >
        <div className="w-full relative overflow-hidden flex items-center justify-center">
          <img
            src={primaryImage}
            alt={shortTitle}
            className={`w-full h-auto object-cover transition-all duration-700 block ${
              secondaryImage ? 'group-hover:opacity-0' : ''
            }`}
            loading="lazy"
          />

          {secondaryImage && (
            <img
              src={secondaryImage}
              alt={`${shortTitle} - Detail`}
              className="absolute inset-0 w-full h-full object-cover opacity-0 transition-all duration-700 group-hover:opacity-100"
              loading="lazy"
            />
          )}

          {/* Subtle Luxury Overlay on Hover */}
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/[0.04] transition-colors pointer-events-none" />

          {/* Discreet Multi-image Indicator */}
          {images.length > 1 && (
            <div className="absolute bottom-3 right-3 flex items-center gap-1 z-10 bg-black/60 backdrop-blur-sm px-1.5 py-0.5 rounded-full border border-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              {images.slice(0, 4).map((_, i) => (
                <span
                  key={i}
                  className={`w-1 h-1 rounded-full ${
                    i === 0 ? 'bg-klever-gold-primary' : 'bg-white/40'
                  }`}
                />
              ))}
              {images.length > 4 && (
                <span className="text-[8px] font-mono text-white/70">+{images.length - 4}</span>
              )}
            </div>
          )}
        </div>
      </Link>

      {/* 2. Standardized Information Hierarchy */}
      <div className="p-4 sm:p-5 flex flex-col justify-between bg-klever-surface">
        <div>
          {/* Header Row: Minimal Collection Name & Logo Nakış Opsiyonu Badge */}
          <div className="flex items-center justify-between gap-2 mb-2">
            <span className="text-[10px] uppercase tracking-[0.16em] text-klever-gold-primary font-mono font-semibold truncate">
              {collectionName}
            </span>

            {product.customizable && (
              <span className="inline-flex items-center gap-1 text-[9px] uppercase tracking-wider font-mono text-amber-600 dark:text-amber-300 bg-amber-500/10 border border-amber-500/20 px-2 py-0.5 rounded-[2px] font-medium whitespace-nowrap flex-shrink-0">
                <SparklesIcon className="w-2.5 h-2.5 text-klever-gold-primary" />
                {t('shop.product.customLogoBadge', 'Logo Nakış Opsiyonu')}
              </span>
            )}
          </div>

          {/* Short Editorial Product Name (Max 2 lines) */}
          <Link to={`/shop/${product.slug.current}`} className="block">
            <h3 className="text-base font-serif font-normal text-klever-text-primary dark:text-white group-hover:text-klever-gold-primary transition-colors line-clamp-2 leading-snug min-h-[44px]">
              {shortTitle}
            </h3>
          </Link>

          {/* Category / Product Type (Light secondary typography) */}
          <p className="text-[11px] text-klever-text-muted font-sans tracking-wider mt-1 uppercase">
            {productType}
          </p>
        </div>

        {/* 3. Pricing, MoQ & B2B Order Button */}
        <div className="mt-5 pt-3.5 border-t border-klever-border/10 flex items-end justify-between gap-3">
          <div>
            {/* Main Price */}
            <div className="flex items-baseline gap-1">
              <span className="text-lg font-semibold font-mono text-klever-text-primary dark:text-white tracking-tight">
                {isTr ? `${product.price.toLocaleString('tr-TR')} ₺` : `$${usdPrice}`}
              </span>
              <span className="text-[11px] text-klever-text-muted font-mono">
                {t('shop.product.unitSuffix', isTr ? '/ adet' : '/ pc')}
              </span>
            </div>

            {/* Minimum Order Quantity (High contrast, clearly visible) */}
            {(product.minOrder || 1) > 1 && (
              <span className="block text-xs font-medium text-klever-text-primary mt-1">
                {siteCopy(i18n.resolvedLanguage || i18n.language).minimumTotal}: {isTr
                  ? `${(product.price * (product.minOrder || 1)).toLocaleString("tr-TR")} ₺`
                  : `$${(usdPrice * (product.minOrder || 1)).toLocaleString("en-US")}`}
              </span>
            )}
            <span className="block text-[11px] font-mono text-klever-text-secondary dark:text-neutral-300 font-medium mt-0.5">
              {(product.minOrder || 1) > 1
                ? t('shop.product.minOrder', { count: product.minOrder || 10 })
                : isTr
                ? 'Tekil / Kurumsal Sipariş'
                : 'Individual / Team Order'}
            </span>
          </div>

          {/* B2B Order CTA */}
          <Link
            to={`/shop/${product.slug.current}`}
            aria-label={`${shortTitle} - ${t('shop.product.orderNow', 'Sipariş Ver')}`}
            className="px-3.5 py-2 rounded-sm bg-klever-void text-klever-gold-primary hover:bg-klever-gold-primary hover:text-klever-text-dark border border-klever-gold-primary/30 hover:border-klever-gold-primary font-mono text-xs font-semibold tracking-wider transition-all duration-200 shadow-sm flex items-center gap-1.5 whitespace-nowrap active:scale-95 flex-shrink-0"
          >
            <span>{t('shop.product.orderNow', 'Sipariş Ver')}</span>
            <span className="text-xs transition-transform duration-200 group-hover:translate-x-0.5">→</span>
          </Link>
        </div>
      </div>
    </div>
  );
};
