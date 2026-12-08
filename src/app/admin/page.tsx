import { connectToDatabase } from "@/lib/mongodb";
import Order from "@/models/Order";
import Product from "@/models/Product";
import User from "@/models/User";
import RevenueEntry from "@/models/RevenueEntry";
import { getDateRanges } from "@/lib/date-ranges";
import Link from "next/link";

export const dynamic = "force-dynamic";

export default async function AdminDashboard() {
  await connectToDatabase();
  const ranges = getDateRanges();
  const sumRange = async (start: Date, end: Date) => { const [r] = await RevenueEntry.aggregate([{ $match: { createdAt: { $gte: start, $lte: end } } }, { $group: { _id: null, total: { $sum: "$amount" } } }]); return r?.total ?? 0; };
  const [totalOrders, pending, inProgress, delivered, cancelledRejected, returns, totalProducts, lowStock, customers, recent, today, yesterday, thisWeek, lastWeek] = await Promise.all([
    Order.countDocuments(), Order.countDocuments({ status: "PENDING" }), Order.countDocuments({ status: { $in:["CONFIRMED","SHIPPED"] } }),
    Order.countDocuments({ status: "DELIVERED" }), Order.countDocuments({ status: { $in:["CANCELLED","REJECTED","RETURN_REJECTED"] } }),
    Order.countDocuments({ status: "RETURN_REQUESTED" }), Product.countDocuments({ isActive:true }), Product.countDocuments({ isActive:true, stock:{ $lte:5 } }),
    User.countDocuments({ role:"USER" }), Order.find().populate("user","name email").sort({ createdAt:-1 }).limit(8).lean(),
    sumRange(ranges.startToday, new Date()), sumRange(ranges.startYesterday, ranges.startToday),
    sumRange(ranges.startWeek, new Date()), sumRange(ranges.startLastWeek, ranges.startWeek),
  ]);
  const cards = [
    ["Total orders", totalOrders],["Pending",pending],["In progress",inProgress],["Delivered",delivered],["Cancelled / rejected",cancelledRejected],["Return requests",returns],
    ["Total products",totalProducts],["Low stock",lowStock],["Customers",customers],["Today revenue",`₹${today}`],["Yesterday",`₹${yesterday}`],["This week",`₹${thisWeek}`],["Last week",`₹${lastWeek}`],
  ];
  return <div><div className="flex items-end justify-between"><div><p className="text-xs font-bold uppercase tracking-[0.18em] text-neutral-400">Admin overview</p><h1 className="mt-2 text-4xl font-semibold tracking-tight">Dashboard</h1></div></div><div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">{cards.map(([label,value]) => <div key={String(label)} className="rounded-2xl border border-neutral-200 bg-white p-5 shadow-[0_1px_2px_rgba(0,0,0,0.02)]"><p className="text-sm text-neutral-500">{label}</p><p className="mt-3 text-3xl font-semibold tracking-tight">{value}</p></div>)}</div><section className="mt-8 rounded-2xl border border-neutral-200 bg-white p-5 sm:p-6"><div className="flex items-center justify-between"><h2 className="text-lg font-semibold">Recent orders</h2><Link className="text-sm font-bold underline underline-offset-4" href="/admin/orders">View all</Link></div><div className="mt-5 overflow-x-auto"><table className="w-full text-left text-sm"><thead className="border-b border-neutral-200 text-xs uppercase tracking-wider text-neutral-400"><tr><th className="pb-3">Order</th><th>Customer</th><th>Total</th><th>Status</th></tr></thead><tbody>{recent.map((order:any) => <tr key={String(order._id)} className="border-b border-neutral-100 last:border-0"><td className="py-4"><Link className="font-semibold underline underline-offset-4" href={`/admin/orders/${order._id}`}>{order.orderNumber}</Link></td><td className="py-4 text-neutral-600">{order.user?.name || "—"}</td><td className="py-4 font-semibold">₹{order.total}</td><td className="py-4"><span className="rounded-full bg-neutral-100 px-3 py-1.5 text-xs font-bold">{order.status}</span></td></tr>)}</tbody></table></div></section></div>;
}
