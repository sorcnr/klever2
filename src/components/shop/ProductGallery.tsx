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

// Directional slide transition variants
const slideVariants = {
  enter: (direction: number) => ({
    x: direction > 0 ? '100%' : direction < 0 ? '-100%' : 0,
    opacity: 0,
  }),
  center: {
    x: 0,
    opacity: 1,
    transition: {
      x: { type: 'spring', stiffness: 320, damping: 32 },
      opacity: { duration: 0.2 },
    },
  },
  exit: (direction: number) => ({
    x: direction < 0 ? '100%' : direction > 0 ? '-100%' : 0,
    opacity: 0,
    transition: {
      x: { type: 'spring', stiffness: 320, damping: 32 },
      opacity: { duration: 0.2 },
    },
  }),
};

export const ProductGallery: React.FC<ProductGalleryProps> = ({ product, activeImageUrl, className = '' }) => {
  const { t } = useTranslation();
  const images = useMemo(() => resolveProductImages(product), [product]);

  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const [isZoomed, setIsZoomed] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 50, y: 50 });
  const prevActiveImageRef = useRef<string | undefined>(undefined);

  // Touch tracking refs for main gallery swipe
  const touchStartX = useRef<number | null>(null);
  const touchStartY = useRef<number | null>(null);
  const touchDeltaX = useRef<number>(0);
  const isSwiping = useRef<boolean>(false);

  // Touch tracking refs for lightbox swipe
  const lbTouchStartX = useRef<number | null>(null);
  const lbTouchStartY = useRef<number | null>(null);
  const lbTouchDeltaX = useRef<number>(0);
  const lbIsSwiping = useRef<boolean>(false);

  // Reset active index when product changes
  useEffect(() => {
    setActiveIndex(0);
    setDirection(1);
    prevActiveImageRef.current = undefined;
  }, [product._id]);

  // Switch active index only when activeImageUrl actually changes (e.g. user selected a variation)
  useEffect(() => {
    if (!activeImageUrl) return;

    if (activeImageUrl !== prevActiveImageRef.current) {
      prevActiveImageRef.current = activeImageUrl;
      const idx = images.findIndex((img) => img === activeImageUrl || img.includes(activeImageUrl));
      if (idx !== -1) {
        setDirection(idx >= activeIndex ? 1 : -1);
        setActiveIndex(idx);
      }
    }
  }, [activeImageUrl, images, activeIndex]);

  const paginate = useCallback(
    (newDirection: 1 | -1) => {
      if (images.length <= 1) return;
      setDirection(newDirection);
      setActiveIndex((prev) => {
        if (newDirection === 1) {
          return prev === images.length - 1 ? 0 : prev + 1;
        } else {
          return prev === 0 ? images.length - 1 : prev - 1;
        }
      });
    },
    [images.length]
  );

  const handlePrev = useCallback(
    (e?: React.MouseEvent) => {
      e?.stopPropagation();
      paginate(-1);
    },
    [paginate]
  );

  const handleNext = useCallback(
    (e?: React.MouseEvent) => {
      e?.stopPropagation();
      paginate(1);
    },
    [paginate]
  );

  // Main gallery mobile touch swipe handlers
  const handleTouchStart = (e: React.TouchEvent) => {
    if (images.length <= 1) return;
    touchStartX.current = e.touches[0].clientX;
    touchStartY.current = e.touches[0].clientY;
    touchDeltaX.current = 0;
    isSwiping.current = false;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (touchStartX.current === null || touchStartY.current === null) return;
    const currentX = e.touches[0].clientX;
    const currentY = e.touches[0].clientY;
    const diffX = touchStartX.current - currentX;
    const diffY = touchStartY.current - currentY;
    touchDeltaX.current = diffX;

    // Detect horizontal swipe gesture
    if (Math.abs(diffX) > 10 && Math.abs(diffX) > Math.abs(diffY)) {
      isSwiping.current = true;
    }
  };

  const handleTouchEnd = () => {
    if (touchStartX.current === null) return;
    const minSwipeDistance = 40;

    if (Math.abs(touchDeltaX.current) >= minSwipeDistance && isSwiping.current) {
      if (touchDeltaX.current > 0) {
        // Swiped left -> next
        paginate(1);
      } else {
        // Swiped right -> prev
        paginate(-1);
      }
    }

    // Delay reset so onClick can check if a swipe occurred
    setTimeout(() => {
      isSwiping.current = false;
    }, 60);

    touchStartX.current = null;
    touchStartY.current = null;
    touchDeltaX.current = 0;
  };

  // Lightbox mobile touch swipe handlers
  const handleLbTouchStart = (e: React.TouchEvent) => {
    if (images.length <= 1) return;
    lbTouchStartX.current = e.touches[0].clientX;
    lbTouchStartY.current = e.touches[0].clientY;
    lbTouchDeltaX.current = 0;
    lbIsSwiping.current = false;
  };

  const handleLbTouchMove = (e: React.TouchEvent) => {
    if (lbTouchStartX.current === null || lbTouchStartY.current === null) return;
    const currentX = e.touches[0].clientX;
    const currentY = e.touches[0].clientY;
    const diffX = lbTouchStartX.current - currentX;
    const diffY = lbTouchStartY.current - currentY;
    lbTouchDeltaX.current = diffX;

    if (Math.abs(diffX) > 10 && Math.abs(diffX) > Math.abs(diffY)) {
      lbIsSwiping.current = true;
    }
  };

  const handleLbTouchEnd = () => {
    if (lbTouchStartX.current === null) return;
    const minSwipeDistance = 40;

    if (Math.abs(lbTouchDeltaX.current) >= minSwipeDistance && lbIsSwiping.current) {
      if (lbTouchDeltaX.current > 0) {
        paginate(1);
      } else {
        paginate(-1);
      }
    }

    lbTouchStartX.current = null;
    lbTouchStartY.current = null;
    lbTouchDeltaX.current = 0;
  };

  // Keyboard navigation for Lightbox
  useEffect(() => {
    if (!isLightboxOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsLightboxOpen(false);
      if (e.key === 'ArrowLeft') paginate(-1);
      if (e.key === 'ArrowRight') paginate(1);
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isLightboxOpen, paginate]);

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

  // Handle subtle lens zoom positioning on desktop hover
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setMousePosition({ x, y });
  };

  const activeImage = images[activeIndex] || images[0];

  return (
    <div className={`flex flex-col select-none ${className}`}>
      {/* Mobile Badges Strip - Positioned outside and above the photo so visual is 100% unobstructed */}
      {(product.badge || product.customizable) && (
        <div className="flex md:hidden items-center gap-2 mb-3 flex-wrap">
          {product.badge && (
            <span className="text-[10px] uppercase tracking-widest font-mono bg-klever-gold-primary text-klever-text-dark px-2.5 py-0.5 font-semibold rounded-sm shadow-sm">
              {product.badge}
            </span>
          )}
          {product.customizable && (
            <span className="text-[9px] uppercase tracking-wider font-mono text-amber-600 dark:text-amber-300 bg-amber-500/10 border border-amber-500/25 px-2 py-0.5 rounded-sm flex items-center gap-1 font-medium">
              <SparklesIcon className="w-3 h-3 text-klever-gold-primary" />
              {t('shop.product.customLogoBadge', 'Logo Nakış Opsiyonu')}
            </span>
          )}
        </div>
      )}

      {/* Main Viewport Container */}
      <div
        role="button"
        tabIndex={0}
        aria-label={t('shop.gallery.openFullscreen', 'Tam ekran büyüt')}
        className="group relative aspect-[4/5] w-full bg-klever-void rounded-sm overflow-hidden border border-klever-border/10 cursor-zoom-in touch-pan-y"
        onMouseEnter={() => setIsZoomed(true)}
        onMouseLeave={() => setIsZoomed(false)}
        onMouseMove={handleMouseMove}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        onClick={() => {
          if (isSwiping.current) return;
          setIsLightboxOpen(true);
        }}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            setIsLightboxOpen(true);
          }
        }}
      >
        {/* Animated Directional Image View */}
        <AnimatePresence initial={false} custom={direction}>
          <motion.div
            key={activeImage}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            className="absolute inset-0 w-full h-full overflow-hidden flex items-center justify-center"
          >
            <img
              src={activeImage}
              alt={`${product.title} - Görsel ${activeIndex + 1}`}
              loading={activeIndex === 0 ? 'eager' : 'lazy'}
              className="w-full h-full object-cover transition-transform duration-200 pointer-events-none"
              style={{
                transform: isZoomed ? 'scale(1.8)' : 'scale(1)',
                transformOrigin: `${mousePosition.x}% ${mousePosition.y}%`,
              }}
            />
          </motion.div>
        </AnimatePresence>

        {/* Subtle Luxury Gradient Vignette */}
        <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-black/40 via-transparent to-black/10 opacity-60 group-hover:opacity-40 transition-opacity" />

        {/* Badges Overlay - Desktop Only (Hidden on mobile to keep model and garment unobstructed) */}
        <div className="hidden md:flex absolute top-4 left-4 flex-col gap-2 z-10 pointer-events-none">
          {product.badge && (
            <span className="text-xs uppercase tracking-widest font-mono bg-klever-gold-primary text-klever-text-dark px-3 py-1 font-semibold rounded-sm shadow-md">
              {product.badge}
            </span>
          )}
          {product.customizable && (
            <span className="text-[10px] uppercase tracking-wider font-sans bg-black/75 backdrop-blur-md text-amber-200 px-2.5 py-1 rounded-sm border border-amber-500/20 flex items-center gap-1.5 shadow-sm">
              <SparklesIcon className="w-3.5 h-3.5 text-klever-gold-primary" />
              {t('shop.product.customLogoBadge', 'Logo Nakış Opsiyonu')}
            </span>
          )}
        </div>

        {/* Fullscreen Expand Action Button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            setIsLightboxOpen(true);
          }}
          className="absolute top-4 right-4 p-2 rounded-full bg-black/60 hover:bg-klever-gold-primary hover:text-klever-text-dark text-white/80 backdrop-blur-md border border-white/10 opacity-70 md:opacity-0 md:group-hover:opacity-100 transition-all duration-300 z-10 shadow-md"
          title={t('shop.gallery.fullscreen', 'Tam Ekran Görüntüle')}
          aria-label={t('shop.gallery.fullscreen', 'Tam Ekran Görüntüle')}
        >
          <ArrowsPointingOutIcon className="w-4 h-4" />
        </button>

        {/* Next / Previous Controls (Touch-ready & visible on mobile) */}
        {images.length > 1 && (
          <>
            <button
              onClick={handlePrev}
              className="absolute left-2.5 md:left-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/50 hover:bg-klever-gold-primary hover:text-klever-text-dark text-white backdrop-blur-md border border-white/10 opacity-70 md:opacity-0 md:group-hover:opacity-100 transition-all duration-200 z-10 shadow-lg"
              aria-label={t('shop.gallery.prev', 'Önceki Görsel')}
            >
              <ChevronLeftIcon className="w-5 h-5" />
            </button>

            <button
              onClick={handleNext}
              className="absolute right-2.5 md:right-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/50 hover:bg-klever-gold-primary hover:text-klever-text-dark text-white backdrop-blur-md border border-white/10 opacity-70 md:opacity-0 md:group-hover:opacity-100 transition-all duration-200 z-10 shadow-lg"
              aria-label={t('shop.gallery.next', 'Sonraki Görsel')}
            >
              <ChevronRightIcon className="w-5 h-5" />
            </button>

            {/* Desktop Counter Badge */}
            <div className="hidden md:block absolute bottom-4 right-4 font-mono text-[11px] text-klever-gold-primary bg-black/75 backdrop-blur-md px-2.5 py-1 rounded-sm border border-white/10 pointer-events-none z-10">
              {activeIndex + 1} / {images.length}
            </div>

            {/* Mobile Swipe Pagination Indicator Dots */}
            <div className="md:hidden absolute bottom-3.5 left-1/2 -translate-x-1/2 flex items-center gap-1.5 py-1 px-2.5 rounded-full bg-black/60 backdrop-blur-md border border-white/10 z-10 pointer-events-auto">
              {images.map((_, dotIdx) => (
                <button
                  key={`dot-${dotIdx}`}
                  onClick={(e) => {
                    e.stopPropagation();
                    setDirection(dotIdx >= activeIndex ? 1 : -1);
                    setActiveIndex(dotIdx);
                  }}
                  aria-label={`Görsel ${dotIdx + 1}`}
                  className={`transition-all duration-300 rounded-full ${
                    dotIdx === activeIndex
                      ? 'w-4 h-1.5 bg-klever-gold-primary'
                      : 'w-1.5 h-1.5 bg-white/40 hover:bg-white/70'
                  }`}
                />
              ))}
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
                onClick={() => {
                  setDirection(idx >= activeIndex ? 1 : -1);
                  setActiveIndex(idx);
                }}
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

      {/* Fullscreen Lightbox Modal (Supports Touch Swipe on Mobile) */}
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
            className="fixed inset-0 z-50 bg-black/95 backdrop-blur-xl flex flex-col justify-between p-4 md:p-8 select-none touch-pan-y"
            onClick={(e) => {
              if (e.target === e.currentTarget && !lbIsSwiping.current) {
                setIsLightboxOpen(false);
              }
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

            {/* Central Lightbox Image View with Touch Gestures */}
            <div
              className="relative flex-1 flex items-center justify-center my-4 overflow-hidden touch-pan-y"
              onTouchStart={handleLbTouchStart}
              onTouchMove={handleLbTouchMove}
              onTouchEnd={handleLbTouchEnd}
            >
              {images.length > 1 && (
                <button
                  onClick={handlePrev}
                  className="absolute left-2 md:left-6 top-1/2 -translate-y-1/2 p-3 rounded-full bg-black/60 hover:bg-klever-gold-primary hover:text-klever-text-dark text-white backdrop-blur-md border border-white/15 transition-all z-20 shadow-xl"
                  aria-label={t('shop.gallery.prev', 'Önceki')}
                >
                  <ChevronLeftIcon className="w-6 h-6" />
                </button>
              )}

              <AnimatePresence initial={false} custom={direction}>
                <motion.div
                  key={activeImage}
                  custom={direction}
                  variants={slideVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  className="max-h-[82vh] max-w-[92vw] flex items-center justify-center"
                >
                  <img
                    src={activeImage}
                    alt={product.title}
                    className="max-h-[82vh] max-w-[92vw] object-contain rounded-sm shadow-2xl pointer-events-none"
                  />
                </motion.div>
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
                    onClick={() => {
                      setDirection(idx >= activeIndex ? 1 : -1);
                      setActiveIndex(idx);
                    }}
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
