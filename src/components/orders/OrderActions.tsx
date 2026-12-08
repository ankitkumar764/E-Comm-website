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
  return <div className="rounded-xl border bg-white p-5"><label htmlFor="reason" className="block text-sm font-semibold">Reason</label><input id="reason" value={reason} onChange={(e) => setReason(e.target.value)} className="mt-1 w-full rounded-lg border px-3 py-2" />{message && <p role="alert" className="mt-2 text-sm">{message}</p>}<div className="mt-3 flex gap-3">{canCancel && <button disabled={pending} onClick={() => action("CANCELLED")} className="rounded-lg bg-rose-600 px-4 py-2 font-bold text-white">Cancel order</button>}{canReturn && <button disabled={pending} onClick={() => action("RETURN_REQUESTED")} className="rounded-lg border px-4 py-2 font-bold">Request return</button>}</div></div>;
}
