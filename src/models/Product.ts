import mongoose, { Schema, Model } from "mongoose";
const variantSchema = new Schema({ name: String, value: String, price: Number, stock: Number }, { _id: false });
export interface IProduct {
  name: string; description: string; price: number; stock: number; category: string;
  subCategory: string; brand: string; images: string[];
  variants: { name: string; value: string; price?: number; stock?: number }[];
  rating: number; numReviews: number; isActive: boolean;
}
const schema = new Schema<IProduct>({
  name: { type: String, required: true, trim: true },
  description: { type: String, required: true },
  price: { type: Number, required: true, min: 0 },
  stock: { type: Number, required: true, min: 0, default: 0 },
  category: { type: String, required: true, index: true },
  subCategory: { type: String, default: "General" },
  brand: { type: String, required: true, default: "NexCart" },
  images: { type: [String], default: [] },
  variants: { type: [variantSchema], default: [] },
  rating: { type: Number, default: 0 },
  numReviews: { type: Number, default: 0 },
  isActive: { type: Boolean, default: true },
}, { timestamps: true });
export default (mongoose.models.Product as Model<IProduct>) || mongoose.model<IProduct>("Product", schema);
