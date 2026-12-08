import Order from "@/models/Order";
import Cart from "@/models/Cart";
import Product from "@/models/Product";
import RevenueEntry from "@/models/RevenueEntry";
import { canTransition, OrderStatus } from "@/lib/order-status";

export async function placeOrder(userId: string, address: any) {
  const cart = await Cart.findOne({ user: userId }).populate("items.product");
  if (!cart || cart.items.length === 0) throw new Error("Your cart is empty");
  let subtotal = 0;
  const items: any[] = [];
  for (const item of cart.items as any[]) {
    const product = item.product;
    if (!product || !product.isActive) throw new Error("A product in your cart is no longer available");
    if (product.stock < item.quantity) throw new Error(`Not enough stock for ${product.name}`);
    subtotal += product.price * item.quantity;
    items.push({ product: product._id, name: product.name, image: product.images?.[0] ?? "", price: product.price, variant: item.variant, quantity: item.quantity });
  }
  const shippingFee = subtotal >= 999 ? 0 : 99;
  const decremented: { product: any; quantity: number }[] = [];
  for (const item of items) {
    const result = await Product.updateOne({ _id: item.product, stock: { $gte: item.quantity } }, { $inc: { stock: -item.quantity } });
    if (result.modifiedCount !== 1) {
      for (const restored of decremented) await Product.updateOne({ _id: restored.product }, { $inc: { stock: restored.quantity } });
      throw new Error(`Not enough stock for ${item.name}`);
    }
    decremented.push({ product: item.product, quantity: item.quantity });
  }

  let order: any;
  try {
    order = await Order.create({
    orderNumber: `NC-${Date.now().toString().slice(-8)}-${Math.random().toString(36).slice(2, 6).toUpperCase()}`,
    user: userId, items, shippingAddress: address, subtotal, shippingFee, total: subtotal + shippingFee,
    paymentMethod: "COD", status: "PENDING",
    statusHistory: [{ status: "PENDING", changedBy: userId, role: "USER", note: "Order placed", changedAt: new Date() }],
    });
  } catch (error) {
    for (const restored of decremented) await Product.updateOne({ _id: restored.product }, { $inc: { stock: restored.quantity } });
    throw error;
  }
  await Cart.updateOne({ user: userId }, { $set: { items: [] } });
  return order;
}

export async function changeOrderStatus(orderId: string, actorId: string, role: "USER" | "ADMIN", to: OrderStatus, note: string) {
  const order = await Order.findById(orderId);
  if (!order) throw new Error("Order not found");
  if (!canTransition(order.status, to)) throw new Error("This status transition is invalid");
  if (role === "USER") {
    if (String(order.user) !== actorId) throw new Error("You cannot modify this order");
    if (to === "CANCELLED" && !["PENDING","CONFIRMED"].includes(order.status)) throw new Error("This order can no longer be cancelled");
    if (to === "RETURN_REQUESTED") {
      if (order.status !== "DELIVERED" || !order.deliveredAt) throw new Error("Return is not available");
      if (Date.now() - new Date(order.deliveredAt).getTime() > 7 * 24 * 60 * 60 * 1000) throw new Error("Return window has expired");
    }
  }
  if (["CANCELLED","REJECTED","RETURN_REQUESTED"].includes(to) && note.trim().length < 3) throw new Error("A reason is required");
  const update: any = { status: to, $push: { statusHistory: { status: to, changedBy: actorId, role, note: note.trim(), changedAt: new Date() } } };
  if (to === "DELIVERED") update.deliveredAt = new Date();
  if (["CANCELLED","REJECTED","RETURNED"].includes(to)) {
    for (const item of order.items) await Product.updateOne({ _id: item.product }, { $inc: { stock: item.quantity } });
  }
  const updated = await Order.findOneAndUpdate({ _id: orderId, status: order.status }, update, { new: true });
  if (!updated) throw new Error("Order changed concurrently; please try again");
  if (to === "DELIVERED") await RevenueEntry.create({ order: order._id, type: "SALE", amount: order.total });
  if (to === "RETURNED") await RevenueEntry.create({ order: order._id, type: "REFUND", amount: -order.total });
  return updated;
}
