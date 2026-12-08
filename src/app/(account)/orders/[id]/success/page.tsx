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
  const o=order as any;
  return <div className="rounded-3xl border border-neutral-200 bg-white p-8 text-center sm:p-12"><ClearCart /><div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-neutral-950 text-2xl text-white">✓</div><p className="mt-6 text-xs font-bold uppercase tracking-[0.18em] text-neutral-400">Order confirmed</p><h1 className="mt-2 text-4xl font-semibold tracking-tight">Thank you</h1><p className="mt-3 text-neutral-600">{o.orderNumber} · Pending</p><p className="mt-2 text-2xl font-semibold">₹{o.total}</p><div className="mt-7 flex flex-wrap justify-center gap-3"><Link href={`/orders/${id}`} className="rounded-full bg-neutral-950 px-6 py-3 text-sm font-bold text-white">View order</Link><Link href="/products" className="rounded-full border border-neutral-300 px-6 py-3 text-sm font-bold">Continue shopping</Link></div></div>;
}
