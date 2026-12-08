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
  const now = new Date();
  const canReturn = (order as any).status === "DELIVERED" && (order as any).deliveredAt && now.getTime() - new Date((order as any).deliveredAt).getTime() <= 7 * 24 * 60 * 60 * 1000;
  return <div className="space-y-5"><div className="flex justify-between rounded-xl border bg-white p-5"><div><p className="text-sm text-slate-500">Order</p><h1 className="text-2xl font-bold">{(order as any).orderNumber}</h1></div><span className="h-fit rounded-full bg-indigo-50 px-3 py-1 text-sm font-bold text-indigo-700">{(order as any).status}</span></div><div className="grid gap-5 md:grid-cols-2"><section className="rounded-xl border bg-white p-5"><h2 className="font-bold">Items</h2>{(order as any).items.map((item: any, i: number) => <div key={i} className="mt-3 flex justify-between text-sm"><span>{item.name} × {item.quantity}</span><b>₹{item.price * item.quantity}</b></div>)}</section><section className="rounded-xl border bg-white p-5"><h2 className="font-bold">Shipping</h2><p className="mt-3 text-sm">{(order as any).shippingAddress.fullName}<br />{(order as any).shippingAddress.addressLine}<br />{(order as any).shippingAddress.city}, {(order as any).shippingAddress.state} {(order as any).shippingAddress.pincode}</p></section></div><section className="rounded-xl border bg-white p-5"><h2 className="font-bold">Status timeline</h2><div className="mt-4 space-y-3">{(order as any).statusHistory.map((h: any, i: number) => <p key={i} className="text-sm"><b>{h.status}</b> · {h.note || "Status changed"} · {new Date(h.changedAt).toLocaleString()}</p>)}</div></section><OrderActions orderId={id} status={(order as any).status} canReturn={Boolean(canReturn)} /></div>;
}
