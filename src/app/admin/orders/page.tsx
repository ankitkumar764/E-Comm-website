import Link from "next/link";
import { connectToDatabase } from "@/lib/mongodb";
import Order from "@/models/Order";
import User from "@/models/User";

export const dynamic = "force-dynamic";

export default async function AdminOrdersPage({ searchParams }: { searchParams: Promise<{ status?: string; q?: string }> }) {
  const sp = await searchParams;
  await connectToDatabase();
  const status = sp.status ?? "PENDING";
  const filter: Record<string, any> = status && status !== "All" ? { status } : {};
  if (sp.q) {
    const users = await User.find({ email: { $regex: sp.q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), $options:"i" } }).select("_id").lean();
    filter.$or = [{ orderNumber: { $regex: sp.q, $options:"i" } }, { user: { $in: users.map((user) => user._id) } }];
  }
  const orders = await Order.find(filter).populate("user","name email").sort({ createdAt:-1 }).lean();
  const statuses = ["All","PENDING","CONFIRMED","SHIPPED","DELIVERED","CANCELLED","REJECTED","RETURN_REQUESTED","RETURNED","RETURN_REJECTED"];
  return <div><div><p className="text-xs font-bold uppercase tracking-[0.18em] text-neutral-400">Management</p><h1 className="mt-2 text-4xl font-semibold tracking-tight">Orders</h1></div><form className="mt-7 flex max-w-md gap-2"><input name="q" defaultValue={sp.q} placeholder="Order number or customer email" className="h-11 flex-1 rounded-xl border border-neutral-200 px-4" /><button className="h-11 rounded-xl bg-neutral-950 px-5 text-sm font-bold text-white">Search</button></form><div className="mt-5 flex flex-wrap gap-2">{statuses.map((s) => <Link key={s} href={`/admin/orders?status=${s}`} className={`rounded-full border px-3 py-1.5 text-xs font-bold ${status === s ? "border-neutral-950 bg-neutral-950 text-white" : "border-neutral-200 bg-white text-neutral-600 hover:border-neutral-950"}`}>{s.replaceAll("_"," ")}</Link>)}</div><div className="mt-6 overflow-x-auto rounded-2xl border border-neutral-200 bg-white"><table className="w-full text-left text-sm"><thead className="border-b border-neutral-200 text-xs uppercase tracking-wider text-neutral-400"><tr><th className="p-4">Order</th><th>Customer</th><th>Date</th><th>Items</th><th>Total</th><th>Status</th></tr></thead><tbody>{orders.map((order:any) => <tr key={String(order._id)} className="border-b border-neutral-100 last:border-0"><td className="p-4"><Link className="font-semibold underline underline-offset-4" href={`/admin/orders/${order._id}`}>{order.orderNumber}</Link></td><td>{order.user?.name}<br /><span className="text-xs text-neutral-400">{order.user?.email}</span></td><td className="text-neutral-600">{new Date(order.createdAt).toLocaleDateString()}</td><td>{order.items.length}</td><td className="font-semibold">₹{order.total}</td><td><span className="rounded-full bg-neutral-100 px-3 py-1.5 text-xs font-bold">{order.status}</span></td></tr>)}</tbody></table></div></div>;
}
