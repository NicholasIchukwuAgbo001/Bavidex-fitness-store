import React, { createContext, useContext, useState, useEffect } from 'react';
import { Product, PRODUCTS } from '../data/products';

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface FlyItem {
  id: string;
  imageUrl: string;
  startX: number;
  startY: number;
}

interface AppContextType {
  cart: CartItem[];
  wishlist: string[]; // List of product IDs
  addToCart: (product: Product, quantity?: number) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  toggleWishlist: (productId: string) => void;
  isInWishlist: (productId: string) => boolean;
  cartCount: number;
  cartTotal: number;
  deliveryFee: number;
  flyers: FlyItem[];
  triggerFlyToCart: (imageUrl: string, startX: number, startY: number) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Persistence: Direct state initialization from LocalStorage to prevent mount race conditions
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const storedCart = localStorage.getItem('bavidex_cart');
      if (storedCart && storedCart !== 'undefined' && storedCart !== 'null' && storedCart.trim() !== '') {
        const parsed = JSON.parse(storedCart);
        if (Array.isArray(parsed)) {
          return parsed.map((item: any) => {
            const match = PRODUCTS.find((p) => p.id === item.productId);
            return match ? { product: match, quantity: item.quantity } : null;
          }).filter(Boolean) as CartItem[];
        }
      }
    } catch (e) {
      console.error('Error reading cart from localStorage', e);
    }
    return [];
  });

  const [wishlist, setWishlist] = useState<string[]>(() => {
    try {
      const storedWishlist = localStorage.getItem('bavidex_wishlist');
      if (storedWishlist && storedWishlist !== 'undefined' && storedWishlist !== 'null' && storedWishlist.trim() !== '') {
        const parsed = JSON.parse(storedWishlist);
        if (Array.isArray(parsed)) {
          return parsed;
        }
      }
    } catch (e) {
      console.error('Error reading wishlist from localStorage', e);
    }
    return [];
  });

  const deliveryFee = 15000; // Fixed delivery flat rate in Naira (₦15,000) for heavy machinery

  // Save changes to LocalStorage on modifications
  useEffect(() => {
    const serializedCart = cart.map((item) => ({
      productId: item.product.id,
      quantity: item.quantity
    }));
    localStorage.setItem('bavidex_cart', JSON.stringify(serializedCart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('bavidex_wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  const addToCart = (product: Product, quantity: number = 1) => {
    setCart((prev) => {
      const existingIndex = prev.findIndex((item) => item.product.id === product.id);
      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: updated[existingIndex].quantity + quantity
        };
        return updated;
      }
      return [...prev, { product, quantity }];
    });
  };

  const removeFromCart = (productId: string) => {
    setCart((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const updateQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setCart((prev) =>
      prev.map((item) =>
        item.product.id === productId ? { ...item, quantity } : item
      )
    );
  };

  const clearCart = () => {
    setCart([]);
  };

  const toggleWishlist = (productId: string) => {
    setWishlist((prev) => {
      if (prev.includes(productId)) {
        return prev.filter((id) => id !== productId);
      }
      return [...prev, productId];
    });
  };

  const [flyers, setFlyers] = useState<FlyItem[]>([]);

  const triggerFlyToCart = (imageUrl: string, startX: number, startY: number) => {
    const id = Math.random().toString(36).substring(2, 9);
    setFlyers((prev) => [...prev, { id, imageUrl, startX, startY }]);
    setTimeout(() => {
      setFlyers((prev) => prev.filter((item) => item.id !== id));
    }, 1000);
  };

  const isInWishlist = (productId: string) => wishlist.includes(productId);

  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);
  const cartTotal = cart.reduce((acc, item) => acc + item.product.price * item.quantity, 0);

  return (
    <AppContext.Provider
      value={{
        cart,
        wishlist,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        toggleWishlist,
        isInWishlist,
        cartCount,
        cartTotal,
        deliveryFee,
        flyers,
        triggerFlyToCart
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
