import mongoose, { Schema, Model } from "mongoose";
export interface IUser { name: string; email: string; password?: string; image?: string; role: "USER" | "ADMIN"; }
const schema = new Schema<IUser>({
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  password: { type: String, select: false },
  image: String,
  role: { type: String, enum: ["USER", "ADMIN"], default: "USER" },
}, { timestamps: true });
export default (mongoose.models.User as Model<IUser>) || mongoose.model<IUser>("User", schema);
