import Link from "next/link";
export default function ProductNotFound() {
  return <div className="mx-auto max-w-xl px-4 py-20 text-center"><h1 className="text-3xl font-bold">Product not found</h1><p className="mt-3 text-slate-600">This product may be inactive or removed.</p><Link href="/products" className="mt-5 inline-block text-indigo-600">Browse products</Link></div>;
}
