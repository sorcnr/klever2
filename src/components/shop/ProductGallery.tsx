import React, { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  ArrowsPointingOutIcon,
  XMarkIcon,
  SparklesIcon,
} from '@heroicons/react/24/outline';
import { Product } from '../../types/shop';
import { resolveProductImages } from '../../utils/productImages';
import { useTranslation } from 'react-i18next';

interface ProductGalleryProps {
  product: Product;
  activeImageUrl?: string;
  className?: string;
}

export const ProductGallery: React.FC<ProductGalleryProps> = ({ product, activeImageUrl, className = '' }) => {
  const { t } = useTranslation();
  const images = useMemo(() => resolveProductImages(product), [product]);

  const [activeIndex, setActiveIndex] = useState(0);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const [isZoomed, setIsZoomed] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 50, y: 50 });
  const prevActiveImageRef = useRef<string | undefined>(undefined);

  // Reset active index when product changes
  useEffect(() => {
    setActiveIndex(0);
    prevActiveImageRef.current = undefined;
  }, [product._id]);

  // Switch active index only when activeImageUrl actually changes (e.g. user selected a variation)
  useEffect(() => {
    if (!activeImageUrl) return;

    if (activeImageUrl !== prevActiveImageRef.current) {
      prevActiveImageRef.current = activeImageUrl;
      const idx = images.findIndex((img) => img === activeImageUrl || img.includes(activeImageUrl));
      if (idx !== -1) {
        setActiveIndex(idx);
      }
    }
  }, [activeImageUrl, images]);

  const handlePrev = useCallback(
    (e?: React.MouseEvent) => {
      e?.stopPropagation();
      setActiveIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
    },
    [images.length]
  );

  const handleNext = useCallback(
    (e?: React.MouseEvent) => {
      e?.stopPropagation();
      setActiveIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
    },
    [images.length]
  );

  // Keyboard navigation for Lightbox
  useEffect(() => {
    if (!isLightboxOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsLightboxOpen(false);
      if (e.key === 'ArrowLeft') handlePrev();
      if (e.key === 'ArrowRight') handleNext();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isLightboxOpen, handlePrev, handleNext]);

  // Lock body scroll when lightbox is open
  useEffect(() => {
    if (isLightboxOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isLightboxOpen]);

  // Handle subtle lens zoom positioning
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setMousePosition({ x, y });
  };

  const activeImage = images[activeIndex] || images[0];

  return (
    <div className={`flex flex-col select-none ${className}`}>
      {/* Main Viewport Container */}
      <div
        role="button"
        tabIndex={0}
        aria-label={t('shop.gallery.openFullscreen', 'Tam ekran büyüt')}
        className="group relative aspect-[4/5] w-full bg-klever-void rounded-sm overflow-hidden border border-klever-border/10 cursor-zoom-in"
        onMouseEnter={() => setIsZoomed(true)}
        onMouseLeave={() => setIsZoomed(false)}
        onMouseMove={handleMouseMove}
        onClick={() => setIsLightboxOpen(true)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            setIsLightboxOpen(true);
          }
        }}
      >
        {/* Animated Image View */}
        <AnimatePresence mode="wait">
          <motion.img
            key={activeImage}
            src={activeImage}
            alt={`${product.title} - Görsel ${activeIndex + 1}`}
            initial={{ opacity: 0, scale: 1.01 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
            className="w-full h-full object-cover transition-transform duration-200"
            style={{
              transform: isZoomed ? 'scale(1.8)' : 'scale(1)',
              transformOrigin: `${mousePosition.x}% ${mousePosition.y}%`,
            }}
          />
        </AnimatePresence>

        {/* Subtle Luxury Gradient Vignette */}
        <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-black/40 via-transparent to-black/10 opacity-60 group-hover:opacity-40 transition-opacity" />

        {/* Badges Overlay */}
        <div className="absolute top-4 left-4 flex flex-col gap-2 z-10 pointer-events-none">
          {product.badge && (
            <span className="text-xs uppercase tracking-widest font-mono bg-klever-gold-primary text-klever-text-dark px-3 py-1 font-semibold rounded-sm shadow-md">
              {product.badge}
            </span>
          )}
          {product.customizable && (
            <span className="text-[10px] uppercase tracking-wider font-sans bg-black/75 backdrop-blur-md text-amber-200 px-2.5 py-1 rounded-sm border border-amber-500/20 flex items-center gap-1.5 shadow-sm">
              <SparklesIcon className="w-3.5 h-3.5 text-klever-gold-primary" />
              {t('shop.product.customLogoBadge')}
            </span>
          )}
        </div>

        {/* Fullscreen Expand Action Button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            setIsLightboxOpen(true);
          }}
          className="absolute top-4 right-4 p-2 rounded-full bg-black/60 hover:bg-klever-gold-primary hover:text-klever-text-dark text-white/80 backdrop-blur-md border border-white/10 opacity-0 group-hover:opacity-100 transition-all duration-300 z-10 shadow-md"
          title={t('shop.gallery.fullscreen', 'Tam Ekran Görüntüle')}
          aria-label={t('shop.gallery.fullscreen', 'Tam Ekran Görüntüle')}
        >
          <ArrowsPointingOutIcon className="w-4 h-4" />
        </button>

        {/* Next / Previous Controls (Only if > 1 image) */}
        {images.length > 1 && (
          <>
            <button
              onClick={handlePrev}
              className="absolute left-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/50 hover:bg-klever-gold-primary hover:text-klever-text-dark text-white backdrop-blur-md border border-white/10 opacity-0 group-hover:opacity-100 transition-all duration-200 z-10 shadow-lg"
              aria-label={t('shop.gallery.prev', 'Önceki Görsel')}
            >
              <ChevronLeftIcon className="w-5 h-5" />
            </button>

            <button
              onClick={handleNext}
              className="absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/50 hover:bg-klever-gold-primary hover:text-klever-text-dark text-white backdrop-blur-md border border-white/10 opacity-0 group-hover:opacity-100 transition-all duration-200 z-10 shadow-lg"
              aria-label={t('shop.gallery.next', 'Sonraki Görsel')}
            >
              <ChevronRightIcon className="w-5 h-5" />
            </button>

            {/* Counter Badge */}
            <div className="absolute bottom-4 right-4 font-mono text-[11px] text-klever-gold-primary bg-black/75 backdrop-blur-md px-2.5 py-1 rounded-sm border border-white/10 pointer-events-none z-10">
              {activeIndex + 1} / {images.length}
            </div>
          </>
        )}
      </div>

      {/* Thumbnail Strip (Rendered when multiple images are present) */}
      {images.length > 1 && (
        <div className="mt-4 flex items-center gap-3 overflow-x-auto pb-2 scrollbar-thin scrollbar-thumb-white/10 scrollbar-track-transparent">
          {images.map((imgUrl, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={`${imgUrl}-${idx}`}
                onClick={() => setActiveIndex(idx)}
                className={`relative flex-shrink-0 w-20 h-24 rounded-sm overflow-hidden border transition-all duration-200 bg-klever-void ${
                  isActive
                    ? 'border-klever-gold-primary ring-1 ring-klever-gold-primary/50 opacity-100 scale-[1.03]'
                    : 'border-klever-border/15 opacity-60 hover:opacity-100 hover:border-klever-gold-primary/40'
                }`}
                aria-label={`Görsel ${idx + 1}`}
              >
                <img
                  src={imgUrl}
                  alt={`Thumbnail ${idx + 1}`}
                  className="w-full h-full object-cover"
                />
                {isActive && (
                  <span className="absolute bottom-0 inset-x-0 h-0.5 bg-klever-gold-primary" />
                )}
              </button>
            );
          })}
        </div>
      )}

      {/* Fullscreen Lightbox Modal */}
      <AnimatePresence>
        {isLightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            role="dialog"
            aria-modal="true"
            aria-label={product.title}
            className="fixed inset-0 z-50 bg-black/95 backdrop-blur-xl flex flex-col justify-between p-4 md:p-8 select-none"
            onClick={(e) => {
              if (e.target === e.currentTarget) setIsLightboxOpen(false);
            }}
          >
            {/* Top Bar: Title & Close Button */}
            <div className="flex items-center justify-between text-white z-20">
              <div className="text-left">
                <h3 className="text-sm md:text-base font-serif font-light text-white truncate max-w-md">
                  {product.title}
                </h3>
                <span className="text-xs font-mono text-klever-gold-primary">
                  {activeIndex + 1} / {images.length}
                </span>
              </div>
              <button
                onClick={() => setIsLightboxOpen(false)}
                className="p-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
                aria-label={t('shop.gallery.close', 'Kapat')}
              >
                <XMarkIcon className="w-6 h-6" />
              </button>
            </div>

            {/* Central Lightbox Image View */}
            <div className="relative flex-1 flex items-center justify-center my-4 overflow-hidden">
              {images.length > 1 && (
                <button
                  onClick={handlePrev}
                  className="absolute left-2 md:left-6 top-1/2 -translate-y-1/2 p-3 rounded-full bg-black/60 hover:bg-klever-gold-primary hover:text-klever-text-dark text-white backdrop-blur-md border border-white/15 transition-all z-20 shadow-xl"
                  aria-label={t('shop.gallery.prev', 'Önceki')}
                >
                  <ChevronLeftIcon className="w-6 h-6" />
                </button>
              )}

              <AnimatePresence mode="wait">
                <motion.img
                  key={activeImage}
                  src={activeImage}
                  alt={product.title}
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.25 }}
                  className="max-h-[82vh] max-w-[92vw] object-contain rounded-sm shadow-2xl"
                />
              </AnimatePresence>

              {images.length > 1 && (
                <button
                  onClick={handleNext}
                  className="absolute right-2 md:right-6 top-1/2 -translate-y-1/2 p-3 rounded-full bg-black/60 hover:bg-klever-gold-primary hover:text-klever-text-dark text-white backdrop-blur-md border border-white/15 transition-all z-20 shadow-xl"
                  aria-label={t('shop.gallery.next', 'Sonraki')}
                >
                  <ChevronRightIcon className="w-6 h-6" />
                </button>
              )}
            </div>

            {/* Bottom Bar: Lightbox Thumbnails */}
            {images.length > 1 && (
              <div className="flex items-center justify-center gap-3 overflow-x-auto py-2 z-20">
                {images.map((imgUrl, idx) => (
                  <button
                    key={`lb-${imgUrl}-${idx}`}
                    onClick={() => setActiveIndex(idx)}
                    aria-label={`Görsel ${idx + 1}`}
                    className={`w-14 h-16 rounded-sm overflow-hidden border transition-all duration-150 ${
                      idx === activeIndex
                        ? 'border-klever-gold-primary ring-2 ring-klever-gold-primary/50 scale-105 opacity-100'
                        : 'border-white/10 opacity-50 hover:opacity-90'
                    }`}
                  >
                    <img src={imgUrl} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
