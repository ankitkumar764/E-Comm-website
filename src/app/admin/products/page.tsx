import Link from "next/link";
import { connectToDatabase } from "@/lib/mongodb";
import Product from "@/models/Product";
import DeleteProductButton from "@/components/admin/DeleteProductButton";
export const dynamic = "force-dynamic";
export default async function AdminProductsPage({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const sp = await searchParams;
  await connectToDatabase();
  const filter: any = sp.q ? { name: { $regex: sp.q, $options:"i" } } : {};
  const products = await Product.find(filter).sort({ createdAt:-1 }).limit(100).lean();
  return <div><div className="flex items-center justify-between"><h1 className="text-3xl font-bold">Products</h1><Link href="/admin/products/new" className="rounded-lg bg-indigo-600 px-4 py-2 font-bold text-white">Add product</Link></div><form className="mt-5"><input name="q" defaultValue={sp.q} placeholder="Search products" className="rounded-lg border px-3 py-2" /></form><div className="mt-6 overflow-x-auto rounded-xl border bg-white"><table className="w-full text-left text-sm"><thead className="border-b text-slate-500"><tr><th className="p-4">Product</th><th>Category</th><th>Price</th><th>Stock</th><th>Rating</th><th>Status</th><th></th></tr></thead><tbody>{products.map((product:any) => <tr key={String(product._id)} className="border-b"><td className="p-4"><b>{product.name}</b></td><td>{product.category}</td><td>₹{product.price}</td><td>{product.stock}</td><td>{product.rating}</td><td>{product.isActive ? "Active" : "Inactive"}</td><td className="flex gap-3"><Link className="text-indigo-600" href={`/admin/products/${product._id}/edit`}>Edit</Link><DeleteProductButton id={String(product._id)} /></td></tr>)}</tbody></table></div></div>;
}
