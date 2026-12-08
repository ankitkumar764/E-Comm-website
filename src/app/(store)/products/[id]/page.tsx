import { notFound } from "next/navigation";
import { connectToDatabase } from "@/lib/mongodb";
import Product from "@/models/Product";
import Review from "@/models/Review";
import AddToCart from "@/components/store/AddToCart";
import WishlistToggle from "@/components/store/WishlistToggle";
import ReviewForm from "@/components/store/ReviewForm";
import { Suspense } from "react";
import { auth } from "@/auth";
import Order from "@/models/Order";

export const revalidate = 60;

export async function generateStaticParams() {
  try {
    await connectToDatabase();
    const products = await Product.find({ isActive: true }).select("_id").limit(8).lean();
    return products.map((product: any) => ({ id: String(product._id) }));
  } catch {
    return [];
  }
}

export default async function ProductDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  await connectToDatabase();
  const product = await Product.findOne({ _id: id, isActive: true }).lean();
  if (!product) notFound();
  const reviews = await Review.find({ product: id }).populate("user", "name").sort({ createdAt: -1 }).limit(10).lean();
  const session = await auth();
  const canReview = session?.user ? await Order.exists({ user:session.user.id,status:"DELIVERED","items.product":id }) : null;
  const ownReview = session?.user ? await Review.findOne({ product:id,user:session.user.id }).lean() : null;
  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <div className="grid gap-8 rounded-2xl bg-white p-6 md:grid-cols-2">
        <img src={(product as any).images?.[0] || "/images/placeholder.svg"} alt={(product as any).name} className="h-[420px] w-full rounded-xl object-cover" />
        <div><p className="text-sm font-bold text-indigo-600">{(product as any).brand}</p><h1 className="mt-2 text-4xl font-bold">{(product as any).name}</h1><p className="mt-3 text-slate-600">{(product as any).description}</p><p className="mt-5 text-3xl font-black text-indigo-700">₹{(product as any).price}</p><p className="mt-2 text-sm">★ {(product as any).rating || "New"} · {(product as any).numReviews || 0} reviews · {(product as any).stock} in stock</p><div className="mt-6 flex gap-3"><AddToCart product={product as any} /><WishlistToggle productId={String((product as any)._id)} /></div></div>
      </div>
      <Suspense fallback={<section className="mt-8"><h2 className="text-2xl font-bold">Customer reviews</h2><p className="mt-4 animate-pulse text-slate-500">Loading reviews…</p></section>}>
        <section className="mt-8"><h2 className="text-2xl font-bold">Customer reviews</h2><div className="mt-4 space-y-3">{reviews.map((review: any) => <article key={String(review._id)} className="rounded-xl border bg-white p-4"><p className="font-semibold">★ {review.rating} · Verified purchase</p><p className="mt-1 text-slate-700">{review.comment}</p></article>)}</div></section>
      </Suspense>
      {canReview && <ReviewForm productId={id} initialRating={(ownReview as any)?.rating ?? 5} initialComment={(ownReview as any)?.comment ?? ""} ownsReview={!!ownReview} />}
    </div>
  );
}
