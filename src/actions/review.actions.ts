"use server";
import { revalidatePath } from "next/cache";
import { requireUser } from "@/lib/auth-helpers";
import { connectToDatabase } from "@/lib/mongodb";
import { reviewSchema } from "@/lib/validations/schemas";
import { upsertReview, deleteReview } from "@/lib/services/review.service";

export async function saveReviewAction(productId: string, values: unknown) {
  const session = await requireUser();
  if (!session) return { success: false, message: "Please log in", fieldErrors: {} };
  const parsed = reviewSchema.safeParse(values);
  if (!parsed.success) return { success: false, message: "Please correct the review", fieldErrors: parsed.error.flatten().fieldErrors };
  await connectToDatabase();
  try {
    await upsertReview(session.user.id, productId, parsed.data.rating, parsed.data.comment);
    revalidatePath(`/products/${productId}`);
    return { success: true, message: "Review saved", fieldErrors: {} };
  } catch (error) {
    return { success: false, message: error instanceof Error ? error.message : "Could not save review", fieldErrors: {} };
  }
}

export async function deleteReviewAction(productId: string) {
  const session = await requireUser();
  if (!session) return { success: false, message: "Please log in", fieldErrors: {} };
  await connectToDatabase();
  try {
    await deleteReview(session.user.id, productId);
    revalidatePath(`/products/${productId}`);
    return { success: true, message: "Review deleted", fieldErrors: {} };
  } catch (error) {
    return { success: false, message: error instanceof Error ? error.message : "Could not delete review", fieldErrors: {} };
  }
}
