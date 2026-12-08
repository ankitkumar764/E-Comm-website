"use client";
import { signOut } from "next-auth/react";
import { useCartStore } from "@/lib/stores/cart.store";
export default function LogoutButton() {
  return <button onClick={() => { useCartStore.getState().clearCart(); void signOut({ callbackUrl: "/" }); }} className="rounded-full px-3 py-2 text-sm font-medium text-neutral-600 hover:bg-neutral-100 hover:text-neutral-950">Logout</button>;
}
