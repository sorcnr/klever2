import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  MagnifyingGlassIcon,
  CheckCircleIcon,
  TruckIcon,
  WrenchScrewdriverIcon,
  CheckBadgeIcon,
  ClockIcon,
  ArrowRightIcon,
  PhoneIcon,
  EnvelopeIcon,
  ArrowTopRightOnSquareIcon,
} from '@heroicons/react/24/outline';
import { Order, OrderStatus } from '../../types/shop';
import { orderService } from '../../services/orderService';

export default function OrderTrackingPage() {
  const [searchParams] = useSearchParams();
  const urlOrderId = searchParams.get('orderId') || '';

  const [query, setQuery] = useState(urlOrderId);
  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);

  useEffect(() => {
    if (urlOrderId) {
      handleSearch(urlOrderId);
    }
  }, [urlOrderId]);

  const handleSearch = async (targetQuery?: string) => {
    const q = (targetQuery || query).trim();
    if (!q) return;

    setLoading(true);
    setSearched(true);
    try {
      const found = await orderService.getOrder(q);
      setOrder(found);
    } catch (e) {
      console.error(e);
      setOrder(null);
    } finally {
      setLoading(false);
    }
  };

  const formatMoney = (amount: number, curr?: string) => {
    const activeCurrency = curr || order?.currency || 'TRY';
    return new Intl.NumberFormat(activeCurrency === 'USD' ? 'en-US' : 'tr-TR', {
      style: 'currency',
      currency: activeCurrency,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const STAGES: {
    key: OrderStatus;
    title: string;
    desc: string;
    icon: React.ComponentType<{ className?: string }>;
  }[] = [
    {
      key: 'pending',
      title: 'Sipariş Alındı',
      desc: 'Ödeme ve sipariş detayları sistemimize ulaştı.',
      icon: ClockIcon,
    },
    {
      key: 'in_production',
      title: 'Üretimde (Atölye)',
      desc: 'Kumaş kesimi, titiz dikiş ve özel logo nakış işlemleri atölyemizde yürütülüyor.',
      icon: WrenchScrewdriverIcon,
    },
    {
      key: 'quality_control',
      title: 'Kalite Kontrolde',
      desc: 'Ürünleriniz dikiş mukavemeti, ölçü ve leke kontrolünden geçirilip paketleniyor.',
      icon: CheckBadgeIcon,
    },
    {
      key: 'shipped',
      title: 'Kargoda',
      desc: 'Siparişiniz anlaşmalı kargo firmasına teslim edildi.',
      icon: TruckIcon,
    },
    {
      key: 'delivered',
      title: 'Teslim Edildi',
      desc: 'Siparişiniz teslimat adresinize başarıyla ulaştırıldı.',
      icon: CheckCircleIcon,
    },
  ];

  const getStageIndex = (status: OrderStatus) => {
    switch (status) {
      case 'pending':
        return 0;
      case 'in_production':
        return 1;
      case 'quality_control':
        return 2;
      case 'shipped':
        return 3;
      case 'delivered':
        return 4;
      default:
        return 0;
    }
  };

  return (
    <div className="min-h-screen bg-klever-primary text-klever-text-primary pt-32 pb-24 px-4 sm:px-6 lg:px-16 transition-colors duration-300">
      <div className="container-max max-w-3xl mx-auto space-y-8">
        {/* Page Header */}
        <div className="text-center space-y-3">
          <span className="text-[10px] uppercase tracking-widest text-klever-gold-primary font-mono block">
            KLEVER TEXTILE · SİPARİŞ TAKİBİ
          </span>
          <h1 className="text-3xl md:text-4xl font-serif text-klever-text-primary dark:text-white font-light">
            Siparişinizin Durumunu Öğrenin
          </h1>
          <p className="text-xs text-klever-text-secondary max-w-md mx-auto leading-relaxed">
            Sipariş numaranızı (Örn: <code className="text-klever-gold-primary font-mono">KLV-948123</code>) veya telefon numaranızı girerek canlı aşamaları takip edebilirsiniz.
          </p>
        </div>

        {/* Search Bar */}
        <div className="bg-klever-surface border border-klever-border/15 rounded-xs p-3 shadow-xl">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSearch();
            }}
            className="flex items-center gap-2"
          >
            <div className="relative flex-1">
              <MagnifyingGlassIcon className="w-5 h-5 text-klever-text-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Sipariş no (Örn: KLV-948123) veya Telefon..."
                className="w-full bg-klever-void border border-klever-border/20 rounded-xs pl-11 pr-4 py-3 text-sm font-mono text-klever-text-primary focus:outline-none focus:border-klever-gold-primary transition-colors"
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="btn-primary !py-3 !px-6 text-xs tracking-wider uppercase font-semibold flex items-center gap-2"
            >
              <span>{loading ? 'Aranıyor...' : 'Sorgula'}</span>
              <ArrowRightIcon className="w-4 h-4" />
            </button>
          </form>
        </div>

        {/* Not Found */}
        {searched && !order && !loading && (
          <div className="p-8 text-center bg-klever-surface border border-klever-border/10 rounded-xs space-y-3 animate-fade-in">
            <div className="w-12 h-12 rounded-full bg-red-500/10 text-red-400 flex items-center justify-center mx-auto">
              <ClockIcon className="w-6 h-6" />
            </div>
            <h3 className="text-base font-serif text-white">Sipariş Bulunamadı</h3>
            <p className="text-xs text-klever-text-secondary max-w-sm mx-auto">
              Girdiğiniz bilgiyle eşleşen bir sipariş kaydı bulunamadı. Lütfen sipariş numaranızı kontrol ediniz.
            </p>
          </div>
        )}

        {/* ORDER DETAILS & STEPPER */}
        {order && (
          <div className="space-y-6 animate-fade-in">
            {/* Top Info Banner */}
            <div className="bg-klever-surface border border-klever-border/15 rounded-xs p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <span className="text-[10px] text-klever-gold-primary uppercase font-mono tracking-widest block mb-1">
                  SİPARİŞ DETAYI
                </span>
                <h2 className="text-xl font-serif text-white flex items-center gap-2">
                  <span>#{order.id}</span>
                </h2>
                <div className="text-xs text-klever-text-muted mt-1">
                  Alıcı: <strong className="text-klever-text-primary">{order.buyer.firstName} {order.buyer.lastName}</strong>
                  {order.buyer.companyName && ` (${order.buyer.companyName})`}
                </div>
              </div>

              <div className="text-right sm:text-right">
                <span className="text-[10px] text-klever-text-muted font-mono uppercase block">Toplam Tutar</span>
                <span className="text-xl font-serif font-bold text-klever-gold-primary">
                  {formatMoney(order.totalAmount)}
                </span>
              </div>
            </div>

            {/* LIVE STEPPER */}
            <div className="bg-klever-surface border border-klever-border/15 rounded-xs p-6 sm:p-8 space-y-6">
              <h3 className="text-xs uppercase tracking-widest text-klever-gold-primary font-mono">
                Üretim ve Teslimat Aşamaları
              </h3>

              <div className="space-y-6 relative">
                {STAGES.map((stage, idx) => {
                  const currentIdx = getStageIndex(order.status);
                  const isCompleted = idx <= currentIdx;
                  const isCurrent = idx === currentIdx;
                  const Icon = stage.icon;

                  return (
                    <div key={stage.key} className="flex items-start gap-4 relative group">
                      {/* Vertical line connector */}
                      {idx < STAGES.length - 1 && (
                        <div
                          className={`absolute left-5 top-10 bottom-[-18px] w-0.5 transition-colors ${
                            idx < currentIdx ? 'bg-klever-gold-primary' : 'bg-klever-border/15'
                          }`}
                        />
                      )}

                      {/* Icon circle */}
                      <div
                        className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 border transition-all z-10 ${
                          isCurrent
                            ? 'bg-klever-gold-primary text-klever-void border-klever-gold-primary ring-4 ring-klever-gold-primary/20 scale-110 shadow-lg'
                            : isCompleted
                            ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/40'
                            : 'bg-klever-void text-klever-text-muted border-klever-border/20'
                        }`}
                      >
                        <Icon className="w-5 h-5" />
                      </div>

                      {/* Details */}
                      <div className="flex-1 pb-4">
                        <div className="flex items-center gap-2">
                          <h4
                            className={`text-sm font-medium ${
                              isCurrent
                                ? 'text-klever-gold-primary font-bold'
                                : isCompleted
                                ? 'text-klever-text-primary'
                                : 'text-klever-text-muted'
                            }`}
                          >
                            {stage.title}
                          </h4>
                          {isCurrent && (
                            <span className="px-2 py-0.5 text-[9px] font-mono uppercase bg-klever-gold-primary/15 text-klever-gold-primary border border-klever-gold-primary/30 rounded-xs animate-pulse">
                              Şu Anki Aşama
                            </span>
                          )}
                        </div>

                        <p
                          className={`text-xs mt-1 leading-relaxed ${
                            isCompleted ? 'text-klever-text-secondary' : 'text-klever-text-disabled'
                          }`}
                        >
                          {stage.desc}
                        </p>

                        {/* Extra Cargo Details if Shipped and current stage */}
                        {stage.key === 'shipped' && order.trackingNumber && isCompleted && (
                          <div className="mt-3 p-3 bg-purple-500/10 border border-purple-500/30 rounded-xs flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
                            <div>
                              <span className="text-[10px] uppercase font-mono text-purple-300 block">
                                Kargo Takip Bilgisi
                              </span>
                              <strong className="text-white font-mono">
                                {order.cargoCompany || 'Kargo'}: {order.trackingNumber}
                              </strong>
                            </div>
                            {order.trackingUrl && (
                              <a
                                href={order.trackingUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="px-3 py-1 bg-purple-500 text-white rounded-xs text-[11px] font-medium flex items-center gap-1.5 w-fit hover:bg-purple-600 transition-colors"
                              >
                                <span>Kargom Nerede?</span>
                                <ArrowTopRightOnSquareIcon className="w-3.5 h-3.5" />
                              </a>
                            )}
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* ORDER ITEMS LIST */}
            <div className="bg-klever-surface border border-klever-border/15 rounded-xs p-6 space-y-4">
              <h4 className="text-xs uppercase tracking-widest text-klever-gold-primary font-mono">
                Sipariş Edilen Ürünler
              </h4>

              <div className="divide-y divide-klever-border/10">
                {order.items.map((item) => (
                  <div key={item.id} className="py-3 first:pt-0 last:pb-0 flex items-center gap-4">
                    {item.imageUrl && (
                      <img
                        src={item.imageUrl}
                        alt={item.title}
                        className="w-12 h-14 object-cover rounded-xs border border-klever-border/15"
                      />
                    )}
                    <div className="flex-1 min-w-0">
                      <div className="text-xs font-medium text-white truncate">{item.title}</div>
                      {(item.variation || item.size) && (
                        <div className="text-[11px] text-klever-text-muted font-mono">
                          {item.variation} {item.size ? `· ${item.size}` : ''}
                        </div>
                      )}
                      <div className="text-[11px] text-klever-text-secondary mt-0.5">
                        {item.quantity} Adet × {formatMoney(item.price)}
                      </div>
                    </div>
                    <div className="text-xs font-medium text-klever-gold-primary font-serif">
                      {formatMoney(item.quantity * item.price)}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* NEED HELP / CONTACT BANNER */}
            <div className="p-6 bg-klever-void border border-klever-border/15 rounded-xs flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
              <div>
                <h4 className="text-sm font-serif text-white">Siparişinizle İlgili Bir Soru Mu Var?</h4>
                <p className="text-xs text-klever-text-secondary mt-0.5">
                  Atölye ekibimiz ve müşteri danışmanlarımız hafta içi her gün yanınızda.
                </p>
              </div>

              <div className="flex items-center gap-3">
                <a
                  href="tel:+905332533204"
                  className="btn-secondary !py-2.5 !px-4 text-xs font-semibold flex items-center gap-1.5"
                >
                  <PhoneIcon className="w-4 h-4 text-klever-gold-primary" />
                  <span>0533 253 32 04</span>
                </a>

                <a
                  href="mailto:info@klevertextile.com"
                  className="btn-primary !py-2.5 !px-4 text-xs font-semibold flex items-center gap-1.5"
                >
                  <EnvelopeIcon className="w-4 h-4" />
                  <span>E-Posta Gönder</span>
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
