import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBagIcon, SparklesIcon } from '@heroicons/react/24/outline';
import { Product } from '../../types/shop';
import { useCart } from '../../context/CartContext';
import { useTranslation } from 'react-i18next';
import { resolveProductImages } from '../../utils/productImages';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addItem } = useCart();
  const { t } = useTranslation();
  const images = resolveProductImages(product);
  const primaryImage = images[0];
  const secondaryImage = images[1];

  return (
    <div className="group flex flex-col bg-klever-surface border border-klever-border/10 hover:border-klever-gold-primary/40 transition-all duration-300 rounded-sm overflow-hidden shadow-sm">
      {/* Image Area with Secondary Image Crossfade */}
      <Link
        to={`/shop/${product.slug.current}`}
        className="aspect-[4/5] overflow-hidden bg-klever-void relative block"
      >
        <img
          src={primaryImage}
          alt={product.title}
          className={`w-full h-full object-cover transition-all duration-700 group-hover:scale-105 ${
            secondaryImage ? 'group-hover:opacity-0' : ''
          }`}
          loading="lazy"
        />

        {secondaryImage && (
          <img
            src={secondaryImage}
            alt={`${product.title} - 2`}
            className="absolute inset-0 w-full h-full object-cover opacity-0 transition-all duration-700 group-hover:opacity-100 group-hover:scale-105"
            loading="lazy"
          />
        )}

        <div className="absolute inset-0 bg-klever-primary/0 group-hover:bg-klever-primary/10 transition-colors duration-300" />

        {/* Multi-image subtle counter dots */}
        {images.length > 1 && (
          <div className="absolute bottom-2.5 right-2.5 flex items-center gap-1 z-10 bg-black/60 backdrop-blur-sm px-1.5 py-0.5 rounded-full border border-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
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

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10">
          {product.badge && (
            <span className="text-[10px] uppercase tracking-widest font-mono bg-klever-gold-primary text-klever-void px-2 py-0.5 font-semibold rounded-sm shadow-md">
              {product.badge}
            </span>
          )}
          {product.customizable && (
            <span className="text-[9px] uppercase tracking-wider font-sans bg-black/70 backdrop-blur-md text-amber-200 px-2 py-0.5 rounded-sm border border-amber-500/20 flex items-center gap-1">
              <SparklesIcon className="w-2.5 h-2.5" /> {t('shop.product.customLogoBadge')}
            </span>
          )}
        </div>
      </Link>

      {/* Info Area */}
      <div className="p-4 flex-1 flex flex-col justify-between bg-klever-surface">
        <div>
          <span className="text-[10px] uppercase tracking-widest text-klever-gold-primary font-mono block mb-1">
            {product.category === 'kitchen' && t('shop.categories.kitchen')}
            {product.category === 'hotel' && t('shop.categories.hotel')}
            {product.category === 'spa' && t('shop.categories.spa')}
            {product.category === 'corporate' && t('shop.categories.corporate')}
          </span>

          <Link to={`/shop/${product.slug.current}`}>
            <h3 className="text-sm font-serif text-klever-text-primary group-hover:text-klever-gold-primary transition-colors line-clamp-2 min-h-[40px] leading-snug">
              {product.title}
            </h3>
          </Link>

          {product.minOrder && product.minOrder > 1 && (
            <p className="text-[11px] text-klever-text-muted mt-1">
              {t('shop.product.minOrder', { count: product.minOrder })}
            </p>
          )}
        </div>

        {/* Price and CTA */}
        <div className="mt-4 pt-3 border-t border-klever-border/10 flex items-center justify-between gap-2">
          <div>
            <span className="text-xs text-klever-text-muted block text-[10px] uppercase font-mono">
              {t('shop.product.price')}
            </span>
            <span className="text-base font-semibold font-mono text-klever-text-primary">
              {product.price.toLocaleString('tr-TR')} ₺
            </span>
          </div>

          <button
            onClick={() => addItem(product, product.minOrder || 1)}
            aria-label={t('shop.product.addToCart')}
            className="p-2.5 rounded bg-klever-elevated/40 hover:bg-klever-gold-primary hover:text-klever-void text-klever-text-primary border border-klever-border/15 hover:border-klever-gold-primary transition-all duration-200 flex items-center justify-center gap-1 text-xs font-medium"
            title={t('shop.product.addToCart')}
          >
            <ShoppingBagIcon className="w-4 h-4" />
            <span className="hidden sm:inline text-[11px]">{t('shop.product.addToCart')}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
