import Link from "next/link";
import { connectToDatabase } from "@/lib/mongodb";
import Product from "@/models/Product";
export default async function CategoriesPage() {
  await connectToDatabase();
  const categories = await Product.distinct("category", { isActive: true });
  const products = await Product.find({ isActive: true, category: { $in: categories } }).sort({ rating: -1, createdAt: -1 }).lean();
  const imageByCategory = new Map<string, string>();
  for (const product of products as any[]) {
    const key = String(product.category).toLowerCase();
    if (!imageByCategory.has(key) && product.images?.[0]) imageByCategory.set(key, product.images[0]);
  }
  const fallbackImages: Record<string, string> = {
    electronics: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=900",
    fashion: "https://images.unsplash.com/photo-1445205170230-053b83016050?w=900",
    home: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=900",
  };
  return (
    <div className="mx-auto max-w-[1400px] px-5 py-14 lg:px-8">
      <p className="text-xs font-bold uppercase tracking-[0.18em] text-neutral-400">Explore NexCart</p>
      <h1 className="mt-2 text-4xl font-semibold tracking-tight">Collections</h1>
      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {categories.map((category, index) => {
          const key = String(category).toLowerCase();
          const image = imageByCategory.get(key) || fallbackImages[key] || "/images/placeholder.svg";
          return (
            <Link key={category} href={`/categories/${encodeURIComponent(key)}`} className="group relative min-h-[280px] overflow-hidden rounded-2xl border border-neutral-200 bg-neutral-100">
              <img src={image} alt={`${category} collection`} className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-[1.04]" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
              <span className="absolute right-5 top-5 grid h-9 w-9 place-items-center rounded-full border border-white/50 bg-black/25 text-sm text-white backdrop-blur-sm">0{index + 1}</span>
              <div className="absolute bottom-0 left-0 right-0 flex items-end justify-between p-6 text-white"><span className="text-2xl font-semibold">{category}</span><span className="grid h-10 w-10 place-items-center rounded-full border border-white/60 transition group-hover:translate-x-1">→</span></div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
