import { NextRequest, NextResponse } from "next/server";
import { requireUser } from "@/lib/auth-helpers";
import { connectToDatabase } from "@/lib/mongodb";
import Cart from "@/models/Cart";
import { replaceCart } from "@/lib/services/cart.service";

export async function GET() {
  const session = await requireUser();
  if (!session) return NextResponse.json({ message: "Authentication required" }, { status: 401 });
  await connectToDatabase();
  const cart = await Cart.findOne({ user: session.user.id }).lean();
  return NextResponse.json(cart?.items ?? []);
}

export async function PUT(req: NextRequest) {
  const session = await requireUser();
  if (!session) return NextResponse.json({ message: "Authentication required" }, { status: 401 });
  let body: unknown;
  try { body = await req.json(); } catch { return NextResponse.json({ message: "Malformed JSON" }, { status: 400 }); }
  if (!Array.isArray(body)) return NextResponse.json({ message: "Invalid cart" }, { status: 400 });
  await connectToDatabase();
  const items = await replaceCart(session.user.id, body);
  return NextResponse.json(items);
}
