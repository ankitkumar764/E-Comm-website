import Link from "next/link";
import { connectToDatabase } from "@/lib/mongodb";
import { listProducts } from "@/lib/services/product.service";
import WishlistToggle from "@/components/store/WishlistToggle";

export const revalidate = 60;

export default async function ProductsPage({ searchParams }: { searchParams: Promise<{ search?: string; page?: string; sort?: string; category?: string; subCategory?: string; brand?: string; minPrice?: string; maxPrice?: string }> }) {
  const sp = await searchParams;
  await connectToDatabase();
  const result = await listProducts({ search: sp.search, page: Number(sp.page ?? 1), sort: sp.sort, category: sp.category, subCategory: sp.subCategory, brand: sp.brand, minPrice: sp.minPrice ? Number(sp.minPrice) : undefined, maxPrice: sp.maxPrice ? Number(sp.maxPrice) : undefined });
  return (
    <div>
      <div className="mb-7 border-b border-neutral-200 pb-6"><p className="text-xs font-bold uppercase tracking-[0.18em] text-neutral-400">NexCart collection</p><h1 className="mt-2 text-4xl font-semibold tracking-tight text-neutral-950">Shop products</h1></div>
      <form className="mb-8 grid gap-3 rounded-2xl border border-neutral-200 bg-white p-4 sm:grid-cols-2 lg:grid-cols-[1fr_180px_120px_120px_auto]">
        <input name="search" defaultValue={sp.search} placeholder="Search products" className="h-11 rounded-lg border border-neutral-200 bg-neutral-50 px-3" />
        {sp.category && <input type="hidden" name="category" value={sp.category} />}
        {sp.subCategory && <input type="hidden" name="subCategory" value={sp.subCategory} />}
        {sp.brand && <input type="hidden" name="brand" value={sp.brand} />}
        <select name="sort" defaultValue={sp.sort ?? ""} className="h-11 rounded-lg border border-neutral-200 px-3"><option value="">Newest</option><option value="price-asc">Price: low to high</option><option value="price-desc">Price: high to low</option><option value="rating">Rating</option></select>
        <input name="minPrice" type="number" min="0" defaultValue={sp.minPrice} placeholder="Min ₹" className="h-11 rounded-lg border border-neutral-200 px-3" />
        <input name="maxPrice" type="number" min="0" defaultValue={sp.maxPrice} placeholder="Max ₹" className="h-11 rounded-lg border border-neutral-200 px-3" />
        <button className="h-11 rounded-lg bg-neutral-950 px-5 font-bold text-white">Apply</button>
      </form>
      {result.items.length === 0 ? <div className="rounded-2xl border border-neutral-200 bg-white px-6 py-16 text-center"><p className="text-lg font-semibold">No products found</p><p className="mt-2 text-sm text-neutral-500">Try changing your search or filters.</p></div> :
      <div className="grid gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
        {result.items.map((product: any) => (
          <article key={String(product._id)} className="group">
            <Link href={`/products/${product._id}`}><div className="aspect-[4/5] overflow-hidden rounded-2xl bg-neutral-100"><img src={product.images?.[0] || "/images/placeholder.svg"} alt={product.name} className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.025]" /></div></Link>
            <div className="mt-4 flex items-start justify-between"><div><Link href={`/products/${product._id}`} className="font-semibold text-neutral-950">{product.name}</Link><p className="mt-1 text-sm text-neutral-500">{product.category}</p><p className="mt-2 font-bold">₹{product.price}</p></div><WishlistToggle productId={String(product._id)} /></div>
          </article>
        ))}
      </div>}
      {result.pages > 1 && <div className="mt-10 flex flex-wrap gap-2">{Array.from({ length: result.pages }, (_, i) => i + 1).map((page) => {
        const params = new URLSearchParams();
        params.set("page", String(page));
        for (const key of ["search","sort","category","subCategory","brand","minPrice","maxPrice"] as const) if (sp[key]) params.set(key, sp[key]!);
        return <Link key={page} href={`/products?${params}`} className={`grid h-10 min-w-10 place-items-center rounded-full border px-3 text-sm font-bold ${page === result.page ? "border-neutral-950 bg-neutral-950 text-white" : "border-neutral-200 bg-white hover:border-neutral-950"}`}>{page}</Link>;
      })}</div>}
    </div>
  );
}
