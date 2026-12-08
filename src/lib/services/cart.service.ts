import Cart from "@/models/Cart";
import Product from "@/models/Product";

export async function mergeCart(userId: string, incoming: { productId: string; variant: string; quantity: number }[]) {
  const cart = await Cart.findOne({ user: userId }) ?? new Cart({ user: userId, items: [] });
  const items = cart.items.map((i: any) => ({ productId: String(i.product), variant: i.variant ?? "", quantity: i.quantity }));
  for (const item of incoming) {
    const product = await Product.findById(item.productId);
    if (!product || !product.isActive) continue;
    const existing = items.find((i) => i.productId === item.productId && i.variant === item.variant);
    if (existing) existing.quantity = Math.min(existing.quantity + item.quantity, product.stock);
    else items.push({ ...item, quantity: Math.min(item.quantity, product.stock) });
  }
  const valid: any[] = [];
  for (const item of items) {
    const product = await Product.findById(item.productId);
    if (product?.isActive && product.stock > 0) valid.push({ product: item.productId, variant: item.variant, quantity: Math.min(item.quantity, product.stock) });
  }
  cart.items = valid;
  await cart.save();
  return valid;
}

export async function replaceCart(userId: string, incoming: { productId: string; variant: string; quantity: number }[]) {
  const valid: any[] = [];
  for (const item of incoming) {
    const product = await Product.findById(item.productId);
    if (product?.isActive && product.stock > 0) valid.push({ product: item.productId, variant: item.variant, quantity: Math.min(Math.max(item.quantity, 1), product.stock) });
  }
  await Cart.findOneAndUpdate({ user: userId }, { $set: { items: valid } }, { upsert: true, new: true });
  return valid;
}
