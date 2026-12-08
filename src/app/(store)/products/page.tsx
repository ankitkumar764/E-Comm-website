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
      <form className="mb-6 flex flex-wrap gap-3">
        <input name="search" defaultValue={sp.search} placeholder="Search products" className="rounded-lg border px-3 py-2" />
        {sp.category && <input type="hidden" name="category" value={sp.category} />}
        {sp.subCategory && <input type="hidden" name="subCategory" value={sp.subCategory} />}
        {sp.brand && <input type="hidden" name="brand" value={sp.brand} />}
        <select name="sort" defaultValue={sp.sort ?? ""} className="rounded-lg border px-3 py-2"><option value="">Newest</option><option value="price-asc">Price: low to high</option><option value="price-desc">Price: high to low</option><option value="rating">Rating</option></select>
        <input name="minPrice" type="number" min="0" defaultValue={sp.minPrice} placeholder="Min price" className="w-28 rounded-lg border px-3 py-2" />
        <input name="maxPrice" type="number" min="0" defaultValue={sp.maxPrice} placeholder="Max price" className="w-28 rounded-lg border px-3 py-2" />
        <button className="rounded-lg bg-indigo-600 px-4 py-2 text-white">Apply</button>
      </form>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {result.items.map((product: any) => (
          <article key={String(product._id)} className="rounded-xl border border-slate-200 bg-white p-3">
            <Link href={`/products/${product._id}`}><div className="h-52 overflow-hidden rounded-lg bg-slate-100"><img src={product.images?.[0] || "/images/placeholder.svg"} alt={product.name} className="h-full w-full object-cover" /></div></Link>
            <div className="mt-3 flex items-start justify-between"><div><Link href={`/products/${product._id}`} className="font-semibold">{product.name}</Link><p className="font-bold text-indigo-700">₹{product.price}</p></div><WishlistToggle productId={String(product._id)} /></div>
          </article>
        ))}
      </div>
      {result.pages > 1 && <div className="mt-8 flex gap-2">{Array.from({ length: result.pages }, (_, i) => i + 1).map((page) => {
        const params = new URLSearchParams();
        params.set("page", String(page));
        for (const key of ["search","sort","category","subCategory","brand","minPrice","maxPrice"] as const) if (sp[key]) params.set(key, sp[key]!);
        return <Link key={page} href={`/products?${params}`} className={`rounded border px-3 py-2 ${page === result.page ? "bg-indigo-600 text-white" : "bg-white"}`}>{page}</Link>;
      })}</div>}
    </div>
  );
}
