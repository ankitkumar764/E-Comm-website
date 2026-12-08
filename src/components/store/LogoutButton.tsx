"use client";
import { signOut } from "next-auth/react";
import { useCartStore } from "@/lib/stores/cart.store";
export default function LogoutButton() {
  return <button onClick={() => { useCartStore.getState().clearCart(); void signOut({ callbackUrl: "/" }); }} className="text-sm text-slate-600 hover:text-rose-600">Logout</button>;
}
