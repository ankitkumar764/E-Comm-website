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
  return (
    <div>
      <p className="text-xs font-bold uppercase tracking-[0.18em] text-neutral-400">Secure checkout</p><h1 className="mt-2 text-4xl font-semibold tracking-tight">Delivery details</h1>
      <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_320px]">
        <form onSubmit={handleSubmit(submit)} className="rounded-2xl border border-neutral-200 bg-white p-6 sm:p-8">
          {message && <p role="alert" className="mb-5 rounded-xl border border-neutral-200 bg-neutral-50 p-3 text-sm font-medium">{message}</p>}
          <div className="grid gap-5 sm:grid-cols-2">{(["fullName","phone","addressLine","city","state","pincode"] as const).map((field) => <div key={field} className={field === "addressLine" ? "sm:col-span-2" : ""}><label htmlFor={field} className="mb-2 block text-sm font-bold text-neutral-700">{field === "fullName" ? "Full name" : field === "addressLine" ? "Address line" : field.charAt(0).toUpperCase() + field.slice(1)}</label><input id={field} {...register(field)} className="w-full rounded-xl border border-neutral-200 bg-neutral-50 px-4 py-3 outline-none focus:border-neutral-950 focus:bg-white focus:ring-4 focus:ring-neutral-100" aria-describedby={`${field}-error`} />{errors[field] && <p id={`${field}-error`} role="alert" className="mt-1 text-xs text-neutral-700">{errors[field]?.message}</p>}</div>)}</div>
          <button disabled={isSubmitting || items.length === 0} className="mt-7 w-full rounded-full bg-neutral-950 py-3.5 font-bold text-white disabled:opacity-50">{isSubmitting ? "Placing order…" : "Place COD order"}</button>
        </form>
        <aside className="h-fit rounded-2xl border border-neutral-200 bg-white p-6"><h2 className="font-semibold">Order summary</h2><div className="mt-5 space-y-3 text-sm text-neutral-600"><p className="flex justify-between"><span>Subtotal</span><b className="text-neutral-950">₹{subtotal}</b></p><p className="flex justify-between"><span>Shipping</span><b className="text-neutral-950">{subtotal >= 999 ? "Free" : "₹99"}</b></p><p className="flex justify-between border-t border-neutral-200 pt-4 text-base"><span className="font-semibold text-neutral-950">Total</span><b className="text-lg text-neutral-950">₹{subtotal + (subtotal === 0 || subtotal >= 999 ? 0 : 99)}</b></p></div><p className="mt-5 border-t border-neutral-200 pt-4 text-xs text-neutral-500">Payment method: Cash on Delivery</p></aside>
      </div>
    </div>
  );
}
