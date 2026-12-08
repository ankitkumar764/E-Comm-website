import Link from "next/link";
import { connectToDatabase } from "@/lib/mongodb";
import Product from "@/models/Product";
import WishlistToggle from "@/components/store/WishlistToggle";

export const revalidate = 60;

export default async function HomePage() {
  await connectToDatabase();
  const products = await Product.find({ isActive: true }).sort({ createdAt: -1 }).limit(8).lean();
  const categories = await Product.distinct("category", { isActive: true });
  return (
    <div className="bg-white">
      <section className="border-b border-neutral-200 bg-[#f3f3f0]">
        <div className="mx-auto grid min-h-[520px] max-w-[1400px] items-center gap-10 px-5 py-14 lg:grid-cols-[1fr_0.85fr] lg:px-8">
          <div className="max-w-2xl">
            <p className="mb-5 text-xs font-bold uppercase tracking-[0.24em] text-neutral-500">The everyday edit</p>
            <h1 className="text-5xl font-semibold leading-[0.98] tracking-[-0.055em] text-neutral-950 sm:text-6xl lg:text-[78px]">Objects for life,<br />chosen with care.</h1>
            <p className="mt-7 max-w-lg text-lg leading-8 text-neutral-600">Discover considered essentials across technology, fashion and home—built for quality, comfort and modern living.</p>
            <div className="mt-9 flex flex-wrap gap-3"><Link href="/products" className="rounded-full bg-neutral-950 px-7 py-3.5 text-sm font-bold text-white transition hover:bg-neutral-800">Shop collection</Link><Link href="/categories" className="rounded-full border border-neutral-300 bg-white px-7 py-3.5 text-sm font-bold text-neutral-950 transition hover:border-neutral-950">Browse categories</Link></div>
          </div>
          <div className="relative hidden h-[430px] overflow-hidden rounded-[28px] bg-neutral-200 lg:block">
            {products[0] ? <img src={(products[0] as any).images?.[0] || "/images/placeholder.svg"} alt={(products[0] as any).name} className="h-full w-full object-cover grayscale-[12%]" /> : <div className="grid h-full place-items-center text-neutral-400">NexCart</div>}
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-[1400px] px-5 py-16 lg:px-8">
        <div className="mb-7 flex items-end justify-between"><div><p className="text-xs font-bold uppercase tracking-[0.18em] text-neutral-400">Curated for you</p><h2 className="mt-2 text-3xl font-semibold tracking-tight text-neutral-950">New arrivals</h2></div><Link href="/products" className="border-b border-neutral-950 pb-1 text-sm font-bold">View all</Link></div>
        <div className="grid gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product: any) => (
            <article key={String(product._id)} className="group">
              <Link href={`/products/${product._id}`} className="block aspect-[4/5] overflow-hidden rounded-2xl bg-neutral-100"><img src={product.images?.[0] || "/images/placeholder.svg"} alt={product.name} className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.025]" /></Link>
              <div className="mt-4 flex items-start justify-between gap-3"><div><Link href={`/products/${product._id}`} className="font-semibold text-neutral-950">{product.name}</Link><p className="mt-1 text-sm text-neutral-500">{product.category}</p><p className="mt-2 text-base font-bold text-neutral-950">₹{product.price}</p></div><WishlistToggle productId={String(product._id)} /></div>
            </article>
          ))}
        </div>
      </section>
      {categories.length > 0 && <section className="border-y border-neutral-200 bg-neutral-50"><div className="mx-auto max-w-[1400px] px-5 py-14 lg:px-8"><p className="text-xs font-bold uppercase tracking-[0.18em] text-neutral-400">Shop by category</p><div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">{categories.map((category) => <Link key={category} href={`/categories/${encodeURIComponent(category.toLowerCase())}`} className="group flex items-center justify-between rounded-xl border border-neutral-200 bg-white px-5 py-5 font-semibold text-neutral-900 transition hover:border-neutral-900"><span>{category}</span><span className="text-neutral-400 transition group-hover:translate-x-1 group-hover:text-neutral-950">→</span></Link>)}</div></div></section>}
    </div>
  );
}
