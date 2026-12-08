import Product from "@/models/Product";

export async function listProducts(params: { page?: number; limit?: number; search?: string; category?: string; subCategory?: string; brand?: string; minPrice?: number; maxPrice?: number; sort?: string }) {
  const page = Math.max(params.page ?? 1, 1);
  const limit = Math.min(params.limit ?? 12, 50);
  const filter: Record<string, any> = { isActive: true };
  if (params.search) filter.$or = [{ name: { $regex: params.search, $options: "i" } }, { brand: { $regex: params.search, $options: "i" } }];
  if (params.category) filter.category = { $regex: `^${params.category.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}$`, $options: "i" };
  if (params.subCategory) filter.subCategory = { $regex: `^${params.subCategory.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}$`, $options: "i" };
  if (params.brand) filter.brand = params.brand;
  if (params.minPrice !== undefined || params.maxPrice !== undefined) {
    filter.price = {};
    if (params.minPrice !== undefined) filter.price.$gte = params.minPrice;
    if (params.maxPrice !== undefined) filter.price.$lte = params.maxPrice;
  }
  let sort: Record<string, 1 | -1> = { createdAt: -1 };
  if (params.sort === "price-asc") sort = { price: 1 };
  if (params.sort === "price-desc") sort = { price: -1 };
  if (params.sort === "rating") sort = { rating: -1 };
  const [items, total] = await Promise.all([
    Product.find(filter).sort(sort).skip((page - 1) * limit).limit(limit).lean(),
    Product.countDocuments(filter),
  ]);
  return { items, total, page, pages: Math.ceil(total / limit) };
}
