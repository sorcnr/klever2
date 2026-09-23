import React from 'react';
import {
  CurrencyDollarIcon,
  ShoppingBagIcon,
  WrenchScrewdriverIcon,
  CheckBadgeIcon,
  ArrowTrendingUpIcon,
  ArrowRightIcon,
  ArrowDownTrayIcon,
  PlusIcon,
} from '@heroicons/react/24/outline';
import { AdminStats, Order, OrderStatus } from '../../types/shop';
import { orderService } from '../../services/orderService';

interface AdminDashboardTabProps {
  stats: AdminStats;
  onSelectOrder: (order: Order) => void;
  onSwitchTab: (tab: 'orders' | 'products') => void;
  onNewOrder: () => void;
  onNewProduct: () => void;
}

export const AdminDashboardTab: React.FC<AdminDashboardTabProps> = ({
  stats,
  onSelectOrder,
  onSwitchTab,
  onNewOrder,
  onNewProduct,
}) => {
  const formatMoney = (amount: number) => {
    return new Intl.NumberFormat('tr-TR', {
      style: 'currency',
      currency: 'TRY',
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const getStatusBadge = (status: OrderStatus) => {
    switch (status) {
      case 'in_production':
        return (
          <span className="px-2.5 py-1 text-[11px] font-mono tracking-wider rounded-md bg-amber-500/10 text-amber-400 border border-amber-500/20 flex items-center gap-1.5 w-fit shadow-[0_0_10px_rgba(245,158,11,0.1)]">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
            Üretimde
          </span>
        );
      case 'quality_control':
        return (
          <span className="px-2.5 py-1 text-[11px] font-mono tracking-wider rounded-md bg-blue-500/10 text-blue-400 border border-blue-500/20 flex items-center gap-1.5 w-fit shadow-[0_0_10px_rgba(59,130,246,0.1)]">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-400" />
            Kalite Kontrolde
          </span>
        );
      case 'shipped':
        return (
          <span className="px-2.5 py-1 text-[11px] font-mono tracking-wider rounded-md bg-purple-500/10 text-purple-400 border border-purple-500/20 flex items-center gap-1.5 w-fit shadow-[0_0_10px_rgba(168,85,247,0.1)]">
            <span className="w-1.5 h-1.5 rounded-full bg-purple-400" />
            Kargoda
          </span>
        );
      case 'delivered':
        return (
          <span className="px-2.5 py-1 text-[11px] font-mono tracking-wider rounded-md bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 flex items-center gap-1.5 w-fit shadow-[0_0_10px_rgba(16,185,129,0.1)]">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
            Teslim Edildi
          </span>
        );
      case 'cancelled':
        return (
          <span className="px-2.5 py-1 text-[11px] font-mono tracking-wider rounded-md bg-red-500/10 text-red-400 border border-red-500/20 flex items-center gap-1.5 w-fit shadow-[0_0_10px_rgba(239,68,68,0.1)]">
            İptal
          </span>
        );
      default:
        return (
          <span className="px-2.5 py-1 text-[11px] font-mono tracking-wider rounded-md bg-zinc-500/10 text-zinc-300 border border-zinc-500/20 flex items-center gap-1.5 w-fit">
            Beklemede
          </span>
        );
    }
  };

  const totalActive =
    (stats.counts.in_production || 0) +
    (stats.counts.quality_control || 0) +
    (stats.counts.shipped || 0);

  const totalCalculable = Math.max(stats.totalOrders, 1);
  const pProduction = Math.round(((stats.counts.in_production || 0) / totalCalculable) * 100);
  const pQC = Math.round(((stats.counts.quality_control || 0) / totalCalculable) * 100);
  const pShipped = Math.round(((stats.counts.shipped || 0) / totalCalculable) * 100);
  const pDelivered = Math.round(((stats.counts.delivered || 0) / totalCalculable) * 100);

  const getInitials = (firstName: string, lastName: string) => {
    return `${firstName.charAt(0)}${lastName.charAt(0)}`.toUpperCase();
  };

  return (
    <div className="space-y-10 animate-fade-in pb-10">
      {/* Top Action & Welcome Bar */}
      <div className="relative flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8">
        {/* Subtle gradient line separator */}
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-klever-gold-primary/20 to-transparent" />
        
        {/* Decorative background pattern */}
        <div className="absolute inset-0 opacity-[0.02] pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '24px 24px' }}></div>

        <div className="relative z-10">
          <span className="text-[11px] uppercase tracking-widest text-klever-gold-primary font-mono block mb-2 font-medium">
            KLEVER TEXTILE · YÖNETİM MERKEZİ
          </span>
          <h1 className="text-3xl md:text-4xl font-serif text-white font-light tracking-wide">
            Genel Bakış & <span className="bg-clip-text text-transparent bg-gradient-to-r from-klever-gold-primary to-klever-gold-light">Sipariş İstatistikleri</span>
          </h1>
          <p className="text-sm text-klever-text-secondary mt-3 max-w-xl">
            Atölye üretim aşamaları, kalite kontrol, kargo sevkiyatları ve anlık finansal durum.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 relative z-10">
          <button
            onClick={onNewOrder}
            className="btn-primary !py-2.5 !px-5 text-xs tracking-wider uppercase font-semibold flex items-center gap-2 shadow-[0_0_20px_rgba(196,169,106,0.15)] hover:shadow-[0_0_25px_rgba(196,169,106,0.25)] transition-all"
            title="Manuel Sipariş Ekle"
          >
            <PlusIcon className="w-4 h-4" />
            <span>Manuel Sipariş</span>
          </button>

          <button
            onClick={onNewProduct}
            className="btn-secondary !py-2.5 !px-5 text-xs tracking-wider uppercase font-semibold flex items-center gap-2 hover:bg-white/[0.05] transition-all"
            title="Yeni Ürün Ekle"
          >
            <PlusIcon className="w-4 h-4" />
            <span>Yeni Ürün</span>
          </button>

          <button
            onClick={() => orderService.exportOrdersToCsv(stats.recentOrders)}
            className="p-2.5 bg-white/[0.03] backdrop-blur-md border border-klever-border/15 rounded-md text-klever-text-muted hover:text-klever-gold-primary hover:border-klever-gold-primary/40 hover:bg-klever-gold-primary/5 transition-all duration-300"
            title="Siparişleri CSV Olarak İndir"
          >
            <ArrowDownTrayIcon className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {/* Total Revenue */}
        <div className="bg-white/[0.03] backdrop-blur-xl border border-klever-border/10 rounded-xl p-6 relative overflow-hidden group hover:border-klever-gold-primary/30 transition-all duration-300 hover:shadow-[0_0_30px_rgba(196,169,106,0.08)] hover:-translate-y-1">
          <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-klever-gold-light/40 to-klever-gold-primary/10 opacity-0 group-hover:opacity-100 transition-opacity" />
          
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs text-klever-text-muted uppercase tracking-widest font-mono font-medium">
              Toplam Ciro
            </span>
            <div className="w-10 h-10 rounded-full bg-klever-gold-primary/10 text-klever-gold-primary flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
              <CurrencyDollarIcon className="w-5 h-5" />
            </div>
          </div>
          <div className="text-3xl font-serif font-light text-white tracking-tight">
            {formatMoney(stats.totalRevenue)}
          </div>
          <div className="mt-4 flex items-center gap-1.5 text-xs text-emerald-400">
            <ArrowTrendingUpIcon className="w-4 h-4" />
            <span>Ort. Sepet: {formatMoney(stats.averageOrderValue)}</span>
          </div>
          
          {/* Sparkline decorative */}
          <div className="absolute bottom-0 right-0 w-24 h-12 opacity-10 flex items-end justify-end gap-1 p-2">
            {[40, 70, 45, 90, 65, 100].map((h, i) => (
              <div key={i} className="w-1.5 bg-klever-gold-primary rounded-t-sm" style={{ height: `${h}%` }} />
            ))}
          </div>
        </div>

        {/* Total Orders */}
        <div className="bg-white/[0.03] backdrop-blur-xl border border-klever-border/10 rounded-xl p-6 relative overflow-hidden group hover:border-klever-border/30 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_0_30px_rgba(255,255,255,0.03)]">
          <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-white/20 to-white/5 opacity-0 group-hover:opacity-100 transition-opacity" />
          
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs text-klever-text-muted uppercase tracking-widest font-mono font-medium">
              Toplam Sipariş
            </span>
            <div className="w-10 h-10 rounded-full bg-white/5 text-klever-text-secondary flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
              <ShoppingBagIcon className="w-5 h-5" />
            </div>
          </div>
          <div className="text-3xl font-serif font-light text-white tracking-tight">
            {stats.totalOrders} <span className="text-sm text-klever-text-muted font-sans font-normal ml-1">Adet</span>
          </div>
          <div className="mt-4 text-xs text-klever-text-secondary">
            Aktif Süreçte: <strong className="text-klever-gold-primary font-medium">{totalActive} Sipariş</strong>
          </div>
        </div>

        {/* In Production */}
        <div className="bg-amber-500/[0.02] backdrop-blur-xl border border-amber-500/20 rounded-xl p-6 relative overflow-hidden group hover:border-amber-500/40 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_0_30px_rgba(245,158,11,0.08)]">
          <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-amber-400/40 to-amber-600/10 opacity-0 group-hover:opacity-100 transition-opacity" />
          
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs text-amber-500/80 uppercase tracking-widest font-mono font-medium">
              Üretimde (Atölye)
            </span>
            <div className="w-10 h-10 rounded-full bg-amber-500/10 text-amber-500 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
              <WrenchScrewdriverIcon className="w-5 h-5" />
            </div>
          </div>
          <div className="text-3xl font-serif font-light text-white tracking-tight">
            {stats.counts.in_production || 0} <span className="text-sm text-amber-500/50 font-sans font-normal ml-1">Sipariş</span>
          </div>
          <div className="mt-4 text-xs text-amber-500/70 flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-amber-500 animate-ping opacity-75" />
            <span>Kumaş kesim & nakış bandında</span>
          </div>
        </div>

        {/* Quality Control & Shipped */}
        <div className="bg-blue-500/[0.02] backdrop-blur-xl border border-blue-500/20 rounded-xl p-6 relative overflow-hidden group hover:border-blue-500/40 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_0_30px_rgba(59,130,246,0.08)]">
          <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-blue-400/40 to-blue-600/10 opacity-0 group-hover:opacity-100 transition-opacity" />
          
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs text-blue-500/80 uppercase tracking-widest font-mono font-medium">
              Kalite & Sevkiyat
            </span>
            <div className="w-10 h-10 rounded-full bg-blue-500/10 text-blue-500 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
              <CheckBadgeIcon className="w-5 h-5" />
            </div>
          </div>
          <div className="text-3xl font-serif font-light text-white tracking-tight">
            {(stats.counts.quality_control || 0) + (stats.counts.shipped || 0)}{' '}
            <span className="text-sm text-blue-500/50 font-sans font-normal ml-1">Sipariş</span>
          </div>
          <div className="mt-4 flex items-center justify-between text-xs text-blue-500/70">
            <div className="flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full bg-blue-400/50" /> KK: {stats.counts.quality_control || 0}</div>
            <div className="flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full bg-purple-400/50" /> Kargo: {stats.counts.shipped || 0}</div>
            <div className="flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full bg-emerald-400/50" /> Teslim: {stats.counts.delivered || 0}</div>
          </div>
        </div>
      </div>

      {/* Production Pipeline Distribution */}
      <div className="bg-white/[0.02] backdrop-blur-xl border border-klever-border/15 rounded-xl p-8 space-y-6 shadow-lg relative overflow-hidden">
        {/* Subtle decorative glow */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-klever-gold-primary/5 rounded-full blur-3xl pointer-events-none -translate-y-1/2 translate-x-1/4" />
        
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 relative z-10">
          <div>
            <h3 className="text-base font-serif font-medium text-white uppercase tracking-widest">
              Sipariş Süreç Dağılımı
            </h3>
            <p className="text-sm text-klever-text-muted mt-1">
              Siparişlerin üretimden teslimata kadar aşama dağılımı (Pipeline)
            </p>
          </div>
          <button
            onClick={() => onSwitchTab('orders')}
            className="text-xs font-semibold uppercase tracking-wider text-klever-gold-primary hover:text-klever-gold-light flex items-center gap-1.5 transition-colors group self-start sm:self-auto px-4 py-2 bg-klever-gold-primary/5 hover:bg-klever-gold-primary/10 rounded-md border border-klever-gold-primary/10"
          >
            <span>Tüm Siparişleri Yönet</span>
            <ArrowRightIcon className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        {/* Multi-segment Progress Bar */}
        <div className="w-full h-4 bg-black/40 rounded-full flex gap-1 shadow-inner relative z-10 p-0.5">
          <div
            style={{ width: `${pProduction}%` }}
            className="bg-gradient-to-r from-amber-600 to-amber-500 rounded-full relative group shadow-[0_0_10px_rgba(245,158,11,0.2)] flex items-center justify-center overflow-hidden transition-all hover:brightness-110"
            title={`Üretimde: ${stats.counts.in_production || 0} (%${pProduction})`}
          >
            {pProduction > 8 && <span className="text-[9px] font-bold text-black/60">{pProduction}%</span>}
          </div>
          <div
            style={{ width: `${pQC}%` }}
            className="bg-gradient-to-r from-blue-600 to-blue-500 rounded-full relative group shadow-[0_0_10px_rgba(59,130,246,0.2)] flex items-center justify-center overflow-hidden transition-all hover:brightness-110"
            title={`Kalite Kontrolde: ${stats.counts.quality_control || 0} (%${pQC})`}
          >
            {pQC > 8 && <span className="text-[9px] font-bold text-black/60">{pQC}%</span>}
          </div>
          <div
            style={{ width: `${pShipped}%` }}
            className="bg-gradient-to-r from-purple-600 to-purple-500 rounded-full relative group shadow-[0_0_10px_rgba(168,85,247,0.2)] flex items-center justify-center overflow-hidden transition-all hover:brightness-110"
            title={`Kargoda: ${stats.counts.shipped || 0} (%${pShipped})`}
          >
            {pShipped > 8 && <span className="text-[9px] font-bold text-white/80">{pShipped}%</span>}
          </div>
          <div
            style={{ width: `${pDelivered}%` }}
            className="bg-gradient-to-r from-emerald-600 to-emerald-500 rounded-full relative group shadow-[0_0_10px_rgba(16,185,129,0.2)] flex items-center justify-center overflow-hidden transition-all hover:brightness-110"
            title={`Teslim Edildi: ${stats.counts.delivered || 0} (%${pDelivered})`}
          >
            {pDelivered > 8 && <span className="text-[9px] font-bold text-black/60">{pDelivered}%</span>}
          </div>
        </div>

        {/* Pipeline Legend - Mini Stat Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6 mt-2 relative z-10">
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-klever-gold-primary/20 to-transparent" />
          
          <div className="bg-amber-500/5 border border-amber-500/10 rounded-lg p-4 relative overflow-hidden">
            <div className="flex items-center gap-2 mb-1">
              <span className="w-2.5 h-2.5 rounded-full bg-amber-500 shadow-[0_0_8px_rgba(245,158,11,0.6)]" />
              <div className="text-xs text-white font-medium uppercase tracking-wider">Üretimde</div>
            </div>
            <div className="flex items-end gap-2 mt-2">
              <div className="text-xl font-serif text-amber-400">{stats.counts.in_production || 0}</div>
              <div className="text-[11px] text-amber-500/60 font-mono mb-1">%{pProduction}</div>
            </div>
          </div>

          <div className="bg-blue-500/5 border border-blue-500/10 rounded-lg p-4 relative overflow-hidden">
            <div className="flex items-center gap-2 mb-1">
              <span className="w-2.5 h-2.5 rounded-full bg-blue-500 shadow-[0_0_8px_rgba(59,130,246,0.6)]" />
              <div className="text-xs text-white font-medium uppercase tracking-wider">Kalite Kontrol</div>
            </div>
            <div className="flex items-end gap-2 mt-2">
              <div className="text-xl font-serif text-blue-400">{stats.counts.quality_control || 0}</div>
              <div className="text-[11px] text-blue-500/60 font-mono mb-1">%{pQC}</div>
            </div>
          </div>

          <div className="bg-purple-500/5 border border-purple-500/10 rounded-lg p-4 relative overflow-hidden">
            <div className="flex items-center gap-2 mb-1">
              <span className="w-2.5 h-2.5 rounded-full bg-purple-500 shadow-[0_0_8px_rgba(168,85,247,0.6)]" />
              <div className="text-xs text-white font-medium uppercase tracking-wider">Kargoda</div>
            </div>
            <div className="flex items-end gap-2 mt-2">
              <div className="text-xl font-serif text-purple-400">{stats.counts.shipped || 0}</div>
              <div className="text-[11px] text-purple-500/60 font-mono mb-1">%{pShipped}</div>
            </div>
          </div>

          <div className="bg-emerald-500/5 border border-emerald-500/10 rounded-lg p-4 relative overflow-hidden">
            <div className="flex items-center gap-2 mb-1">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.6)]" />
              <div className="text-xs text-white font-medium uppercase tracking-wider">Teslim Edildi</div>
            </div>
            <div className="flex items-end gap-2 mt-2">
              <div className="text-xl font-serif text-emerald-400">{stats.counts.delivered || 0}</div>
              <div className="text-[11px] text-emerald-500/60 font-mono mb-1">%{pDelivered}</div>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Orders Table */}
      <div className="bg-white/[0.02] backdrop-blur-xl border border-klever-border/15 rounded-xl overflow-hidden shadow-lg group hover:shadow-[0_0_30px_rgba(196,169,106,0.03)] transition-all duration-500">
        <div className="relative p-6">
          <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-klever-gold-primary/30 to-transparent opacity-60" />
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h3 className="text-base font-serif font-medium text-white uppercase tracking-widest">
                Son Siparişler
              </h3>
              <p className="text-sm text-klever-text-muted mt-1">
                En son verilen ve süreci devam eden sipariş listesi
              </p>
            </div>
            <button
              onClick={() => onSwitchTab('orders')}
              className="text-xs font-semibold uppercase tracking-wider text-klever-gold-primary hover:text-klever-gold-light flex items-center gap-1.5 transition-colors self-start sm:self-auto px-4 py-2 bg-white/5 hover:bg-white/10 rounded-md border border-white/5"
            >
              <span>Tümünü Gör ({stats.totalOrders})</span>
              <ArrowRightIcon className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm whitespace-nowrap">
            <thead className="bg-black/20 text-klever-text-muted font-mono uppercase text-[11px] tracking-widest border-b border-klever-border/10">
              <tr>
                <th className="py-4 px-6 font-medium">Sipariş Kodu</th>
                <th className="py-4 px-6 font-medium">Tarih</th>
                <th className="py-4 px-6 font-medium">Müşteri Bilgisi</th>
                <th className="py-4 px-6 font-medium">Tutar</th>
                <th className="py-4 px-6 font-medium">Durum</th>
                <th className="py-4 px-6 text-right font-medium">İşlem</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-klever-border/10 text-klever-text-secondary">
              {stats.recentOrders.slice(0, 5).map((order) => (
                <tr
                  key={order.id}
                  className="hover:bg-white/[0.03] transition-all duration-200 cursor-pointer relative group/row"
                  onClick={() => onSelectOrder(order)}
                >
                  <td className="py-4 px-6">
                    {/* Left border highlight on hover */}
                    <div className="absolute left-0 top-0 bottom-0 w-0.5 bg-klever-gold-primary opacity-0 group-hover/row:opacity-100 transition-opacity" />
                    <span className="font-mono text-klever-gold-primary font-medium tracking-wide">
                      {order.id}
                    </span>
                  </td>
                  <td className="py-4 px-6 text-xs text-klever-text-muted">
                    {new Date(order.createdAt).toLocaleDateString('tr-TR', {
                      day: 'numeric',
                      month: 'short',
                      year: 'numeric',
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                  </td>
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-klever-gold-primary/10 border border-klever-gold-primary/20 flex items-center justify-center text-xs font-medium text-klever-gold-primary shrink-0">
                        {getInitials(order.buyer.firstName, order.buyer.lastName)}
                      </div>
                      <div>
                        <div className="text-white font-medium text-sm">
                          {order.buyer.firstName} {order.buyer.lastName}
                        </div>
                        {order.buyer.companyName && (
                          <div className="text-[11px] text-klever-text-muted mt-0.5">{order.buyer.companyName}</div>
                        )}
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-6">
                    <div className="font-medium text-white text-sm">
                      {formatMoney(order.totalAmount)}
                    </div>
                  </td>
                  <td className="py-4 px-6">{getStatusBadge(order.status)}</td>
                  <td className="py-4 px-6 text-right">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onSelectOrder(order);
                      }}
                      className="px-4 py-2 bg-white/5 hover:bg-klever-gold-primary hover:text-black text-white border border-white/10 hover:border-klever-gold-primary rounded-md text-[11px] font-semibold tracking-wide transition-all duration-300 shadow-sm"
                    >
                      İncele
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
