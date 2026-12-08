import Link from "next/link";
import { connectToDatabase } from "@/lib/mongodb";
import Order from "@/models/Order";
import User from "@/models/User";
export const dynamic = "force-dynamic";
export default async function AdminOrdersPage({ searchParams }: { searchParams: Promise<{ status?: string; q?: string }> }) {
  const sp = await searchParams;
  await connectToDatabase();
  const status = sp.status ?? "PENDING";
  const filter: any = status && status !== "All" ? { status } : {};
  if (sp.q) {
    const users = await User.find({ email: { $regex: sp.q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), $options:"i" } }).select("_id").lean();
    filter.$or = [{ orderNumber: { $regex: sp.q, $options:"i" } }, { user: { $in: users.map((user) => user._id) } }];
  }
  const orders = await Order.find(filter).populate("user","name email").sort({ createdAt:-1 }).lean();
  const statuses = ["All","PENDING","CONFIRMED","SHIPPED","DELIVERED","CANCELLED","REJECTED","RETURN_REQUESTED","RETURNED","RETURN_REJECTED"];
  return <div><h1 className="text-3xl font-bold">Orders</h1><form className="mt-5 flex gap-3"><input name="q" defaultValue={sp.q} placeholder="Order number" className="rounded-lg border px-3 py-2" /><button className="rounded-lg bg-indigo-600 px-4 py-2 text-white">Search</button></form><div className="mt-5 flex flex-wrap gap-2">{statuses.map((s) => <Link key={s} href={`/admin/orders?status=${s}`} className={`rounded-full px-3 py-1 text-xs font-bold ${status === s ? "bg-indigo-600 text-white" : "bg-white text-slate-700"}`}>{s.replaceAll("_"," ")}</Link>)}</div><div className="mt-6 overflow-x-auto rounded-xl border bg-white"><table className="w-full text-left text-sm"><thead className="border-b text-slate-500"><tr><th className="p-4">Order</th><th>Customer</th><th>Date</th><th>Items</th><th>Total</th><th>Status</th></tr></thead><tbody>{orders.map((order:any) => <tr key={String(order._id)} className="border-b"><td className="p-4"><Link className="font-bold text-indigo-600" href={`/admin/orders/${order._id}`}>{order.orderNumber}</Link></td><td>{order.user?.name}<br /><span className="text-xs text-slate-500">{order.user?.email}</span></td><td>{new Date(order.createdAt).toLocaleDateString()}</td><td>{order.items.length}</td><td>₹{order.total}</td><td>{order.status}</td></tr>)}</tbody></table></div></div>;
}
