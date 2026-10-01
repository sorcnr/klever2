import React, { createContext, useContext, useState, useEffect, useCallback, useMemo } from 'react';
import { CartItem, Product, ProductVariation } from '../types/shop';
import { resolvePrimaryProductImage } from '../utils/productImages';

interface CartContextType {
  cart: CartItem[];
  addItem: (
    product: Product,
    quantity?: number,
    variant?: { size?: string; color?: string; style?: string },
    variation?: ProductVariation
  ) => void;
  removeItem: (cartItemId: string) => void;
  updateQuantity: (cartItemId: string, quantity: number) => void;
  clearCart: () => void;
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  totalItems: number;
  subtotal: number;
  shippingCost: number;
  totalAmount: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

const CART_STORAGE_KEY = 'klever_cart_v1';
const FREE_SHIPPING_THRESHOLD = 1500; // Free shipping above 1500 TL
const STANDARD_SHIPPING_FEE = 90; // Standard shipping fee

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(CART_STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [isCartOpen, setIsCartOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch (e) {
      console.error('Failed to save cart to localStorage:', e);
    }
  }, [cart]);

  const addItem = useCallback(
    (
      product: Product,
      quantity = 1,
      variant?: { size?: string; color?: string; style?: string },
      variation?: ProductVariation
    ) => {
      const minOrder = product.minOrder || 1;
      const addQty = Math.max(quantity, minOrder);

      const styleKey = variation?.id || variant?.style || '';
      const sizeKey = variant?.size || 'standard';
      const colorKey = variant?.color || '';
      const compositeId = `${product._id}-${styleKey}-${sizeKey}-${colorKey}`;

      const itemPrice = variation?.price ?? product.price;
      const itemImage = variation?.imageUrl || resolvePrimaryProductImage(product);
      const combinedVariant = {
        ...variant,
        style: variant?.style || variation?.nameTr || variation?.name,
      };

      setCart((prev) => {
        const existing = prev.find((item) => item.id === compositeId);
        if (existing) {
          return prev.map((item) =>
            item.id === compositeId
              ? { ...item, quantity: item.quantity + addQty }
              : item
          );
        }
        return [
          ...prev,
          {
            id: compositeId,
            productId: product._id,
            title: product.title,
            price: itemPrice,
            priceUsd: product.priceUsd,
            currency: product.currency || 'TRY',
            imageUrl: itemImage,
            quantity: addQty,
            minOrder: product.minOrder || 1,
            variation,
            variant: combinedVariant,
            shopierUrl: product.shopierUrl,
            shopierId: product.shopierId,
          },
        ];
      });

      setIsCartOpen(true);
    },
    []
  );

  const removeItem = useCallback((cartItemId: string) => {
    setCart((prev) => prev.filter((item) => item.id !== cartItemId));
  }, []);

  const updateQuantity = useCallback((cartItemId: string, newQty: number) => {
    if (newQty <= 0) {
      setCart((prev) => prev.filter((item) => item.id !== cartItemId));
      return;
    }
    setCart((prev) =>
      prev.map((item) => {
        if (item.id === cartItemId) {
          const validQty = Math.max(item.minOrder || 1, newQty);
          return { ...item, quantity: validQty };
        }
        return item;
      })
    );
  }, []);

  const clearCart = useCallback(() => {
    setCart([]);
  }, []);

  const totalItems = useMemo(() => cart.reduce((sum, item) => sum + item.quantity, 0), [cart]);
  const subtotal = useMemo(
    () => cart.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [cart]
  );
  const shippingCost = useMemo(
    () => (subtotal === 0 || subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : STANDARD_SHIPPING_FEE),
    [subtotal]
  );
  const totalAmount = useMemo(() => subtotal + shippingCost, [subtotal, shippingCost]);

  const value = useMemo(
    () => ({
      cart,
      addItem,
      removeItem,
      updateQuantity,
      clearCart,
      isCartOpen,
      setIsCartOpen,
      totalItems,
      subtotal,
      shippingCost,
      totalAmount,
    }),
    [
      cart,
      addItem,
      removeItem,
      updateQuantity,
      clearCart,
      isCartOpen,
      totalItems,
      subtotal,
      shippingCost,
      totalAmount,
    ]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

// eslint-disable-next-line react-refresh/only-export-components
export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
