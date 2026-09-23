import React, { useState } from 'react';
import {
  PlusIcon,
  MagnifyingGlassIcon,
  PencilSquareIcon,
  TrashIcon,
  ArrowPathIcon,
  XMarkIcon,
} from '@heroicons/react/24/outline';
import { Product } from '../../types/shop';
import { productService } from '../../services/productService';

interface AdminProductsTabProps {
  products: Product[];
  onProductsUpdated: () => void;
  isAddModalOpen: boolean;
  setIsAddModalOpen: (open: boolean) => void;
}

const CATEGORIES = [
  { id: 'all', label: 'Tüm Kategoriler' },
  { id: 'kitchen', label: 'Kitchen (Mutfak & Şef)' },
  { id: 'hotel', label: 'Hotel (Otel & Housekeeping)' },
  { id: 'spa', label: 'Spa & Wellness' },
  { id: 'corporate', label: 'Corporate & Servis' },
];

export const AdminProductsTab: React.FC<AdminProductsTabProps> = ({
  products,
  onProductsUpdated,
  isAddModalOpen,
  setIsAddModalOpen,
}) => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  // Add/Edit Form State
  const [formData, setFormData] = useState<Partial<Product>>({
    title: '',
    category: 'kitchen',
    price: 3700,
    priceUsd: 110,
    currency: 'TRY',
    badge: 'YENİ KOLEKSİYON',
    minOrder: 10,
    stockQuantity: 100,
    inStock: true,
    imageUrl: '',
    description: '',
    specs: [],
  });

  const [specInput, setSpecInput] = useState('');

  const formatMoney = (amount: number) => {
    return new Intl.NumberFormat('tr-TR', {
      style: 'currency',
      currency: 'TRY',
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const handleOpenAddModal = () => {
    setEditingProduct(null);
    setFormData({
      title: '',
      category: 'kitchen',
      price: 3700,
      priceUsd: 110,
      currency: 'TRY',
      badge: 'YENİ KOLEKSİYON',
      minOrder: 10,
      stockQuantity: 100,
      inStock: true,
      imageUrl: 'https://cdn.shopier.app/pictures_large/klevertextile_a956a722-ed62-474c-9e86-48da4a3547a8.png',
      description: 'Lüks hospitality konseptleri için üretilmiş özel tasarım Klever önlük.',
      specs: [
        '%65 Polyester, %35 Viskon (220 gsm Premium Gabardin)',
        'Leke ve sıvı itici apre kaplama',
        'Endüstriyel yıkamaya dayanıklı',
        'Özel logo nakış ve baskı imkanı',
      ],
    });
    setIsAddModalOpen(true);
  };

  const handleOpenEditModal = (product: Product) => {
    setEditingProduct(product);
    setFormData({
      ...product,
      priceUsd: product.priceUsd ?? Math.round(product.price / 35),
      specs: product.specs || [],
    });
    setIsAddModalOpen(true);
  };

  const handleToggleStock = async (product: Product) => {
    await productService.toggleStock(product._id);
    onProductsUpdated();
  };

  const handleDeleteProduct = async (product: Product) => {
    if (window.confirm(`"${product.title}" ürününü silmek istediğinize emin misiniz?`)) {
      await productService.deleteProduct(product._id);
      onProductsUpdated();
    }
  };

  const handleAddSpec = () => {
    if (specInput.trim()) {
      setFormData({
        ...formData,
        specs: [...(formData.specs || []), specInput.trim()],
      });
      setSpecInput('');
    }
  };

  const handleRemoveSpec = (index: number) => {
    const updated = (formData.specs || []).filter((_, i) => i !== index);
    setFormData({ ...formData, specs: updated });
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (editingProduct) {
      await productService.updateProduct(editingProduct._id, formData);
    } else {
      await productService.createProduct(formData);
    }
    setIsAddModalOpen(false);
    onProductsUpdated();
  };

  const handleResetDefaults = () => {
    if (
      window.confirm(
        'Tüm özel eklenen veya değiştirilen ürünleri sıfırlayıp varsayılan kataloğa dönmek istiyor musunuz?'
      )
    ) {
      productService.resetToDefaults();
      onProductsUpdated();
    }
  };

  const filteredProducts = products.filter((p) => {
    const matchesCategory = selectedCategory === 'all' || p.category === selectedCategory;
    const q = searchQuery.toLowerCase().trim();
    const matchesSearch =
      q === '' ||
      p.title.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q) ||
      p._id.toLowerCase().includes(q);
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Top Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-klever-border/10">
        <div>
          <span className="text-[10px] uppercase tracking-widest text-klever-gold-primary font-mono block mb-1">
            ÜRÜN KATALOĞU & STOK YÖNETİMİ
          </span>
          <h2 className="text-2xl font-serif text-klever-text-primary dark:text-white font-light">
            Klever Mağaza Ürünleri
          </h2>
          <p className="text-xs text-klever-text-secondary mt-1">
            Ürün fiyatlarını, stok durumlarını, koleksiyon rozetlerini ve açıklamalarını düzenleyin.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={handleResetDefaults}
            className="p-2.5 bg-klever-surface border border-klever-border/15 rounded-xs text-klever-text-muted hover:text-klever-gold-primary hover:border-klever-gold-primary/40 transition-colors"
            title="Varsayılan Kataloğa Sıfırla"
          >
            <ArrowPathIcon className="w-4 h-4" />
          </button>

          <button
            onClick={handleOpenAddModal}
            className="btn-primary !py-2.5 !px-5 text-xs tracking-wider uppercase font-semibold flex items-center gap-2"
          >
            <PlusIcon className="w-4 h-4" />
            <span>Yeni Ürün Ekle</span>
          </button>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
        {/* Category Selector */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-2 sm:pb-0 scrollbar-none">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-3 py-2 text-xs font-mono rounded-xs whitespace-nowrap transition-all border ${
                selectedCategory === cat.id
                  ? 'bg-klever-gold-primary text-klever-void font-bold border-klever-gold-primary'
                  : 'bg-klever-surface text-klever-text-secondary border-klever-border/15 hover:border-klever-border/30 hover:text-klever-text-primary'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Search Box */}
        <div className="relative min-w-[260px]">
          <MagnifyingGlassIcon className="w-4 h-4 text-klever-text-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Ürün adı, açıklama veya kod..."
            className="w-full bg-klever-surface border border-klever-border/15 rounded-xs pl-10 pr-4 py-2 text-xs text-klever-text-primary focus:outline-none focus:border-klever-gold-primary transition-colors"
          />
        </div>
      </div>

      {/* Products Table */}
      <div className="bg-klever-surface border border-klever-border/10 rounded-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-klever-void text-klever-text-muted font-mono uppercase text-[10px] tracking-wider border-b border-klever-border/10">
              <tr>
                <th className="py-3.5 px-4">Görsel</th>
                <th className="py-3.5 px-4">Ürün Adı & Rozet</th>
                <th className="py-3.5 px-4">Kategori</th>
                <th className="py-3.5 px-4">Fiyat</th>
                <th className="py-3.5 px-4">Stok Durumu</th>
                <th className="py-3.5 px-4">Min. Sipariş</th>
                <th className="py-3.5 px-4 text-right">İşlemler</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-klever-border/10 text-klever-text-secondary">
              {filteredProducts.map((product) => (
                <tr key={product._id} className="hover:bg-klever-elevated/40 transition-colors">
                  <td className="py-3 px-4">
                    {product.imageUrl ? (
                      <img
                        src={product.imageUrl}
                        alt={product.title}
                        className="w-12 h-14 object-cover rounded-xs border border-klever-border/10"
                      />
                    ) : (
                      <div className="w-12 h-14 bg-klever-elevated rounded-xs flex items-center justify-center text-[10px] text-klever-text-muted font-mono">
                        Klever
                      </div>
                    )}
                  </td>

                  <td className="py-3 px-4 max-w-xs">
                    <div className="text-klever-text-primary font-medium">{product.title}</div>
                    {product.badge && (
                      <span className="inline-block mt-1 px-1.5 py-0.5 text-[9px] font-mono tracking-widest uppercase bg-klever-gold-primary/10 text-klever-gold-primary border border-klever-gold-primary/20 rounded-xs">
                        {product.badge}
                      </span>
                    )}
                  </td>

                  <td className="py-3 px-4 uppercase font-mono text-[11px] text-klever-text-muted">
                    {product.category}
                  </td>

                  <td className="py-3 px-4">
                    <div className="font-medium text-klever-text-primary font-serif text-sm">
                      {formatMoney(product.price)}
                    </div>
                    <div className="text-[11px] font-mono text-klever-gold-primary">
                      ${product.priceUsd ?? Math.round(product.price / 35)} USD
                    </div>
                  </td>

                  <td className="py-3 px-4">
                    <button
                      onClick={() => handleToggleStock(product)}
                      className={`px-2.5 py-1 text-[11px] font-mono rounded-xs border flex items-center gap-1.5 transition-all ${
                        product.inStock !== false
                          ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30 hover:bg-emerald-500/20'
                          : 'bg-red-500/10 text-red-400 border-red-500/30 hover:bg-red-500/20'
                      }`}
                    >
                      <span
                        className={`w-1.5 h-1.5 rounded-full ${
                          product.inStock !== false ? 'bg-emerald-400' : 'bg-red-400'
                        }`}
                      />
                      <span>{product.inStock !== false ? 'Stokta Var' : 'Tükendi'}</span>
                    </button>
                  </td>

                  <td className="py-3 px-4 font-mono text-klever-text-muted">
                    {product.minOrder || 1} Adet
                  </td>

                  <td className="py-3 px-4 text-right">
                    <div className="flex items-center justify-end gap-1.5">
                      <button
                        onClick={() => handleOpenEditModal(product)}
                        className="p-1.5 text-klever-text-muted hover:text-klever-gold-primary hover:bg-klever-elevated rounded-xs transition-colors"
                        title="Düzenle"
                      >
                        <PencilSquareIcon className="w-4 h-4" />
                      </button>

                      <button
                        onClick={() => handleDeleteProduct(product)}
                        className="p-1.5 text-klever-text-muted hover:text-red-400 hover:bg-red-500/10 rounded-xs transition-colors"
                        title="Sil"
                      >
                        <TrashIcon className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* ============================================================== */}
      {/* ADD / EDIT PRODUCT MODAL */}
      {/* ============================================================== */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-[250] flex items-center justify-center bg-klever-void/85 backdrop-blur-sm p-4 overflow-y-auto">
          <div className="bg-klever-surface border border-klever-border/20 rounded-xs w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl relative animate-fade-in my-auto p-6 space-y-6">
            <div className="flex items-center justify-between pb-4 border-b border-klever-border/10">
              <div>
                <span className="text-[10px] uppercase tracking-widest text-klever-gold-primary font-mono block">
                  ÜRÜN DÜZENLEME
                </span>
                <h3 className="text-xl font-serif text-klever-text-primary">
                  {editingProduct ? 'Ürünü Güncelle' : 'Yeni Ürün Ekle'}
                </h3>
              </div>
              <button
                onClick={() => setIsAddModalOpen(false)}
                className="p-1.5 text-klever-text-muted hover:text-white"
              >
                <XMarkIcon className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleFormSubmit} className="space-y-4 text-xs">
              <div>
                <label className="text-[10px] text-klever-text-muted uppercase block mb-1">
                  Ürün Başlığı *
                </label>
                <input
                  type="text"
                  required
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  placeholder="Örn: Savoy Şef Önlüğü"
                  className="w-full bg-klever-void border border-klever-border/15 rounded-xs p-2.5 text-klever-text-primary focus:outline-none focus:border-klever-gold-primary"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-[10px] text-klever-text-muted uppercase block mb-1">
                    Kategori
                  </label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className="w-full bg-klever-void border border-klever-border/15 rounded-xs p-2.5 text-klever-text-primary focus:outline-none focus:border-klever-gold-primary"
                  >
                    <option value="kitchen">Kitchen (Mutfak & Şef)</option>
                    <option value="hotel">Hotel (Otel & Housekeeping)</option>
                    <option value="spa">Spa & Wellness</option>
                    <option value="corporate">Corporate & Servis</option>
                  </select>
                </div>

                <div>
                  <label className="text-[10px] text-klever-text-muted uppercase block mb-1">
                    Koleksiyon Rozeti (Badge)
                  </label>
                  <input
                    type="text"
                    value={formData.badge}
                    onChange={(e) => setFormData({ ...formData, badge: e.target.value })}
                    placeholder="Örn: SAVOY COLLECTION veya YENİ"
                    className="w-full bg-klever-void border border-klever-border/15 rounded-xs p-2.5 text-klever-text-primary focus:outline-none focus:border-klever-gold-primary"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div>
                  <label className="text-[10px] text-klever-text-muted uppercase block mb-1">
                    Fiyat (TL ₺) *
                  </label>
                  <input
                    type="number"
                    required
                    min={0}
                    value={formData.price}
                    onChange={(e) =>
                      setFormData({ ...formData, price: parseFloat(e.target.value) || 0 })
                    }
                    className="w-full bg-klever-void border border-klever-border/15 rounded-xs p-2.5 text-klever-text-primary font-mono focus:outline-none focus:border-klever-gold-primary"
                  />
                </div>

                <div>
                  <label className="text-[10px] text-klever-text-muted uppercase block mb-1">
                    Fiyat (USD $) *
                  </label>
                  <input
                    type="number"
                    min={0}
                    value={formData.priceUsd ?? ''}
                    onChange={(e) =>
                      setFormData({ ...formData, priceUsd: parseFloat(e.target.value) || 0 })
                    }
                    placeholder="Örn: 110"
                    className="w-full bg-klever-void border border-klever-border/15 rounded-xs p-2.5 text-klever-text-primary font-mono focus:outline-none focus:border-klever-gold-primary"
                  />
                </div>

                <div>
                  <label className="text-[10px] text-klever-text-muted uppercase block mb-1">
                    Min. Sipariş Adedi
                  </label>
                  <input
                    type="number"
                    min={1}
                    value={formData.minOrder}
                    onChange={(e) =>
                      setFormData({ ...formData, minOrder: parseInt(e.target.value) || 1 })
                    }
                    className="w-full bg-klever-void border border-klever-border/15 rounded-xs p-2.5 text-klever-text-primary font-mono focus:outline-none focus:border-klever-gold-primary"
                  />
                </div>

                <div>
                  <label className="text-[10px] text-klever-text-muted uppercase block mb-1">
                    Stok Durumu
                  </label>
                  <button
                    type="button"
                    onClick={() => setFormData({ ...formData, inStock: !formData.inStock })}
                    className={`w-full py-2.5 px-3 rounded-xs border text-xs font-mono transition-all flex items-center justify-center gap-2 ${
                      formData.inStock !== false
                        ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30'
                        : 'bg-red-500/10 text-red-400 border-red-500/30'
                    }`}
                  >
                    <span>{formData.inStock !== false ? 'Stokta Var' : 'Tükendi'}</span>
                  </button>
                </div>
              </div>

              <div>
                <label className="text-[10px] text-klever-text-muted uppercase block mb-1">
                  Ürün Görsel URL'si
                </label>
                <input
                  type="url"
                  value={formData.imageUrl}
                  onChange={(e) => setFormData({ ...formData, imageUrl: e.target.value })}
                  placeholder="https://..."
                  className="w-full bg-klever-void border border-klever-border/15 rounded-xs p-2.5 text-klever-text-primary focus:outline-none focus:border-klever-gold-primary"
                />
              </div>

              <div>
                <label className="text-[10px] text-klever-text-muted uppercase block mb-1">
                  Ürün Açıklaması
                </label>
                <textarea
                  rows={3}
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Kumaş, kalıp, kullanım alanı ve logo seçenekleri..."
                  className="w-full bg-klever-void border border-klever-border/15 rounded-xs p-2.5 text-klever-text-primary focus:outline-none focus:border-klever-gold-primary resize-none"
                />
              </div>

              {/* Specs Editor */}
              <div className="space-y-2">
                <label className="text-[10px] text-klever-text-muted uppercase block">
                  Teknik Özellikler (Maddeler)
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={specInput}
                    onChange={(e) => setSpecInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        handleAddSpec();
                      }
                    }}
                    placeholder="Yeni özellik ekle (Örn: %65 Pamuk)..."
                    className="flex-1 bg-klever-void border border-klever-border/15 rounded-xs p-2 text-klever-text-primary focus:outline-none focus:border-klever-gold-primary"
                  />
                  <button
                    type="button"
                    onClick={handleAddSpec}
                    className="px-3 bg-klever-elevated text-klever-gold-primary border border-klever-border/20 rounded-xs hover:bg-klever-gold-primary hover:text-klever-void transition-colors"
                  >
                    Ekle
                  </button>
                </div>

                <div className="space-y-1.5 pt-1">
                  {(formData.specs || []).map((spec, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between gap-2 p-1.5 bg-klever-void/40 rounded-xs border border-klever-border/5 text-[11px]"
                    >
                      <span className="text-klever-text-secondary truncate">• {spec}</span>
                      <button
                        type="button"
                        onClick={() => handleRemoveSpec(index)}
                        className="text-klever-text-muted hover:text-red-400 p-0.5"
                      >
                        <XMarkIcon className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-klever-border/10">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="px-4 py-2 border border-klever-border/20 text-xs uppercase tracking-wider text-klever-text-muted hover:text-white rounded-xs"
                >
                  Vazgeç
                </button>
                <button
                  type="submit"
                  className="btn-primary !py-2 !px-6 text-xs uppercase tracking-wider font-semibold"
                >
                  {editingProduct ? 'Güncellemeleri Kaydet' : 'Ürünü Ekle'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
