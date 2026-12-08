import { NextResponse } from "next/server";
import { requireUser } from "@/lib/auth-helpers";
import { connectToDatabase } from "@/lib/mongodb";
import Order from "@/models/Order";

export async function GET(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const session = await requireUser();
  if (!session) return NextResponse.json({ message: "Authentication required" }, { status: 401 });
  await connectToDatabase();
  const { id } = await params;
  const order = await Order.findById(id).populate("user", "name email");
  if (!order) return NextResponse.json({ message: "Order not found" }, { status: 404 });
  if (session.user.role !== "ADMIN" && String(order.user._id ?? order.user) !== session.user.id) return NextResponse.json({ message: "Not found" }, { status: 404 });
  return NextResponse.json(order);
}
