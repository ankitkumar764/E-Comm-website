import { notFound } from "next/navigation";
import { connectToDatabase } from "@/lib/mongodb";
import Order from "@/models/Order";
import AdminOrderActions from "@/components/admin/AdminOrderActions";
export const dynamic = "force-dynamic";
export default async function AdminOrderDetail({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  await connectToDatabase();
  const order = await Order.findById(id).populate("user","name email").lean();
  if (!order) notFound();
  const o=order as any;
  return <div className="space-y-5"><div className="flex items-start justify-between rounded-2xl border border-neutral-200 bg-white p-6"><div><p className="text-xs font-bold uppercase tracking-[0.16em] text-neutral-400">Order</p><h1 className="mt-2 text-3xl font-semibold">{o.orderNumber}</h1></div><span className="rounded-full bg-neutral-100 px-3 py-1.5 text-xs font-bold">{o.status}</span></div><div className="grid gap-5 md:grid-cols-2"><section className="rounded-2xl border border-neutral-200 bg-white p-6"><h2 className="font-semibold">Customer</h2><p className="mt-4 text-sm leading-7 text-neutral-600">{o.user?.name}<br />{o.user?.email}</p></section><section className="rounded-2xl border border-neutral-200 bg-white p-6"><h2 className="font-semibold">Shipping</h2><p className="mt-4 text-sm leading-7 text-neutral-600">{o.shippingAddress.fullName}<br />{o.shippingAddress.addressLine}<br />{o.shippingAddress.city}, {o.shippingAddress.state} {o.shippingAddress.pincode}</p></section></div><section className="rounded-2xl border border-neutral-200 bg-white p-6"><h2 className="font-semibold">Items</h2>{o.items.map((item:any,i:number)=><div key={i} className="mt-4 flex justify-between border-t border-neutral-100 pt-4 text-sm"><span>{item.name} × {item.quantity}</span><b>₹{item.price * item.quantity}</b></div>)}</section><AdminOrderActions orderId={id} status={o.status} /></div>;
}
