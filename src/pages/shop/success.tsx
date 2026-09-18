import { useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { CheckCircleIcon, ArrowRightIcon, EnvelopeIcon } from '@heroicons/react/24/outline';

export default function OrderSuccessPage() {
  const [searchParams] = useSearchParams();
  const { clearCart } = useCart();
  const orderId = searchParams.get('orderId') || `KLV-${Math.floor(100000 + Math.random() * 900000)}`;

  useEffect(() => {
    // Clear the cart on success
    clearCart();
  }, [clearCart]);

  return (
    <div className="min-h-screen bg-klever-primary text-klever-text-primary pt-32 pb-24 px-5 md:px-8">
      <div className="container-max max-w-2xl mx-auto text-center">
        <div className="w-16 h-16 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 flex items-center justify-center mx-auto mb-6">
          <CheckCircleIcon className="w-9 h-9" />
        </div>

        <span className="text-xs uppercase tracking-widest text-klever-gold-primary font-mono block mb-2">
          SİPARİŞİNİZ ALINDI
        </span>

        <h1 className="text-3xl md:text-4xl font-serif text-white font-light mb-4">
          Teşekkür Ederiz, Siparişiniz Başarıyla Oluşturuldu!
        </h1>

        <p className="text-sm text-klever-text-secondary leading-relaxed mb-6">
          Ödemeniz Shopier güvencesiyle başarıyla onaylandı. Siparişinizin her aşamasında size e-posta ve SMS ile bilgilendirme sağlanacaktır.
        </p>

        {/* Order Details Card */}
        <div className="bg-klever-surface/60 border border-white/10 rounded-sm p-6 text-left space-y-4 mb-8">
          <div className="flex justify-between items-center pb-4 border-b border-white/10">
            <span className="text-xs text-klever-text-muted font-mono">Sipariş Referans No</span>
            <span className="text-sm font-mono font-bold text-klever-gold-primary tracking-wider">
              {orderId}
            </span>
          </div>

          <div className="space-y-2 text-xs text-klever-text-secondary">
            <div className="flex items-start gap-2">
              <span className="text-klever-gold-primary">✦</span>
              <span><strong>Logo Onayı:</strong> Nakışlı ürünler için logo yerleşimi ekibimiz tarafından hazırlanıp üretim öncesi onayınıza sunulacaktır.</span>
            </div>
            <div className="flex items-start gap-2">
              <span className="text-klever-gold-primary">✦</span>
              <span><strong>Üretim Süresi:</strong> Kişiye / kuruma özel üretim yaklaşık 7 iş günü sürmektedir.</span>
            </div>
            <div className="flex items-start gap-2">
              <span className="text-klever-gold-primary">✦</span>
              <span><strong>Destek:</strong> Her türlü soru için sipariş numaranız ile birlikte <a href="mailto:sorcnr@gmail.com" className="text-klever-gold-primary underline">sorcnr@gmail.com</a> adresinden bize ulaşabilirsiniz.</span>
            </div>
          </div>
        </div>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            to="/shop"
            className="btn-primary !py-3 !px-8 text-xs tracking-widest uppercase font-semibold flex items-center gap-2"
          >
            <span>Alışverişe Devam Et</span>
            <ArrowRightIcon className="w-4 h-4" />
          </Link>

          <a
            href="mailto:sorcnr@gmail.com"
            className="btn-secondary !py-3 !px-6 text-xs tracking-widest uppercase font-semibold flex items-center gap-2"
          >
            <EnvelopeIcon className="w-4 h-4" />
            <span>Müşteri Hizmetleri</span>
          </a>
        </div>
      </div>
    </div>
  );
}
