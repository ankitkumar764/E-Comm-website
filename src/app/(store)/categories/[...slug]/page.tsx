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
  return <div className="mx-auto max-w-[1400px] px-5 py-12 lg:px-8"><p className="text-xs font-bold uppercase tracking-[0.18em] text-neutral-400">Collection</p><h1 className="mt-2 text-4xl font-semibold capitalize tracking-tight">{slug.join(" / ")}</h1><div className="mt-8 grid gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">{result.items.map((product: any) => <Link href={`/products/${product._id}`} key={String(product._id)} className="group"><div className="aspect-[4/5] overflow-hidden rounded-2xl bg-neutral-100"><img src={product.images?.[0] || "/images/placeholder.svg"} alt={product.name} className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.025]" /></div><p className="mt-4 font-semibold">{product.name}</p><p className="mt-1 font-bold">₹{product.price}</p></Link>)}</div></div>;
}
