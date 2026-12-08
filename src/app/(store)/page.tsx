import Link from "next/link";
import { connectToDatabase } from "@/lib/mongodb";
import Product from "@/models/Product";
import WishlistToggle from "@/components/store/WishlistToggle";

export const revalidate = 60;

export default async function HomePage() {
  await connectToDatabase();
  const products = await Product.find({ isActive: true }).sort({ createdAt: -1 }).limit(8).lean();
  return (
    <div>
      <section className="bg-gradient-to-r from-indigo-700 to-violet-600 text-white">
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 py-16 md:grid-cols-2">
          <div><p className="mb-3 text-sm font-bold uppercase tracking-widest text-indigo-100">New season collection</p><h1 className="text-4xl font-black leading-tight md:text-6xl">Everything you love, delivered.</h1><p className="mt-5 max-w-xl text-lg text-indigo-100">Shop electronics, fashion and everyday essentials in one beautiful store.</p><Link href="/products" className="mt-7 inline-block rounded-lg bg-white px-6 py-3 font-bold text-indigo-700">Shop now</Link></div>
          <div className="grid grid-cols-2 gap-3"><div className="h-44 rounded-2xl bg-white/15"></div><div className="h-44 translate-y-8 rounded-2xl bg-white/25"></div></div>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-4 py-12">
        <div className="mb-6 flex items-end justify-between"><div><p className="text-sm font-bold text-indigo-600">Just landed</p><h2 className="text-3xl font-bold">New arrivals</h2></div><Link href="/products" className="text-indigo-600">View all →</Link></div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product: any) => (
            <article key={String(product._id)} className="overflow-hidden rounded-xl border border-slate-200 bg-white">
              <Link href={`/products/${product._id}`} className="block h-48 bg-slate-100"><img src={product.images?.[0] || "/images/placeholder.svg"} alt={product.name} className="h-full w-full object-cover" /></Link>
              <div className="p-4"><div className="mb-2 flex items-start justify-between gap-2"><Link href={`/products/${product._id}`} className="font-semibold">{product.name}</Link><WishlistToggle productId={String(product._id)} /></div><p className="text-lg font-bold text-indigo-700">₹{product.price}</p><p className="text-xs text-slate-500">{product.category} · ★ {product.rating || "New"}</p></div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
