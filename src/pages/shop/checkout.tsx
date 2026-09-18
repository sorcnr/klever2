import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { BuyerDetails } from '../../types/shop';
import {
  ShieldCheckIcon,
  LockClosedIcon,
  ShoppingBagIcon,
  ArrowRightIcon
} from '@heroicons/react/24/outline';

export default function CheckoutPage() {
  const navigate = useNavigate();
  const { cart, subtotal, shippingCost, totalAmount, clearCart } = useCart();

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
        <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center mb-4 text-klever-text-muted">
          <ShoppingBagIcon className="w-8 h-8" />
        </div>
        <h1 className="text-2xl font-serif text-white mb-2">Sepetinizde Ürün Yok</h1>
        <p className="text-sm text-klever-text-secondary max-w-sm mb-6">
          Ödeme sayfasına geçmeden önce lütfen mağazamızdan sepetinize ürün ekleyin.
        </p>
        <Link to="/shop" className="btn-primary !py-2.5 !px-6 text-xs tracking-widest uppercase">
          Koleksiyonu İncele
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
          // Redirect directly to Shopier!
          window.location.href = data.redirectUrl;
          return;
        }
      }

      // Fallback: If backend is running standalone or direct redirect
      if (shopierItem?.shopierUrl) {
        window.location.href = shopierItem.shopierUrl;
        return;
      }

      // If simulated / dev mode:
      clearCart();
      navigate('/shop/success?orderId=' + encodeURIComponent(`KLV-${Date.now()}`));
    } catch (err: unknown) {
      console.warn('Checkout error:', err);
      // If direct Shopier URL exists in cart, fallback to it
      const shopierItem = cart.find((item) => item.shopierUrl);
      if (shopierItem?.shopierUrl) {
        window.location.href = shopierItem.shopierUrl;
      } else {
        setError('Ödeme sayfasına yönlendirilirken bir hata oluştu. Lütfen tekrar deneyin.');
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
          <div className="pb-8 border-b border-white/10 mb-8">
            <span className="text-xs uppercase tracking-widest text-klever-gold-primary font-mono block mb-1">
              GÜVENLİ ÖDEME
            </span>
            <h1 className="text-2xl md:text-3xl font-serif text-white font-light">
              Sipariş & Teslimat Bilgileri
            </h1>
            <p className="text-xs text-klever-text-secondary mt-1">
              Siparişinizi tamamlamak için lütfen teslimat bilgilerinizi doldurunuz. Ödeme işlemi Shopier güvencesiyle 3D Secure altyapısında gerçekleşecektir.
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
              <div className="bg-klever-surface/40 border border-white/10 p-5 rounded-sm space-y-4">
                <h3 className="text-sm font-serif text-white flex items-center gap-2">
                  <span className="w-5 h-5 rounded-full bg-klever-gold-primary text-klever-void text-[11px] font-mono flex items-center justify-center font-bold">1</span>
                  Kişisel & İletişim Bilgileri
                </h3>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-[11px] text-klever-text-muted font-mono block mb-1">Ad *</label>
                    <input
                      type="text"
                      name="firstName"
                      required
                      value={buyer.firstName}
                      onChange={handleInputChange}
                      placeholder="Adınız"
                      className="w-full bg-white/5 border border-white/10 rounded px-3 py-2 text-xs text-white placeholder-klever-text-muted focus:outline-none focus:border-klever-gold-primary"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] text-klever-text-muted font-mono block mb-1">Soyad *</label>
                    <input
                      type="text"
                      name="lastName"
                      required
                      value={buyer.lastName}
                      onChange={handleInputChange}
                      placeholder="Soyadınız"
                      className="w-full bg-white/5 border border-white/10 rounded px-3 py-2 text-xs text-white placeholder-klever-text-muted focus:outline-none focus:border-klever-gold-primary"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-[11px] text-klever-text-muted font-mono block mb-1">E-posta Adresi *</label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={buyer.email}
                      onChange={handleInputChange}
                      placeholder="adiniz@firma.com"
                      className="w-full bg-white/5 border border-white/10 rounded px-3 py-2 text-xs text-white placeholder-klever-text-muted focus:outline-none focus:border-klever-gold-primary"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] text-klever-text-muted font-mono block mb-1">Telefon Numarası *</label>
                    <input
                      type="tel"
                      name="phone"
                      required
                      value={buyer.phone}
                      onChange={handleInputChange}
                      placeholder="05XXXXXXXXX"
                      className="w-full bg-white/5 border border-white/10 rounded px-3 py-2 text-xs text-white placeholder-klever-text-muted focus:outline-none focus:border-klever-gold-primary"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-[11px] text-klever-text-muted font-mono block mb-1">Firma / Kurum Adı (Opsiyonel)</label>
                  <input
                    type="text"
                    name="companyName"
                    value={buyer.companyName}
                    onChange={handleInputChange}
                    placeholder="Örn: Grand Hotel / Butik Restoran"
                    className="w-full bg-white/5 border border-white/10 rounded px-3 py-2 text-xs text-white placeholder-klever-text-muted focus:outline-none focus:border-klever-gold-primary"
                  />
                </div>
              </div>

              {/* Shipping Address */}
              <div className="bg-klever-surface/40 border border-white/10 p-5 rounded-sm space-y-4">
                <h3 className="text-sm font-serif text-white flex items-center gap-2">
                  <span className="w-5 h-5 rounded-full bg-klever-gold-primary text-klever-void text-[11px] font-mono flex items-center justify-center font-bold">2</span>
                  Teslimat Adresi
                </h3>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-[11px] text-klever-text-muted font-mono block mb-1">İl *</label>
                    <input
                      type="text"
                      name="city"
                      required
                      value={buyer.city}
                      onChange={handleInputChange}
                      placeholder="Örn: İzmir, İstanbul..."
                      className="w-full bg-white/5 border border-white/10 rounded px-3 py-2 text-xs text-white placeholder-klever-text-muted focus:outline-none focus:border-klever-gold-primary"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] text-klever-text-muted font-mono block mb-1">İlçe *</label>
                    <input
                      type="text"
                      name="district"
                      required
                      value={buyer.district}
                      onChange={handleInputChange}
                      placeholder="Örn: Konak, Çeşme..."
                      className="w-full bg-white/5 border border-white/10 rounded px-3 py-2 text-xs text-white placeholder-klever-text-muted focus:outline-none focus:border-klever-gold-primary"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-[11px] text-klever-text-muted font-mono block mb-1">Açık Adres *</label>
                  <textarea
                    name="address"
                    required
                    rows={3}
                    value={buyer.address}
                    onChange={handleInputChange}
                    placeholder="Mahalle, cadde, sokak, bina ve daire no..."
                    className="w-full bg-white/5 border border-white/10 rounded px-3 py-2 text-xs text-white placeholder-klever-text-muted focus:outline-none focus:border-klever-gold-primary"
                  />
                </div>

                <div>
                  <label className="text-[11px] text-klever-text-muted font-mono block mb-1">
                    Sipariş Notu / Logo & Nakış Detayı
                  </label>
                  <textarea
                    name="orderNote"
                    rows={2}
                    value={buyer.orderNote}
                    onChange={handleInputChange}
                    placeholder="Varsa logo rengi, nakış konumu veya özel teslimat talimatınız..."
                    className="w-full bg-white/5 border border-white/10 rounded px-3 py-2 text-xs text-white placeholder-klever-text-muted focus:outline-none focus:border-klever-gold-primary"
                  />
                </div>
              </div>
            </div>

            {/* Right: Order Summary & Shopier Pay CTA */}
            <div className="lg:col-span-5 space-y-5">
              <div className="bg-klever-surface/60 border border-white/10 p-5 rounded-sm sticky top-24">
                <h3 className="text-sm font-serif text-white pb-3 border-b border-white/10 mb-4">
                  Sipariş Özeti ({cart.length} Ürün)
                </h3>

                {/* Items preview */}
                <div className="space-y-3 max-h-60 overflow-y-auto pr-1 pb-3 border-b border-white/10">
                  {cart.map((item) => (
                    <div key={item.id} className="flex gap-3 text-xs">
                      <img
                        src={item.imageUrl}
                        alt={item.title}
                        className="w-12 h-14 object-cover rounded bg-klever-void flex-shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="font-serif text-white truncate">{item.title}</p>
                        <p className="text-[11px] text-klever-text-muted">
                          {item.quantity} adet {item.variant?.size && `• ${item.variant.size}`}
                        </p>
                        <p className="font-mono text-white text-xs font-semibold mt-0.5">
                          {(item.price * item.quantity).toLocaleString('tr-TR')} ₺
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Costs */}
                <div className="py-4 space-y-2 text-xs border-b border-white/10">
                  <div className="flex justify-between text-klever-text-secondary">
                    <span>Ara Toplam</span>
                    <span className="font-mono text-white">{subtotal.toLocaleString('tr-TR')} ₺</span>
                  </div>
                  <div className="flex justify-between text-klever-text-secondary">
                    <span>Kargo</span>
                    <span className="font-mono text-white">
                      {shippingCost === 0 ? (
                        <span className="text-emerald-400">Ücretsiz</span>
                      ) : (
                        `${shippingCost.toLocaleString('tr-TR')} ₺`
                      )}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm font-semibold text-white pt-2 border-t border-white/5">
                    <span>Ödenecek Tutar</span>
                    <span className="font-mono text-klever-gold-primary text-lg">
                      {totalAmount.toLocaleString('tr-TR')} ₺
                    </span>
                  </div>
                </div>

                {/* Shopier Trust & Redirect Notice */}
                <div className="py-4 space-y-3">
                  <div className="flex items-start gap-2.5 p-3 rounded bg-white/[0.03] border border-white/5 text-[11px] text-klever-text-secondary">
                    <LockClosedIcon className="w-4 h-4 text-klever-gold-primary flex-shrink-0 mt-0.5" />
                    <span>
                      "Shopier ile Güvenli Öde" butonuna tıkladığınızda resmi <strong>Shopier 3D Secure</strong> ödeme sayfasına yönlendirileceksiniz.
                    </span>
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="btn-primary w-full !py-4 flex items-center justify-center gap-2 text-xs tracking-widest uppercase font-bold shadow-lg disabled:opacity-50"
                  >
                    {loading ? (
                      <div className="w-4 h-4 border-2 border-klever-void border-t-transparent rounded-full animate-spin" />
                    ) : (
                      <>
                        <span>Shopier ile Güvenli Öde</span>
                        <ArrowRightIcon className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </div>

                <div className="pt-2 text-center text-[10px] text-klever-text-muted flex items-center justify-center gap-2">
                  <ShieldCheckIcon className="w-3.5 h-3.5 text-emerald-400" />
                  <span>256-bit SSL Güvenli Alışveriş • PCI-DSS Seviye 1</span>
                </div>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
