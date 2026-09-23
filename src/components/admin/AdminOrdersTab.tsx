import React, { useState } from 'react';
import {
  MagnifyingGlassIcon,
  FunnelIcon,
  XMarkIcon,
  CheckCircleIcon,
  TruckIcon,
  WrenchScrewdriverIcon,
  CheckBadgeIcon,
  ClockIcon,
  ArrowTopRightOnSquareIcon,
  PrinterIcon,
  ClipboardDocumentCheckIcon,
  TrashIcon,
  PlusIcon,
  MapPinIcon,
  PhoneIcon,
  EnvelopeIcon,
  BuildingOfficeIcon,
} from '@heroicons/react/24/outline';
import { Order, OrderStatus } from '../../types/shop';
import { orderService } from '../../services/orderService';

interface AdminOrdersTabProps {
  orders: Order[];
  selectedOrder: Order | null;
  onSelectOrder: (order: Order | null) => void;
  onOrderUpdated: () => void;
  isNewOrderModalOpen: boolean;
  setIsNewOrderModalOpen: (open: boolean) => void;
}

const CARGO_CARRIERS = [
  'Yurtiçi Kargo',
  'Aras Kargo',
  'MNG Kargo',
  'Sürat Kargo',
  'PTT Kargo',
  'DHL Express',
  'UPS Kargo',
  'Özel Kurye / Atölye Teslimatı',
];

export const AdminOrdersTab: React.FC<AdminOrdersTabProps> = ({
  orders,
  selectedOrder,
  onSelectOrder,
  onOrderUpdated,
  isNewOrderModalOpen,
  setIsNewOrderModalOpen,
}) => {
  const [selectedFilter, setSelectedFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [updatingStatusId, setUpdatingStatusId] = useState<string | null>(null);

  // Modal edit states
  const [editCargoCarrier, setEditCargoCarrier] = useState('');
  const [editTrackingNumber, setEditTrackingNumber] = useState('');
  const [editInternalNotes, setEditInternalNotes] = useState('');
  const [copiedLink, setCopiedLink] = useState(false);
  const [isSavingDetails, setIsSavingDetails] = useState(false);

  // New manual order form state
  const [newOrderForm, setNewOrderForm] = useState({
    firstName: '',
    lastName: '',
    companyName: '',
    phone: '',
    email: '',
    city: 'İzmir',
    district: '',
    address: '',
    orderNote: '',
    itemTitle: 'Savoy Chef Bib Apron',
    itemPrice: 3700,
    itemQuantity: 10,
    status: 'in_production' as OrderStatus,
    internalNotes: 'Atölye özel üretim siparişi',
  });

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
          <span className="px-2.5 py-1 text-[11px] font-mono tracking-wider rounded-xs bg-amber-500/15 text-amber-400 border border-amber-500/30 flex items-center gap-1.5 w-fit">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
            Üretimde
          </span>
        );
      case 'quality_control':
        return (
          <span className="px-2.5 py-1 text-[11px] font-mono tracking-wider rounded-xs bg-blue-500/15 text-blue-400 border border-blue-500/30 flex items-center gap-1.5 w-fit">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-400" />
            Kalite Kontrolde
          </span>
        );
      case 'shipped':
        return (
          <span className="px-2.5 py-1 text-[11px] font-mono tracking-wider rounded-xs bg-purple-500/15 text-purple-400 border border-purple-500/30 flex items-center gap-1.5 w-fit">
            <span className="w-1.5 h-1.5 rounded-full bg-purple-400" />
            Kargoda
          </span>
        );
      case 'delivered':
        return (
          <span className="px-2.5 py-1 text-[11px] font-mono tracking-wider rounded-xs bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 flex items-center gap-1.5 w-fit">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
            Teslim Edildi
          </span>
        );
      case 'cancelled':
        return (
          <span className="px-2.5 py-1 text-[11px] font-mono tracking-wider rounded-xs bg-red-500/15 text-red-400 border border-red-500/30 flex items-center gap-1.5 w-fit">
            İptal
          </span>
        );
      default:
        return (
          <span className="px-2.5 py-1 text-[11px] font-mono tracking-wider rounded-xs bg-zinc-500/15 text-zinc-300 border border-zinc-500/30 flex items-center gap-1.5 w-fit">
            Beklemede
          </span>
        );
    }
  };

  const handleQuickStatusChange = async (orderId: string, newStatus: OrderStatus) => {
    try {
      setUpdatingStatusId(orderId);
      await orderService.updateOrderStatus(orderId, newStatus);
      onOrderUpdated();
    } catch (e) {
      console.error('Status update failed:', e);
    } finally {
      setUpdatingStatusId(null);
    }
  };

  const handleOpenDetailModal = (order: Order) => {
    onSelectOrder(order);
    setEditCargoCarrier(order.cargoCompany || 'Yurtiçi Kargo');
    setEditTrackingNumber(order.trackingNumber || '');
    setEditInternalNotes(order.internalNotes || '');
  };

  const handleSaveOrderDetails = async () => {
    if (!selectedOrder) return;
    setIsSavingDetails(true);
    try {
      await orderService.updateOrder(selectedOrder.id, {
        cargoCompany: editCargoCarrier,
        trackingNumber: editTrackingNumber,
        internalNotes: editInternalNotes,
      });
      onOrderUpdated();
      // Update local selectedOrder state
      onSelectOrder({
        ...selectedOrder,
        cargoCompany: editCargoCarrier,
        trackingNumber: editTrackingNumber,
        internalNotes: editInternalNotes,
      });
    } catch (e) {
      console.error(e);
    } finally {
      setIsSavingDetails(false);
    }
  };

  const handleCopyTrackingLink = (orderId: string) => {
    const origin = window.location.origin;
    const url = `${origin}/shop/track?orderId=${encodeURIComponent(orderId)}`;
    navigator.clipboard.writeText(url);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2500);
  };

  const handleDeleteOrder = async (orderId: string) => {
    if (window.confirm(`${orderId} kodlu siparişi silmek istediğinize emin misiniz?`)) {
      await orderService.deleteOrder(orderId);
      if (selectedOrder?.id === orderId) {
        onSelectOrder(null);
      }
      onOrderUpdated();
    }
  };

  const handleCreateManualOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    const totalAmount = newOrderForm.itemPrice * newOrderForm.itemQuantity;
    const orderData: Partial<Order> = {
      buyer: {
        firstName: newOrderForm.firstName,
        lastName: newOrderForm.lastName,
        companyName: newOrderForm.companyName,
        phone: newOrderForm.phone,
        email: newOrderForm.email,
        city: newOrderForm.city,
        district: newOrderForm.district,
        address: newOrderForm.address,
        orderNote: newOrderForm.orderNote,
      },
      items: [
        {
          id: `item-${Date.now()}`,
          productId: 'custom-product',
          title: newOrderForm.itemTitle,
          price: newOrderForm.itemPrice,
          quantity: newOrderForm.itemQuantity,
        },
      ],
      subtotal: totalAmount,
      totalAmount,
      status: newOrderForm.status,
      paymentMethod: 'B2B / Kurumsal Fatura',
      paymentStatus: 'paid',
      internalNotes: newOrderForm.internalNotes,
    };

    await orderService.createOrder(orderData);
    setIsNewOrderModalOpen(false);
    onOrderUpdated();
  };

  const filteredOrders = orders.filter((order) => {
    const matchesFilter = selectedFilter === 'all' || order.status === selectedFilter;
    const q = searchQuery.toLowerCase().trim();
    const matchesSearch =
      q === '' ||
      order.id.toLowerCase().includes(q) ||
      order.buyer.firstName.toLowerCase().includes(q) ||
      order.buyer.lastName.toLowerCase().includes(q) ||
      (order.buyer.companyName && order.buyer.companyName.toLowerCase().includes(q)) ||
      order.buyer.phone.toLowerCase().includes(q) ||
      order.buyer.city.toLowerCase().includes(q) ||
      (order.trackingNumber && order.trackingNumber.toLowerCase().includes(q));

    return matchesFilter && matchesSearch;
  });

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Top Header & Search Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-klever-border/10">
        <div>
          <span className="text-[10px] uppercase tracking-widest text-klever-gold-primary font-mono block mb-1">
            SİPARİŞ YÖNETİMİ & AŞAMA TAKİBİ
          </span>
          <h2 className="text-2xl font-serif text-klever-text-primary dark:text-white font-light">
            Sipariş Listesi
          </h2>
          <p className="text-xs text-klever-text-secondary mt-1">
            Üretim bandındaki, kalite kontroldeki ve kargodaki siparişleri tek ekrandan yönetin.
          </p>
        </div>

        <button
          onClick={() => setIsNewOrderModalOpen(true)}
          className="btn-primary !py-2.5 !px-5 text-xs tracking-wider uppercase font-semibold flex items-center gap-2 self-start md:self-auto"
        >
          <PlusIcon className="w-4 h-4" />
          <span>Yeni Sipariş Oluştur</span>
        </button>
      </div>

      {/* Filter Tabs & Search Controls */}
      <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4">
        {/* Filter Chips */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-2 lg:pb-0 scrollbar-none">
          {[
            { id: 'all', label: 'Tümü', count: orders.length },
            {
              id: 'in_production',
              label: 'Üretimde 🧵',
              count: orders.filter((o) => o.status === 'in_production').length,
            },
            {
              id: 'quality_control',
              label: 'Kalite Kontrolde 🔍',
              count: orders.filter((o) => o.status === 'quality_control').length,
            },
            {
              id: 'shipped',
              label: 'Kargoda 🚚',
              count: orders.filter((o) => o.status === 'shipped').length,
            },
            {
              id: 'delivered',
              label: 'Teslim Edildi ✅',
              count: orders.filter((o) => o.status === 'delivered').length,
            },
            {
              id: 'pending',
              label: 'Bekleyen',
              count: orders.filter((o) => o.status === 'pending').length,
            },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setSelectedFilter(tab.id)}
              className={`px-3 py-2 text-xs font-mono rounded-xs whitespace-nowrap transition-all flex items-center gap-2 border ${
                selectedFilter === tab.id
                  ? 'bg-klever-gold-primary text-klever-void font-bold border-klever-gold-primary'
                  : 'bg-klever-surface text-klever-text-secondary border-klever-border/15 hover:border-klever-border/30 hover:text-klever-text-primary'
              }`}
            >
              <span>{tab.label}</span>
              <span
                className={`text-[10px] px-1.5 py-0.5 rounded-full ${
                  selectedFilter === tab.id ? 'bg-klever-void/20 text-klever-void' : 'bg-klever-void text-klever-text-muted'
                }`}
              >
                {tab.count}
              </span>
            </button>
          ))}
        </div>

        {/* Search Input */}
        <div className="relative min-w-[280px]">
          <MagnifyingGlassIcon className="w-4 h-4 text-klever-text-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Sipariş no, müşteri, firma veya takip no..."
            className="w-full bg-klever-surface border border-klever-border/15 rounded-xs pl-10 pr-4 py-2 text-xs text-klever-text-primary focus:outline-none focus:border-klever-gold-primary transition-colors"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-klever-text-muted hover:text-white"
            >
              <XMarkIcon className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Orders Table */}
      <div className="bg-klever-surface border border-klever-border/10 rounded-xs overflow-hidden">
        {filteredOrders.length === 0 ? (
          <div className="p-12 text-center space-y-3">
            <div className="w-12 h-12 rounded-full bg-klever-elevated text-klever-text-muted flex items-center justify-center mx-auto">
              <FunnelIcon className="w-6 h-6" />
            </div>
            <h3 className="text-sm font-serif text-klever-text-primary">Eşleşen sipariş bulunamadı</h3>
            <p className="text-xs text-klever-text-secondary max-w-sm mx-auto">
              Arama kriterlerinize veya seçilen duruma uygun bir sipariş kaydı mevcut değil.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-klever-void text-klever-text-muted font-mono uppercase text-[10px] tracking-wider border-b border-klever-border/10">
                <tr>
                  <th className="py-3.5 px-4">Sipariş No</th>
                  <th className="py-3.5 px-4">Tarih</th>
                  <th className="py-3.5 px-4">Müşteri / Kurum</th>
                  <th className="py-3.5 px-4">Ürünler</th>
                  <th className="py-3.5 px-4">Tutar</th>
                  <th className="py-3.5 px-4">Aşama / Durum</th>
                  <th className="py-3.5 px-4">Kargo Bilgisi</th>
                  <th className="py-3.5 px-4 text-right">İşlemler</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-klever-border/10 text-klever-text-secondary">
                {filteredOrders.map((order) => (
                  <tr
                    key={order.id}
                    className="hover:bg-klever-elevated/40 transition-colors group cursor-pointer"
                    onClick={() => handleOpenDetailModal(order)}
                  >
                    <td className="py-4 px-4 font-mono font-medium text-klever-gold-primary">
                      {order.id}
                    </td>

                    <td className="py-4 px-4 text-klever-text-muted">
                      {new Date(order.createdAt).toLocaleDateString('tr-TR', {
                        day: 'numeric',
                        month: 'short',
                        year: 'numeric',
                      })}
                    </td>

                    <td className="py-4 px-4">
                      <div className="text-klever-text-primary font-medium">
                        {order.buyer.firstName} {order.buyer.lastName}
                      </div>
                      {order.buyer.companyName && (
                        <div className="text-[11px] text-klever-text-muted">{order.buyer.companyName}</div>
                      )}
                      <div className="text-[10px] text-klever-text-disabled">{order.buyer.city}</div>
                    </td>

                    <td className="py-4 px-4 max-w-[220px]">
                      <div className="truncate text-klever-text-primary">
                        {order.items.map((i) => `${i.quantity}x ${i.title}`).join(', ')}
                      </div>
                      <div className="text-[10px] text-klever-text-muted">
                        Toplam {order.items.reduce((s, i) => s + i.quantity, 0)} Parça
                      </div>
                    </td>

                    <td className="py-4 px-4 font-medium text-klever-text-primary">
                      {formatMoney(order.totalAmount)}
                    </td>

                    <td className="py-4 px-4" onClick={(e) => e.stopPropagation()}>
                      <div className="flex items-center gap-2">
                        <select
                          value={order.status}
                          disabled={updatingStatusId === order.id}
                          onChange={(e) =>
                            handleQuickStatusChange(order.id, e.target.value as OrderStatus)
                          }
                          className="bg-klever-void border border-klever-border/20 rounded-xs text-[11px] py-1 px-2 text-klever-text-primary focus:outline-none focus:border-klever-gold-primary font-mono cursor-pointer"
                        >
                          <option value="pending">Yeni / Beklemede</option>
                          <option value="in_production">Üretimde 🧵</option>
                          <option value="quality_control">Kalite Kontrolde 🔍</option>
                          <option value="shipped">Kargoda 🚚</option>
                          <option value="delivered">Teslim Edildi ✅</option>
                          <option value="cancelled">İptal Edildi ❌</option>
                        </select>
                      </div>
                    </td>

                    <td className="py-4 px-4">
                      {order.trackingNumber ? (
                        <div>
                          <div className="text-[11px] font-mono text-purple-400">
                            {order.cargoCompany || 'Kargo'}
                          </div>
                          <div className="text-[10px] font-mono text-klever-text-muted">
                            {order.trackingNumber}
                          </div>
                        </div>
                      ) : (
                        <span className="text-[10px] text-klever-text-disabled font-mono">—</span>
                      )}
                    </td>

                    <td className="py-4 px-4 text-right" onClick={(e) => e.stopPropagation()}>
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          onClick={() => handleOpenDetailModal(order)}
                          className="px-2.5 py-1.5 bg-klever-void hover:bg-klever-gold-primary hover:text-klever-void text-klever-text-primary border border-klever-border/20 rounded-xs text-[11px] font-medium transition-all"
                        >
                          Yönet
                        </button>

                        <button
                          onClick={() => handleDeleteOrder(order.id)}
                          className="p-1.5 text-klever-text-muted hover:text-red-400 hover:bg-red-500/10 rounded-xs transition-colors"
                          title="Siparişi Sil"
                        >
                          <TrashIcon className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* ============================================================== */}
      {/* DETAILED ORDER MANAGEMENT MODAL / DRAWER */}
      {/* ============================================================== */}
      {selectedOrder && (
        <div className="fixed inset-0 z-[250] flex items-center justify-center bg-klever-void/85 backdrop-blur-sm p-4 overflow-y-auto">
          <div className="bg-klever-surface border border-klever-border/20 rounded-xs w-full max-w-4xl max-h-[90vh] overflow-y-auto shadow-2xl relative animate-fade-in my-auto">
            {/* Header */}
            <div className="p-6 border-b border-klever-border/10 flex items-start justify-between sticky top-0 bg-klever-surface z-10">
              <div>
                <div className="flex items-center gap-3">
                  <span className="text-xl font-serif font-light text-klever-text-primary">
                    Sipariş #{selectedOrder.id}
                  </span>
                  {getStatusBadge(selectedOrder.status)}
                </div>
                <div className="text-xs text-klever-text-muted mt-1 font-mono">
                  Oluşturulma: {new Date(selectedOrder.createdAt).toLocaleString('tr-TR')} · Tutar:{' '}
                  <strong className="text-klever-gold-primary font-sans">
                    {formatMoney(selectedOrder.totalAmount)}
                  </strong>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => window.print()}
                  className="p-2 bg-klever-void border border-klever-border/20 text-klever-text-muted hover:text-klever-text-primary rounded-xs transition-colors"
                  title="Sipariş Fişini Yazdır"
                >
                  <PrinterIcon className="w-4 h-4" />
                </button>

                <button
                  onClick={() => onSelectOrder(null)}
                  className="p-2 bg-klever-void border border-klever-border/20 text-klever-text-muted hover:text-white rounded-xs transition-colors"
                >
                  <XMarkIcon className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="p-6 space-y-8">
              {/* STAGE STEPPER (ÜRETİM & LOJİSTİK AŞAMALARI) */}
              <div className="bg-klever-void p-5 rounded-xs border border-klever-border/15 space-y-4">
                <span className="text-[10px] uppercase tracking-widest text-klever-gold-primary font-mono block">
                  CANLI SİPARİŞ AŞAMASI (İŞLEM YAPIN)
                </span>

                <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                  {[
                    { key: 'pending', label: '1. Onay Bekliyor', icon: ClockIcon, color: 'zinc' },
                    {
                      key: 'in_production',
                      label: '2. Üretimde 🧵',
                      icon: WrenchScrewdriverIcon,
                      color: 'amber',
                    },
                    {
                      key: 'quality_control',
                      label: '3. Kalite Kontrol 🔍',
                      icon: CheckBadgeIcon,
                      color: 'blue',
                    },
                    { key: 'shipped', label: '4. Kargoda 🚚', icon: TruckIcon, color: 'purple' },
                    {
                      key: 'delivered',
                      label: '5. Teslim Edildi ✅',
                      icon: CheckCircleIcon,
                      color: 'emerald',
                    },
                  ].map((step) => {
                    const isCurrent = selectedOrder.status === step.key;
                    const Icon = step.icon;

                    return (
                      <button
                        key={step.key}
                        onClick={() =>
                          handleQuickStatusChange(selectedOrder.id, step.key as OrderStatus)
                        }
                        className={`p-3 rounded-xs border text-left flex flex-col justify-between gap-2 transition-all ${
                          isCurrent
                            ? 'bg-klever-elevated border-klever-gold-primary ring-1 ring-klever-gold-primary/50 text-white'
                            : 'bg-klever-surface/60 border-klever-border/10 text-klever-text-secondary hover:border-klever-border/30 hover:text-klever-text-primary'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <Icon className={`w-4 h-4 ${isCurrent ? 'text-klever-gold-primary' : 'text-klever-text-muted'}`} />
                          {isCurrent && <span className="w-2 h-2 rounded-full bg-klever-gold-primary" />}
                        </div>
                        <span className="text-[11px] font-medium leading-tight">{step.label}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Shareable tracking link */}
                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs border-t border-klever-border/10">
                  <span className="text-klever-text-muted">
                    Müşteri Takip Sayfası: <span className="font-mono text-klever-text-secondary">/shop/track?orderId={selectedOrder.id}</span>
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleCopyTrackingLink(selectedOrder.id)}
                      className="px-3 py-1.5 bg-klever-elevated hover:bg-klever-gold-primary hover:text-klever-void text-klever-text-primary border border-klever-border/20 rounded-xs text-[11px] font-mono flex items-center gap-1.5 transition-all"
                    >
                      <ClipboardDocumentCheckIcon className="w-3.5 h-3.5" />
                      <span>{copiedLink ? 'Link Kopyalandı!' : 'Takip Linkini Kopyala'}</span>
                    </button>
                    <a
                      href={`/shop/track?orderId=${encodeURIComponent(selectedOrder.id)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-1.5 bg-klever-elevated text-klever-text-muted hover:text-klever-gold-primary border border-klever-border/20 rounded-xs"
                      title="Yeni Sekmede Aç"
                    >
                      <ArrowTopRightOnSquareIcon className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </div>

              {/* TWO COLUMN GRID: CUSTOMER INFO & ITEMS */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Customer Details */}
                <div className="bg-klever-void/60 p-5 rounded-xs border border-klever-border/10 space-y-4">
                  <h4 className="text-xs uppercase tracking-widest text-klever-gold-primary font-mono">
                    Müşteri & Teslimat Bilgileri
                  </h4>

                  <div className="space-y-3 text-xs">
                    <div>
                      <div className="text-[10px] text-klever-text-muted uppercase">Ad Soyad</div>
                      <div className="text-klever-text-primary font-medium text-sm">
                        {selectedOrder.buyer.firstName} {selectedOrder.buyer.lastName}
                      </div>
                    </div>

                    {selectedOrder.buyer.companyName && (
                      <div className="flex items-start gap-2">
                        <BuildingOfficeIcon className="w-4 h-4 text-klever-gold-primary shrink-0 mt-0.5" />
                        <div>
                          <div className="text-[10px] text-klever-text-muted uppercase">Kurum / Firma</div>
                          <div className="text-klever-text-primary font-medium">
                            {selectedOrder.buyer.companyName}
                          </div>
                        </div>
                      </div>
                    )}

                    <div className="flex items-center gap-2">
                      <PhoneIcon className="w-4 h-4 text-klever-gold-primary shrink-0" />
                      <a
                        href={`tel:${selectedOrder.buyer.phone}`}
                        className="text-klever-text-secondary hover:text-klever-gold-primary"
                      >
                        {selectedOrder.buyer.phone}
                      </a>
                    </div>

                    <div className="flex items-center gap-2">
                      <EnvelopeIcon className="w-4 h-4 text-klever-gold-primary shrink-0" />
                      <a
                        href={`mailto:${selectedOrder.buyer.email}`}
                        className="text-klever-text-secondary hover:text-klever-gold-primary"
                      >
                        {selectedOrder.buyer.email}
                      </a>
                    </div>

                    <div className="flex items-start gap-2 pt-2 border-t border-klever-border/10">
                      <MapPinIcon className="w-4 h-4 text-klever-gold-primary shrink-0 mt-0.5" />
                      <div>
                        <div className="text-[10px] text-klever-text-muted uppercase">Teslimat Adresi</div>
                        <div className="text-klever-text-secondary leading-relaxed">
                          {selectedOrder.buyer.address}
                          <br />
                          {selectedOrder.buyer.district} / {selectedOrder.buyer.city}
                        </div>
                      </div>
                    </div>

                    {selectedOrder.buyer.orderNote && (
                      <div className="p-3 bg-amber-500/10 border border-amber-500/20 rounded-xs text-[11px] text-amber-300">
                        <strong>Müşteri Notu:</strong> {selectedOrder.buyer.orderNote}
                      </div>
                    )}
                  </div>
                </div>

                {/* Items List */}
                <div className="bg-klever-void/60 p-5 rounded-xs border border-klever-border/10 space-y-4">
                  <h4 className="text-xs uppercase tracking-widest text-klever-gold-primary font-mono">
                    Sipariş Kalemleri ({selectedOrder.items.length})
                  </h4>

                  <div className="space-y-3 divide-y divide-klever-border/10">
                    {selectedOrder.items.map((item) => (
                      <div key={item.id} className="pt-3 first:pt-0 flex items-center gap-3">
                        {item.imageUrl ? (
                          <img
                            src={item.imageUrl}
                            alt={item.title}
                            className="w-12 h-14 object-cover rounded-xs border border-klever-border/10"
                          />
                        ) : (
                          <div className="w-12 h-14 bg-klever-elevated rounded-xs flex items-center justify-center text-[10px] text-klever-text-muted">
                            Klever
                          </div>
                        )}
                        <div className="flex-1 min-w-0">
                          <div className="text-xs font-medium text-klever-text-primary truncate">
                            {item.title}
                          </div>
                          {(item.variation || item.size) && (
                            <div className="text-[10px] text-klever-text-muted font-mono">
                              {item.variation} {item.size ? `· ${item.size}` : ''}
                            </div>
                          )}
                          <div className="text-[11px] text-klever-text-secondary mt-0.5">
                            {item.quantity} Adet × {formatMoney(item.price)}
                          </div>
                        </div>
                        <div className="text-xs font-medium text-klever-gold-primary">
                          {formatMoney(item.quantity * item.price)}
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="pt-4 border-t border-klever-border/10 flex justify-between items-center text-xs">
                    <span className="text-klever-text-muted font-mono">Genel Toplam:</span>
                    <span className="text-sm font-serif font-bold text-klever-gold-primary">
                      {formatMoney(selectedOrder.totalAmount)}
                    </span>
                  </div>
                </div>
              </div>

              {/* CARGO & ATELIER NOTES EDITORS */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
                {/* Cargo Information Editor */}
                <div className="bg-klever-void/60 p-5 rounded-xs border border-klever-border/10 space-y-4">
                  <h4 className="text-xs uppercase tracking-widest text-klever-gold-primary font-mono flex items-center gap-2">
                    <TruckIcon className="w-4 h-4" />
                    <span>Kargo & Sevkiyat Bilgisi</span>
                  </h4>

                  <div className="space-y-3 text-xs">
                    <div>
                      <label className="text-[10px] text-klever-text-muted uppercase block mb-1">
                        Kargo Firması
                      </label>
                      <select
                        value={editCargoCarrier}
                        onChange={(e) => setEditCargoCarrier(e.target.value)}
                        className="w-full bg-klever-surface border border-klever-border/15 rounded-xs p-2 text-xs text-klever-text-primary focus:outline-none focus:border-klever-gold-primary"
                      >
                        {CARGO_CARRIERS.map((c) => (
                          <option key={c} value={c}>
                            {c}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="text-[10px] text-klever-text-muted uppercase block mb-1">
                        Kargo Takip No
                      </label>
                      <input
                        type="text"
                        value={editTrackingNumber}
                        onChange={(e) => setEditTrackingNumber(e.target.value)}
                        placeholder="Örn: YK-849201948"
                        className="w-full bg-klever-surface border border-klever-border/15 rounded-xs p-2 text-xs font-mono text-klever-text-primary focus:outline-none focus:border-klever-gold-primary"
                      />
                    </div>
                  </div>
                </div>

                {/* Atelier / Production Notes */}
                <div className="bg-klever-void/60 p-5 rounded-xs border border-klever-border/10 space-y-4">
                  <h4 className="text-xs uppercase tracking-widest text-klever-gold-primary font-mono flex items-center gap-2">
                    <WrenchScrewdriverIcon className="w-4 h-4" />
                    <span>Atölye & Üretim Notları</span>
                  </h4>

                  <div>
                    <label className="text-[10px] text-klever-text-muted uppercase block mb-1">
                      Dahili Notlar (Yalnızca Admin/Atölye Görür)
                    </label>
                    <textarea
                      rows={4}
                      value={editInternalNotes}
                      onChange={(e) => setEditInternalNotes(e.target.value)}
                      placeholder="Örn: Kumaş kesildi, nakış aşamasında. Cuma gününe kadar kalite kontrole devredilecek..."
                      className="w-full bg-klever-surface border border-klever-border/15 rounded-xs p-2 text-xs text-klever-text-primary focus:outline-none focus:border-klever-gold-primary resize-none"
                    />
                  </div>
                </div>
              </div>

              {/* SAVE BUTTON */}
              <div className="flex justify-end gap-3 pt-4 border-t border-klever-border/10">
                <button
                  type="button"
                  onClick={() => onSelectOrder(null)}
                  className="px-4 py-2 border border-klever-border/20 text-xs uppercase tracking-wider text-klever-text-muted hover:text-white rounded-xs transition-colors"
                >
                  Kapat
                </button>
                <button
                  type="button"
                  disabled={isSavingDetails}
                  onClick={handleSaveOrderDetails}
                  className="btn-primary !py-2 !px-6 text-xs uppercase tracking-wider font-semibold"
                >
                  {isSavingDetails ? 'Kaydediliyor...' : 'Değişiklikleri Kaydet'}
                </button>
              </div>

              {/* TIMELINE HISTORY */}
              <div className="pt-4 border-t border-klever-border/10 space-y-3">
                <h4 className="text-xs uppercase tracking-widest text-klever-text-muted font-mono">
                  Süreç Geçmişi & Günlük
                </h4>
                <div className="space-y-2">
                  {selectedOrder.timeline.map((event, idx) => (
                    <div
                      key={idx}
                      className="flex items-start gap-3 text-xs p-2.5 bg-klever-void/40 rounded-xs border border-klever-border/5"
                    >
                      <span className="w-2 h-2 rounded-full bg-klever-gold-primary mt-1.5 shrink-0" />
                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <span className="font-medium text-klever-text-primary">{event.title}</span>
                          <span className="text-[10px] text-klever-text-muted font-mono">
                            {new Date(event.timestamp).toLocaleString('tr-TR')}
                          </span>
                        </div>
                        {event.note && (
                          <p className="text-[11px] text-klever-text-secondary mt-0.5">{event.note}</p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ============================================================== */}
      {/* NEW MANUAL ORDER MODAL */}
      {/* ============================================================== */}
      {isNewOrderModalOpen && (
        <div className="fixed inset-0 z-[250] flex items-center justify-center bg-klever-void/85 backdrop-blur-sm p-4 overflow-y-auto">
          <div className="bg-klever-surface border border-klever-border/20 rounded-xs w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl relative animate-fade-in my-auto p-6 space-y-6">
            <div className="flex items-center justify-between pb-4 border-b border-klever-border/10">
              <div>
                <span className="text-[10px] uppercase tracking-widest text-klever-gold-primary font-mono block">
                  MANUEL SİPARİŞ
                </span>
                <h3 className="text-xl font-serif text-klever-text-primary">
                  Yeni Sipariş Kaydı Oluştur
                </h3>
              </div>
              <button
                onClick={() => setIsNewOrderModalOpen(false)}
                className="p-1.5 text-klever-text-muted hover:text-white"
              >
                <XMarkIcon className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateManualOrder} className="space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-[10px] text-klever-text-muted uppercase block mb-1">
                    Müşteri Adı *
                  </label>
                  <input
                    type="text"
                    required
                    value={newOrderForm.firstName}
                    onChange={(e) =>
                      setNewOrderForm({ ...newOrderForm, firstName: e.target.value })
                    }
                    placeholder="Ad"
                    className="w-full bg-klever-void border border-klever-border/15 rounded-xs p-2.5 text-klever-text-primary focus:outline-none focus:border-klever-gold-primary"
                  />
                </div>

                <div>
                  <label className="text-[10px] text-klever-text-muted uppercase block mb-1">
                    Müşteri Soyadı *
                  </label>
                  <input
                    type="text"
                    required
                    value={newOrderForm.lastName}
                    onChange={(e) =>
                      setNewOrderForm({ ...newOrderForm, lastName: e.target.value })
                    }
                    placeholder="Soyad"
                    className="w-full bg-klever-void border border-klever-border/15 rounded-xs p-2.5 text-klever-text-primary focus:outline-none focus:border-klever-gold-primary"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-[10px] text-klever-text-muted uppercase block mb-1">
                    Kurum / Otel / Restoran Adı
                  </label>
                  <input
                    type="text"
                    value={newOrderForm.companyName}
                    onChange={(e) =>
                      setNewOrderForm({ ...newOrderForm, companyName: e.target.value })
                    }
                    placeholder="Örn: Swissôtel The Bosphorus"
                    className="w-full bg-klever-void border border-klever-border/15 rounded-xs p-2.5 text-klever-text-primary focus:outline-none focus:border-klever-gold-primary"
                  />
                </div>

                <div>
                  <label className="text-[10px] text-klever-text-muted uppercase block mb-1">
                    Telefon Numarası *
                  </label>
                  <input
                    type="text"
                    required
                    value={newOrderForm.phone}
                    onChange={(e) => setNewOrderForm({ ...newOrderForm, phone: e.target.value })}
                    placeholder="+90 5XX XXX XX XX"
                    className="w-full bg-klever-void border border-klever-border/15 rounded-xs p-2.5 text-klever-text-primary focus:outline-none focus:border-klever-gold-primary"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-[10px] text-klever-text-muted uppercase block mb-1">
                    Şehir
                  </label>
                  <input
                    type="text"
                    value={newOrderForm.city}
                    onChange={(e) => setNewOrderForm({ ...newOrderForm, city: e.target.value })}
                    placeholder="Şehir"
                    className="w-full bg-klever-void border border-klever-border/15 rounded-xs p-2.5 text-klever-text-primary focus:outline-none focus:border-klever-gold-primary"
                  />
                </div>

                <div>
                  <label className="text-[10px] text-klever-text-muted uppercase block mb-1">
                    E-Posta
                  </label>
                  <input
                    type="email"
                    value={newOrderForm.email}
                    onChange={(e) => setNewOrderForm({ ...newOrderForm, email: e.target.value })}
                    placeholder="ornek@hotel.com"
                    className="w-full bg-klever-void border border-klever-border/15 rounded-xs p-2.5 text-klever-text-primary focus:outline-none focus:border-klever-gold-primary"
                  />
                </div>
              </div>

              <div>
                <label className="text-[10px] text-klever-text-muted uppercase block mb-1">
                  Teslimat Adresi
                </label>
                <textarea
                  rows={2}
                  value={newOrderForm.address}
                  onChange={(e) => setNewOrderForm({ ...newOrderForm, address: e.target.value })}
                  placeholder="Detaylı teslimat adresi..."
                  className="w-full bg-klever-void border border-klever-border/15 rounded-xs p-2.5 text-klever-text-primary focus:outline-none focus:border-klever-gold-primary resize-none"
                />
              </div>

              {/* Product and Status */}
              <div className="p-4 bg-klever-void/60 rounded-xs border border-klever-border/10 space-y-4">
                <span className="text-[10px] uppercase tracking-widest text-klever-gold-primary font-mono block">
                  Ürün ve Süreç
                </span>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="sm:col-span-2">
                    <label className="text-[10px] text-klever-text-muted uppercase block mb-1">
                      Ürün Adı
                    </label>
                    <input
                      type="text"
                      value={newOrderForm.itemTitle}
                      onChange={(e) =>
                        setNewOrderForm({ ...newOrderForm, itemTitle: e.target.value })
                      }
                      className="w-full bg-klever-surface border border-klever-border/15 rounded-xs p-2 text-klever-text-primary"
                    />
                  </div>

                  <div>
                    <label className="text-[10px] text-klever-text-muted uppercase block mb-1">
                      Adet
                    </label>
                    <input
                      type="number"
                      min={1}
                      value={newOrderForm.itemQuantity}
                      onChange={(e) =>
                        setNewOrderForm({
                          ...newOrderForm,
                          itemQuantity: parseInt(e.target.value) || 1,
                        })
                      }
                      className="w-full bg-klever-surface border border-klever-border/15 rounded-xs p-2 text-klever-text-primary font-mono"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="text-[10px] text-klever-text-muted uppercase block mb-1">
                      Birim Fiyat (TL)
                    </label>
                    <input
                      type="number"
                      value={newOrderForm.itemPrice}
                      onChange={(e) =>
                        setNewOrderForm({
                          ...newOrderForm,
                          itemPrice: parseFloat(e.target.value) || 0,
                        })
                      }
                      className="w-full bg-klever-surface border border-klever-border/15 rounded-xs p-2 text-klever-text-primary font-mono"
                    />
                  </div>

                  <div>
                    <label className="text-[10px] text-klever-text-muted uppercase block mb-1">
                      Başlangıç Aşaması
                    </label>
                    <select
                      value={newOrderForm.status}
                      onChange={(e) =>
                        setNewOrderForm({
                          ...newOrderForm,
                          status: e.target.value as OrderStatus,
                        })
                      }
                      className="w-full bg-klever-surface border border-klever-border/15 rounded-xs p-2 text-klever-text-primary"
                    >
                      <option value="in_production">Üretimde 🧵</option>
                      <option value="quality_control">Kalite Kontrolde 🔍</option>
                      <option value="shipped">Kargoda 🚚</option>
                      <option value="pending">Onay Bekliyor</option>
                    </select>
                  </div>
                </div>

                <div className="text-right text-xs pt-2">
                  <span className="text-klever-text-muted">Hesaplanan Tutar: </span>
                  <strong className="text-klever-gold-primary font-serif text-sm">
                    {formatMoney(newOrderForm.itemPrice * newOrderForm.itemQuantity)}
                  </strong>
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-klever-border/10">
                <button
                  type="button"
                  onClick={() => setIsNewOrderModalOpen(false)}
                  className="px-4 py-2 border border-klever-border/20 text-xs uppercase tracking-wider text-klever-text-muted hover:text-white rounded-xs"
                >
                  Vazgeç
                </button>
                <button
                  type="submit"
                  className="btn-primary !py-2 !px-6 text-xs uppercase tracking-wider font-semibold"
                >
                  Siparişi Kaydet
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
