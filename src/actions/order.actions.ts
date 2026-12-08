"use server";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { requireUser, requireAdmin } from "@/lib/auth-helpers";
import { checkoutSchema } from "@/lib/validations/schemas";
import { connectToDatabase } from "@/lib/mongodb";
import { placeOrder, changeOrderStatus } from "@/lib/services/order.service";
import { OrderStatus } from "@/lib/order-status";

export async function placeOrderAction(values: unknown) {
  const session = await requireUser();
  if (!session) return { success: false, message: "Please log in", fieldErrors: {} };
  const parsed = checkoutSchema.safeParse(values);
  if (!parsed.success) return { success: false, message: "Please correct the address", fieldErrors: parsed.error.flatten().fieldErrors };
  await connectToDatabase();
  let orderId: string;
  try {
    const order = await placeOrder(session.user.id, parsed.data);
    orderId = String(order._id);
    revalidatePath("/orders");
    revalidatePath("/admin");
  } catch (error) {
    return { success: false, message: error instanceof Error ? error.message : "Could not place order", fieldErrors: {} };
  }
  redirect(`/orders/${orderId}/success`);
}

export async function userOrderAction(orderId: string, to: OrderStatus, reason: string) {
  const session = await requireUser();
  if (!session) return { success: false, message: "Please log in", fieldErrors: {} };
  await connectToDatabase();
  try {
    await changeOrderStatus(orderId, session.user.id, "USER", to, reason);
    revalidatePath("/orders");
    revalidatePath(`/orders/${orderId}`);
    revalidatePath("/admin");
    return { success: true, message: "Order updated", fieldErrors: {} };
  } catch (error) {
    return { success: false, message: error instanceof Error ? error.message : "Could not update order", fieldErrors: {} };
  }
}

export async function adminOrderAction(orderId: string, to: OrderStatus, reason: string) {
  const session = await requireAdmin();
  if (!session) return { success: false, message: "Admin access required", fieldErrors: {} };
  await connectToDatabase();
  try {
    await changeOrderStatus(orderId, session.user.id, "ADMIN", to, reason);
    revalidatePath("/admin");
    revalidatePath("/orders");
    revalidatePath(`/orders/${orderId}`);
    return { success: true, message: "Order status updated", fieldErrors: {} };
  } catch (error) {
    return { success: false, message: error instanceof Error ? error.message : "Could not update order", fieldErrors: {} };
  }
}
