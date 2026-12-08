"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useWishlistStore } from "@/lib/stores/wishlist.store";

export default function WishlistPage() {
  const { ids, remove } = useWishlistStore();
  const [items, setItems] = useState<any[]>([]);
  useEffect(() => { Promise.all(ids.map((id) => fetch(`/api/products/${id}`).then((r) => r.ok ? r.json() : null))).then((v) => setItems(v.filter(Boolean))); }, [ids]);
  return <div><p className="text-xs font-bold uppercase tracking-[0.18em] text-neutral-400">Account</p><h1 className="mt-2 text-4xl font-semibold tracking-tight">Wishlist</h1>{items.length===0?<div className="mt-8 rounded-2xl border border-neutral-200 bg-white p-10 text-center text-neutral-500">No saved products.</div>:<div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{items.map((product)=> <article key={product._id} className="group"><Link href={`/products/${product._id}`}><div className="aspect-[4/5] overflow-hidden rounded-2xl bg-neutral-100"><img src={product.images?.[0]||"/images/placeholder.svg"} alt={product.name} className="h-full w-full object-cover" /></div><p className="mt-4 font-semibold">{product.name}</p></Link><button onClick={()=>remove(product._id)} className="mt-3 text-sm text-neutral-500 underline underline-offset-4">Remove</button></article>)}</div>}</div>;
}
