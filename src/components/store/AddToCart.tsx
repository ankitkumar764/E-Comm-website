"use client";
import { useState } from "react";
import { useCartStore } from "@/lib/stores/cart.store";

export default function AddToCart({ product }: { product: { _id: string; name: string; price: number; images: string[]; stock: number; variants?: { name: string; value: string; price?: number; stock?: number }[] } }) {
  const [quantity, setQuantity] = useState(1);
  const [variant, setVariant] = useState("");
  const selectedVariant = product.variants?.find((item) => `${item.name}:${item.value}` === variant);
  const availableStock = selectedVariant?.stock ?? product.stock;
  const price = selectedVariant?.price ?? product.price;
  const addItem = useCartStore((state) => state.addItem);
  return (
    <div className="flex items-center gap-3">
      {product.variants && product.variants.length > 0 && <label className="sr-only" htmlFor="variant">Variant</label>}
      {product.variants && product.variants.length > 0 && <select id="variant" value={variant} onChange={(e) => setVariant(e.target.value)} className="rounded-lg border px-3 py-2"><option value="">Choose variant</option>{product.variants.map((item) => <option key={`${item.name}-${item.value}`} value={`${item.name}:${item.value}`}>{item.name}: {item.value}</option>)}</select>}
      <label className="sr-only" htmlFor="quantity">Quantity</label>
      <select id="quantity" value={quantity} onChange={(e) => setQuantity(Number(e.target.value))} className="rounded-lg border px-3 py-2">
        {Array.from({ length: Math.min(availableStock, 10) }, (_, i) => i + 1).map((n) => <option key={n} value={n}>{n}</option>)}
      </select>
      <button disabled={availableStock < 1 || ((product.variants?.length ?? 0) > 0 && !variant)} onClick={() => addItem({ productId: String(product._id), name: product.name, price, image: product.images?.[0] ?? "", variant, quantity, stock: availableStock })} className="rounded-full bg-neutral-950 px-6 py-3 font-bold text-white disabled:cursor-not-allowed disabled:bg-neutral-300">
        {availableStock < 1 ? "Out of stock" : "Add to cart"}
      </button>
    </div>
  );
}
