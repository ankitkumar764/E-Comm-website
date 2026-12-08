import mongoose, { Schema, Model } from "mongoose";
export interface ICart { user: mongoose.Types.ObjectId; items: { product: mongoose.Types.ObjectId; variant: string; quantity: number }[]; }
const itemSchema = new Schema({
  product: { type: Schema.Types.ObjectId, ref: "Product", required: true },
  variant: { type: String, default: "" },
  quantity: { type: Number, required: true, min: 1 },
}, { _id: false });
const schema = new Schema<ICart>({
  user: { type: Schema.Types.ObjectId, ref: "User", required: true, unique: true },
  items: { type: [itemSchema], default: [] },
}, { timestamps: true });
export default (mongoose.models.Cart as Model<ICart>) || mongoose.model<ICart>("Cart", schema);
