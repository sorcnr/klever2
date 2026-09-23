import { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import {
  ChartBarIcon,
  ShoppingBagIcon,
  ArchiveBoxIcon,
  ArrowLeftOnRectangleIcon,
  ArrowTopRightOnSquareIcon,
  TruckIcon,
} from '@heroicons/react/24/outline';
import { Order, Product, AdminStats } from '../../types/shop';
import { orderService } from '../../services/orderService';
import { productService } from '../../services/productService';
import { AdminAuthModal } from '../../components/admin/AdminAuthModal';
import { AdminDashboardTab } from '../../components/admin/AdminDashboardTab';
import { AdminOrdersTab } from '../../components/admin/AdminOrdersTab';
import { AdminProductsTab } from '../../components/admin/AdminProductsTab';

export default function AdminPage() {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    return sessionStorage.getItem('klever_admin_auth') === 'true';
  });

  const [activeTab, setActiveTab] = useState<'dashboard' | 'orders' | 'products'>('dashboard');
  const [orders, setOrders] = useState<Order[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [stats, setStats] = useState<AdminStats>({
    totalRevenue: 0,
    totalOrders: 0,
    averageOrderValue: 0,
    counts: {
      pending: 0,
      in_production: 0,
      quality_control: 0,
      shipped: 0,
      delivered: 0,
      cancelled: 0,
    },
    recentOrders: [],
  });

  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [isNewOrderModalOpen, setIsNewOrderModalOpen] = useState(false);
  const [isAddProductModalOpen, setIsAddProductModalOpen] = useState(false);
  const [loading, setLoading] = useState(true);

  const loadData = useCallback(async () => {
    setLoading(true);
    try {
      const [fetchedOrders, fetchedStats, fetchedProducts] = await Promise.all([
        orderService.fetchOrders(),
        orderService.getStats(),
        productService.getProducts(),
      ]);
      setOrders(fetchedOrders);
      setStats(fetchedStats);
      setProducts(fetchedProducts);
    } catch (err) {
      console.error('Failed to load admin data:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (isAuthenticated) {
      loadData();
    }
  }, [isAuthenticated, loadData]);

  const handleLogout = () => {
    sessionStorage.removeItem('klever_admin_auth');
    setIsAuthenticated(false);
  };

  const handleSelectOrderFromDashboard = (order: Order) => {
    setSelectedOrder(order);
    setActiveTab('orders');
  };

  if (!isAuthenticated) {
    return <AdminAuthModal onSuccess={() => setIsAuthenticated(true)} />;
  }

  return (
    <div className="min-h-screen bg-klever-primary text-klever-text-primary pt-24 pb-20 transition-colors duration-300 relative overflow-hidden">
      {/* Background Mesh (Optional subtlety for premium feel) */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-64 bg-klever-gold-primary/5 blur-[120px] rounded-full pointer-events-none opacity-50" />
      
      <div className="container-max px-4 sm:px-6 lg:px-16 relative z-10">
        {/* Navigation Bar & Header - Floating Glass Panel */}
        <div className="relative mb-10 mt-4 rounded-xl backdrop-blur-xl bg-klever-surface/80 border border-white/[0.06] shadow-2xl overflow-hidden group transition-all duration-300 hover:shadow-[0_0_30px_rgba(196,169,106,0.03)]">
          {/* Subtle gold gradient line at top */}
          <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-klever-gold-primary/40 to-transparent" />
          
          <div className="p-4 sm:p-5 flex flex-col md:flex-row md:items-center justify-between gap-6">
            {/* Logo & Navigation Tabs */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-8">
              
              {/* KLEVER ADMIN Badge */}
              <div className="flex items-center gap-3">
                <div className="relative flex items-center justify-center w-6 h-6">
                  {/* Diamond shape */}
                  <div className="absolute w-3 h-3 bg-klever-gold-primary rotate-45 group-hover:scale-110 transition-transform duration-500 shadow-[0_0_10px_rgba(196,169,106,0.5)]" />
                  <div className="absolute w-1.5 h-1.5 bg-klever-void rotate-45" />
                </div>
                <div className="flex flex-col">
                  <span className="text-[10px] font-serif font-bold text-klever-gold-primary tracking-[0.2em] uppercase leading-none mb-1">
                    Klever
                  </span>
                  <span className="text-xs font-mono text-white tracking-widest uppercase leading-none">
                    Admin
                  </span>
                </div>
              </div>

              {/* Decorative Separator */}
              <div className="hidden sm:block w-[1px] h-8 bg-gradient-to-b from-transparent via-white/10 to-transparent" />

              {/* Tabs */}
              <div className="flex flex-wrap items-center gap-2">
                {[
                  { id: 'dashboard', icon: ChartBarIcon, label: 'Genel Bakış', count: null },
                  { id: 'orders', icon: ShoppingBagIcon, label: 'Siparişler', count: orders.length },
                  { id: 'products', icon: ArchiveBoxIcon, label: 'Ürünler', count: products.length }
                ].map((tab) => {
                  const isActive = activeTab === tab.id;
                  const Icon = tab.icon;
                  
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id as any)}
                      className={`relative px-4 py-2.5 rounded-full flex items-center gap-2.5 transition-all duration-300 ${
                        isActive
                          ? 'bg-white/[0.04] text-klever-gold-primary'
                          : 'text-klever-text-muted hover:text-klever-text-primary hover:bg-white/[0.02]'
                      }`}
                    >
                      <Icon className={`w-4 h-4 sm:w-5 sm:h-5 ${isActive ? 'drop-shadow-[0_0_8px_rgba(196,169,106,0.4)]' : ''}`} />
                      <span className="text-xs font-mono tracking-wide">
                        {tab.label}
                        {tab.count !== null && <span className="ml-1.5 opacity-60">({tab.count})</span>}
                      </span>
                      
                      {/* Active Indicator Glow/Underline */}
                      {isActive && (
                        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1/2 h-[2px] bg-klever-gold-primary rounded-t-full shadow-[0_-2px_10px_rgba(196,169,106,0.6)]" />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Quick links & Logout */}
            <div className="flex items-center gap-4 self-start md:self-auto pl-1 sm:pl-0">
              <Link
                to="/shop/track"
                target="_blank"
                className="group flex items-center gap-2 px-3 py-1.5 rounded-full text-[11px] font-mono text-klever-text-muted hover:text-klever-gold-light transition-all duration-300"
              >
                <TruckIcon className="w-4 h-4 group-hover:-translate-y-0.5 transition-transform" />
                <span>Takip</span>
                <ArrowTopRightOnSquareIcon className="w-3.5 h-3.5 opacity-50" />
              </Link>

              <div className="w-[1px] h-4 bg-gradient-to-b from-transparent via-white/10 to-transparent" />

              <Link
                to="/shop"
                className="px-3 py-1.5 rounded-full text-[11px] font-mono text-klever-text-muted hover:text-white transition-all duration-300"
              >
                Mağaza
              </Link>

              <div className="w-[1px] h-4 bg-gradient-to-b from-transparent via-white/10 to-transparent" />

              <button
                onClick={handleLogout}
                className="group flex items-center justify-center w-8 h-8 rounded-full text-klever-text-muted hover:text-red-400 hover:bg-red-500/10 hover:shadow-[0_0_15px_rgba(239,68,68,0.2)] transition-all duration-300"
                title="Çıkış Yap"
              >
                <ArrowLeftOnRectangleIcon className="w-4 h-4 sm:w-5 sm:h-5 group-hover:-translate-x-0.5 transition-transform" />
              </button>
            </div>
          </div>
        </div>

        {/* Tab Contents */}
        {loading ? (
          <div className="py-32 flex flex-col items-center justify-center space-y-6">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-klever-gold-primary animate-bounce shadow-[0_0_10px_rgba(196,169,106,0.6)]" style={{ animationDelay: '0ms' }} />
              <div className="w-2 h-2 rounded-full bg-klever-gold-primary animate-bounce shadow-[0_0_10px_rgba(196,169,106,0.6)]" style={{ animationDelay: '150ms' }} />
              <div className="w-2 h-2 rounded-full bg-klever-gold-primary animate-bounce shadow-[0_0_10px_rgba(196,169,106,0.6)]" style={{ animationDelay: '300ms' }} />
            </div>
            <p className="text-[10px] text-klever-gold-primary/70 font-mono tracking-[0.2em] uppercase">
              Veriler Yükleniyor
            </p>
          </div>
        ) : (
          <>
            {activeTab === 'dashboard' && (
              <AdminDashboardTab
                stats={stats}
                onSelectOrder={handleSelectOrderFromDashboard}
                onSwitchTab={setActiveTab}
                onNewOrder={() => {
                  setActiveTab('orders');
                  setIsNewOrderModalOpen(true);
                }}
                onNewProduct={() => {
                  setActiveTab('products');
                  setIsAddProductModalOpen(true);
                }}
              />
            )}

            {activeTab === 'orders' && (
              <AdminOrdersTab
                orders={orders}
                selectedOrder={selectedOrder}
                onSelectOrder={setSelectedOrder}
                onOrderUpdated={loadData}
                isNewOrderModalOpen={isNewOrderModalOpen}
                setIsNewOrderModalOpen={setIsNewOrderModalOpen}
              />
            )}

            {activeTab === 'products' && (
              <AdminProductsTab
                products={products}
                onProductsUpdated={loadData}
                isAddModalOpen={isAddProductModalOpen}
                setIsAddModalOpen={setIsAddProductModalOpen}
              />
            )}
          </>
        )}
      </div>
    </div>
  );
}
