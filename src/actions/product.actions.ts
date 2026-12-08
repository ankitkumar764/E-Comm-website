"use server";
import { revalidatePath, revalidateTag } from "next/cache";
import { requireAdmin } from "@/lib/auth-helpers";
import { connectToDatabase } from "@/lib/mongodb";
import { productSchema } from "@/lib/validations/schemas";
import Product from "@/models/Product";
import Order from "@/models/Order";

function parseVariants(input: string) {
  return input.split(",").map((entry) => entry.trim()).filter(Boolean).flatMap((entry) => {
    const [name, valueText] = entry.split(":").map((part) => part.trim());
    if (!name || !valueText) return [];
    return valueText.split("|").map((value) => ({ name, value: value.trim() })).filter((variant) => variant.value);
  });
}

export async function saveProductAction(id: string | null, values: unknown) {
  const session = await requireAdmin();
  if (!session) return { success: false, message: "Admin access required", fieldErrors: {} };
  const parsed = productSchema.safeParse(values);
  if (!parsed.success) return { success: false, message: "Please correct the product", fieldErrors: parsed.error.flatten().fieldErrors };
  await connectToDatabase();
  const data = { ...parsed.data, images: parsed.data.images ? parsed.data.images.split(",").map((x) => x.trim()).filter(Boolean) : [], variants: parseVariants(parsed.data.variants ?? "") };
  if (id) await Product.findByIdAndUpdate(id, data);
  else await Product.create(data);
  revalidatePath("/");
  revalidatePath("/products");
  revalidateTag("products", "max");
  revalidateTag("categories", "max");
  return { success: true, message: id ? "Product updated" : "Product created", fieldErrors: {} };
}

export async function deleteProductAction(id: string) {
  const session = await requireAdmin();
  if (!session) return { success: false, message: "Admin access required", fieldErrors: {} };
  await connectToDatabase();
  const used = await Order.exists({ "items.product": id });
  if (used) await Product.findByIdAndUpdate(id, { isActive: false });
  else await Product.findByIdAndDelete(id);
  revalidatePath("/");
  revalidatePath("/products");
  revalidateTag("products", "max");
  return { success: true, message: used ? "Product deactivated" : "Product deleted", fieldErrors: {} };
}
