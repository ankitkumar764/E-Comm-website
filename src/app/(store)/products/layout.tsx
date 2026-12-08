import Link from "next/link";
import { connectToDatabase } from "@/lib/mongodb";
import Product from "@/models/Product";

export default async function ProductsLayout({ children }: { children: React.ReactNode }) {
  await connectToDatabase();
  const categories = await Product.distinct("category", { isActive: true });
  const subCategories = await Product.distinct("subCategory", { isActive: true });
  const brands = await Product.distinct("brand", { isActive: true });
  return (
    <div className="mx-auto grid max-w-7xl gap-8 px-4 py-8 md:grid-cols-[220px_1fr]">
      <aside className="h-fit rounded-xl border border-slate-200 bg-white p-4">
        <h2 className="mb-4 font-bold">Shop filters</h2>
        <nav className="space-y-2">
          <p className="text-xs font-bold uppercase text-slate-500">Categories</p>
          {categories.map((category) => <Link key={category} href={`/products?category=${encodeURIComponent(category)}`} className="block rounded px-2 py-1 text-sm hover:bg-slate-100">{category}</Link>)}
          <p className="mt-4 text-xs font-bold uppercase text-slate-500">Subcategories</p>
          {subCategories.map((subCategory) => <Link key={subCategory} href={`/products?subCategory=${encodeURIComponent(subCategory)}`} className="block rounded px-2 py-1 text-sm hover:bg-slate-100">{subCategory}</Link>)}
          <p className="mt-4 text-xs font-bold uppercase text-slate-500">Brands</p>
          {brands.map((brand) => <Link key={brand} href={`/products?brand=${encodeURIComponent(brand)}`} className="block rounded px-2 py-1 text-sm hover:bg-slate-100">{brand}</Link>)}
        </nav>
      </aside>
      <div>{children}</div>
    </div>
  );
}
