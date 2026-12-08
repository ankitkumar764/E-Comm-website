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
    <div className="mx-auto max-w-5xl px-4 py-10">
      <h1 className="text-3xl font-bold">Your cart</h1>
      {!hydrated ? <p className="mt-6">Loading cart…</p> : items.length === 0 ? <p className="mt-6">Your cart is empty. <Link className="text-indigo-600" href="/products">Shop products</Link></p> : (
        <div className="mt-6 grid gap-6 md:grid-cols-[1fr_300px]">
          <div className="space-y-3">{enriched.map((item) => <article key={`${item.productId}-${item.variant}`} className="flex items-center gap-4 rounded-xl border bg-white p-4"><img src={item.image || "/images/placeholder.svg"} alt="" className="h-20 w-20 rounded object-cover" /><div className="flex-1"><p className="font-bold">{item.name}</p><p className="text-sm text-slate-500">{item.variant || "Standard"}</p><p className="font-semibold text-indigo-700">₹{item.price * item.quantity}</p></div><div className="flex items-center gap-2"><button aria-label="Decrease quantity" onClick={() => decreaseQuantity(item.productId, item.variant)} className="h-8 w-8 rounded border">−</button><span>{item.quantity}</span><button aria-label="Increase quantity" onClick={() => increaseQuantity(item.productId, item.variant)} className="h-8 w-8 rounded border">+</button></div><button onClick={() => removeItem(item.productId, item.variant)} className="text-rose-600">Remove</button></article>)}</div>
          <aside className="h-fit rounded-xl border bg-white p-5"><div className="space-y-2 text-sm"><p className="flex justify-between"><span>Subtotal</span><b>₹{subtotal}</b></p><p className="flex justify-between"><span>Shipping</span><b>₹{shipping}</b></p><p className="mt-3 flex justify-between border-t pt-3 text-lg"><span>Total</span><b>₹{subtotal + shipping}</b></p></div><Link href="/checkout" className="mt-5 block rounded-lg bg-indigo-600 px-4 py-3 text-center font-bold text-white">Proceed to checkout</Link><button onClick={clearCart} className="mt-3 w-full text-sm text-slate-500">Clear cart</button></aside>
        </div>
      )}
    </div>
  );
}
