import { notFound } from "next/navigation";
import { auth } from "@/auth";
import { connectToDatabase } from "@/lib/mongodb";
import Order from "@/models/Order";
import OrderActions from "@/components/orders/OrderActions";

export default async function OrderDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const session = await auth();
  await connectToDatabase();
  const order = await Order.findById(id).lean();
  if (!order || String((order as any).user) !== session?.user.id) notFound();
  const o = order as any;
  const now = new Date();
  const canReturn = o.status === "DELIVERED" && o.deliveredAt && now.getTime() - new Date(o.deliveredAt).getTime() <= 7 * 24 * 60 * 60 * 1000;
  return <div className="space-y-5"><div className="flex items-start justify-between rounded-2xl border border-neutral-200 bg-white p-6"><div><p className="text-xs font-bold uppercase tracking-[0.16em] text-neutral-400">Order</p><h1 className="mt-2 text-3xl font-semibold">{o.orderNumber}</h1></div><span className="rounded-full bg-neutral-100 px-3 py-1.5 text-xs font-bold">{o.status}</span></div><div className="grid gap-5 md:grid-cols-2"><section className="rounded-2xl border border-neutral-200 bg-white p-6"><h2 className="font-semibold">Items</h2>{o.items.map((item:any,i:number)=><div key={i} className="mt-4 flex justify-between border-t border-neutral-100 pt-4 text-sm"><span>{item.name} × {item.quantity}</span><b>₹{item.price * item.quantity}</b></div>)}</section><section className="rounded-2xl border border-neutral-200 bg-white p-6"><h2 className="font-semibold">Shipping address</h2><p className="mt-4 text-sm leading-7 text-neutral-600">{o.shippingAddress.fullName}<br />{o.shippingAddress.addressLine}<br />{o.shippingAddress.city}, {o.shippingAddress.state} {o.shippingAddress.pincode}</p></section></div><section className="rounded-2xl border border-neutral-200 bg-white p-6"><h2 className="font-semibold">Status timeline</h2><div className="mt-5 space-y-4">{o.statusHistory.map((h:any,i:number)=><div key={i} className="border-l-2 border-neutral-900 pl-4"><p className="text-sm font-bold">{h.status}</p><p className="mt-1 text-xs text-neutral-500">{h.note||"Status changed"} · {new Date(h.changedAt).toLocaleString()}</p></div>)}</div></section><OrderActions orderId={id} status={o.status} canReturn={Boolean(canReturn)} /></div>;
}
