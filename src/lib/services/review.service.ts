import Order from "@/models/Order";
import Review from "@/models/Review";
import Product from "@/models/Product";

export async function upsertReview(userId: string, productId: string, rating: number, comment: string) {
  const delivered = await Order.exists({ user: userId, status: "DELIVERED", "items.product": productId });
  if (!delivered) throw new Error("Only customers who received this product can review it");
  await Review.findOneAndUpdate({ product: productId, user: userId }, { rating, comment }, { upsert: true, new: true });
  const stats = await Review.aggregate([
    { $match: { product: new (await import("mongoose")).Types.ObjectId(productId) } },
    { $group: { _id: "$product", rating: { $avg: "$rating" }, numReviews: { $sum: 1 } } },
  ]);
  if (stats[0]) await Product.updateOne({ _id: productId }, { $set: { rating: Math.round(stats[0].rating * 10) / 10, numReviews: stats[0].numReviews } });
  return true;
}

export async function deleteReview(userId: string, productId: string) {
  const review = await Review.findOne({ product: productId, user: userId });
  if (!review) throw new Error("Review not found");
  await review.deleteOne();
  const stats = await Review.aggregate([
    { $match: { product: review.product } },
    { $group: { _id: "$product", rating: { $avg: "$rating" }, numReviews: { $sum: 1 } } },
  ]);
  await Product.updateOne({ _id: productId }, { $set: { rating: stats[0] ? Math.round(stats[0].rating * 10) / 10 : 0, numReviews: stats[0]?.numReviews ?? 0 } });
}
