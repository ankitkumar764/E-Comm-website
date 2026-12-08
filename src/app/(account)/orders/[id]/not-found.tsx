import Link from "next/link";
export default function OrderNotFound() {
  return <div className="mx-auto max-w-xl px-4 py-20 text-center"><h1 className="text-3xl font-bold">Order not found</h1><p className="mt-3 text-slate-600">The order may not exist or may belong to another account.</p><Link href="/orders" className="mt-5 inline-block text-indigo-600">View my orders</Link></div>;
}
