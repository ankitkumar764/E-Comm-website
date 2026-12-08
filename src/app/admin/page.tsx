import { connectToDatabase } from "@/lib/mongodb";
import Order from "@/models/Order";
import Product from "@/models/Product";
import User from "@/models/User";
import RevenueEntry from "@/models/RevenueEntry";
import { getDateRanges } from "@/lib/date-ranges";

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
  return <div><h1 className="text-3xl font-bold">Dashboard</h1><div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">{cards.map(([label,value]) => <div key={String(label)} className="rounded-xl border border-slate-200 bg-white p-5"><p className="text-sm text-slate-500">{label}</p><p className="mt-2 text-2xl font-bold">{value}</p></div>)}</div><section className="mt-8 rounded-xl border border-slate-200 bg-white p-5"><h2 className="font-bold">Recent orders</h2><div className="mt-4 overflow-x-auto"><table className="w-full text-left text-sm"><thead className="text-slate-500"><tr><th>Order</th><th>Customer</th><th>Total</th><th>Status</th></tr></thead><tbody>{recent.map((order:any) => <tr key={String(order._id)} className="border-t"><td className="py-3"><a className="font-semibold text-indigo-600" href={`/admin/orders/${order._id}`}>{order.orderNumber}</a></td><td>{order.user?.name || "—"}</td><td>₹{order.total}</td><td>{order.status}</td></tr>)}</tbody></table></div></section></div>;
}
