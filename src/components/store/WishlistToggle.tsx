"use client";
import { useWishlistStore } from "@/lib/stores/wishlist.store";
export default function WishlistToggle({ productId }: { productId: string }) {
  const { ids, toggle } = useWishlistStore();
  const active = ids.includes(productId);
  return <button onClick={() => toggle(productId)} aria-pressed={active} className={`rounded-lg border px-4 py-2 ${active ? "border-rose-300 bg-rose-50 text-rose-600" : "border-slate-300"}`}>{active ? "♥ Wishlisted" : "♡ Wishlist"}</button>;
}
