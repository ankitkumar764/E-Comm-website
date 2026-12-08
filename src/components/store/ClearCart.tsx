"use client";
import { useEffect } from "react";
import { useCartStore } from "@/lib/stores/cart.store";
export default function ClearCart() { useEffect(() => { useCartStore.getState().clearCart(); }, []); return null; }
