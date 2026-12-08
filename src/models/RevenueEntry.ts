import mongoose, { Schema, Model } from "mongoose";
const schema = new Schema({
  order: { type: Schema.Types.ObjectId, ref: "Order", required: true },
  type: { type: String, enum: ["SALE","REFUND"], required: true },
  amount: { type: Number, required: true },
}, { timestamps: { createdAt: true, updatedAt: false } });
schema.index({ createdAt: 1 });
export default (mongoose.models.RevenueEntry as Model<any>) || mongoose.model("RevenueEntry", schema);
