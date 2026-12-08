import mongoose, { Schema, Model } from "mongoose";
export const ORDER_STATUSES = ["PENDING","CONFIRMED","SHIPPED","DELIVERED","CANCELLED","REJECTED","RETURN_REQUESTED","RETURNED","RETURN_REJECTED"] as const;
const schema = new Schema({
  orderNumber: { type: String, required: true, unique: true, index: true },
  user: { type: Schema.Types.ObjectId, ref: "User", required: true, index: true },
  items: [{ product: { type: Schema.Types.ObjectId, ref: "Product", required: true }, name: String, image: String, price: Number, variant: String, quantity: Number }],
  shippingAddress: { fullName: String, phone: String, addressLine: String, city: String, state: String, pincode: String },
  subtotal: Number, shippingFee: Number, total: Number,
  paymentMethod: { type: String, enum: ["COD"], default: "COD" },
  status: { type: String, enum: ORDER_STATUSES, default: "PENDING", index: true },
  statusHistory: [{ status: { type: String, enum: ORDER_STATUSES }, changedBy: { type: Schema.Types.ObjectId, ref: "User" }, role: { type: String, enum: ["USER","ADMIN","SYSTEM"] }, note: String, changedAt: { type: Date, default: Date.now } }],
  deliveredAt: Date,
}, { timestamps: true });
export default (mongoose.models.Order as Model<any>) || mongoose.model("Order", schema);
