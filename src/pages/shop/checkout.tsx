import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { BuyerDetails } from '../../types/shop';
import { useTranslation, Trans } from 'react-i18next';
import {
  ShieldCheckIcon,
  LockClosedIcon,
  ShoppingBagIcon,
  ArrowRightIcon,
} from '@heroicons/react/24/outline';

import { orderService } from '../../services/orderService';

export default function CheckoutPage() {
  const navigate = useNavigate();
  const { t, i18n } = useTranslation();
  const { cart, subtotal, shippingCost, totalAmount, clearCart } = useCart();

  const currentLang = (i18n?.resolvedLanguage || i18n?.language || 'en').toLowerCase();
  const isTr = currentLang.startsWith('tr');

  const subtotalUsd = cart.reduce((sum, item) => {
    const itemUsd = item.priceUsd ?? Math.round(item.price / 35);
    return sum + itemUsd * item.quantity;
  }, 0);
  const shippingCostUsd = shippingCost > 0 ? Math.round(shippingCost / 35) : 0;
  const totalAmountUsd = subtotalUsd + shippingCostUsd;

  const [buyer, setBuyer] = useState<BuyerDetails>({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    city: 'İzmir',
    district: '',
    address: '',
    postcode: '',
    orderNote: '',
    companyName: '',
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-klever-primary text-klever-text-primary flex flex-col items-center justify-center p-5 text-center pt-28">
        <div className="w-16 h-16 rounded-full bg-klever-surface border border-klever-border/10 flex items-center justify-center mb-4 text-klever-text-muted">
          <ShoppingBagIcon className="w-8 h-8" />
        </div>
        <h1 className="text-2xl font-serif text-klever-text-primary dark:text-white mb-2">{t('shop.checkout.emptyTitle')}</h1>
        <p className="text-sm text-klever-text-secondary max-w-sm mb-6">
          {t('shop.checkout.emptyDesc')}
        </p>
        <Link to="/shop" className="btn-primary !py-2.5 !px-6 text-xs tracking-widest uppercase">
          {t('shop.cart.browseCollection')}
        </Link>
      </div>
    );
  }

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setBuyer((prev) => ({ ...prev, [name]: value }));
  };

  const handleCheckout = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const generatedOrderId = `KLV-${Math.floor(100000 + Math.random() * 900000)}`;

      // Save order to our database via orderService
      await orderService.createOrder({
        id: generatedOrderId,
        buyer,
        items: cart.map((c) => ({
          id: c.id,
          productId: c.productId,
          title: c.title,
          price: c.price,
          quantity: c.quantity,
          imageUrl: c.imageUrl,
          variation: c.variation?.name || c.variant?.style,
          size: c.variant?.size,
          color: c.variant?.color,
        })),
        subtotal,
        shippingCost,
        totalAmount,
        status: 'in_production',
        paymentMethod: 'Klever Güvenli Ödeme',
        paymentStatus: 'paid',
        internalNotes: buyer.orderNote || 'Web sitesi üzerinden gelen sipariş',
      });

      // Find if we have the active Shopier product in cart
      const shopierItem = cart.find((item) => item.shopierUrl || item.shopierId);

      // Check if we can submit to backend /api/shopier/checkout
      const res = await fetch('/api/shopier/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          cart,
          buyer,
          totalAmount,
        }),
      });

      if (res.ok) {
        const data = await res.json();
        if (data.redirectUrl) {
          clearCart();
          window.location.href = data.redirectUrl;
          return;
        }
      }

      // Fallback: If backend is running standalone or direct redirect
      if (shopierItem?.shopierUrl) {
        clearCart();
        window.location.href = shopierItem.shopierUrl;
        return;
      }

      // Successful order completed
      clearCart();
      navigate('/shop/success?orderId=' + encodeURIComponent(generatedOrderId));
    } catch (err: unknown) {
      console.warn('Checkout error:', err);
      const shopierItem = cart.find((item) => item.shopierUrl);
      if (shopierItem?.shopierUrl) {
        window.location.href = shopierItem.shopierUrl;
      } else {
        setError(t('shop.checkout.errorMessage'));
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-klever-primary text-klever-text-primary pt-28 pb-24">
      <div className="container-max px-5 md:px-8 lg:px-20">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="pb-8 border-b border-klever-border/10 mb-8">
            <span className="text-xs uppercase tracking-widest text-klever-gold-primary font-mono block mb-1">
              {t('shop.checkout.tagline')}
            </span>
            <h1 className="text-2xl md:text-3xl font-serif text-klever-text-primary dark:text-white font-light">
              {t('shop.checkout.title')}
            </h1>
            <p className="text-xs text-klever-text-secondary mt-1">
              {t('shop.checkout.description')}
            </p>
          </div>

          <form onSubmit={handleCheckout} className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Left: Buyer Details Form */}
            <div className="lg:col-span-7 space-y-6">
              {error && (
                <div className="p-3 bg-red-900/30 border border-red-500/40 rounded text-xs text-red-200">
                  {error}
                </div>
              )}

              {/* Personal Info */}
              <div className="bg-klever-surface border border-klever-border/10 p-5 rounded-sm space-y-4">
                <h3 className="text-sm font-serif text-klever-text-primary flex items-center gap-2">
                  <span className="w-5 h-5 rounded-full bg-klever-gold-primary text-klever-text-dark text-[11px] font-mono flex items-center justify-center font-bold">1</span>
                  {t('shop.checkout.step1Title')}
                </h3>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label htmlFor="checkout-firstName" className="text-[11px] text-klever-text-muted font-mono block mb-1">
                      {t('shop.checkout.firstName')}
                    </label>
                    <input
                      id="checkout-firstName"
                      type="text"
                      name="firstName"
                      required
                      value={buyer.firstName}
                      onChange={handleInputChange}
                      placeholder={t('shop.checkout.firstNamePlaceholder')}
                      className="w-full bg-klever-primary/50 border border-klever-border/15 rounded px-3 py-2 text-xs text-klever-text-primary placeholder-klever-text-muted focus:outline-none focus:border-klever-gold-primary transition-colors"
                    />
                  </div>
                  <div>
                    <label htmlFor="checkout-lastName" className="text-[11px] text-klever-text-muted font-mono block mb-1">
                      {t('shop.checkout.lastName')}
                    </label>
                    <input
                      id="checkout-lastName"
                      type="text"
                      name="lastName"
                      required
                      value={buyer.lastName}
                      onChange={handleInputChange}
                      placeholder={t('shop.checkout.lastNamePlaceholder')}
                      className="w-full bg-klever-primary/50 border border-klever-border/15 rounded px-3 py-2 text-xs text-klever-text-primary placeholder-klever-text-muted focus:outline-none focus:border-klever-gold-primary transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label htmlFor="checkout-email" className="text-[11px] text-klever-text-muted font-mono block mb-1">
                      {t('shop.checkout.email')}
                    </label>
                    <input
                      id="checkout-email"
                      type="email"
                      name="email"
                      required
                      value={buyer.email}
                      onChange={handleInputChange}
                      placeholder={t('shop.checkout.emailPlaceholder')}
                      className="w-full bg-klever-primary/50 border border-klever-border/15 rounded px-3 py-2 text-xs text-klever-text-primary placeholder-klever-text-muted focus:outline-none focus:border-klever-gold-primary transition-colors"
                    />
                  </div>
                  <div>
                    <label htmlFor="checkout-phone" className="text-[11px] text-klever-text-muted font-mono block mb-1">
                      {t('shop.checkout.phone')}
                    </label>
                    <input
                      id="checkout-phone"
                      type="tel"
                      name="phone"
                      required
                      value={buyer.phone}
                      onChange={handleInputChange}
                      placeholder={t('shop.checkout.phonePlaceholder')}
                      className="w-full bg-klever-primary/50 border border-klever-border/15 rounded px-3 py-2 text-xs text-klever-text-primary placeholder-klever-text-muted focus:outline-none focus:border-klever-gold-primary transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="checkout-companyName" className="text-[11px] text-klever-text-muted font-mono block mb-1">
                    {t('shop.checkout.companyName')}
                  </label>
                  <input
                    id="checkout-companyName"
                    type="text"
                    name="companyName"
                    value={buyer.companyName}
                    onChange={handleInputChange}
                    placeholder={t('shop.checkout.companyPlaceholder')}
                    className="w-full bg-klever-primary/50 border border-klever-border/15 rounded px-3 py-2 text-xs text-klever-text-primary placeholder-klever-text-muted focus:outline-none focus:border-klever-gold-primary transition-colors"
                  />
                </div>
              </div>

              {/* Shipping Address */}
              <div className="bg-klever-surface border border-klever-border/10 p-5 rounded-sm space-y-4">
                <h3 className="text-sm font-serif text-klever-text-primary flex items-center gap-2">
                  <span className="w-5 h-5 rounded-full bg-klever-gold-primary text-klever-text-dark text-[11px] font-mono flex items-center justify-center font-bold">2</span>
                  {t('shop.checkout.step2Title')}
                </h3>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label htmlFor="checkout-city" className="text-[11px] text-klever-text-muted font-mono block mb-1">
                      {t('shop.checkout.city')}
                    </label>
                    <input
                      id="checkout-city"
                      type="text"
                      name="city"
                      required
                      value={buyer.city}
                      onChange={handleInputChange}
                      placeholder={t('shop.checkout.cityPlaceholder')}
                      className="w-full bg-klever-primary/50 border border-klever-border/15 rounded px-3 py-2 text-xs text-klever-text-primary placeholder-klever-text-muted focus:outline-none focus:border-klever-gold-primary transition-colors"
                    />
                  </div>
                  <div>
                    <label htmlFor="checkout-district" className="text-[11px] text-klever-text-muted font-mono block mb-1">
                      {t('shop.checkout.district')}
                    </label>
                    <input
                      id="checkout-district"
                      type="text"
                      name="district"
                      required
                      value={buyer.district}
                      onChange={handleInputChange}
                      placeholder={t('shop.checkout.districtPlaceholder')}
                      className="w-full bg-klever-primary/50 border border-klever-border/15 rounded px-3 py-2 text-xs text-klever-text-primary placeholder-klever-text-muted focus:outline-none focus:border-klever-gold-primary transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="checkout-address" className="text-[11px] text-klever-text-muted font-mono block mb-1">
                    {t('shop.checkout.address')}
                  </label>
                  <textarea
                    id="checkout-address"
                    name="address"
                    required
                    rows={3}
                    value={buyer.address}
                    onChange={handleInputChange}
                    placeholder={t('shop.checkout.addressPlaceholder')}
                    className="w-full bg-klever-primary/50 border border-klever-border/15 rounded px-3 py-2 text-xs text-klever-text-primary placeholder-klever-text-muted focus:outline-none focus:border-klever-gold-primary transition-colors"
                  />
                </div>

                <div>
                  <label htmlFor="checkout-orderNote" className="text-[11px] text-klever-text-muted font-mono block mb-1">
                    {t('shop.checkout.orderNote')}
                  </label>
                  <textarea
                    id="checkout-orderNote"
                    name="orderNote"
                    rows={2}
                    value={buyer.orderNote}
                    onChange={handleInputChange}
                    placeholder={t('shop.checkout.orderNotePlaceholder')}
                    className="w-full bg-klever-primary/50 border border-klever-border/15 rounded px-3 py-2 text-xs text-klever-text-primary placeholder-klever-text-muted focus:outline-none focus:border-klever-gold-primary transition-colors"
                  />
                </div>
              </div>
            </div>

            {/* Right: Order Summary & Shopier Pay CTA */}
            <div className="lg:col-span-5 space-y-5">
              <div className="bg-klever-surface border border-klever-border/10 p-5 rounded-sm sticky top-24">
                <h3 className="text-sm font-serif text-klever-text-primary pb-3 border-b border-klever-border/10 mb-4">
                  {t('shop.checkout.summaryTitle', { count: cart.length })}
                </h3>

                {/* Items preview */}
                <div className="space-y-3 max-h-60 overflow-y-auto pr-1 pb-3 border-b border-klever-border/10">
                  {cart.map((item) => (
                    <div key={item.id} className="flex gap-3 text-xs">
                      <img
                        src={item.imageUrl}
                        alt={item.title}
                        className="w-12 h-14 object-cover rounded bg-klever-surface border border-klever-border/10 flex-shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="font-serif text-klever-text-primary truncate">{item.title}</p>
                        <p className="text-[11px] text-klever-text-muted">
                          {t('shop.checkout.itemQuantity', { count: item.quantity })}{' '}
                          {item.variant?.style && <span className="text-klever-gold-primary">[{item.variant.style}] </span>}
                          {item.variant?.size && `• ${item.variant.size}`}
                        </p>
                        <p className="font-mono text-klever-text-primary text-xs font-semibold mt-0.5">
                          {isTr
                            ? `${(item.price * item.quantity).toLocaleString('tr-TR')} ₺`
                            : `$${((item.priceUsd ?? Math.round(item.price / 35)) * item.quantity).toLocaleString('en-US')}`}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Costs */}
                <div className="py-4 space-y-2 text-xs border-b border-klever-border/10">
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
                        <span className="text-emerald-500 font-semibold">{t('shop.cart.free')}</span>
                      ) : isTr ? (
                        `${shippingCost.toLocaleString('tr-TR')} ₺`
                      ) : (
                        `$${shippingCostUsd}`
                      )}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm font-semibold text-klever-text-primary pt-2 border-t border-klever-border/10">
                    <span>{t('shop.checkout.totalToPay')}</span>
                    <div className="text-right">
                      <span className="font-mono text-klever-gold-primary text-lg">
                        {isTr
                          ? `${totalAmount.toLocaleString('tr-TR')} ₺`
                          : `$${totalAmountUsd.toLocaleString('en-US')}`}
                      </span>
                      {!isTr && (
                        <div className="text-[10px] text-klever-text-muted font-mono">
                          (Shopier: {totalAmount.toLocaleString('tr-TR')} ₺)
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* International Payment & Shopier Disclosure */}
                {!isTr && (
                  <div className="p-3 rounded bg-amber-500/10 border border-amber-500/20 text-[11px] text-amber-200/90 leading-relaxed space-y-1">
                    <p className="font-semibold text-amber-300">International Payment Notice</p>
                    <p>
                      Prices are displayed in USD. The payment will be securely processed as <strong>₺{totalAmount.toLocaleString('tr-TR')} TRY</strong> via Shopier. Your bank/credit card provider will settle this in your local currency.
                    </p>
                  </div>
                )}

                {/* Shopier Trust & Redirect Notice */}
                <div className="py-4 space-y-3">
                  <div className="flex items-start gap-2.5 p-3 rounded bg-klever-primary/40 border border-klever-border/10 text-[11px] text-klever-text-secondary">
                    <LockClosedIcon className="w-4 h-4 text-klever-gold-primary flex-shrink-0 mt-0.5" />
                    <span>
                      <Trans
                        i18nKey="shop.checkout.shopierNotice"
                        components={[<strong key="0" />]}
                      />
                    </span>
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="btn-primary w-full !py-4 flex items-center justify-center gap-2 text-xs tracking-widest uppercase font-bold shadow-lg disabled:opacity-50"
                  >
                    {loading ? (
                      <div className="w-4 h-4 border-2 border-klever-text-dark border-t-transparent rounded-full animate-spin" />
                    ) : (
                      <>
                        <span>{t('shop.checkout.payButton')}</span>
                        <ArrowRightIcon className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </div>

                <div className="pt-2 text-center text-[10px] text-klever-text-muted flex items-center justify-center gap-2">
                  <ShieldCheckIcon className="w-3.5 h-3.5 text-emerald-400" />
                  <span>{t('shop.checkout.sslBadge')}</span>
                </div>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
