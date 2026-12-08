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
  const p = product as any;
  return (
    <div className="mx-auto max-w-[1400px] px-5 py-10 lg:px-8">
      <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="overflow-hidden rounded-[24px] bg-neutral-100"><img src={p.images?.[0] || "/images/placeholder.svg"} alt={p.name} className="aspect-[4/4.2] h-full w-full object-cover" /></div>
        <div className="flex flex-col justify-center rounded-[24px] border border-neutral-200 bg-white p-7 sm:p-10">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-neutral-400">{p.brand} / {p.category}</p>
          <h1 className="mt-4 text-4xl font-semibold tracking-[-0.035em] text-neutral-950 sm:text-5xl">{p.name}</h1>
          <p className="mt-5 max-w-xl leading-7 text-neutral-600">{p.description}</p>
          <div className="mt-7 flex items-end justify-between border-y border-neutral-200 py-5"><p className="text-3xl font-semibold text-neutral-950">₹{p.price}</p><p className="text-sm text-neutral-500">★ {p.rating || "New"} · {p.numReviews || 0} reviews</p></div>
          <p className="mt-5 text-sm font-semibold text-neutral-700">{p.stock > 0 ? `${p.stock} in stock` : "Out of stock"}</p>
          <div className="mt-5 flex flex-wrap gap-3"><AddToCart product={p} /><WishlistToggle productId={String(p._id)} /></div>
        </div>
      </div>
      <Suspense fallback={<section className="mt-12"><h2 className="text-2xl font-semibold">Customer reviews</h2><p className="mt-4 animate-pulse text-neutral-400">Loading reviews…</p></section>}>
        <section className="mt-12 border-t border-neutral-200 pt-10"><h2 className="text-2xl font-semibold">Customer reviews</h2><div className="mt-6 grid gap-4 md:grid-cols-2">{reviews.map((review: any) => <article key={String(review._id)} className="rounded-2xl border border-neutral-200 bg-white p-6"><p className="text-sm font-bold">★ {review.rating} <span className="ml-2 font-normal text-neutral-500">Verified purchase</span></p><p className="mt-3 leading-7 text-neutral-600">{review.comment}</p></article>)}</div></section>
      </Suspense>
      {canReview && <ReviewForm productId={id} initialRating={(ownReview as any)?.rating ?? 5} initialComment={(ownReview as any)?.comment ?? ""} ownsReview={!!ownReview} />}
    </div>
  );
}
