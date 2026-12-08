import Link from "next/link";
import { auth } from "@/auth";
import { connectToDatabase } from "@/lib/mongodb";
import Order from "@/models/Order";
export default async function OrdersPage() {
  const session = await auth();
  await connectToDatabase();
  const orders = await Order.find({ user: session?.user.id }).sort({ createdAt: -1 }).lean();
  return <div><p className="text-xs font-bold uppercase tracking-[0.18em] text-neutral-400">Account</p><h1 className="mt-2 text-4xl font-semibold tracking-tight">My orders</h1><div className="mt-8 space-y-3">{orders.length === 0 ? <div className="rounded-2xl border border-neutral-200 bg-white p-10 text-center text-neutral-500">You have no orders yet.</div> : orders.map((order: any) => <Link key={String(order._id)} href={`/orders/${order._id}`} className="group block rounded-2xl border border-neutral-200 bg-white p-5 transition hover:border-neutral-400"><div className="flex items-center justify-between gap-4"><div><p className="font-semibold">{order.orderNumber}</p><p className="mt-1 text-sm text-neutral-500">{order.items.length} items · ₹{order.total}</p></div><div className="text-right"><span className="rounded-full bg-neutral-100 px-3 py-1.5 text-xs font-bold text-neutral-700">{order.status}</span><p className="mt-2 text-xs text-neutral-400 transition group-hover:text-neutral-950">View →</p></div></div></Link>)}</div></div>;
}
