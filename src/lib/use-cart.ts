"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import type { Product } from "@/lib/data";

export type CartItem = {
  id: string;
  slug: string;
  name: string;
  price: number;
  image: string;
  quantity: number;
};

const cartKey = "your-scents-lab-cart";

function readCart(): CartItem[] {
  if (typeof window === "undefined") {
    return [];
  }

  try {
    const raw = window.localStorage.getItem(cartKey);
    return raw ? (JSON.parse(raw) as CartItem[]) : [];
  } catch {
    return [];
  }
}

function writeCart(items: CartItem[]) {
  window.localStorage.setItem(cartKey, JSON.stringify(items));
  window.dispatchEvent(new CustomEvent("ysl-cart-change"));
}

export function useCart() {
  const [items, setItems] = useState<CartItem[]>([]);

  useEffect(() => {
    const handleStorage = () => setItems(readCart());
    const initialSync = window.setTimeout(handleStorage, 0);
    window.addEventListener("storage", handleStorage);
    window.addEventListener("ysl-cart-change", handleStorage);

    return () => {
      window.clearTimeout(initialSync);
      window.removeEventListener("storage", handleStorage);
      window.removeEventListener("ysl-cart-change", handleStorage);
    };
  }, []);

  const persist = useCallback((nextItems: CartItem[]) => {
    setItems(nextItems);
    writeCart(nextItems);
  }, []);

  const addItem = useCallback(
    (product: Product, quantity = 1) => {
      const price = product.discountPrice ?? product.price;
      const current = readCart();
      const existing = current.find((item) => item.id === product.id);
      const nextItems = existing
        ? current.map((item) =>
            item.id === product.id
              ? { ...item, quantity: item.quantity + quantity }
              : item
          )
        : [
            ...current,
            {
              id: product.id,
              slug: product.slug,
              name: product.name,
              price,
              image: product.images[0],
              quantity
            }
          ];

      persist(nextItems);
    },
    [persist]
  );

  const updateQuantity = useCallback(
    (id: string, quantity: number) => {
      const nextItems = readCart()
        .map((item) => (item.id === id ? { ...item, quantity } : item))
        .filter((item) => item.quantity > 0);
      persist(nextItems);
    },
    [persist]
  );

  const removeItem = useCallback(
    (id: string) => {
      persist(readCart().filter((item) => item.id !== id));
    },
    [persist]
  );

  const clearCart = useCallback(() => persist([]), [persist]);

  const subtotal = useMemo(
    () => items.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [items]
  );

  const count = useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items]
  );

  return {
    items,
    subtotal,
    count,
    addItem,
    updateQuantity,
    removeItem,
    clearCart
  };
}
