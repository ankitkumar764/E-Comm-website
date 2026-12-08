import { NextResponse } from "next/server";
import { requireUser } from "@/lib/auth-helpers";
import { connectToDatabase } from "@/lib/mongodb";
import Order from "@/models/Order";

export async function GET() {
  const session = await requireUser();
  if (!session) return NextResponse.json({ message: "Authentication required" }, { status: 401 });
  await connectToDatabase();
  if (session.user.role === "ADMIN") {
    const orders = await Order.find().populate("user", "name email").sort({ createdAt: -1 }).lean();
    return NextResponse.json(orders);
  }
  const orders = await Order.find({ user: session.user.id }).sort({ createdAt: -1 }).lean();
  return NextResponse.json(orders);
}
