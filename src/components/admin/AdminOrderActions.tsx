"use client";
import { useState } from "react";
import { adminOrderAction } from "@/actions/order.actions";
import { ALLOWED_TRANSITIONS, OrderStatus } from "@/lib/order-status";

export default function AdminOrderActions({ orderId, status }: { orderId: string; status: OrderStatus }) {
  const [reason,setReason] = useState("");
  const [message,setMessage] = useState("");
  const nextStatuses = ALLOWED_TRANSITIONS[status] ?? [];
  async function update(to: OrderStatus) {
    setMessage("");
    const result = await adminOrderAction(orderId,to,reason);
    setMessage(result.message);
  }
  return <div className="rounded-2xl border border-neutral-200 bg-white p-6"><h2 className="font-semibold">Update status</h2>{nextStatuses.some((to) => ["REJECTED","CANCELLED","RETURNED","RETURN_REJECTED"].includes(to)) && <div className="mt-4"><label htmlFor="adminReason" className="text-sm font-bold">Reason</label><input id="adminReason" value={reason} onChange={(e)=>setReason(e.target.value)} className="mt-2 w-full rounded-xl border border-neutral-200 px-4 py-3" /></div>}<div className="mt-4 flex flex-wrap gap-2">{nextStatuses.map((to) => <button key={to} onClick={() => update(to)} className="rounded-full bg-neutral-950 px-5 py-2.5 text-sm font-bold text-white">{to.replaceAll("_"," ")}</button>)}</div>{message && <p role="alert" className="mt-3 text-sm">{message}</p>}</div>;
}
