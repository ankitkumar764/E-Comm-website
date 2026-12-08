"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useCartStore } from "@/lib/stores/cart.store";

export default function CartPage() {
  const { items, hydrated, removeItem, increaseQuantity, decreaseQuantity, clearCart } = useCartStore();
  const [enriched, setEnriched] = useState<typeof items>([]);
  useEffect(() => {
    if (!hydrated) return;
    Promise.all(items.map(async (item) => {
      const res = await fetch(`/api/products/${item.productId}`);
      if (!res.ok) return item;
      const product = await res.json();
      return { ...item, name: product.name, price: product.price, image: product.images?.[0] ?? "", stock: product.stock };
    })).then(setEnriched);
  }, [items, hydrated]);
  const subtotal = enriched.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shipping = subtotal === 0 || subtotal >= 999 ? 0 : 99;
  return (
    <div className="mx-auto max-w-[1200px] px-5 py-12 lg:px-8">
      <p className="text-xs font-bold uppercase tracking-[0.18em] text-neutral-400">Your selection</p><h1 className="mt-2 text-4xl font-semibold tracking-tight">Shopping cart</h1>
      {!hydrated ? <p className="mt-10 text-neutral-500">Loading cart…</p> : items.length === 0 ? <div className="mt-8 rounded-2xl border border-neutral-200 bg-white px-6 py-16 text-center"><p className="text-lg font-semibold">Your cart is empty</p><Link className="mt-5 inline-block rounded-full bg-neutral-950 px-6 py-3 text-sm font-bold text-white" href="/products">Continue shopping</Link></div> : (
        <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_340px]">
          <div className="space-y-4">{enriched.map((item) => <article key={`${item.productId}-${item.variant}`} className="grid grid-cols-[96px_1fr] gap-4 rounded-2xl border border-neutral-200 bg-white p-4 sm:grid-cols-[120px_1fr_auto]"><img src={item.image || "/images/placeholder.svg"} alt="" className="h-24 w-24 rounded-xl object-cover sm:h-28 sm:w-28" /><div className="py-1"><p className="font-semibold text-neutral-950">{item.name}</p><p className="mt-1 text-sm text-neutral-500">{item.variant || "Standard"}</p><p className="mt-4 font-bold">₹{item.price * item.quantity}</p></div><div className="col-span-2 flex items-center justify-between sm:col-span-1 sm:block"><div className="flex items-center rounded-full border border-neutral-200"><button aria-label="Decrease quantity" onClick={() => decreaseQuantity(item.productId, item.variant)} className="h-9 w-9">−</button><span className="w-8 text-center text-sm font-bold">{item.quantity}</span><button aria-label="Increase quantity" onClick={() => increaseQuantity(item.productId, item.variant)} className="h-9 w-9">+</button></div><button onClick={() => removeItem(item.productId, item.variant)} className="mt-0 text-sm text-neutral-500 underline underline-offset-4 sm:mt-5 sm:block sm:w-full">Remove</button></div></article>)}</div>
          <aside className="h-fit rounded-2xl border border-neutral-200 bg-white p-6"><h2 className="font-semibold">Order summary</h2><div className="mt-5 space-y-3 text-sm text-neutral-600"><p className="flex justify-between"><span>Subtotal</span><b className="text-neutral-950">₹{subtotal}</b></p><p className="flex justify-between"><span>Shipping</span><b className="text-neutral-950">₹{shipping}</b></p><p className="flex justify-between border-t border-neutral-200 pt-4 text-base"><span className="font-semibold text-neutral-950">Total</span><b className="text-lg text-neutral-950">₹{subtotal + shipping}</b></p></div><Link href="/checkout" className="mt-6 block rounded-full bg-neutral-950 px-5 py-3.5 text-center text-sm font-bold text-white">Proceed to checkout</Link><button onClick={clearCart} className="mt-4 w-full text-sm text-neutral-500">Clear cart</button></aside>
        </div>
      )}
    </div>
  );
}
