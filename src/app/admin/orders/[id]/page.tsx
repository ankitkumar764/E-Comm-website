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
  return <div className="space-y-5"><div className="flex justify-between rounded-xl border bg-white p-5"><div><p className="text-sm text-slate-500">Order</p><h1 className="text-2xl font-bold">{(order as any).orderNumber}</h1></div><span className="h-fit rounded-full bg-indigo-50 px-3 py-1 text-sm font-bold text-indigo-700">{(order as any).status}</span></div><div className="grid gap-5 md:grid-cols-2"><section className="rounded-xl border bg-white p-5"><h2 className="font-bold">Customer</h2><p className="mt-3 text-sm">{(order as any).user?.name}<br />{(order as any).user?.email}</p></section><section className="rounded-xl border bg-white p-5"><h2 className="font-bold">Shipping</h2><p className="mt-3 text-sm">{(order as any).shippingAddress.fullName}<br />{(order as any).shippingAddress.addressLine}<br />{(order as any).shippingAddress.city}, {(order as any).shippingAddress.state} {(order as any).shippingAddress.pincode}</p></section></div><section className="rounded-xl border bg-white p-5"><h2 className="font-bold">Items</h2>{(order as any).items.map((item:any,i:number) => <div key={i} className="mt-3 flex justify-between text-sm"><span>{item.name} × {item.quantity}</span><b>₹{item.price * item.quantity}</b></div>)}</section><AdminOrderActions orderId={id} status={(order as any).status} /></div>;
}
