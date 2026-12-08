import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth-helpers";
import { connectToDatabase } from "@/lib/mongodb";
import Order from "@/models/Order";
import Product from "@/models/Product";
import User from "@/models/User";
import RevenueEntry from "@/models/RevenueEntry";
import { getDateRanges } from "@/lib/date-ranges";

export async function GET() {
  const session = await requireAdmin();
  if (!session) return NextResponse.json({ message: "Admin access required" }, { status: 403 });
  await connectToDatabase();
  const ranges = getDateRanges();
  const sum = async (start: Date, end: Date) => {
    const [row] = await RevenueEntry.aggregate([{ $match: { createdAt: { $gte: start, $lte: end } } }, { $group: { _id: null, total: { $sum: "$amount" } } }]);
    return row?.total ?? 0;
  };
  const [totalOrders, pending, inProgress, delivered, cancelledRejected, returns, totalProducts, lowStock, customers, today, yesterday, thisWeek, lastWeek] = await Promise.all([
    Order.countDocuments(), Order.countDocuments({ status: "PENDING" }), Order.countDocuments({ status: { $in: ["CONFIRMED","SHIPPED"] } }),
    Order.countDocuments({ status: "DELIVERED" }), Order.countDocuments({ status: { $in: ["CANCELLED","REJECTED","RETURN_REJECTED"] } }),
    Order.countDocuments({ status: "RETURN_REQUESTED" }), Product.countDocuments({ isActive: true }), Product.countDocuments({ isActive: true, stock: { $lte: 5 } }),
    User.countDocuments({ role: "USER" }), sum(ranges.startToday, ranges.endThisWeek), sum(ranges.startYesterday, ranges.startToday),
    sum(ranges.startWeek, ranges.endThisWeek), sum(ranges.startLastWeek, ranges.startWeek),
  ]);
  return NextResponse.json({ totalOrders, pending, inProgress, delivered, cancelledRejected, returns, totalProducts, lowStock, customers, revenue: { today, yesterday, thisWeek, lastWeek } });
}
