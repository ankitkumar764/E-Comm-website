"use client";
import { useEffect, useRef } from "react";
import { useCartStore } from "@/lib/stores/cart.store";
import { syncCartAction, saveCartAction } from "@/actions/cart.actions";

export default function CartSync() {
  const synced = useRef(false);
  useEffect(() => {
    if (synced.current) return;
    synced.current = true;
    const state = useCartStore.getState();
    if (!state.hydrated) {
      const unsub = useCartStore.subscribe((next) => {
        if (!next.hydrated) return;
        unsub();
        void syncCartAction(next.items.map((i) => ({ productId: i.productId, variant: i.variant, quantity: i.quantity }))).then((result) => {
          if (result.success && "items" in result) useCartStore.getState().setItems((result.items as any[]).map((i: any) => ({ productId: i.product, name: "", price: 0, image: "", variant: i.variant, quantity: i.quantity })));
        });
      });
    } else {
      void syncCartAction(state.items.map((i) => ({ productId: i.productId, variant: i.variant, quantity: i.quantity }))).then((result) => {
        if (result.success && "items" in result) useCartStore.getState().setItems((result.items as any[]).map((i: any) => ({ productId: i.product, name: "", price: 0, image: "", variant: i.variant, quantity: i.quantity })));
      });
    }
  }, []);

  useEffect(() => useCartStore.subscribe((state, prev) => {
    if (!state.hydrated || state.items === prev.items) return;
    void saveCartAction(state.items.map((i) => ({ productId: i.productId, variant: i.variant, quantity: i.quantity }))).catch(() => undefined);
  }), []);
  return null;
}
