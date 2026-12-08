"use client";
import { create } from "zustand";
import { persist } from "zustand/middleware";

export type CartItem = { productId: string; name: string; price: number; image: string; variant: string; quantity: number; stock?: number };
type CartState = {
  items: CartItem[]; hydrated: boolean;
  addItem: (item: CartItem) => void; removeItem: (productId: string, variant: string) => void;
  increaseQuantity: (productId: string, variant: string) => void;
  decreaseQuantity: (productId: string, variant: string) => void;
  clearCart: () => void; setItems: (items: CartItem[]) => void; setHydrated: () => void;
};

export const useCartStore = create<CartState>()(persist((set) => ({
  items: [], hydrated: false,
  addItem: (item) => set((state) => {
    const existing = state.items.find((i) => i.productId === item.productId && i.variant === item.variant);
    if (existing) return { items: state.items.map((i) => i === existing ? { ...i, quantity: Math.min(i.quantity + item.quantity, item.stock ?? 99) } : i) };
    return { items: [...state.items, { ...item, quantity: Math.min(item.quantity, item.stock ?? 99) }] };
  }),
  removeItem: (productId, variant) => set((state) => ({ items: state.items.filter((i) => !(i.productId === productId && i.variant === variant)) })),
  increaseQuantity: (productId, variant) => set((state) => ({ items: state.items.map((i) => i.productId === productId && i.variant === variant ? { ...i, quantity: Math.min(i.quantity + 1, i.stock ?? 99) } : i) })),
  decreaseQuantity: (productId, variant) => set((state) => ({ items: state.items.map((i) => i.productId === productId && i.variant === variant ? { ...i, quantity: Math.max(i.quantity - 1, 1) } : i) })),
  clearCart: () => set({ items: [] }), setItems: (items) => set({ items }), setHydrated: () => set({ hydrated: true }),
}), { name: "nexcart-cart", onRehydrateStorage: () => (state) => state?.setHydrated() }));
