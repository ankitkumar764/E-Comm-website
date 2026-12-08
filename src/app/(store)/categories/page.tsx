import Link from "next/link";
import { connectToDatabase } from "@/lib/mongodb";
import Product from "@/models/Product";
export default async function CategoriesPage() {
  await connectToDatabase();
  const categories = await Product.distinct("category", { isActive: true });
  return <div className="mx-auto max-w-7xl px-4 py-10"><h1 className="text-3xl font-bold">Categories</h1><div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{categories.map((category) => <Link key={category} href={`/categories/${encodeURIComponent(category.toLowerCase())}`} className="rounded-xl border bg-white p-8 text-center text-lg font-bold hover:border-indigo-300">{category}</Link>)}</div></div>;
}
