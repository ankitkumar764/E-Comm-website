import Link from "next/link";
import { notFound } from "next/navigation";
import { auth } from "@/auth";
import { connectToDatabase } from "@/lib/mongodb";
import Order from "@/models/Order";
import ClearCart from "@/components/store/ClearCart";
export default async function SuccessPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const session = await auth();
  await connectToDatabase();
  const order = await Order.findById(id).lean();
  if (!order || String((order as any).user) !== session?.user.id) notFound();
  return <div className="rounded-2xl border bg-white p-8 text-center"><ClearCart /><div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-emerald-100 text-3xl text-emerald-700">✓</div><h1 className="mt-5 text-3xl font-bold">Order placed</h1><p className="mt-2 text-slate-600">Order {(order as any).orderNumber} · Pending</p><p className="mt-2 font-bold">₹{(order as any).total}</p><div className="mt-6 flex justify-center gap-3"><Link href={`/orders/${id}`} className="rounded-lg bg-indigo-600 px-5 py-2.5 font-bold text-white">View order</Link><Link href="/products" className="rounded-lg border px-5 py-2.5 font-bold">Continue shopping</Link></div></div>;
}
