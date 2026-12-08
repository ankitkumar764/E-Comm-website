"use server";
import bcrypt from "bcryptjs";
import { registerSchema } from "@/lib/validations/schemas";
import { connectToDatabase } from "@/lib/mongodb";
import User from "@/models/User";

export async function registerAction(formData: FormData) {
  const input = { name: String(formData.get("name") ?? ""), email: String(formData.get("email") ?? ""), password: String(formData.get("password") ?? "") };
  const parsed = registerSchema.safeParse(input);
  if (!parsed.success) return { success: false, message: "Please correct the form", fieldErrors: parsed.error.flatten().fieldErrors };
  await connectToDatabase();
  const existing = await User.findOne({ email: parsed.data.email.toLowerCase() });
  if (existing) return { success: false, message: "An account already uses this email", fieldErrors: { email: ["Email already registered"] } };
  await User.create({ ...parsed.data, email: parsed.data.email.toLowerCase(), password: await bcrypt.hash(parsed.data.password, 12), role: "USER" });
  return { success: true, message: "Account created. You can now log in.", fieldErrors: {} };
}
