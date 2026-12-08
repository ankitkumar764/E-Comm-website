import { connectToDatabase } from "@/lib/mongodb";
import { listProducts } from "@/lib/services/product.service";
import Link from "next/link";
export const revalidate = 60;
export default async function CategoryPage({ params }: { params: Promise<{ slug: string[] }> }) {
  const { slug } = await params;
  await connectToDatabase();
  const category = slug[0].replace(/-/g, " ");
  const subCategory = slug[1];
  const result = await listProducts({ category, subCategory });
  return <div className="mx-auto max-w-7xl px-4 py-10"><h1 className="text-3xl font-bold capitalize">{slug.join(" / ")}</h1><div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{result.items.map((product: any) => <Link href={`/products/${product._id}`} key={String(product._id)} className="rounded-xl border bg-white p-4"><img src={product.images?.[0] || "/images/placeholder.svg"} alt={product.name} className="h-48 w-full rounded-lg object-cover" /><p className="mt-3 font-bold">{product.name}</p><p className="text-indigo-700">₹{product.price}</p></Link>)}</div></div>;
}
