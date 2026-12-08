"use client";
import { useState } from "react";
import { userOrderAction } from "@/actions/order.actions";
import { OrderStatus } from "@/lib/order-status";

export default function OrderActions({ orderId, status, canReturn }: { orderId: string; status: OrderStatus; canReturn: boolean }) {
  const [reason, setReason] = useState("");
  const [message, setMessage] = useState("");
  const [pending, setPending] = useState(false);
  async function action(to: OrderStatus) {
    setPending(true); setMessage("");
    const result = await userOrderAction(orderId, to, reason);
    setPending(false); setMessage(result.message);
  }
  const canCancel = status === "PENDING" || status === "CONFIRMED";
  if (!canCancel && !canReturn) return null;
  return <div className="rounded-2xl border border-neutral-200 bg-white p-6"><label htmlFor="reason" className="block text-sm font-bold">Reason</label><input id="reason" value={reason} onChange={(e) => setReason(e.target.value)} className="mt-2 w-full rounded-xl border border-neutral-200 px-4 py-3" />{message && <p role="alert" className="mt-3 text-sm">{message}</p>}<div className="mt-4 flex gap-3">{canCancel && <button disabled={pending} onClick={() => action("CANCELLED")} className="rounded-full border border-neutral-950 px-5 py-2.5 text-sm font-bold">Cancel order</button>}{canReturn && <button disabled={pending} onClick={() => action("RETURN_REQUESTED")} className="rounded-full bg-neutral-950 px-5 py-2.5 text-sm font-bold text-white">Request return</button>}</div></div>;
}
