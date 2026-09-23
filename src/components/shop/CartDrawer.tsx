import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { XMarkIcon, TrashIcon, ShoppingBagIcon, ArrowRightIcon } from '@heroicons/react/24/outline';
import { useCart } from '../../context/CartContext';
import { Link } from 'react-router-dom';
import { useTranslation, Trans } from 'react-i18next';

export const CartDrawer: React.FC = () => {
  const { t, i18n } = useTranslation();
  const {
    cart,
    isCartOpen,
    setIsCartOpen,
    removeItem,
    updateQuantity,
    clearCart,
    subtotal,
    shippingCost,
    totalAmount,
    totalItems,
  } = useCart();

  const isTr = (i18n?.resolvedLanguage || i18n?.language || 'en').toLowerCase().startsWith('tr');
  const subtotalUsd = cart.reduce((sum, item) => {
    const itemUsd = item.priceUsd ?? Math.round(item.price / 35);
    return sum + itemUsd * item.quantity;
  }, 0);
  const totalAmountUsd = subtotalUsd + (shippingCost > 0 ? Math.round(shippingCost / 35) : 0);

  const freeShippingThreshold = 1500;
  const progressPercent = Math.min(100, (subtotal / freeShippingThreshold) * 100);
  const remainingForFreeShipping = Math.max(0, freeShippingThreshold - subtotal);

  useEffect(() => {
    if (!isCartOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsCartOpen(false);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isCartOpen, setIsCartOpen]);

  return (
    <AnimatePresence>
      {isCartOpen && (
        <div
          className="fixed inset-0 z-[200] overflow-hidden"
          role="dialog"
          aria-modal="true"
          aria-labelledby="cart-drawer-heading"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setIsCartOpen(false)}
            className="absolute inset-0 bg-black/70 backdrop-blur-sm"
          />

          <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 280 }}
              className="w-screen max-w-md bg-klever-primary border-l border-klever-border/10 text-klever-text-primary flex flex-col shadow-2xl"
            >
              {/* Header */}
              <div className="p-5 border-b border-klever-border/10 flex items-center justify-between bg-klever-void">
                <div className="flex items-center gap-3">
                  <ShoppingBagIcon className="w-5 h-5 text-klever-gold-primary" />
                  <h2 id="cart-drawer-heading" className="text-base font-serif tracking-wide text-klever-text-primary">
                    {t('shop.cart.title', { count: totalItems })}
                  </h2>
                </div>
                <button
                  onClick={() => setIsCartOpen(false)}
                  className="p-1.5 text-klever-text-muted hover:text-klever-text-primary rounded-full hover:bg-klever-elevated/40 transition-colors"
                  aria-label={t('shop.cart.close')}
                >
                  <XMarkIcon className="w-5 h-5" />
                </button>
              </div>

              {/* Free Shipping Notification */}
              <div className="px-5 py-3 bg-klever-surface border-b border-klever-border/10">
                <div className="flex justify-between text-xs mb-1.5 font-sans">
                  {remainingForFreeShipping > 0 ? (
                    <span className="text-klever-text-secondary">
                      <Trans
                        i18nKey="shop.cart.freeShippingNotice"
                        values={{ amount: remainingForFreeShipping.toLocaleString('tr-TR') }}
                        components={[
                          <strong key="0" className="text-klever-gold-primary" />,
                          <span key="1" className="text-klever-text-primary font-medium" />,
                        ]}
                      />
                    </span>
                  ) : (
                    <span className="text-emerald-400 font-medium flex items-center gap-1">
                      {t('shop.cart.freeShippingAchieved')}
                    </span>
                  )}
                </div>
                <div className="w-full bg-klever-border/15 h-1.5 rounded-full overflow-hidden">
                  <div
                    className="bg-klever-gold-primary h-full transition-all duration-500 rounded-full"
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>
              </div>

              {/* Items List */}
              <div className="flex-1 overflow-y-auto p-5 space-y-4">
                {cart.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-center py-16">
                    <div className="w-16 h-16 rounded-full bg-klever-surface border border-klever-border/10 flex items-center justify-center mb-4 text-klever-text-muted">
                      <ShoppingBagIcon className="w-8 h-8" />
                    </div>
                    <p className="text-lg font-serif text-klever-text-primary mb-2">{t('shop.cart.emptyTitle')}</p>
                    <p className="text-xs text-klever-text-secondary max-w-xs mb-6">
                      {t('shop.cart.emptyDesc')}
                    </p>
                    <Link
                      to="/shop"
                      onClick={() => setIsCartOpen(false)}
                      className="btn-primary !py-2.5 !px-6 text-xs"
                    >
                      {t('shop.cart.browseCollection')}
                    </Link>
                  </div>
                ) : (
                  cart.map((item) => (
                    <div
                      key={item.id}
                      className="flex gap-4 p-3 rounded-lg bg-klever-surface border border-klever-border/10 hover:border-klever-gold-primary/30 transition-colors shadow-sm"
                    >
                      <img
                        src={item.imageUrl}
                        alt={item.title}
                        className="w-20 h-24 object-cover rounded bg-klever-product/20 flex-shrink-0"
                      />
                      <div className="flex-1 min-w-0 flex flex-col justify-between">
                        <div>
                          <h4 className="text-xs font-serif text-klever-text-primary leading-snug line-clamp-2">
                            {item.title}
                          </h4>
                          {item.variant && (
                            <div className="flex flex-wrap items-center gap-1.5 mt-1 text-[11px] text-klever-gold-primary">
                              {item.variant.style && (
                                <span className="bg-klever-gold-primary/10 border border-klever-gold-primary/30 px-1.5 py-0.5 rounded text-[10px] font-mono">
                                  {item.variant.style}
                                </span>
                              )}
                              {item.variant.size && (
                                <span className="text-klever-text-secondary">
                                  {t('shop.cart.size', { size: item.variant.size })}
                                </span>
                              )}
                              {item.variant.color && (
                                <span className="text-klever-text-secondary">
                                  • {t('shop.cart.color', { color: item.variant.color })}
                                </span>
                              )}
                            </div>
                          )}
                          {item.minOrder > 1 && (
                            <p className="text-[10px] text-amber-500 mt-0.5 font-medium">
                              {t('shop.cart.minOrderBadge', { count: item.minOrder })}
                            </p>
                          )}
                        </div>

                        <div className="flex items-center justify-between mt-2 pt-2 border-t border-klever-border/10">
                          {/* Quantity Counter */}
                          <div className="flex items-center border border-klever-border/15 rounded overflow-hidden">
                            <button
                              type="button"
                              aria-label={t('shop.cart.decreaseQuantity', 'Miktarı Azalt')}
                              onClick={() => updateQuantity(item.id, item.quantity - 1)}
                              disabled={item.quantity <= (item.minOrder || 1)}
                              className="px-2 py-0.5 text-xs text-klever-text-secondary hover:text-klever-text-primary disabled:opacity-30 disabled:cursor-not-allowed hover:bg-klever-elevated/40"
                            >
                              -
                            </button>
                            <span className="px-2 py-0.5 text-xs font-mono font-medium text-klever-text-primary min-w-[24px] text-center">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              aria-label={t('shop.cart.increaseQuantity', 'Miktarı Artır')}
                              onClick={() => updateQuantity(item.id, item.quantity + 1)}
                              className="px-2 py-0.5 text-xs text-klever-text-secondary hover:text-klever-text-primary hover:bg-klever-elevated/40"
                            >
                              +
                            </button>
                          </div>

                          {/* Price & Delete */}
                          <div className="flex items-center gap-3">
                            <span className="text-xs font-semibold text-klever-text-primary font-mono">
                              {isTr
                                ? `${(item.price * item.quantity).toLocaleString('tr-TR')} ₺`
                                : `$${((item.priceUsd ?? Math.round(item.price / 35)) * item.quantity).toLocaleString('en-US')}`}
                            </span>
                            <button
                              onClick={() => removeItem(item.id)}
                              className="text-klever-text-muted hover:text-red-400 transition-colors p-1"
                              title={t('shop.cart.deleteItem')}
                              aria-label={t('shop.cart.deleteItem')}
                            >
                              <TrashIcon className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>

              {/* Footer */}
              {cart.length > 0 && (
                <div className="p-5 border-t border-klever-border/10 bg-klever-void space-y-3">
                  <div className="space-y-1.5 text-xs">
                    <div className="flex justify-between text-klever-text-secondary">
                      <span>{t('shop.cart.subtotal')}</span>
                      <span className="font-mono text-klever-text-primary">
                        {isTr
                          ? `${subtotal.toLocaleString('tr-TR')} ₺`
                          : `$${subtotalUsd.toLocaleString('en-US')}`}
                      </span>
                    </div>
                    <div className="flex justify-between text-klever-text-secondary">
                      <span>{t('shop.cart.shipping')}</span>
                      <span className="font-mono text-klever-text-primary">
                        {shippingCost === 0 ? (
                          <span className="text-emerald-400">{t('shop.cart.free')}</span>
                        ) : isTr ? (
                          `${shippingCost.toLocaleString('tr-TR')} ₺`
                        ) : (
                          `$${Math.round(shippingCost / 35)}`
                        )}
                      </span>
                    </div>
                    <div className="flex justify-between text-sm font-semibold text-klever-text-primary pt-2 border-t border-klever-border/10">
                      <span>{t('shop.cart.total')}</span>
                      <div className="text-right">
                        <span className="font-mono text-klever-gold-primary text-base">
                          {isTr
                            ? `${totalAmount.toLocaleString('tr-TR')} ₺`
                            : `$${totalAmountUsd.toLocaleString('en-US')}`}
                        </span>
                        {!isTr && (
                          <div className="text-[10px] text-klever-text-muted font-mono">
                            (~{totalAmount.toLocaleString('tr-TR')} ₺)
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="pt-2 flex flex-col gap-2">
                    <Link
                      to="/shop/checkout"
                      onClick={() => setIsCartOpen(false)}
                      className="btn-primary w-full flex items-center justify-center gap-2 !py-3 text-xs tracking-widest uppercase font-semibold"
                    >
                      <span>{t('shop.cart.checkout')}</span>
                      <ArrowRightIcon className="w-4 h-4" />
                    </Link>

                    <div className="flex items-center justify-between pt-1 text-[11px] text-klever-text-muted">
                      <button
                        onClick={clearCart}
                        className="hover:text-red-400 transition-colors"
                      >
                        {t('shop.cart.clearCart')}
                      </button>
                      <span>{t('shop.cart.securePaymentNotice')}</span>
                    </div>
                  </div>
                </div>
              )}
            </motion.div>
          </div>
        </div>
      )}
    </AnimatePresence>
  );
};
