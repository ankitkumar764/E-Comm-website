import Link from "next/link";
import { auth } from "@/auth";
import { connectToDatabase } from "@/lib/mongodb";
import Order from "@/models/Order";
export default async function OrdersPage() {
  const session = await auth();
  await connectToDatabase();
  const orders = await Order.find({ user: session?.user.id }).sort({ createdAt: -1 }).lean();
  return <div><h1 className="text-3xl font-bold">My orders</h1><div className="mt-6 space-y-3">{orders.map((order: any) => <Link key={String(order._id)} href={`/orders/${order._id}`} className="block rounded-xl border bg-white p-5"><div className="flex justify-between gap-4"><div><p className="font-bold">{order.orderNumber}</p><p className="text-sm text-slate-500">{order.items.length} items · ₹{order.total}</p></div><span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold">{order.status}</span></div></Link>)}</div></div>;
}
