import { NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/mongodb";
import Review from "@/models/Review";

export async function GET(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  await connectToDatabase();
  const { id } = await params;
  const reviews = await Review.find({ product: id }).populate("user", "name image").sort({ createdAt: -1 }).lean();
  return NextResponse.json(reviews);
}
