import { z } from "zod";
export const loginSchema = z.object({
  email: z.email("Enter a valid email"),
  password: z.string().min(1, "Password is required"),
});
export const registerSchema = z.object({
  name: z.string().min(2, "Name must have at least 2 characters"),
  email: z.email("Enter a valid email"),
  password: z.string().min(8, "Password must have at least 8 characters"),
});
export const checkoutSchema = z.object({
  fullName: z.string().min(2), phone: z.string().regex(/^[6-9]\d{9}$/, "Enter a valid 10-digit phone"),
  addressLine: z.string().min(5), city: z.string().min(2), state: z.string().min(2),
  pincode: z.string().regex(/^\d{6}$/, "Enter a valid 6-digit pincode"),
});
export const productSchema = z.object({
  name: z.string().min(2), description: z.string().min(10),
  price: z.coerce.number().min(0), stock: z.coerce.number().int().min(0),
  category: z.string().min(2), subCategory: z.string().optional().default("General"),
  brand: z.string().min(2), images: z.string().optional().default(""),
  variants: z.string().optional().default("").describe("Comma-separated variants as name:value, e.g. Size: S"),
});
export const reviewSchema = z.object({
  rating: z.coerce.number().int().min(1).max(5),
  comment: z.string().trim().min(3).max(1000),
});
