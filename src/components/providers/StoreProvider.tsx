"use client";

import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { toast } from "sonner";
import type { CartItem, ProductView, WishlistItem } from "@/lib/types";

type StoreContextValue = {
  ready: boolean;
  cart: CartItem[];
  wishlist: WishlistItem[];
  cartOpen: boolean;
  setCartOpen: (open: boolean) => void;
  addItem: (product: ProductView, quantity?: number) => void;
  addSnapshot: (item: Omit<CartItem, "quantity">, quantity?: number) => void;
  removeItem: (id: string) => void;
  setQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
  count: number;
  subtotal: number;
  toggleWishlist: (product: ProductView, note?: string) => void;
  updateWishNote: (id: string, note: string) => void;
  isWishlisted: (id: string) => boolean;
  removeWish: (id: string) => void;
};

const StoreContext = createContext<StoreContextValue | null>(null);

function readStorage<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const value = window.localStorage.getItem(key);
    return value ? (JSON.parse(value) as T) : fallback;
  } catch {
    return fallback;
  }
}

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [ready, setReady] = useState(false);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<WishlistItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- intentional sync with browser-only state
    setCart(readStorage<CartItem[]>("df_cart", []));
    setWishlist(readStorage<WishlistItem[]>("df_wishlist", []));
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    window.localStorage.setItem("df_cart", JSON.stringify(cart));
  }, [cart, ready]);

  useEffect(() => {
    if (!ready) return;
    window.localStorage.setItem("df_wishlist", JSON.stringify(wishlist));
  }, [wishlist, ready]);

  const addItem = (product: ProductView, quantity = 1) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, quantity: Math.min(item.quantity + quantity, product.stock || 20) }
            : item
        );
      }
      return [
        ...prev,
        {
          id: product.id,
          slug: product.slug,
          name: product.name,
          price: product.price,
          compareAtPrice: product.compareAtPrice,
          quantity,
          tone: product.tone,
          pattern: product.pattern,
          type: product.type,
          brand: product.brand,
          purpose: product.purpose,
        },
      ];
    });
    toast.success("به سبد خرید اضافه شد", {
      description: product.name,
    });
  };

  const addSnapshot = (item: Omit<CartItem, "quantity">, quantity = 1) => {
    setCart((prev) => {
      const existing = prev.find((x) => x.id === item.id);
      if (existing) {
        return prev.map((x) => (x.id === item.id ? { ...x, quantity: x.quantity + quantity } : x));
      }
      return [...prev, { ...item, quantity }];
    });
  };

  const removeItem = useCallback((id: string) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
    toast("از سبد حذف شد");
  }, []);

  const setQuantity = useCallback((id: string, quantity: number) => {
    if (quantity < 1) {
      removeItem(id);
      return;
    }
    setCart((prev) => prev.map((item) => (item.id === id ? { ...item, quantity } : item)));
  }, [removeItem]);

  const clearCart = () => setCart([]);

  const toggleWishlist = (product: ProductView, note = "") => {
    setWishlist((prev) => {
      const exists = prev.find((x) => x.id === product.id);
      if (exists) {
        toast("از لیست علاقه‌مندی‌ها حذف شد");
        return prev.filter((x) => x.id !== product.id);
      }
      toast.success("به لیست علاقه‌مندی‌ها اضافه شد", {
        description: "می‌توانی برایش یادداشت هم بنویسی.",
      });
      return [
        ...prev,
        {
          id: product.id,
          slug: product.slug,
          name: product.name,
          price: product.price,
          tone: product.tone,
          pattern: product.pattern,
          type: product.type,
          brand: product.brand,
          purpose: product.purpose,
          note,
        },
      ];
    });
  };

  const updateWishNote = (id: string, note: string) => {
    setWishlist((prev) => prev.map((item) => (item.id === id ? { ...item, note } : item)));
  };

  const removeWish = (id: string) => {
    setWishlist((prev) => prev.filter((item) => item.id !== id));
    toast("از لیست علاقه‌مندی‌ها حذف شد");
  };

  const value = useMemo<StoreContextValue>(() => {
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);
    const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    return {
      ready,
      cart,
      wishlist,
      cartOpen,
      setCartOpen,
      addItem,
      addSnapshot,
      removeItem,
      setQuantity,
      clearCart,
      count,
      subtotal,
      toggleWishlist,
      updateWishNote,
      isWishlisted: (id) => wishlist.some((item) => item.id === id),
      removeWish,
    };
  }, [cart, wishlist, cartOpen, ready, setQuantity, removeItem]);

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const context = useContext(StoreContext);
  if (!context) throw new Error("useStore must be used inside StoreProvider");
  return context;
}
