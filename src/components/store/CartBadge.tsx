"use client";
import Link from "next/link";
import { useCartStore } from "@/lib/stores/cart.store";

export default function CartBadge() {
  const { items, hydrated } = useCartStore();
  const count = hydrated ? items.reduce((sum, item) => sum + item.quantity, 0) : 0;
  return <Link href="/cart" className="relative rounded-lg px-2 py-2" aria-label={`Cart with ${count} items`}>Cart{count > 0 && <span className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-rose-500 px-1 text-xs text-white">{count}</span>}</Link>;
}
