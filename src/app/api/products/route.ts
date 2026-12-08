import { NextRequest, NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/mongodb";
import { requireAdmin } from "@/lib/auth-helpers";
import { listProducts } from "@/lib/services/product.service";
import { productSchema } from "@/lib/validations/schemas";
import Product from "@/models/Product";

export async function GET(req: NextRequest) {
  await connectToDatabase();
  const sp = req.nextUrl.searchParams;
  const result = await listProducts({
    page: Number(sp.get("page") ?? 1), search: sp.get("search") ?? undefined,
    category: sp.get("category") ?? undefined, subCategory: sp.get("subCategory") ?? undefined,
    sort: sp.get("sort") ?? undefined,
  });
  return NextResponse.json(result);
}

export async function POST(req: NextRequest) {
  const session = await requireAdmin();
  if (!session) return NextResponse.json({ message: "Admin access required" }, { status: 403 });
  let body: unknown;
  try { body = await req.json(); } catch { return NextResponse.json({ message: "Malformed JSON" }, { status: 400 }); }
  const parsed = productSchema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ message: "Validation failed", fieldErrors: parsed.error.flatten().fieldErrors }, { status: 400 });
  await connectToDatabase();
  const variants = (parsed.data.variants ?? "").split(",").map((entry) => entry.trim()).filter(Boolean).flatMap((entry) => {
    const [name, values] = entry.split(":").map((part) => part.trim());
    if (!name || !values) return [];
    return values.split("|").map((value) => ({ name, value: value.trim() })).filter((variant) => variant.value);
  });
  const product = await Product.create({ ...parsed.data, variants, images: parsed.data.images ? parsed.data.images.split(",").map((x) => x.trim()) : [] });
  return NextResponse.json(product, { status: 201 });
}
