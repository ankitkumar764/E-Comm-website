"use client";
import { create } from "zustand";
import { persist } from "zustand/middleware";

type WishlistState = { ids: string[]; toggle: (id: string) => void; remove: (id: string) => void; isWishlisted: (id: string) => boolean };
export const useWishlistStore = create<WishlistState>()(persist((set, get) => ({
  ids: [],
  toggle: (id) => set((state) => ({ ids: state.ids.includes(id) ? state.ids.filter((x) => x !== id) : [...state.ids, id] })),
  remove: (id) => set((state) => ({ ids: state.ids.filter((x) => x !== id) })),
  isWishlisted: (id) => get().ids.includes(id),
}), { name: "nexcart-wishlist" }));
