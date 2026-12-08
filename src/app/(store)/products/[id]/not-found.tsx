import Link from "next/link";
export default function ProductNotFound() {
  return <div className="mx-auto max-w-xl px-4 py-20 text-center"><h1 className="text-3xl font-semibold">Product not found</h1><p className="mt-3 text-neutral-500">This product may be inactive or removed.</p><Link href="/products" className="mt-5 inline-block font-bold underline underline-offset-4">Browse products</Link></div>;
}
