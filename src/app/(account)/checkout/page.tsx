"use client";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { checkoutSchema } from "@/lib/validations/schemas";
import { placeOrderAction } from "@/actions/order.actions";
import { useCartStore } from "@/lib/stores/cart.store";
import { useState } from "react";

type CheckoutValues = { fullName: string; phone: string; addressLine: string; city: string; state: string; pincode: string };

export default function CheckoutPage() {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<CheckoutValues>({ resolver: zodResolver(checkoutSchema) });
  const [message, setMessage] = useState("");
  const items = useCartStore((s) => s.items);
  const subtotal = items.reduce((sum, i) => sum + i.price * i.quantity, 0);
  async function submit(values: CheckoutValues) {
    setMessage("");
    const result = await placeOrderAction(values);
    if (!result.success) setMessage(result.message);
  }
  return <div className="grid gap-6 lg:grid-cols-[1fr_320px]"><form onSubmit={handleSubmit(submit)} className="rounded-xl border bg-white p-6"><h1 className="text-2xl font-bold">Shipping address</h1>{message && <p role="alert" className="mt-3 rounded bg-rose-50 p-3 text-sm text-rose-700">{message}</p>}<div className="mt-5 grid gap-4 sm:grid-cols-2">{(["fullName","phone","addressLine","city","state","pincode"] as const).map((field) => <div key={field} className={field === "addressLine" ? "sm:col-span-2" : ""}><label htmlFor={field} className="mb-1 block text-sm font-semibold">{field === "fullName" ? "Full name" : field === "addressLine" ? "Address line" : field}</label><input id={field} {...register(field)} className="w-full rounded-lg border px-3 py-2" aria-describedby={`${field}-error`} />{errors[field] && <p id={`${field}-error`} role="alert" className="mt-1 text-xs text-rose-600">{errors[field]?.message}</p>}</div>)}</div><button disabled={isSubmitting || items.length === 0} className="mt-6 w-full rounded-lg bg-indigo-600 py-3 font-bold text-white disabled:opacity-50">{isSubmitting ? "Placing order…" : "Place COD order"}</button></form><aside className="h-fit rounded-xl border bg-white p-5"><h2 className="font-bold">Order summary</h2><p className="mt-3 flex justify-between text-sm"><span>Subtotal</span><b>₹{subtotal}</b></p><p className="mt-2 flex justify-between text-sm"><span>Shipping</span><b>{subtotal >= 999 ? "Free" : "₹99"}</b></p><p className="mt-4 flex justify-between border-t pt-4 text-lg"><span>Total</span><b>₹{subtotal + (subtotal === 0 || subtotal >= 999 ? 0 : 99)}</b></p><p className="mt-4 text-xs text-slate-500">Payment: Cash on Delivery</p></aside></div>;
}
