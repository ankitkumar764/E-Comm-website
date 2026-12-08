"use server";
import { requireUser } from "@/lib/auth-helpers";
import { connectToDatabase } from "@/lib/mongodb";
import { mergeCart, replaceCart } from "@/lib/services/cart.service";

export async function syncCartAction(items: { productId: string; variant: string; quantity: number }[]) {
  const session = await requireUser();
  if (!session) return { success: false, message: "Please log in", fieldErrors: {} };
  await connectToDatabase();
  const merged = await mergeCart(session.user.id, items);
  return { success: true, message: "Cart synced", fieldErrors: {}, items: merged };
}

export async function saveCartAction(items: { productId: string; variant: string; quantity: number }[]) {
  const session = await requireUser();
  if (!session) return { success: false, message: "Please log in", fieldErrors: {} };
  await connectToDatabase();
  const saved = await replaceCart(session.user.id, items);
  return { success: true, message: "Cart saved", fieldErrors: {}, items: saved };
}
