"use client";
import { useWishlistStore } from "@/lib/stores/wishlist.store";
export default function WishlistToggle({ productId }: { productId: string }) {
  const { ids, toggle } = useWishlistStore();
  const active = ids.includes(productId);
  return <button onClick={() => toggle(productId)} aria-pressed={active} className={`grid h-10 w-10 place-items-center rounded-full border transition ${active ? "border-neutral-950 bg-neutral-950 text-white" : "border-neutral-200 bg-white text-neutral-700 hover:border-neutral-950"}`} aria-label={active ? "Remove from wishlist" : "Add to wishlist"}>{active ? "♥" : "♡"}</button>;
}
