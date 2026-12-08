import { notFound } from "next/navigation";
import { connectToDatabase } from "@/lib/mongodb";
import Product from "@/models/Product";
import ProductForm from "@/components/admin/ProductForm";

export default async function EditProductPage({ params }: { params:Promise<{id:string}> }) {
  const { id } = await params;
  await connectToDatabase();
  const product = await Product.findById(id).lean();
  if (!product) notFound();
  const grouped = new Map<string, string[]>();
  for (const variant of (product as any).variants ?? []) {
    const values = grouped.get(variant.name) ?? [];
    values.push(variant.value);
    grouped.set(variant.name, values);
  }
  const variants = Array.from(grouped.entries()).map(([name, values]) => `${name}: ${values.join("|")}`).join(", ");
  return <ProductForm id={id} initial={{ name:(product as any).name, description:(product as any).description, price:(product as any).price, stock:(product as any).stock, category:(product as any).category, subCategory:(product as any).subCategory, brand:(product as any).brand, images:(product as any).images?.join(","), variants }} />;
}
