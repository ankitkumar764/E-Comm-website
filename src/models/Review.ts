import mongoose, { Schema, Model } from "mongoose";
const schema = new Schema({
  product: { type: Schema.Types.ObjectId, ref: "Product", required: true, index: true },
  user: { type: Schema.Types.ObjectId, ref: "User", required: true },
  rating: { type: Number, required: true, min: 1, max: 5 },
  comment: { type: String, required: true, maxlength: 1000 },
}, { timestamps: true });
schema.index({ product: 1, user: 1 }, { unique: true });
export default (mongoose.models.Review as Model<any>) || mongoose.model("Review", schema);
