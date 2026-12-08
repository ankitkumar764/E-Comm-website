"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useWishlistStore } from "@/lib/stores/wishlist.store";

export default function WishlistPage() {
  const { ids, remove } = useWishlistStore();
  const [items, setItems] = useState<any[]>([]);
  useEffect(() => { Promise.all(ids.map((id) => fetch(`/api/products/${id}`).then((r) => r.ok ? r.json() : null))).then((v) => setItems(v.filter(Boolean))); }, [ids]);
  return <div><h1 className="text-3xl font-bold">Wishlist</h1>{items.length === 0 ? <p className="mt-5">No saved products.</p> : <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{items.map((product) => <article key={product._id} className="rounded-xl border bg-white p-4"><Link href={`/products/${product._id}`}><img src={product.images?.[0] || "/images/placeholder.svg"} alt={product.name} className="h-48 w-full rounded-lg object-cover" /><p className="mt-3 font-bold">{product.name}</p></Link><button onClick={() => remove(product._id)} className="mt-3 text-sm text-rose-600">Remove</button></article>)}</div>}</div>;
}
