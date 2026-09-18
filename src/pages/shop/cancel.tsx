import { Link } from 'react-router-dom';
import { XCircleIcon, ArrowLeftIcon, ShoppingBagIcon } from '@heroicons/react/24/outline';

export default function OrderCancelPage() {
  return (
    <div className="min-h-screen bg-klever-primary text-klever-text-primary pt-32 pb-24 px-5 md:px-8">
      <div className="container-max max-w-xl mx-auto text-center">
        <div className="w-16 h-16 rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/30 flex items-center justify-center mx-auto mb-6">
          <XCircleIcon className="w-9 h-9" />
        </div>

        <span className="text-xs uppercase tracking-widest text-amber-400 font-mono block mb-2">
          ÖDEME TAMAMLANAMADI
        </span>

        <h1 className="text-2xl md:text-3xl font-serif text-white font-light mb-4">
          Ödeme İşlemi İptal Edildi
        </h1>

        <p className="text-sm text-klever-text-secondary leading-relaxed mb-8">
          Shopier ödeme adımı tamamlanmadı veya iptal edildi. Sepetinizdeki ürünler korunmuştur, dilediğiniz zaman siparişinizi tekrar deneyebilirsiniz.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            to="/shop/checkout"
            className="btn-primary !py-3 !px-8 text-xs tracking-widest uppercase font-semibold flex items-center gap-2"
          >
            <ShoppingBagIcon className="w-4 h-4" />
            <span>Ödemeyi Tekrar Dene</span>
          </Link>

          <Link
            to="/shop"
            className="btn-secondary !py-3 !px-6 text-xs tracking-widest uppercase font-semibold flex items-center gap-2"
          >
            <ArrowLeftIcon className="w-4 h-4" />
            <span>Mağazaya Dön</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
