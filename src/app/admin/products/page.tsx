import Link from "next/link";
import { connectToDatabase } from "@/lib/mongodb";
import Product from "@/models/Product";
import DeleteProductButton from "@/components/admin/DeleteProductButton";

export const dynamic = "force-dynamic";

export default async function AdminProductsPage({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const sp = await searchParams;
  await connectToDatabase();
  const filter: Record<string, any> = sp.q ? { name: { $regex: sp.q, $options:"i" } } : {};
  const products = await Product.find(filter).sort({ createdAt:-1 }).limit(100).lean();
  return <div><div className="flex items-center justify-between"><div><p className="text-xs font-bold uppercase tracking-[0.18em] text-neutral-400">Catalog</p><h1 className="mt-2 text-4xl font-semibold tracking-tight">Products</h1></div><Link href="/admin/products/new" className="rounded-full bg-neutral-950 px-5 py-3 text-sm font-bold text-white">Add product</Link></div><form className="mt-7 max-w-md"><input name="q" defaultValue={sp.q} placeholder="Search products" className="h-11 w-full rounded-xl border border-neutral-200 px-4" /></form><div className="mt-6 overflow-x-auto rounded-2xl border border-neutral-200 bg-white"><table className="w-full text-left text-sm"><thead className="border-b border-neutral-200 text-xs uppercase tracking-wider text-neutral-400"><tr><th className="p-4">Product</th><th>Category</th><th>Price</th><th>Stock</th><th>Rating</th><th>Status</th><th></th></tr></thead><tbody>{products.map((product:any) => <tr key={String(product._id)} className="border-b border-neutral-100 last:border-0"><td className="p-4 font-semibold">{product.name}</td><td className="text-neutral-600">{product.category}</td><td className="font-semibold">₹{product.price}</td><td>{product.stock}</td><td>{product.rating}</td><td><span className="rounded-full bg-neutral-100 px-3 py-1.5 text-xs font-bold">{product.isActive ? "Active" : "Inactive"}</span></td><td><div className="flex gap-3 pr-4"><Link className="font-bold underline underline-offset-4" href={`/admin/products/${product._id}/edit`}>Edit</Link><DeleteProductButton id={String(product._id)} /></div></td></tr>)}</tbody></table></div></div>;
}
