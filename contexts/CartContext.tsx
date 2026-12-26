"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { useLocalStorage } from "../hooks/useLocalStorage";
import { CartContentType, CartItem, Order } from "../types/cart";
import { Product } from "../types/product";

const CartContext = createContext<CartContentType | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useLocalStorage<CartItem[]>("cart", []);
  const [lastOrder, setLastOrder] = useLocalStorage<Order | null>(
    "last-order",
    null
  );
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setIsLoading(false);
  }, []);

  const addItem = (product: Product, quantity: number) => {
    setItems((currentItems) => {
      const existingItem = currentItems.find((item) => item.id === product.id);

      if (existingItem) {
        return currentItems.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }

      return [...currentItems, { ...product, quantity }];
    });
  };

  const removeItem = (productId: string) => {
    setItems((currentItems) =>
      currentItems.filter((item) => item.id !== productId)
    );
  };

  const updateItemQuantity = (productId: string, quantity: number) => {
    if (quantity < 1) {
      return;
    }

    setItems((currentItems) =>
      currentItems.map((item) =>
        item.id === productId ? { ...item, quantity } : item
      )
    );
  };

  const clearCart = () => {
    setItems([]);
  };

  const cartSummary = useMemo(() => {
    return items.reduce(
      (summary, item) => {
        summary.totalItems += item.quantity;
        const itemPrice = item.promotional_price ?? item.price;
        summary.totalPrice += itemPrice * item.quantity;
        return summary;
      },
      { totalItems: 0, totalPrice: 0 }
    );
  }, [items]);

  const placeOrder = (freight: number) => {
    setLastOrder({
      number: Date.now().toString().slice(-6),
      items,
      subtotal: cartSummary.totalPrice,
      freight,
    });
    clearCart();
  };

  const value = {
    items,
    addItem,
    removeItem,
    updateItemQuantity,
    clearCart,
    placeOrder,
    lastOrder,
    totalItems: cartSummary.totalItems,
    totalPrice: cartSummary.totalPrice,
  };

  if (isLoading) {
    return null;
  }

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCartContext() {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error("useCartContext must be used within a CartProvider");
  }

  return context;
}
